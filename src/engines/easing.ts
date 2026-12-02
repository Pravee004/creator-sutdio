import type { Easing, EasingRef } from '../domain/models';

export interface BezierPresetDef {
  id: string;
  label: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface SpringPresetDef {
  id: string;
  label: string;
  mass: number;
  stiffness: number;
  damping: number;
  initialVelocity: number;
}

export const BEZIER_PRESETS: readonly BezierPresetDef[] = [
  { id: 'easeIn', label: 'Ease in', x1: 0.42, y1: 0, x2: 1, y2: 1 },
  { id: 'easeOut', label: 'Ease out', x1: 0, y1: 0, x2: 0.58, y2: 1 },
  { id: 'easeInOut', label: 'Ease in and out', x1: 0.42, y1: 0, x2: 0.58, y2: 1 },
  { id: 'easeInBack', label: 'Ease in back', x1: 0.36, y1: 0, x2: 0.66, y2: -0.56 },
  { id: 'easeOutBack', label: 'Ease out back', x1: 0.34, y1: 1.56, x2: 0.64, y2: 1 },
  { id: 'easeInOutBack', label: 'Ease in and out back', x1: 0.68, y1: -0.6, x2: 0.32, y2: 1.6 },
];

export const SPRING_PRESETS: readonly SpringPresetDef[] = [
  { id: 'gentle', label: 'Gentle', mass: 1, stiffness: 120, damping: 22, initialVelocity: 0 },
  { id: 'smooth', label: 'Smooth', mass: 1, stiffness: 170, damping: 26, initialVelocity: 0 },
  { id: 'snappy', label: 'Snappy', mass: 1, stiffness: 300, damping: 30, initialVelocity: 0 },
  { id: 'bouncy', label: 'Bouncy', mass: 1, stiffness: 180, damping: 12, initialVelocity: 0 },
];

export function normalizeEasing(easing: Easing | undefined): EasingRef {
  if (!easing) return { kind: 'linear' };
  if (typeof easing !== 'string') return easing;
  if (easing === 'hold') return { kind: 'hold' };
  if (easing === 'linear') return { kind: 'linear' };
  const preset = BEZIER_PRESETS.find((p) => p.id === easing);
  if (preset) {
    return {
      kind: 'bezier',
      x1: preset.x1,
      y1: preset.y1,
      x2: preset.x2,
      y2: preset.y2,
      presetId: preset.id,
    };
  }
  return { kind: 'linear' };
}

export function getEasingLabel(easing: Easing | undefined): string {
  const ref = normalizeEasing(easing);
  if (ref.kind === 'hold') return 'Hold';
  if (ref.kind === 'linear') return 'Linear';
  if (ref.kind === 'bezier') {
    if (ref.presetId) {
      const found = BEZIER_PRESETS.find((p) => p.id === ref.presetId);
      if (found) return found.label;
    }
    return 'Custom Bézier';
  }
  if (ref.presetId) {
    const found = SPRING_PRESETS.find((p) => p.id === ref.presetId);
    if (found) return `Spring · ${found.label}`;
  }
  return 'Spring · Custom';
}

export function solveCubicBezier(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  progress: number
): number {
  const p = Math.max(0, Math.min(1, progress));
  if (p === 0) return 0;
  if (p === 1) return 1;
  if (x1 === y1 && x2 === y2) return p;

  const cx1 = Math.max(0, Math.min(1, x1));
  const cx2 = Math.max(0, Math.min(1, x2));

  const sampleX = (u: number) => {
    const inv = 1 - u;
    return 3 * inv * inv * u * cx1 + 3 * inv * u * u * cx2 + u * u * u;
  };
  const sampleDX = (u: number) => {
    const inv = 1 - u;
    return 3 * inv * inv * cx1 + 6 * inv * u * (cx2 - cx1) + 3 * u * u * (1 - cx2);
  };
  const sampleY = (u: number) => {
    const inv = 1 - u;
    return 3 * inv * inv * u * y1 + 3 * inv * u * u * y2 + u * u * u;
  };

  // Newton-Raphson with bisection fallback
  let u = p;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 8; i++) {
    const x = sampleX(u);
    const err = x - p;
    if (Math.abs(err) < 1e-6) return sampleY(u);
    if (err < 0) lo = u;
    else hi = u;
    const dx = sampleDX(u);
    if (Math.abs(dx) > 1e-5) {
      const next = u - err / dx;
      if (next > lo && next < hi) {
        u = next;
        continue;
      }
    }
    u = 0.5 * (lo + hi);
  }
  for (let i = 0; i < 16; i++) {
    const x = sampleX(u);
    const err = x - p;
    if (Math.abs(err) < 1e-6) break;
    if (err < 0) lo = u;
    else hi = u;
    u = 0.5 * (lo + hi);
  }
  return sampleY(u);
}

