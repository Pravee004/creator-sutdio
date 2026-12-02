import { describe, expect, it } from 'vitest';
import {
  ALL_ANIMATION_PRESETS,
  BASIC_PRESETS,
  CYCLE_PRESETS,
  ENTER_PRESETS,
  EXIT_PRESETS,
  TEXT_ENTER_PRESETS,
  TEXT_EXIT_PRESETS,
  createDefaultStyleSpec,
} from '../animationRegistry';
import { evaluateStyleAnimation, segmentTextUnits } from '../styleEvaluator';
import { solveCubicBezierEasing } from '../actions';
import type { SceneObject, Transform } from '../../domain/models';

const baseTransform: Transform = {
  position: { x: 500, y: 300 },
  size: { width: 280, height: 280 },
  scale: { x: 0.8, y: 0.8 },
  rotationDeg: 20,
  flipX: false,
  flipY: false,
  anchor: { x: 0.5, y: 0.5 },
};

const dummyTextObj: SceneObject = {
  id: 'obj_text' as SceneObject['id'],
  sceneId: 'scene_1' as SceneObject['sceneId'],
  name: 'Title',
  transform: structuredClone(baseTransform),
  opacity: 0.32,
  editorLocked: false,
  editorHidden: false,
  initiallyVisible: true,
  kind: 'text',
  text: 'Hello 🐔 தமிழ்',
  style: {
    fontFamily: 'Inter',
    fontSize: 32,
    fontWeight: 600,
    italic: false,
    underline: false,
    lineHeight: 1.2,
    letterSpacing: 0,
    align: 'center',
    direction: 'auto',
  },
  appearance: { fills: [], strokes: [], effects: [] },
};

function makeTarget() {
  return {
    transform: structuredClone(baseTransform),
    opacity: 0.32,
    offsetX: 0,
    offsetY: 0,
    offsetRotationDeg: 0,
    squashX: 1,
    squashY: 1,
  };
}

