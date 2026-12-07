// @vitest-environment jsdom
import React from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import { createBlankProject } from '../../domain/fixtures';
import { asId, createId } from '../../domain/ids';
import type { AssetId, KeyframeId, ObjectId, SceneId } from '../../domain/models';
import { useProjectStore } from '../projectStore';
import { useEditorStore } from '../editorStore';
import { studioClipboard, pasteClipboardToScene } from '../clipboardService';
import { useStudioShortcuts } from '../../features/studio/useStudioShortcuts';

const ShortcutHarness: React.FC = () => {
  useStudioShortcuts();
  return null;
};

function addRectObject(sceneId: SceneId, name: string, x = 200, y = 150, w = 220, h = 80): ObjectId {
  const id = asId<'object'>(createId('obj'));
  useProjectStore.getState().dispatch({
    type: 'addSceneObject',
    sceneId,
    object: {
      id,
      sceneId,
      kind: 'shape',
      name,
      geometry: { kind: 'rectangle', radius: 12 },
      appearance: {
        fills: [{ id: 'f1', paint: { kind: 'solid', color: '#6C5CE7', opacity: 1 }, enabled: true }],
        strokes: [],
        effects: [],
      },
      transform: {
        position: { x, y },
        size: { width: w, height: h },
        scale: { x: 1, y: 1 },
        rotationDeg: 0,
        flipX: false,
        flipY: false,
        anchor: { x: 0.5, y: 0.5 },
      },
      opacity: 1,
      initiallyVisible: true,
      editorLocked: false,
      editorHidden: false,
    },
    range: { startMs: 1000, endMs: 4000 },
  });
  return id;
}

