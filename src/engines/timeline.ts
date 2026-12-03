import type {
  Action,
  ActionId,
  Activity,
  ActivityId,
  Clip,
  ClipId,
  EventRule,
  Ms,
  ObjectId,
  ProjectDocument,
  SceneId,
  TimeRange,
  Track,
  TrackId,
} from '../domain/models';

export const DEFAULT_AUTO_SCENE_DURATION_MS: Ms = 5000;

export function localToSceneMs(clipRange: TimeRange, localMs: Ms): Ms {
  return clipRange.startMs + localMs;
}

export function sceneToLocalMs(clipRange: TimeRange, sceneMs: Ms): Ms {
  return sceneMs - clipRange.startMs;
}

export function isTimeInRange(timeMs: Ms, range: TimeRange): boolean {
  return timeMs >= range.startMs && timeMs < range.endMs;
}

export function getEffectiveSceneDuration(doc: ProjectDocument, sceneId: SceneId): Ms {
  const scene = doc.scenes[sceneId];
  if (!scene) return DEFAULT_AUTO_SCENE_DURATION_MS;

  let maxEnd = 0;
  let hasRelevant = false;
  const clipStartByObject = new Map<ObjectId, Ms>();

  for (const tid of scene.trackOrder) {
    const track = doc.tracks[tid];
    if (!track || !track.enabled) continue;

    for (const cid of track.clipOrder) {
      const clip = doc.clips[cid];
      if (!clip) continue;
      hasRelevant = true;
      if (clip.kind === 'visual') {
        clipStartByObject.set(clip.objectId, clip.range.startMs);
        if (clip.indefinite) {
          if (clip.range.startMs > maxEnd) maxEnd = clip.range.startMs;
          continue;
        }
      }
      if (clip.range.endMs > maxEnd) {
        maxEnd = clip.range.endMs;
      }
    }
  }

  for (const aid of scene.scheduledActionOrder) {
    const action = doc.actions[aid];
    if (!action || !action.enabled) continue;

    const isKeyframeContainer =
      action.name.startsWith('Property:') || action.name.startsWith('Effect:');

    if (action.schedule.kind === 'sceneTime') {
      hasRelevant = true;
      if (!isKeyframeContainer) {
        const end =
          action.schedule.timing.kind === 'range'
            ? action.schedule.timing.range.endMs
            : action.schedule.timing.atMs;
        if (end > maxEnd) maxEnd = end;
      }
      for (const ch of action.channelTracks) {
        for (const kf of ch.keyframes) {
          if (kf.timeMs > maxEnd) maxEnd = kf.timeMs;
        }
      }
    } else if (action.schedule.kind === 'objectTime') {
      const origin = clipStartByObject.get(action.schedule.ownerObjectId) ?? 0;
      hasRelevant = true;
      if (!isKeyframeContainer) {
        const localEnd =
          action.schedule.timing.kind === 'range'
            ? action.schedule.timing.range.endMs
            : action.schedule.timing.atMs;
        if (origin + localEnd > maxEnd) maxEnd = origin + localEnd;
      }
      for (const ch of action.channelTracks) {
        for (const kf of ch.keyframes) {
          if (origin + kf.timeMs > maxEnd) maxEnd = origin + kf.timeMs;
        }
      }
    }
  }

  if (scene.duration.mode === 'fixed') {
    return Math.max(33, Math.round(scene.duration.endMs), maxEnd);
  }

  return hasRelevant && maxEnd > 0 ? maxEnd : DEFAULT_AUTO_SCENE_DURATION_MS;
}

export interface CompiledVisualItem {
  objectId: ObjectId;
  clipId: ClipId;
  trackId: TrackId;
  range: TimeRange;
  stackIndex: number;
}

export interface CompiledAudioItem {
  clipId: ClipId;
  trackId: TrackId;
  clip: Extract<Clip, { kind: 'audio' }>;
  track: Track;
}

export interface CompiledInteractiveItem {
  clipId: ClipId;
  trackId: TrackId;
  activityId: ActivityId;
  activity: Activity;
  range: TimeRange;
  orderIndex: number;
}

export interface CompiledScene {
  id: SceneId;
  durationMs: Ms;
  visualItems: CompiledVisualItem[];
  audioItems: CompiledAudioItem[];
  interactiveItems: CompiledInteractiveItem[];
  scheduledActions: Action[];
  rules: EventRule[];
  boundaries: Ms[];
}

export interface CompiledLesson {
  projectId: ProjectDocument['id'];
  revision: number;
  sceneOrder: SceneId[];
  scenes: Partial<Record<SceneId, CompiledScene>>;
}

