import type {
  Easing,
  StyleAnimationSpec,
  TextAnimateBy,
  TextOrder,
  Transform,
} from '../domain/models';

export interface EvaluatedTextUnit {
  text: string;
  lineIndex: number;
  offsetX: number;
  offsetY: number;
  rotationDeg: number;
  scale: number;
  opacity: number;
}

export interface StyleEvalTarget {
  transform: Transform;
  opacity: number;
  offsetX: number;
  offsetY: number;
  offsetRotationDeg: number;
  squashX: number;
  squashY: number;
  textUnits?: EvaluatedTextUnit[];
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Deterministic PRNG for seeded random text orders and glitch offsets. */
function seededRandom(seed: number): number {
  let t = (seed + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** Piecewise linear/smoothstop sampler over normalized [t, value] stops. */
function sampleStops(stops: readonly [number, number][], p: number): number {
  const t = clamp(p, 0, 1);
  if (stops.length === 0) return 0;
  if (t <= stops[0]![0]) return stops[0]![1];
  for (let i = 1; i < stops.length; i++) {
    const [t0, v0] = stops[i - 1]!;
    const [t1, v1] = stops[i]!;
    if (t <= t1) {
      const u = (t - t0) / Math.max(0.0001, t1 - t0);
      const smooth = u * u * (3 - 2 * u);
      return lerp(v0, v1, smooth);
    }
  }
  return stops[stops.length - 1]![1];
}

export function segmentTextUnits(
  text: string,
  animateBy: TextAnimateBy
): { text: string; lineIndex: number }[] {
  if (!text) return [];
  const lines = text.split('\n');
  const units: { text: string; lineIndex: number }[] = [];

  for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
    const line = lines[lineIndex] ?? '';
    if (animateBy === 'line') {
      units.push({ text: line || '\u00a0', lineIndex });
      continue;
    }

    if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
      const seg = new Intl.Segmenter(undefined, {
        granularity: animateBy === 'word' ? 'word' : 'grapheme',
      });
      for (const part of seg.segment(line)) {
        units.push({ text: part.segment, lineIndex });
      }
    } else if (animateBy === 'word') {
      for (const token of line.split(/(\s+)/)) {
        if (token) units.push({ text: token, lineIndex });
      }
    } else {
      for (const ch of Array.from(line)) {
        units.push({ text: ch, lineIndex });
      }
    }
  }
  return units;
}

function buildOrderIndices(count: number, order: TextOrder, seed: number): number[] {
  const indices = Array.from({ length: count }, (_, i) => i);
  if (order === 'reverse') return indices.reverse();
  if (order === 'random') {
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(seededRandom(seed + i * 31) * (i + 1));
      const tmp = indices[i]!;
      indices[i] = indices[j]!;
      indices[j] = tmp;
    }
  }
  return indices;
}

