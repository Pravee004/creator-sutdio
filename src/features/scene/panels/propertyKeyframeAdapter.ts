import { createId } from '../../../domain/ids';
import type {
  Action,
  AnimationChannel,
  Keyframe,
  Ms,
  ProjectDocument,
  SceneId,
  SceneObject,
} from '../../../domain/models';
import { getObjectClip, getObjectLocalActions } from '../../../engines/timeline';
import type { KeyframeState } from '../../../components/ui/KeyframeButton';
import type { EditorCommand } from '../../../application/commands';

export type TrackableProperty =
  | 'position'
  | 'scale'
  | 'rotation'
  | 'width'
  | 'height'
  | 'cornerRadius'
  | 'fill'
  | 'stroke';

const TIME_MATCH_TOLERANCE_MS = 1;

const PROPERTY_LABELS: Record<TrackableProperty, string> = {
  position: 'Position',
  scale: 'Scale',
  rotation: 'Rotation',
  width: 'Width',
  height: 'Height',
  cornerRadius: 'Corner radius',
  fill: 'Fill',
  stroke: 'Stroke',
};

function findPropertyKeyframeAction(
  doc: ProjectDocument,
  sceneId: SceneId,
  objectId: SceneObject['id']
): Action | undefined {
  const localActions = getObjectLocalActions(doc, sceneId, objectId);
  return localActions.find(
    (a) =>
      a.name.startsWith('Property:') &&
      a.schedule.kind !== 'event' &&
      a.schedule.timing.kind === 'range'
  );
}

export interface PropertyKeyframeContext {
  state: KeyframeState;
  tooltip: string;
  action?: Action;
  channel?: AnimationChannel;
  localTimeMs: Ms;
  inClipBounds: boolean;
}

export function getPropertyKeyframeContext(
  doc: ProjectDocument,
  sceneId: SceneId,
  obj: SceneObject,
  property: TrackableProperty,
  playheadMs: Ms
): PropertyKeyframeContext {
  const label = PROPERTY_LABELS[property];
  if (obj.editorLocked) {
    return {
      state: 'unavailable',
      tooltip: `Keyframe unavailable: ${obj.name} is locked`,
      localTimeMs: 0,
      inClipBounds: false,
    };
  }

  const clip = getObjectClip(doc, obj.id);
  const clipStart = clip?.range.startMs ?? 0;
  const clipEnd = clip?.range.endMs ?? Number.POSITIVE_INFINITY;
  const inClipBounds = playheadMs >= clipStart && playheadMs <= clipEnd;
  const localTimeMs = Math.max(0, Math.round(playheadMs - clipStart));

  if (!inClipBounds) {
    return {
      state: 'unavailable',
      tooltip: `Keyframe unavailable outside object clip`,
      localTimeMs,
      inClipBounds,
    };
  }

  const action = findPropertyKeyframeAction(doc, sceneId, obj.id);
  const channel = action?.channelTracks.find((c) => c.property === property);
  const keys = channel?.keyframes ?? [];
  const hasKey = keys.some((k) => Math.abs(k.timeMs - localTimeMs) <= TIME_MATCH_TOLERANCE_MS);

  const timeSec = (playheadMs / 1000).toFixed(2);
  const state: KeyframeState = hasKey ? 'active' : keys.length > 0 ? 'track' : 'hollow';
  const tooltip =
    state === 'active'
      ? `Remove ${label} keyframe at ${timeSec}s`
      : `Add ${label} keyframe at ${timeSec}s`;

  return {
    state,
    tooltip,
    action,
    channel,
    localTimeMs,
    inClipBounds,
  };
}

