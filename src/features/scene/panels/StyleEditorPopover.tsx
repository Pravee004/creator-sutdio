import React, { useRef, useState } from 'react';
import { Spline } from 'lucide-react';
import type {
  Action,
  BasicAnimationMode,
  CustomAxis,
  Easing,
  RotateDirection,
  SlideDirection,
  StyleAnimationSpec,
  TextAnimateBy,
  TextOrder,
} from '../../../domain/models';
import { PRESET_BY_ID } from '../../../engines/animationRegistry';
import { getEasingLabel } from '../../../engines/easing';
import { PropertyPopover } from '../../../components/ui/PropertyPopover';
import { NumericScrubInput } from '../../../components/ui/NumericScrubInput';
import { SegmentedControl } from '../../../components/ui/SegmentedControl';
import { EasingEditorPopover } from './EasingEditorPopover';
import './StyleEditorPopover.scss';

export interface StyleEditorPopoverProps {
  open: boolean;
  anchorEl: HTMLElement | null;
  action: Extract<Action, { category: 'style' }>;
  onClose: () => void;
  onUpdate: (next: Extract<Action, { category: 'style' }>) => void;
}

export const StyleEditorPopover: React.FC<StyleEditorPopoverProps> = ({
  open,
  anchorEl,
  action,
  onClose,
  onUpdate,
}) => {
  const [easingOpen, setEasingOpen] = useState(false);
  const easingBtnRef = useRef<HTMLButtonElement | null>(null);
  const { spec } = action;
  const timing = action.schedule.timing;
  const startSec = (timing.kind === 'range' ? timing.range.startMs : timing.atMs) / 1000;
  const endSec = (timing.kind === 'range' ? timing.range.endMs : timing.atMs) / 1000;
  const currentEasing: Easing = timing.kind === 'range' ? timing.easing : 'easeOut';

  const updateSpec = (nextSpec: StyleAnimationSpec) => {
    onUpdate({ ...action, spec: nextSpec });
  };

  const updateEasing = (easing: Easing) => {
    if (timing.kind !== 'range') return;
    onUpdate({
      ...action,
      schedule: { ...action.schedule, timing: { ...timing, easing } },
    });
  };

  const presetDef = spec.kind === 'preset' ? PRESET_BY_ID[spec.presetId] : undefined;

  return (
    <PropertyPopover
      open={open}
      anchorEl={anchorEl}
      title={action.name}
      onClose={onClose}
      width={260}
    >
      <div className="style-editor">
        {spec.kind === 'basic' && (
          <>
            <div className="style-editor__row">
              <span className="style-editor__label">Type</span>
              <select
                className="style-editor__select"
                aria-label="Animation type"
                value={spec.mode}
                onChange={(e) => {
                  const mode = e.target.value as BasicAnimationMode;
                  const endBehavior = mode === 'out' ? 'hold' : 'restore';
                  onUpdate({
                    ...action,
                    endBehavior,
                    spec: { ...spec, mode } as StyleAnimationSpec,
                  });
                }}
              >
                <option value="in">
                  {spec.channel === 'position'
                    ? 'Slide in'
                    : spec.channel === 'scale'
                      ? 'Scale in'
                      : spec.channel === 'rotation'
                        ? 'Rotate in'
                        : spec.channel === 'size'
                          ? 'Resize in'
                          : 'Fade in'}
                </option>
                <option value="out">
                  {spec.channel === 'position'
                    ? 'Slide out'
                    : spec.channel === 'scale'
                      ? 'Scale out'
                      : spec.channel === 'rotation'
                        ? 'Rotate out'
                        : spec.channel === 'size'
                          ? 'Resize out'
                          : 'Fade out'}
                </option>
                <option value="custom">Custom</option>
              </select>
            </div>

            {spec.channel === 'position' && spec.mode !== 'custom' && (
              <>
                <div className="style-editor__row">
                  <span className="style-editor__label">Direction</span>
                  <select
                    className="style-editor__select"
                    aria-label="Position direction"
                    value={spec.direction}
                    onChange={(e) =>
                      updateSpec({ ...spec, direction: e.target.value as SlideDirection })
                    }
                  >
                    <option value="left">{spec.mode === 'in' ? 'From left' : 'To left'}</option>
                    <option value="right">{spec.mode === 'in' ? 'From right' : 'To right'}</option>
                    <option value="top">{spec.mode === 'in' ? 'From top' : 'To top'}</option>
                    <option value="bottom">{spec.mode === 'in' ? 'From bottom' : 'To bottom'}</option>
                  </select>
                </div>
                <div className="style-editor__row">
                  <span className="style-editor__label">Distance</span>
                  <NumericScrubInput
                    label="D"
                    ariaLabel="Slide distance"
                    value={spec.distance}
                    min={0}
                    max={4000}
                    unit="px"
                    onChange={(distance) => updateSpec({ ...spec, distance })}
                  />
                </div>
              </>
            )}

            {spec.channel === 'position' && spec.mode === 'custom' && (
              <>
                <div className="style-editor__row">
                  <span className="style-editor__label">Axis</span>
                  <SegmentedControl
                    ariaLabel="Position axis"
                    value={spec.axis}
                    options={[
                      { value: 'x', label: 'X' },
                      { value: 'y', label: 'Y' },
                      { value: 'both', label: 'Both' },
                    ]}
                    onChange={(axis) => updateSpec({ ...spec, axis: axis as CustomAxis })}
                  />
                </div>
                {(spec.axis === 'x' || spec.axis === 'both') && (
                  <div className="style-editor__pair">
                    <NumericScrubInput
                      label="Start X"
                      value={spec.startX}
                      unit="px"
                      onChange={(startX) => updateSpec({ ...spec, startX })}
                    />
                    <NumericScrubInput
                      label="End X"
                      value={spec.endX}
                      unit="px"
                      onChange={(endX) => updateSpec({ ...spec, endX })}
                    />
                  </div>
                )}
                {(spec.axis === 'y' || spec.axis === 'both') && (
                  <div className="style-editor__pair">
                    <NumericScrubInput
                      label="Start Y"
                      value={spec.startY}
                      unit="px"
                      onChange={(startY) => updateSpec({ ...spec, startY })}
                    />
                    <NumericScrubInput
                      label="End Y"
                      value={spec.endY}
                      unit="px"
                      onChange={(endY) => updateSpec({ ...spec, endY })}
                    />
                  </div>
                )}
              </>
            )}

            {spec.channel === 'scale' && spec.mode !== 'custom' && (
              <div className="style-editor__row">
                <span className="style-editor__label">Amount</span>
                <NumericScrubInput
                  label="%"
                  ariaLabel="Scale amount"
                  value={spec.amountPct}
                  min={1}
                  max={1000}
                  unit="%"
                  onChange={(amountPct) => updateSpec({ ...spec, amountPct })}
                />
              </div>
            )}

            {spec.channel === 'scale' && spec.mode === 'custom' && (
              <>
                <div className="style-editor__row">
                  <span className="style-editor__label">Axis</span>
                  <SegmentedControl
                    ariaLabel="Scale axis"
                    value={spec.axis}
                    options={[
                      { value: 'x', label: 'X' },
                      { value: 'y', label: 'Y' },
                      { value: 'both', label: 'Both' },
                    ]}
                    onChange={(axis) => updateSpec({ ...spec, axis: axis as CustomAxis })}
                  />
                </div>
                <div className="style-editor__pair">
                  <NumericScrubInput
                    label="Start"
                    ariaLabel="Start scale X"
                    value={spec.startX}
                    min={1}
                    max={1000}
                    unit="%"
                    onChange={(v) =>
                      updateSpec({ ...spec, startX: v, startY: spec.linked ? v : spec.startY })
                    }
                  />
                  <NumericScrubInput
                    label="End"
                    ariaLabel="End scale X"
                    value={spec.endX}
                    min={1}
                    max={1000}
                    unit="%"
                    onChange={(v) =>
                      updateSpec({ ...spec, endX: v, endY: spec.linked ? v : spec.endY })
                    }
                  />
                </div>
              </>
            )}

            {spec.channel === 'rotation' && spec.mode !== 'custom' && (
              <>
                <div className="style-editor__row">
                  <span className="style-editor__label">Direction</span>
                  <select
                    className="style-editor__select"
                    aria-label="Rotation direction"
                    value={spec.direction}
                    onChange={(e) =>
                      updateSpec({ ...spec, direction: e.target.value as RotateDirection })
                    }
                  >
                    <option value="cw">Clockwise</option>
                    <option value="ccw">Anticlockwise</option>
                  </select>
                </div>
                <div className="style-editor__row">
                  <span className="style-editor__label">Amount</span>
                  <NumericScrubInput
                    label="∠"
                    ariaLabel="Rotation amount"
                    value={spec.amountDeg}
                    min={-3600}
                    max={3600}
                    unit="°"
                    onChange={(amountDeg) => updateSpec({ ...spec, amountDeg })}
                  />
                </div>
              </>
            )}

            {spec.channel === 'rotation' && spec.mode === 'custom' && (
              <div className="style-editor__pair">
                <NumericScrubInput
                  label="Start"
                  ariaLabel="Start rotation"
                  value={spec.startDeg}
                  unit="°"
                  onChange={(startDeg) => updateSpec({ ...spec, startDeg })}
                />
                <NumericScrubInput
                  label="End"
                  ariaLabel="End rotation"
                  value={spec.endDeg}
                  unit="°"
                  onChange={(endDeg) => updateSpec({ ...spec, endDeg })}
                />
              </div>
            )}

            {spec.channel === 'size' && spec.mode !== 'custom' && (
              <div className="style-editor__row">
                <span className="style-editor__label">Amount</span>
                <NumericScrubInput
                  label="Δ"
                  ariaLabel="Size amount"
                  value={spec.amountPx}
                  min={0}
                  max={2000}
                  unit="px"
                  onChange={(amountPx) => updateSpec({ ...spec, amountPx })}
                />
              </div>
            )}

            {spec.channel === 'size' && spec.mode === 'custom' && (
              <>
                <div className="style-editor__row">
                  <span className="style-editor__label">Axis</span>
                  <SegmentedControl
                    ariaLabel="Size axis"
                    value={spec.axis}
                    options={[
                      { value: 'x', label: 'W' },
                      { value: 'y', label: 'H' },
                      { value: 'both', label: 'Both' },
                    ]}
                    onChange={(axis) => updateSpec({ ...spec, axis: axis as CustomAxis })}
                  />
                </div>
                {(spec.axis === 'x' || spec.axis === 'both') && (
                  <div className="style-editor__pair">
                    <NumericScrubInput
                      label="Start W"
                      value={spec.startW}
                      min={16}
                      unit="px"
                      onChange={(startW) => updateSpec({ ...spec, startW })}
                    />
                    <NumericScrubInput
                      label="End W"
                      value={spec.endW}
                      min={16}
                      unit="px"
                      onChange={(endW) => updateSpec({ ...spec, endW })}
                    />
                  </div>
                )}
                {(spec.axis === 'y' || spec.axis === 'both') && (
                  <div className="style-editor__pair">
                    <NumericScrubInput
                      label="Start H"
                      value={spec.startH}
                      min={16}
                      unit="px"
                      onChange={(startH) => updateSpec({ ...spec, startH })}
                    />
                    <NumericScrubInput
                      label="End H"
                      value={spec.endH}
                      min={16}
                      unit="px"
                      onChange={(endH) => updateSpec({ ...spec, endH })}
                    />
                  </div>
                )}
              </>
            )}

            {spec.channel === 'opacity' && spec.mode !== 'custom' && (
              <div className="style-editor__row">
                <span className="style-editor__label">Amount</span>
                <NumericScrubInput
                  label="α"
                  ariaLabel="Opacity amount"
                  value={spec.amountPct}
                  min={0}
                  max={100}
                  unit="%"
                  onChange={(amountPct) => updateSpec({ ...spec, amountPct })}
                />
              </div>
            )}

            {spec.channel === 'opacity' && spec.mode === 'custom' && (
              <div className="style-editor__pair">
                <NumericScrubInput
                  label="Start"
                  ariaLabel="Start opacity"
                  value={spec.startPct}
                  min={0}
                  max={100}
                  unit="%"
                  onChange={(startPct) => updateSpec({ ...spec, startPct })}
                />
                <NumericScrubInput
                  label="End"
                  ariaLabel="End opacity"
                  value={spec.endPct}
                  min={0}
                  max={100}
                  unit="%"
                  onChange={(endPct) => updateSpec({ ...spec, endPct })}
                />
              </div>
            )}
          </>
        )}

        {spec.kind === 'preset' && (
          <>
            {presetDef?.controls.distance && (
              <div className="style-editor__row">
                <span className="style-editor__label">Distance</span>
                <NumericScrubInput
                  label="D"
                  ariaLabel="Distance"
                  value={spec.distance ?? 200}
                  min={0}
                  max={4000}
                  unit="px"
                  onChange={(distance) => updateSpec({ ...spec, distance })}
                />
              </div>
            )}

            {presetDef?.controls.amount && (
              <div className="style-editor__row">
                <span className="style-editor__label">Intensity</span>
                <NumericScrubInput
                  label="×"
                  ariaLabel="Intensity"
                  value={Math.round((spec.amount ?? 1) * 100)}
                  min={10}
                  max={300}
                  unit="%"
                  onChange={(pct) => updateSpec({ ...spec, amount: pct / 100 })}
                />
              </div>
            )}

            {presetDef?.controls.repeatCount && (
              <div className="style-editor__row">
                <span className="style-editor__label">Repeats</span>
                <NumericScrubInput
                  label="N"
                  ariaLabel="Repeat count"
                  value={spec.repeatCount ?? 1}
                  min={1}
                  max={20}
                  step={1}
                  onChange={(repeatCount) =>
                    updateSpec({ ...spec, repeatCount: Math.max(1, Math.round(repeatCount)) })
                  }
                />
              </div>
            )}

            {presetDef?.controls.textControls && (
              <>
                <div className="style-editor__row">
                  <span className="style-editor__label">Animate by</span>
                  <select
                    className="style-editor__select"
                    aria-label="Animate by"
                    value={spec.animateBy ?? 'character'}
                    onChange={(e) =>
                      updateSpec({ ...spec, animateBy: e.target.value as TextAnimateBy })
                    }
                  >
                    <option value="character">Character</option>
                    <option value="word">Word</option>
                    <option value="line">Line</option>
                  </select>
                </div>
                <div className="style-editor__row">
                  <span className="style-editor__label">Order</span>
                  <select
                    className="style-editor__select"
                    aria-label="Text order"
                    value={spec.order ?? 'forward'}
                    onChange={(e) => updateSpec({ ...spec, order: e.target.value as TextOrder })}
                  >
                    <option value="forward">Forward</option>
                    <option value="reverse">Reverse</option>
                    <option value="random">Random</option>
                  </select>
                </div>
                <div className="style-editor__row">
                  <span className="style-editor__label">Stagger</span>
                  <NumericScrubInput
                    label="S"
                    ariaLabel="Text stagger"
                    value={Math.round((spec.stagger ?? 0.55) * 100)}
                    min={0}
                    max={85}
                    unit="%"
                    onChange={(pct) => updateSpec({ ...spec, stagger: pct / 100 })}
                  />
                </div>
              </>
            )}
          </>
        )}

        <div className="style-editor__row">
          <span className="style-editor__label">Easing</span>
          <button
            ref={easingBtnRef}
            type="button"
            className="style-editor__easing-btn"
            aria-label="Edit animation easing"
            onClick={() => setEasingOpen((v) => !v)}
          >
            <Spline size={13} />
            <span>{getEasingLabel(currentEasing)}</span>
          </button>
        </div>

        <EasingEditorPopover
          open={easingOpen && open}
          anchorEl={easingBtnRef.current}
          value={currentEasing}
          durationSeconds={Math.max(0.05, endSec - startSec)}
          previewTarget={
            timing.kind === 'range' && action.target.kind === 'object'
              ? {
                  objectId: action.target.objectId,
                  startMs: timing.range.startMs,
                  endMs: timing.range.endMs,
                  actionId: action.id,
                }
              : undefined
          }
          onClose={() => setEasingOpen(false)}
          onChange={updateEasing}
        />

        <div className="style-editor__timing-note tabular-nums">
          <span>Timeline</span>
          <span>
            {startSec.toFixed(2)}s – {endSec.toFixed(2)}s
          </span>
        </div>
      </div>
    </PropertyPopover>
  );
};
