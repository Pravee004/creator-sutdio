import React, { useLayoutEffect, useRef } from 'react';
import type { SceneObject, VisualEffect } from '../../domain/models';
import type { EvaluatedObjectState } from '../../engines/actions';
import { getObjectEffects, rgbaToHex } from '../../engines/effectRegistry';
import './EffectRenderer.scss';

export function resolveEvaluatedEffects(
  obj: SceneObject,
  ev?: EvaluatedObjectState
): VisualEffect[] {
  const base = getObjectEffects(obj);
  const overrides = ev?.effectParamOverrides;
  if (!overrides) return base;

  return base.map((eff) => {
    const ov = overrides[eff.id];
    if (!ov || !('params' in eff)) return eff;
    return { ...eff, params: ov } as VisualEffect;
  });
}

/**
 * Computes a 2D affine SVG matrix(a b c d e f) approximating a 2.5D rotation + depth projection
 * around (cx, cy) with fixed projection distance P = 1000 scene px.
 */
export function compute3dSvgMatrix(
  effect: Extract<VisualEffect, { kind: 'transform3d' }> | undefined,
  cx: number,
  cy: number
): string | undefined {
  if (!effect || effect.enabled === false) return undefined;
  const { rotationX, rotationY, rotationZ, depth } = effect.params;
  if (rotationX === 0 && rotationY === 0 && rotationZ === 0 && depth === 0) {
    return undefined;
  }

  const rad = (deg: number) => (deg * Math.PI) / 180;
  const cxR = Math.cos(rad(rotationX));
  const sxR = Math.sin(rad(rotationX));
  const cyR = Math.cos(rad(rotationY));
  const syR = Math.sin(rad(rotationY));
  const czR = Math.cos(rad(rotationZ));
  const szR = Math.sin(rad(rotationZ));

  // R = Rz * Ry * Rx (upper 2x2)
  const m00 = czR * cyR;
  const m01 = czR * syR * sxR - szR * cxR;
  const m10 = szR * cyR;
  const m11 = szR * syR * sxR + czR * cxR;

  const P = 1000;
  const persp = P / Math.max(100, P - depth);

  const a = m00 * persp;
  const b = m10 * persp;
  const c = m01 * persp;
  const d = m11 * persp;
  const e = cx - a * cx - c * cy;
  const f = cy - b * cx - d * cy;

  return `matrix(${a.toFixed(5)} ${b.toFixed(5)} ${c.toFixed(5)} ${d.toFixed(5)} ${e.toFixed(3)} ${f.toFixed(3)})`;
}

export function hasSvgFilterEffects(effects: readonly VisualEffect[]): boolean {
  return effects.some(
    (e) =>
      e.enabled !== false &&
      (e.kind === 'innerShadow' ||
        e.kind === 'dropShadow' ||
        e.kind === 'layerBlur' ||
        e.kind === 'noise' ||
        e.kind === 'texture')
  );
}

