import { createId } from '../../../domain/ids';
import type {
  Action,
  AnimationChannel,
  EffectChannelProperty,
  Keyframe,
  Ms,
  ProjectDocument,
  SceneId,
  SceneObject,
  VisualEffect,
} from '../../../domain/models';
import { effectChannelValue, evaluateSceneVisualState } from '../../../engines/actions';
import { getObjectClip, getObjectLocalActions } from '../../../engines/timeline';
import type { KeyframeState } from '../../../components/ui/KeyframeButton';
import type { EditorCommand } from '../../../application/commands';

const TIME_MATCH_TOLERANCE_MS = 1;

export function effectInstanceChannelName(effectId: string): EffectChannelProperty {
  return `effect:${effectId}`;
}

function findEffectKeyframeAction(
  doc: ProjectDocument,
  sceneId: SceneId,
  objectId: SceneObject['id']
): Action | undefined {
  const localActions = getObjectLocalActions(doc, sceneId, objectId);
  return localActions.find(
    (a) =>
      a.name.startsWith('Effect:') &&
      a.schedule.kind !== 'event' &&
      a.schedule.timing.kind === 'range'
  );
}

export interface EffectInstanceKeyframeContext {
  state: KeyframeState;
  tooltip: string;
  evaluatedEffect: VisualEffect;
  action?: Action;
  channel?: AnimationChannel;
  localTimeMs: Ms;
  inClipBounds: boolean;
}

/**
 * Resolves the single common keyframe diamond state and evaluated parameters
 * for an individual effect instance on an object.
 */
export function getEffectInstanceKeyframeContext(
  doc: ProjectDocument,
  sceneId: SceneId,
  obj: SceneObject,
  effect: VisualEffect,
  playheadMs: Ms
): EffectInstanceKeyframeContext {
  const clip = getObjectClip(doc, obj.id);
  const clipStart = clip?.range.startMs ?? 0;
  const clipEnd = clip?.kind === 'visual' && clip.indefinite ? Number.POSITIVE_INFINITY : (clip?.range.endMs ?? Number.POSITIVE_INFINITY);
  const inClipBounds = playheadMs >= clipStart && playheadMs <= clipEnd;

  const ev = evaluateSceneVisualState(doc, sceneId, playheadMs)[obj.id];
  const overrideParams = ev?.effectParamOverrides?.[effect.id];
  const evaluatedEffect: VisualEffect =
    overrideParams && 'params' in effect
      ? ({ ...effect, params: overrideParams } as VisualEffect)
      : effect;

  const propName = effectInstanceChannelName(effect.id);
  const localActions = getObjectLocalActions(doc, sceneId, obj.id);
  const action =
    localActions.find((a) => a.channelTracks.some((c) => c.property === propName)) ??
    findEffectKeyframeAction(doc, sceneId, obj.id);

  const origin =
    action?.schedule.kind === 'objectTime'
      ? (getObjectClip(doc, action.schedule.ownerObjectId)?.range.startMs ?? 0)
      : clipStart;
  const localTimeMs = Math.max(0, Math.round(playheadMs - origin));

  if (!inClipBounds) {
    return {
      state: 'unavailable',
      tooltip: 'Move playhead inside clip range to keyframe effect',
      evaluatedEffect,
      action,
      localTimeMs,
      inClipBounds,
    };
  }

  const channel = action?.channelTracks.find((c) => c.property === propName);
  const keys = channel?.keyframes ?? [];
  const hasKey = keys.some((k) => Math.abs(k.timeMs - localTimeMs) <= TIME_MATCH_TOLERANCE_MS);

  const state: KeyframeState = hasKey ? 'active' : keys.length > 0 ? 'track' : 'hollow';
  const tooltip =
    state === 'active'
      ? 'Remove effect keyframe at playhead'
      : state === 'track'
        ? 'Add effect keyframe at playhead'
        : 'Animate effect at playhead';

  return {
    state,
    tooltip,
    evaluatedEffect,
    action,
    channel,
    localTimeMs,
    inClipBounds,
  };
}