describe('Studio Clipboard & Shortcuts (C01-C10)', () => {
  let sceneId: SceneId;

  beforeEach(() => {
    studioClipboard.clear();
    const doc = createBlankProject('Clipboard Test');
    sceneId = doc.sceneOrder[0]!;
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(sceneId);
    useEditorStore.getState().setMode('scene');
    useEditorStore.getState().setSelectedKeys([]);
    useEditorStore.getState().setEditingGroupId(null);
  });

  it('C01: Copy -> Delete original -> Paste restores independent object and selects it', () => {
    render(<ShortcutHarness />);
    const objId = addRectObject(sceneId, 'HeroBox', 100, 120);
    act(() => {
      useEditorStore.getState().selectObjects([objId]);
      fireEvent.keyDown(window, { key: 'c', ctrlKey: true });
    });
    expect(studioClipboard.hasContent()).toBe(true);

    // Delete original object
    act(() => {
      useProjectStore.getState().dispatch({ type: 'deleteObjects', objectIds: [objId] });
      useEditorStore.getState().selectObjects([]);
    });
    expect(useProjectStore.getState().document?.objects[objId]).toBeUndefined();

    // Paste after deletion
    act(() => {
      fireEvent.keyDown(window, { key: 'v', metaKey: true });
    });
    const doc = useProjectStore.getState().document!;
    const selected = useEditorStore.getState().selectedObjectIds;
    expect(selected).toHaveLength(1);
    const pastedId = selected[0]!;
    expect(pastedId).not.toBe(objId);
    const pasted = doc.objects[pastedId]!;
    expect(pasted).toBeDefined();
    expect(pasted.name).toBe('HeroBox');
    expect(pasted.transform.position).toEqual({ x: 100, y: 120 });

    const pastedClip = Object.values(doc.clips).find((c) => c?.kind === 'visual' && c.objectId === pastedId);
    expect(pastedClip).toBeDefined();
    expect(pastedClip!.range).toEqual({ startMs: 1000, endMs: 4000 });
  });

  it('C02: Copy -> Deselect -> Paste still works when selection is empty', () => {
    render(<ShortcutHarness />);
    const objId = addRectObject(sceneId, 'Card', 300, 200);
    act(() => {
      useEditorStore.getState().selectObjects([objId]);
      fireEvent.keyDown(window, { key: 'c', metaKey: true });
      useEditorStore.getState().selectObjects([]);
    });
    expect(useEditorStore.getState().selectedObjectIds).toHaveLength(0);

    act(() => {
      fireEvent.keyDown(window, { key: 'v', ctrlKey: true });
    });
    const selected = useEditorStore.getState().selectedObjectIds;
    expect(selected).toHaveLength(1);
    expect(selected[0]).not.toBe(objId);
  });

  it('C03: Repeated Paste produces distinct IDs and progressive +16px offsets', () => {
    render(<ShortcutHarness />);
    const objId = addRectObject(sceneId, 'Badge', 100, 100);
    act(() => {
      useEditorStore.getState().selectObjects([objId]);
      fireEvent.keyDown(window, { key: 'c', ctrlKey: true });
      fireEvent.keyDown(window, { key: 'v', ctrlKey: true });
    });
    const firstId = useEditorStore.getState().selectedObjectIds[0]!;
    act(() => {
      fireEvent.keyDown(window, { key: 'v', ctrlKey: true });
    });
    const secondId = useEditorStore.getState().selectedObjectIds[0]!;
    expect(secondId).not.toBe(firstId);
    expect(secondId).not.toBe(objId);
    const doc = useProjectStore.getState().document!;
    expect(doc.objects[firstId]!.transform.position).toEqual({ x: 116, y: 116 });
    expect(doc.objects[secondId]!.transform.position).toEqual({ x: 132, y: 132 });
  });

  it('C04: Cross-scene paste places cloned object into target scene with its own visual clip', () => {
    const objId = addRectObject(sceneId, 'CrossScene', 50, 60);
    const docBefore = useProjectStore.getState().document!;
    expect(studioClipboard.copyObjects(docBefore, sceneId, [objId])).toBe(true);

    const addSceneRes = useProjectStore.getState().dispatch({
      type: 'addScene',
      name: 'Scene 2',
    });
    if (!addSceneRes.ok) throw new Error('addScene failed');
    const scene2Id = addSceneRes.changedEntityIds[0] as SceneId;

    const res = pasteClipboardToScene(
      useProjectStore.getState().document!,
      scene2Id,
      useProjectStore.getState().dispatch
    );
    expect(res.ok).toBe(true);
    expect(res.pastedRootIds).toHaveLength(1);
    const pastedId = res.pastedRootIds[0]!;
    const docAfter = useProjectStore.getState().document!;
    expect(docAfter.objects[pastedId]!.sceneId).toBe(scene2Id);
    const clip = Object.values(docAfter.clips).find((c) => c?.kind === 'visual' && c.objectId === pastedId);
    expect(clip).toBeDefined();
    expect(docAfter.scenes[scene2Id]!.trackOrder).toContain(clip!.trackId);
  });

  it('C05: Copy Group -> Delete original -> Paste restores full subtree without orphaned child clips and undoes atomically', () => {
    render(<ShortcutHarness />);
    const r1 = addRectObject(sceneId, 'Rect1', 100, 100, 100, 60);
    const r2 = addRectObject(sceneId, 'Rect2', 120, 110, 80, 40);
    const grpRes = useProjectStore.getState().dispatch({
      type: 'groupObjects',
      sceneId,
      objectIds: [r1, r2],
      name: 'Play Group',
    });
    if (!grpRes.ok) throw new Error('groupObjects failed');
    const grpId = grpRes.changedEntityIds[0] as ObjectId;

    act(() => {
      useEditorStore.getState().selectObjects([grpId]);
      fireEvent.keyDown(window, { key: 'c', ctrlKey: true });
      useProjectStore.getState().dispatch({ type: 'deleteObjects', objectIds: [grpId] });
    });

    act(() => {
      fireEvent.keyDown(window, { key: 'v', ctrlKey: true });
    });

    const doc = useProjectStore.getState().document!;
    const pastedGroupId = useEditorStore.getState().selectedObjectIds[0]!;
    const pastedGroup = doc.objects[pastedGroupId]!;
    expect(pastedGroup.kind).toBe('group');
    if (pastedGroup.kind === 'group') {
      expect(pastedGroup.childIds).toHaveLength(2);
      for (const cid of pastedGroup.childIds) {
        expect(cid).not.toBe(r1);
        expect(cid).not.toBe(r2);
        expect(doc.objects[cid]).toBeDefined();
        const childClip = Object.values(doc.clips).find((c) => c?.kind === 'visual' && c.objectId === cid);
        expect(childClip).toBeUndefined();
      }
    }

    // Undo should remove entire pasted group + children in one step
    act(() => {
      useProjectStore.getState().undo();
    });
    const docUndone = useProjectStore.getState().document!;
    expect(docUndone.objects[pastedGroupId]).toBeUndefined();
  });

  it('C06: Copy & Paste preserves action keyframes and offsets position keyframes coherently', () => {
    const objId = addRectObject(sceneId, 'Animated', 100, 100);
    const actId = asId<'action'>(createId('act'));
    const kfId = asId<'keyframe'>(createId('kf'));
    useProjectStore.getState().dispatch({
      type: 'addAction',
      action: {
        id: actId,
        sceneId,
        category: 'appearance',
        spec: { type: 'show', transition: { kind: 'instant' } },
        name: 'Move',
        enabled: true,
        target: { kind: 'object', objectId: objId },
        schedule: { kind: 'sceneTime', timing: { kind: 'range', range: { startMs: 0, endMs: 2000 }, easing: { kind: 'linear' } } },
        endBehavior: 'hold',
        channelTracks: [
          {
            id: 'ch_pos',
            property: 'position',
            keyframes: [
              { id: kfId, timeMs: 500, value: JSON.stringify({ x: 200, y: 250 }), easingToNext: { kind: 'linear' } },
            ],
          },
        ],
      },
    });

    const doc = useProjectStore.getState().document!;
    studioClipboard.copyObjects(doc, sceneId, [objId]);
    const res = pasteClipboardToScene(doc, sceneId, useProjectStore.getState().dispatch);
    expect(res.ok).toBe(true);
    const pastedId = res.pastedRootIds[0]!;
    const docAfter = useProjectStore.getState().document!;
    const pastedAction = Object.values(docAfter.actions).find(
      (a) => a?.target.kind === 'object' && a.target.objectId === pastedId
    );
    expect(pastedAction).toBeDefined();
    expect(pastedAction!.id).not.toBe(actId);
    const kf = pastedAction!.channelTracks[0]!.keyframes[0]!;
    expect(kf.id).not.toBe(kfId);
    expect(JSON.parse(String(kf.value))).toEqual({ x: 216, y: 266 });
  });

  it('C07: Missing asset dependency prevents corrupt paste', () => {
    const objId = asId<'object'>(createId('obj'));
    const missingAssetId = asId<'asset'>('missing_asset_123');
    useProjectStore.getState().dispatch({
      type: 'addSceneObject',
      sceneId,
      object: {
        id: objId,
        sceneId,
        kind: 'image',
        name: 'BrokenImage',
        assetId: missingAssetId as AssetId,
        fit: 'fit',
        transform: {
          position: { x: 100, y: 100 },
          size: { width: 100, height: 100 },
          scale: { x: 1, y: 1 },
          rotationDeg: 0,
          flipX: false,
          flipY: false,
          anchor: { x: 0.5, y: 0.5 },
        },
        opacity: 1,
        initiallyVisible: true,
        editorLocked: false,
        editorHidden: false,
      },
    });
    const doc = useProjectStore.getState().document!;
    studioClipboard.copyObjects(doc, sceneId, [objId]);
    const res = pasteClipboardToScene(doc, sceneId, useProjectStore.getState().dispatch);
    expect(res.ok).toBe(false);
    expect(res.error).toContain('removed from the project library');
  });

  it('C08: Native text input focused does not trigger studio copy/paste', () => {
    const { container } = render(
      <>
        <ShortcutHarness />
        <input data-testid="native-input" defaultValue="hello" />
      </>
    );
    const objId = addRectObject(sceneId, 'Box');
    useEditorStore.getState().selectObjects([objId]);
    const input = container.querySelector('input')!;
    act(() => {
      input.focus();
      fireEvent.keyDown(input, { key: 'c', ctrlKey: true });
    });
    expect(studioClipboard.hasContent()).toBe(false);
  });

  it('C09: Active timeline keyframe selection prevents object copy/paste hijack', () => {
    render(<ShortcutHarness />);
    const objId = addRectObject(sceneId, 'Box');
    useEditorStore.getState().selectObjects([objId]);
    useEditorStore.getState().setSelectedKeys([
      { actionId: asId<'action'>('a1'), property: 'opacity', keyId: 'k1' as KeyframeId },
    ]);
    act(() => {
      fireEvent.keyDown(window, { key: 'c', ctrlKey: true });
    });
    expect(studioClipboard.hasContent()).toBe(false);
  });

  it('C10: Cmd/Ctrl+D duplicates without overwriting clipboard and preserves Tap/Click participant binding on original', () => {
    render(<ShortcutHarness />);
    const origId = addRectObject(sceneId, 'Orig', 100, 100);
    const otherId = addRectObject(sceneId, 'Other', 300, 100);
    const actId = asId<'activity'>(createId('activity'));
    useProjectStore.getState().dispatch({
      type: 'addActivity',
      sceneId,
      activity: {
        id: actId,
        sceneId,
        kind: 'tapClick',
        name: 'Tap',
        enabled: true,
        questionObjectIds: [],
        activation: 'blocking',
        submission: { mode: 'instant' },
        retries: { allowed: true, maximumAttempts: 3, resetSelection: true },
        completion: { kind: 'correct' },
        feedbackBarrier: 'afterBlockingActions',
        config: {
          purpose: 'trigger',
          objectIds: [origId],
          selection: { mode: 'single', allowDeselect: false, highlight: { enabled: true, color: '#8B7CF6', style: 'outline' } },
          validation: { kind: 'correctObjects', correctObjectIds: [origId], match: 'any' },
        },
      },
      range: { startMs: 0, endMs: 5000 },
    });

    act(() => {
      useEditorStore.getState().selectObjects([otherId]);
      fireEvent.keyDown(window, { key: 'c', ctrlKey: true });
      useEditorStore.getState().selectObjects([origId]);
      fireEvent.keyDown(window, { key: 'd', ctrlKey: true });
    });

    const dupId = useEditorStore.getState().selectedObjectIds[0]!;
    expect(dupId).not.toBe(origId);
    expect(dupId).not.toBe(otherId);
    const doc = useProjectStore.getState().document!;
    expect(doc.objects[dupId]!.name).toBe('Orig');
    // Tap/Click still bound to origId only
    const tapAct = doc.activities[actId]!;
    if (tapAct.kind === 'tapClick') {
      expect(tapAct.config.objectIds).toEqual([origId]);
    }
    // Clipboard still holds 'Other'
    expect(studioClipboard.getSnapshot()?.entries[otherId]?.object.name).toBe('Other');
  });
});
