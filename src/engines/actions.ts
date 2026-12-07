import type {
  Action,
  AssetId,
  ButtonStyleId,
  CharacterAnimation,
  Easing,
  Keyframe,
  Ms,
  ObjectId,
  PathSegment,
  Point,
  PoseId,
  ProjectDocument,
  SceneId,
  Transform,
} from '../domain/models';
import { getObjectClip } from './timeline';
import { evaluateStyleAnimation, type EvaluatedTextUnit } from './styleEvaluator';
import { evaluateEasing, normalizeEasing } from './easing';
import { isButtonStyleId } from '../domain/buttonStyles';

export const POSE_RATE_PER_SEC: Record<'slow' | 'normal' | 'fast', number> = {
  slow: 4,
  normal: 8,
  fast: 12,
};

export function evaluatePoseSequenceFrame(
  anim: Pick<CharacterAnimation, 'sequence' | 'frames' | 'speed'>,
  elapsedMs: Ms
): PoseId | undefined {
  const frames = anim.frames?.length
    ? anim.frames
    : anim.sequence.map((poseId, i) => ({ id: `${i}`, poseId, weight: 1 }));
  if (frames.length === 0) return undefined;
  const totalWeight = frames.reduce((sum, f) => sum + Math.max(0.1, f.weight), 0);
  const rate = POSE_RATE_PER_SEC[anim.speed] ?? 8;
  const cycleMs = Math.max(200, (frames.length * 1000) / rate);
  const cyclePos = ((Math.max(0, elapsedMs) % cycleMs) / cycleMs) * totalWeight;
  let acc = 0;
  for (const f of frames) {
    acc += Math.max(0.1, f.weight);
    if (cyclePos < acc) return f.poseId;
  }
  return frames[frames.length - 1]!.poseId;
}

export const BOUNCE_HZ: Record<'slow' | 'normal' | 'fast', number> = {
  slow: 1,
  normal: 2,
  fast: 3,
};

export const SHAKE_HZ: Record<'slow' | 'normal' | 'fast', number> = {
  slow: 3,
  normal: 6,
  fast: 9,
};

export interface EvaluatedHighlight {
  priority: number;
  style: string;
  color: string;
  intensity: number;
  width: number;
}

export interface EvaluatedObjectState {
  objectId: ObjectId;
  visible: boolean;
  inClipLifetime: boolean;
  transform: Transform;
  opacity: number;
  offsetX: number;
  offsetY: number;
  offsetRotationDeg: number;
  squashX: number;
  squashY: number;
  poseId?: PoseId;
  overrideButtonStyleId?: ButtonStyleId;
  overrideAssetId?: AssetId;
  overrideColor?: string;
  overrideCornerRadius?: number;
  overrideStrokeColor?: string;
  overrideStrokeWidth?: number;
  overrideText?: string;
  appearanceBlend?: {kind:'image';from:AssetId;progress:number}|{kind:'pose';from:PoseId;progress:number};
  highlight?: EvaluatedHighlight;
  textUnits?: EvaluatedTextUnit[];
  effectParamOverrides?: Record<string, Record<string, unknown>>;
}

export interface ActiveEventActionInstance {
  action: Action;
  targetObjectId?: ObjectId;
  startedAtFeedbackMs: Ms;
  endAtFeedbackMs: Ms;
  originPosition?: Point;
}

