import type { Keyframe, Point } from '../../domain/models';
import { solveCubicBezierEasing } from '../../engines/actions';
import { normalizeEasing } from '../../engines/easing';

export function parsePositionPoint(k: Keyframe<number | string>): Point {
  try {
    if (typeof k.value === 'string' && k.value.startsWith('{')) {
      const parsed = JSON.parse(k.value) as Partial<Point>;
      if (
        typeof parsed.x === 'number' &&
        Number.isFinite(parsed.x) &&
        typeof parsed.y === 'number' &&
        Number.isFinite(parsed.y)
      ) {
        return { x: parsed.x, y: parsed.y };
      }
    }
  } catch {
    // fall through
  }
  return { x: 0, y: 0 };
}

export function evaluateSpatialSegment(
  left: Keyframe<number | string>,
  right: Keyframe<number | string>,
  u: number
): Point {
  const p0 = parsePositionPoint(left);
  const p3 = parsePositionPoint(right);
  if (normalizeEasing(left.easingToNext).kind === 'hold') {
    return u >= 1 ? p3 : p0;
  }
  if (left.spatial?.outgoingSegmentMode === 'cubic') {
    const out = left.spatial.outgoing ?? { x: 0, y: 0 };
    const inc = right.spatial?.incoming ?? { x: 0, y: 0 };
    const p1 = { x: p0.x + out.x, y: p0.y + out.y };
    const p2 = { x: p3.x + inc.x, y: p3.y + inc.y };
    const inv = 1 - u;
    return {
      x: inv ** 3 * p0.x + 3 * inv ** 2 * u * p1.x + 3 * inv * u ** 2 * p2.x + u ** 3 * p3.x,
      y: inv ** 3 * p0.y + 3 * inv ** 2 * u * p1.y + 3 * inv * u ** 2 * p2.y + u ** 3 * p3.y,
    };
  }
  return {
    x: p0.x + (p3.x - p0.x) * u,
    y: p0.y + (p3.y - p0.y) * u,
  };
}

export function sampleProgressionMarks(
  left: Keyframe<number | string>,
  right: Keyframe<number | string>,
  count = 10
): Point[] {
  if (normalizeEasing(left.easingToNext).kind === 'hold') return [];
  const durationSeconds = Math.max(0.001, (right.timeMs - left.timeMs) / 1000);
  const marks: Point[] = [];
  for (let i = 1; i < count; i++) {
    const p = i / count;
    const u = solveCubicBezierEasing(left.easingToNext, p, durationSeconds);
    marks.push(evaluateSpatialSegment(left, right, u));
  }
  return marks;
}

export function defaultChordHandles(p0: Point, p3: Point): { outgoing: Point; incoming: Point } {
  return {
    outgoing: { x: (p3.x - p0.x) / 3, y: (p3.y - p0.y) / 3 },
    incoming: { x: (p0.x - p3.x) / 3, y: (p0.y - p3.y) / 3 },
  };
}

export function constrainSmoothOpposite(movedOffset: Point, oppositeOffset: Point): Point {
  const movedLen = Math.hypot(movedOffset.x, movedOffset.y);
  if (movedLen < 1e-4) return oppositeOffset;
  const oppLen = Math.hypot(oppositeOffset.x, oppositeOffset.y);
  const targetLen = oppLen > 1e-4 ? oppLen : movedLen;
  return {
    x: (-movedOffset.x / movedLen) * targetLen,
    y: (-movedOffset.y / movedLen) * targetLen,
  };
}

export function splitCubicDeCasteljau(
  p0: Point,
  out0: Point,
  inc3: Point,
  p3: Point,
  t: number
): {
  leftOutgoing: Point;
  midPoint: Point;
  midIncoming: Point;
  midOutgoing: Point;
  rightIncoming: Point;
} {
  const lerpPt = (a: Point, b: Point): Point => ({
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  });
  const p1 = { x: p0.x + out0.x, y: p0.y + out0.y };
  const p2 = { x: p3.x + inc3.x, y: p3.y + inc3.y };
  const q0 = lerpPt(p0, p1);
  const q1 = lerpPt(p1, p2);
  const q2 = lerpPt(p2, p3);
  const r0 = lerpPt(q0, q1);
  const r1 = lerpPt(q1, q2);
  const s = lerpPt(r0, r1);
  return {
    leftOutgoing: { x: q0.x - p0.x, y: q0.y - p0.y },
    midPoint: s,
    midIncoming: { x: r0.x - s.x, y: r0.y - s.y },
    midOutgoing: { x: r1.x - s.x, y: r1.y - s.y },
    rightIncoming: { x: q2.x - p3.x, y: q2.y - p3.y },
  };
}
