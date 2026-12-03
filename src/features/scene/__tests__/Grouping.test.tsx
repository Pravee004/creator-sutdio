// @vitest-environment jsdom
import React from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { createBlankProject } from '../../../domain/fixtures';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { useStudioShortcuts } from '../../studio/useStudioShortcuts';
import { LayersPanel } from '../panels/LayersPanel';
import { SceneCanvas } from '../SceneCanvas';
import { buildTimelineRows, type TimelineLayerRow } from '../timeline/timelineRowModel';
import { TimelineShell } from '../timeline/TimelineShell';
import { togglePropertyKeyframe } from '../panels/propertyKeyframeAdapter';
import { evaluateSceneVisualState } from '../../../engines/actions';
import { asId, createId } from '../../../domain/ids';
import { MemoryBlobRepository } from '../../../adapters/storage/memoryRepo';
import {
  exportCanopyProjectArchive,
  importCanopyProjectArchive,
} from '../../../adapters/export/exportEngine';
import type { ObjectId, SceneId } from '../../../domain/models';

if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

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
  });
  return id;
}

function addTextObject(sceneId: SceneId, name: string, text: string, x = 260, y = 170): ObjectId {
  const id = asId<'object'>(createId('obj'));
  useProjectStore.getState().dispatch({
    type: 'addSceneObject',
    sceneId,
    object: {
      id,
      sceneId,
      kind: 'text',
      name,
      text,
      style: {
        fontFamily: 'Inter, sans-serif',
        fontSize: 28,
        fontWeight: 600,
        italic: false,
        underline: false,
        align: 'center',
        lineHeight: 1.2,
        letterSpacing: 0,
        direction: 'ltr',
      },
      appearance: {
        fills: [{ id: 'f1', paint: { kind: 'solid', color: '#FFFFFF', opacity: 1 }, enabled: true }],
        strokes: [],
        effects: [],
      },
      transform: {
        position: { x, y },
        size: { width: 140, height: 40 },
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
  return id;
}

function setupTwoVisualObjects() {
  const blank = createBlankProject('Grouping Test');
  const sceneId = blank.sceneOrder[0]!;
  useProjectStore.getState().openProject(blank);
  useEditorStore.getState().setActiveScene(sceneId);

  const rectId = addRectObject(sceneId, 'Rectangle');
  const textId = addTextObject(sceneId, 'Play Text', 'Play');
  return { sceneId, rectId, textId };
}

function findGroupIdByName(name: string): ObjectId {
  const doc = useProjectStore.getState().document!;
  const found = Object.values(doc.objects).find((o) => o?.kind === 'group' && o.name === name);
  if (!found) throw new Error(`Group "${name}" not found`);
  return found.id;
}

describe('Group and Ungroup Functionality', () => {
  beforeEach(() => {
    useEditorStore.getState().setMode('scene');
    useEditorStore.getState().setTimelinePlaying(false);
    useEditorStore.getState().selectObjects([]);
    useEditorStore.getState().setEditingGroupId(null);
    useEditorStore.getState().selectPropertyTrack(null);
    useEditorStore.getState().selectAction(null);
    useEditorStore.getState().selectRule(null);
    useEditorStore.getState().setAutoKeyframe(false);
    useEditorStore.getState().setPlayheadMs(0);
  });

  it('groups 2+ selected objects via Cmd/Ctrl+G, names Group 1, auto-selects, and preserves visual order', () => {
    const { sceneId, rectId, textId } = setupTwoVisualObjects();
    useEditorStore.getState().selectObjects([rectId, textId]);

    render(<ShortcutHarness />);
    act(() => {
      fireEvent.keyDown(window, { key: 'g', metaKey: true });
    });

    const doc = useProjectStore.getState().document!;
    const selected = useEditorStore.getState().selectedObjectIds;
    expect(selected).toHaveLength(1);
    const groupId = selected[0]!;
    const group = doc.objects[groupId];
    expect(group?.kind).toBe('group');
    expect(group?.name).toBe('Group 1');
    if (group?.kind === 'group') {
      expect(group.childIds).toEqual([rectId, textId]);
    }
    const scene = doc.scenes[sceneId]!;
    const clips = scene.trackOrder.flatMap((tid) =>
      (doc.tracks[tid]?.clipOrder ?? []).map((cid) => doc.clips[cid]!)
    );
    expect(clips.some((c) => c.kind === 'visual' && c.objectId === groupId)).toBe(true);
    expect(clips.some((c) => c.kind === 'visual' && c.objectId === rectId)).toBe(false);
    expect(clips.some((c) => c.kind === 'visual' && c.objectId === textId)).toBe(false);
  });

  it('supports nested grouping inside a parent group', () => {
    const { sceneId, rectId, textId } = setupTwoVisualObjects();
    const dotId = addRectObject(sceneId, 'Dot', 500, 300, 40, 40);

    const inner = useProjectStore.getState().dispatch({
      type: 'groupObjects',
      sceneId,
      objectIds: [rectId, textId],
    });
    expect(inner.ok).toBe(true);
    const innerId = findGroupIdByName('Group 1');

    const outer = useProjectStore.getState().dispatch({
      type: 'groupObjects',
      sceneId,
      objectIds: [innerId, dotId],
    });
    expect(outer.ok).toBe(true);
    const outerId = findGroupIdByName('Group 2');

    const doc = useProjectStore.getState().document!;
    const outerObj = doc.objects[outerId];
    const innerObj = doc.objects[innerId];
    expect(outerObj?.kind).toBe('group');
    expect(innerObj?.kind).toBe('group');
    if (outerObj?.kind === 'group') {
      expect(outerObj.childIds).toEqual([innerId, dotId]);
    }
  });

  it('renders expandable group hierarchy in LayersPanel and supports child reordering', () => {
    const { sceneId, rectId, textId } = setupTwoVisualObjects();
    useProjectStore.getState().dispatch({
      type: 'groupObjects',
      sceneId,
      objectIds: [rectId, textId],
    });
    const groupId = findGroupIdByName('Group 1');

    render(<LayersPanel />);

    expect(screen.getByText('Group 1')).toBeInTheDocument();
    expect(screen.queryByText('Play Text')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Expand group Group 1/i }));
    expect(screen.getByText('Play Text')).toBeInTheDocument();
    expect(screen.getByText('Rectangle')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Move Rectangle up/i }));
    const updatedGroup = useProjectStore.getState().document!.objects[groupId];
    if (updatedGroup?.kind === 'group') {
      expect(updatedGroup.childIds).toEqual([textId, rectId]);
    }

    fireEvent.click(screen.getByText('Play Text'));
    expect(useEditorStore.getState().selectedObjectIds).toEqual([textId]);
  });

  it('collapses group to single row in Motion Timeline by default and expands to show group keyframes and nested child layers', () => {
    const { sceneId, rectId, textId } = setupTwoVisualObjects();
    useProjectStore.getState().dispatch({
      type: 'groupObjects',
      sceneId,
      objectIds: [rectId, textId],
    });
    const groupId = findGroupIdByName('Group 1');

    const { dispatch } = useProjectStore.getState();
    togglePropertyKeyframe(
      useProjectStore.getState().document!,
      sceneId,
      useProjectStore.getState().document!.objects[groupId]!,
      'rotation',
      0,
      0,
      dispatch
    );
    togglePropertyKeyframe(
      useProjectStore.getState().document!,
      sceneId,
      useProjectStore.getState().document!.objects[groupId]!,
      'rotation',
      45,
      1000,
      dispatch
    );
    togglePropertyKeyframe(
      useProjectStore.getState().document!,
      sceneId,
      useProjectStore.getState().document!.objects[textId]!,
      'position',
      JSON.stringify({ x: 260, y: 170 }),
      500,
      dispatch
    );

    const doc = useProjectStore.getState().document!;
    const collapsedRows = buildTimelineRows(doc, sceneId, {});
    const groupRowCollapsed = collapsedRows.find(
      (r): r is TimelineLayerRow => r.kind === 'layer' && r.objectId === groupId
    )!;
    expect(groupRowCollapsed).toBeDefined();
    expect(groupRowCollapsed.expanded).toBe(false);
    expect(groupRowCollapsed.nestedLayers).toHaveLength(2);
    expect(groupRowCollapsed.summaryKeySceneTimes).toEqual([0, 500, 1000]);

    render(<TimelineShell />);
    expect(screen.getByText('Group 1')).toBeInTheDocument();
    expect(screen.queryByText('Play Text')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Expand Group 1/i }));
    expect(screen.getByText('Rotation')).toBeInTheDocument();
    expect(screen.getByText('Play Text')).toBeInTheDocument();
    expect(screen.getByText('Rectangle')).toBeInTheDocument();
  });

  it('supports double-click to enter group child editing and Escape to exit back to parent group', () => {
    const { sceneId, rectId, textId } = setupTwoVisualObjects();
    useProjectStore.getState().dispatch({
      type: 'groupObjects',
      sceneId,
      objectIds: [rectId, textId],
    });
    const groupId = findGroupIdByName('Group 1');

    render(
      <>
        <ShortcutHarness />
        <SceneCanvas />
      </>
    );

    const textEl = screen.getByText('Play').closest('.cs-canvas-obj')!;
    fireEvent.pointerDown(textEl);
    expect(useEditorStore.getState().selectedObjectIds).toEqual([groupId]);
    expect(useEditorStore.getState().editingGroupId).toBeNull();

    fireEvent.doubleClick(textEl);
    expect(useEditorStore.getState().editingGroupId).toBe(groupId);
    expect(useEditorStore.getState().selectedObjectIds).toEqual([textId]);

    act(() => {
      fireEvent.keyDown(window, { key: 'Escape' });
    });
    expect(useEditorStore.getState().editingGroupId).toBeNull();
    expect(useEditorStore.getState().selectedObjectIds).toEqual([groupId]);
  });

  it('evaluates group transforms and preserves composed transforms on Cmd/Ctrl+Shift+G ungroup', () => {
    const { sceneId, rectId, textId } = setupTwoVisualObjects();
    useProjectStore.getState().dispatch({
      type: 'groupObjects',
      sceneId,
      objectIds: [rectId, textId],
    });
    const groupId = findGroupIdByName('Group 1');

    const beforeGroup = useProjectStore.getState().document!.objects[groupId]!;
    useProjectStore.getState().dispatch({
      type: 'updateSceneObject',
      objectId: groupId,
      patch: {
        transform: {
          ...beforeGroup.transform,
          position: { x: beforeGroup.transform.position.x + 100, y: beforeGroup.transform.position.y + 50 },
          scale: { x: 2, y: 2 },
          rotationDeg: 90,
        },
        opacity: 0.5,
      },
    });

    useEditorStore.getState().selectObjects([groupId]);
    render(<ShortcutHarness />);
    act(() => {
      fireEvent.keyDown(window, { key: 'g', metaKey: true, shiftKey: true });
    });

    const docAfter = useProjectStore.getState().document!;
    expect(docAfter.objects[groupId]).toBeUndefined();
    expect(useEditorStore.getState().selectedObjectIds).toEqual([rectId, textId]);

    const rectAfter = docAfter.objects[rectId]!;
    expect(rectAfter.transform.scale?.x).toBeCloseTo(2);
    expect(rectAfter.transform.rotationDeg).toBeCloseTo(90);
    expect(rectAfter.opacity).toBeCloseTo(0.5);
  });

  it('blocks ungrouping when the group itself has animations and supports undo/redo + archive round-trip', async () => {
    const { sceneId, rectId, textId } = setupTwoVisualObjects();
    useProjectStore.getState().dispatch({
      type: 'groupObjects',
      sceneId,
      objectIds: [rectId, textId],
    });
    const groupId = findGroupIdByName('Group 1');

    const { dispatch } = useProjectStore.getState();
    togglePropertyKeyframe(
      useProjectStore.getState().document!,
      sceneId,
      useProjectStore.getState().document!.objects[groupId]!,
      'rotation',
      0,
      0,
      dispatch
    );
    togglePropertyKeyframe(
      useProjectStore.getState().document!,
      sceneId,
      useProjectStore.getState().document!.objects[groupId]!,
      'rotation',
      90,
      1000,
      dispatch
    );

    const state500 = evaluateSceneVisualState(useProjectStore.getState().document!, sceneId, 500);
    expect(state500[groupId]).toBeDefined();

    const ungroupRes = useProjectStore.getState().dispatch({
      type: 'ungroupObject',
      groupId,
    });
    expect(ungroupRes.ok).toBe(false);
    if (!ungroupRes.ok) {
      expect(ungroupRes.diagnostics[0]?.code).toBe('GROUP_HAS_ANIMATIONS');
    }
    expect(useProjectStore.getState().document!.objects[groupId]).toBeDefined();

    // Undo / Redo grouping check on a fresh project without animations
    const { sceneId: s2, rectId: rA, textId: rB } = setupTwoVisualObjects();
    useProjectStore.getState().dispatch({
      type: 'groupObjects',
      sceneId: s2,
      objectIds: [rA, rB],
    });
    const g2Id = findGroupIdByName('Group 1');
    expect(useProjectStore.getState().document!.objects[g2Id]?.kind).toBe('group');
    useProjectStore.getState().undo();
    expect(useProjectStore.getState().document!.objects[g2Id]).toBeUndefined();
    useProjectStore.getState().redo();
    expect(useProjectStore.getState().document!.objects[g2Id]?.kind).toBe('group');

    // Archive export + import round-trip
    const repo = new MemoryBlobRepository();
    const archive = await exportCanopyProjectArchive(useProjectStore.getState().document!, repo);
    const targetRepo = new MemoryBlobRepository();
    const imported = await importCanopyProjectArchive(archive, targetRepo);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.document.objects[g2Id]?.kind).toBe('group');
    }
  });

  it('allows Tap/Click interaction rules to target a group object', () => {
    const { sceneId, rectId, textId } = setupTwoVisualObjects();
    useProjectStore.getState().dispatch({
      type: 'groupObjects',
      sceneId,
      objectIds: [rectId, textId],
    });
    const groupId = findGroupIdByName('Group 1');

    const ruleId = asId<'rule'>(createId('rule'));
    const ruleRes = useProjectStore.getState().dispatch({
      type: 'addRule',
      rule: {
        id: ruleId,
        sceneId,
        name: 'Tap Group',
        enabled: true,
        trigger: { kind: 'objectTapped', objectId: groupId },
        then: [],
        otherwise: [],
        priority: 0,
        execution: 'everyEvent',
      },
    });
    expect(ruleRes.ok).toBe(true);
    const doc = useProjectStore.getState().document!;
    const rows = buildTimelineRows(doc, sceneId, { [groupId]: true });
    const groupRow = rows.find((r): r is TimelineLayerRow => r.kind === 'layer' && r.objectId === groupId)!;
    expect(groupRow.children.some((c) => c.kind === 'interaction' && c.label.includes('Tap Group'))).toBe(true);
  });
});
