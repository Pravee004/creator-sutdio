// @vitest-environment jsdom
import { describe, expect, it, beforeEach } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { createNumberWorkshopProject } from '../../../../domain/fixtures';
import { useProjectStore } from '../../../../application/projectStore';
import { useEditorStore } from '../../../../application/editorStore';
import { evaluateSceneVisualState } from '../../../../engines/actions';
import { getObjectClip } from '../../../../engines/timeline';
import { PropertiesPanel } from '../PropertiesPanel';
import { resolveObjectCapabilities } from '../objectCapabilities';
import type { SceneObject } from '../../../../domain/models';

function getSceneObjects(doc: ReturnType<typeof createNumberWorkshopProject>): SceneObject[] {
  const sceneId = doc.sceneOrder[0]!;
  return Object.values(doc.objects).filter(
    (o): o is SceneObject => Boolean(o && o.sceneId === sceneId)
  );
}

describe('ObjectInspector & PropertiesPanel redesign', () => {
  beforeEach(() => {
    const doc = createNumberWorkshopProject();
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(doc.sceneOrder[0]!);
    useEditorStore.getState().setPlayheadMs(0);
    useEditorStore.getState().selectAction(null);
    useEditorStore.getState().selectActivity(null);
    useEditorStore.getState().selectClip(null);
    useEditorStore.getState().selectObjects([]);
  });

  it('resolves contextual capabilities per object schema', () => {
    const doc = useProjectStore.getState().document!;
    const objs = getSceneObjects(doc);
    const ruby = objs.find((o) => o.kind === 'character')!;
    const score = objs.find((o) => o.kind === 'dataDisplay')!;

    const rubyCaps = resolveObjectCapabilities([ruby], doc);
    expect(rubyCaps).toMatchObject({
      transform: true,
      layout: true,
      appearance: true,
      typography: false,
      fill: false,
      stroke: false,
      vector: false,
      animations: true,
      pose: true,
    });

    const scoreCaps = resolveObjectCapabilities([score], doc);
    expect(scoreCaps).toMatchObject({
      transform: true,
      layout: true,
      appearance: true,
      typography: true,
      fill: true,
      stroke: false,
      animations: true,
      pose: false,
    });

    const multiCaps = resolveObjectCapabilities([ruby, score], doc);
    expect(multiCaps.isMulti).toBe(true);
    expect(multiCaps.animations).toBe(false);
    expect(multiCaps.pose).toBe(false);
    expect(multiCaps.typography).toBe(false);
  });

  it('renders canonical sections for character without legacy Motion/Appearance actions/Clip timing', () => {
    const doc = useProjectStore.getState().document!;
    const ruby = getSceneObjects(doc).find((o) => o.kind === 'character')!;
    useEditorStore.getState().selectObjects([ruby.id]);

    const { container } = render(<PropertiesPanel />);
    const headings = Array.from(
      container.querySelectorAll('.cs-prop-section__title')
    ).map((el) => el.textContent);

    expect(headings).toEqual(['Transform', 'Layout', 'Appearance', 'Effects', 'Animations', 'Pose']);
    expect(headings).not.toContain('Motion');
    expect(headings).not.toContain('Appearance actions');
    expect(headings).not.toContain('Poses & Animations');
    expect(headings).not.toContain('Clip timing');
    expect(headings).not.toContain('Audio');
    expect(headings).not.toContain('Export');
  });

  it('keeps Scale and Dimensions distinct and preserves base dimensions when scaling', () => {
    const doc = useProjectStore.getState().document!;
    const ruby = getSceneObjects(doc).find((o) => o.kind === 'character')!;
    const origW = ruby.transform.size.width;
    const origH = ruby.transform.size.height;
    useEditorStore.getState().selectObjects([ruby.id]);

    render(<PropertiesPanel />);

    const scaleXInput = screen.getByLabelText('Scale X') as HTMLInputElement;
    fireEvent.change(scaleXInput, { target: { value: '200' } });
    fireEvent.blur(scaleXInput);

    const updated = useProjectStore.getState().document!.objects[ruby.id]!;
    expect(updated.transform.scale).toEqual({ x: 2, y: 2 });
    expect(updated.transform.size).toEqual({ width: origW, height: origH });

    const widthInput = screen.getByLabelText('Width') as HTMLInputElement;
    fireEvent.change(widthInput, { target: { value: '320' } });
    fireEvent.blur(widthInput);

    const resized = useProjectStore.getState().document!.objects[ruby.id]!;
    expect(resized.transform.size.width).toBe(320);
    expect(resized.transform.scale).toEqual({ x: 2, y: 2 });
  });

  it('wires Opacity keyframe diamond to real channelTracks and supports undo', () => {
    const doc = useProjectStore.getState().document!;
    const ruby = getSceneObjects(doc).find((o) => o.kind === 'character')!;
    useEditorStore.getState().selectObjects([ruby.id]);
    useEditorStore.getState().setPlayheadMs(500);

    render(<PropertiesPanel />);

    const opacityDiamond = screen.getByRole('button', { name: /opacity keyframe|animate opacity/i });
    expect(opacityDiamond).not.toBeDisabled();
    expect(opacityDiamond.getAttribute('aria-pressed')).toBe('false');

    fireEvent.click(opacityDiamond);
    expect(opacityDiamond.getAttribute('aria-pressed')).toBe('true');

    const actionsAfterAdd = Object.values(useProjectStore.getState().document!.actions).filter(
      (a) => a?.target.kind === 'object' && a.target.objectId === ruby.id && 'type' in a.spec && a.spec.type === 'changeOpacity'
    );
    expect(actionsAfterAdd.length).toBeGreaterThan(0);
    const channel = actionsAfterAdd[0]!.channelTracks.find((c) => c.property === 'opacity');
    expect(channel?.keyframes.some((k) => k.timeMs === 500)).toBe(true);

    // Undo restores prior state
    act(() => {
      useProjectStore.getState().undo();
    });
    const diamondAfterUndo = screen.getByRole('button', { name: /opacity keyframe|animate opacity/i });
    expect(diamondAfterUndo.getAttribute('aria-pressed')).toBe('false');
  });

  it('shows mixed indicators and hides Animations/Pose on multi-selection', () => {
    const doc = useProjectStore.getState().document!;
    const objs = getSceneObjects(doc);
    expect(objs.length).toBeGreaterThanOrEqual(2);
    useEditorStore.getState().selectObjects([objs[0]!.id, objs[1]!.id]);

    const { container } = render(<PropertiesPanel />);
    const headings = Array.from(
      container.querySelectorAll('.cs-prop-section__title')
    ).map((el) => el.textContent);

    expect(headings).toEqual(['Transform', 'Layout', 'Appearance', 'Effects']);
    expect(screen.getByText(/objects selected/i)).toBeInTheDocument();
  });

  it('supports Pose keyframe workflow with Hold/Step interpolation, scrubbing, update, remove, and undo', () => {
    const doc = useProjectStore.getState().document!;
    const sceneId = doc.sceneOrder[0]!;
    const ruby = getSceneObjects(doc).find((o) => o.kind === 'character')!;
    const charAsset = doc.assets[ruby.assetId];
    if (charAsset?.kind !== 'character') throw new Error('Expected character asset');

    const poses = charAsset.poseIds.map((pid) => doc.poses[pid]!).filter(Boolean);
    expect(poses.length).toBeGreaterThanOrEqual(3);
    const [idlePose, speakPose, clapPose] = [poses[0]!, poses[1]!, poses[2]!];

    // Ensure Ruby's clip covers 0..10s for the 0/2/5/7s workflow
    const clip = getObjectClip(doc, ruby.id)!;
    useProjectStore.getState().dispatch({
      type: 'trimClip',
      clipId: clip.id,
      range: { startMs: 0, endMs: 10000 },
    });

    useEditorStore.getState().selectObjects([ruby.id]);
    useEditorStore.getState().setPlayheadMs(0);

    render(<PropertiesPanel />);

    const getPoseDiamond = () =>
      screen.getByRole('button', { name: /pose keyframe|animate pose/i });

    expect(getPoseDiamond().getAttribute('aria-pressed')).toBe('false');

    // 0s: select Idle and add keyframe
    fireEvent.click(screen.getByRole('button', { name: idlePose.name }));
    fireEvent.click(getPoseDiamond());
    expect(getPoseDiamond().getAttribute('aria-pressed')).toBe('true');

    // 2s: select Speak and add keyframe
    act(() => {
      useEditorStore.getState().setPlayheadMs(2000);
    });
    expect(getPoseDiamond().getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(getPoseDiamond());
    fireEvent.click(screen.getByRole('button', { name: speakPose.name }));

    // 5s: add keyframe and select Clap
    act(() => {
      useEditorStore.getState().setPlayheadMs(5000);
    });
    fireEvent.click(getPoseDiamond());
    fireEvent.click(screen.getByRole('button', { name: clapPose.name }));

    // 7s: add keyframe and select Idle
    act(() => {
      useEditorStore.getState().setPlayheadMs(7000);
    });
    fireEvent.click(getPoseDiamond());
    fireEvent.click(screen.getByRole('button', { name: idlePose.name }));

    const currentDoc = useProjectStore.getState().document!;
    expect(evaluateSceneVisualState(currentDoc, sceneId, 0)[ruby.id]?.poseId).toBe(idlePose.id);
    expect(evaluateSceneVisualState(currentDoc, sceneId, 1500)[ruby.id]?.poseId).toBe(idlePose.id);
    expect(evaluateSceneVisualState(currentDoc, sceneId, 2000)[ruby.id]?.poseId).toBe(speakPose.id);
    expect(evaluateSceneVisualState(currentDoc, sceneId, 4500)[ruby.id]?.poseId).toBe(speakPose.id);
    expect(evaluateSceneVisualState(currentDoc, sceneId, 5000)[ruby.id]?.poseId).toBe(clapPose.id);
    expect(evaluateSceneVisualState(currentDoc, sceneId, 6500)[ruby.id]?.poseId).toBe(clapPose.id);
    expect(evaluateSceneVisualState(currentDoc, sceneId, 7000)[ruby.id]?.poseId).toBe(idlePose.id);
    expect(evaluateSceneVisualState(currentDoc, sceneId, 8500)[ruby.id]?.poseId).toBe(idlePose.id);

    // Pose keyframes should not create duplicate presets in Animations list
    expect(screen.queryByRole('button', { name: /Pose\s+\d+\.\d+s/i })).toBeNull();

    // Removing keyframe at 7s restores Clap from 5s onward
    fireEvent.click(getPoseDiamond());
    expect(getPoseDiamond().getAttribute('aria-pressed')).toBe('false');
    const afterDeleteDoc = useProjectStore.getState().document!;
    expect(evaluateSceneVisualState(afterDeleteDoc, sceneId, 7000)[ruby.id]?.poseId).toBe(
      clapPose.id
    );

    // Undo restores the 7s Idle keyframe
    act(() => {
      useProjectStore.getState().undo();
    });
    expect(getPoseDiamond().getAttribute('aria-pressed')).toBe('true');
    const afterUndoDoc = useProjectStore.getState().document!;
    expect(evaluateSceneVisualState(afterUndoDoc, sceneId, 7000)[ruby.id]?.poseId).toBe(
      idlePose.id
    );
  });

  it('opens searchable Figma-style Animation picker, hides text groups on non-text, and commits editable style actions', () => {
    const doc = useProjectStore.getState().document!;
    const objs = getSceneObjects(doc);
    const ruby = objs.find((o) => o.kind === 'character')!;
    useEditorStore.getState().selectObjects([ruby.id]);

    render(<PropertiesPanel />);

    const addAnimBtn = screen.getByRole('button', { name: 'Add animation' });
    fireEvent.click(addAnimBtn);

    expect(screen.getByRole('dialog', { name: 'Add animation' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Basic' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Enter' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Cycle' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Exit' })).toBeInTheDocument();
    expect(screen.queryByRole('tab', { name: 'Text enter' })).toBeNull();

    // Filter to Burst and click to commit
    const searchInput = screen.getByLabelText('Filter animations');
    fireEvent.change(searchInput, { target: { value: 'Burst' } });
    fireEvent.click(screen.getByRole('button', { name: /Burst/i }));

    // Style action committed and floating editor opened without duration/delay inputs
    const committed = Object.values(useProjectStore.getState().document!.actions).filter(
      (a) => a?.target.kind === 'object' && a.target.objectId === ruby.id && a.category === 'style'
    );
    expect(committed).toHaveLength(1);
    expect(committed[0]!.name).toBe('Burst');
    expect(screen.getByRole('dialog', { name: 'Burst' })).toBeInTheDocument();
    expect(screen.queryByLabelText('Duration')).toBeNull();
    expect(screen.queryByLabelText('Delay')).toBeNull();
  });

  it('places one common keyframe diamond on each Effects row and none inside the floating effect editor', () => {
    const doc = useProjectStore.getState().document!;
    const ruby = getSceneObjects(doc).find((o) => o.kind === 'character')!;
    useEditorStore.getState().selectObjects([ruby.id]);

    render(<PropertiesPanel />);

    fireEvent.click(screen.getByRole('button', { name: 'Add effect' }));
    fireEvent.click(screen.getByRole('button', { name: 'Drop shadow' }));

    // Common keyframe button exists on the Effects row
    const commonDiamond = screen.getByRole('button', { name: /animate effect at playhead|remove effect keyframe/i });
    expect(commonDiamond).toBeInTheDocument();
    expect(commonDiamond.getAttribute('aria-pressed')).toBe('false');

    fireEvent.click(commonDiamond);
    expect(commonDiamond.getAttribute('aria-pressed')).toBe('true');

    // Floating editor is open and contains NO keyframe diamond buttons inside it
    const editorDialog = screen.getByRole('dialog', { name: 'Drop shadow' });
    expect(editorDialog).toBeInTheDocument();
    expect(editorDialog.querySelectorAll('.property-field__keyframe')).toHaveLength(0);
  });
});
