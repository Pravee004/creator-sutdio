// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { createBlankProject } from '../../../domain/fixtures';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { SceneCanvas } from '../SceneCanvas';
import { Tooltip } from '../../../components/ui/Tooltip';
import {
  DEFAULT_CANVAS_TOOLBAR_TOOLS,
  LocalStoragePreferencesRepository,
} from '../../../adapters/storage/indexedDbRepo';
import { asId, createId } from '../../../domain/ids';
import type { ObjectId, SceneId } from '../../../domain/models';

if (typeof globalThis.PointerEvent === 'undefined') {
  globalThis.PointerEvent = window.MouseEvent as unknown as typeof PointerEvent;
}

if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

function addShape(sceneId: SceneId, name: string, x = 200, y = 150, w = 220, h = 80): ObjectId {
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

function addText(sceneId: SceneId, name: string, text: string, x = 240, y = 170): ObjectId {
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

describe('Canvas Toolbar Customization, Tooltips, and Group Dragging', () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => { store.set(k, String(v)); },
      removeItem: (k: string) => { store.delete(k); },
      clear: () => { store.clear(); },
      key: (i: number) => Array.from(store.keys())[i] ?? null,
      get length() { return store.size; },
    });
    useEditorStore.getState().updatePreferences({
      canvasToolbarTools: [...DEFAULT_CANVAS_TOOLBAR_TOOLS],
      gridVisible: false,
    });
    useEditorStore.getState().setMode('scene');
    useEditorStore.getState().setTimelinePlaying(false);
    useEditorStore.getState().selectObjects([]);
    useEditorStore.getState().setEditingGroupId(null);
    useEditorStore.getState().setAutoKeyframe(false);
    useEditorStore.getState().setPlayheadMs(0);
    useEditorStore.getState().setViewport({ x: 0, y: 0, zoom: 1 });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows simplified default canvas toolbar without motion-path controls and supports Customize toolbar persistence', () => {
    const blank = createBlankProject('Toolbar Test');
    const sceneId = blank.sceneOrder[0]!;
    useProjectStore.getState().openProject(blank);
    useEditorStore.getState().setActiveScene(sceneId);
    const rectId = addShape(sceneId, 'Rect');
    useEditorStore.getState().selectObjects([rectId]);

    render(<SceneCanvas />);

    // Default 6 tools present
    expect(screen.getByRole('button', { name: 'Duplicate selected' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Group selected' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Ungroup selected' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Flip Horizontal' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Flip Vertical' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Delete selected' })).toBeInTheDocument();

    // Motion-specific & optional tools hidden by default
    expect(screen.queryByRole('button', { name: /motion path/i })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Align Left' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Bring to Front' })).toBeNull();

    // Open Customize toolbar popover
    fireEvent.click(screen.getByRole('button', { name: 'Customize toolbar' }));
    expect(screen.getByRole('dialog', { name: 'Customize toolbar' })).toBeInTheDocument();

    // Enable Alignment and Bring to Front
    fireEvent.click(screen.getByLabelText('Alignment'));
    fireEvent.click(screen.getByLabelText('Bring to Front'));

    expect(screen.getByRole('button', { name: 'Align Left' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Bring to Front' })).toBeInTheDocument();

    // Verify persisted in localStorage
    const reloaded = new LocalStoragePreferencesRepository().load();
    expect(reloaded.canvasToolbarTools).toContain('alignment');
    expect(reloaded.canvasToolbarTools).toContain('bringToFront');

    // Reset to default
    fireEvent.click(screen.getByRole('button', { name: /Reset to default/i }));
    expect(screen.queryByRole('button', { name: 'Align Left' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Bring to Front' })).toBeNull();
  });

  it('displays shared Tooltip within 300-500ms, hides immediately on leave, warms adjacent hovers, and avoids native title', () => {
    vi.useFakeTimers();

    render(
      <div>
        <Tooltip label="Duplicate" shortcut="Cmd/Ctrl + D">
          <button type="button" title="Native duplicate" aria-label="Duplicate">
            Dup
          </button>
        </Tooltip>
        <Tooltip label="Group" shortcut="Cmd/Ctrl + G">
          <button type="button" aria-label="Group">
            Grp
          </button>
        </Tooltip>
      </div>
    );

    const dupBtn = screen.getByRole('button', { name: 'Duplicate' });
    const grpBtn = screen.getByRole('button', { name: 'Group' });

    // Native title stripped so no duplicate browser tooltip appears
    expect(dupBtn.getAttribute('title')).toBeNull();

    // Hover Duplicate -> hidden at 200ms, visible by 400ms
    fireEvent.pointerEnter(dupBtn);
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.queryByRole('tooltip')).toBeNull();

    act(() => {
      vi.advanceTimersByTime(200);
    });
    const tt1 = screen.getByRole('tooltip');
    expect(tt1).toHaveTextContent('Duplicate');
    expect(tt1).toHaveTextContent('Cmd/Ctrl + D');

    // Leave Duplicate -> hides immediately
    fireEvent.pointerLeave(dupBtn);
    expect(screen.queryByRole('tooltip')).toBeNull();

    // Move to adjacent Group -> opens almost immediately (<100ms)
    fireEvent.pointerEnter(grpBtn);
    act(() => {
      vi.advanceTimersByTime(60);
    });
    const tt2 = screen.getByRole('tooltip');
    expect(tt2).toHaveTextContent('Group');
    expect(tt2).toHaveTextContent('Cmd/Ctrl + G');

    // Focus support
    fireEvent.pointerLeave(grpBtn);
    fireEvent.focus(dupBtn);
    act(() => {
      vi.advanceTimersByTime(150);
    });
    expect(screen.getByRole('tooltip')).toHaveTextContent('Duplicate');
  });

  it('drags a grouped Rectangle + Text smoothly using parent coordinate space without mutating child local positions, and supports Auto-keyframe ON/OFF', () => {
    const blank = createBlankProject('Group Drag');
    const sceneId = blank.sceneOrder[0]!;
    useProjectStore.getState().openProject(blank);
    useEditorStore.getState().setActiveScene(sceneId);

    const rectId = addShape(sceneId, 'Rectangle', 200, 150, 220, 80);
    const textId = addText(sceneId, 'Play Text', 'Play', 240, 170);

    useProjectStore.getState().dispatch({
      type: 'groupObjects',
      sceneId,
      objectIds: [rectId, textId],
    });
    const doc0 = useProjectStore.getState().document!;
    const groupObj = Object.values(doc0.objects).find((o) => o?.kind === 'group')!;
    const groupId = groupObj.id;
    const origGroupPos = { ...groupObj.transform.position };
    const origRectLocal = { ...doc0.objects[rectId]!.transform.position };
    const origTextLocal = { ...doc0.objects[textId]!.transform.position };

    // Stub getScreenCTM on SVG root so we verify parent CTM inverse is used cleanly
    // even when the group's own <g> moves during transient drag!
    const { container } = render(<SceneCanvas />);
    const svgEl = container.querySelector('svg.cs-canvas-svg') as SVGSVGElement;
    expect(svgEl).toBeTruthy();

    // Simulate clicking the Text child inside the group and dragging diagonally
    const textG = container.querySelector(`[data-object-id="${textId}"]`) as SVGGElement;
    expect(textG).toBeTruthy();

    // Mock artboard rect for clientToWorld fallback in jsdom
    const rectSpy = vi.spyOn(svgEl, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      width: 1920,
      height: 1080,
      right: 1920,
      bottom: 1080,
      toJSON: () => ({}),
    });

    fireEvent.pointerDown(textG, { clientX: 300, clientY: 200 });
    fireEvent.pointerMove(window, { clientX: 420, clientY: 280 });

    // Transient transform updated on group only, not children
    const transients = useEditorStore.getState().transientTransforms;
    expect(transients[groupId]?.position).toEqual({
      x: origGroupPos.x + 120,
      y: origGroupPos.y + 80,
    });
    expect(transients[rectId]).toBeUndefined();
    expect(transients[textId]).toBeUndefined();

    fireEvent.pointerUp(window);

    // Committed as one undoable action; child local positions preserved
    const docAfter = useProjectStore.getState().document!;
    expect(docAfter.objects[groupId]!.transform.position).toEqual({
      x: origGroupPos.x + 120,
      y: origGroupPos.y + 80,
    });
    expect(docAfter.objects[rectId]!.transform.position).toEqual(origRectLocal);
    expect(docAfter.objects[textId]!.transform.position).toEqual(origTextLocal);

    // Now test Auto-keyframe ON at playhead 1000ms
    act(() => {
      useEditorStore.getState().setAutoKeyframe(true);
      useEditorStore.getState().setPlayheadMs(1000);
    });

    fireEvent.pointerDown(textG, { clientX: 420, clientY: 280 });
    fireEvent.pointerMove(window, { clientX: 500, clientY: 320 });
    fireEvent.pointerUp(window);

    const docWithKey = useProjectStore.getState().document!;
    const groupActions = Object.values(docWithKey.actions).filter(
      (a) => a?.target.kind === 'object' && a.target.objectId === groupId
    );
    expect(groupActions.length).toBeGreaterThan(0);
    const posTrack = groupActions[0]!.channelTracks.find((c) => c.property === 'position');
    expect(posTrack?.keyframes.some((k) => k.timeMs === 1000)).toBe(true);

    // No position keyframes created on children
    const childActions = Object.values(docWithKey.actions).filter(
      (a) => a?.target.kind === 'object' && (a.target.objectId === rectId || a.target.objectId === textId)
    );
    expect(childActions).toHaveLength(0);

    rectSpy.mockRestore();
  });
});