export function solveCubicBezierEasing(
  easing: Easing,
  t: number,
  durationSeconds?: number
): number {
  return evaluateEasing(easing, t, durationSeconds);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function evaluateScalarTrack(
  keys: readonly { timeMs: number; value: number | string; easingToNext: Easing }[],
  time: number
): number | undefined {
  const ordered = keys
    .filter((k) => typeof k.value === 'number' && Number.isFinite(k.value))
    .sort((a, b) => a.timeMs - b.timeMs);
  const first = ordered[0];
  if (!first || time < first.timeMs) return undefined;
  if (time === first.timeMs) return Number(first.value);
  for (let i = 1; i < ordered.length; i++) {
    const left = ordered[i - 1]!;
    const right = ordered[i]!;
    if (time <= right.timeMs) {
      const durationSeconds = Math.max(0.001, (right.timeMs - left.timeMs) / 1000);
      const u = solveCubicBezierEasing(
        left.easingToNext,
        (time - left.timeMs) / Math.max(1, right.timeMs - left.timeMs),
        durationSeconds
      );
      return lerp(Number(left.value), Number(right.value), u);
    }
  }
  return Number(ordered[ordered.length - 1]!.value);
}

export function evaluatePairTrack(
  keys: readonly Keyframe<number | string>[],
  time: number
): Point | undefined {
  const ordered = keys
    .filter((k) => typeof k.value === 'string' && k.value.startsWith('{'))
    .sort((a, b) => a.timeMs - b.timeMs);
  const first = ordered[0];
  if (!first || time < first.timeMs) return undefined;
  try {
    if (time === first.timeMs) return JSON.parse(String(first.value)) as Point;
    for (let i = 1; i < ordered.length; i++) {
      const left = ordered[i - 1]!;
      const right = ordered[i]!;
      if (time <= right.timeMs) {
        if (normalizeEasing(left.easingToNext).kind === 'hold') {
          return time >= right.timeMs
            ? (JSON.parse(String(right.value)) as Point)
            : (JSON.parse(String(left.value)) as Point);
        }
        const durationSeconds = Math.max(0.001, (right.timeMs - left.timeMs) / 1000);
        const u = solveCubicBezierEasing(
          left.easingToNext,
          (time - left.timeMs) / Math.max(1, right.timeMs - left.timeMs),
          durationSeconds
        );
        const p0 = JSON.parse(String(left.value)) as Point;
        const p3 = JSON.parse(String(right.value)) as Point;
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
        return { x: lerp(p0.x, p3.x, u), y: lerp(p0.y, p3.y, u) };
      }
    }
    return JSON.parse(String(ordered[ordered.length - 1]!.value)) as Point;
  } catch {
    return undefined;
  }
}

function interpolateHexColor(hexA: string, hexB: string, t: number): string {
  if (!/^#[0-9a-f]{6}$/i.test(hexA) || !/^#[0-9a-f]{6}$/i.test(hexB)) {
    return t >= 1 ? hexB : hexA;
  }
  return (
    '#' +
    [1, 3, 5]
      .map((i) =>
        Math.round(lerp(parseInt(hexA.slice(i, i + 2), 16), parseInt(hexB.slice(i, i + 2), 16), t))
          .toString(16)
          .padStart(2, '0')
      )
      .join('')
      .toUpperCase()
  );
}

export function evaluatePaintTrack(
  keys: readonly { timeMs: number; value: number | string; easingToNext: Easing }[],
  time: number
): { color: string; opacity: number; width?: number } | undefined {
  const ordered = keys
    .filter((k) => typeof k.value === 'string' && k.value.startsWith('{'))
    .sort((a, b) => a.timeMs - b.timeMs);
  const first = ordered[0];
  if (!first || time < first.timeMs) return undefined;
  try {
    if (time === first.timeMs) {
      return JSON.parse(String(first.value)) as { color: string; opacity: number; width?: number };
    }
    for (let i = 1; i < ordered.length; i++) {
      const left = ordered[i - 1]!;
      const right = ordered[i]!;
      if (time <= right.timeMs) {
        const durationSeconds = Math.max(0.001, (right.timeMs - left.timeMs) / 1000);
        const u = solveCubicBezierEasing(
          left.easingToNext,
          (time - left.timeMs) / Math.max(1, right.timeMs - left.timeMs),
          durationSeconds
        );
        const a = JSON.parse(String(left.value)) as { color: string; opacity: number; width?: number };
        const b = JSON.parse(String(right.value)) as { color: string; opacity: number; width?: number };
        return {
          color: interpolateHexColor(a.color, b.color, u),
          opacity: Math.max(0, Math.min(1, lerp(a.opacity, b.opacity, u))),
          width:
            a.width !== undefined && b.width !== undefined
              ? Math.max(0, lerp(a.width, b.width, u))
              : a.width ?? b.width,
        };
      }
    }
    return JSON.parse(String(ordered[ordered.length - 1]!.value)) as {
      color: string;
      opacity: number;
      width?: number;
    };
  } catch {
    return undefined;
  }
}

export function numericChannelValue(keys: readonly {timeMs:number;value:number|string;easingToNext:Easing}[], time:number):number|undefined {
  const ordered=keys.filter(k=>typeof k.value==='number' && Number.isFinite(k.value)).sort((a,b)=>a.timeMs-b.timeMs);
  const first=ordered[0];if(!first)return;
  if(time<=first.timeMs)return Number(first.value);
  for(let i=1;i<ordered.length;i++){
    const right=ordered[i]!,left=ordered[i-1]!;
    if(time<=right.timeMs)return lerp(Number(left.value),Number(right.value),solveCubicBezierEasing(left.easingToNext,(time-left.timeMs)/Math.max(1,right.timeMs-left.timeMs),Math.max(0.001,(right.timeMs-left.timeMs)/1000)));
  }
  return Number(ordered[ordered.length-1]!.value);
}

function interpolateObjectValues(a: unknown, b: unknown, t: number): unknown {
  if (typeof a === 'number' && typeof b === 'number') {
    return Number.isFinite(a) && Number.isFinite(b) ? lerp(a, b, t) : t >= 1 ? b : a;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.map((item, idx) =>
      idx < b.length ? interpolateObjectValues(item, b[idx], t) : item
    );
  }
  if (
    a &&
    b &&
    typeof a === 'object' &&
    typeof b === 'object'
  ) {
    const out: Record<string, unknown> = {};
    const recA = a as Record<string, unknown>;
    const recB = b as Record<string, unknown>;
    for (const key of Object.keys(recA)) {
      out[key] = key in recB ? interpolateObjectValues(recA[key], recB[key], t) : recA[key];
    }
    return out;
  }
  // Discrete values (modes, booleans, strings, seeds): Hold/Step
  return t >= 1 ? b : a;
}

export function effectChannelValue(
  keys: readonly { timeMs: number; value: number | string; easingToNext: Easing }[],
  time: number
): Record<string, unknown> | undefined {
  const ordered = keys
    .filter((k) => typeof k.value === 'string' && k.value.startsWith('{'))
    .sort((a, b) => a.timeMs - b.timeMs);
  const first = ordered[0];
  if (!first) return undefined;
  try {
    if (time <= first.timeMs) return JSON.parse(String(first.value)) as Record<string, unknown>;
    for (let i = 1; i < ordered.length; i++) {
      const left = ordered[i - 1]!;
      const right = ordered[i]!;
      if (time <= right.timeMs) {
        const durationSeconds = Math.max(0.001, (right.timeMs - left.timeMs) / 1000);
        const u = solveCubicBezierEasing(
          left.easingToNext,
          (time - left.timeMs) / Math.max(1, right.timeMs - left.timeMs),
          durationSeconds
        );
        const parsedA = JSON.parse(String(left.value)) as Record<string, unknown>;
        const parsedB = JSON.parse(String(right.value)) as Record<string, unknown>;
        return interpolateObjectValues(parsedA, parsedB, u) as Record<string, unknown>;
      }
    }
    return JSON.parse(String(ordered[ordered.length - 1]!.value)) as Record<string, unknown>;
  } catch {
    return undefined;
  }
}

export function discreteChannelValue(
  keys: readonly { timeMs: number; value: number | string }[],
  time: number
): string | undefined {
  const ordered = keys
    .filter((k) => typeof k.value === 'string' && k.value.length > 0)
    .sort((a, b) => a.timeMs - b.timeMs);
  let active: string | undefined;
  for (const key of ordered) {
    if (key.timeMs <= time) active = String(key.value);
    else break;
  }
  return active;
}

function samplePathPosition(segments: PathSegment[], t: number): { point: Point; angleDeg: number } {
  const pts: Point[] = [];
  for (const seg of segments) {
    if (seg.command.kind === 'M' || seg.command.kind === 'L') {
      pts.push(seg.command.to);
    } else if (seg.command.kind === 'Q') {
      const prev = pts[pts.length - 1] ?? { x: 0, y: 0 };
      const c = seg.command.control;
      const to = seg.command.to;
      for (let s = 1; s <= 8; s++) {
        const u = s / 8;
        const inv = 1 - u;
        pts.push({
          x: inv * inv * prev.x + 2 * inv * u * c.x + u * u * to.x,
          y: inv * inv * prev.y + 2 * inv * u * c.y + u * u * to.y,
        });
      }
    } else if (seg.command.kind === 'C') {
      const prev = pts[pts.length - 1] ?? { x: 0, y: 0 };
      const { control1: c1, control2: c2, to } = seg.command;
      for (let s = 1; s <= 12; s++) {
        const u = s / 12;
        const inv = 1 - u;
        pts.push({
          x: inv ** 3 * prev.x + 3 * inv ** 2 * u * c1.x + 3 * inv * u ** 2 * c2.x + u ** 3 * to.x,
          y: inv ** 3 * prev.y + 3 * inv ** 2 * u * c1.y + 3 * inv * u ** 2 * c2.y + u ** 3 * to.y,
        });
      }
    }
  }
  if (pts.length === 0) return { point: { x: 0, y: 0 }, angleDeg: 0 };
  if (pts.length === 1) return { point: pts[0]!, angleDeg: 0 };

  const cumLen: number[] = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    total += Math.hypot(pts[i]!.x - pts[i - 1]!.x, pts[i]!.y - pts[i - 1]!.y);
    cumLen.push(total);
  }
  if (total <= 0) return { point: pts[0]!, angleDeg: 0 };

  const targetLen = Math.max(0, Math.min(1, t)) * total;
  let segIdx = 0;
  for (let i = 1; i < cumLen.length; i++) {
    if (cumLen[i]! >= targetLen) {
      segIdx = i - 1;
      break;
    }
  }
  const p0 = pts[segIdx]!;
  const p1 = pts[Math.min(pts.length - 1, segIdx + 1)]!;
  const segStart = cumLen[segIdx]!;
  const segLen = Math.max(0.0001, cumLen[Math.min(cumLen.length - 1, segIdx + 1)]! - segStart);
  const localT = (targetLen - segStart) / segLen;
  const angleDeg = (Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180) / Math.PI;
  return {
    point: { x: lerp(p0.x, p1.x, localT), y: lerp(p0.y, p1.y, localT) },
    angleDeg,
  };
}

