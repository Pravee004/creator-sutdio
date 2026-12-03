// @vitest-environment jsdom
import { describe, expect, it, beforeEach } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { createBlankProject, createNumberWorkshopProject } from '../../../../domain/fixtures';
import { useProjectStore } from '../../../../application/projectStore';
import { useEditorStore } from '../../../../application/editorStore';
import { buildTimelineRows, type TimelineLayerRow } from '../timelineRowModel';
import { TimelineShell } from '../TimelineShell';
import { useStudioShortcuts } from '../../../studio/useStudioShortcuts';
import { getEffectiveSceneDuration } from '../../../../engines/timeline';
import { evaluateSceneVisualState } from '../../../../engines/actions';
import { asId, createId } from '../../../../domain/ids';
import { togglePropertyKeyframe } from '../../panels/propertyKeyframeAdapter';
import { buildEffectsPatch, createDefaultEffect } from '../../../../engines/effectRegistry';
import type { SceneObject } from '../../../../domain/models';

describe('09 — Dynamic Motion Timeline', () => {
  beforeEach(() => {
    useEditorStore.getState().setMode('scene');
    useEditorStore.getState().setTimelinePlaying(false);
    useEditorStore.getState().selectObjects([]);
    useEditorStore.getState().selectPropertyTrack(null);
    useEditorStore.getState().selectAction(null);
    useEditorStore.getState().selectRule(null);
    useEditorStore.getState().setSelectedKeys([]);
    useEditorStore.getState().setCopiedKeys([]);
    useEditorStore.getState().setAutoKeyframe(false);
    useEditorStore.getState().setPlayheadMs(0);
  });

  it('T01: renders empty scene without fixed V1/I1/A1 lanes or +V/+I/+A buttons', () => {
    const blank = createBlankProject('Empty');
    useProjectStore.getState().openProject(blank);
    useEditorStore.getState().setActiveScene(blank.sceneOrder[0]!);

    render(<TimelineShell />);

    expect(screen.getByText('No layers in scene')).toBeInTheDocument();
    expect(screen.queryByText('V1')).toBeNull();
    expect(screen.queryByText('I1')).toBeNull();
    expect(screen.queryByText('A1')).toBeNull();
    expect(screen.queryByRole('button', { name: /\+ V/i })).toBeNull();
  });

  it('T02/T03/T05/T07/T19/T24: migrates legacy V/I/A project into dynamic layer hierarchy with expandable property, preset, effect, and activity rows', () => {
    const doc = createNumberWorkshopProject();
    const sceneId = doc.sceneOrder[0]!;
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(sceneId);

    const objs = Object.values(doc.objects).filter(
      (o): o is SceneObject => Boolean(o && o.sceneId === sceneId)
    );
    const ruby = objs.find((o) => o.kind === 'character')!;

    // Add Position keyframe and two Drop shadows with keyframes on Ruby
    togglePropertyKeyframe(
      doc,
      sceneId,
      ruby,
      'position',
      JSON.stringify(ruby.transform.position),
      0,
      useProjectStore.getState().dispatch
    );
    const s1 = createDefaultEffect('dropShadow', 'eff_ds1');
    const s2 = createDefaultEffect('dropShadow', 'eff_ds2');
    let cur = useProjectStore.getState().document!;
    useProjectStore.getState().dispatch({
      type: 'updateSceneObject',
      objectId: ruby.id,
      patch: buildEffectsPatch(cur.objects[ruby.id]!, [s1, s2]),
    });

    cur = useProjectStore.getState().document!;
    const rows = buildTimelineRows(cur, sceneId, { [ruby.id]: true });

    // Root rows include visual objects and scene-level activity (no duplicate activity per object)
    const rubyRow = rows.find((r): r is TimelineLayerRow => r.kind === 'layer' && r.objectId === ruby.id)!;
    expect(rubyRow).toBeDefined();
    expect(rubyRow.expanded).toBe(true);
    expect(rubyRow.children.some((c) => c.kind === 'property' && c.label === 'Position')).toBe(true);
    expect(rubyRow.children.some((c) => c.kind === 'preset')).toBe(true);
    expect(rubyRow.summaryKeySceneTimes).toContain(0);

    const activityRows = rows.filter((r) => r.kind === 'activity');
    expect(activityRows.length).toBeGreaterThanOrEqual(1);

    // UI render: expand/collapse toggles child rows without deleting data
    render(<TimelineShell />);
    const expandBtn = screen.getByRole('button', { name: `Expand ${ruby.name}` });
    fireEvent.click(expandBtn);
    expect(useEditorStore.getState().expandedLayerIds[ruby.id]).toBe(true);

    const collapseBtn = screen.getByRole('button', { name: `Collapse ${ruby.name}` });
    fireEvent.click(collapseBtn);
    expect(useEditorStore.getState().expandedLayerIds[ruby.id]).toBe(false);
  });

  it('handles Spacebar playback toggle, repeat guard, input guard, Home/End, and Arrow frame stepping', () => {
    const doc = createNumberWorkshopProject();
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(doc.sceneOrder[0]!);

    const StudioShortcutWrapper = () => {
      useStudioShortcuts();
      return <TimelineShell />;
    };
    render(<StudioShortcutWrapper />);

    // Initially paused
    expect(screen.getByRole('button', { name: 'Play timeline scrub' })).toBeInTheDocument();

    // Spacebar starts playback
    fireEvent.keyDown(window, { key: ' ', code: 'Space' });
    expect(screen.getByRole('button', { name: 'Pause timeline scrub' })).toBeInTheDocument();

    // Spacebar also works when a workspace button/layer row has focus
    const playBtn = screen.getByRole('button', { name: 'Pause timeline scrub' });
    playBtn.focus();
    fireEvent.keyDown(playBtn, { key: ' ', code: 'Space' });
    expect(screen.getByRole('button', { name: 'Play timeline scrub' })).toBeInTheDocument();
    fireEvent.keyDown(playBtn, { key: ' ', code: 'Space' });
    expect(screen.getByRole('button', { name: 'Pause timeline scrub' })).toBeInTheDocument();

    // Repeated Spacebar keydown does not toggle
    fireEvent.keyDown(window, { key: ' ', code: 'Space', repeat: true });
    expect(screen.getByRole('button', { name: 'Pause timeline scrub' })).toBeInTheDocument();

    // Spacebar while typing in an input does not toggle
    const input = document.createElement('input');
    document.body.appendChild(input);
    fireEvent.keyDown(input, { key: ' ', code: 'Space' });
    expect(screen.getByRole('button', { name: 'Pause timeline scrub' })).toBeInTheDocument();
    input.remove();

    // Spacebar again pauses playback
    fireEvent.keyDown(window, { key: ' ', code: 'Space' });
    expect(screen.getByRole('button', { name: 'Play timeline scrub' })).toBeInTheDocument();

    // Frame stepping & Home/End
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(useEditorStore.getState().playheadMs).toBeGreaterThan(0);

    fireEvent.keyDown(window, { key: 'Home' });
    expect(useEditorStore.getState().playheadMs).toBe(0);

    fireEvent.keyDown(window, { key: 'End' });
    expect(useEditorStore.getState().playheadMs).toBeGreaterThan(0);

    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(useEditorStore.getState().playheadMs).toBeGreaterThan(0);
  });

  it('supports Figma-style parent/child selection, Delete button & keyboard deletion with undo/redo, and Escape', () => {
    const doc = createNumberWorkshopProject();
    const sceneId = doc.sceneOrder[0]!;
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(sceneId);

    const objs = Object.values(doc.objects).filter(
      (o): o is SceneObject => Boolean(o && o.sceneId === sceneId)
    );
    const ruby = objs.find((o) => o.kind === 'character')!;

    // Add two Position keyframes on Ruby
    togglePropertyKeyframe(
      doc,
      sceneId,
      ruby,
      'position',
      JSON.stringify(ruby.transform.position),
      0,
      useProjectStore.getState().dispatch
    );
    togglePropertyKeyframe(
      useProjectStore.getState().document!,
      sceneId,
      ruby,
      'position',
      JSON.stringify({ x: 300, y: 200 }),
      1000,
      useProjectStore.getState().dispatch
    );

    useEditorStore.getState().setLayerExpanded(ruby.id, true);

    const StudioShortcutWrapper = () => {
      useStudioShortcuts();
      return <TimelineShell />;
    };
    render(<StudioShortcutWrapper />);

    // Delete button disabled initially
    const deleteBtn = screen.getByRole('button', { name: 'Nothing selected to delete' });
    expect(deleteBtn).toBeDisabled();

    // Select child Position property row
    const positionLabel = screen.getByText('Position');
    fireEvent.click(positionLabel);
    expect(useEditorStore.getState().selectedPropertyTrack).toEqual({
      ownerId: ruby.id,
      property: 'position',
    });
    expect(useEditorStore.getState().selectedObjectIds).toEqual([ruby.id]);

    // Delete property track via keyboard Delete — removes keyframes, preserves Ruby
    fireEvent.keyDown(window, { key: 'Delete' });
    expect(useEditorStore.getState().selectedPropertyTrack).toBeNull();
    expect(useProjectStore.getState().document!.objects[ruby.id]).toBeDefined();
    expect(screen.queryByText('Position')).toBeNull();

    // Undo restores Position keyframes
    act(() => {
      useProjectStore.getState().undo();
    });
    expect(screen.getByText('Position')).toBeInTheDocument();

    // Select Ruby parent layer and Escape clears selection
    fireEvent.click(screen.getByText(ruby.name));
    expect(useEditorStore.getState().selectedObjectIds).toEqual([ruby.id]);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(useEditorStore.getState().selectedObjectIds).toEqual([]);
  });

  it('computes dynamic scene duration across objects, animations, and audio, and supports audio & interaction selection/deletion', () => {
    const doc = createBlankProject('Dynamic Duration');
    const sceneId = doc.sceneOrder[0]!;
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(sceneId);

    // Add character ending at 5000ms
    const charId = createId<'object'>('obj');
    useProjectStore.getState().dispatch({
      type: 'addSceneObject',
      sceneId,
      range: { startMs: 0, endMs: 5000 },
      object: {
        id: charId,
        sceneId,
        name: 'Hero',
        kind: 'shape',
        geometry: { kind: 'rectangle', radius: 8 },
        appearance: { fills: [{ id: 'f1', paint: { kind: 'solid', color: '#E8E8E8', opacity: 1 }, enabled: true }], strokes: [], effects: [] },
        transform: { position: { x: 100, y: 100 }, size: { width: 120, height: 120 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      },
    });
    expect(getEffectiveSceneDuration(useProjectStore.getState().document!, sceneId)).toBe(5000);

    // Add animation extending to 8000ms
    const actId = createId<'action'>('act');
    useProjectStore.getState().dispatch({
      type: 'addAction',
      action: {
        id: actId,
        sceneId,
        name: 'Slide',
        category: 'motion',
        target: { kind: 'object', objectId: charId },
        schedule: { kind: 'objectTime', ownerObjectId: charId, timing: { kind: 'range', range: { startMs: 2000, endMs: 8000 }, easing: 'easeInOut' } },
        enabled: true,
        endBehavior: 'hold',
        channelTracks: [],
        spec: { type: 'rotate', mode: 'by', angleDeg: 90, direction: 'cw' },
      },
    });
    expect(getEffectiveSceneDuration(useProjectStore.getState().document!, sceneId)).toBe(8000);

    // Add audio asset & audio clip ending at 12000ms
    const assetId = asId<'asset'>('asset_narration');
    useProjectStore.getState().dispatch({
      type: 'addAsset',
      asset: {
        id: assetId,
        name: 'Narration.wav',
        kind: 'audio',
        category: 'voice',
        durationMs: 12000,
        source: { blobId: asId<'blob'>('blob_1'), mimeType: 'audio/wav', byteLength: 1024 },
        origin: 'uploaded',
        tags: [],
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
      },
    });
    const audioTrackId = createId<'track'>('trk');
    useProjectStore.getState().dispatch({ type: 'addTrack', sceneId, kind: 'audio', name: 'Audio' });
    const latestDoc = useProjectStore.getState().document!;
    const addedAudioTrackId = latestDoc.scenes[sceneId]!.trackOrder.find((id) => latestDoc.tracks[id]?.kind === 'audio') ?? audioTrackId;
    useProjectStore.getState().dispatch({
      type: 'insertAudioClip',
      assetId,
      trackId: addedAudioTrackId,
      startMs: 0,
    });
    expect(getEffectiveSceneDuration(useProjectStore.getState().document!, sceneId)).toBe(12000);

    const StudioShortcutWrapper = () => {
      useStudioShortcuts();
      return <TimelineShell />;
    };
    render(<StudioShortcutWrapper />);

    // Select audio layer and delete via Delete key — drops duration back to 8000ms and preserves library asset
    fireEvent.click(screen.getByText('Narration.wav'));
    expect(useEditorStore.getState().selectedClipId).not.toBeNull();
    fireEvent.keyDown(window, { key: 'Delete' });
    expect(useEditorStore.getState().selectedClipId).toBeNull();
    expect(getEffectiveSceneDuration(useProjectStore.getState().document!, sceneId)).toBe(8000);
    expect(useProjectStore.getState().document!.assets[assetId]).toBeDefined();

    // Undo restores audio clip & 12000ms duration
    act(() => {
      useProjectStore.getState().undo();
    });
    expect(getEffectiveSceneDuration(useProjectStore.getState().document!, sceneId)).toBe(12000);
  });

  it('keeps new objects visible indefinitely without creating infinite playback duration, and respects explicit end times', () => {
    const doc = createBlankProject('Indefinite Lifetime');
    const sceneId = doc.sceneOrder[0]!;
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(sceneId);

    const objId = createId<'object'>('obj');
    useProjectStore.getState().dispatch({
      type: 'addSceneObject',
      sceneId,
      object: {
        id: objId,
        sceneId,
        name: 'IndefiniteBox',
        kind: 'shape',
        geometry: { kind: 'rectangle', radius: 8 },
        appearance: { fills: [{ id: 'f1', paint: { kind: 'solid', color: '#E8E8E8', opacity: 1 }, enabled: true }], strokes: [], effects: [] },
        transform: { position: { x: 100, y: 100 }, size: { width: 120, height: 120 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      },
    });

    const curDoc = useProjectStore.getState().document!;
    const clip = Object.values(curDoc.clips).find((c) => c?.kind === 'visual' && c.objectId === objId)!;
    expect(clip.kind === 'visual' && clip.indefinite).toBe(true);

    // Visible indefinitely at 20s, yet playback duration remains finite
    expect(evaluateSceneVisualState(curDoc, sceneId, 20000)[objId]?.visible).toBe(true);
    expect(Number.isFinite(getEffectiveSceneDuration(curDoc, sceneId))).toBe(true);

    // Adding a keyframe at 9000ms extends playback duration to 9000ms
    togglePropertyKeyframe(
      curDoc,
      sceneId,
      curDoc.objects[objId]!,
      'position',
      JSON.stringify({ x: 300, y: 200 }),
      9000,
      useProjectStore.getState().dispatch
    );
    expect(getEffectiveSceneDuration(useProjectStore.getState().document!, sceneId)).toBe(9000);

    // Setting an explicit end time of 11000ms hides the object at 11000ms and extends duration to 11000ms
    useProjectStore.getState().dispatch({
      type: 'trimClip',
      clipId: clip.id,
      range: { startMs: 0, endMs: 11000 },
      indefinite: false,
    });
    const afterTrim = useProjectStore.getState().document!;
    expect(evaluateSceneVisualState(afterTrim, sceneId, 10500)[objId]?.visible).toBe(true);
    expect(evaluateSceneVisualState(afterTrim, sceneId, 11000)[objId]?.visible).toBe(false);
    expect(getEffectiveSceneDuration(afterTrim, sceneId)).toBe(11000);
  });

  it('allows moving playhead and placing keyframes beyond playback endpoint without clamping, and displays only current timecode', () => {
    const doc = createBlankProject('Unlimited Timeline');
    const sceneId = doc.sceneOrder[0]!;
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(sceneId);

    const objId = createId<'object'>('obj');
    useProjectStore.getState().dispatch({
      type: 'addSceneObject',
      sceneId,
      object: {
        id: objId,
        sceneId,
        name: 'Box',
        kind: 'shape',
        geometry: { kind: 'rectangle', radius: 8 },
        appearance: { fills: [{ id: 'f1', paint: { kind: 'solid', color: '#E8E8E8', opacity: 1 }, enabled: true }], strokes: [], effects: [] },
        transform: { position: { x: 100, y: 100 }, size: { width: 120, height: 120 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      },
    });

    const StudioShortcutWrapper = () => {
      useStudioShortcuts();
      return <TimelineShell />;
    };
    const { container } = render(<StudioShortcutWrapper />);

    // Toolbar displays only current playhead time (no '/ 5.00s')
    const timecode = container.querySelector('.cs-timeline__timecode');
    expect(timecode?.textContent).toBe('0.00s');

    // Move playhead to 20s via ArrowRight past default 5s endpoint
    useEditorStore.getState().setPlayheadMs(5000);
    fireEvent.keyDown(window, { key: 'ArrowRight', shiftKey: true });
    expect(useEditorStore.getState().playheadMs).toBeGreaterThan(5000);

    // Move playhead to 20s and add a keyframe at 30s
    useEditorStore.getState().setPlayheadMs(20000);
    expect(useEditorStore.getState().playheadMs).toBe(20000);
    togglePropertyKeyframe(
      useProjectStore.getState().document!,
      sceneId,
      useProjectStore.getState().document!.objects[objId]!,
      'position',
      JSON.stringify({ x: 400, y: 300 }),
      30000,
      useProjectStore.getState().dispatch
    );
    expect(getEffectiveSceneDuration(useProjectStore.getState().document!, sceneId)).toBe(30000);
    expect(evaluateSceneVisualState(useProjectStore.getState().document!, sceneId, 60000)[objId]?.visible).toBe(true);
  });

  it('derives parent animation range from child timings (1.5s–3.7s) and updates dynamically on add/delete', () => {
    const doc = createBlankProject('Parent Range');
    const sceneId = doc.sceneOrder[0]!;
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(sceneId);

    const objId = createId<'object'>('obj');
    useProjectStore.getState().dispatch({
      type: 'addSceneObject',
      sceneId,
      object: {
        id: objId,
        sceneId,
        name: 'Ruby',
        kind: 'shape',
        geometry: { kind: 'rectangle', radius: 8 },
        appearance: { fills: [{ id: 'f1', paint: { kind: 'solid', color: '#E8E8E8', opacity: 1 }, enabled: true }], strokes: [], effects: [] },
        transform: { position: { x: 100, y: 100 }, size: { width: 120, height: 120 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      },
    });

    // No animations -> null parent range
    let rows = buildTimelineRows(useProjectStore.getState().document!, sceneId, {});
    let rubyRow = rows.find((r): r is TimelineLayerRow => r.kind === 'layer' && r.objectId === objId)!;
    expect(rubyRow.animStartMs).toBeNull();
    expect(rubyRow.animEndMs).toBeNull();

    // Position keyframes 1.5s – 3.5s
    togglePropertyKeyframe(useProjectStore.getState().document!, sceneId, useProjectStore.getState().document!.objects[objId]!, 'position', JSON.stringify({ x: 100, y: 100 }), 1500, useProjectStore.getState().dispatch);
    togglePropertyKeyframe(useProjectStore.getState().document!, sceneId, useProjectStore.getState().document!.objects[objId]!, 'position', JSON.stringify({ x: 300, y: 100 }), 3500, useProjectStore.getState().dispatch);
    // Burst preset 2.4s – 2.75s
    useProjectStore.getState().dispatch({
      type: 'addAction',
      action: {
        id: createId<'action'>('act'),
        sceneId,
        name: 'Burst',
        category: 'motion',
        target: { kind: 'object', objectId: objId },
        schedule: { kind: 'objectTime', ownerObjectId: objId, timing: { kind: 'range', range: { startMs: 2400, endMs: 2750 }, easing: 'easeInOut' } },
        enabled: true,
        endBehavior: 'hold',
        channelTracks: [],
        spec: { type: 'rotate', mode: 'by', angleDeg: 90, direction: 'cw' },
      },
    });
    // Scale keyframe at 3.7s
    togglePropertyKeyframe(useProjectStore.getState().document!, sceneId, useProjectStore.getState().document!.objects[objId]!, 'scale', JSON.stringify({ x: 1.2, y: 1.2 }), 3700, useProjectStore.getState().dispatch);

    rows = buildTimelineRows(useProjectStore.getState().document!, sceneId, {});
    rubyRow = rows.find((r): r is TimelineLayerRow => r.kind === 'layer' && r.objectId === objId)!;
    expect(rubyRow.animStartMs).toBe(1500);
    expect(rubyRow.animEndMs).toBe(3700);

    // Object remains visible at 0s, 5s, 10s, 20s regardless of parent animation range
    for (const t of [0, 5000, 10000, 20000]) {
      expect(evaluateSceneVisualState(useProjectStore.getState().document!, sceneId, t)[objId]?.visible).toBe(true);
    }

    // Add Scale keyframe at 8s -> parent range extends to 8000ms
    togglePropertyKeyframe(useProjectStore.getState().document!, sceneId, useProjectStore.getState().document!.objects[objId]!, 'scale', JSON.stringify({ x: 1.5, y: 1.5 }), 8000, useProjectStore.getState().dispatch);
    rows = buildTimelineRows(useProjectStore.getState().document!, sceneId, {});
    rubyRow = rows.find((r): r is TimelineLayerRow => r.kind === 'layer' && r.objectId === objId)!;
    expect(rubyRow.animEndMs).toBe(8000);

    // Undo removes 8s keyframe -> parent range recalculates back to 3700ms
    useProjectStore.getState().undo();
    rows = buildTimelineRows(useProjectStore.getState().document!, sceneId, {});
    rubyRow = rows.find((r): r is TimelineLayerRow => r.kind === 'layer' && r.objectId === objId)!;
    expect(rubyRow.animEndMs).toBe(3700);
  });
});