/**
 * Analytic damped harmonic oscillator for m*x'' + c*x' + k*(x - 1) = 0,
 * x(0) = 0, x'(0) = initialVelocity.
 */
export function evaluateRawSpring(
  mass: number,
  stiffness: number,
  damping: number,
  initialVelocity: number,
  tSec: number
): number {
  const m = Math.max(0.1, mass);
  const k = Math.max(1, stiffness);
  const c = Math.max(0, damping);
  const v0 = Number.isFinite(initialVelocity) ? initialVelocity : 0;
  const t = Math.max(0, tSec);
  if (t === 0) return 0;

  const omega0 = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(k * m));

  // Initial displacement from equilibrium (x_eq = 1) is y0 = x(0) - 1 = -1
  const y0 = -1;
  let y = 0;

  if (zeta < 1 - 1e-4) {
    const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
    const A = y0;
    const B = (v0 + zeta * omega0 * y0) / omegaD;
    y = Math.exp(-zeta * omega0 * t) * (A * Math.cos(omegaD * t) + B * Math.sin(omegaD * t));
  } else if (Math.abs(zeta - 1) <= 1e-4) {
    const A = y0;
    const B = v0 + omega0 * y0;
    y = Math.exp(-omega0 * t) * (A + B * t);
  } else {
    const sq = Math.sqrt(zeta * zeta - 1);
    const r1 = -omega0 * (zeta - sq);
    const r2 = -omega0 * (zeta + sq);
    const C2 = (v0 - r1 * y0) / (r2 - r1);
    const C1 = y0 - C2;
    y = C1 * Math.exp(r1 * t) + C2 * Math.exp(r2 * t);
  }

  return 1 + y;
}

export function evaluateSpringFixedDuration(
  ref: Extract<EasingRef, { kind: 'spring' }>,
  progress: number,
  durationSeconds: number
): number {
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  const D = Math.max(0.001, durationSeconds);
  const rawT = evaluateRawSpring(ref.mass, ref.stiffness, ref.damping, ref.initialVelocity, p * D);
  const rawEnd = evaluateRawSpring(ref.mass, ref.stiffness, ref.damping, ref.initialVelocity, D);
  const smoothstep = 3 * p * p - 2 * p * p * p;
  const res = rawT + (1 - rawEnd) * smoothstep;
  return Number.isFinite(res) ? res : p;
}

export function getSpringSettleError(
  ref: Extract<EasingRef, { kind: 'spring' }>,
  durationSeconds: number
): number {
  const D = Math.max(0.001, durationSeconds);
  const rawEnd = evaluateRawSpring(ref.mass, ref.stiffness, ref.damping, ref.initialVelocity, D);
  return Math.abs(1 - rawEnd);
}

export function evaluateEasing(
  easing: Easing | undefined,
  progress: number,
  durationSeconds = 1
): number {
  const p = Math.max(0, Math.min(1, progress));
  const ref = normalizeEasing(easing);
  switch (ref.kind) {
    case 'hold':
      return p >= 1 ? 1 : 0;
    case 'linear':
      return p;
    case 'bezier':
      return solveCubicBezier(ref.x1, ref.y1, ref.x2, ref.y2, p);
    case 'spring':
      return evaluateSpringFixedDuration(ref, p, durationSeconds);
  }
}
