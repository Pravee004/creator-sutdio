// @vitest-environment jsdom
import { describe, expect, it, beforeEach } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import { createNumberWorkshopProject } from '../../../domain/fixtures';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { evaluateSceneVisualState } from '../../../engines/actions';
import { getObjectLocalActions } from '../../../engines/timeline';
import { SceneCanvas } from '../SceneCanvas';
import type { SceneObject } from '../../../domain/models';

function getPrimaryCharacter(doc: ReturnType<typeof createNumberWorkshopProject>): SceneObject {
  const sceneId = doc.sceneOrder[0]!;
  return Object.values(doc.objects).find(
    (o): o is SceneObject => Boolean(o && o.sceneId === sceneId && o.kind === 'character')
  )!;
}

function getPropertyTrack(objectId: SceneObject['id'], prop: string) {
  const doc = useProjectStore.getState().document!;
  const sceneId = doc.sceneOrder[0]!;
  const actions = getObjectLocalActions(doc, sceneId, objectId);
  const propAction = actions.find((a) => a.name.startsWith('Property:'));
  return propAction?.channelTracks.find((c) => c.property === prop);
}

describe('Direct Canvas Transform Keyframing & Global Animation Adjustment', () => {
  beforeEach(() => {
    if (typeof globalThis.ResizeObserver === 'undefined') {
      globalThis.ResizeObserver = class ResizeObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
      } as unknown as typeof ResizeObserver;
    }
    if (typeof globalThis.PointerEvent === 'undefined') {
      globalThis.PointerEvent = window.MouseEvent as unknown as typeof PointerEvent;
    }
    const doc = createNumberWorkshopProject();
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(doc.sceneOrder[0]!);
    useEditorStore.getState().setPlayheadMs(0);
    useEditorStore.getState().setAutoKeyframe(false);
    useEditorStore.getState().setScaleLinked(true);
    useEditorStore.getState().setDimLinked(false);
    useEditorStore.getState().selectAction(null);
    useEditorStore.getState().selectObjects([]);
    useEditorStore.getState().clearTransientTransforms();
  });

  it('creates Position, Scale, Width/Height, and Rotation keyframes via direct canvas handles when Auto-keyframe is ON', () => {
    const doc = useProjectStore.getState().document!;
    const sceneId = doc.sceneOrder[0]!;
    const ruby = getPrimaryCharacter(doc);
    useEditorStore.getState().selectObjects([ruby.id]);
    useEditorStore.getState().setAutoKeyframe(true);
    useEditorStore.getState().setPlayheadMs(2000);

    const { container } = render(<SceneCanvas />);

    // 1. Move object on canvas
    const objGroup = container.querySelector('.cs-canvas-obj')!;
    act(() => {
      fireEvent.pointerDown(objGroup, { clientX: 100, clientY: 100 });
      fireEvent.pointerMove(window, { clientX: 180, clientY: 140 });
      fireEvent.pointerUp(window);
    });

    const posTrack = getPropertyTrack(ruby.id, 'position');
    expect(posTrack?.keyframes.length).toBe(2);
    expect(posTrack?.keyframes.map((k) => k.timeMs)).toEqual([0, 2000]);

    // 2. Corner resize (se) -> creates Scale keyframe without creating Width/Height keyframes
    const seHandle = container.querySelector('[data-handle="se"]')!;
    act(() => {
      fireEvent.pointerDown(seHandle, { clientX: 200, clientY: 200 });
      fireEvent.pointerMove(window, { clientX: 260, clientY: 260 });
      fireEvent.pointerUp(window);
    });

    const scaleTrack = getPropertyTrack(ruby.id, 'scale');
    expect(scaleTrack?.keyframes.length).toBe(2);
    expect(scaleTrack?.keyframes.map((k) => k.timeMs)).toEqual([0, 2000]);
    expect(getPropertyTrack(ruby.id, 'width')).toBeUndefined();
    expect(getPropertyTrack(ruby.id, 'height')).toBeUndefined();

    // 3. Rotate handle -> creates Rotation keyframe
    const rotateHandle = container.querySelector('[data-handle="rotate"]')!;
    act(() => {
      fireEvent.pointerDown(rotateHandle, { clientX: 100, clientY: 0 });
      fireEvent.pointerMove(window, { clientX: 200, clientY: 100 });
      fireEvent.pointerUp(window);
    });

    const rotTrack = getPropertyTrack(ruby.id, 'rotation');
    expect(rotTrack?.keyframes.length).toBe(2);
    expect(rotTrack?.keyframes.map((k) => k.timeMs)).toEqual([0, 2000]);

    // 4. Simultaneous evaluation at midpoint (1000ms)
    const mid = evaluateSceneVisualState(useProjectStore.getState().document!, sceneId, 1000)[ruby.id]!;
    expect(mid.transform.position.x).not.toBe(ruby.transform.position.x);
    expect(mid.transform.scale?.x).toBeGreaterThan(1);
    expect(mid.transform.rotationDeg).not.toBe(ruby.transform.rotationDeg);
  });

  it('creates Width/Height keyframes on edge handle resize when no Scale track exists', () => {
    const doc = useProjectStore.getState().document!;
    const ruby = getPrimaryCharacter(doc);
    useEditorStore.getState().selectObjects([ruby.id]);
    useEditorStore.getState().setAutoKeyframe(true);
    useEditorStore.getState().setPlayheadMs(1500);

    const { container } = render(<SceneCanvas />);

    const eHandle = container.querySelector('[data-handle="e"]')!;
    act(() => {
      fireEvent.pointerDown(eHandle, { clientX: 200, clientY: 150 });
      fireEvent.pointerMove(window, { clientX: 250, clientY: 150 });
      fireEvent.pointerUp(window);
    });

    const widthTrack = getPropertyTrack(ruby.id, 'width');
    expect(widthTrack?.keyframes.length).toBe(2);
    expect(widthTrack?.keyframes.map((k) => k.timeMs)).toEqual([0, 1500]);
    expect(getPropertyTrack(ruby.id, 'scale')).toBeUndefined();
    expect(getPropertyTrack(ruby.id, 'position')).toBeUndefined();
  });

  it('cancels canvas drag/resize/rotate on Escape without creating keyframes or undo entries', () => {
    const doc = useProjectStore.getState().document!;
    const ruby = getPrimaryCharacter(doc);
    useEditorStore.getState().selectObjects([ruby.id]);
    useEditorStore.getState().setAutoKeyframe(true);
    useEditorStore.getState().setPlayheadMs(1000);
    const initialUndoCount = useProjectStore.getState().undoStack.length;

    const { container } = render(<SceneCanvas />);
    const objGroup = container.querySelector('.cs-canvas-obj')!;
    act(() => {
      fireEvent.pointerDown(objGroup, { clientX: 100, clientY: 100 });
      fireEvent.pointerMove(window, { clientX: 220, clientY: 180 });
      fireEvent.keyDown(window, { key: 'Escape' });
      fireEvent.pointerUp(window);
    });

    expect(getPropertyTrack(ruby.id, 'position')).toBeUndefined();
    expect(useProjectStore.getState().undoStack.length).toBe(initialUndoCount);
  });

  it('adjusts all existing Position, Scale, and Rotation keyframes globally when Auto-keyframe is OFF, and supports atomic Undo', () => {
    const doc = useProjectStore.getState().document!;
    const ruby = getPrimaryCharacter(doc);
    useEditorStore.getState().selectObjects([ruby.id]);

    // Seed animated Position (with cubic spatial handle), Scale, and Rotation tracks
    useProjectStore.getState().dispatch({
      type: 'addAction',
      action: {
        id: 'actn_global_test' as never,
        sceneId: doc.sceneOrder[0]!,
        name: 'Property: Keyframes',
        enabled: true,
        target: { kind: 'object', objectId: ruby.id },
        schedule: {
          kind: 'objectTime',
          ownerObjectId: ruby.id,
          timing: { kind: 'range', range: { startMs: 0, endMs: 4000 }, easing: 'linear' },
        },
        channelTracks: [
          {
            id: 'ch_pos',
            property: 'position',
            keyframes: [
              {
                id: 'k_p0' as never,
                timeMs: 0,
                value: JSON.stringify({ x: 100, y: 100 }),
                easingToNext: 'linear',
                spatial: { outgoingSegmentMode: 'cubic', outgoing: { x: 40, y: -60 } },
              },
              {
                id: 'k_p2' as never,
                timeMs: 2000,
                value: JSON.stringify({ x: 300, y: 200 }),
                easingToNext: 'linear',
                spatial: { incoming: { x: -40, y: -60 } },
              },
              {
                id: 'k_p4' as never,
                timeMs: 4000,
                value: JSON.stringify({ x: 500, y: 100 }),
                easingToNext: 'linear',
              },
            ],
          },
          {
            id: 'ch_scale',
            property: 'scale',
            keyframes: [
              { id: 'k_s0' as never, timeMs: 0, value: JSON.stringify({ x: 1, y: 1 }), easingToNext: 'linear' },
              { id: 'k_s4' as never, timeMs: 4000, value: JSON.stringify({ x: 2, y: 2 }), easingToNext: 'linear' },
            ],
          },
          {
            id: 'ch_rot',
            property: 'rotation',
            keyframes: [
              { id: 'k_r0' as never, timeMs: 0, value: 0, easingToNext: 'linear' },
              { id: 'k_r4' as never, timeMs: 4000, value: 360, easingToNext: 'linear' },
            ],
          },
        ],
        endBehavior: 'hold',
        category: 'appearance',
        spec: { type: 'changeOpacity', opacity: 1, transition: { kind: 'instant' } },
      },
    });

    // Auto-keyframe is OFF, playhead is at 2000ms (directly on a keyframe!)
    useEditorStore.getState().setAutoKeyframe(false);
    useEditorStore.getState().setPlayheadMs(2000);

    const { container } = render(<SceneCanvas />);

    // Move object on canvas
    const objGroup = container.querySelector('.cs-canvas-obj')!;
    act(() => {
      fireEvent.pointerDown(objGroup, { clientX: 300, clientY: 200 });
      fireEvent.pointerMove(window, { clientX: 350, clientY: 220 });
      fireEvent.pointerUp(window);
    });

    const posTrack = getPropertyTrack(ruby.id, 'position')!;
    expect(posTrack.keyframes.length).toBe(3);
    expect(posTrack.keyframes.map((k) => k.timeMs)).toEqual([0, 2000, 4000]);
    const p0 = JSON.parse(String(posTrack.keyframes[0]!.value));
    const p2 = JSON.parse(String(posTrack.keyframes[1]!.value));
    const p4 = JSON.parse(String(posTrack.keyframes[2]!.value));
    // Relative differences preserved: +200/+100 and +200/-100
    expect(p2.x - p0.x).toBe(200);
    expect(p2.y - p0.y).toBe(100);
    expect(p4.x - p2.x).toBe(200);
    expect(p4.y - p2.y).toBe(-100);
    // Bezier spatial handle preserved
    expect(posTrack.keyframes[0]!.spatial?.outgoing).toEqual({ x: 40, y: -60 });

    // Undo restores original 0s keyframe in 1 step
    act(() => {
      useProjectStore.getState().undo();
    });
    const posTrackAfterUndo = getPropertyTrack(ruby.id, 'position')!;
    expect(JSON.parse(String(posTrackAfterUndo.keyframes[0]!.value))).toEqual({ x: 100, y: 100 });

    // 2. Scale & Rotate globally with Auto-keyframe OFF
    const seHandle = container.querySelector('[data-handle="se"]')!;
    act(() => {
      fireEvent.pointerDown(seHandle, { clientX: 200, clientY: 200 });
      fireEvent.pointerMove(window, { clientX: 250, clientY: 250 });
      fireEvent.pointerUp(window);
    });
    const scaleTrack = getPropertyTrack(ruby.id, 'scale')!;
    expect(scaleTrack.keyframes.length).toBe(2);
    expect(scaleTrack.keyframes.map((k) => k.timeMs)).toEqual([0, 4000]);
    const s0 = JSON.parse(String(scaleTrack.keyframes[0]!.value));
    const s4 = JSON.parse(String(scaleTrack.keyframes[1]!.value));
    expect(s4.x / s0.x).toBeCloseTo(2, 2);

    const rotateHandle = container.querySelector('[data-handle="rotate"]')!;
    act(() => {
      fireEvent.pointerDown(rotateHandle, { clientX: 300, clientY: 0 });
      fireEvent.pointerMove(window, { clientX: 400, clientY: 100 });
      fireEvent.pointerUp(window);
    });
    const rotTrack = getPropertyTrack(ruby.id, 'rotation')!;
    expect(rotTrack.keyframes.length).toBe(2);
    expect(rotTrack.keyframes.map((k) => k.timeMs)).toEqual([0, 4000]);
    expect(Number(rotTrack.keyframes[1]!.value) - Number(rotTrack.keyframes[0]!.value)).toBeCloseTo(360, 1);
  });

  it('does not create tracks or keyframes when Auto-keyframe is OFF and object has no keyframes', () => {
    const doc = useProjectStore.getState().document!;
    const ruby = getPrimaryCharacter(doc);
    useEditorStore.getState().selectObjects([ruby.id]);
    useEditorStore.getState().setAutoKeyframe(false);
    useEditorStore.getState().setPlayheadMs(1200);

    const { container } = render(<SceneCanvas />);
    const objGroup = container.querySelector('.cs-canvas-obj')!;
    act(() => {
      fireEvent.pointerDown(objGroup, { clientX: 100, clientY: 100 });
      fireEvent.pointerMove(window, { clientX: 160, clientY: 130 });
      fireEvent.pointerUp(window);
    });

    expect(getPropertyTrack(ruby.id, 'position')).toBeUndefined();
    const updated = useProjectStore.getState().document!.objects[ruby.id]!;
    expect(updated.transform.position.x).not.toBe(ruby.transform.position.x);
  });
});
