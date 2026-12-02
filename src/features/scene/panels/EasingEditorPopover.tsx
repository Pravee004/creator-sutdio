import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ActionId, Easing, EasingRef, ObjectId, ProjectDocument } from '../../../domain/models';
import {
  BEZIER_PRESETS,
  SPRING_PRESETS,
  evaluateEasing,
  getSpringSettleError,
  normalizeEasing,
} from '../../../engines/easing';
import { evaluateSceneVisualState } from '../../../engines/actions';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { PropertyPopover } from '../../../components/ui/PropertyPopover';
import { NumericScrubInput } from '../../../components/ui/NumericScrubInput';
import { SegmentedControl } from '../../../components/ui/SegmentedControl';
import './EasingEditorPopover.scss';

export interface EasingPreviewTarget {
  objectId: ObjectId;
  startMs: number;
  endMs: number;
  actionId?: ActionId;
  trackChannel?: string;
  keyId?: string;
}

export interface EasingEditorPopoverProps {
  open: boolean;
  anchorEl: HTMLElement | null;
  value: Easing;
  durationSeconds?: number;
  disabledHoldOnly?: boolean;
  previewTarget?: EasingPreviewTarget;
  onClose: () => void;
  onChange: (next: Easing) => void;
  onPreview?: (easing: Easing) => void;
}

type EditorTab = 'curve' | 'spring';

type PresetSelectValue =
  | 'hold'
  | 'linear'
  | 'easeIn'
  | 'easeOut'
  | 'easeInOut'
  | 'easeInBack'
  | 'easeOutBack'
  | 'easeInOutBack'
  | 'customBezier'
  | 'gentle'
  | 'smooth'
  | 'snappy'
  | 'bouncy'
  | 'customSpring';

const round2 = (n: number) => Math.round(n * 100) / 100;
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

function getPresetSelectValue(ref: EasingRef): PresetSelectValue {
  if (ref.kind === 'hold') return 'hold';
  if (ref.kind === 'linear') return 'linear';
  if (ref.kind === 'bezier') {
    const eps = 0.005;
    const match = BEZIER_PRESETS.find(
      (p) =>
        Math.abs(p.x1 - ref.x1) < eps &&
        Math.abs(p.y1 - ref.y1) < eps &&
        Math.abs(p.x2 - ref.x2) < eps &&
        Math.abs(p.y2 - ref.y2) < eps
    );
    return (match?.id as PresetSelectValue) ?? 'customBezier';
  }
  const eps = 0.01;
  const match = SPRING_PRESETS.find(
    (p) =>
      Math.abs(p.mass - ref.mass) < eps &&
      Math.abs(p.stiffness - ref.stiffness) < eps &&
      Math.abs(p.damping - ref.damping) < eps &&
      Math.abs(p.initialVelocity - ref.initialVelocity) < eps
  );
  return (match?.id as PresetSelectValue) ?? 'customSpring';
}

function buildPreviewDocument(
  doc: ProjectDocument,
  target: EasingPreviewTarget,
  easing: Easing
): ProjectDocument {
  if (target.actionId && doc.actions[target.actionId]) {
    const act = doc.actions[target.actionId]!;
    if (target.trackChannel && target.keyId) {
      return {
        ...doc,
        actions: {
          ...doc.actions,
          [act.id]: {
            ...act,
            channelTracks: act.channelTracks.map((ch) =>
              ch.property === target.trackChannel
                ? {
                    ...ch,
                    keyframes: ch.keyframes.map((k) =>
                      k.id === target.keyId ? { ...k, easingToNext: easing } : k
                    ),
                  }
                : ch
            ),
          },
        },
      };
    }
    if (act.schedule.timing.kind === 'range') {
      return {
        ...doc,
        actions: {
          ...doc.actions,
          [act.id]: {
            ...act,
            schedule: {
              ...act.schedule,
              timing: { ...act.schedule.timing, easing },
            },
          },
        },
      };
    }
  }
  return doc;
}

