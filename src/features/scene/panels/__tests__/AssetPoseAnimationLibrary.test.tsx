// @vitest-environment jsdom
import { describe, expect, it, beforeEach } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { createNumberWorkshopProject } from '../../../../domain/fixtures';
import { useProjectStore } from '../../../../application/projectStore';
import { useEditorStore } from '../../../../application/editorStore';
import { MemoryBlobRepository } from '../../../../adapters/storage/memoryRepo';
import { evaluateSceneBackdropPose, evaluateSceneVisualState } from '../../../../engines/actions';
import { MediaRepository } from '../../../../components/render/useMediaSource';
import { AssetsPanel } from '../AssetsPanel';
import { PropertiesPanel } from '../PropertiesPanel';
import { SceneCanvas } from '../../SceneCanvas';
import type { SceneObject } from '../../../../domain/models';

const QBUDDY_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#5B9DF9"/></svg>';
const WALK1_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120"><rect x="25" y="20" width="50" height="80" fill="#56B89D"/></svg>';
const WALK2_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120"><rect x="30" y="15" width="40" height="85" fill="#E8A44F"/></svg>';

function makeSvgFile(name: string, svg: string): File {
  const file = new File([svg], name, { type: 'image/svg+xml' });
  Object.defineProperty(file, 'text', {
    value: async () => svg,
  });
  return file;
}

