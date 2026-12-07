import { createId } from '../../../domain/ids';
import type {
  Action,
  AnimationChannel,
  ButtonStyleId,
  Keyframe,
  Ms,
  PoseId,
  ProjectDocument,
  SceneId,
  SceneObject,
} from '../../../domain/models';
import { evaluateSceneVisualState, numericChannelValue } from '../../../engines/actions';
import { isButtonStyleId } from '../../../domain/buttonStyles';
import { getObjectClip, getObjectLocalActions } from '../../../engines/timeline';
import type { KeyframeState } from '../../../components/ui/KeyframeButton';
import type { EditorCommand } from '../../../application/commands';

export interface OpacityKeyframeContext {
  state: KeyframeState;
  tooltip: string;
  evaluatedOpacity: number;
  action?: Action;
  channel?: AnimationChannel;
  localTimeMs: Ms;
  inClipBounds: boolean;
}

const TIME_MATCH_TOLERANCE_MS = 1;

function findOpacityAction(
  doc: ProjectDocument,
  sceneId: SceneId,
  objectId: SceneObject['id']
): Action | undefined {
  const localActions = getObjectLocalActions(doc, sceneId, objectId);
  return localActions.find(
    (a) =>
      a.category === 'appearance' &&
      a.spec.type === 'changeOpacity' &&
      a.schedule.kind !== 'event' &&
      a.schedule.timing.kind === 'range'
  );
}

/**
 * Resolves the inline keyframe diamond state and evaluated value for an object's opacity
 * using the existing `changeOpacity` action + `channelTracks` engine.
 */
export function getOpacityKeyframeContext(
  doc: ProjectDocument,
  sceneId: SceneId,
  obj: SceneObject,
  playheadMs: Ms
): OpacityKeyframeContext {
  const clip = getObjectClip(doc, obj.id);
  const clipStart = clip?.range.startMs ?? 0;
  const clipEnd = clip?.kind === 'visual' && clip.indefinite ? Number.POSITIVE_INFINITY : (clip?.range.endMs ?? Number.POSITIVE_INFINITY);
  const inClipBounds = playheadMs >= clipStart && playheadMs <= clipEnd;

  const evaluated = evaluateSceneVisualState(doc, sceneId, playheadMs)[obj.id];
  const evaluatedOpacity = evaluated?.opacity ?? obj.opacity;

  const action = findOpacityAction(doc, sceneId, obj.id);
  const origin =
    action?.schedule.kind === 'objectTime'
      ? (getObjectClip(doc, action.schedule.ownerObjectId)?.range.startMs ?? 0)
      : 0;
  const localTimeMs = Math.max(0, Math.round(playheadMs - origin));

  if (!inClipBounds) {
    return {
      state: 'unavailable',
      tooltip: 'Move playhead inside object clip range to keyframe opacity',
      evaluatedOpacity,
      action,
      localTimeMs,
      inClipBounds,
    };
  }

  const channel = action?.channelTracks.find((c) => c.property === 'opacity');
  const keys = channel?.keyframes ?? [];
  const hasKeyAtPlayhead = keys.some(
    (k) => Math.abs(k.timeMs - localTimeMs) <= TIME_MATCH_TOLERANCE_MS
  );

  const state: KeyframeState = hasKeyAtPlayhead
    ? 'active'
    : keys.length > 0
      ? 'track'
      : 'hollow';

  const tooltip =
    state === 'active'
      ? 'Remove opacity keyframe at playhead'
      : state === 'track'
        ? 'Add opacity keyframe at playhead'
        : 'Animate opacity at playhead';

  return {
    state,
    tooltip,
    evaluatedOpacity,
    action,
    channel,
    localTimeMs,
    inClipBounds,
  };
}

/**
 * Toggles an opacity keyframe at the current playhead using existing `replaceAction` / `addAction` commands.
 */