function sliceByGraphemes(text: string, progress: number): string {
  if (progress >= 1) return text;
  if (progress <= 0) return '';
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const seg = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    const parts = Array.from(seg.segment(text), (s) => s.segment);
    const count = Math.floor(parts.length * progress);
    return parts.slice(0, count).join('');
  }
  const arr = Array.from(text);
  return arr.slice(0, Math.floor(arr.length * progress)).join('');
}

function applySingleAction(
  state: EvaluatedObjectState,
  baseTransform: Transform,
  action: Action,
  elapsedMs: Ms,
  durationMs: Ms,
  isCompleted: boolean,
  doc: ProjectDocument,
  priority: number
): void {
  const rawProgress = durationMs > 0 ? Math.max(0, Math.min(1, elapsedMs / durationMs)) : 1;
  const easing: Easing =
    action.schedule.timing.kind === 'range' ? action.schedule.timing.easing : 'linear';
  const p = solveCubicBezierEasing(easing, rawProgress, Math.max(0.001, durationMs / 1000));

  if (isCompleted && action.endBehavior === 'restore') {
    return;
  }

  switch (action.category) {
    case 'motion': {
      const spec = action.spec;
      if (spec.type === 'move') {
        let destX = state.transform.position.x;
        let destY = state.transform.position.y;
        if (spec.destination.kind === 'point') {
          destX = spec.destination.position.x;
          destY = spec.destination.position.y;
        } else if (spec.destination.kind === 'object') {
          const targetObj = doc.objects[spec.destination.objectId];
          if (targetObj) {
            destX = targetObj.transform.position.x + spec.destination.offset.x;
            destY = targetObj.transform.position.y + spec.destination.offset.y;
          }
        } else if (spec.destination.kind === 'direction') {
          const rad = (spec.destination.angleDeg * Math.PI) / 180;
          destX += Math.cos(rad) * spec.destination.distance;
          destY += Math.sin(rad) * spec.destination.distance;
        }
        state.transform.position = {
          x: lerp(state.transform.position.x, destX, p),
          y: lerp(state.transform.position.y, destY, p),
        };
        if (spec.animationId && !isCompleted) {
          const anim = doc.animations[spec.animationId];
          if (anim && anim.sequence.length >= 2) {
            const chosenPoseId = evaluatePoseSequenceFrame(anim, elapsedMs);
            if (chosenPoseId) {
              state.appearanceBlend = undefined;
              state.poseId = chosenPoseId;
            }
          }
        }
      } else if (spec.type === 'rotate') {
        const sign = spec.direction === 'ccw' ? -1 : 1;
        const targetRot =
          spec.mode === 'by' ? state.transform.rotationDeg + sign * spec.angleDeg : spec.angleDeg;
        state.transform.rotationDeg = lerp(state.transform.rotationDeg, targetRot, p);
      } else if (spec.type === 'scale') {
        const targetW = spec.mode === 'by' ? state.transform.size.width * spec.scaleX : baseTransform.size.width * spec.scaleX;
        const targetH = spec.mode === 'by' ? state.transform.size.height * spec.scaleY : baseTransform.size.height * spec.scaleY;
        state.transform.size = {
          width: lerp(state.transform.size.width, targetW, p),
          height: lerp(state.transform.size.height, targetH, p),
        };
      } else if (spec.type === 'flip') {
        if (p >= 0.5) {
          if (spec.axis === 'horizontal') state.transform.flipX = !state.transform.flipX;
          else state.transform.flipY = !state.transform.flipY;
        }
      } else if (spec.type === 'returnToPosition') {
        const dest = spec.targetKind === 'point' && spec.point ? spec.point : baseTransform.position;
        state.transform.position = {
          x: lerp(state.transform.position.x, dest.x, p),
          y: lerp(state.transform.position.y, dest.y, p),
        };
      } else if (spec.type === 'bounce' && !isCompleted) {
        const rate = BOUNCE_HZ[spec.speed];
        const phase = (elapsedMs * rate) / 1000;
        if (spec.direction === 'horizontal') {
          state.offsetX += Math.sin(2 * Math.PI * phase) * spec.distance;
          if (spec.squashStretch) {
            const sx = 1 - 0.12 * Math.cos(2 * Math.PI * phase);
            state.squashX *= sx;
            state.squashY *= 1 / sx;
          }
        } else {
          const dir = spec.direction === 'down' ? 1 : -1;
          state.offsetY += dir * Math.abs(Math.sin(Math.PI * phase)) * spec.distance;
          if (spec.squashStretch) {
            const sy = 1 - 0.12 * Math.cos(2 * Math.PI * phase);
            state.squashY *= sy;
            state.squashX *= 1 / sy;
          }
        }
      } else if (spec.type === 'shake' && !isCompleted) {
        const rate = SHAKE_HZ[spec.speed];
        const phase = (elapsedMs * rate) / 1000;
        const env = Math.min(1, elapsedMs / 50, Math.max(0, (durationMs - elapsedMs) / 100));
        const val = Math.sin(2 * Math.PI * phase) * spec.distance * env;
        if (spec.axis === 'horizontal' || spec.axis === 'both') state.offsetX += val;
        if (spec.axis === 'vertical' || spec.axis === 'both') state.offsetY += val;
        if (spec.axis === 'rotation') state.offsetRotationDeg += val * 0.5;
      } else if (spec.type === 'moveAlongPath') {
        const sampled = samplePathPosition(spec.segments, p);
        state.transform.position = sampled.point;
        if (spec.orientToPath) {
          state.transform.rotationDeg = sampled.angleDeg;
        }
      }
      break;
    }

    case 'appearance': {
      const spec = action.spec;
      if (spec.type === 'show' || spec.type === 'hide') {
        const showing = spec.type === 'show';
        const reveal = showing ? p : 1 - p;
        state.visible = showing || (!isCompleted && spec.transition.kind !== 'instant');
        if (!isCompleted && spec.transition.kind === 'fade') state.opacity *= reveal;
        if (!isCompleted && (spec.transition.kind === 'scale' || spec.transition.kind === 'pop')) {
          const scale = spec.transition.kind === 'pop'
            ? Math.max(0.01, reveal + Math.sin(reveal * Math.PI) * 0.38)
            : lerp(0.05, 1, reveal);
          state.squashX *= scale;
          state.squashY *= scale;
        }
        if (!isCompleted && spec.transition.kind === 'slide') {
          const amount = 1 - reveal;
          const direction = spec.transition.direction;
          if (direction === 'left' || direction === 'right') state.offsetX += amount * baseTransform.size.width * (direction==='left'?-1:1);
          else state.offsetY += amount * baseTransform.size.height * (direction==='up'?-1:1);
        }
      } else if (spec.type === 'changeOpacity') {
        const keys=action.channelTracks.find(ch=>ch.property==='opacity')?.keyframes;
        const timing=action.schedule.timing;
        const keyed=keys && numericChannelValue(keys,(timing.kind==='range'?timing.range.startMs:timing.atMs)+elapsedMs);
        state.opacity=keyed===undefined?(spec.transition.kind==='instant'?spec.opacity:lerp(state.opacity,spec.opacity,p)):Math.max(0,Math.min(1,keyed));
      } else if (spec.type === 'changeColor') {
        const obj=doc.objects[state.objectId];
        const paint=obj && (obj.kind==='text'||obj.kind==='shape') ? obj.appearance.fills.find(fill=>fill.enabled)?.paint : undefined;
        const from=state.overrideColor ?? (paint?.kind==='solid'?paint.color:undefined);
        if(spec.transition.kind==='fade' && !isCompleted && from && /^#[0-9a-f]{6}$/i.test(from) && /^#[0-9a-f]{6}$/i.test(spec.color)){
          state.overrideColor='#'+[1,3,5].map(i=>Math.round(lerp(parseInt(from.slice(i,i+2),16),parseInt(spec.color.slice(i,i+2),16),p)).toString(16).padStart(2,'0')).join('');
        } else if (spec.transition.kind==='instant' || p >= 0.5 || isCompleted) state.overrideColor = spec.color;
      } else if (spec.type === 'changeImage') {
        const obj=doc.objects[state.objectId];
        const from=state.overrideAssetId ?? (obj?.kind==='image'?obj.assetId:undefined);
        if(spec.transition.kind==='fade' && from && from!==spec.assetId && !isCompleted){
          state.appearanceBlend={kind:'image',from,progress:p};state.overrideAssetId=spec.assetId;
        } else if (spec.transition.kind==='instant' || p >= 0.5 || isCompleted){state.appearanceBlend=undefined;state.overrideAssetId = spec.assetId;}
      } else if (spec.type === 'changePose') {
        const keys = action.channelTracks.find((ch) => ch.property === 'pose')?.keyframes;
        if (keys && keys.length > 0) {
          const timing = action.schedule.timing;
          const time = (timing.kind === 'range' ? timing.range.startMs : timing.atMs) + elapsedMs;
          const keyedPoseId = discreteChannelValue(keys, time);
          if (keyedPoseId) {
            state.appearanceBlend = undefined;
            const obj = doc.objects[state.objectId];
            if (obj?.kind === 'button' && isButtonStyleId(keyedPoseId)) {
              state.overrideButtonStyleId = keyedPoseId;
            } else if (doc.poses[keyedPoseId as PoseId]) {
              state.poseId = keyedPoseId as PoseId;
            } else {
              const ownerAsset =
                obj && (obj.kind === 'character' || obj.kind === 'artwork' || obj.kind === 'image')
                  ? doc.assets[obj.assetId]
                  : undefined;
              if (
                ownerAsset &&
                (ownerAsset.kind === 'character' || ownerAsset.kind === 'artwork' || ownerAsset.kind === 'image') &&
                ownerAsset.defaultPoseId
              ) {
                state.poseId = ownerAsset.defaultPoseId;
              }
            }
          }
        } else {
          const from=state.poseId;
          if(spec.transition.kind==='fade' && from && from!==spec.poseId && !isCompleted){
            state.appearanceBlend={kind:'pose',from,progress:p};state.poseId=spec.poseId;
          } else if (spec.transition.kind==='instant' || p >= 0.5 || isCompleted){state.appearanceBlend=undefined;state.poseId = spec.poseId;}
        }
      } else if (spec.type === 'changeText') {
        state.overrideText =
          spec.transition.kind === 'reveal' ? sliceByGraphemes(spec.text, p) : spec.text;
      } else if (spec.type === 'highlight' && !isCompleted) {
        state.highlight = {
          priority,
          style: spec.style,
          color: spec.color,
          intensity: spec.intensity * (spec.style === 'pulse' ? 0.6 + 0.4*Math.cos(2*Math.PI*elapsedMs/800) : 1),
          width: spec.width ?? 4,
        };
      }
      break;
    }

    case 'character': {
      const anim = doc.animations[action.spec.animationId];
      if (anim && anim.sequence.length >= 2) {
        if (!isCompleted) {
          const speed = Math.max(0.25, Math.min(3, action.spec.speedMultiplier ?? 1));
          const chosenPoseId = evaluatePoseSequenceFrame(anim, elapsedMs * speed);
          if (chosenPoseId) {
            state.appearanceBlend = undefined;
            state.poseId = chosenPoseId;
          }
        } else if (action.endBehavior === 'hold') {
          const frames = anim.frames?.length ? anim.frames : null;
          state.appearanceBlend = undefined;
          state.poseId = frames ? frames[frames.length - 1]!.poseId : anim.sequence[anim.sequence.length - 1];
        }
      }
      break;
    }

    case 'style': {
      const obj = doc.objects[state.objectId];
      const textContent =
        obj?.kind === 'text' ? obj.text : obj?.kind === 'button' ? obj.button.label : undefined;
      const fontSize =
        obj?.kind === 'text' ? obj.style.fontSize : obj?.kind === 'button' ? (obj.button.fontSize ?? 32) : 24;
      evaluateStyleAnimation(
        state,
        baseTransform,
        obj?.opacity ?? 1,
        action.spec,
        rawProgress,
        easing,
        solveCubicBezierEasing,
        textContent,
        fontSize
      );
      break;
    }

    default:
      break;
  }
}