export function upsertPropertyKeys(
  doc: ProjectDocument,
  sceneId: SceneId,
  obj: SceneObject,
  property: TrackableProperty,
  keysToUpsert: { timeMs: Ms; value: number | string }[],
  dispatch: (cmd: EditorCommand, label?: string) => void,
  label?: string
): void {
  const clip = getObjectClip(doc, obj.id);
  const clipStart = clip?.range.startMs ?? 0;
  const clipDuration = clip ? Math.max(200, clip.range.endMs - clip.range.startMs) : 5000;
  const maxTime = keysToUpsert.reduce((m, k) => Math.max(m, k.timeMs), 0);

  const action = findPropertyKeyframeAction(doc, sceneId, obj.id);
  if (!action) {
    const newAction: Action = {
      id: createId<'action'>('actn'),
      sceneId,
      name: 'Property: Keyframes',
      enabled: true,
      target: { kind: 'object', objectId: obj.id },
      schedule: {
        kind: 'objectTime',
        ownerObjectId: obj.id,
        timing: {
          kind: 'range',
          range: { startMs: 0, endMs: Math.max(clipDuration, maxTime + 100) },
          easing: 'linear',
        },
      },
      channelTracks: [
        {
          id: createId('channel'),
          property,
          keyframes: [...keysToUpsert]
            .sort((a, b) => a.timeMs - b.timeMs)
            .map((k) => ({
              id: createId<'keyframe'>('key'),
              timeMs: Math.max(0, Math.round(k.timeMs)),
              value: k.value,
              easingToNext: 'linear' as const,
            })),
        },
      ],
      endBehavior: 'hold',
      category: 'appearance',
      spec: { type: 'changeOpacity', opacity: obj.opacity, transition: { kind: 'instant' } },
    };
    dispatch({ type: 'addAction', action: newAction }, label ?? `Key ${PROPERTY_LABELS[property]}`);
    return;
  }

  const existingChannel = action.channelTracks.find((c) => c.property === property);
  const nextKeys: Keyframe<number | string>[] = [...(existingChannel?.keyframes ?? [])];
  for (const item of keysToUpsert) {
    const t = Math.max(0, Math.round(item.timeMs));
    const idx = nextKeys.findIndex((k) => Math.abs(k.timeMs - t) <= TIME_MATCH_TOLERANCE_MS);
    if (idx >= 0) {
      nextKeys[idx] = { ...nextKeys[idx]!, value: item.value };
    } else {
      nextKeys.push({
        id: createId<'keyframe'>('key'),
        timeMs: t,
        value: item.value,
        easingToNext: 'linear' as const,
      });
    }
  }
  nextKeys.sort((a, b) => a.timeMs - b.timeMs);

  const nextChannel: AnimationChannel = {
    id: existingChannel?.id ?? createId('channel'),
    property,
    keyframes: nextKeys,
  };
  const otherChannels = action.channelTracks.filter((c) => c !== existingChannel);
  const nextSchedule =
    action.schedule.timing.kind === 'range' &&
    (maxTime > action.schedule.timing.range.endMs || clipStart < 0)
      ? {
          ...action.schedule,
          timing: {
            ...action.schedule.timing,
            range: {
              startMs: action.schedule.timing.range.startMs,
              endMs: Math.max(action.schedule.timing.range.endMs, maxTime + 100),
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
        channelTracks: [...otherChannels, nextChannel],
      },
    },
    label ?? `Key ${PROPERTY_LABELS[property]}`
  );
}

export function togglePropertyKeyframe(
  doc: ProjectDocument,
  sceneId: SceneId,
  obj: SceneObject,
  property: TrackableProperty,
  currentValue: number | string,
  playheadMs: Ms,
  dispatch: (cmd: EditorCommand, label?: string) => void
): void {
  const ctx = getPropertyKeyframeContext(doc, sceneId, obj, property, playheadMs);
  if (!ctx.inClipBounds) return;

  if (ctx.state === 'active' && ctx.action && ctx.channel) {
    const nextKeys = ctx.channel.keyframes.filter(
      (k) => Math.abs(k.timeMs - ctx.localTimeMs) > TIME_MATCH_TOLERANCE_MS
    );
    const otherChannels = ctx.action.channelTracks.filter((c) => c !== ctx.channel);
    if (nextKeys.length === 0 && otherChannels.length === 0) {
      dispatch({ type: 'deleteAction', actionId: ctx.action.id }, `Remove ${PROPERTY_LABELS[property]} track`);
      return;
    }
    const nextChannels =
      nextKeys.length > 0
        ? [...otherChannels, { ...ctx.channel, keyframes: nextKeys }]
        : otherChannels;
    dispatch(
      {
        type: 'replaceAction',
        actionId: ctx.action.id,
        next: { ...ctx.action, channelTracks: nextChannels },
      },
      `Remove ${PROPERTY_LABELS[property]} keyframe`
    );
    return;
  }

  upsertPropertyKeys(
    doc,
    sceneId,
    obj,
    property,
    [{ timeMs: ctx.localTimeMs, value: currentValue }],
    dispatch,
    `Add ${PROPERTY_LABELS[property]} keyframe`
  );
}

export function commitPropertyValue(
  doc: ProjectDocument,
  sceneId: SceneId,
  obj: SceneObject,
  property: TrackableProperty,
  nextValue: number | string,
  preEditBaseValue: number | string,
  playheadMs: Ms,
  autoKeyframe: boolean,
  applyBaseUpdate: () => void,
  dispatch: (cmd: EditorCommand, label?: string) => void
): void {
  const ctx = getPropertyKeyframeContext(doc, sceneId, obj, property, playheadMs);
  if (ctx.state === 'active') {
    upsertPropertyKeys(
      doc,
      sceneId,
      obj,
      property,
      [{ timeMs: ctx.localTimeMs, value: nextValue }],
      dispatch,
      `Update ${PROPERTY_LABELS[property]} keyframe`
    );
    return;
  }

  if (autoKeyframe && ctx.inClipBounds && !obj.editorLocked) {
    const keysToInsert: { timeMs: Ms; value: number | string }[] = [];
    if ((!ctx.channel || ctx.channel.keyframes.length === 0) && ctx.localTimeMs > 0) {
      keysToInsert.push({ timeMs: 0, value: preEditBaseValue });
    }
    keysToInsert.push({ timeMs: ctx.localTimeMs, value: nextValue });
    upsertPropertyKeys(
      doc,
      sceneId,
      obj,
      property,
      keysToInsert,
      dispatch,
      `Auto-key ${PROPERTY_LABELS[property]}`
    );
    return;
  }

  applyBaseUpdate();
}