export function toggleOpacityKeyframe(
  doc: ProjectDocument,
  sceneId: SceneId,
  obj: SceneObject,
  playheadMs: Ms,
  dispatch: (cmd: EditorCommand, label?: string) => void
): void {
  const ctx = getOpacityKeyframeContext(doc, sceneId, obj, playheadMs);
  if (!ctx.inClipBounds) return;

  const clip = getObjectClip(doc, obj.id);
  const clipStart = clip?.range.startMs ?? 0;
  const clipDuration = clip ? Math.max(200, clip.range.endMs - clip.range.startMs) : 2000;

  if (!ctx.action) {
    const actionId = createId<'action'>('actn');
    const channelId = createId('channel');
    const keyId = createId<'keyframe'>('key');
    const localAt = Math.max(0, Math.round(playheadMs - clipStart));
    const newAction: Action = {
      id: actionId,
      sceneId,
      name: 'Opacity',
      enabled: true,
      target: { kind: 'object', objectId: obj.id },
      schedule: {
        kind: 'objectTime',
        ownerObjectId: obj.id,
        timing: {
          kind: 'range',
          range: { startMs: 0, endMs: clipDuration },
          easing: 'easeInOut',
        },
      },
      channelTracks: [
        {
          id: channelId,
          property: 'opacity',
          keyframes: [
            {
              id: keyId,
              timeMs: localAt,
              value: ctx.evaluatedOpacity,
              easingToNext: 'easeInOut',
            },
          ],
        },
      ],
      endBehavior: 'hold',
      category: 'appearance',
      spec: {
        type: 'changeOpacity',
        opacity: ctx.evaluatedOpacity,
        transition: { kind: 'fade' },
      },
    };
    dispatch({ type: 'addAction', action: newAction }, 'Add opacity keyframe');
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
    const val = numericChannelValue(existingKeys, ctx.localTimeMs) ?? ctx.evaluatedOpacity;
    nextKeys = [
      ...existingKeys,
      {
        id: createId<'keyframe'>('key'),
        timeMs: ctx.localTimeMs,
        value: val,
        easingToNext:
          action.schedule.timing.kind === 'range' ? action.schedule.timing.easing : 'easeInOut',
      },
    ].sort((a, b) => a.timeMs - b.timeMs);
  }

  const nextChannel: AnimationChannel = {
    id: ctx.channel?.id ?? createId('channel'),
    property: 'opacity',
    keyframes: nextKeys,
  };
  const otherChannels = action.channelTracks.filter((c) => c !== ctx.channel);
  dispatch(
    {
      type: 'replaceAction',
      actionId: action.id,
      next: {
        ...action,
        channelTracks: nextKeys.length > 0 ? [...otherChannels, nextChannel] : otherChannels,
      },
    },
    matchIdx >= 0 ? 'Remove opacity keyframe' : 'Add opacity keyframe'
  );
}

/**
 * Updates the opacity keyframe at the current playhead if one exists; otherwise updates base object opacity.
 */
