import { createId } from '../../../domain/ids';
import type {
  Action,
  AnimationChannel,
  Keyframe,
  Ms,
  ProjectDocument,
  SceneId,
  SceneObject,
  Transform,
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
  const clipEnd = clip?.kind === 'visual' && clip.indefinite ? Number.POSITIVE_INFINITY : (clip?.range.endMs ?? Number.POSITIVE_INFINITY);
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

export type TransformPropertyKey = 'position' | 'scale' | 'rotation' | 'width' | 'height';

export interface TransformCommitItem {
  obj: SceneObject;
  preTransform: Transform;
  nextTransform: Transform;
  changedProps: Partial<Record<TransformPropertyKey, boolean>>;
}

export function hasPropertyKeyframes(
  doc: ProjectDocument,
  sceneId: SceneId,
  objectId: SceneObject['id'],
  property: TrackableProperty
): boolean {
  const action = findPropertyKeyframeAction(doc, sceneId, objectId);
  const ch = action?.channelTracks.find((c) => c.property === property);
  return Boolean(ch && ch.keyframes.length > 0);
}

function roundTo3(val: number): number {
  return Math.round(val * 1000) / 1000;
}

function adjustScaleAxis(baseVal: number, preVal: number, nextVal: number): number {
  if (Math.abs(preVal) > 1e-6) {
    const ratio = nextVal / preVal;
    const scaled = roundTo3(baseVal * ratio);
    return baseVal > 0 && ratio > 0 ? Math.max(0.01, scaled) : scaled;
  }
  return roundTo3(baseVal + (nextVal - preVal));
}

function getTransformPropValue(t: Transform, prop: TransformPropertyKey): number | string {
  switch (prop) {
    case 'position':
      return JSON.stringify(t.position);
    case 'scale':
      return JSON.stringify(t.scale ?? { x: 1, y: 1 });
    case 'rotation':
      return t.rotationDeg;
    case 'width':
      return t.size.width;
    case 'height':
      return t.size.height;
  }
}

export function commitTransformProperties(
  doc: ProjectDocument,
  sceneId: SceneId,
  items: TransformCommitItem[],
  playheadMs: Ms,
  autoKeyframe: boolean,
  dispatch: (cmd: EditorCommand, label?: string) => void,
  label = 'Transform'
): void {
  const commands: EditorCommand[] = [];
  const propsOrder: TransformPropertyKey[] = ['position', 'scale', 'rotation', 'width', 'height'];

  for (const item of items) {
    const { obj, preTransform, nextTransform, changedProps } = item;
    const activeProps = propsOrder.filter((p) => changedProps[p]);
    if (activeProps.length === 0) continue;

    const clip = getObjectClip(doc, obj.id);
    const clipStart = clip?.range.startMs ?? 0;
    const clipEnd =
      clip?.kind === 'visual' && clip.indefinite
        ? Number.POSITIVE_INFINITY
        : (clip?.range.endMs ?? Number.POSITIVE_INFINITY);
    const inClipBounds = playheadMs >= clipStart && playheadMs <= clipEnd;
    const localTimeMs = Math.max(0, Math.round(playheadMs - clipStart));

    if (autoKeyframe && inClipBounds && !obj.editorLocked) {
      const action = findPropertyKeyframeAction(doc, sceneId, obj.id);
      const nextChannels: AnimationChannel[] = action ? structuredClone(action.channelTracks) : [];
      let maxTime = 0;

      for (const prop of activeProps) {
        const nextVal = getTransformPropValue(nextTransform, prop);
        const preVal = getTransformPropValue(preTransform, prop);
        maxTime = Math.max(maxTime, localTimeMs);

        const chIdx = nextChannels.findIndex((c) => c.property === prop);
        const existingCh = chIdx >= 0 ? nextChannels[chIdx]! : undefined;
        const nextKeys: Keyframe<number | string>[] = existingCh ? [...existingCh.keyframes] : [];

        const matchIdx = nextKeys.findIndex(
          (k) => Math.abs(k.timeMs - localTimeMs) <= TIME_MATCH_TOLERANCE_MS
        );
        if (matchIdx >= 0) {
          nextKeys[matchIdx] = { ...nextKeys[matchIdx]!, value: nextVal };
        } else {
          if (nextKeys.length === 0 && localTimeMs > 0) {
            nextKeys.push({
              id: createId<'keyframe'>('key'),
              timeMs: 0,
              value: preVal,
              easingToNext: 'linear' as const,
            });
          }
          nextKeys.push({
            id: createId<'keyframe'>('key'),
            timeMs: localTimeMs,
            value: nextVal,
            easingToNext: 'linear' as const,
          });
        }
        nextKeys.sort((a, b) => a.timeMs - b.timeMs);

        const updatedCh: AnimationChannel = {
          id: existingCh?.id ?? createId('channel'),
          property: prop,
          keyframes: nextKeys,
        };
        if (chIdx >= 0) nextChannels[chIdx] = updatedCh;
        else nextChannels.push(updatedCh);
      }

      if (!action) {
        const clipDuration = clip ? Math.max(200, clip.range.endMs - clip.range.startMs) : 5000;
        commands.push({
          type: 'addAction',
          action: {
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
            channelTracks: nextChannels,
            endBehavior: 'hold',
            category: 'appearance',
            spec: { type: 'changeOpacity', opacity: obj.opacity, transition: { kind: 'instant' } },
          },
        });
      } else {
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
        commands.push({
          type: 'replaceAction',
          actionId: action.id,
          next: {
            ...action,
            schedule: nextSchedule,
            channelTracks: nextChannels,
          },
        });
      }
      continue;
    }

    // Auto-keyframe OFF (or outside clip bounds):
    // Apply deltas/ratios to base transform AND any existing keyframes on each changed property.
    const nextBase = structuredClone(obj.transform);
    const action = findPropertyKeyframeAction(doc, sceneId, obj.id);
    const nextChannels = action ? structuredClone(action.channelTracks) : [];
    let actionModified = false;

    for (const prop of activeProps) {
      const ch = nextChannels.find((c) => c.property === prop);
      if (prop === 'position') {
        const dx = nextTransform.position.x - preTransform.position.x;
        const dy = nextTransform.position.y - preTransform.position.y;
        nextBase.position = {
          x: Math.round(obj.transform.position.x + dx),
          y: Math.round(obj.transform.position.y + dy),
        };
        if (ch && ch.keyframes.length > 0) {
          ch.keyframes = ch.keyframes.map((k) => {
            try {
              const pt = JSON.parse(String(k.value)) as { x: number; y: number };
              return {
                ...k,
                value: JSON.stringify({
                  x: Math.round(pt.x + dx),
                  y: Math.round(pt.y + dy),
                }),
              };
            } catch {
              return k;
            }
          });
          actionModified = true;
        }
      } else if (prop === 'scale') {
        const preS = preTransform.scale ?? { x: 1, y: 1 };
        const nextS = nextTransform.scale ?? { x: 1, y: 1 };
        const baseS = obj.transform.scale ?? { x: 1, y: 1 };
        nextBase.scale = {
          x: adjustScaleAxis(baseS.x, preS.x, nextS.x),
          y: adjustScaleAxis(baseS.y, preS.y, nextS.y),
        };
        if (ch && ch.keyframes.length > 0) {
          ch.keyframes = ch.keyframes.map((k) => {
            try {
              const sc = JSON.parse(String(k.value)) as { x: number; y: number };
              return {
                ...k,
                value: JSON.stringify({
                  x: adjustScaleAxis(sc.x, preS.x, nextS.x),
                  y: adjustScaleAxis(sc.y, preS.y, nextS.y),
                }),
              };
            } catch {
              return k;
            }
          });
          actionModified = true;
        }
      } else if (prop === 'rotation') {
        const dRot = nextTransform.rotationDeg - preTransform.rotationDeg;
        nextBase.rotationDeg = roundTo3(obj.transform.rotationDeg + dRot);
        if (ch && ch.keyframes.length > 0) {
          ch.keyframes = ch.keyframes.map((k) => ({
            ...k,
            value: roundTo3(Number(k.value) + dRot),
          }));
          actionModified = true;
        }
      } else if (prop === 'width') {
        const rw =
          preTransform.size.width > 1e-6 ? nextTransform.size.width / preTransform.size.width : 1;
        nextBase.size.width = Math.max(16, Math.round(obj.transform.size.width * rw));
        if (ch && ch.keyframes.length > 0) {
          ch.keyframes = ch.keyframes.map((k) => ({
            ...k,
            value: Math.max(16, Math.round(Number(k.value) * rw)),
          }));
          actionModified = true;
        }
      } else if (prop === 'height') {
        const rh =
          preTransform.size.height > 1e-6 ? nextTransform.size.height / preTransform.size.height : 1;
        nextBase.size.height = Math.max(16, Math.round(obj.transform.size.height * rh));
        if (ch && ch.keyframes.length > 0) {
          ch.keyframes = ch.keyframes.map((k) => ({
            ...k,
            value: Math.max(16, Math.round(Number(k.value) * rh)),
          }));
          actionModified = true;
        }
      }
    }

    commands.push({
      type: 'transformObjects',
      objectIds: [obj.id],
      transforms: [nextBase],
    });
    if (action && actionModified) {
      commands.push({
        type: 'replaceAction',
        actionId: action.id,
        next: { ...action, channelTracks: nextChannels },
      });
    }
  }

  if (commands.length === 1) {
    dispatch(commands[0]!, label);
  } else if (commands.length > 1) {
    dispatch({ type: 'batch', commands, label }, label);
  }
}