function applyBasicStyle(
  state: StyleEvalTarget,
  baseTransform: Transform,
  baseOpacity: number,
  spec: Extract<StyleAnimationSpec, { kind: 'basic' }>,
  p: number
): void {
  switch (spec.channel) {
    case 'position': {
      const d = spec.distance;
      if (spec.mode === 'custom') {
        if (spec.axis === 'x' || spec.axis === 'both') {
          state.transform.position.x = lerp(spec.startX, spec.endX, p);
        }
        if (spec.axis === 'y' || spec.axis === 'both') {
          state.transform.position.y = lerp(spec.startY, spec.endY, p);
        }
      } else {
        const dx = spec.direction === 'left' ? -d : spec.direction === 'right' ? d : 0;
        const dy = spec.direction === 'top' ? -d : spec.direction === 'bottom' ? d : 0;
        const factor = spec.mode === 'in' ? 1 - p : p;
        state.offsetX += dx * factor;
        state.offsetY += dy * factor;
      }
      break;
    }
    case 'scale': {
      if (spec.mode === 'custom') {
        const sx = lerp(spec.startX / 100, spec.endX / 100, p);
        const sy = lerp(spec.startY / 100, spec.endY / 100, p);
        const baseScaleX = baseTransform.scale?.x ?? 1;
        const baseScaleY = baseTransform.scale?.y ?? 1;
        state.transform.scale = {
          x: spec.axis === 'y' ? baseScaleX : sx,
          y: spec.axis === 'x' ? baseScaleY : sy,
        };
      } else {
        const mult = spec.amountPct / 100;
        const factor = spec.mode === 'in' ? lerp(mult, 1, p) : lerp(1, mult, p);
        state.squashX *= factor;
        state.squashY *= factor;
      }
      break;
    }
    case 'rotation': {
      if (spec.mode === 'custom') {
        state.transform.rotationDeg = lerp(spec.startDeg, spec.endDeg, p);
      } else {
        const sign = spec.direction === 'ccw' ? -1 : 1;
        const delta =
          spec.mode === 'in'
            ? lerp(-sign * spec.amountDeg, 0, p)
            : lerp(0, sign * spec.amountDeg, p);
        state.offsetRotationDeg += delta;
      }
      break;
    }
    case 'size': {
      if (spec.mode === 'custom') {
        state.transform.size = {
          width:
            spec.axis === 'y'
              ? baseTransform.size.width
              : Math.max(16, lerp(spec.startW, spec.endW, p)),
          height:
            spec.axis === 'x'
              ? baseTransform.size.height
              : Math.max(16, lerp(spec.startH, spec.endH, p)),
        };
      } else {
        const delta = Math.max(0, spec.amountPx);
        const targetW = Math.max(16, baseTransform.size.width - delta);
        const targetH = Math.max(16, baseTransform.size.height - delta);
        state.transform.size = {
          width: spec.mode === 'in' ? lerp(targetW, baseTransform.size.width, p) : lerp(baseTransform.size.width, targetW, p),
          height: spec.mode === 'in' ? lerp(targetH, baseTransform.size.height, p) : lerp(baseTransform.size.height, targetH, p),
        };
      }
      break;
    }
    case 'opacity': {
      if (spec.mode === 'custom') {
        state.opacity = clamp(lerp(spec.startPct / 100, spec.endPct / 100, p), 0, 1);
      } else {
        const targetMult = clamp(spec.amountPct / 100, 0, 1);
        const mult = spec.mode === 'in' ? lerp(targetMult, 1, p) : lerp(1, targetMult, p);
        state.opacity = clamp(baseOpacity * mult, 0, 1);
      }
      break;
    }
  }
}

