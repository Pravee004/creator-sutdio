import React, { useLayoutEffect, useRef } from 'react';
import { RotateCcw } from 'lucide-react';
import type { EffectRGBA, VisualEffect } from '../../../domain/models';
import {
  EFFECT_LABELS,
  clampBlurRadius,
  clampNoiseSize,
  clampUnit01,
  hexToRgba,
  rgbaToHex,
} from '../../../engines/effectRegistry';
import { PropertyPopover } from '../../../components/ui/PropertyPopover';
import { NumericScrubInput } from '../../../components/ui/NumericScrubInput';
import { SegmentedControl } from '../../../components/ui/SegmentedControl';
import './EffectEditorPopover.scss';

export interface EffectEditorPopoverProps {
  open: boolean;
  anchorEl: HTMLElement | null;
  effect: VisualEffect;
  onUpdateEffect: (next: VisualEffect) => void;
  onClose: () => void;
}

const OrientationPad: React.FC<{
  rotationX: number;
  rotationY: number;
  onChange: (rx: number, ry: number) => void;
}> = ({ rotationX, rotationY, onChange }) => {
  const padRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = dotRef.current;
    if (!el) return;
    const normX = Math.max(-1, Math.min(1, rotationY / 90));
    const normY = Math.max(-1, Math.min(1, -rotationX / 90));
    el.style.setProperty('--pad-x', `${50 + normX * 42}%`);
    el.style.setProperty('--pad-y', `${50 + normY * 42}%`);
  }, [rotationX, rotationY]);

  const updateFromPointer = (clientX: number, clientY: number) => {
    const pad = padRef.current;
    if (!pad) return;
    const rect = pad.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height - 0.5) * 2));
    onChange(Math.round(-ny * 90), Math.round(nx * 90));
  };

  return (
    <div
      ref={padRef}
      className="effect-editor__pad"
      role="slider"
      aria-label="3D orientation pad"
      aria-valuetext={`X ${rotationX}°, Y ${rotationY}°`}
      tabIndex={0}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromPointer(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (e.buttons !== 1) return;
        updateFromPointer(e.clientX, e.clientY);
      }}
    >
      <div className="effect-editor__pad-cross" />
      <div ref={dotRef} className="effect-editor__pad-dot" />
    </div>
  );
};

