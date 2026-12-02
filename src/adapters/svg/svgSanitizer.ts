import DOMPurify from 'dompurify';
import { createId } from '../../domain/ids';
import type { ArtworkDocument, ArtworkNode, NodeId } from '../../domain/models';

export const MAX_SVG_BYTES = 5 * 1024 * 1024; // 5 MiB

export function sanitizeSvgMarkup(rawSvg: string): { ok: true; svg: string } | { ok: false; error: string } {
  if (rawSvg.length > MAX_SVG_BYTES) {
    return { ok: false, error: 'SVG file exceeds 5 MiB limit' };
  }
  const hasDomPurify = typeof DOMPurify?.sanitize === 'function' && typeof window !== 'undefined';
  const clean = hasDomPurify
    ? DOMPurify.sanitize(rawSvg, {
        USE_PROFILES: { svg: true, svgFilters: true },
        FORBID_TAGS: ['script', 'foreignObject', 'iframe', 'object', 'embed'],
        FORBID_ATTR: ['onload', 'onclick', 'onerror', 'onmouseover', 'href', 'xlink:href'],
      })
    : rawSvg
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
        .replace(/\son[a-z]+\s*=\s*(['"]).*?\1/gi, '');
  if (!clean.includes('<svg')) {
    return { ok: false, error: 'File does not contain a valid <svg> root' };
  }
  return { ok: true, svg: clean };
}

export function parseSvgToArtworkDocument(sanitizedSvg: string, name: string): ArtworkDocument {
  const artId = createId<'artwork'>('art');
  const parser = new DOMParser();
  const doc = parser.parseFromString(sanitizedSvg, 'image/svg+xml');
  const svgEl = doc.querySelector('svg');

  let width = 512;
  let height = 512;
  const viewBox = svgEl?.getAttribute('viewBox');
  if (viewBox) {
    const parts = viewBox.trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && Number.isFinite(parts[2]) && Number.isFinite(parts[3]) && parts[2]! > 0 && parts[3]! > 0) {
      width = parts[2]!;
      height = parts[3]!;
    }
  } else {
    const wAttr = Number(svgEl?.getAttribute('width'));
    const hAttr = Number(svgEl?.getAttribute('height'));
    if (Number.isFinite(wAttr) && wAttr > 0) width = wAttr;
    if (Number.isFinite(hAttr) && hAttr > 0) height = hAttr;
  }

  const rootNodeIds: NodeId[] = [];
  const nodes: Record<string, ArtworkNode> = {};

  const elements = svgEl ? Array.from(svgEl.querySelectorAll('rect, circle, ellipse, path, text')) : [];
  for (let i = 0; i < Math.min(elements.length, 200); i++) {
    const el = elements[i]!;
    const tag = el.tagName.toLowerCase();
    const nodeId = createId<'artworkNode'>('node');
    const fill = el.getAttribute('fill') || '#8B7CF6';
    const stroke = el.getAttribute('stroke');
    const strokeWidth = Number(el.getAttribute('stroke-width')) || 0;

    const baseAppearance = {
      opacity: Number(el.getAttribute('opacity') ?? 1) || 1,
      fills: fill === 'none' ? [] : [{ id: 'f1', paint: { kind: 'solid' as const, color: fill, opacity: 1 }, enabled: true }],
      strokes:
        stroke && stroke !== 'none'
          ? [
              {
                id: 's1',
                paint: { kind: 'solid' as const, color: stroke, opacity: 1 },
                width: strokeWidth || 2,
                cap: 'round' as const,
                join: 'round' as const,
                enabled: true,
              },
            ]
          : [],
      effects: [],
    };

    if (tag === 'rect') {
      const x = Number(el.getAttribute('x')) || 0;
      const y = Number(el.getAttribute('y')) || 0;
      const w = Math.max(1, Number(el.getAttribute('width')) || 100);
      const h = Math.max(1, Number(el.getAttribute('height')) || 100);
      const rx = Number(el.getAttribute('rx')) || 0;
      nodes[nodeId] = {
        id: nodeId,
        name: el.getAttribute('id') || `Rect ${i + 1}`,
        kind: 'shape',
        geometry: { kind: 'rectangle', radius: rx },
        transform: { position: { x, y }, size: { width: w, height: h }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        appearance: baseAppearance,
        visible: true,
        locked: false,
      };
      rootNodeIds.push(nodeId);
    } else if (tag === 'circle' || tag === 'ellipse') {
      const cx = Number(el.getAttribute('cx')) || 0;
      const cy = Number(el.getAttribute('cy')) || 0;
      const rx = Number(el.getAttribute('rx') ?? el.getAttribute('r')) || 40;
      const ry = Number(el.getAttribute('ry') ?? el.getAttribute('r')) || 40;
      nodes[nodeId] = {
        id: nodeId,
        name: el.getAttribute('id') || `Ellipse ${i + 1}`,
        kind: 'shape',
        geometry: { kind: 'ellipse' },
        transform: { position: { x: cx - rx, y: cy - ry }, size: { width: rx * 2, height: ry * 2 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        appearance: baseAppearance,
        visible: true,
        locked: false,
      };
      rootNodeIds.push(nodeId);
    } else if (tag === 'text') {
      const x = Number(el.getAttribute('x')) || 20;
      const y = Number(el.getAttribute('y')) || 40;
      nodes[nodeId] = {
        id: nodeId,
        name: el.getAttribute('id') || `Text ${i + 1}`,
        kind: 'text',
        text: el.textContent || 'Text',
        style: { fontFamily: 'Inter', fontSize: 28, fontWeight: 600, italic: false, underline: false, lineHeight: 1.2, letterSpacing: 0, align: 'left', direction: 'auto' },
        transform: { position: { x, y }, size: { width: 200, height: 40 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        appearance: baseAppearance,
        visible: true,
        locked: false,
      };
      rootNodeIds.push(nodeId);
    }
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
  };
}
