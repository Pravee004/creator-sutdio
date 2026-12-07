// @vitest-environment jsdom
import React from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { createBlankProject } from '../../../domain/fixtures';
import { asId, createId } from '../../../domain/ids';
import { BUTTON_STYLE_PRESETS, resetButtonStyleConfig } from '../../../domain/buttonStyles';
import type { Activity, ObjectId, PoseId, SceneId, SceneObject } from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { studioClipboard, pasteClipboardToScene } from '../../../application/clipboardService';
import { evaluateSceneVisualState } from '../../../engines/actions';
import { AssetsPanel } from '../panels/AssetsPanel';
import { ObjectInspector } from '../panels/ObjectInspector';
import { LayersPanel } from '../panels/LayersPanel';
import { TapClickInspector } from '../panels/TapClickInspector';
import { SceneCanvas } from '../SceneCanvas';
import { LessonPlayer } from '../../player/LessonPlayer';
import { togglePoseKeyframe, commitPoseSelection } from '../panels/keyframeAdapter';
import { MemoryBlobRepository } from '../../../adapters/storage/memoryRepo';
import { exportCanopyProjectArchive, importCanopyProjectArchive } from '../../../adapters/export/exportEngine';

if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

function addButtonObject(sceneId: SceneId, label = 'Play', x = 400, y = 300): ObjectId {
  const id = asId<'object'>(createId('obj'));
  useProjectStore.getState().dispatch({
    type: 'addSceneObject',
    sceneId,
    object: {
      id,
      sceneId,
      kind: 'button',
      name: 'Button',
      button: resetButtonStyleConfig({ label, styleId: 'kids-rounded' }),
      appearance: { fills: [], strokes: [], effects: [] },
      transform: {
        position: { x, y },
        size: { width: 320, height: 96 },
        scale: { x: 1, y: 1 },
        rotationDeg: 0,
        flipX: false,
        flipY: false,
        anchor: { x: 0.5, y: 0.5 },
      },
      opacity: 1,
      editorLocked: false,
      editorHidden: false,
      initiallyVisible: true,
    },
  });
  return id;
}

