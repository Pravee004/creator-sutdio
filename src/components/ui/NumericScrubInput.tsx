import React, { useEffect, useRef, useState } from 'react';
import './NumericScrubInput.scss';

export interface NumericScrubInputProps {
  label: string;
  value: number | 'mixed';
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  ariaLabel?: string;
  onChange: (value: number) => void;
  onCommit?: (value: number) => void;
}

export const NumericScrubInput: React.FC<NumericScrubInputProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  ariaLabel,
  onChange,
  onCommit,
}) => {
  const discard = useRef(false);
  const [draft, setDraft] = useState<string>(value === 'mixed' ? '—' : String(Math.round(value * 100) / 100));

  useEffect(() => {
    setDraft(value === 'mixed' ? '—' : String(Math.round(value * 100) / 100));
  }, [value]);

  const clamp = (n: number) => {
    let res = n;
    if (min !== undefined) res = Math.max(min, res);
    if (max !== undefined) res = Math.min(max, res);
    return res;
  };

  const commitDraft = () => {
    if (discard.current) { discard.current = false; return; }
    const parsed = draft.trim() ? Number(draft) : NaN;
    if (!Number.isFinite(parsed)) {
      setDraft(value === 'mixed' ? '—' : String(Math.round(value * 100) / 100));
      return;
    }
    const clamped = clamp(parsed);
    setDraft(String(clamped));
    if (clamped === value) return;
    onChange(clamped);
    onCommit?.(clamped);
  };

  const handleLabelPointerDown = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (value === 'mixed') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const startX = e.clientX;
    const startVal = value;
    let latest = startVal;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      latest = clamp(Math.round((startVal + dx * step) * 100) / 100);
      setDraft(String(latest));
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      if (latest !== startVal) { onChange(latest); onCommit?.(latest); }
    };

    const onCancel = () => {
      setDraft(String(startVal));
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
    };
    window.addEventListener('pointercancel', onCancel);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  return (
    <div className={`cs-numeric ${value === 'mixed' ? 'cs-numeric--mixed' : ''}`}>
      <span
        className="cs-numeric__label"
        onPointerDown={handleLabelPointerDown}
        title={`Drag to adjust ${ariaLabel ?? label}`}
      >
        {label}
      </span>
      <input
        type="text"
        inputMode="decimal"
        className="cs-numeric__input tabular-nums"
        aria-label={ariaLabel ?? label}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commitDraft}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            if (e.nativeEvent.isComposing) return;
            (e.target as HTMLInputElement).blur();
          } else if (e.key === 'Escape') {
            discard.current = true;
            setDraft(value === 'mixed' ? '—' : String(Math.round(value * 100) / 100));
            (e.target as HTMLInputElement).blur();
          }
        }}
      />
      {unit && <span className="cs-numeric__unit">{unit}</span>}
    </div>
  );
};
