import { describe, expect, it, beforeEach } from 'vitest';
import { createNumberWorkshopProject } from '../../domain/fixtures';
import { useProjectStore } from '../../application/projectStore';
import { useEditorStore } from '../../application/editorStore';
import { evaluateSceneVisualState } from '../actions';
import {
  commitPropertyValue,
  getPropertyKeyframeContext,
  togglePropertyKeyframe,
} from '../../features/scene/panels/propertyKeyframeAdapter';
import {
  copySelectedKeyframes,
  deleteSelectedKeyframes,
  getAllObjectKeyframes,
  moveKeyframeByDelta,
  nextKeyTime,
  pasteKeyframesAtPlayhead,
  previousKeyTime,
} from '../../features/scene/timeline/keyframeCommands';
import type { SceneObject } from '../../domain/models';

describe('08 — Unified Keyframe System', () => {
  beforeEach(() => {
    const doc = createNumberWorkshopProject();
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(doc.sceneOrder[0]!);
    useEditorStore.getState().setPlayheadMs(0);
    useEditorStore.getState().setAutoKeyframe(false);
    useEditorStore.getState().setSelectedKeys([]);
    useEditorStore.getState().setCopiedKeys([]);
  });

  it('K01/K03/K04: interpolates grouped Position & unwrapped Rotation, updates in place, and reveals base on last-key removal', () => {
    const store = useProjectStore.getState();
    const doc = store.document!;
    const sceneId = doc.sceneOrder[0]!;
    const ruby = Object.values(doc.objects).find(
      (o): o is SceneObject => Boolean(o && o.sceneId === sceneId && o.kind === 'character')
    )!;
    // Remove pre-existing fixture motion actions on ruby to isolate manual keyframe interpolation
    for (const actn of Object.values(doc.actions)) {
      if (actn?.target.kind === 'object' && actn.target.objectId === ruby.id) {
        store.dispatch({ type: 'deleteAction', actionId: actn.id });
      }
    }
    const basePos = ruby.transform.position;

    // 0s: Position key at base
    togglePropertyKeyframe(doc, sceneId, ruby, 'position', JSON.stringify(basePos), 0, store.dispatch);
    // 2s: Position key at (+200, +100)
    let cur = useProjectStore.getState().document!;
    togglePropertyKeyframe(
      cur,
      sceneId,
      cur.objects[ruby.id]!,
      'position',
      JSON.stringify({ x: basePos.x + 200, y: basePos.y + 100 }),
      2000,
      store.dispatch
    );

    // Midpoint 1s
    cur = useProjectStore.getState().document!;
    const ev1s = evaluateSceneVisualState(cur, sceneId, 1000)[ruby.id]!;
    expect(ev1s.transform.position.x).toBeCloseTo(basePos.x + 100, 3);
    expect(ev1s.transform.position.y).toBeCloseTo(basePos.y + 50, 3);

    // K03: Unwrapped rotation 0 -> 360
    togglePropertyKeyframe(cur, sceneId, cur.objects[ruby.id]!, 'rotation', 0, 0, store.dispatch);
    cur = useProjectStore.getState().document!;
    togglePropertyKeyframe(cur, sceneId, cur.objects[ruby.id]!, 'rotation', 360, 2000, store.dispatch);
    cur = useProjectStore.getState().document!;
    expect(evaluateSceneVisualState(cur, sceneId, 1000)[ruby.id]!.transform.rotationDeg).toBeCloseTo(180, 3);
    expect(evaluateSceneVisualState(cur, sceneId, 2000)[ruby.id]!.transform.rotationDeg).toBeCloseTo(360, 3);

    // K04: Edit in place preserves stable key ID & removes empty track cleanly
    const keysBefore = getAllObjectKeyframes(cur, sceneId, ruby.id).filter((k) => k.property === 'rotation');
    expect(keysBefore).toHaveLength(2);
    commitPropertyValue(cur, sceneId, cur.objects[ruby.id]!, 'rotation', 180, 0, 2000, false, () => {}, store.dispatch);
    cur = useProjectStore.getState().document!;
    const keysAfter = getAllObjectKeyframes(cur, sceneId, ruby.id).filter((k) => k.property === 'rotation');
    expect(keysAfter).toHaveLength(2);
    expect(keysAfter[1]!.keyId).toBe(keysBefore[1]!.keyId);

    // Remove both rotation keys -> empty track removed, base rotation revealed
    togglePropertyKeyframe(cur, sceneId, cur.objects[ruby.id]!, 'rotation', 0, 0, store.dispatch);
    cur = useProjectStore.getState().document!;
    togglePropertyKeyframe(cur, sceneId, cur.objects[ruby.id]!, 'rotation', 180, 2000, store.dispatch);
    cur = useProjectStore.getState().document!;
    expect(getAllObjectKeyframes(cur, sceneId, ruby.id).filter((k) => k.property === 'rotation')).toHaveLength(0);
    expect(evaluateSceneVisualState(cur, sceneId, 1000)[ruby.id]!.transform.rotationDeg).toBe(ruby.transform.rotationDeg);
  });

  it('K06/K07: auto-keyframe inserts start anchor on late edit in one undo transaction and never records on scrub', () => {
    const store = useProjectStore.getState();
    const doc = store.document!;
    const sceneId = doc.sceneOrder[0]!;
    const ruby = Object.values(doc.objects).find(
      (o): o is SceneObject => Boolean(o && o.sceneId === sceneId && o.kind === 'character')
    )!;
    // Remove pre-existing fixture motion actions on ruby to isolate manual keyframe interpolation
    for (const actn of Object.values(doc.actions)) {
      if (actn?.target.kind === 'object' && actn.target.objectId === ruby.id) {
        store.dispatch({ type: 'deleteAction', actionId: actn.id });
      }
    }
    const basePos = ruby.transform.position;

    useEditorStore.getState().setAutoKeyframe(true);
    // Scrubbing must not record keys
    useEditorStore.getState().setPlayheadMs(1000);
    useEditorStore.getState().setPlayheadMs(2000);
    expect(getAllObjectKeyframes(useProjectStore.getState().document!, sceneId, ruby.id)).toHaveLength(0);

    // First auto-key edit at 2000ms -> creates anchor at 0ms + key at 2000ms in ONE undo transaction
    const nextPos = { x: basePos.x + 120, y: basePos.y + 60 };
    commitPropertyValue(
      useProjectStore.getState().document!,
      sceneId,
      ruby,
      'position',
      JSON.stringify(nextPos),
      JSON.stringify(basePos),
      2000,
      true,
      () => {},
      store.dispatch
    );

    let cur = useProjectStore.getState().document!;
    const posKeys = getAllObjectKeyframes(cur, sceneId, ruby.id).filter((k) => k.property === 'position');
    expect(posKeys).toHaveLength(2);
    expect(posKeys[0]!.timeMs).toBe(0);
    expect(posKeys[1]!.timeMs).toBe(2000);

    // Single undo removes both anchor and end key
    store.undo();
    cur = useProjectStore.getState().document!;
    expect(getAllObjectKeyframes(cur, sceneId, ruby.id).filter((k) => k.property === 'position')).toHaveLength(0);
  });

  it('K15/K16/K17: supports keyframe navigation, drag retiming, copy/paste with collision guard, delete, and locked object guard', () => {
    const store = useProjectStore.getState();
    const doc = store.document!;
    const sceneId = doc.sceneOrder[0]!;
    const objs = Object.values(doc.objects).filter((o): o is SceneObject => Boolean(o && o.sceneId === sceneId));
    const ruby = objs.find((o) => o.kind === 'character')!;
    const other = objs.find((o) => o.id !== ruby.id)!;

    // Create rotation keys at 0ms and 1000ms
    togglePropertyKeyframe(doc, sceneId, ruby, 'rotation', 15, 0, store.dispatch);
    let cur = useProjectStore.getState().document!;
    togglePropertyKeyframe(cur, sceneId, cur.objects[ruby.id]!, 'rotation', 90, 1000, store.dispatch);
    cur = useProjectStore.getState().document!;

    // Navigation
    expect(nextKeyTime(cur, sceneId, ruby.id, 0)).toBe(1000);
    expect(nextKeyTime(cur, sceneId, ruby.id, 1000)).toBeUndefined();
    expect(previousKeyTime(cur, sceneId, ruby.id, 1000)).toBe(0);
    expect(previousKeyTime(cur, sceneId, ruby.id, 0)).toBeUndefined();

    const keys = getAllObjectKeyframes(cur, sceneId, ruby.id).filter((k) => k.property === 'rotation');
    const secondRef = { actionId: keys[1]!.actionId, property: 'rotation', keyId: keys[1]!.keyId };

    // Drag retime by +500ms -> 1500ms; collision at 0ms (-1000ms) is rejected
    expect(moveKeyframeByDelta(cur, secondRef, -1000, store.dispatch)).toBe(false);
    expect(moveKeyframeByDelta(cur, secondRef, 500, store.dispatch)).toBe(true);
    cur = useProjectStore.getState().document!;
    expect(nextKeyTime(cur, sceneId, ruby.id, 0)).toBe(1500);

    // Copy & Paste onto another object at 500ms -> creates fresh IDs
    const copied = copySelectedKeyframes(cur, [secondRef]);
    expect(copied).toHaveLength(1);
    const pasteRes = pasteKeyframesAtPlayhead(cur, sceneId, other.id, 500, copied, store.dispatch);
    expect(pasteRes.ok).toBe(true);
    cur = useProjectStore.getState().document!;
    const otherKeys = getAllObjectKeyframes(cur, sceneId, other.id).filter((k) => k.property === 'rotation');
    expect(otherKeys).toHaveLength(1);
    expect(otherKeys[0]!.keyId).not.toBe(secondRef.keyId);

    // Delete selected keyframe
    deleteSelectedKeyframes(cur, [secondRef], store.dispatch);
    cur = useProjectStore.getState().document!;
    expect(getAllObjectKeyframes(cur, sceneId, ruby.id).filter((k) => k.property === 'rotation')).toHaveLength(1);

    // K17: Locked object returns unavailable state
    store.dispatch({ type: 'updateSceneObject', objectId: ruby.id, patch: { editorLocked: true } });
    cur = useProjectStore.getState().document!;
    expect(getPropertyKeyframeContext(cur, sceneId, cur.objects[ruby.id]!, 'position', 0).state).toBe('unavailable');
  });
});