export const EasingEditorPopover: React.FC<EasingEditorPopoverProps> = ({
  open,
  anchorEl,
  value,
  durationSeconds = 0.5,
  disabledHoldOnly = false,
  previewTarget,
  onClose,
  onChange,
  onPreview,
}) => {
  const normalized = useMemo(() => normalizeEasing(value), [value]);
  const [tab, setTab] = useState<EditorTab>(normalized.kind === 'spring' ? 'spring' : 'curve');
  const [draggingHandle, setDraggingHandle] = useState<'p1' | 'p2' | null>(null);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (normalized.kind === 'spring') setTab('spring');
    else setTab('curve');
  }, [normalized.kind]);

  const stopPreview = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsPreviewing(false);
    useEditorStore.getState().setHoverPreview(null);
  }, []);

  useEffect(() => {
    if (!open) stopPreview();
    return () => stopPreview();
  }, [open, stopPreview]);

  const bezierParams = useMemo(() => {
    if (normalized.kind === 'bezier') {
      return { x1: normalized.x1, y1: normalized.y1, x2: normalized.x2, y2: normalized.y2 };
    }
    if (normalized.kind === 'linear') {
      return { x1: 0, y1: 0, x2: 1, y2: 1 };
    }
    return { x1: 0.42, y1: 0, x2: 0.58, y2: 1 };
  }, [normalized]);

  const springParams = useMemo(() => {
    if (normalized.kind === 'spring') return normalized;
    const smooth = SPRING_PRESETS.find((p) => p.id === 'smooth')!;
    return {
      kind: 'spring' as const,
      presetId: smooth.id,
      mass: smooth.mass,
      stiffness: smooth.stiffness,
      damping: smooth.damping,
      initialVelocity: smooth.initialVelocity,
      policy: 'fixed-duration-v1' as const,
    };
  }, [normalized]);

  const handlePresetChange = (preset: PresetSelectValue) => {
    if (disabledHoldOnly) {
      onChange('hold');
      return;
    }
    if (preset === 'hold') {
      setTab('curve');
      onChange('hold');
      return;
    }
    if (preset === 'linear') {
      setTab('curve');
      onChange('linear');
      return;
    }
    const bez = BEZIER_PRESETS.find((p) => p.id === preset);
    if (bez) {
      setTab('curve');
      onChange({
        kind: 'bezier',
        presetId: bez.id,
        x1: bez.x1,
        y1: bez.y1,
        x2: bez.x2,
        y2: bez.y2,
      });
      return;
    }
    if (preset === 'customBezier') {
      setTab('curve');
      onChange({
        kind: 'bezier',
        x1: bezierParams.x1,
        y1: bezierParams.y1,
        x2: bezierParams.x2,
        y2: bezierParams.y2,
      });
      return;
    }
    const spr = SPRING_PRESETS.find((p) => p.id === preset);
    if (spr) {
      setTab('spring');
      onChange({
        kind: 'spring',
        presetId: spr.id,
        mass: spr.mass,
        stiffness: spr.stiffness,
        damping: spr.damping,
        initialVelocity: spr.initialVelocity,
        policy: 'fixed-duration-v1',
      });
      return;
    }
    if (preset === 'customSpring') {
      setTab('spring');
      onChange({ ...springParams, presetId: 'custom' });
    }
  };

  const handleTabChange = (nextTab: EditorTab) => {
    if (disabledHoldOnly) return;
    setTab(nextTab);
    if (nextTab === 'spring' && normalized.kind !== 'spring') {
      onChange(springParams);
    } else if (nextTab === 'curve' && normalized.kind === 'spring') {
      onChange('easeInOut');
    }
  };

  const updateBezier = (patch: Partial<{ x1: number; y1: number; x2: number; y2: number }>) => {
    onChange({
      kind: 'bezier',
      x1: clamp(round2(patch.x1 ?? bezierParams.x1), 0, 1),
      y1: clamp(round2(patch.y1 ?? bezierParams.y1), -4, 4),
      x2: clamp(round2(patch.x2 ?? bezierParams.x2), 0, 1),
      y2: clamp(round2(patch.y2 ?? bezierParams.y2), -4, 4),
    });
  };

  const updateSpring = (
    patch: Partial<{ mass: number; stiffness: number; damping: number; initialVelocity: number }>
  ) => {
    onChange({
      kind: 'spring',
      presetId: 'custom',
      mass: clamp(round2(patch.mass ?? springParams.mass), 0.1, 10),
      stiffness: clamp(round2(patch.stiffness ?? springParams.stiffness), 1, 2000),
      damping: clamp(round2(patch.damping ?? springParams.damping), 0, 200),
      initialVelocity: clamp(round2(patch.initialVelocity ?? springParams.initialVelocity), -20, 20),
      policy: 'fixed-duration-v1',
    });
  };

  // Compute SVG coordinate bounds for curve & spring graphs
  const padX = 24;
  const padY = 24;
  const svgW = 200;
  const svgH = 180;
  const plotW = svgW - padX * 2;
  const plotH = svgH - padY * 2;

  const curveSamples = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const p = i / steps;
      const y = evaluateEasing(normalized, p, durationSeconds);
      pts.push({ x: p, y });
    }
    return pts;
  }, [normalized, durationSeconds]);

  const [yMin, yMax] = useMemo(() => {
    let lo = 0;
    let hi = 1;
    for (const pt of curveSamples) {
      if (pt.y < lo) lo = pt.y;
      if (pt.y > hi) hi = pt.y;
    }
    if (tab === 'curve' && normalized.kind !== 'hold' && normalized.kind !== 'linear') {
      lo = Math.min(lo, bezierParams.y1, bezierParams.y2);
      hi = Math.max(hi, bezierParams.y1, bezierParams.y2);
    }
    const span = Math.max(1, hi - lo);
    return [lo - (lo < 0 ? span * 0.06 : 0), hi + (hi > 1 ? span * 0.06 : 0)];
  }, [curveSamples, tab, normalized.kind, bezierParams.y1, bezierParams.y2]);

  const toSvgX = useCallback((x: number) => padX + x * plotW, [padX, plotW]);
  const toSvgY = useCallback(
    (y: number) => {
      const ratio = (y - yMin) / Math.max(0.001, yMax - yMin);
      return padY + (1 - ratio) * plotH;
    },
    [padY, plotH, yMin, yMax]
  );

  const clientToNormalized = useCallback(
    (clientX: number, clientY: number) => {
      const el = svgRef.current;
      if (!el) return { x: 0.5, y: 0.5 };
      const rect = el.getBoundingClientRect();
      const sx = ((clientX - rect.left) / Math.max(1, rect.width)) * svgW;
      const sy = ((clientY - rect.top) / Math.max(1, rect.height)) * svgH;
      const nx = clamp((sx - padX) / plotW, 0, 1);
      const ratioY = 1 - (sy - padY) / plotH;
      const ny = clamp(yMin + ratioY * (yMax - yMin), -4, 4);
      return { x: round2(nx), y: round2(ny) };
    },
    [padX, padY, plotW, plotH, svgW, svgH, yMin, yMax]
  );

  useEffect(() => {
    if (!draggingHandle) return;
    const onMove = (e: PointerEvent) => {
      const pt = clientToNormalized(e.clientX, e.clientY);
      if (draggingHandle === 'p1') updateBezier({ x1: pt.x, y1: pt.y });
      else updateBezier({ x2: pt.x, y2: pt.y });
    };
    const onUp = () => setDraggingHandle(null);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  });

  const handleKeyHandle = (which: 'p1' | 'p2', e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 0.1 : 0.02;
    let dx = 0;
    let dy = 0;
    if (e.key === 'ArrowLeft') dx = -step;
    else if (e.key === 'ArrowRight') dx = step;
    else if (e.key === 'ArrowUp') dy = step;
    else if (e.key === 'ArrowDown') dy = -step;
    else return;
    e.preventDefault();
    if (which === 'p1') {
      updateBezier({ x1: bezierParams.x1 + dx, y1: bezierParams.y1 + dy });
    } else {
      updateBezier({ x2: bezierParams.x2 + dx, y2: bezierParams.y2 + dy });
    }
  };

  const curvePathD = useMemo(() => {
    if (normalized.kind === 'hold') {
      const x0 = toSvgX(0);
      const x1 = toSvgX(1);
      const y0 = toSvgY(0);
      const y1 = toSvgY(1);
      return `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${y1}`;
    }
    return curveSamples
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toSvgX(pt.x).toFixed(2)} ${toSvgY(pt.y).toFixed(2)}`)
      .join(' ');
  }, [normalized.kind, curveSamples, toSvgX, toSvgY]);

  const settleError = useMemo(() => {
    if (normalized.kind !== 'spring') return 0;
    return getSpringSettleError(normalized, durationSeconds);
  }, [normalized, durationSeconds]);

  const runLivePreview = () => {
    if (isPreviewing) {
      stopPreview();
      return;
    }
    if (onPreview) onPreview(value);
    if (!previewTarget) return;

    const doc = useProjectStore.getState().document;
    const sceneId = useEditorStore.getState().activeSceneId;
    if (!doc || !sceneId) return;
    const previewDoc = buildPreviewDocument(doc, previewTarget, value);
    const startMs = previewTarget.startMs;
    const endMs = Math.max(startMs + 200, previewTarget.endMs);
    const spanMs = endMs - startMs;
    const wallStart = performance.now();
    setIsPreviewing(true);

    const stepFrame = (now: number) => {
      const elapsed = now - wallStart;
      if (elapsed >= spanMs) {
        stopPreview();
        return;
      }
      const sceneTimeMs = startMs + elapsed;
      const evaluatedMap = evaluateSceneVisualState(previewDoc, sceneId, sceneTimeMs);
      const evaluated = evaluatedMap[previewTarget.objectId];
      if (evaluated) {
        useEditorStore.getState().setHoverPreview({
          objectId: previewTarget.objectId,
          evaluated,
        });
      }
      rafRef.current = requestAnimationFrame(stepFrame);
    };
    rafRef.current = requestAnimationFrame(stepFrame);
  };

  const presetValue = getPresetSelectValue(normalized);

  return (
    <PropertyPopover
      open={open}
      anchorEl={anchorEl}
      title="Easing"
      onClose={onClose}
      width={284}
    >
      <div className="easing-editor">
        <div className="easing-editor__top">
          <select
            className="easing-editor__select"
            aria-label="Easing preset"
            value={disabledHoldOnly ? 'hold' : presetValue}
            disabled={disabledHoldOnly}
            onChange={(e) => handlePresetChange(e.target.value as PresetSelectValue)}
          >
            <option value="hold">Hold</option>
            <option value="linear">Linear</option>
            <option value="easeIn">Ease in</option>
            <option value="easeOut">Ease out</option>
            <option value="easeInOut">Ease in and out</option>
            <option value="easeInBack">Ease in back</option>
            <option value="easeOutBack">Ease out back</option>
            <option value="easeInOutBack">Ease in and out back</option>
            <option value="customBezier">Custom Bézier</option>
            <option value="gentle">Gentle</option>
            <option value="smooth">Smooth</option>
            <option value="snappy">Snappy</option>
            <option value="bouncy">Bouncy</option>
            <option value="customSpring">Custom Spring</option>
          </select>

          {!disabledHoldOnly && (
            <SegmentedControl
              ariaLabel="Easing mode"
              value={tab}
              onChange={(v) => handleTabChange(v as EditorTab)}
              options={[
                { value: 'curve', label: 'Curve' },
                { value: 'spring', label: 'Spring' },
              ]}
            />
          )}
        </div>

        {disabledHoldOnly && (
          <div className="easing-editor__notice">
            Discrete property — uses Hold/Step interpolation.
          </div>
        )}

        <div className="easing-editor__graph-wrap">
          <svg
            ref={svgRef}
            className="easing-editor__svg"
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={tab === 'spring' ? 'Spring response curve' : 'Cubic Bézier easing curve'}
          >
            <line
              className="easing-editor__grid"
              x1={toSvgX(0)}
              y1={toSvgY(0)}
              x2={toSvgX(1)}
              y2={toSvgY(0)}
            />
            <line
              className="easing-editor__grid"
              x1={toSvgX(0)}
              y1={toSvgY(1)}
              x2={toSvgX(1)}
              y2={toSvgY(1)}
            />
            <line
              className="easing-editor__grid"
              x1={toSvgX(0)}
              y1={toSvgY(0)}
              x2={toSvgX(0)}
              y2={toSvgY(1)}
            />
            <line
              className="easing-editor__grid"
              x1={toSvgX(1)}
              y1={toSvgY(0)}
              x2={toSvgX(1)}
              y2={toSvgY(1)}
            />
            <line
              className="easing-editor__diag"
              x1={toSvgX(0)}
              y1={toSvgY(0)}
              x2={toSvgX(1)}
              y2={toSvgY(1)}
            />
            <path className="easing-editor__curve" d={curvePathD} />

            {!disabledHoldOnly && tab === 'curve' && normalized.kind !== 'hold' && (
              <>
                <line
                  className="easing-editor__tangent"
                  x1={toSvgX(0)}
                  y1={toSvgY(0)}
                  x2={toSvgX(bezierParams.x1)}
                  y2={toSvgY(bezierParams.y1)}
                />
                <line
                  className="easing-editor__tangent"
                  x1={toSvgX(1)}
                  y1={toSvgY(1)}
                  x2={toSvgX(bezierParams.x2)}
                  y2={toSvgY(bezierParams.y2)}
                />
                <circle
                  className="easing-editor__handle easing-editor__handle--p1"
                  cx={toSvgX(bezierParams.x1)}
                  cy={toSvgY(bezierParams.y1)}
                  r={5.5}
                  tabIndex={0}
                  role="slider"
                  aria-label="Bezier control point 1"
                  aria-valuetext={`${bezierParams.x1}, ${bezierParams.y1}`}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    setDraggingHandle('p1');
                  }}
                  onKeyDown={(e) => handleKeyHandle('p1', e)}
                />
                <circle
                  className="easing-editor__handle easing-editor__handle--p2"
                  cx={toSvgX(bezierParams.x2)}
                  cy={toSvgY(bezierParams.y2)}
                  r={5.5}
                  tabIndex={0}
                  role="slider"
                  aria-label="Bezier control point 2"
                  aria-valuetext={`${bezierParams.x2}, ${bezierParams.y2}`}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    setDraggingHandle('p2');
                  }}
                  onKeyDown={(e) => handleKeyHandle('p2', e)}
                />
              </>
            )}
          </svg>
        </div>

        {!disabledHoldOnly && tab === 'curve' && (
          <div className="easing-editor__inputs">
            <NumericScrubInput
              label="X1"
              ariaLabel="X1"
              value={bezierParams.x1}
              min={0}
              max={1}
              step={0.01}
              onChange={(v) => updateBezier({ x1: v })}
            />
            <NumericScrubInput
              label="Y1"
              ariaLabel="Y1"
              value={bezierParams.y1}
              min={-4}
              max={4}
              step={0.01}
              onChange={(v) => updateBezier({ y1: v })}
            />
            <NumericScrubInput
              label="X2"
              ariaLabel="X2"
              value={bezierParams.x2}
              min={0}
              max={1}
              step={0.01}
              onChange={(v) => updateBezier({ x2: v })}
            />
            <NumericScrubInput
              label="Y2"
              ariaLabel="Y2"
              value={bezierParams.y2}
              min={-4}
              max={4}
              step={0.01}
              onChange={(v) => updateBezier({ y2: v })}
            />
          </div>
        )}

        {!disabledHoldOnly && tab === 'spring' && (
          <>
            {settleError > 0.05 && (
              <div className="easing-editor__warning" role="status">
                Spring does not settle within {durationSeconds.toFixed(2)}s; endpoint smoothed.
              </div>
            )}
            <div className="easing-editor__inputs">
              <NumericScrubInput
                label="Mass"
                ariaLabel="Mass"
                value={springParams.mass}
                min={0.1}
                max={10}
                step={0.1}
                onChange={(v) => updateSpring({ mass: v })}
              />
              <NumericScrubInput
                label="Stiff"
                ariaLabel="Stiffness"
                value={springParams.stiffness}
                min={1}
                max={2000}
                step={5}
                onChange={(v) => updateSpring({ stiffness: v })}
              />
              <NumericScrubInput
                label="Damp"
                ariaLabel="Damping"
                value={springParams.damping}
                min={0}
                max={200}
                step={0.5}
                onChange={(v) => updateSpring({ damping: v })}
              />
              <NumericScrubInput
                label="Vel"
                ariaLabel="Initial velocity"
                value={springParams.initialVelocity}
                min={-20}
                max={20}
                step={0.1}
                onChange={(v) => updateSpring({ initialVelocity: v })}
              />
            </div>
          </>
        )}

        <div className="easing-editor__footer">
          <button
            type="button"
            className="easing-editor__btn"
            onClick={() => {
              if (disabledHoldOnly) onChange('hold');
              else if (tab === 'spring') handlePresetChange('smooth');
              else onChange('easeInOut');
            }}
          >
            Reset
          </button>
          {(previewTarget || onPreview) && (
            <button
              type="button"
              className="easing-editor__btn easing-editor__btn--primary"
              onClick={runLivePreview}
            >
              {isPreviewing ? 'Stop' : 'Preview'}
            </button>
          )}
        </div>
      </div>
    </PropertyPopover>
  );
};