export function commitOpacityValue(
  doc: ProjectDocument,
  sceneId: SceneId,
  obj: SceneObject,
  playheadMs: Ms,
  opacity01: number,
  dispatch: (cmd: EditorCommand, label?: string) => void,
  autoKeyframe = false
): void {
  const clamped = Math.max(0, Math.min(1, opacity01));
  const ctx = getOpacityKeyframeContext(doc, sceneId, obj, playheadMs);

  if (ctx.state === 'active' && ctx.action && ctx.channel) {
    const nextKeys = ctx.channel.keyframes.map((k) =>
      Math.abs(k.timeMs - ctx.localTimeMs) <= TIME_MATCH_TOLERANCE_MS
        ? { ...k, value: clamped }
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
      'Update opacity keyframe'
    );
    return;
  }

  if (autoKeyframe && ctx.inClipBounds && !obj.editorLocked) {
    const clip = getObjectClip(doc, obj.id);
    const clipDuration = clip ? Math.max(200, clip.range.endMs - clip.range.startMs) : 2000;
    const keys: Keyframe<number | string>[] = [];
    if ((!ctx.channel || ctx.channel.keyframes.length === 0) && ctx.localTimeMs > 0) {
      keys.push({
        id: createId<'keyframe'>('key'),
        timeMs: 0,
        value: ctx.evaluatedOpacity,
        easingToNext: 'easeInOut',
      });
    }
    keys.push({
      id: createId<'keyframe'>('key'),
      timeMs: ctx.localTimeMs,
      value: clamped,
      easingToNext: 'easeInOut',
    });

    if (!ctx.action) {
      dispatch(
        {
          type: 'addAction',
          action: {
            id: createId<'action'>('actn'),
            sceneId,
            name: 'Opacity',
            enabled: true,
            target: { kind: 'object', objectId: obj.id },
            schedule: {
              kind: 'objectTime',
              ownerObjectId: obj.id,
              timing: { kind: 'range', range: { startMs: 0, endMs: clipDuration }, easing: 'easeInOut' },
            },
            channelTracks: [{ id: createId('channel'), property: 'opacity', keyframes: keys }],
            endBehavior: 'hold',
            category: 'appearance',
            spec: { type: 'changeOpacity', opacity: clamped, transition: { kind: 'fade' } },
          },
        },
        'Auto-key opacity'
      );
      return;
    }

    const merged = [...(ctx.channel?.keyframes ?? []), ...keys].sort((a, b) => a.timeMs - b.timeMs);
    const nextChannel: AnimationChannel = {
      id: ctx.channel?.id ?? createId('channel'),
      property: 'opacity',
      keyframes: merged,
    };
    const others = ctx.action.channelTracks.filter((c) => c !== ctx.channel);
    dispatch(
      {
        type: 'replaceAction',
        actionId: ctx.action.id,
        next: { ...ctx.action, channelTracks: [...others, nextChannel] },
      },
      'Auto-key opacity'
    );
    return;
  }

  dispatch(
    { type: 'updateSceneObject', objectId: obj.id, patch: { opacity: clamped } },
    'Change opacity'
  );
}

export interface PoseKeyframeContext {
  state: KeyframeState;
  tooltip: string;
  evaluatedPoseId?: PoseId;
  action?: Action;
  channel?: AnimationChannel;
  localTimeMs: Ms;
  inClipBounds: boolean;
}

function findPoseAction(
  doc: ProjectDocument,
  sceneId: SceneId,
  objectId: SceneObject['id']
): Action | undefined {
  const localActions = getObjectLocalActions(doc, sceneId, objectId);
  return localActions.find(
    (a) =>
      a.category === 'appearance' &&
      a.spec.type === 'changePose' &&
      a.schedule.kind !== 'event' &&
      a.schedule.timing.kind === 'range'
  );
}

function resolveSafePoseId(
  doc: ProjectDocument,
  obj: SceneObject,
  candidate?: PoseId
): PoseId | undefined {
  if (obj.kind === 'button') {
    const candidateStr = candidate as string | undefined;
    if (isButtonStyleId(candidateStr)) return candidateStr as unknown as PoseId;
    return obj.button.styleId as unknown as PoseId;
  }
  if (obj.kind !== 'character' && obj.kind !== 'artwork' && obj.kind !== 'image') return undefined;
  const ownerAsset = doc.assets[obj.assetId];
  const defaultPoseId =
    ownerAsset && (ownerAsset.kind === 'character' || ownerAsset.kind === 'artwork' || ownerAsset.kind === 'image')
      ? ownerAsset.defaultPoseId
      : undefined;
  const fallback =
    obj.poseOverrideId && doc.poses[obj.poseOverrideId]
      ? obj.poseOverrideId
      : defaultPoseId;
  if (candidate && doc.poses[candidate]) return candidate;
  return fallback;
}

/**
 * Resolves the inline keyframe diamond state and evaluated pose for a character object.
 */