describe('Dynamic Button Asset & Tap/Click Picker/Preview Fixes (B01-B12, T01-T04)', () => {
  let sceneId: SceneId;

  beforeEach(() => {
    studioClipboard.clear();
    const doc = createBlankProject('Button & TapClick Test');
    sceneId = doc.sceneOrder[0]!;
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(sceneId);
    useEditorStore.getState().setMode('scene');
    useEditorStore.getState().setPlayheadMs(0);
    useEditorStore.getState().cancelCanvasPick();
    useEditorStore.getState().selectObjects([]);
    useEditorStore.getState().setEditingGroupId(null);
  });

  it('B01: AssetsPanel shows Button card under All & Object and inserts a single dynamic button object (320x96, Play)', () => {
    render(<AssetsPanel blobRepo={new MemoryBlobRepository()} />);
    const btnCard = screen.getByRole('button', { name: /Button/i });
    expect(btnCard).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'Object' }));
    expect(screen.getByRole('button', { name: /Button/i })).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: /Button/i }));
    const doc = useProjectStore.getState().document!;
    const selected = useEditorStore.getState().selectedObjectIds;
    expect(selected).toHaveLength(1);
    const created = doc.objects[selected[0]!]!;
    expect(created.kind).toBe('button');
    if (created.kind === 'button') {
      expect(created.button.label).toBe('Play');
      expect(created.button.styleId).toBe('kids-rounded');
      expect(created.transform.size).toEqual({ width: 320, height: 96 });
    }
  });

  it('B02-B04: ObjectInspector renders all 8 Button Style Poses, Reset Style, and live Button properties', () => {
    expect(BUTTON_STYLE_PRESETS).toHaveLength(8);
    const btnId = addButtonObject(sceneId, 'Start');
    useEditorStore.getState().selectObjects([btnId]);

    const InspectorHarness: React.FC = () => {
      const d = useProjectStore((s) => s.document!);
      const o = d.objects[btnId]!;
      return <ObjectInspector doc={d} sceneId={sceneId} objects={[o]} />;
    };
    render(<InspectorHarness />);
    for (const preset of BUTTON_STYLE_PRESETS) {
      expect(screen.getByRole('button', { name: new RegExp(preset.name, 'i') })).toBeDefined();
    }

    // Switch style to Gradient
    fireEvent.click(screen.getByRole('button', { name: /Gradient/i }));
    let btnObj = useProjectStore.getState().document!.objects[btnId]!;
    expect(btnObj.kind === 'button' && btnObj.button.styleId).toBe('gradient');

    // Edit Label to Tamil Unicode
    const labelInput = screen.getByLabelText('Label') as HTMLInputElement;
    fireEvent.change(labelInput, { target: { value: 'தொடங்கு' } });
    btnObj = useProjectStore.getState().document!.objects[btnId]!;
    expect(btnObj.kind === 'button' && btnObj.button.label).toBe('தொடங்கு');

    // Reset Style restores preset defaults while preserving custom label
    fireEvent.click(screen.getByRole('button', { name: 'Reset Style' }));
    btnObj = useProjectStore.getState().document!.objects[btnId]!;
    expect(btnObj.kind === 'button' && btnObj.button.label).toBe('தொடங்கு');
    expect(btnObj.kind === 'button' && btnObj.button.styleId).toBe('gradient');
  });

  it('B06: Double-clicking Button on SceneCanvas opens transparent inline text editor and commits Unicode/multiline text', () => {
    const btnId = addButtonObject(sceneId, 'Play', 400, 300);
    const { container } = render(<SceneCanvas />);

    const objGroup = container.querySelector(`[data-object-id="${btnId}"]`)!;
    expect(objGroup).toBeTruthy();

    act(() => {
      fireEvent.doubleClick(objGroup);
    });

    const editor = container.querySelector('textarea') as HTMLTextAreaElement;
    expect(editor).toBeTruthy();
    expect(editor.value).toBe('Play');

    act(() => {
      fireEvent.change(editor, { target: { value: 'Play\nதொடங்கு' } });
      fireEvent.keyDown(editor, { key: 'Enter' });
    });

    const updated = useProjectStore.getState().document!.objects[btnId]!;
    expect(updated.kind === 'button' && updated.button.label).toBe('Play\nதொடங்கு');
  });

  it('B07: Pose keyframes on Button switch overrideButtonStyleId with Hold interpolation across playhead', () => {
    const btnId = addButtonObject(sceneId, 'Go');
    const dispatch = useProjectStore.getState().dispatch;
    let doc = useProjectStore.getState().document!;

    togglePoseKeyframe(doc, sceneId, doc.objects[btnId]!, 0, dispatch);
    doc = useProjectStore.getState().document!;
    commitPoseSelection(doc, sceneId, doc.objects[btnId]!, 1000, 'pill' as unknown as PoseId, dispatch, true);

    doc = useProjectStore.getState().document!;
    expect(evaluateSceneVisualState(doc, sceneId, 500)[btnId]?.overrideButtonStyleId).toBe('kids-rounded');
    expect(evaluateSceneVisualState(doc, sceneId, 1200)[btnId]?.overrideButtonStyleId).toBe('pill');
  });

  it('B08: Button survives clipboard copy/delete/paste and export/import round-trip', async () => {
    const btnId = addButtonObject(sceneId, 'Next Step');
    const doc = useProjectStore.getState().document!;
    expect(studioClipboard.copyObjects(doc, sceneId, [btnId])).toBe(true);
    useProjectStore.getState().dispatch({ type: 'deleteObjects', objectIds: [btnId] });
    const pasteRes = pasteClipboardToScene(
      useProjectStore.getState().document!,
      sceneId,
      useProjectStore.getState().dispatch
    );
    expect(pasteRes.ok).toBe(true);
    const pastedId = pasteRes.pastedRootIds[0]!;
    const pasted = useProjectStore.getState().document!.objects[pastedId]!;
    expect(pasted.kind === 'button' && pasted.button.label).toBe('Next Step');

    const repo = new MemoryBlobRepository();
    const zip = await exportCanopyProjectArchive(useProjectStore.getState().document!, repo);
    const reimported = await importCanopyProjectArchive(zip, repo);
    if (!reimported.ok) throw new Error(reimported.error);
    const importedBtn = Object.values(reimported.document.objects).find((o) => o?.kind === 'button');
    expect(importedBtn && importedBtn.kind === 'button' && importedBtn.button.label).toBe('Next Step');
  });

  it('T01-T02: Pick Object mode prevents double-click inline editing, highlights stage, and allows picking hidden layer from LayersPanel', () => {
    const visibleBtnId = addButtonObject(sceneId, 'VisibleBtn', 400, 300);
    const hiddenBtnId = addButtonObject(sceneId, 'HiddenBtn', 200, 200);
    useProjectStore.getState().dispatch({
      type: 'updateSceneObject',
      objectId: hiddenBtnId,
      patch: { name: 'HiddenLayer', initiallyVisible: false } as Partial<SceneObject>,
    });

    const picked: ObjectId[] = [];
    useEditorStore.getState().startCanvasPick({
      label: 'Pick target',
      onPickObject: (oid) => picked.push(oid),
    });

    const { container } = render(
      <>
        <SceneCanvas />
        <LayersPanel />
      </>
    );

    expect(container.querySelector('.cs-canvas-stage--picking')).toBeTruthy();
    const objGroup = container.querySelector(`[data-object-id="${visibleBtnId}"]`)!;
    expect(objGroup).toBeTruthy();
    act(() => {
      fireEvent.doubleClick(objGroup);
    });
    // Must NOT open inline text editor while picking
    expect(container.querySelector('textarea')).toBeNull();

    // Pick hidden layer from LayersPanel even though initiallyVisible is false
    const layerRow = screen.getAllByRole('button', { name: /HiddenLayer/i })[0]!;
    act(() => {
      fireEvent.click(layerRow);
    });
    expect(picked).toEqual([hiddenBtnId]);
    expect(useEditorStore.getState().canvasPickRequest).toBeNull();
  });

  it('T03: TapClickInspector shows Hidden · Show warning for hidden participant and fixes initiallyVisible on click', () => {
    const btnId = addButtonObject(sceneId, 'HiddenBtn');
    useProjectStore.getState().dispatch({
      type: 'updateSceneObject',
      objectId: btnId,
      patch: { initiallyVisible: false } as Partial<SceneObject>,
    });

    const actId = asId<'activity'>(createId('act'));
    useProjectStore.getState().dispatch({
      type: 'addActivity',
      sceneId,
      activity: {
        id: actId,
        sceneId,
        kind: 'tapClick',
        name: 'Tap Hidden',
        enabled: true,
        questionObjectIds: [],
        activation: 'blocking',
        submission: { mode: 'instant' },
        retries: { allowed: true, maximumAttempts: 3, resetSelection: true },
        completion: { kind: 'correct' },
        feedbackBarrier: 'afterBlockingActions',
        config: {
          purpose: 'trigger',
          objectIds: [btnId],
          selection: { mode: 'single', allowDeselect: false, highlight: { enabled: true, color: '#8B7CF6', style: 'outline' } },
          validation: { kind: 'correctObjects', correctObjectIds: [btnId], match: 'any' },
        },
      },
      range: { startMs: 0, endMs: 5000 },
    });

    const doc = useProjectStore.getState().document!;
    render(<TapClickInspector doc={doc} activity={doc.activities[actId] as Extract<Activity, { kind: 'tapClick' }>} />);
    const fixBtn = screen.getByRole('button', { name: 'Hidden · Show' });
    fireEvent.click(fixBtn);
    expect(useProjectStore.getState().document!.objects[btnId]!.initiallyVisible).toBe(true);
  });

  it('T04: LessonPlayer renders Button target visible & interactive for Tap/Click Trigger activity', () => {
    const btnId = addButtonObject(sceneId, 'Play Now');
    const actId = asId<'activity'>(createId('act'));
    useProjectStore.getState().dispatch({
      type: 'addActivity',
      sceneId,
      activity: {
        id: actId,
        sceneId,
        kind: 'tapClick',
        name: 'Play Trigger',
        enabled: true,
        questionObjectIds: [],
        activation: 'blocking',
        submission: { mode: 'instant' },
        retries: { allowed: false, resetSelection: false },
        completion: { kind: 'correct' },
        feedbackBarrier: 'afterBlockingActions',
        config: {
          purpose: 'trigger',
          objectIds: [btnId],
          selection: { mode: 'single', allowDeselect: false, highlight: { enabled: true, color: '#8B7CF6', style: 'outline' } },
          validation: { kind: 'correctObjects', correctObjectIds: [btnId], match: 'any' },
        },
      },
      range: { startMs: 0, endMs: 5000 },
    });

    const doc = useProjectStore.getState().document!;
    render(
      <LessonPlayer project={doc} mode="test" startSceneId={sceneId} testActivityId={actId} />
    );
    const labelNode = screen.getByText('Play Now');
    expect(labelNode).toBeDefined();
    fireEvent.click(labelNode);
  });
});