function applyObjectPreset(
  state: StyleEvalTarget,
  spec: Extract<StyleAnimationSpec, { kind: 'preset' }>,
  p: number
): void {
  const d = spec.distance ?? 200;
  const amt = spec.amount ?? 1;
  const slug = spec.presetId.split('.').pop() ?? '';

  if (spec.category === 'enter') {
    switch (slug) {
      case 'burst':
        state.squashX *= sampleStops([[0, 0.35], [0.65, 1.15 * amt], [1, 1]], p);
        state.squashY *= sampleStops([[0, 0.35], [0.65, 1.15 * amt], [1, 1]], p);
        state.opacity *= sampleStops([[0, 0], [0.4, 1], [1, 1]], p);
        break;
      case 'ignite':
        state.squashX *= sampleStops([[0, 0.85], [0.5, 1.08 * amt], [1, 1]], p);
        state.squashY *= sampleStops([[0, 0.85], [0.5, 1.08 * amt], [1, 1]], p);
        state.offsetRotationDeg += Math.sin(p * Math.PI * 3) * (1 - p) * 6 * amt;
        state.opacity *= sampleStops([[0, 0], [0.45, 0.65], [1, 1]], p);
        break;
      case 'sweep':
        state.offsetX += lerp(-d, 0, p);
        state.opacity *= p;
        break;
      case 'slam':
        state.offsetY += sampleStops([[0, -d], [0.7, 0], [1, 0]], p);
        state.squashY *= sampleStops([[0, 1], [0.7, 0.85], [1, 1]], p);
        state.squashX *= sampleStops([[0, 1], [0.7, 1.1], [1, 1]], p);
        break;
      case 'descend':
        state.offsetY += lerp(-d, 0, p);
        state.opacity *= p;
        break;
      case 'magnify':
        state.squashX *= lerp(1.5 * amt, 1, p);
        state.squashY *= lerp(1.5 * amt, 1, p);
        state.opacity *= p;
        break;
      case 'glide':
        state.offsetX += lerp(-d, 0, p);
        state.opacity *= p;
        break;
      case 'drop':
        state.offsetY += sampleStops([[0, -d], [0.6, 0], [0.8, -0.12 * d], [1, 0]], p);
        break;
      case 'reveal':
        state.squashX *= lerp(0.95, 1, p);
        state.squashY *= lerp(0.95, 1, p);
        state.opacity *= p;
        break;
      case 'rise':
        state.offsetY += lerp(d, 0, p);
        state.opacity *= p;
        break;
      case 'tip':
        state.offsetRotationDeg += lerp(-25 * amt, 0, p);
        state.opacity *= p;
        break;
      case 'feather':
        state.offsetX += sampleStops([[0, -0.2 * d], [0.5, 0.1 * d], [1, 0]], p);
        state.offsetY += sampleStops([[0, -0.5 * d], [0.5, -0.2 * d], [1, 0]], p);
        state.offsetRotationDeg += sampleStops([[0, -8], [0.5, 4], [1, 0]], p);
        state.opacity *= p;
        break;
    }
    return;
  }

  if (spec.category === 'cycle') {
    const repeats = Math.max(1, Math.round(spec.repeatCount ?? 1));
    const cp = (p * repeats) % 1 === 0 && p > 0 ? (p >= 1 ? 1 : 0) : (p * repeats) % 1;
    switch (slug) {
      case 'crank':
        state.offsetRotationDeg += sampleStops([[0, 0], [0.35, 20 * amt], [0.7, -10 * amt], [1, 0]], cp);
        break;
      case 'press':
        state.squashX *= sampleStops([[0, 1], [0.5, 0.9], [1, 1]], cp);
        state.squashY *= sampleStops([[0, 1], [0.5, 0.85], [1, 1]], cp);
        break;
      case 'pop':
        state.squashX *= sampleStops([[0, 1], [0.4, 1.2 * amt], [0.75, 0.96], [1, 1]], cp);
        state.squashY *= sampleStops([[0, 1], [0.4, 1.2 * amt], [0.75, 0.96], [1, 1]], cp);
        break;
      case 'scoot':
        state.offsetX += sampleStops([[0, 0], [0.5, 0.25 * d], [1, 0]], cp);
        break;
      case 'spin':
        state.offsetRotationDeg += 360 * repeats * p;
        break;
      case 'flip':
        state.squashX *= sampleStops([[0, 1], [0.5, -1], [1, 1]], cp);
        break;
      case 'tick':
        state.offsetRotationDeg += sampleStops([[0, 0], [0.25, 12 * amt], [0.5, 0], [0.75, -12 * amt], [1, 0]], cp);
        break;
      case 'creep':
        state.offsetX += sampleStops([[0, 0], [0.4, 0.15 * d], [0.7, 0.2 * d], [1, 0]], cp);
        break;
      case 'float':
        state.offsetY += sampleStops([[0, 0], [0.5, -0.25 * d], [1, 0]], cp);
        break;
      case 'orbit': {
        const r = 0.25 * d;
        const angle = cp * Math.PI * 2;
        state.offsetX += Math.sin(angle) * r;
        state.offsetY += (1 - Math.cos(angle)) * r;
        break;
      }
      case 'breathe': {
        const s = sampleStops([[0, 1], [0.5, 1.06 * amt], [1, 1]], cp);
        state.squashX *= s;
        state.squashY *= s;
        state.opacity *= sampleStops([[0, 1], [0.5, 0.85], [1, 1]], cp);
        break;
      }
      case 'pulse': {
        const s = sampleStops([[0, 1], [0.5, 1.12 * amt], [1, 1]], cp);
        state.squashX *= s;
        state.squashY *= s;
        break;
      }
    }
    return;
  }

  if (spec.category === 'exit') {
    switch (slug) {
      case 'launch':
        state.offsetY += lerp(0, -d, p);
        state.squashX *= lerp(1, 0.8, p);
        state.squashY *= lerp(1, 0.8, p);
        state.opacity *= 1 - p;
        break;
      case 'vanish':
        state.opacity *= 1 - p;
        break;
      case 'flick':
        state.offsetRotationDeg += sampleStops([[0, 0], [0.35, -12], [1, 35]], p);
        state.offsetX += lerp(0, 0.5 * d, p);
        state.offsetY += lerp(0, -0.2 * d, p);
        state.opacity *= 1 - p;
        break;
      case 'swipe':
        state.offsetX += lerp(0, d, p);
        state.opacity *= 1 - p;
        break;
      case 'poof':
        state.squashX *= lerp(1, 1.3 * amt, p);
        state.squashY *= lerp(1, 1.3 * amt, p);
        state.opacity *= 1 - p;
        break;
      case 'deflate':
        state.squashX *= lerp(1, 0.35, p);
        state.squashY *= lerp(1, 0.15, p);
        state.opacity *= 1 - p;
        break;
      case 'fling':
        state.offsetX += lerp(0, d, p);
        state.offsetY += lerp(0, -0.5 * d, p);
        state.offsetRotationDeg += lerp(0, 90, p);
        state.opacity *= 1 - p;
        break;
      case 'splat':
        state.squashX *= lerp(1, 1.25, p);
        state.squashY *= lerp(1, 0.15, p);
        state.opacity *= 1 - p;
        break;
      case 'evaporate':
        state.offsetY += lerp(0, -0.3 * d, p);
        state.squashX *= lerp(1, 1.12, p);
        state.squashY *= lerp(1, 1.12, p);
        state.opacity *= 1 - p;
        break;
      case 'recede':
        state.squashX *= lerp(1, 0.4, p);
        state.squashY *= lerp(1, 0.4, p);
        state.opacity *= 1 - p;
        break;
      case 'sink':
        state.offsetY += lerp(0, d, p);
        state.opacity *= 1 - p;
        break;
      case 'tumble':
        state.offsetX += lerp(0, 0.5 * d, p);
        state.offsetY += lerp(0, 0.5 * d, p);
        state.offsetRotationDeg += lerp(0, 180, p);
        state.opacity *= 1 - p;
        break;
    }
  }
}