export const ObjectEffectFilterDefs: React.FC<{
  filterId: string;
  effects: readonly VisualEffect[];
}> = ({ filterId, effects }) => {
  const active = effects.filter((e) => e.enabled !== false);
  if (!hasSvgFilterEffects(active)) return null;

  let step = 0;
  let currentIn = 'SourceGraphic';
  const primitives: React.ReactNode[] = [];

  for (const eff of active) {
    step += 1;
    const out = `eff_${step}`;

    if (eff.kind === 'texture' && eff.params.radius > 0) {
      const freqX = (0.04 / Math.max(0.1, eff.params.size.x)).toFixed(4);
      const freqY = (0.04 / Math.max(0.1, eff.params.size.y)).toFixed(4);
      const noiseId = `${out}_tex`;
      const dispId = `${out}_disp`;
      primitives.push(
        <feTurbulence
          key={`${out}_t`}
          type="turbulence"
          baseFrequency={`${freqX} ${freqY}`}
          numOctaves={2}
          seed={eff.params.seed}
          result={noiseId}
        />,
        <feDisplacementMap
          key={`${out}_d`}
          in={currentIn}
          in2={noiseId}
          scale={eff.params.radius * 2}
          xChannelSelector="R"
          yChannelSelector="G"
          result={eff.params.clipToShape ? dispId : out}
        />
      );
      if (eff.params.clipToShape) {
        primitives.push(
          <feComposite
            key={`${out}_c`}
            in={dispId}
            in2="SourceAlpha"
            operator="in"
            result={out}
          />
        );
      }
      currentIn = out;
    } else if (eff.kind === 'layerBlur') {
      const r = eff.params.mode === 'uniform' ? eff.params.radius : (eff.params.start + eff.params.end) / 2;
      if (r > 0) {
        primitives.push(
          <feGaussianBlur
            key={out}
            in={currentIn}
            stdDeviation={r / 2}
            result={out}
          />
        );
        currentIn = out;
      }
    } else if (eff.kind === 'noise' && eff.params.density > 0) {
      const freqX = (0.35 / Math.max(0.1, eff.params.size.x)).toFixed(4);
      const freqY = (0.35 / Math.max(0.1, eff.params.size.y)).toFixed(4);
      const alpha =
        eff.params.mode === 'multi'
          ? eff.params.opacity * eff.params.density
          : eff.params.monoColor.a * eff.params.density;
      const nId = `${out}_n`;
      const cId = `${out}_nc`;
      const mId = `${out}_nm`;
      primitives.push(
        <feTurbulence
          key={`${out}_t`}
          type="fractalNoise"
          baseFrequency={`${freqX} ${freqY}`}
          numOctaves={2}
          seed={eff.params.seed}
          result={nId}
        />
      );
      if (eff.params.mode === 'multi') {
        primitives.push(
          <feColorMatrix
            key={`${out}_m`}
            in={nId}
            type="matrix"
            values={`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${alpha.toFixed(3)} 0`}
            result={cId}
          />
        );
      } else {
        const col = eff.params.monoColor;
        const rN = (col.r / 255).toFixed(3);
        const gN = (col.g / 255).toFixed(3);
        const bN = (col.b / 255).toFixed(3);
        primitives.push(
          <feColorMatrix
            key={`${out}_m`}
            in={nId}
            type="matrix"
            values={`0 0 0 0 ${rN}  0 0 0 0 ${gN}  0 0 0 0 ${bN}  0 0 0 ${alpha.toFixed(3)} 0`}
            result={cId}
          />
        );
      }
      primitives.push(
        <feComposite key={`${out}_clip`} in={cId} in2="SourceAlpha" operator="in" result={mId} />,
        <feMerge key={`${out}_merge`} result={out}>
          <feMergeNode in={currentIn} />
          <feMergeNode in={mId} />
        </feMerge>
      );
      currentIn = out;
    } else if (eff.kind === 'innerShadow') {
      const hex = rgbaToHex(eff.params.color);
      const offId = `${out}_off`;
      const blurId = `${out}_blur`;
      const invId = `${out}_inv`;
      const floodId = `${out}_flood`;
      const colId = `${out}_col`;
      const clipId = `${out}_clip`;
      primitives.push(
        <feOffset key={`${out}_o`} in="SourceAlpha" dx={eff.params.offset.x} dy={eff.params.offset.y} result={offId} />,
        <feGaussianBlur key={`${out}_b`} in={offId} stdDeviation={eff.params.blur / 2} result={blurId} />,
        <feComposite key={`${out}_i`} in="SourceAlpha" in2={blurId} operator="out" result={invId} />,
        <feFlood key={`${out}_f`} floodColor={hex} floodOpacity={eff.params.color.a} result={floodId} />,
        <feComposite key={`${out}_ci`} in={floodId} in2={invId} operator="in" result={colId} />,
        <feComposite key={`${out}_ca`} in={colId} in2="SourceAlpha" operator="in" result={clipId} />,
        <feMerge key={`${out}_m`} result={out}>
          <feMergeNode in={currentIn} />
          <feMergeNode in={clipId} />
        </feMerge>
      );
      currentIn = out;
    } else if (eff.kind === 'dropShadow') {
      const hex = rgbaToHex(eff.params.color);
      const spread = eff.params.spread;
      const baseAlpha = spread !== 0 ? `${out}_morph` : 'SourceAlpha';
      if (spread !== 0) {
        primitives.push(
          <feMorphology
            key={`${out}_sp`}
            in="SourceAlpha"
            operator={spread > 0 ? 'dilate' : 'erode'}
            radius={Math.abs(spread)}
            result={baseAlpha}
          />
        );
      }
      const offId = `${out}_off`;
      const blurId = `${out}_blur`;
      const floodId = `${out}_flood`;
      const colId = `${out}_col`;
      const maskedId = `${out}_mask`;
      primitives.push(
        <feOffset key={`${out}_o`} in={baseAlpha} dx={eff.params.offset.x} dy={eff.params.offset.y} result={offId} />,
        <feGaussianBlur key={`${out}_b`} in={offId} stdDeviation={eff.params.blur / 2} result={blurId} />,
        <feFlood key={`${out}_f`} floodColor={hex} floodOpacity={eff.params.color.a} result={floodId} />,
        <feComposite key={`${out}_ci`} in={floodId} in2={blurId} operator="in" result={colId} />
      );
      let shadowResult = colId;
      if (!eff.params.showBehindTransparentAreas) {
        primitives.push(
          <feComposite key={`${out}_out`} in={colId} in2="SourceAlpha" operator="out" result={maskedId} />
        );
        shadowResult = maskedId;
      }
      primitives.push(
        <feMerge key={`${out}_m`} result={out}>
          <feMergeNode in={shadowResult} />
          <feMergeNode in={currentIn} />
        </feMerge>
      );
      currentIn = out;
    }
  }

  if (primitives.length === 0) return null;

  return (
    <defs>
      <filter
        id={filterId}
        x="-50%"
        y="-50%"
        width="200%"
        height="200%"
        colorInterpolationFilters="sRGB"
      >
        {primitives}
      </filter>
    </defs>
  );
};

export const BackgroundBlurBackdrop: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  effects: readonly VisualEffect[];
}> = ({ x, y, width, height, effects }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const bgBlur = effects.find(
    (e): e is Extract<VisualEffect, { kind: 'backgroundBlur' }> =>
      e.kind === 'backgroundBlur' && e.enabled !== false
  );
  const radius = bgBlur
    ? bgBlur.params.mode === 'uniform'
      ? bgBlur.params.radius
      : (bgBlur.params.start + bgBlur.params.end) / 2
    : 0;

  useLayoutEffect(() => {
    const el = divRef.current;
    if (!el) return;
    el.style.setProperty('--cs-bg-blur', `${Math.max(0, radius)}px`);
  }, [radius]);

  if (!bgBlur || radius <= 0) return null;

  return (
    <foreignObject x={x} y={y} width={width} height={height} className="cs-backdrop-blur-fo">
      <div ref={divRef} className="cs-backdrop-blur" />
    </foreignObject>
  );
};
