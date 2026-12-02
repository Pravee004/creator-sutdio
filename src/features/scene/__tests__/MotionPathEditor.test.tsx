// @vitest-environment jsdom
import { describe, expect, it, beforeEach } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { createNumberWorkshopProject } from '../../../domain/fixtures';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { evaluateSceneVisualState } from '../../../engines/actions';
import {
  constrainSmoothOpposite,
  defaultChordHandles,
  evaluateSpatialSegment,
  sampleProgressionMarks,
  splitCubicDeCasteljau,
} from '../motionPathGeometry';
import { MotionPathOverlay } from '../MotionPathOverlay';
import { MotionPathControls } from '../MotionPathControls';
import { togglePropertyKeyframe } from '../panels/propertyKeyframeAdapter';
import type { Keyframe, SceneObject } from '../../../domain/models';

describe('10 — Motion Path Editor', () => {
  beforeEach(() => {
    const doc = createNumberWorkshopProject();
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(doc.sceneOrder[0]!);
    useEditorStore.getState().setPlayheadMs(0);
    useEditorStore.getState().setShowMotionPath(true);
    useEditorStore.getState().setMotionPathEditMode(false);
    useEditorStore.getState().setSelectedKeys([]);
  });

  it('evaluates straight, cubic Bézier, Hold/Step, De Casteljau split, and smooth tangent constraints without NaN', () => {
    const k1: Keyframe<string> = {
      id: 'k1' as Keyframe<string>['id'],
      timeMs: 0,
      value: JSON.stringify({ x: 100, y: 200 }),
      easingToNext: 'linear',
    };
    const k2: Keyframe<string> = {
      id: 'k2' as Keyframe<string>['id'],
      timeMs: 2000,
      value: JSON.stringify({ x: 500, y: 200 }),
      easingToNext: 'linear',
    };

    // Straight midpoint
    expect(evaluateSpatialSegment(k1, k2, 0.5)).toEqual({ x: 300, y: 200 });

    // Hold/Step stays at P0 until u >= 1
    const kHold: Keyframe<string> = { ...k1, easingToNext: 'hold' };
    expect(evaluateSpatialSegment(kHold, k2, 0.9)).toEqual({ x: 100, y: 200 });
    expect(evaluateSpatialSegment(kHold, k2, 1)).toEqual({ x: 500, y: 200 });

    // Default chord handles preserve straight line in cubic mode
    const chord = defaultChordHandles({ x: 100, y: 200 }, { x: 500, y: 200 });
    const c1: Keyframe<string> = {
      ...k1,
      spatial: { outgoingSegmentMode: 'cubic', outgoing: chord.outgoing },
    };
    const c2: Keyframe<string> = {
      ...k2,
      spatial: { incoming: chord.incoming },
    };
    expect(evaluateSpatialSegment(c1, c2, 0.5).x).toBeCloseTo(300, 3);
    expect(evaluateSpatialSegment(c1, c2, 0.5).y).toBeCloseTo(200, 3);

    // Curved arc + De Casteljau split preserves curve geometry
    const curved1: Keyframe<string> = {
      ...k1,
      spatial: { outgoingSegmentMode: 'cubic', outgoing: { x: 0, y: -150 } },
    };
    const curved2: Keyframe<string> = {
      ...k2,
      spatial: { incoming: { x: 0, y: -150 } },
    };
    const origMid = evaluateSpatialSegment(curved1, curved2, 0.5);
    const split = splitCubicDeCasteljau(
      { x: 100, y: 200 },
      { x: 0, y: -150 },
      { x: 0, y: -150 },
      { x: 500, y: 200 },
      0.5
    );
    expect(split.midPoint.x).toBeCloseTo(origMid.x, 3);
    expect(split.midPoint.y).toBeCloseTo(origMid.y, 3);

    // Smooth tangent constraint + zero-length safety
    const opp = constrainSmoothOpposite({ x: 60, y: 0 }, { x: 0, y: 30 });
    expect(opp.x).toBeCloseTo(-30, 3);
    expect(opp.y).toBeCloseTo(0, 3);
    expect(constrainSmoothOpposite({ x: 0, y: 0 }, { x: 10, y: 20 })).toEqual({ x: 10, y: 20 });

    // Progression marks sample temporal easing
    const marks = sampleProgressionMarks(curved1, curved2, 10);
    expect(marks).toHaveLength(9);
  });

  it('renders canvas MotionPathOverlay for Position keyframes, supports Curve toggle, Add/Delete point, and undo', () => {
    const store = useProjectStore.getState();
    const doc = store.document!;
    const sceneId = doc.sceneOrder[0]!;
    const ruby = Object.values(doc.objects).find(
      (o): o is SceneObject => Boolean(o && o.sceneId === sceneId && o.kind === 'character')
    )!;
    // Remove pre-existing fixture motion actions on ruby to isolate Position path
    for (const actn of Object.values(doc.actions)) {
      if (actn?.target.kind === 'object' && actn.target.objectId === ruby.id) {
        store.dispatch({ type: 'deleteAction', actionId: actn.id });
      }
    }

    useEditorStore.getState().selectObjects([ruby.id]);

    // Add 2 Position keys (0s & 2s)
    let cur = useProjectStore.getState().document!;
    togglePropertyKeyframe(cur, sceneId, ruby, 'position', JSON.stringify({ x: 200, y: 400 }), 0, store.dispatch);
    cur = useProjectStore.getState().document!;
    togglePropertyKeyframe(cur, sceneId, cur.objects[ruby.id]!, 'position', JSON.stringify({ x: 800, y: 400 }), 2000, store.dispatch);

    const { container } = render(
      <>
        <svg>
          <MotionPathOverlay zoom={0.5} />
        </svg>
        <MotionPathControls object={useProjectStore.getState().document!.objects[ruby.id]!} />
      </>
    );

    expect(container.querySelector('.cs-motion-path-overlay')).toBeInTheDocument();
    expect(container.querySelectorAll('.cs-motion-path-overlay__point')).toHaveLength(2);
    expect(container.querySelectorAll('.cs-motion-path-overlay__mark').length).toBeGreaterThan(0);

    // Switch segment to Curve
    fireEvent.click(screen.getByRole('button', { name: 'Curve motion path segment' }));
    const pathEl = container.querySelector('.cs-motion-path-overlay__segment');
    expect(pathEl?.getAttribute('d')).toContain(' C ');

    // Add waypoint at 1s
    act(() => {
      useEditorStore.getState().setPlayheadMs(1000);
    });
    fireEvent.click(screen.getByRole('button', { name: 'Add motion path point' }));
    expect(container.querySelectorAll('.cs-motion-path-overlay__point')).toHaveLength(3);

    // Evaluate at 1s matches waypoint
    cur = useProjectStore.getState().document!;
    expect(evaluateSceneVisualState(cur, sceneId, 1000)[ruby.id]!.transform.position.x).toBeCloseTo(500, 1);

    // Undo restores 2-point path
    act(() => {
      store.undo();
    });
    expect(container.querySelectorAll('.cs-motion-path-overlay__point')).toHaveLength(2);
  });
});