export function getPoseKeyframeContext(
  doc: ProjectDocument,
  sceneId: SceneId,
  obj: SceneObject,
  playheadMs: Ms
): PoseKeyframeContext {
  if (obj.kind !== 'character' && obj.kind !== 'artwork' && obj.kind !== 'image' && obj.kind !== 'button') {
    return {
      state: 'unavailable',
      tooltip: 'Pose keyframes are only supported on pose-capable objects',
      localTimeMs: 0,
      inClipBounds: false,
    };
  }

  const clip = getObjectClip(doc, obj.id);
  const clipStart = clip?.range.startMs ?? 0;
  const clipEnd = clip?.kind === 'visual' && clip.indefinite ? Number.POSITIVE_INFINITY : (clip?.range.endMs ?? Number.POSITIVE_INFINITY);
  const inClipBounds = playheadMs >= clipStart && playheadMs <= clipEnd;

  const evaluated = evaluateSceneVisualState(doc, sceneId, playheadMs)[obj.id];
  const evaluatedPoseId =
    obj.kind === 'button'
      ? ((evaluated?.overrideButtonStyleId ?? obj.button.styleId) as unknown as PoseId)
      : resolveSafePoseId(doc, obj, evaluated?.poseId);

  const action = findPoseAction(doc, sceneId, obj.id);
  const origin =
    action?.schedule.kind === 'objectTime'
      ? (getObjectClip(doc, action.schedule.ownerObjectId)?.range.startMs ?? 0)
      : 0;
  const localTimeMs = Math.max(0, Math.round(playheadMs - origin));

  if (!inClipBounds) {
    return {
      state: 'unavailable',
      tooltip: 'Move playhead inside character clip range to keyframe pose',
      evaluatedPoseId,
      action,
      localTimeMs,
      inClipBounds,
    };
  }

  const channel = action?.channelTracks.find((c) => c.property === 'pose');
  const keys = channel?.keyframes ?? [];
  const hasKeyAtPlayhead = keys.some(
    (k) => Math.abs(k.timeMs - localTimeMs) <= TIME_MATCH_TOLERANCE_MS
  );

  const state: KeyframeState = hasKeyAtPlayhead
    ? 'active'
    : keys.length > 0
      ? 'track'
      : 'hollow';

  const tooltip =
    state === 'active'
      ? 'Remove pose keyframe at playhead'
      : state === 'track'
        ? 'Add pose keyframe at playhead'
        : 'Animate pose at playhead';

  return {
    state,
    tooltip,
    evaluatedPoseId,
    action,
    channel,
    localTimeMs,
    inClipBounds,
  };
}

/**
 * Toggles a discrete Hold/Step pose keyframe at the current playhead.
 */
export function togglePoseKeyframe(
  doc: ProjectDocument,
  sceneId: SceneId,
  obj: SceneObject,
  playheadMs: Ms,
  dispatch: (cmd: EditorCommand, label?: string) => void
): void {
  if (obj.kind !== 'character' && obj.kind !== 'artwork' && obj.kind !== 'image' && obj.kind !== 'button') return;
  const ctx = getPoseKeyframeContext(doc, sceneId, obj, playheadMs);
  if (!ctx.inClipBounds || !ctx.evaluatedPoseId) return;

  const clip = getObjectClip(doc, obj.id);
  const clipStart = clip?.range.startMs ?? 0;
  const clipDuration = clip ? Math.max(200, clip.range.endMs - clip.range.startMs) : 5000;
  const localAt = Math.max(0, Math.round(playheadMs - clipStart));

  if (!ctx.action) {
    const actionId = createId<'action'>('actn');
    const channelId = createId('channel');
    const keyId = createId<'keyframe'>('key');
    const newAction: Action = {
      id: actionId,
      sceneId,
      name: 'Pose',
      enabled: true,
      target: { kind: 'object', objectId: obj.id },
      schedule: {
        kind: 'objectTime',
        ownerObjectId: obj.id,
        timing: {
          kind: 'range',
          range: { startMs: 0, endMs: Math.max(clipDuration, localAt + 100) },
          easing: 'hold',
        },
      },
      channelTracks: [
        {
          id: channelId,
          property: 'pose',
          keyframes: [
            {
              id: keyId,
              timeMs: localAt,
              value: ctx.evaluatedPoseId,
              easingToNext: 'hold',
            },
          ],
        },
      ],
      endBehavior: 'hold',
      category: 'appearance',
      spec: {
        type: 'changePose',
        poseId: ctx.evaluatedPoseId,
        transition: { kind: 'instant' },
      },
    };
    dispatch({ type: 'addAction', action: newAction }, 'Add pose keyframe');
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
    nextKeys = [
      ...existingKeys,
      {
        id: createId<'keyframe'>('key'),
        timeMs: ctx.localTimeMs,
        value: ctx.evaluatedPoseId,
        easingToNext: 'hold' as const,
      },
    ].sort((a, b) => a.timeMs - b.timeMs);
  }

  const nextChannel: AnimationChannel = {
    id: ctx.channel?.id ?? createId('channel'),
    property: 'pose',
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
    matchIdx >= 0 ? 'Remove pose keyframe' : 'Add pose keyframe'
  );
}