export function evaluateSceneVisualState(
  doc: ProjectDocument,
  sceneId: SceneId,
  sceneTimeMs: Ms,
  feedbackTimeMs: Ms = 0,
  activeEventActions: readonly ActiveEventActionInstance[] = []
): Partial<Record<ObjectId, EvaluatedObjectState>> {
  const scene = doc.scenes[sceneId];
  if (!scene) return {};

  const result: Partial<Record<ObjectId, EvaluatedObjectState>> = {};

  for (const obj of Object.values(doc.objects)) {
    if (!obj || obj.sceneId !== sceneId) continue;
    const clip = getObjectClip(doc, obj.id);
    const inClipLifetime = clip
      ? clip.kind === 'visual' && clip.indefinite
        ? sceneTimeMs >= clip.range.startMs
        : sceneTimeMs >= clip.range.startMs && sceneTimeMs < clip.range.endMs
      : true;

    let poseId: PoseId | undefined;
    if (obj.kind === 'character' || obj.kind === 'artwork' || obj.kind === 'image') {
      const ownerAsset = doc.assets[obj.assetId];
      const defaultPoseId =
        ownerAsset &&
        (ownerAsset.kind === 'character' || ownerAsset.kind === 'artwork' || ownerAsset.kind === 'image')
          ? ownerAsset.defaultPoseId
          : undefined;
      poseId = obj.poseOverrideId ?? defaultPoseId;
    }

    result[obj.id] = {
      objectId: obj.id,
      visible: obj.initiallyVisible && inClipLifetime,
      inClipLifetime,
      transform: structuredClone(obj.transform),
      opacity: obj.opacity,
      offsetX: 0,
      offsetY: 0,
      offsetRotationDeg: 0,
      squashX: 1,
      squashY: 1,
      poseId,
      ...(obj.kind === 'button' ? { overrideButtonStyleId: obj.button.styleId } : {}),
    };
  }

  let priority=0;
  // 1. Evaluate manual Property: Keyframes tracks first so style presets compose on top
  for (const aid of scene.scheduledActionOrder) {
    const action = doc.actions[aid];
    if (!action || !action.enabled || action.target.kind !== 'object') continue;
    if (!action.name.startsWith('Property:')) continue;
    const objId = action.target.objectId;
    const state = result[objId];
    if (!state || !state.inClipLifetime) continue;

    let localTimeMs = sceneTimeMs;
    if (action.schedule.kind === 'objectTime') {
      const clip = getObjectClip(doc, action.schedule.ownerObjectId);
      if (!clip) continue;
      localTimeMs = sceneTimeMs - clip.range.startMs;
    }

    for (const ch of action.channelTracks) {
      if (ch.keyframes.length === 0) continue;
      if (ch.property === 'position') {
        const pt = evaluatePairTrack(ch.keyframes, localTimeMs);
        if (pt) state.transform.position = pt;
      } else if (ch.property === 'scale') {
        const sc = evaluatePairTrack(ch.keyframes, localTimeMs);
        if (sc) state.transform.scale = sc;
      } else if (ch.property === 'rotation') {
        const rot = evaluateScalarTrack(ch.keyframes, localTimeMs);
        if (rot !== undefined) state.transform.rotationDeg = rot;
      } else if (ch.property === 'width') {
        const w = evaluateScalarTrack(ch.keyframes, localTimeMs);
        if (w !== undefined) state.transform.size = { ...state.transform.size, width: Math.max(16, w) };
      } else if (ch.property === 'height') {
        const h = evaluateScalarTrack(ch.keyframes, localTimeMs);
        if (h !== undefined) state.transform.size = { ...state.transform.size, height: Math.max(16, h) };
      } else if (ch.property === 'opacity') {
        const op = evaluateScalarTrack(ch.keyframes, localTimeMs);
        if (op !== undefined) state.opacity = Math.max(0, Math.min(1, op));
      } else if (ch.property === 'cornerRadius') {
        const cr = evaluateScalarTrack(ch.keyframes, localTimeMs);
        if (cr !== undefined) state.overrideCornerRadius = Math.max(0, cr);
      } else if (ch.property === 'fill') {
        const fill = evaluatePaintTrack(ch.keyframes, localTimeMs);
        if (fill) state.overrideColor = fill.color;
      } else if (ch.property === 'stroke') {
        const st = evaluatePaintTrack(ch.keyframes, localTimeMs);
        if (st) {
          state.overrideStrokeColor = st.color;
          if (st.width !== undefined) state.overrideStrokeWidth = st.width;
        }
      }
    }
  }

  // 2. Apply scheduled actions in deterministic order
  for (const aid of scene.scheduledActionOrder) {
    const action = doc.actions[aid];
    if (!action || !action.enabled || action.target.kind !== 'object') continue;
    if (action.name.startsWith('Property:')) continue;
    const objId = action.target.objectId;
    const state = result[objId];
    const obj = doc.objects[objId];
    if (!state || !obj || !state.inClipLifetime) continue;

    let localTimeMs = sceneTimeMs;
    if (action.schedule.kind === 'objectTime') {
      const clip = getObjectClip(doc, action.schedule.ownerObjectId);
      if (!clip) continue;
      localTimeMs = sceneTimeMs - clip.range.startMs;
    }

    if (action.schedule.timing.kind === 'instant') {
      if (localTimeMs >= action.schedule.timing.atMs) {
        applySingleAction(state, obj.transform, action, 1, 1, true, doc, ++priority);
      }
    } else {
      const { startMs, endMs } = action.schedule.timing.range;
      const isEntranceHold =
        action.category === 'style' &&
        ((action.spec.kind === 'basic' && action.spec.mode === 'in') ||
          (action.spec.kind === 'preset' &&
            (action.spec.category === 'enter' || action.spec.category === 'text-enter')));

      if (localTimeMs >= startMs) {
        const elapsed = Math.min(localTimeMs - startMs, endMs - startMs);
        const duration = Math.max(1, endMs - startMs);
        const isCompleted = localTimeMs >= endMs;
        applySingleAction(state, obj.transform, action, elapsed, duration, isCompleted, doc, ++priority);
      } else if (isEntranceHold) {
        const duration = Math.max(1, endMs - startMs);
        applySingleAction(state, obj.transform, action, 0, duration, false, doc, ++priority);
      }

      // Evaluate any effect instance keyframes attached to this action
      const effTime = Math.max(startMs, localTimeMs);
      for (const ch of action.channelTracks) {
        if (!ch.property.startsWith('effect:') || ch.keyframes.length === 0) continue;
        const effectId = ch.property.slice('effect:'.length);
        if (!effectId) continue;
        const val = effectChannelValue(ch.keyframes, effTime);
        if (val) {
          state.effectParamOverrides ??= {};
          state.effectParamOverrides[effectId] = val;
        }
      }
    }
  }

  // Apply event feedback overlays (highest priority)
  for (const inst of activeEventActions) {
    const targetId = inst.targetObjectId ?? (inst.action.target.kind === 'object' ? inst.action.target.objectId : undefined);
    if (!targetId) continue;
    const state = result[targetId];
    const obj = doc.objects[targetId];
    if (!state || !obj) continue;

    const elapsed = Math.max(0, feedbackTimeMs - inst.startedAtFeedbackMs);
    const duration = Math.max(1, inst.endAtFeedbackMs - inst.startedAtFeedbackMs);
    const isCompleted = feedbackTimeMs >= inst.endAtFeedbackMs;
    applySingleAction(state, obj.transform, inst.action, elapsed, duration, isCompleted, doc, ++priority);
  }

  return result;
}