/**
 * Toggles a full-effect snapshot keyframe at the current playhead.
 */
export function toggleEffectInstanceKeyframe(
  doc: ProjectDocument,
  sceneId: SceneId,
  obj: SceneObject,
  effect: VisualEffect,
  playheadMs: Ms,
  dispatch: (cmd: EditorCommand, label?: string) => void
): void {
  if (!('params' in effect)) return;
  const ctx = getEffectInstanceKeyframeContext(doc, sceneId, obj, effect, playheadMs);
  if (!ctx.inClipBounds) return;

  const propName = effectInstanceChannelName(effect.id);
  const clip = getObjectClip(doc, obj.id);
  const clipStart = clip?.range.startMs ?? 0;
  const clipDuration = clip ? Math.max(200, clip.range.endMs - clip.range.startMs) : 5000;
  const localAt = Math.max(0, Math.round(playheadMs - clipStart));
  const snapshotJson = JSON.stringify(
    'params' in ctx.evaluatedEffect ? ctx.evaluatedEffect.params : effect.params
  );

  if (!ctx.action) {
    const newAction: Action = {
      id: createId<'action'>('actn'),
      sceneId,
      name: 'Effect: Keyframes',
      enabled: true,
      target: { kind: 'object', objectId: obj.id },
      schedule: {
        kind: 'objectTime',
        ownerObjectId: obj.id,
        timing: {
          kind: 'range',
          range: { startMs: 0, endMs: Math.max(clipDuration, localAt + 100) },
          easing: 'linear',
        },
      },
      channelTracks: [
        {
          id: createId('channel'),
          property: propName,
          keyframes: [
            {
              id: createId<'keyframe'>('key'),
              timeMs: localAt,
              value: snapshotJson,
              easingToNext: 'linear' as const,
            },
          ],
        },
      ],
      endBehavior: 'hold',
      category: 'appearance',
      spec: { type: 'changeOpacity', opacity: obj.opacity, transition: { kind: 'instant' } },
    };
    dispatch({ type: 'addAction', action: newAction }, 'Add effect keyframe');
    return;
  }

  const action = ctx.action;
  const existingKeys = ctx.channel?.keyframes ?? [];
  const matchIdx = existingKeys.findIndex(
    (k) => Math.abs(k.timeMs - ctx.localTimeMs) <= TIME_MATCH_TOLERANCE_MS
  );

  let nextKeys: Keyframe<number | string>[];
  if (matchIdx >= 0) {
    nextKeys = existingKeys.filter((_, idx) => idx !== matchIdx);
  } else {
    const evaluated = effectChannelValue(existingKeys, ctx.localTimeMs);
    const valJson = evaluated ? JSON.stringify(evaluated) : snapshotJson;
    nextKeys = [
      ...existingKeys,
      {
        id: createId<'keyframe'>('key'),
        timeMs: ctx.localTimeMs,
        value: valJson,
        easingToNext: 'linear' as const,
      },
    ].sort((a, b) => a.timeMs - b.timeMs);
  }

  const nextChannel: AnimationChannel = {
    id: ctx.channel?.id ?? createId('channel'),
    property: propName,
    keyframes: nextKeys,
  };
  const otherChannels = action.channelTracks.filter((c) => c !== ctx.channel);
  const nextSchedule =
    action.schedule.timing.kind === 'range' && ctx.localTimeMs > action.schedule.timing.range.endMs
      ? {
          ...action.schedule,
          timing: {
            ...action.schedule.timing,
            range: {
              startMs: action.schedule.timing.range.startMs,
              endMs: ctx.localTimeMs + 100,
            },
          },
        }
      : action.schedule;

  dispatch(
    {
      type: 'replaceAction',
      actionId: action.id,
      next: {
        ...action,
        schedule: nextSchedule,
        channelTracks: nextKeys.length > 0 ? [...otherChannels, nextChannel] : otherChannels,
      },
    },
    matchIdx >= 0 ? 'Remove effect keyframe' : 'Add effect keyframe'
  );
}