function evaluateTextPresetUnits(
  text: string,
  fontSize: number,
  spec: Extract<StyleAnimationSpec, { kind: 'preset' }>,
  p: number
): EvaluatedTextUnit[] {
  const animateBy = spec.animateBy ?? 'character';
  const order = spec.order ?? (spec.category === 'text-exit' ? 'reverse' : 'forward');
  const stagger = clamp(spec.stagger ?? 0.55, 0, 0.85);
  const amt = spec.amount ?? 1;
  const slug = spec.presetId.split('.').pop() ?? '';
  const isExit = spec.category === 'text-exit';

  const rawUnits = segmentTextUnits(text, animateBy);
  if (rawUnits.length === 0) return [];

  const orderIndices = buildOrderIndices(rawUnits.length, order, spec.seed);
  const denom = Math.max(1, rawUnits.length - 1);
  const em = Math.max(10, fontSize);

  return rawUnits.map((unit, idx) => {
    const rank = orderIndices[idx]!;
    const start = rawUnits.length === 1 ? 0 : (rank / denom) * stagger;
    const rawU = clamp((p - start) / Math.max(0.01, 1 - stagger), 0, 1);
    const u = isExit ? 1 - rawU : rawU;
    const rand = seededRandom(spec.seed + idx * 97);

    let offsetX = 0;
    let offsetY = 0;
    let rotationDeg = 0;
    let scale = 1;
    let opacity = u;

    switch (slug) {
      case 'typewriter':
      case 'scritto':
        opacity = u >= 0.5 ? 1 : 0;
        break;
      case 'magnify':
        scale = lerp(1.6 * amt, 1, u);
        break;
      case 'rise':
        offsetY = lerp(0.7 * em * amt, 0, u);
        break;
      case 'glitch-rise':
        offsetY = lerp(0.7 * em * amt, 0, u);
        offsetX = u < 0.85 ? (rand - 0.5) * 0.4 * em * (1 - u) : 0;
        opacity = u < 0.3 && rand > 0.5 ? 0.2 : u;
        break;
      case 'arc':
        offsetX = Math.sin(u * Math.PI) * 0.5 * em * (1 - u);
        offsetY = lerp(0.8 * em, 0, u);
        rotationDeg = lerp(-18, 0, u);
        break;
      case 'cartoon':
        scale = sampleStops([[0, 0.4], [0.65, 1.2], [1, 1]], u);
        rotationDeg = lerp(-12, 0, u);
        opacity = clamp(u * 2, 0, 1);
        break;
      case 'error':
        offsetX = Math.sin(u * Math.PI * 4) * 0.25 * em * (1 - u);
        opacity = u;
        break;
      case 'focus':
      case 'soft-focus':
      case 'random-focus':
        scale = lerp(0.9, 1, u);
        break;
      case 'slide':
        offsetX = lerp(-0.8 * em * amt, 0, u);
        break;
      case 'twist':
        rotationDeg = lerp(-65 * amt, 0, u);
        scale = lerp(0.7, 1, u);
        break;
      case 'spring':
        offsetY = sampleStops([[0, 0.9 * em], [0.6, -0.15 * em], [0.85, 0.05 * em], [1, 0]], u);
        break;
      case 'domino':
        rotationDeg = lerp(-80 * amt, 0, u);
        break;
      case 'domino-glide':
        rotationDeg = lerp(-80 * amt, 0, u);
        offsetX = lerp(-0.4 * em, 0, u);
        break;
      case 'swoop':
        offsetX = lerp(-1.2 * em, 0, u);
        offsetY = Math.sin(u * Math.PI) * -0.5 * em;
        break;
      case 'glitch':
        offsetX = u < 0.9 ? (rand - 0.5) * 0.5 * em * (1 - u) : 0;
        offsetY = u < 0.9 ? (seededRandom(spec.seed + idx * 53) - 0.5) * 0.3 * em * (1 - u) : 0;
        break;
      case 'rain':
      case 'random-rain':
        offsetY = lerp(-1.5 * em * amt, 0, u);
        break;
      case 'word-spin':
      case 'spin':
        rotationDeg = lerp(slug === 'word-spin' ? 180 : 360, 0, u);
        break;
      case 'pivot':
        rotationDeg = lerp(-45, 0, u);
        break;
      case 'popcorn':
        scale = sampleStops([[0, 0.2], [0.65, 1.3], [1, 1]], u);
        break;
      case 'vortex':
        offsetX = Math.cos(u * Math.PI * 2) * 0.8 * em * (1 - u);
        offsetY = Math.sin(u * Math.PI * 2) * 0.8 * em * (1 - u);
        rotationDeg = lerp(240, 0, u);
        break;
      case 'moonwalk':
        offsetX = sampleStops([[0, 0.8 * em], [0.7, -0.15 * em], [1, 0]], u);
        break;
      case 'evaporate':
        offsetY = lerp(0.5 * em, 0, u);
        scale = lerp(1.15, 1, u);
        break;
      case 'snap-zoom':
        scale = sampleStops([[0, 2], [0.7, 0.9], [1, 1]], u);
        break;
      case 'typequake':
        offsetY = Math.sin(u * Math.PI * 3) * 0.25 * em * (1 - u);
        rotationDeg = Math.cos(u * Math.PI * 3) * 10 * (1 - u);
        break;
      case 'grand-finale':
        scale = sampleStops([[0, 0.3], [0.6, 1.25], [1, 1]], u);
        rotationDeg = lerp((rand - 0.5) * 40, 0, u);
        break;
      case 'spotlight':
        scale = sampleStops([[0, 0.85], [0.5, 1.15], [1, 1]], u);
        break;
      case 'pulse-train':
        scale = sampleStops([[0, 1], [0.5, 1.25], [1, 1]], u);
        opacity = 1;
        break;
      case 'aftershock':
        offsetX = Math.sin(u * Math.PI * 4) * 0.3 * em * (1 - u);
        offsetY = Math.cos(u * Math.PI * 3) * 0.2 * em * (1 - u);
        break;
      case 'scootch':
        offsetX = sampleStops([[0, -0.6 * em], [0.5, -0.2 * em], [1, 0]], u);
        break;
      case 'fall':
        offsetY = sampleStops([[0, -1 * em], [0.75, 0.1 * em], [1, 0]], u);
        break;
      default:
        break;
    }

    return {
      text: unit.text,
      lineIndex: unit.lineIndex,
      offsetX,
      offsetY,
      rotationDeg,
      scale,
      opacity: clamp(opacity, 0, 1),
    };
  });
}

export function evaluateStyleAnimation(
  state: StyleEvalTarget,
  baseTransform: Transform,
  baseOpacity: number,
  spec: StyleAnimationSpec,
  progress01: number,
  easing: Easing,
  solveEasing: (e: Easing, t: number) => number,
  textContent?: string,
  fontSize = 24
): void {
  const p = spec.kind === 'preset' && spec.category === 'cycle'
    ? clamp(progress01, 0, 1)
    : solveEasing(easing, clamp(progress01, 0, 1));

  if (spec.kind === 'basic') {
    applyBasicStyle(state, baseTransform, baseOpacity, spec, p);
    return;
  }

  if (spec.category === 'text-enter' || spec.category === 'text-exit') {
    if (textContent !== undefined) {
      state.textUnits = evaluateTextPresetUnits(textContent, fontSize, spec, p);
    }
    return;
  }

  applyObjectPreset(state, spec, p);
}
