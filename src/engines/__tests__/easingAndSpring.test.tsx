// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  BEZIER_PRESETS,
  SPRING_PRESETS,
  evaluateEasing,
  getEasingLabel,
  getSpringSettleError,
  normalizeEasing,
  solveCubicBezier,
} from '../easing';
import { evaluatePairTrack, evaluateScalarTrack, evaluateSceneVisualState } from '../actions';
import { sampleProgressionMarks } from '../../features/scene/motionPathGeometry';
import { EasingEditorPopover } from '../../features/scene/panels/EasingEditorPopover';
import type { Keyframe } from '../../domain/models';
import { createId } from '../../domain/ids';
import { createNumberWorkshopProject } from '../../domain/fixtures';

describe('Easing & Spring Evaluator (Phase 11)', () => {
  it('evaluates Hold and Linear accurately', () => {
    expect(evaluateEasing('hold', 0)).toBe(0);
    expect(evaluateEasing('hold', 0.5)).toBe(0);
    expect(evaluateEasing('hold', 0.999)).toBe(0);
    expect(evaluateEasing('hold', 1)).toBe(1);

    expect(evaluateEasing('linear', 0)).toBe(0);
    expect(evaluateEasing('linear', 0.25)).toBeCloseTo(0.25, 5);
    expect(evaluateEasing('linear', 0.75)).toBeCloseTo(0.75, 5);
    expect(evaluateEasing('linear', 1)).toBe(1);
  });

  it('evaluates all 6 Bézier presets including overshoot and undershoot', () => {
    for (const preset of BEZIER_PRESETS) {
      expect(evaluateEasing(preset.id as never, 0)).toBe(0);
      expect(evaluateEasing(preset.id as never, 1)).toBe(1);
      const mid = evaluateEasing(preset.id as never, 0.5);
      expect(Number.isFinite(mid)).toBe(true);
    }

    // easeInBack dips below 0 early; easeOutBack overshoots above 1 late
    expect(evaluateEasing('easeInBack', 0.2)).toBeLessThan(0);
    expect(evaluateEasing('easeOutBack', 0.75)).toBeGreaterThan(1);
    expect(evaluateEasing('easeInOutBack', 0.15)).toBeLessThan(0);
    expect(evaluateEasing('easeInOutBack', 0.85)).toBeGreaterThan(1);
  });

  it('handles custom Bézier with extreme overshoot/negative Y and near-flat derivatives', () => {
    // Near-flat derivative near x=0.5: (0.05, 0.5, 0.95, 0.5)
    const flatMid = solveCubicBezier(0.05, 0.5, 0.95, 0.5, 0.5);
    expect(flatMid).toBeCloseTo(0.5, 3);

    // Extreme overshoot y1=-2, y2=3
    const early = solveCubicBezier(0.2, -2, 0.8, 3, 0.2);
    const late = solveCubicBezier(0.2, -2, 0.8, 3, 0.8);
    expect(early).toBeLessThan(0);
    expect(late).toBeGreaterThan(1);
  });

  it('evaluates all 4 Spring presets with exact 0 and 1 endpoints for short and long durations', () => {
    for (const preset of SPRING_PRESETS) {
      for (const dur of [0.2, 0.5, 3.0]) {
        const ref = {
          kind: 'spring' as const,
          presetId: preset.id,
          mass: preset.mass,
          stiffness: preset.stiffness,
          damping: preset.damping,
          initialVelocity: preset.initialVelocity,
          policy: 'fixed-duration-v1' as const,
        };
        expect(evaluateEasing(ref, 0, dur)).toBe(0);
        expect(evaluateEasing(ref, 1, dur)).toBe(1);
        const mid = evaluateEasing(ref, 0.5, dur);
        expect(Number.isFinite(mid)).toBe(true);
      }
    }

    // Bouncy spring overshoots > 1 on a 1.0s segment
    const bouncy = SPRING_PRESETS.find((p) => p.id === 'bouncy')!;
    const bouncyRef = {
      kind: 'spring' as const,
      presetId: bouncy.id,
      mass: bouncy.mass,
      stiffness: bouncy.stiffness,
      damping: bouncy.damping,
      initialVelocity: bouncy.initialVelocity,
      policy: 'fixed-duration-v1' as const,
    };
    const samples = [0.2, 0.3, 0.4, 0.5].map((p) => evaluateEasing(bouncyRef, p, 1.0));
    expect(Math.max(...samples)).toBeGreaterThan(1);
  });

  it('evaluates underdamped, critically damped, and overdamped spring regimes and settle error', () => {
    const under = {
      kind: 'spring' as const,
      mass: 1,
      stiffness: 200,
      damping: 5,
      initialVelocity: 0,
      policy: 'fixed-duration-v1' as const,
    };
    const critical = {
      kind: 'spring' as const,
      mass: 1,
      stiffness: 100,
      damping: 20, // 2 * sqrt(100 * 1) = 20
      initialVelocity: 0,
      policy: 'fixed-duration-v1' as const,
    };
    const over = {
      kind: 'spring' as const,
      mass: 1,
      stiffness: 100,
      damping: 40,
      initialVelocity: 0,
      policy: 'fixed-duration-v1' as const,
    };

    for (const cfg of [under, critical, over]) {
      expect(evaluateEasing(cfg, 0, 1)).toBe(0);
      expect(evaluateEasing(cfg, 1, 1)).toBe(1);
      expect(Number.isFinite(evaluateEasing(cfg, 0.4, 1))).toBe(true);
    }

    expect(getSpringSettleError(under, 0.2)).toBeGreaterThan(0.05);
    expect(getSpringSettleError(critical, 2.0)).toBeLessThan(0.05);
  });

  it('normalizes legacy strings and formats human-readable labels', () => {
    expect(normalizeEasing(undefined)).toEqual({ kind: 'linear' });
    expect(normalizeEasing('easeOutBack')).toMatchObject({
      kind: 'bezier',
      presetId: 'easeOutBack',
    });
    expect(getEasingLabel('easeInOut')).toBe('Ease in and out');
    expect(
      getEasingLabel({
        kind: 'spring',
        presetId: 'snappy',
        mass: 1,
        stiffness: 300,
        damping: 20,
        initialVelocity: 0,
        policy: 'fixed-duration-v1',
      })
    ).toBe('Spring · Snappy');
  });

  it('updates motion path progression marks with easing without changing path endpoints', () => {
    const k0: Keyframe<number | string> = {
      id: createId('key'),
      timeMs: 0,
      value: JSON.stringify({ x: 0, y: 0 }),
      easingToNext: 'linear',
    };
    const k1: Keyframe<number | string> = {
      id: createId('key'),
      timeMs: 1000,
      value: JSON.stringify({ x: 100, y: 0 }),
      easingToNext: 'linear',
    };
    const linearMarks = sampleProgressionMarks(k0, k1, 5);
    const easeInMarks = sampleProgressionMarks({ ...k0, easingToNext: 'easeIn' }, k1, 5);

    expect(linearMarks[0]!.x).toBeCloseTo(20, 1);
    expect(easeInMarks[0]!.x).toBeLessThan(linearMarks[0]!.x);
  });

  it('clamps opacity to [0,1] while preserving position overshoot during evaluation', () => {
    const posKeys: Keyframe<number | string>[] = [
      {
        id: createId('key'),
        timeMs: 0,
        value: JSON.stringify({ x: 0, y: 0 }),
        easingToNext: 'easeOutBack',
      },
      {
        id: createId('key'),
        timeMs: 1000,
        value: JSON.stringify({ x: 100, y: 0 }),
        easingToNext: 'linear',
      },
    ];
    const posMid = evaluatePairTrack(posKeys, 750);
    expect(posMid?.x).toBeGreaterThan(100);

    const doc = createNumberWorkshopProject();
    const sceneId = doc.sceneOrder[0]!;
    const objId = Object.values(doc.objects).find((o) => o && o.sceneId === sceneId)!.id;
    const actId = createId<'action'>('act');
    doc.actions[actId] = {
      id: actId,
      sceneId,
      name: 'Property: Overshoot Opacity',
      enabled: true,
      category: 'motion',
      target: { kind: 'object', objectId: objId },
      schedule: {
        kind: 'sceneTime',
        timing: { kind: 'range', range: { startMs: 0, endMs: 1000 }, easing: 'linear' },
      },
      endBehavior: 'hold',
      spec: {
        type: 'move',
        destination: { kind: 'point', position: { x: 100, y: 0 } },
      },
      channelTracks: [
        {
          id: 'ch_opacity',
          property: 'opacity',
          keyframes: [
            { id: createId('key'), timeMs: 0, value: 0, easingToNext: 'easeOutBack' },
            { id: createId('key'), timeMs: 1000, value: 1, easingToNext: 'linear' },
          ],
        },
      ],
    };

    const evaluated = evaluateSceneVisualState(doc, sceneId, 750)[objId]!;
    expect(evaluated.opacity).toBeLessThanOrEqual(1);
    expect(evaluated.opacity).toBeGreaterThanOrEqual(0);
    expect(evaluateScalarTrack(doc.actions[actId]!.channelTracks[0]!.keyframes, 750)).toBeGreaterThan(1);
  });

  it('supports Curve inputs, Spring presets, Reset, and Hold-only Pose lock in EasingEditorPopover', () => {
    const onChange = vi.fn();
    const anchor = document.createElement('button');
    document.body.appendChild(anchor);

    const { rerender } = render(
      <EasingEditorPopover
        open={true}
        anchorEl={anchor}
        value="easeInOut"
        durationSeconds={0.5}
        onClose={() => {}}
        onChange={onChange}
      />
    );

    const x1Input = screen.getByLabelText('X1') as HTMLInputElement;
    fireEvent.change(x1Input, { target: { value: '0.25' } });
    fireEvent.blur(x1Input);
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ kind: 'bezier', x1: 0.25 })
    );

    // Switch to Spring tab
    fireEvent.click(screen.getByRole('radio', { name: 'Spring' }));
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ kind: 'spring', policy: 'fixed-duration-v1' })
    );

    // Select Gentle preset
    const select = screen.getByLabelText('Easing preset') as HTMLSelectElement;
    fireEvent.change(select, { target: { value: 'gentle' } });
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({
        kind: 'spring',
        presetId: 'gentle',
        mass: 1,
        stiffness: 120,
        damping: 22,
        initialVelocity: 0,
      })
    );

    // Hold-only mode for Pose channel
    rerender(
      <EasingEditorPopover
        open={true}
        anchorEl={anchor}
        value="hold"
        disabledHoldOnly={true}
        onClose={() => {}}
        onChange={onChange}
      />
    );
    expect(screen.getByText(/Hold\/Step interpolation/i)).toBeTruthy();
    expect((screen.getByLabelText('Easing preset') as HTMLSelectElement).disabled).toBe(true);
    anchor.remove();
  });
});
