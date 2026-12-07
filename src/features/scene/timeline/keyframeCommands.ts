import { createId } from '../../../domain/ids';
import type {
  Action,
  ActionId,
  Easing,
  KeyframeId,
  Ms,
  ObjectId,
  ProjectDocument,
  SceneId,
} from '../../../domain/models';
import { getObjectClip, getObjectLocalActions } from '../../../engines/timeline';
import type { CopiedKeyframeItem, SelectedKeyframeRef } from '../../../application/editorStore';
import type { EditorCommand } from '../../../application/commands';

export interface ResolvedKeyframe {
  actionId: ActionId;
  property: string;
  keyId: KeyframeId;
  timeMs: Ms;
  sceneTimeMs: Ms;
  value: number | string;
  easingToNext: Easing;
}

export function getAllObjectKeyframes(
  doc: ProjectDocument,
  sceneId: SceneId,
  objectId: ObjectId
): ResolvedKeyframe[] {
  const actions = getObjectLocalActions(doc, sceneId, objectId);
  const clipStart = getObjectClip(doc, objectId)?.range.startMs ?? 0;
  const list: ResolvedKeyframe[] = [];

  for (const action of actions) {
    const origin =
      action.schedule.kind === 'objectTime'
        ? (getObjectClip(doc, action.schedule.ownerObjectId)?.range.startMs ?? clipStart)
        : 0;
    for (const ch of action.channelTracks) {
      for (const k of ch.keyframes) {
        list.push({
          actionId: action.id,
          property: ch.property,
          keyId: k.id,
          timeMs: k.timeMs,
          sceneTimeMs: origin + k.timeMs,
          value: k.value,
          easingToNext: k.easingToNext,
        });
      }
    }
  }
  return list.sort((a, b) => a.sceneTimeMs - b.sceneTimeMs);
}

export function previousKeyTime(
  doc: ProjectDocument,
  sceneId: SceneId,
  objectId: ObjectId,
  playheadMs: Ms
): Ms | undefined {
  const all = getAllObjectKeyframes(doc, sceneId, objectId);
  let prev: Ms | undefined;
  for (const k of all) {
    if (k.sceneTimeMs < playheadMs - 1) prev = k.sceneTimeMs;
    else break;
  }
  return prev;
}

export function nextKeyTime(
  doc: ProjectDocument,
  sceneId: SceneId,
  objectId: ObjectId,
  playheadMs: Ms
): Ms | undefined {
  const all = getAllObjectKeyframes(doc, sceneId, objectId);
  for (const k of all) {
    if (k.sceneTimeMs > playheadMs + 1) return k.sceneTimeMs;
  }
  return undefined;
}

export function deleteSelectedKeyframes(
  doc: ProjectDocument,
  selectedKeys: readonly SelectedKeyframeRef[],
  dispatch: (cmd: EditorCommand, label?: string) => void
): void {
  if (selectedKeys.length === 0) return;
  const byAction = new Map<ActionId, SelectedKeyframeRef[]>();
  for (const ref of selectedKeys) {
    const arr = byAction.get(ref.actionId) ?? [];
    arr.push(ref);
    byAction.set(ref.actionId, arr);
  }

  for (const [actionId, refs] of byAction.entries()) {
    const action = doc.actions[actionId];
    if (!action) continue;
    const nextChannels = action.channelTracks
      .map((ch) => {
        const removeIds = new Set(
          refs.filter((r) => r.property === ch.property).map((r) => r.keyId)
        );
        if (removeIds.size === 0) return ch;
        return {
          ...ch,
          keyframes: ch.keyframes.filter((k) => !removeIds.has(k.id)),
        };
      })
      .filter((ch) => ch.keyframes.length > 0);

    if (
      nextChannels.length === 0 &&
      (action.name.startsWith('Property:') || action.name.startsWith('Effect:'))
    ) {
      dispatch({ type: 'deleteAction', actionId }, 'Delete keyframes');
    } else {
      dispatch(
        { type: 'replaceAction', actionId, next: { ...action, channelTracks: nextChannels } },
        'Delete keyframes'
      );
    }
  }
}

export function copySelectedKeyframes(
  doc: ProjectDocument,
  selectedKeys: readonly SelectedKeyframeRef[]
): CopiedKeyframeItem[] {
  const found: { property: string; timeMs: Ms; value: number | string; easingToNext: Easing }[] = [];
  for (const ref of selectedKeys) {
    const action = doc.actions[ref.actionId];
    const ch = action?.channelTracks.find((c) => c.property === ref.property);
    const key = ch?.keyframes.find((k) => k.id === ref.keyId);
    if (key) {
      found.push({
        property: ref.property,
        timeMs: key.timeMs,
        value: key.value,
        easingToNext: key.easingToNext,
      });
    }
  }
  if (found.length === 0) return [];
  const minTime = Math.min(...found.map((f) => f.timeMs));
  return found.map((f) => ({
    property: f.property,
    timeOffsetMs: f.timeMs - minTime,
    value: f.value,
    easingToNext: f.easingToNext,
  }));
}