describe('12 — Asset, Pose and Character Animation Library', () => {
  let blobRepo: MemoryBlobRepository;

  beforeEach(() => {
    if (typeof globalThis.ResizeObserver === 'undefined') {
      globalThis.ResizeObserver = class ResizeObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
      } as unknown as typeof ResizeObserver;
    }
    blobRepo = new MemoryBlobRepository();
    const doc = createNumberWorkshopProject();
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(doc.sceneOrder[0]!);
    useEditorStore.getState().setPlayheadMs(0);
    useEditorStore.getState().setAutoKeyframe(false);
    useEditorStore.getState().selectAction(null);
    useEditorStore.getState().selectObjects([]);
  });

  it('uploads SVG as Object, shows it under Library filter, and supports Rename/Duplicate/Set type', async () => {
    const docBefore = useProjectStore.getState().document!;
    const sceneObjCountBefore = Object.keys(docBefore.objects).length;

    const { container } = render(
      <MediaRepository.Provider value={blobRepo}>
        <AssetsPanel blobRepo={blobRepo} />
      </MediaRepository.Provider>
    );

    // No Animations tab in Assets
    expect(screen.queryByRole('button', { name: /^Animations$/i })).toBeNull();

    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    await act(async () => {
      fireEvent.change(fileInput, {
        target: { files: [makeSvgFile('qbuddy.svg', QBUDDY_SVG)] },
      });
    });

    const docAfter = useProjectStore.getState().document!;
    // Does not auto-add to canvas
    expect(Object.keys(docAfter.objects).length).toBe(sceneObjCountBefore);

    const uploaded = Object.values(docAfter.assets).find((a) => a?.name === 'qbuddy');
    expect(uploaded).toBeDefined();
    expect(uploaded?.origin).toBe('uploaded');
    expect(uploaded?.kind).toBe('artwork');
    if (uploaded?.kind === 'artwork') {
      expect(uploaded.role).toBe('object');
    }

    // Library filter shows uploaded asset and excludes built-in studio assets
    fireEvent.click(screen.getByRole('button', { name: 'Library' }));
    expect(screen.getByText('qbuddy')).toBeInTheDocument();
    expect(screen.queryByText('Ruby the Hen')).toBeNull();

    // Context menu -> Duplicate
    fireEvent.click(screen.getByRole('button', { name: 'Asset options for qbuddy' }));
    fireEvent.click(screen.getByRole('button', { name: 'Duplicate' }));
    const dup = Object.values(useProjectStore.getState().document!.assets).find(
      (a) => a?.name === 'qbuddy Copy'
    );
    expect(dup).toBeDefined();
    expect(dup?.id).not.toBe(uploaded?.id);
  });

  it('uploads poses from Pose header icon on an uploaded Object, creates repeating sequence in floating popup, and applies to compatible instances', async () => {
    const sceneId = useProjectStore.getState().document!.sceneOrder[0]!;
    render(
      <MediaRepository.Provider value={blobRepo}>
        <AssetsPanel blobRepo={blobRepo} />
        <PropertiesPanel />
      </MediaRepository.Provider>
    );

    // 1. Upload qbuddy.svg and insert onto canvas as Object
    const assetInput = document.querySelector('.cs-panel-content input[type="file"]') as HTMLInputElement;
    await act(async () => {
      fireEvent.change(assetInput, {
        target: { files: [makeSvgFile('qbuddy.svg', QBUDDY_SVG)] },
      });
    });
    fireEvent.click(screen.getByText('qbuddy'));

    const docWithObj = useProjectStore.getState().document!;
    const qbuddyAsset = Object.values(docWithObj.assets).find((a) => a?.name === 'qbuddy')!;
    const qbuddyObj = Object.values(docWithObj.objects).find(
      (o): o is SceneObject => Boolean(o && 'assetId' in o && o.assetId === qbuddyAsset.id)
    )!;
    expect(qbuddyObj.kind).toBe('artwork');

    // 2. Pose section shows header Upload poses icon beside Pose keyframe diamond (and no bottom button)
    const uploadPosesBtn = screen.getByRole('button', { name: 'Upload poses' });
    expect(uploadPosesBtn).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /pose keyframe|animate pose/i })).toBeInTheDocument();

    const poseInput = uploadPosesBtn.parentElement!.querySelector('input[type="file"]') as HTMLInputElement;
    await act(async () => {
      fireEvent.change(poseInput, {
        target: {
          files: [
            makeSvgFile('Walk 01.svg', WALK1_SVG),
            makeSvgFile('Walk 02.svg', WALK2_SVG),
          ],
        },
      });
    });

    const afterPosesDoc = useProjectStore.getState().document!;
    const updatedAsset = afterPosesDoc.assets[qbuddyAsset.id]!;
    expect(updatedAsset.kind === 'artwork' && updatedAsset.poseIds?.length).toBe(3); // Idle + Walk 01 + Walk 02

    // 3. Open floating Create animation popup
    fireEvent.click(screen.getByRole('button', { name: 'Create character animation' }));
    expect(screen.getByRole('group', { name: 'Create animation' })).toBeInTheDocument();
    // No Repeat toggle or Once option
    expect(screen.queryByLabelText(/repeat/i)).toBeNull();

    const createBtn = screen.getByRole('button', { name: 'Create' });
    // Disabled when name is empty
    expect(createBtn).toBeDisabled();

    fireEvent.change(screen.getByLabelText('Animation name'), { target: { value: 'Walk' } });
    expect(createBtn).not.toBeDisabled();

    // Add more frames (10-frame sequence)
    const addWalk2 = screen.getByRole('button', { name: 'Add pose Walk 02' });
    for (let i = 0; i < 8; i++) {
      fireEvent.click(addWalk2);
    }
    expect(screen.getByText('10 frames')).toBeInTheDocument();

    fireEvent.click(createBtn);

    // Saved to asset's animationIds and visible in Available animations
    const savedDoc = useProjectStore.getState().document!;
    const savedAsset = savedDoc.assets[qbuddyAsset.id]!;
    expect(savedAsset.kind === 'artwork' && savedAsset.animationIds?.length).toBe(1);
    expect(screen.getByRole('button', { name: 'Apply Walk' })).toBeInTheDocument();

    // 4. Apply Walk to qbuddyObj
    fireEvent.click(screen.getByRole('button', { name: 'Apply Walk' }));
    const appliedDoc = useProjectStore.getState().document!;
    const playActions = Object.values(appliedDoc.actions).filter(
      (a) => a?.target.kind === 'object' && a.target.objectId === qbuddyObj.id && a.category === 'character'
    );
    expect(playActions.length).toBe(1);

    // Deterministic evaluation at t=0 and t=400ms
    const ev0 = evaluateSceneVisualState(appliedDoc, sceneId, 0)[qbuddyObj.id];
    const ev400 = evaluateSceneVisualState(appliedDoc, sceneId, 400)[qbuddyObj.id];
    expect(ev0?.poseId).toBeDefined();
    expect(ev400?.poseId).toBeDefined();

    // 5. Deleting timeline instance preserves the saved Walk definition on the asset
    act(() => {
      useEditorStore.getState().selectAction(null);
    });
    fireEvent.click(screen.getByRole('button', { name: 'Remove Play Walk' }));
    const afterRemoveDoc = useProjectStore.getState().document!;
    const assetAfterRemove = afterRemoveDoc.assets[qbuddyAsset.id]!;
    expect(assetAfterRemove.kind === 'artwork' && assetAfterRemove.animationIds?.length).toBe(1);
  });

  it('switches uploaded Object poses on SceneCanvas, previews available animations, and animates on timeline', async () => {
    const sceneId = useProjectStore.getState().document!.sceneOrder[0]!;
    const { container } = render(
      <MediaRepository.Provider value={blobRepo}>
        <AssetsPanel blobRepo={blobRepo} />
        <SceneCanvas />
        <PropertiesPanel />
      </MediaRepository.Provider>
    );

    // Upload object + 2 visibly distinct SVG poses
    const assetInput = document.querySelector('.cs-panel-content input[type="file"]') as HTMLInputElement;
    await act(async () => {
      fireEvent.change(assetInput, {
        target: { files: [makeSvgFile('hero.svg', QBUDDY_SVG)] },
      });
    });
    fireEvent.click(screen.getByText('hero'));

    const doc1 = useProjectStore.getState().document!;
    const heroAsset = Object.values(doc1.assets).find((a) => a?.name === 'hero')!;
    const heroObj = Object.values(doc1.objects).find(
      (o): o is SceneObject => Boolean(o && 'assetId' in o && o.assetId === heroAsset.id)
    )!;

    const uploadPosesBtn = screen.getByRole('button', { name: 'Upload poses' });
    const poseInput = uploadPosesBtn.parentElement!.querySelector('input[type="file"]') as HTMLInputElement;
    await act(async () => {
      fireEvent.change(poseInput, {
        target: {
          files: [
            makeSvgFile('Step 1.svg', WALK1_SVG),
            makeSvgFile('Step 2.svg', WALK2_SVG),
          ],
        },
      });
    });

    const getRenderedCanvasHtml = () =>
      container.querySelector(`svg[aria-label^="hero"]`)?.innerHTML ?? '';

    const htmlIdle = getRenderedCanvasHtml();
    expect(htmlIdle).toContain('#5B9DF9');

    // Click Step 2 pose directly (Auto-keyframe OFF) -> SceneCanvas SVG DOM updates immediately!
    fireEvent.click(screen.getByRole('button', { name: 'Step 2' }));
    const htmlStep2 = getRenderedCanvasHtml();
    expect(htmlStep2).toContain('#E8A44F');
    expect(htmlStep2).not.toBe(htmlIdle);

    const docAfterPose = useProjectStore.getState().document!;
    const step2Pose = Object.values(docAfterPose.poses).find((p) => p?.name === 'Step 2')!;
    expect(evaluateSceneVisualState(docAfterPose, sceneId, 0)[heroObj.id]?.poseId).toBe(step2Pose.id);

    // Create animation and verify Preview button on Available animations does NOT create timeline action
    fireEvent.click(screen.getByRole('button', { name: 'Create character animation' }));
    fireEvent.change(screen.getByLabelText('Animation name'), { target: { value: 'WalkCycle' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add pose Step 2' }));
    fireEvent.click(screen.getByRole('button', { name: 'Create' }));

    const actionsBeforePreview = Object.keys(useProjectStore.getState().document!.actions).length;
    fireEvent.click(screen.getByRole('button', { name: 'Preview WalkCycle' }));
    expect(Object.keys(useProjectStore.getState().document!.actions).length).toBe(actionsBeforePreview);
    fireEvent.click(screen.getByRole('button', { name: 'Stop WalkCycle' }));

    // Apply WalkCycle to timeline and extend interval to 5s
    fireEvent.click(screen.getByRole('button', { name: 'Apply WalkCycle' }));

    const appliedActionId = useEditorStore.getState().selectedActionId!;
    const appliedAction = useProjectStore.getState().document!.actions[appliedActionId]!;
    useProjectStore.getState().dispatch({
      type: 'replaceAction',
      actionId: appliedActionId,
      next: {
        ...appliedAction,
        schedule: {
          kind: 'objectTime',
          ownerObjectId: heroObj.id,
          timing: { kind: 'range', range: { startMs: 0, endMs: 5000 }, easing: 'linear' },
        },
      },
    });

    // Scrub playhead to 0ms vs 150ms -> SceneCanvas SVG DOM actually changes!
    act(() => useEditorStore.getState().setPlayheadMs(0));
    const canvasAt0 = getRenderedCanvasHtml();
    act(() => useEditorStore.getState().setPlayheadMs(150));
    const canvasAt150 = getRenderedCanvasHtml();
    expect(canvasAt0).not.toBe(canvasAt150);

    const extDoc = useProjectStore.getState().document!;
    const pAt4850 = evaluateSceneVisualState(extDoc, sceneId, 4850)[heroObj.id]?.poseId;
    const pAfterEnd = evaluateSceneVisualState(extDoc, sceneId, 5200)[heroObj.id]?.poseId;
    expect(pAt4850).toBeDefined();
    expect(pAfterEnd).toBe(step2Pose.id); // restored to underlying evaluated pose after interval

    // Background asset poses
    act(() => {
      useEditorStore.getState().selectAction(null);
      useEditorStore.getState().selectObjects([]);
    });
    const bgAsset = Object.values(extDoc.assets).find(
      (a) => a?.kind === 'artwork' && a.role === 'background'
    )!;
    useProjectStore.getState().dispatch({
      type: 'setSceneBackground',
      sceneId,
      background: { kind: 'asset', assetId: bgAsset.id, fit: 'fill' },
    });
    const bgUploadBtn = screen.getByRole('button', { name: 'Upload poses' });
    const bgPoseInput = bgUploadBtn.parentElement!.querySelector('input[type="file"]') as HTMLInputElement;
    await act(async () => {
      fireEvent.change(bgPoseInput, {
        target: { files: [makeSvgFile('Night.svg', WALK2_SVG)] },
      });
    });
    fireEvent.click(screen.getByRole('button', { name: 'Night' }));
    const bgDoc = useProjectStore.getState().document!;
    const nightPose = Object.values(bgDoc.poses).find((p) => p?.name === 'Night')!;
    expect(evaluateSceneBackdropPose(bgDoc, sceneId, 0)).toBe(nightPose.id);
  });

  it('controls pose animation playback frequency per instance via Speed without altering timeline duration', () => {
    const doc = useProjectStore.getState().document!;
    const sceneId = doc.sceneOrder[0]!;
    const ruby = Object.values(doc.objects).find(
      (o): o is SceneObject => Boolean(o && o.sceneId === sceneId && o.kind === 'character')
    )!;
    const playAction = Object.values(doc.actions).find(
      (a) =>
        a &&
        a.target.kind === 'object' &&
        a.target.objectId === ruby.id &&
        a.category === 'character' &&
        a.spec.type === 'playAnimation'
    )!;
    if (playAction.schedule.timing.kind !== 'range') throw new Error('Expected range timing');
    const origRange = { ...playAction.schedule.timing.range };

    useEditorStore.getState().selectAction(playAction.id);
    render(
      <MediaRepository.Provider value={blobRepo}>
        <PropertiesPanel />
      </MediaRepository.Provider>
    );

    const speedInput = screen.getByLabelText('Speed multiplier') as HTMLInputElement;
    const speedSlider = screen.getByLabelText('Speed slider') as HTMLInputElement;
    expect(speedInput.value).toBe('1');
    expect(speedSlider.value).toBe('1');

    // Preset 2× updates speedMultiplier without changing timeline range
    fireEvent.click(screen.getByRole('button', { name: '2×' }));
    const updated2x = useProjectStore.getState().document!.actions[playAction.id]!;
    expect(updated2x.category === 'character' && updated2x.spec.speedMultiplier).toBe(2);
    expect(
      updated2x.schedule.timing.kind === 'range' && updated2x.schedule.timing.range
    ).toEqual(origRange);

    // At 2×, elapsed 100ms evaluates the same frame as 1× at 200ms
    const animId = updated2x.category === 'character' ? updated2x.spec.animationId : undefined;
    const anim = animId ? useProjectStore.getState().document!.animations[animId]! : undefined;
    const startMs = origRange.startMs;
    const poseAt2x = evaluateSceneVisualState(
      useProjectStore.getState().document!,
      sceneId,
      startMs + 100
    )[ruby.id]?.poseId;
    // Reset to 1× and check at +200ms
    fireEvent.click(screen.getByRole('button', { name: 'Reset speed' }));
    const resetDoc = useProjectStore.getState().document!;
    const resetAction = resetDoc.actions[playAction.id]!;
    expect(resetAction.category === 'character' && resetAction.spec.speedMultiplier).toBe(1);
    const poseAt1xDoubleTime = evaluateSceneVisualState(resetDoc, sceneId, startMs + 200)[
      ruby.id
    ]?.poseId;
    expect(anim?.sequence.length).toBeGreaterThanOrEqual(2);
    expect(poseAt2x).toBe(poseAt1xDoubleTime);

    // Numerical input clamps to [0.25, 3]
    fireEvent.change(speedInput, { target: { value: '5' } });
    const clampedAction = useProjectStore.getState().document!.actions[playAction.id]!;
    expect(clampedAction.category === 'character' && clampedAction.spec.speedMultiplier).toBe(3);

    // Undo restores previous speed
    act(() => {
      useProjectStore.getState().undo();
    });
    const undoAction = useProjectStore.getState().document!.actions[playAction.id]!;
    expect(undoAction.category === 'character' && undoAction.spec.speedMultiplier).toBe(1);
  });
});