export const EffectEditorPopover: React.FC<EffectEditorPopoverProps> = ({
  open,
  anchorEl,
  effect,
  onUpdateEffect,
  onClose,
}) => {
  const renderNumericRow = (
    label: string,
    inputLabel: string,
    value: number,
    opts: { min?: number; max?: number; step?: number; unit?: string },
    onChange: (val: number) => void
  ) => (
    <div className="effect-editor__row">
      <span className="effect-editor__label">{label}</span>
      <NumericScrubInput
        label={inputLabel}
        ariaLabel={`${EFFECT_LABELS[effect.kind]} ${label}`}
        value={Math.round(value * 100) / 100}
        min={opts.min}
        max={opts.max}
        step={opts.step ?? 1}
        unit={opts.unit}
        onChange={onChange}
      />
    </div>
  );

  const renderColorRow = (
    label: string,
    rgba: EffectRGBA,
    onColorChange: (next: EffectRGBA) => void
  ) => {
    const hex = rgbaToHex(rgba);
    const alphaPct = Math.round(rgba.a * 100);

    return (
      <div className="effect-editor__row">
        <span className="effect-editor__label">{label}</span>
        <div className="property-field__paint-box">
          <input
            type="color"
            className="effect-editor__color-native"
            aria-label={`${label} color picker`}
            value={hex}
            onChange={(e) => {
              const parsed = hexToRgba(e.target.value, rgba.a);
              if (parsed) onColorChange(parsed);
            }}
          />
          <input
            type="text"
            className="property-field__hex"
            aria-label={`${label} hex`}
            value={hex}
            onChange={(e) => {
              const parsed = hexToRgba(e.target.value, rgba.a);
              if (parsed) onColorChange(parsed);
            }}
          />
          <input
            type="number"
            className="property-field__opacity-inline tabular-nums"
            aria-label={`${label} opacity`}
            min={0}
            max={100}
            value={alphaPct}
            onChange={(e) => {
              const a = clampUnit01((Number(e.target.value) || 0) / 100);
              onColorChange({ ...rgba, a });
            }}
          />
        </div>
      </div>
    );
  };

  return (
    <PropertyPopover
      open={open}
      anchorEl={anchorEl}
      title={EFFECT_LABELS[effect.kind]}
      onClose={onClose}
      width={256}
    >
      <div className="effect-editor">
        {(effect.kind === 'innerShadow' || effect.kind === 'dropShadow') && (
          <>
            {renderNumericRow('Position X', 'X', effect.params.offset.x, { unit: 'px' }, (x) =>
              onUpdateEffect({ ...effect, params: { ...effect.params, offset: { ...effect.params.offset, x } } } as VisualEffect)
            )}
            {renderNumericRow('Position Y', 'Y', effect.params.offset.y, { unit: 'px' }, (y) =>
              onUpdateEffect({ ...effect, params: { ...effect.params, offset: { ...effect.params.offset, y } } } as VisualEffect)
            )}
            {renderNumericRow('Blur', 'B', effect.params.blur, { min: 0, max: 256, unit: 'px' }, (v) =>
              onUpdateEffect({ ...effect, params: { ...effect.params, blur: clampBlurRadius(v) } } as VisualEffect)
            )}
            {renderNumericRow('Spread', 'S', effect.params.spread, { min: -64, max: 64, unit: 'px' }, (spread) =>
              onUpdateEffect({ ...effect, params: { ...effect.params, spread } } as VisualEffect)
            )}
            {renderColorRow('Color', effect.params.color, (color) =>
              onUpdateEffect({ ...effect, params: { ...effect.params, color } } as VisualEffect)
            )}
            {effect.kind === 'dropShadow' && (
              <label className="effect-editor__checkbox">
                <input
                  type="checkbox"
                  checked={effect.params.showBehindTransparentAreas}
                  onChange={(e) =>
                    onUpdateEffect({
                      ...effect,
                      params: { ...effect.params, showBehindTransparentAreas: e.target.checked },
                    })
                  }
                />
                <span>Show behind transparent areas</span>
              </label>
            )}
          </>
        )}

        {(effect.kind === 'layerBlur' || effect.kind === 'backgroundBlur') && (
          <>
            <SegmentedControl
              ariaLabel="Blur mode"
              value={effect.params.mode}
              options={[
                { value: 'uniform', label: 'Uniform' },
                { value: 'progressive', label: 'Progressive' },
              ]}
              onChange={(mode) =>
                onUpdateEffect({ ...effect, params: { ...effect.params, mode } })
              }
            />
            {effect.params.mode === 'uniform' ? (
              renderNumericRow('Blur', 'R', effect.params.radius, { min: 0, max: 256, unit: 'px' }, (v) =>
                onUpdateEffect({ ...effect, params: { ...effect.params, radius: clampBlurRadius(v) } })
              )
            ) : (
              <>
                {renderNumericRow('Start', 'S', effect.params.start, { min: 0, max: 256, unit: 'px' }, (v) =>
                  onUpdateEffect({ ...effect, params: { ...effect.params, start: clampBlurRadius(v) } })
                )}
                {renderNumericRow('End', 'E', effect.params.end, { min: 0, max: 256, unit: 'px' }, (v) =>
                  onUpdateEffect({ ...effect, params: { ...effect.params, end: clampBlurRadius(v) } })
                )}
              </>
            )}
          </>
        )}

        {effect.kind === 'noise' && (
          <>
            <SegmentedControl
              ariaLabel="Noise mode"
              value={effect.params.mode}
              options={[
                { value: 'mono', label: 'Mono' },
                { value: 'duo', label: 'Duo' },
                { value: 'multi', label: 'Multi' },
              ]}
              onChange={(mode) =>
                onUpdateEffect({ ...effect, params: { ...effect.params, mode } })
              }
            />
            {renderNumericRow('Size X', 'X', effect.params.size.x, { min: 0.1, max: 64, step: 0.1 }, (v) =>
              onUpdateEffect({ ...effect, params: { ...effect.params, size: { ...effect.params.size, x: clampNoiseSize(v) } } })
            )}
            {renderNumericRow('Size Y', 'Y', effect.params.size.y, { min: 0.1, max: 64, step: 0.1 }, (v) =>
              onUpdateEffect({ ...effect, params: { ...effect.params, size: { ...effect.params.size, y: clampNoiseSize(v) } } })
            )}
            {renderNumericRow(
              'Density',
              '%',
              effect.params.density * 100,
              { min: 0, max: 100, step: 1, unit: '%' },
              (pct) => onUpdateEffect({ ...effect, params: { ...effect.params, density: clampUnit01(pct / 100) } })
            )}
            {effect.params.mode === 'mono' &&
              renderColorRow('Color', effect.params.monoColor, (monoColor) =>
                onUpdateEffect({ ...effect, params: { ...effect.params, monoColor } })
              )}
            {effect.params.mode === 'duo' && (
              <>
                {renderColorRow('Color 1', effect.params.duoColors[0], (c0) =>
                  onUpdateEffect({ ...effect, params: { ...effect.params, duoColors: [c0, effect.params.duoColors[1]] as [EffectRGBA, EffectRGBA] } })
                )}
                {renderColorRow('Color 2', effect.params.duoColors[1], (c1) =>
                  onUpdateEffect({ ...effect, params: { ...effect.params, duoColors: [effect.params.duoColors[0], c1] as [EffectRGBA, EffectRGBA] } })
                )}
              </>
            )}
            {effect.params.mode === 'multi' &&
              renderNumericRow(
                'Opacity',
                'α',
                effect.params.opacity * 100,
                { min: 0, max: 100, step: 1, unit: '%' },
                (pct) => onUpdateEffect({ ...effect, params: { ...effect.params, opacity: clampUnit01(pct / 100) } })
              )}
          </>
        )}

        {effect.kind === 'texture' && (
          <>
            {renderNumericRow('Size X', 'X', effect.params.size.x, { min: 0.1, max: 64, step: 0.1 }, (v) =>
              onUpdateEffect({ ...effect, params: { ...effect.params, size: { ...effect.params.size, x: clampNoiseSize(v) } } })
            )}
            {renderNumericRow('Size Y', 'Y', effect.params.size.y, { min: 0.1, max: 64, step: 0.1 }, (v) =>
              onUpdateEffect({ ...effect, params: { ...effect.params, size: { ...effect.params.size, y: clampNoiseSize(v) } } })
            )}
            {renderNumericRow('Radius', 'R', effect.params.radius, { min: 0, max: 256, unit: 'px' }, (v) =>
              onUpdateEffect({ ...effect, params: { ...effect.params, radius: clampBlurRadius(v) } })
            )}
            <label className="effect-editor__checkbox">
              <input
                type="checkbox"
                checked={effect.params.clipToShape}
                onChange={(e) =>
                  onUpdateEffect({
                    ...effect,
                    params: { ...effect.params, clipToShape: e.target.checked },
                  })
                }
              />
              <span>Clip to shape</span>
            </label>
          </>
        )}

        {effect.kind === 'transform3d' && (
          <>
            <OrientationPad
              rotationX={effect.params.rotationX}
              rotationY={effect.params.rotationY}
              onChange={(rotationX, rotationY) =>
                onUpdateEffect({
                  ...effect,
                  params: { ...effect.params, rotationX, rotationY },
                })
              }
            />
            {renderNumericRow('Rotation X', 'X', effect.params.rotationX, { unit: '°' }, (rotationX) =>
              onUpdateEffect({ ...effect, params: { ...effect.params, rotationX } })
            )}
            {renderNumericRow('Rotation Y', 'Y', effect.params.rotationY, { unit: '°' }, (rotationY) =>
              onUpdateEffect({ ...effect, params: { ...effect.params, rotationY } })
            )}
            {renderNumericRow('Rotation Z', 'Z', effect.params.rotationZ, { unit: '°' }, (rotationZ) =>
              onUpdateEffect({ ...effect, params: { ...effect.params, rotationZ } })
            )}
            {renderNumericRow('Depth', 'D', effect.params.depth, { min: -900, max: 900, unit: 'px' }, (depth) =>
              onUpdateEffect({ ...effect, params: { ...effect.params, depth } })
            )}
            <button
              type="button"
              className="effect-editor__reset"
              onClick={() =>
                onUpdateEffect({
                  ...effect,
                  params: {
                    rotationX: 0,
                    rotationY: 0,
                    rotationZ: 0,
                    depth: 0,
                    origin: { x: 0.5, y: 0.5 },
                  },
                })
              }
            >
              <RotateCcw size={12} />
              <span>Reset 3D Transform</span>
            </button>
          </>
        )}
      </div>
    </PropertyPopover>
  );
};
