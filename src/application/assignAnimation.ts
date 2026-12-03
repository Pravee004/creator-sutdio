import { createId } from '../domain/ids';
import type { CharacterAnimation, SceneObject } from '../domain/models';
import { POSE_RATE_PER_SEC } from '../engines/actions';
import { getObjectClip } from '../engines/timeline';
import { useProjectStore } from './projectStore';
import { useEditorStore } from './editorStore';

export function assignAnimation(object: SceneObject, animation: CharacterAnimation) {
  const store = useProjectStore.getState();
  if (!store.document) return;
  if (
    (object.kind !== 'character' && object.kind !== 'artwork' && object.kind !== 'image') ||
    object.assetId !== animation.characterAssetId
  ) {
    return;
  }
  const clip = getObjectClip(store.document, object.id);
  if (!clip) return;
  const playheadMs = useEditorStore.getState().playheadMs;
  const startMs = Math.max(0, Math.round(playheadMs - clip.range.startMs));
  const rate = POSE_RATE_PER_SEC[animation.speed];
  const cycleMs = Math.max(400, Math.round((animation.sequence.length * 1000) / Math.max(1, rate)));
  const maxLocalEnd = clip.kind === 'visual' && clip.indefinite
    ? startMs + Math.max(1000, cycleMs)
    : Math.max(startMs + 200, clip.range.endMs - clip.range.startMs);
  const endMs = Math.min(maxLocalEnd, startMs + Math.max(1000, cycleMs));
  const id = createId<'action'>('actn');
  const result = store.dispatch({
    type: 'addAction',
    action: {
      id,
      sceneId: object.sceneId,
      name: 'Play ' + animation.name,
      enabled: true,
      target: { kind: 'object', objectId: object.id },
      schedule: {
        kind: 'objectTime',
        ownerObjectId: object.id,
        timing: { kind: 'range', range: { startMs, endMs }, easing: 'linear' },
      },
      channelTracks: [],
      endBehavior: 'restore',
      category: 'character',
      spec: { type: 'playAnimation', animationId: animation.id },
    },
  });
  if (result.ok) {
    const editor = useEditorStore.getState();
    editor.selectAction(id);
    editor.openObjectTimeline(object.id);
  }
}