/**
 * Updates the pose keyframe at the current playhead if one exists;
 * otherwise updates the character's authored base pose (`poseOverrideId`).
 */
export function commitPoseSelection(
  doc: ProjectDocument,
  sceneId: SceneId,
  obj: SceneObject,
  playheadMs: Ms,
  poseId: PoseId,
  dispatch: (cmd: EditorCommand, label?: string) => void,
  autoKeyframe = false
): void {
  if (obj.kind !== 'character' && obj.kind !== 'artwork' && obj.kind !== 'image' && obj.kind !== 'button') return;
  const ctx = getPoseKeyframeContext(doc, sceneId, obj, playheadMs);

  if (ctx.state === 'active' && ctx.action && ctx.channel) {
    const nextKeys = ctx.channel.keyframes.map((k) =>
      Math.abs(k.timeMs - ctx.localTimeMs) <= TIME_MATCH_TOLERANCE_MS
        ? { ...k, value: poseId }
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
      'Update pose keyframe'
    );
    return;
  }

  if (autoKeyframe && ctx.inClipBounds && !obj.editorLocked && ctx.evaluatedPoseId) {
    const clip = getObjectClip(doc, obj.id);
    const clipDuration = clip ? Math.max(200, clip.range.endMs - clip.range.startMs) : 5000;
    const keys: Keyframe<number | string>[] = [];
    if ((!ctx.channel || ctx.channel.keyframes.length === 0) && ctx.localTimeMs > 0) {
      keys.push({
        id: createId<'keyframe'>('key'),
        timeMs: 0,
        value: ctx.evaluatedPoseId,
        easingToNext: 'hold',
      });
    }
    keys.push({
      id: createId<'keyframe'>('key'),
      timeMs: ctx.localTimeMs,
      value: poseId,
      easingToNext: 'hold',
    });

    if (!ctx.action) {
      dispatch(
        {
          type: 'addAction',
          action: {
            id: createId<'action'>('actn'),
            sceneId,
            name: 'Pose',
            enabled: true,
            target: { kind: 'object', objectId: obj.id },
            schedule: {
              kind: 'objectTime',
              ownerObjectId: obj.id,
              timing: {
                kind: 'range',
                range: { startMs: 0, endMs: Math.max(clipDuration, ctx.localTimeMs + 100) },
                easing: 'hold',
              },
            },
            channelTracks: [{ id: createId('channel'), property: 'pose', keyframes: keys }],
            endBehavior: 'hold',
            category: 'appearance',
            spec: { type: 'changePose', poseId, transition: { kind: 'instant' } },
          },
        },
        'Auto-key pose'
      );
      return;
    }

    const merged = [...(ctx.channel?.keyframes ?? []), ...keys].sort((a, b) => a.timeMs - b.timeMs);
    const nextChannel: AnimationChannel = {
      id: ctx.channel?.id ?? createId('channel'),
      property: 'pose',
      keyframes: merged,
    };
    const others = ctx.action.channelTracks.filter((c) => c !== ctx.channel);
    dispatch(
      {
        type: 'replaceAction',
        actionId: ctx.action.id,
        next: { ...ctx.action, channelTracks: [...others, nextChannel] },
      },
      'Auto-key pose'
    );
    return;
  }

  dispatch(
    {
      type: 'updateSceneObject',
      objectId: obj.id,
      patch:
        obj.kind === 'button'
          ? ({ button: { ...obj.button, styleId: poseId as unknown as ButtonStyleId } } as Partial<SceneObject>)
          : ({ poseOverrideId: poseId } as Partial<SceneObject>),
    },
    'Change pose'
  );
}