describe('Animation Styles Registry & Evaluator', () => {
  it('registers all 111 presets with unique IDs across all 6 categories', () => {
    expect(BASIC_PRESETS).toHaveLength(5);
    expect(ENTER_PRESETS).toHaveLength(12);
    expect(CYCLE_PRESETS).toHaveLength(12);
    expect(EXIT_PRESETS).toHaveLength(12);
    expect(TEXT_ENTER_PRESETS).toHaveLength(35);
    expect(TEXT_EXIT_PRESETS).toHaveLength(35);
    expect(ALL_ANIMATION_PRESETS).toHaveLength(111);

    const uniqueIds = new Set(ALL_ANIMATION_PRESETS.map((p) => p.id));
    expect(uniqueIds.size).toBe(111);
  });

  it('matches exact numeric endpoints for all 5 Basic animations', () => {
    // 1. Position: base X=500, Slide in from left 200 -> 300 at p=0, 500 at p=1
    const posSpec = createDefaultStyleSpec(BASIC_PRESETS[0]!, dummyTextObj);
    const posStart = makeTarget();
    evaluateStyleAnimation(posStart, baseTransform, 0.32, posSpec, 0, 'linear', solveCubicBezierEasing);
    expect(posStart.transform.position.x + posStart.offsetX).toBe(300);
    const posEnd = makeTarget();
    evaluateStyleAnimation(posEnd, baseTransform, 0.32, posSpec, 1, 'linear', solveCubicBezierEasing);
    expect(posEnd.transform.position.x + posEnd.offsetX).toBe(500);

    // 2. Scale: base 80%, Scale in 120% -> effective 96% at p=0, 80% at p=1
    const scaleSpec = createDefaultStyleSpec(BASIC_PRESETS[1]!, dummyTextObj);
    const scaleStart = makeTarget();
    evaluateStyleAnimation(scaleStart, baseTransform, 0.32, scaleSpec, 0, 'linear', solveCubicBezierEasing);
    expect((scaleStart.transform.scale?.x ?? 1) * scaleStart.squashX).toBeCloseTo(0.96, 4);
    const scaleEnd = makeTarget();
    evaluateStyleAnimation(scaleEnd, baseTransform, 0.32, scaleSpec, 1, 'linear', solveCubicBezierEasing);
    expect((scaleEnd.transform.scale?.x ?? 1) * scaleEnd.squashX).toBeCloseTo(0.8, 4);

    // 3. Rotation: base 20°, clockwise Rotate in 180° -> -160° at p=0, 20° at p=1
    const rotSpec = createDefaultStyleSpec(BASIC_PRESETS[2]!, dummyTextObj);
    const rotStart = makeTarget();
    evaluateStyleAnimation(rotStart, baseTransform, 0.32, rotSpec, 0, 'linear', solveCubicBezierEasing);
    expect(rotStart.transform.rotationDeg + rotStart.offsetRotationDeg).toBe(-160);
    const rotEnd = makeTarget();
    evaluateStyleAnimation(rotEnd, baseTransform, 0.32, rotSpec, 1, 'linear', solveCubicBezierEasing);
    expect(rotEnd.transform.rotationDeg + rotEnd.offsetRotationDeg).toBe(20);

    // 4. Size: 280x280 Resize in 50 -> 230x230 at p=0, 280x280 at p=1
    const sizeSpec = createDefaultStyleSpec(BASIC_PRESETS[3]!, dummyTextObj);
    const sizeStart = makeTarget();
    evaluateStyleAnimation(sizeStart, baseTransform, 0.32, sizeSpec, 0, 'linear', solveCubicBezierEasing);
    expect(sizeStart.transform.size).toEqual({ width: 230, height: 230 });
    const sizeEnd = makeTarget();
    evaluateStyleAnimation(sizeEnd, baseTransform, 0.32, sizeSpec, 1, 'linear', solveCubicBezierEasing);
    expect(sizeEnd.transform.size).toEqual({ width: 280, height: 280 });

    // 5. Opacity: base 32%, Fade in 0% -> 0 at p=0, 0.32 at p=1
    const opSpec = createDefaultStyleSpec(BASIC_PRESETS[4]!, dummyTextObj);
    const opStart = makeTarget();
    evaluateStyleAnimation(opStart, baseTransform, 0.32, opSpec, 0, 'linear', solveCubicBezierEasing);
    expect(opStart.opacity).toBeCloseTo(0, 4);
    const opEnd = makeTarget();
    evaluateStyleAnimation(opEnd, baseTransform, 0.32, opSpec, 1, 'linear', solveCubicBezierEasing);
    expect(opEnd.opacity).toBeCloseTo(0.32, 4);
  });

  it('evaluates all 36 object presets and 70 text presets deterministically without NaN', () => {
    for (const preset of ALL_ANIMATION_PRESETS) {
      const spec = createDefaultStyleSpec(preset, dummyTextObj, 42);
      for (const p of [0, 0.5, 1]) {
        const target = makeTarget();
        evaluateStyleAnimation(
          target,
          baseTransform,
          0.32,
          spec,
          p,
          preset.defaultEasing,
          solveCubicBezierEasing,
          dummyTextObj.text,
          32
        );
        expect(Number.isFinite(target.opacity)).toBe(true);
        expect(Number.isFinite(target.offsetX)).toBe(true);
        expect(Number.isFinite(target.offsetY)).toBe(true);
        expect(Number.isFinite(target.offsetRotationDeg)).toBe(true);
        expect(Number.isFinite(target.squashX)).toBe(true);
        expect(Number.isFinite(target.squashY)).toBe(true);
      }
    }
  });

  it('segments Unicode graphemes and words cleanly across emoji, Tamil, multiline, and empty text', () => {
    expect(segmentTextUnits('', 'character')).toEqual([]);
    const emojiUnits = segmentTextUnits('A🐔B', 'character');
    expect(emojiUnits.map((u) => u.text)).toEqual(['A', '🐔', 'B']);
    const tamilUnits = segmentTextUnits('தமிழ்', 'character');
    expect(tamilUnits.length).toBeGreaterThanOrEqual(3);
    const multiLine = segmentTextUnits('Line 1\nLine 2', 'line');
    expect(multiLine).toHaveLength(2);
  });
});