/**
 * Updates the active effect keyframe snapshot if a keyframe exists at the current playhead;
 * otherwise updates the effect's base parameters on the object.
 */
export function commitEffectInstanceUpdate(
  doc: ProjectDocument,
  sceneId: SceneId,
  obj: SceneObject,
  nextEffect: VisualEffect,
  playheadMs: Ms,
  applyBaseUpdate: (eff: VisualEffect) => void,
  dispatch: (cmd: EditorCommand, label?: string) => void,
  autoKeyframe = false
): void {
  if (!('params' in nextEffect)) {
    applyBaseUpdate(nextEffect);
    return;
  }
  const ctx = getEffectInstanceKeyframeContext(doc, sceneId, obj, nextEffect, playheadMs);
  if (ctx.state === 'active' && ctx.action && ctx.channel) {
    const nextJson = JSON.stringify(nextEffect.params);
    const nextKeys = ctx.channel.keyframes.map((k) =>
      Math.abs(k.timeMs - ctx.localTimeMs) <= TIME_MATCH_TOLERANCE_MS
        ? { ...k, value: nextJson }
        : k
    );
    const nextChannel: AnimationChannel = { ...ctx.channel, keyframes: nextKeys };
    dispatch(
      {
        type: 'replaceAction',
        actionId: ctx.action.id,
        next: {
          ...ctx.action,
          channelTracks: ctx.action.channelTracks.map((c) => (c === ctx.channel ? nextChannel : c)),
        },
      },
      'Update effect keyframe'
    );
    return;
  }

  if (autoKeyframe && ctx.inClipBounds && !obj.editorLocked) {
    const propName = effectInstanceChannelName(nextEffect.id);
    const clip = getObjectClip(doc, obj.id);
    const clipDuration = clip ? Math.max(200, clip.range.endMs - clip.range.startMs) : 5000;
    const keys: Keyframe<number | string>[] = [];
    if ((!ctx.channel || ctx.channel.keyframes.length === 0) && ctx.localTimeMs > 0) {
      keys.push({
        id: createId<'keyframe'>('key'),
        timeMs: 0,
        value: JSON.stringify('params' in ctx.evaluatedEffect ? ctx.evaluatedEffect.params : nextEffect.params),
        easingToNext: 'linear',
      });
    }
    keys.push({
      id: createId<'keyframe'>('key'),
      timeMs: ctx.localTimeMs,
      value: JSON.stringify(nextEffect.params),
      easingToNext: 'linear',
    });

    if (!ctx.action) {
      dispatch(
        {
          type: 'addAction',
          action: {
            id: createId<'action'>('actn'),
            sceneId,
            name: 'Effect: Keyframes',
            enabled: true,
            target: { kind: 'object', objectId: obj.id },
            schedule: {
              kind: 'objectTime',
              ownerObjectId: obj.id,
              timing: {
                kind: 'range',
                range: { startMs: 0, endMs: Math.max(clipDuration, ctx.localTimeMs + 100) },
                easing: 'linear',
              },
            },
            channelTracks: [{ id: createId('channel'), property: propName, keyframes: keys }],
            endBehavior: 'hold',
            category: 'appearance',
            spec: { type: 'changeOpacity', opacity: obj.opacity, transition: { kind: 'instant' } },
          },
        },
        'Auto-key effect'
      );
      return;
    }

    const merged = [...(ctx.channel?.keyframes ?? []), ...keys].sort((a, b) => a.timeMs - b.timeMs);
    const nextChannel: AnimationChannel = {
      id: ctx.channel?.id ?? createId('channel'),
      property: propName,
      keyframes: merged,
    };
    const others = ctx.action.channelTracks.filter((c) => c !== ctx.channel);
    dispatch(
      {
        type: 'replaceAction',
        actionId: ctx.action.id,
        next: { ...ctx.action, channelTracks: [...others, nextChannel] },
      },
      'Auto-key effect'
    );
    return;
  }

  applyBaseUpdate(nextEffect);
}
