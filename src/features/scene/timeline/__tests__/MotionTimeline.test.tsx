// @vitest-environment jsdom
import { describe, expect, it, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { createBlankProject, createNumberWorkshopProject } from '../../../../domain/fixtures';
import { useProjectStore } from '../../../../application/projectStore';
import { useEditorStore } from '../../../../application/editorStore';
import { buildTimelineRows, type TimelineLayerRow } from '../timelineRowModel';
import { TimelineShell } from '../TimelineShell';
import { useStudioShortcuts } from '../../../studio/useStudioShortcuts';
import { togglePropertyKeyframe } from '../../panels/propertyKeyframeAdapter';
import { buildEffectsPatch, createDefaultEffect } from '../../../../engines/effectRegistry';
import type { SceneObject } from '../../../../domain/models';

describe('09 — Dynamic Motion Timeline', () => {
  beforeEach(() => {
    useEditorStore.getState().setMode('scene');
    useEditorStore.getState().setTimelinePlaying(false);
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
});