export function evaluateSceneBackdropPose(
  doc: ProjectDocument,
  sceneId: SceneId,
  sceneTimeMs: Ms
): PoseId | undefined {
  const scene = doc.scenes[sceneId];
  if (!scene || scene.background.kind !== 'asset') return undefined;
  const bgAsset = doc.assets[scene.background.assetId];
  const defaultPoseId =
    bgAsset && (bgAsset.kind === 'character' || bgAsset.kind === 'artwork' || bgAsset.kind === 'image')
      ? bgAsset.defaultPoseId
      : undefined;
  let poseId = scene.background.poseOverrideId ?? defaultPoseId;

  for (const aid of scene.scheduledActionOrder) {
    const action = doc.actions[aid];
    if (!action || !action.enabled || action.target.kind !== 'scene' || action.target.sceneId !== sceneId) {
      continue;
    }
    if (action.schedule.timing.kind !== 'range') continue;
    const { startMs, endMs } = action.schedule.timing.range;
    if (sceneTimeMs < startMs) continue;
    const isCompleted = sceneTimeMs >= endMs;
    const elapsedMs = Math.min(sceneTimeMs - startMs, endMs - startMs);
    if (action.category === 'character' && action.spec.type === 'playAnimation') {
      const anim = doc.animations[action.spec.animationId];
      if (anim && anim.sequence.length >= 2) {
        if (!isCompleted) {
          const speed = Math.max(0.25, Math.min(3, action.spec.speedMultiplier ?? 1));
          poseId = evaluatePoseSequenceFrame(anim, elapsedMs * speed) ?? poseId;
        } else if (action.endBehavior === 'hold') {
          const frames = anim.frames?.length ? anim.frames : null;
          poseId = frames ? frames[frames.length - 1]!.poseId : anim.sequence[anim.sequence.length - 1];
        }
      }
    } else if (action.category === 'appearance' && action.spec.type === 'changePose') {
      if (!isCompleted || action.endBehavior === 'hold') {
        poseId = action.spec.poseId;
      }
    }
  }
  return poseId;
}