export function moveKeyframeByDelta(
  doc: ProjectDocument,
  ref: SelectedKeyframeRef,
  deltaMs: Ms,
  dispatch: (cmd: EditorCommand, label?: string) => void
): boolean {
  const action = doc.actions[ref.actionId];
  if (!action) return false;
  const ch = action.channelTracks.find((c) => c.property === ref.property);
  const key = ch?.keyframes.find((k) => k.id === ref.keyId);
  if (!ch || !key) return false;

  const nextTime = Math.max(0, Math.round(key.timeMs + deltaMs));
  if (nextTime === key.timeMs) return false;

  // Reject collision with another keyframe on the same channel
  if (ch.keyframes.some((k) => k.id !== key.id && Math.abs(k.timeMs - nextTime) <= 1)) {
    return false;
  }

  const nextKeys = ch.keyframes
    .map((k) => (k.id === key.id ? { ...k, timeMs: nextTime } : k))
    .sort((a, b) => a.timeMs - b.timeMs);

  const nextChannels = action.channelTracks.map((c) =>
    c === ch ? { ...c, keyframes: nextKeys } : c
  );

  const nextSchedule =
    action.schedule.timing.kind === 'range' && nextTime > action.schedule.timing.range.endMs
      ? {
          ...action.schedule,
          timing: {
            ...action.schedule.timing,
            range: { startMs: action.schedule.timing.range.startMs, endMs: nextTime + 100 },
          },
        }
      : action.schedule;

  dispatch(
    {
      type: 'replaceAction',
      actionId: action.id,
      next: { ...action, schedule: nextSchedule, channelTracks: nextChannels },
    },
    'Move keyframe'
  );
  return true;
}

export function pasteKeyframesAtPlayhead(
  doc: ProjectDocument,
  sceneId: SceneId,
  objectId: ObjectId,
  playheadMs: Ms,
  copiedKeys: readonly CopiedKeyframeItem[],
  dispatch: (cmd: EditorCommand, label?: string) => void
): { ok: boolean; error?: string } {
  if (copiedKeys.length === 0) return { ok: false, error: 'Nothing to paste' };
  const obj = doc.objects[objectId];
  if (!obj) return { ok: false, error: 'No target object' };

  const clip = getObjectClip(doc, objectId);
  const clipStart = clip?.range.startMs ?? 0;
  const localBase = Math.max(0, Math.round(playheadMs - clipStart));

  const actions = getObjectLocalActions(doc, sceneId, objectId);
  const targetAction: Action | undefined =
    actions.find((a) => a.name.startsWith('Property:') && a.schedule.timing.kind === 'range') ??
    actions.find((a) => a.schedule.timing.kind === 'range');

  // Check compatibility for pose/effects
  for (const item of copiedKeys) {
    if (item.property === 'pose' && obj.kind !== 'character') {
      return { ok: false, error: 'Cannot paste pose keyframes onto non-character object' };
    }
    if (item.property.startsWith('effect:')) {
      const effId = item.property.slice('effect:'.length);
      const hasEffect =
        (obj.kind === 'shape' || obj.kind === 'text' || obj.kind === 'button' || obj.kind === 'dataDisplay'
          ? obj.appearance.effects
          : obj.appearanceOverride?.effects ?? []
        ).some((e) => e.id === effId);
      if (!hasEffect) {
        return { ok: false, error: 'Incompatible effect target for pasted keyframes' };
      }
    }
  }

  if (!targetAction) {
    const firstProp = copiedKeys[0]!.property;
    const newAction: Action = {
      id: createId<'action'>('actn'),
      sceneId,
      name: 'Property: Keyframes',
      enabled: true,
      target: { kind: 'object', objectId },
      schedule: {
        kind: 'objectTime',
        ownerObjectId: objectId,
        timing: {
          kind: 'range',
          range: { startMs: 0, endMs: Math.max(5000, localBase + 500) },
          easing: 'linear',
        },
      },
      channelTracks: [
        {
          id: createId('channel'),
          property: firstProp as Action['channelTracks'][number]['property'],
          keyframes: copiedKeys
            .filter((k) => k.property === firstProp)
            .map((k) => ({
              id: createId<'keyframe'>('key'),
              timeMs: localBase + k.timeOffsetMs,
              value: k.value,
              easingToNext: k.easingToNext,
            })),
        },
      ],
      endBehavior: 'hold',
      category: 'appearance',
      spec: { type: 'changeOpacity', opacity: obj.opacity, transition: { kind: 'instant' } },
    };
    dispatch({ type: 'addAction', action: newAction }, 'Paste keyframes');
    return { ok: true };
  }

  const nextChannels = structuredClone(targetAction.channelTracks);
  for (const item of copiedKeys) {
    const pasteTime = localBase + item.timeOffsetMs;
    let ch = nextChannels.find((c) => c.property === item.property);
    if (!ch) {
      ch = {
        id: createId('channel'),
        property: item.property as Action['channelTracks'][number]['property'],
        keyframes: [],
      };
      nextChannels.push(ch);
    }
    if (ch.keyframes.some((k) => Math.abs(k.timeMs - pasteTime) <= 1)) {
      return { ok: false, error: 'Keyframe collision at target timestamp' };
    }
    ch.keyframes.push({
      id: createId<'keyframe'>('key'),
      timeMs: pasteTime,
      value: item.value,
      easingToNext: item.easingToNext,
    });
    ch.keyframes.sort((a, b) => a.timeMs - b.timeMs);
  }

  dispatch(
    {
      type: 'replaceAction',
      actionId: targetAction.id,
      next: { ...targetAction, channelTracks: nextChannels },
    },
    'Paste keyframes'
  );
  return { ok: true };
}
