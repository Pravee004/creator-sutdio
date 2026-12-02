import { describe, expect, it, beforeEach } from 'vitest';
import { createNumberWorkshopProject } from '../../domain/fixtures';
import { useProjectStore } from '../../application/projectStore';
import { useEditorStore } from '../../application/editorStore';
import { evaluateSceneVisualState } from '../actions';
import {
  EFFECT_CATALOG,
  buildEffectsPatch,
  clampBlurRadius,
  clampNoiseSize,
  clampUnit01,
  createDefaultEffect,
  getObjectEffects,
  hexToRgba,
  rgbaToHex,
} from '../effectRegistry';
import {
  commitEffectInstanceUpdate,
  getEffectInstanceKeyframeContext,
  toggleEffectInstanceKeyframe,
} from '../../features/scene/panels/effectKeyframeAdapter';
import { compute3dSvgMatrix, resolveEvaluatedEffects } from '../../components/render/EffectRenderer';
import type { SceneObject } from '../../domain/models';

describe('Effects System Registry, Renderer & Common Instance Keyframes', () => {
  beforeEach(() => {
    const doc = createNumberWorkshopProject();
    useProjectStore.getState().openProject(doc);
  });

  it('exposes exactly the 7 specified effects and omits Glass, Shader, Perspective', () => {
    expect(EFFECT_CATALOG.map((e) => e.label)).toEqual([
      'Inner shadow',
      'Drop shadow',
      'Layer blur',
      'Background blur',
      'Noise',
      'Texture',
      '3D transform',
    ]);
  });

  it('validates and clamps effect parameters and colors safely', () => {
    expect(clampBlurRadius(-5)).toBe(0);
    expect(clampBlurRadius(500)).toBe(256);
    expect(clampNoiseSize(0)).toBe(0.1);
    expect(clampUnit01(1.5)).toBe(1);
    expect(clampUnit01(-0.2)).toBe(0);

    const rgba = hexToRgba('#8B7CF6', 0.5);
    expect(rgba).toEqual({ r: 139, g: 124, b: 246, a: 0.5 });
    expect(rgbaToHex(rgba!)).toBe('#8B7CF6');
    expect(hexToRgba('invalid', 1)).toBeNull();
  });

  it('computes safe 2.5D SVG matrices for 3D transform including identity, 90deg edge-on, and 180deg flip', () => {
    const eff = createDefaultEffect('transform3d', 'eff_3d');
    if (eff.kind !== 'transform3d') throw new Error('expected transform3d');

    expect(compute3dSvgMatrix(eff, 100, 100)).toBeUndefined();

    eff.params.rotationY = 90;
    const edgeOn = compute3dSvgMatrix(eff, 100, 100);
    expect(edgeOn).toBeDefined();
    expect(edgeOn).not.toContain('NaN');

    eff.params.rotationY = 180;
    const flipped = compute3dSvgMatrix(eff, 100, 100);
    expect(flipped).toContain('matrix(-1.00000');
  });

  it('captures full effect snapshots, interpolates numeric+color values, holds discrete modes, and undoes atomically', () => {
    const store = useProjectStore.getState();
    const doc = store.document!;
    const sceneId = doc.sceneOrder[0]!;
    const obj = Object.values(doc.objects).find(
      (o): o is SceneObject => Boolean(o && o.sceneId === sceneId)
    )!;

    const shadowEff = createDefaultEffect('dropShadow', 'eff_shadow_1');
    store.dispatch({
      type: 'updateSceneObject',
      objectId: obj.id,
      patch: buildEffectsPatch(obj, [shadowEff]),
    });

    // At 0s: capture initial snapshot (y=4, alpha=0.25, showBehind=false)
    let curDoc = useProjectStore.getState().document!;
    toggleEffectInstanceKeyframe(curDoc, sceneId, curDoc.objects[obj.id]!, shadowEff, 0, store.dispatch);

    // Update at 0s to y=0, alpha=0
    curDoc = useProjectStore.getState().document!;
    if (shadowEff.kind !== 'dropShadow') throw new Error('expected dropShadow');
    commitEffectInstanceUpdate(
      curDoc,
      sceneId,
      curDoc.objects[obj.id]!,
      {
        ...shadowEff,
        params: {
          ...shadowEff.params,
          offset: { x: 0, y: 0 },
          color: { r: 0, g: 0, b: 0, a: 0 },
        },
      },
      0,
      () => {},
      store.dispatch
    );

    // At 2s: add second keyframe and update to y=20, alpha=0.5, showBehind=true
    curDoc = useProjectStore.getState().document!;
    toggleEffectInstanceKeyframe(curDoc, sceneId, curDoc.objects[obj.id]!, shadowEff, 2000, store.dispatch);
    curDoc = useProjectStore.getState().document!;
    commitEffectInstanceUpdate(
      curDoc,
      sceneId,
      curDoc.objects[obj.id]!,
      {
        ...shadowEff,
        params: {
          ...shadowEff.params,
          offset: { x: 0, y: 20 },
          color: { r: 200, g: 100, b: 50, a: 0.5 },
          showBehindTransparentAreas: true,
        },
      },
      2000,
      () => {},
      store.dispatch
    );

    // Evaluate at 1s: numeric & color interpolated, discrete boolean held from 0s (false)
    curDoc = useProjectStore.getState().document!;
    const ev1s = evaluateSceneVisualState(curDoc, sceneId, 1000)[obj.id];
    const resolved1s = resolveEvaluatedEffects(curDoc.objects[obj.id]!, ev1s)[0]!;
    if (resolved1s.kind !== 'dropShadow') throw new Error('expected dropShadow');
    expect(resolved1s.params.offset.y).toBeCloseTo(10, 4);
    expect(resolved1s.params.color.a).toBeCloseTo(0.25, 4);
    expect(resolved1s.params.color.r).toBeCloseTo(100, 4);
    expect(resolved1s.params.showBehindTransparentAreas).toBe(false);

    // Diamond state: active at 2000ms, track at 1000ms
    expect(
      getEffectInstanceKeyframeContext(curDoc, sceneId, curDoc.objects[obj.id]!, shadowEff, 2000).state
    ).toBe('active');
    expect(
      getEffectInstanceKeyframeContext(curDoc, sceneId, curDoc.objects[obj.id]!, shadowEff, 1000).state
    ).toBe('track');

    // Atomic removal removes effect + owned keyframes; undo restores both
    useEditorStore.getState().setPlayheadMs(0);
    store.dispatch({
      type: 'removeObjectEffect',
      objectId: obj.id,
      effectId: 'eff_shadow_1',
    });
    expect(getObjectEffects(useProjectStore.getState().document!.objects[obj.id]!)).toHaveLength(0);

    store.undo();
    const restoredDoc = useProjectStore.getState().document!;
    expect(getObjectEffects(restoredDoc.objects[obj.id]!)).toHaveLength(1);
    expect(
      getEffectInstanceKeyframeContext(restoredDoc, sceneId, restoredDoc.objects[obj.id]!, shadowEff, 2000).state
    ).toBe('active');
  });
});
