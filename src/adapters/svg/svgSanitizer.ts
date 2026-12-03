import DOMPurify from 'dompurify';
import { createId } from '../../domain/ids';
import type {
  ArtworkDocument,
  ArtworkNode,
  GradientStop,
  NodeId,
  Paint,
  PathSegment,
  Point,
} from '../../domain/models';

export const MAX_SVG_BYTES = 5 * 1024 * 1024; // 5 MiB

export function sanitizeSvgMarkup(
  rawSvg: string
): { ok: true; svg: string } | { ok: false; error: string } {
  if (rawSvg.length > MAX_SVG_BYTES) {
    return { ok: false, error: 'SVG file exceeds 5 MiB limit' };
  }

  if (/<!ENTITY/i.test(rawSvg)) {
    return { ok: false, error: 'SVG contains disallowed XML entity declarations' };
  }

  // Strip XML declaration and DOCTYPE safely before sanitization
  const stripped = rawSvg
    .replace(/<\?xml[\s\S]*?\?>/gi, '')
    .replace(/<!DOCTYPE[\s\S]*?(?:\[[\s\S]*?\]\s*)?>/gi, '');

  const hasDomPurify = typeof DOMPurify?.sanitize === 'function' && typeof window !== 'undefined';
  const clean = hasDomPurify
    ? DOMPurify.sanitize(stripped, {
        USE_PROFILES: { svg: true, svgFilters: true },
        ADD_TAGS: ['style'],
        FORBID_TAGS: ['script', 'foreignObject', 'iframe', 'object', 'embed'],
        FORBID_ATTR: ['onload', 'onclick', 'onerror', 'onmouseover', 'onfocus', 'onblur'],
      })
    : stripped
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
        .replace(/\son[a-z]+\s*=\s*(['"]).*?\1/gi, '');

  if (!/<svg[\s>]/i.test(clean)) {
    return { ok: false, error: 'File does not contain a valid <svg> root' };
  }

  // Strip any non-internal href/xlink:href attributes and external CSS @import/url()
  const safeHref = clean
    .replace(/\s(?:xlink:)?href\s*=\s*(['"])(?!#)\s*.*?\1/gi, '')
    .replace(/@import\s+[^;]+;/gi, '')
    .replace(/url\(\s*(['"]?)(?!#)(?:https?:|data:|\/\/)[^)]*\1\s*\)/gi, 'none');

  return { ok: true, svg: safeHref };
}

export function extractScopedSvgContent(
  sourceSvg: string,
  scopePrefix: string
): { innerHtml: string; translateX: number; translateY: number; rootStyle?: string; rootFill?: string } | null {
  const openMatch = /<svg\b([^>]*)>/i.exec(sourceSvg);
  const closeIdx = sourceSvg.lastIndexOf('</svg>');
  if (!openMatch || closeIdx < 0) return null;

  const attrsStr = openMatch[1] ?? '';
  let inner = sourceSvg.slice(openMatch.index + openMatch[0].length, closeIdx);

  let translateX = 0;
  let translateY = 0;
  const vbMatch = /\bviewBox\s*=\s*(['"])([^'"]+)\1/i.exec(attrsStr);
  if (vbMatch) {
    const parts = vbMatch[2]!.trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && Number.isFinite(parts[0]) && Number.isFinite(parts[1])) {
      translateX = -parts[0]!;
      translateY = -parts[1]!;
    }
  }

  const ids = new Set<string>();
  inner.replace(/\bid\s*=\s*(['"])([^'"]+)\1/gi, (_m, _q, id: string) => {
    ids.add(id);
    return _m;
  });

  if (ids.size > 0) {
    const cleanScope = scopePrefix.replace(/[^a-zA-Z0-9_-]/g, '_');
    for (const id of ids) {
      const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const scoped = `${cleanScope}_${id}`;
      inner = inner
        .replace(new RegExp(`(\\bid\\s*=\\s*['"])${escaped}(['"])`, 'g'), `$1${scoped}$2`)
        .replace(new RegExp(`url\\(\\s*#${escaped}\\s*\\)`, 'g'), `url(#${scoped})`)
        .replace(new RegExp(`(\\b(?:xlink:)?href\\s*=\\s*['"])#${escaped}(['"])`, 'g'), `$1#${scoped}$2`);
    }
  }

  const fillMatch = /\bfill\s*=\s*(['"])([^'"]+)\1/i.exec(attrsStr);
  const styleMatch = /\bstyle\s*=\s*(['"])([^'"]+)\1/i.exec(attrsStr);

  return {
    innerHtml: inner,
    translateX,
    translateY,
    rootFill: fillMatch?.[2],
    rootStyle: styleMatch?.[2],
  };
}

interface InheritedStyle {
  fill?: string;
  fillOpacity?: string;
  fillRule?: string;
  stroke?: string;
  strokeOpacity?: string;
  strokeWidth?: string;
  strokeLinecap?: string;
  strokeLinejoin?: string;
  opacity?: string;
}

function parseStyleMap(styleAttr: string | null): Record<string, string> {
  const map: Record<string, string> = {};
  if (!styleAttr) return map;
  for (const decl of styleAttr.split(';')) {
    const idx = decl.indexOf(':');
    if (idx <= 0) continue;
    const key = decl.slice(0, idx).trim().toLowerCase();
    const val = decl.slice(idx + 1).trim();
    if (key && val) map[key] = val;
  }
  return map;
}

function parseNumberAttr(val: string | undefined | null, fallback = 0): number {
  if (val === undefined || val === null || val === '') return fallback;
  const trimmed = val.trim();
  if (trimmed.endsWith('%')) {
    const pct = parseFloat(trimmed.slice(0, -1));
    return Number.isFinite(pct) ? pct / 100 : fallback;
  }
  const n = parseFloat(trimmed);
  return Number.isFinite(n) ? n : fallback;
}

function parseSvgLength(val: string | null | undefined, fallback: number): number {
  if (!val) return fallback;
  const n = parseFloat(val.trim());
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function parsePointsList(attr: string | null): Point[] {
  if (!attr) return [];
  const nums = attr.match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g);
  if (!nums) return [];
  const pts: Point[] = [];
  for (let i = 0; i + 1 < nums.length; i += 2) {
    const x = parseFloat(nums[i]!);
    const y = parseFloat(nums[i + 1]!);
    if (Number.isFinite(x) && Number.isFinite(y)) {
      pts.push({ x, y });
    }
  }
  return pts;
}

/**
 * Converts an SVG elliptical arc (x0, y0) -> (x, y) into cubic Bézier curves.
 */
function arcToCubicBeziers(
  x0: number,
  y0: number,
  rxIn: number,
  ryIn: number,
  xAxisRotDeg: number,
  largeArc: boolean,
  sweep: boolean,
  x: number,
  y: number
): Array<{ c1: Point; c2: Point; to: Point }> {
  if (x0 === x && y0 === y) return [];
  let rx = Math.abs(rxIn);
  let ry = Math.abs(ryIn);
  if (rx === 0 || ry === 0) {
    return [{ c1: { x: x0, y: y0 }, c2: { x, y }, to: { x, y } }];
  }

  const phi = (xAxisRotDeg * Math.PI) / 180;
  const cosPhi = Math.cos(phi);
  const sinPhi = Math.sin(phi);

  const dx2 = (x0 - x) / 2;
  const dy2 = (y0 - y) / 2;
  const x1p = cosPhi * dx2 + sinPhi * dy2;
  const y1p = -sinPhi * dx2 + cosPhi * dy2;

  const rxSq = rx * rx;
  const rySq = ry * ry;
  const x1pSq = x1p * x1p;
  const y1pSq = y1p * y1p;

  const lambda = x1pSq / rxSq + y1pSq / rySq;
  if (lambda > 1) {
    const s = Math.sqrt(lambda);
    rx *= s;
    ry *= s;
  }

  const rx2 = rx * rx;
  const ry2 = ry * ry;
  const num = Math.max(0, rx2 * ry2 - rx2 * y1pSq - ry2 * x1pSq);
  const den = rx2 * y1pSq + ry2 * x1pSq;
  const factor = (largeArc === sweep ? -1 : 1) * Math.sqrt(den > 0 ? num / den : 0);
  const cxp = factor * ((rx * y1p) / ry);
  const cyp = factor * (-(ry * x1p) / rx);

  const cx = cosPhi * cxp - sinPhi * cyp + (x0 + x) / 2;
  const cy = sinPhi * cxp + cosPhi * cyp + (y0 + y) / 2;

  const angle = (ux: number, uy: number, vx: number, vy: number) => {
    const dot = ux * vx + uy * vy;
    const len = Math.hypot(ux, uy) * Math.hypot(vx, vy);
    const ratio = len > 0 ? Math.max(-1, Math.min(1, dot / len)) : 1;
    const sign = ux * vy - uy * vx < 0 ? -1 : 1;
    return sign * Math.acos(ratio);
  };

  const theta1 = angle(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
  let dTheta = angle(
    (x1p - cxp) / rx,
    (y1p - cyp) / ry,
    (-x1p - cxp) / rx,
    (-y1p - cyp) / ry
  );
  if (!sweep && dTheta > 0) dTheta -= 2 * Math.PI;
  if (sweep && dTheta < 0) dTheta += 2 * Math.PI;

  const segCount = Math.max(1, Math.ceil(Math.abs(dTheta) / (Math.PI / 2)));
  const delta = dTheta / segCount;
  const t = (4 / 3) * Math.tan(delta / 4);
  const out: Array<{ c1: Point; c2: Point; to: Point }> = [];

  for (let i = 0; i < segCount; i++) {
    const a1 = theta1 + i * delta;
    const a2 = a1 + delta;
    const cos1 = Math.cos(a1);
    const sin1 = Math.sin(a1);
    const cos2 = Math.cos(a2);
    const sin2 = Math.sin(a2);

    const p1x = cos1 - t * sin1;
    const p1y = sin1 + t * cos1;
    const p2x = cos2 + t * sin2;
    const p2y = sin2 - t * cos2;

    const mapPt = (px: number, py: number): Point => ({
      x: cosPhi * rx * px - sinPhi * ry * py + cx,
      y: sinPhi * rx * px + cosPhi * ry * py + cy,
    });

    out.push({
      c1: mapPt(p1x, p1y),
      c2: mapPt(p2x, p2y),
      to: i === segCount - 1 ? { x, y } : mapPt(cos2, sin2),
    });
  }
  return out;
}

function tokenizePathD(d: string): string[] {
  const tokens: string[] = [];
  const re = /([a-zA-Z])|([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(d)) !== null) {
    tokens.push(m[0]);
  }
  return tokens;
}

export function parseSvgPathD(d: string): {
  segments: PathSegment[];
  bounds: { x: number; y: number; width: number; height: number };
} {
  const tokens = tokenizePathD(d);
  const absSegments: PathSegment[] = [];
  let i = 0;
  let cmd = '';
  let cx = 0;
  let cy = 0;
  let startX = 0;
  let startY = 0;
  let lastCubicCtrl: Point | null = null;
  let lastQuadCtrl: Point | null = null;

  const nextNum = (): number => {
    const val = parseFloat(tokens[i++] ?? '0');
    return Number.isFinite(val) ? val : 0;
  };
  const hasMoreNums = (): boolean =>
    i < tokens.length && !/^[a-zA-Z]$/.test(tokens[i]!);

  const pushSeg = (command: PathSegment['command']) => {
    absSegments.push({ id: createId('seg'), command });
  };

  while (i < tokens.length) {
    if (/^[a-zA-Z]$/.test(tokens[i]!)) {
      cmd = tokens[i++]!;
      if (cmd === 'Z' || cmd === 'z') {
        pushSeg({ kind: 'Z' });
        cx = startX;
        cy = startY;
        lastCubicCtrl = null;
        lastQuadCtrl = null;
        continue;
      }
    }
    if (!cmd) break;

    if (!hasMoreNums()) break;

    switch (cmd) {
      case 'M':
      case 'm': {
        const rel = cmd === 'm';
        const nx = nextNum() + (rel ? cx : 0);
        const ny = nextNum() + (rel ? cy : 0);
        cx = nx;
        cy = ny;
        startX = nx;
        startY = ny;
        pushSeg({ kind: 'M', to: { x: nx, y: ny } });
        lastCubicCtrl = null;
        lastQuadCtrl = null;
        // Subsequent pairs after M/m are treated as L/l
        cmd = rel ? 'l' : 'L';
        break;
      }
      case 'L':
      case 'l': {
        const rel = cmd === 'l';
        const nx = nextNum() + (rel ? cx : 0);
        const ny = nextNum() + (rel ? cy : 0);
        cx = nx;
        cy = ny;
        pushSeg({ kind: 'L', to: { x: nx, y: ny } });
        lastCubicCtrl = null;
        lastQuadCtrl = null;
        break;
      }
      case 'H':
      case 'h': {
        const rel = cmd === 'h';
        const nx = nextNum() + (rel ? cx : 0);
        cx = nx;
        pushSeg({ kind: 'L', to: { x: nx, y: cy } });
        lastCubicCtrl = null;
        lastQuadCtrl = null;
        break;
      }
      case 'V':
      case 'v': {
        const rel = cmd === 'v';
        const ny = nextNum() + (rel ? cy : 0);
        cy = ny;
        pushSeg({ kind: 'L', to: { x: cx, y: ny } });
        lastCubicCtrl = null;
        lastQuadCtrl = null;
        break;
      }
      case 'C':
      case 'c': {
        const rel = cmd === 'c';
        const c1x = nextNum() + (rel ? cx : 0);
        const c1y = nextNum() + (rel ? cy : 0);
        const c2x = nextNum() + (rel ? cx : 0);
        const c2y = nextNum() + (rel ? cy : 0);
        const nx = nextNum() + (rel ? cx : 0);
        const ny = nextNum() + (rel ? cy : 0);
        pushSeg({
          kind: 'C',
          control1: { x: c1x, y: c1y },
          control2: { x: c2x, y: c2y },
          to: { x: nx, y: ny },
        });
        lastCubicCtrl = { x: c2x, y: c2y };
        lastQuadCtrl = null;
        cx = nx;
        cy = ny;
        break;
      }
      case 'S':
      case 's': {
        const rel = cmd === 's';
        const c1x = lastCubicCtrl ? 2 * cx - lastCubicCtrl.x : cx;
        const c1y = lastCubicCtrl ? 2 * cy - lastCubicCtrl.y : cy;
        const c2x = nextNum() + (rel ? cx : 0);
        const c2y = nextNum() + (rel ? cy : 0);
        const nx = nextNum() + (rel ? cx : 0);
        const ny = nextNum() + (rel ? cy : 0);
        pushSeg({
          kind: 'C',
          control1: { x: c1x, y: c1y },
          control2: { x: c2x, y: c2y },
          to: { x: nx, y: ny },
        });
        lastCubicCtrl = { x: c2x, y: c2y };
        lastQuadCtrl = null;
        cx = nx;
        cy = ny;
        break;
      }
      case 'Q':
      case 'q': {
        const rel = cmd === 'q';
        const qx = nextNum() + (rel ? cx : 0);
        const qy = nextNum() + (rel ? cy : 0);
        const nx = nextNum() + (rel ? cx : 0);
        const ny = nextNum() + (rel ? cy : 0);
        pushSeg({
          kind: 'Q',
          control: { x: qx, y: qy },
          to: { x: nx, y: ny },
        });
        lastQuadCtrl = { x: qx, y: qy };
        lastCubicCtrl = null;
        cx = nx;
        cy = ny;
        break;
      }
      case 'T':
      case 't': {
        const rel = cmd === 't';
        const qx: number = lastQuadCtrl ? 2 * cx - lastQuadCtrl.x : cx;
        const qy: number = lastQuadCtrl ? 2 * cy - lastQuadCtrl.y : cy;
        const nx = nextNum() + (rel ? cx : 0);
        const ny = nextNum() + (rel ? cy : 0);
        pushSeg({
          kind: 'Q',
          control: { x: qx, y: qy },
          to: { x: nx, y: ny },
        });
        lastQuadCtrl = { x: qx, y: qy };
        lastCubicCtrl = null;
        cx = nx;
        cy = ny;
        break;
      }
      case 'A':
      case 'a': {
        const rel = cmd === 'a';
        const rx = nextNum();
        const ry = nextNum();
        const rot = nextNum();
        const largeArc = nextNum() !== 0;
        const sweep = nextNum() !== 0;
        const nx = nextNum() + (rel ? cx : 0);
        const ny = nextNum() + (rel ? cy : 0);
        const cubics = arcToCubicBeziers(cx, cy, rx, ry, rot, largeArc, sweep, nx, ny);
        for (const c of cubics) {
          pushSeg({ kind: 'C', control1: c.c1, control2: c.c2, to: c.to });
        }
        lastCubicCtrl = null;
        lastQuadCtrl = null;
        cx = nx;
        cy = ny;
        break;
      }
      default:
        i++;
        break;
    }
  }

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  const include = (p: Point) => {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  };
  for (const seg of absSegments) {
    const c = seg.command;
    if (c.kind === 'M' || c.kind === 'L') include(c.to);
    else if (c.kind === 'Q') {
      include(c.control);
      include(c.to);
    } else if (c.kind === 'C') {
      include(c.control1);
      include(c.control2);
      include(c.to);
    }
  }

  if (!Number.isFinite(minX)) {
    minX = 0;
    minY = 0;
    maxX = 1;
    maxY = 1;
  }
  const width = Math.max(1, maxX - minX);
  const height = Math.max(1, maxY - minY);

  const relSegments: PathSegment[] = absSegments.map((seg) => {
    const c = seg.command;
    if (c.kind === 'M' || c.kind === 'L') {
      return { id: seg.id, command: { kind: c.kind, to: { x: c.to.x - minX, y: c.to.y - minY } } };
    }
    if (c.kind === 'Q') {
      return {
        id: seg.id,
        command: {
          kind: 'Q',
          control: { x: c.control.x - minX, y: c.control.y - minY },
          to: { x: c.to.x - minX, y: c.to.y - minY },
        },
      };
    }
    if (c.kind === 'C') {
      return {
        id: seg.id,
        command: {
          kind: 'C',
          control1: { x: c.control1.x - minX, y: c.control1.y - minY },
          control2: { x: c.control2.x - minX, y: c.control2.y - minY },
          to: { x: c.to.x - minX, y: c.to.y - minY },
        },
      };
    }
    return seg;
  });

  return {
    segments: relSegments,
    bounds: { x: minX, y: minY, width, height },
  };
}

function parseDefsGradients(svgEl: Element): Map<string, Paint> {
  const map = new Map<string, Paint>();
  const grads = svgEl.querySelectorAll('linearGradient, radialGradient');
  for (const grad of grads) {
    const id = grad.getAttribute('id');
    if (!id) continue;
    const tag = grad.tagName.toLowerCase();
    const units =
      grad.getAttribute('gradientUnits') === 'userSpaceOnUse'
        ? ('userSpaceOnUse' as const)
        : ('objectBoundingBox' as const);

    const stops: GradientStop[] = [];
    const stopEls = grad.querySelectorAll('stop');
    stopEls.forEach((st, idx) => {
      const styleMap = parseStyleMap(st.getAttribute('style'));
      const offsetRaw = st.getAttribute('offset') ?? '0';
      const offset = Math.max(0, Math.min(1, parseNumberAttr(offsetRaw, idx === 0 ? 0 : 1)));
      const color = styleMap['stop-color'] ?? st.getAttribute('stop-color') ?? '#000000';
      const opacity = parseNumberAttr(
        styleMap['stop-opacity'] ?? st.getAttribute('stop-opacity'),
        1
      );
      stops.push({ id: createId('stop'), offset, color, opacity });
    });

    if (stops.length === 0) continue;

    if (tag === 'lineargradient') {
      const x1 = parseNumberAttr(grad.getAttribute('x1'), 0);
      const y1 = parseNumberAttr(grad.getAttribute('y1'), 0);
      const x2 = parseNumberAttr(grad.getAttribute('x2'), 1);
      const y2 = parseNumberAttr(grad.getAttribute('y2'), 0);
      map.set(id, {
        kind: 'linearGradient',
        stops,
        start: { x: x1, y: y1 },
        end: { x: x2, y: y2 },
        opacity: 1,
        units,
      });
    } else {
      const cx = parseNumberAttr(grad.getAttribute('cx'), 0.5);
      const cy = parseNumberAttr(grad.getAttribute('cy'), 0.5);
      const r = parseNumberAttr(grad.getAttribute('r'), 0.5);
      map.set(id, {
        kind: 'radialGradient',
        stops,
        start: { x: cx, y: cy },
        end: { x: cx + r, y: cy },
        opacity: 1,
        units,
      });
    }
  }
  return map;
}

function resolvePaintValue(
  raw: string,
  opacity: number,
  gradients: Map<string, Paint>
): Paint | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === 'none' || trimmed === 'transparent') return null;
  const urlMatch = /^url\(\s*#([^)\s'"]+)\s*\)$/i.exec(trimmed);
  if (urlMatch) {
    const grad = gradients.get(urlMatch[1]!);
    if (grad) {
      return { ...grad, opacity: grad.opacity * opacity };
    }
    return null;
  }
  return { kind: 'solid', color: trimmed, opacity };
}

export function parseSvgToArtworkDocument(sanitizedSvg: string, name: string): ArtworkDocument {
  const artId = createId<'artwork'>('art');
  const parser = new DOMParser();
  const doc = parser.parseFromString(sanitizedSvg, 'image/svg+xml');
  const svgEl = doc.querySelector('svg');

  let vbMinX = 0;
  let vbMinY = 0;
  let width = parseSvgLength(svgEl?.getAttribute('width'), 512);
  let height = parseSvgLength(svgEl?.getAttribute('height'), 512);
  const viewBox = svgEl?.getAttribute('viewBox');
  if (viewBox) {
    const parts = viewBox.trim().split(/[\s,]+/).map(Number);
    if (
      parts.length === 4 &&
      Number.isFinite(parts[0]) &&
      Number.isFinite(parts[1]) &&
      Number.isFinite(parts[2]) &&
      Number.isFinite(parts[3]) &&
      parts[2]! > 0 &&
      parts[3]! > 0
    ) {
      vbMinX = parts[0]!;
      vbMinY = parts[1]!;
      width = parts[2]!;
      height = parts[3]!;
    }
  }

  const gradients = svgEl ? parseDefsGradients(svgEl) : new Map<string, Paint>();
  const rootNodeIds: NodeId[] = [];
  const nodes: Record<string, ArtworkNode> = {};
  let nodeCounter = 0;
  const MAX_NODES = 5000;

  const visitElement = (el: Element, inherited: InheritedStyle): NodeId | null => {
    if (nodeCounter >= MAX_NODES) return null;
    const tag = el.tagName.toLowerCase();
    if (tag === 'defs' || tag === 'title' || tag === 'desc' || tag === 'metadata' || tag === 'style') {
      return null;
    }

    const styleMap = parseStyleMap(el.getAttribute('style'));
    const getProp = (prop: string, inh?: string): string | undefined =>
      styleMap[prop] ?? el.getAttribute(prop) ?? inh;

    if (getProp('display') === 'none' || getProp('visibility') === 'hidden') {
      return null;
    }

    const nextInherited: InheritedStyle = {
      fill: getProp('fill', inherited.fill),
      fillOpacity: getProp('fill-opacity', inherited.fillOpacity),
      fillRule: getProp('fill-rule', inherited.fillRule),
      stroke: getProp('stroke', inherited.stroke),
      strokeOpacity: getProp('stroke-opacity', inherited.strokeOpacity),
      strokeWidth: getProp('stroke-width', inherited.strokeWidth),
      strokeLinecap: getProp('stroke-linecap', inherited.strokeLinecap),
      strokeLinejoin: getProp('stroke-linejoin', inherited.strokeLinejoin),
      opacity: getProp('opacity', inherited.opacity),
    };

    const svgTransform = el.getAttribute('transform') ?? undefined;
    const nodeOpacity = parseNumberAttr(styleMap['opacity'] ?? el.getAttribute('opacity'), 1);

    if (tag === 'g' || tag === 'svg') {
      const childIds: NodeId[] = [];
      for (const child of Array.from(el.children)) {
        const cid = visitElement(child, nextInherited);
        if (cid) childIds.push(cid);
      }
      if (childIds.length === 0) return null;

      nodeCounter++;
      const groupId = createId<'artworkNode'>('node');
      nodes[groupId] = {
        id: groupId,
        name: el.getAttribute('id') || `Group ${nodeCounter}`,
        kind: 'group',
        childIds,
        transform: {
          position: { x: 0, y: 0 },
          size: { width, height },
          rotationDeg: 0,
          flipX: false,
          flipY: false,
          anchor: { x: 0.5, y: 0.5 },
        },
        appearance: {
          opacity: nodeOpacity,
          fills: [],
          strokes: [],
          effects: [],
        },
        visible: true,
        locked: false,
        ...(svgTransform ? { svgTransform } : {}),
      };
      return groupId;
    }

    const fillRaw = nextInherited.fill ?? '#000000';
    const fillOpacity = parseNumberAttr(nextInherited.fillOpacity, 1);
    const fillPaint = resolvePaintValue(fillRaw, fillOpacity, gradients);

    const strokeRaw = nextInherited.stroke;
    const strokeOpacity = parseNumberAttr(nextInherited.strokeOpacity, 1);
    const strokePaint = strokeRaw ? resolvePaintValue(strokeRaw, strokeOpacity, gradients) : null;
    const strokeWidth = parseNumberAttr(nextInherited.strokeWidth, strokePaint ? 1 : 0);
    const cap: 'butt' | 'round' | 'square' =
      nextInherited.strokeLinecap === 'butt' || nextInherited.strokeLinecap === 'square'
        ? nextInherited.strokeLinecap
        : 'round';
    const join: 'miter' | 'round' | 'bevel' =
      nextInherited.strokeLinejoin === 'miter' || nextInherited.strokeLinejoin === 'bevel'
        ? nextInherited.strokeLinejoin
        : 'round';
    const fillRule = nextInherited.fillRule === 'evenodd' ? ('evenodd' as const) : ('nonzero' as const);

    const baseAppearance = {
      opacity: nodeOpacity,
      fills: fillPaint ? [{ id: 'f1', paint: fillPaint, enabled: true }] : [],
      strokes:
        strokePaint && strokeWidth > 0
          ? [
              {
                id: 's1',
                paint: strokePaint,
                width: strokeWidth,
                cap,
                join,
                enabled: true,
              },
            ]
          : [],
      effects: [],
    };

    const nodeId = createId<'artworkNode'>('node');

    if (tag === 'rect') {
      nodeCounter++;
      const x = parseNumberAttr(el.getAttribute('x'), 0);
      const y = parseNumberAttr(el.getAttribute('y'), 0);
      const w = Math.max(1, parseNumberAttr(el.getAttribute('width'), 100));
      const h = Math.max(1, parseNumberAttr(el.getAttribute('height'), 100));
      const rx = parseNumberAttr(el.getAttribute('rx') ?? el.getAttribute('ry'), 0);
      nodes[nodeId] = {
        id: nodeId,
        name: el.getAttribute('id') || `Rect ${nodeCounter}`,
        kind: 'shape',
        geometry: { kind: 'rectangle', radius: rx },
        transform: {
          position: { x, y },
          size: { width: w, height: h },
          rotationDeg: 0,
          flipX: false,
          flipY: false,
          anchor: { x: 0.5, y: 0.5 },
        },
        appearance: baseAppearance,
        visible: true,
        locked: false,
        ...(svgTransform ? { svgTransform } : {}),
      };
      return nodeId;
    }

    if (tag === 'circle' || tag === 'ellipse') {
      nodeCounter++;
      const cx = parseNumberAttr(el.getAttribute('cx'), 0);
      const cy = parseNumberAttr(el.getAttribute('cy'), 0);
      const rx = parseNumberAttr(el.getAttribute('rx') ?? el.getAttribute('r'), 40);
      const ry = parseNumberAttr(el.getAttribute('ry') ?? el.getAttribute('r'), 40);
      nodes[nodeId] = {
        id: nodeId,
        name: el.getAttribute('id') || `Ellipse ${nodeCounter}`,
        kind: 'shape',
        geometry: { kind: 'ellipse' },
        transform: {
          position: { x: cx - rx, y: cy - ry },
          size: { width: Math.max(1, rx * 2), height: Math.max(1, ry * 2) },
          rotationDeg: 0,
          flipX: false,
          flipY: false,
          anchor: { x: 0.5, y: 0.5 },
        },
        appearance: baseAppearance,
        visible: true,
        locked: false,
        ...(svgTransform ? { svgTransform } : {}),
      };
      return nodeId;
    }

    if (tag === 'line') {
      nodeCounter++;
      const x1 = parseNumberAttr(el.getAttribute('x1'), 0);
      const y1 = parseNumberAttr(el.getAttribute('y1'), 0);
      const x2 = parseNumberAttr(el.getAttribute('x2'), 0);
      const y2 = parseNumberAttr(el.getAttribute('y2'), 0);
      const minX = Math.min(x1, x2);
      const minY = Math.min(y1, y2);
      const w = Math.max(1, Math.abs(x2 - x1));
      const h = Math.max(1, Math.abs(y2 - y1));
      nodes[nodeId] = {
        id: nodeId,
        name: el.getAttribute('id') || `Line ${nodeCounter}`,
        kind: 'shape',
        geometry: {
          kind: 'line',
          from: { x: x1 - minX, y: y1 - minY },
          to: { x: x2 - minX, y: y2 - minY },
          arrowStart: false,
          arrowEnd: false,
        },
        transform: {
          position: { x: minX, y: minY },
          size: { width: w, height: h },
          rotationDeg: 0,
          flipX: false,
          flipY: false,
          anchor: { x: 0.5, y: 0.5 },
        },
        appearance: baseAppearance,
        visible: true,
        locked: false,
        ...(svgTransform ? { svgTransform } : {}),
      };
      return nodeId;
    }

    if (tag === 'polygon' || tag === 'polyline') {
      const pts = parsePointsList(el.getAttribute('points'));
      if (pts.length === 0) return null;
      nodeCounter++;
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (const p of pts) {
        if (p.x < minX) minX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.x > maxX) maxX = p.x;
        if (p.y > maxY) maxY = p.y;
      }
      const w = Math.max(1, maxX - minX);
      const h = Math.max(1, maxY - minY);
      const relPts = pts.map((p) => ({ x: p.x - minX, y: p.y - minY }));
      if (tag === 'polygon') {
        nodes[nodeId] = {
          id: nodeId,
          name: el.getAttribute('id') || `Polygon ${nodeCounter}`,
          kind: 'shape',
          geometry: { kind: 'polygon', points: relPts },
          transform: {
            position: { x: minX, y: minY },
            size: { width: w, height: h },
            rotationDeg: 0,
            flipX: false,
            flipY: false,
            anchor: { x: 0.5, y: 0.5 },
          },
          appearance: baseAppearance,
          visible: true,
          locked: false,
          ...(svgTransform ? { svgTransform } : {}),
        };
      } else {
        const segments: PathSegment[] = relPts.map((p, idx) => ({
          id: createId('seg'),
          command: { kind: idx === 0 ? 'M' : 'L', to: p },
        }));
        nodes[nodeId] = {
          id: nodeId,
          name: el.getAttribute('id') || `Polyline ${nodeCounter}`,
          kind: 'shape',
          geometry: { kind: 'path', segments, fillRule },
          transform: {
            position: { x: minX, y: minY },
            size: { width: w, height: h },
            rotationDeg: 0,
            flipX: false,
            flipY: false,
            anchor: { x: 0.5, y: 0.5 },
          },
          appearance: baseAppearance,
          visible: true,
          locked: false,
          ...(svgTransform ? { svgTransform } : {}),
        };
      }
      return nodeId;
    }

    if (tag === 'path') {
      const d = el.getAttribute('d');
      if (!d) return null;
      const { segments, bounds } = parseSvgPathD(d);
      if (segments.length === 0) return null;
      nodeCounter++;
      nodes[nodeId] = {
        id: nodeId,
        name: el.getAttribute('id') || `Path ${nodeCounter}`,
        kind: 'shape',
        geometry: { kind: 'path', segments, fillRule },
        transform: {
          position: { x: bounds.x, y: bounds.y },
          size: { width: bounds.width, height: bounds.height },
          rotationDeg: 0,
          flipX: false,
          flipY: false,
          anchor: { x: 0.5, y: 0.5 },
        },
        appearance: baseAppearance,
        visible: true,
        locked: false,
        ...(svgTransform ? { svgTransform } : {}),
      };
      return nodeId;
    }

    if (tag === 'text') {
      nodeCounter++;
      const x = parseNumberAttr(el.getAttribute('x'), 20);
      const y = parseNumberAttr(el.getAttribute('y'), 40);
      const fontSize = parseNumberAttr(
        styleMap['font-size'] ?? el.getAttribute('font-size'),
        28
      );
      const fontFamily =
        styleMap['font-family'] ?? el.getAttribute('font-family') ?? 'Inter';
      const fontWeight = parseNumberAttr(
        styleMap['font-weight'] ?? el.getAttribute('font-weight'),
        600
      );
      nodes[nodeId] = {
        id: nodeId,
        name: el.getAttribute('id') || `Text ${nodeCounter}`,
        kind: 'text',
        text: el.textContent || 'Text',
        style: {
          fontFamily,
          fontSize,
          fontWeight,
          italic: (styleMap['font-style'] ?? el.getAttribute('font-style')) === 'italic',
          underline: false,
          lineHeight: 1.2,
          letterSpacing: 0,
          align: 'left',
          direction: 'auto',
        },
        transform: {
          position: { x, y },
          size: { width: Math.max(40, (el.textContent?.length ?? 4) * fontSize * 0.6), height: fontSize * 1.4 },
          rotationDeg: 0,
          flipX: false,
          flipY: false,
          anchor: { x: 0.5, y: 0.5 },
        },
        appearance: baseAppearance,
        visible: true,
        locked: false,
        ...(svgTransform ? { svgTransform } : {}),
      };
      return nodeId;
    }

    return null;
  };

  if (svgEl) {
    for (const child of Array.from(svgEl.children)) {
      const nid = visitElement(child, {});
      if (nid) rootNodeIds.push(nid);
    }
  }

  // Normalize non-zero viewBox minX/minY so artboard always starts at (0, 0)
  if ((vbMinX !== 0 || vbMinY !== 0) && rootNodeIds.length > 0) {
    const offsetGroupId = createId<'artworkNode'>('node');
    nodes[offsetGroupId] = {
      id: offsetGroupId,
      name: 'ViewBox Offset',
      kind: 'group',
      childIds: [...rootNodeIds],
      transform: {
        position: { x: 0, y: 0 },
        size: { width, height },
        rotationDeg: 0,
        flipX: false,
        flipY: false,
        anchor: { x: 0.5, y: 0.5 },
      },
      appearance: { opacity: 1, fills: [], strokes: [], effects: [] },
      visible: true,
      locked: false,
      svgTransform: `translate(${-vbMinX} ${-vbMinY})`,
    };
    rootNodeIds.length = 0;
    rootNodeIds.push(offsetGroupId);
  }

  return {
    id: artId,
    name,
    revision: 1,
    artboard: { width, height },
    registration: { x: 0.5, y: 0.5 },
    rootNodeIds,
    nodes,
    documentColors: [],
    sourceSvg: sanitizedSvg,
  };
}

/**
 * Recovers previously imported SVG artworks that have `sourceSvg` preserved
 * but lost vector nodes during an earlier incomplete import, preserving IDs and references.
 */
export function recoverArtworkFromSourceSvg(artwork: ArtworkDocument): ArtworkDocument {
  if (!artwork.sourceSvg || artwork.revision !== 1) return artwork;
  const reparsed = parseSvgToArtworkDocument(artwork.sourceSvg, artwork.name);
  if (reparsed.rootNodeIds.length <= artwork.rootNodeIds.length && Object.keys(artwork.nodes).length > 1) {
    return artwork;
  }
  return {
    ...reparsed,
    id: artwork.id,
    name: artwork.name,
    revision: artwork.revision,
    registration: artwork.registration,
  };
}