export function compileScene(doc: ProjectDocument, sceneId: SceneId): CompiledScene | null {
  const scene = doc.scenes[sceneId];
  if (!scene) return null;

  const durationMs = getEffectiveSceneDuration(doc, sceneId);
  const visualItems: CompiledVisualItem[] = [];
  const audioItems: CompiledAudioItem[] = [];
  const interactiveItems: CompiledInteractiveItem[] = [];
  const boundarySet = new Set<Ms>([0, durationMs]);

  // First visual track in trackOrder is highest; within track, later in clipOrder is higher
  const visualTracks = scene.trackOrder
    .map((tid) => doc.tracks[tid])
    .filter((t): t is Track => Boolean(t && t.kind === 'visual' && t.enabled));

  let stackCounter = 0;
  // Build bottom-to-top draw order: reverse trackOrder so lower tracks draw first, then clipOrder forward
  for (let i = visualTracks.length - 1; i >= 0; i--) {
    const trk = visualTracks[i]!;
    for (const cid of trk.clipOrder) {
      const clip = doc.clips[cid];
      if (!clip || clip.kind !== 'visual') continue;
      visualItems.push({
        objectId: clip.objectId,
        clipId: clip.id,
        trackId: trk.id,
        range: { ...clip.range },
        stackIndex: stackCounter++,
      });
      boundarySet.add(clip.range.startMs);
      if (!clip.indefinite) {
        boundarySet.add(clip.range.endMs);
      }
    }
  }

  let interactiveOrder = 0;
  for (const tid of scene.trackOrder) {
    const trk = doc.tracks[tid];
    if (!trk || !trk.enabled) continue;

    if (trk.kind === 'interactive') {
      for (const cid of trk.clipOrder) {
        const clip = doc.clips[cid];
        if (!clip || clip.kind !== 'interactive') continue;
        const activity = doc.activities[clip.activityId];
        if (!activity || !activity.enabled) continue;
        interactiveItems.push({
          clipId: clip.id,
          trackId: trk.id,
          activityId: activity.id,
          activity,
          range: { ...clip.range },
          orderIndex: interactiveOrder++,
        });
        boundarySet.add(clip.range.startMs);
        boundarySet.add(clip.range.endMs);
      }
    } else if (trk.kind === 'audio') {
      for (const cid of trk.clipOrder) {
        const clip = doc.clips[cid];
        if (!clip || clip.kind !== 'audio') continue;
        audioItems.push({ clipId: clip.id, trackId: trk.id, clip, track: trk });
        boundarySet.add(clip.range.startMs);
        boundarySet.add(clip.range.endMs);
      }
    }
  }

  const scheduledActions: Action[] = [];
  for (const aid of scene.scheduledActionOrder) {
    const action = doc.actions[aid];
    if (!action || !action.enabled) continue;
    scheduledActions.push(action);
  }

  const rules = Object.values(doc.rules)
    .filter((r): r is EventRule => Boolean(r && r.sceneId === sceneId && r.enabled))
    .sort((a, b) => {
      if (b.priority !== a.priority) return b.priority - a.priority;
      return a.id.localeCompare(b.id);
    });

  const boundaries = Array.from(boundarySet)
    .filter((t) => t >= 0 && t <= durationMs)
    .sort((a, b) => a - b);

  return {
    id: sceneId,
    durationMs,
    visualItems,
    audioItems,
    interactiveItems,
    scheduledActions,
    rules,
    boundaries,
  };
}

export function compileLesson(doc: ProjectDocument): CompiledLesson {
  const scenes: Partial<Record<SceneId, CompiledScene>> = {};
  for (const sceneId of doc.sceneOrder) {
    const compiled = compileScene(doc, sceneId);
    if (compiled) scenes[sceneId] = compiled;
  }
  return {
    projectId: doc.id,
    revision: doc.revision,
    sceneOrder: [...doc.sceneOrder],
    scenes,
  };
}

export function getObjectClip(doc: ProjectDocument, objectId: ObjectId): Clip | undefined {
  return Object.values(doc.clips).find((c) => c?.kind === 'visual' && c.objectId === objectId);
}

export function getObjectLocalActions(doc: ProjectDocument, sceneId: SceneId, objectId: ObjectId): Action[] {
  const scene = doc.scenes[sceneId];
  if (!scene) return [];
  return scene.scheduledActionOrder
    .map((aid: ActionId) => doc.actions[aid])
    .filter(
      (a): a is Action =>
        Boolean(a && a.schedule.kind === 'objectTime' && a.schedule.ownerObjectId === objectId)
    );
}
