import React, { useEffect, useRef, useState } from 'react';
import './NumericScrubInput.scss';

export interface NumericScrubInputProps {
  label: string;
  icon?: React.ReactNode;
  value: number | 'mixed';
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  ariaLabel?: string;
  disabled?: boolean;
  onPreview?: (value: number) => void;
  onChange: (value: number) => void;
  onCommit?: (value: number) => void;
}

export const NumericScrubInput: React.FC<NumericScrubInputProps> = ({
  label,
  icon,
  value,
  min,
  max,
  step = 1,
  unit,
  ariaLabel,
  disabled = false,
  onPreview,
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
    if (disabled || value === 'mixed') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const startX = e.clientX;
    const startVal = value;
    let latest = startVal;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      latest = clamp(Math.round((startVal + dx * step) * 100) / 100);
      setDraft(String(latest));
      onPreview?.(latest);
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      if (latest !== startVal) { onChange(latest); onCommit?.(latest); }
      else onPreview?.(startVal);
    };

    const onCancel = () => {
      setDraft(String(startVal));
      onPreview?.(startVal);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
    };
    window.addEventListener('pointercancel', onCancel);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  return (
    <div className={`cs-numeric ${value === 'mixed' ? 'cs-numeric--mixed' : ''} ${disabled ? 'cs-numeric--disabled' : ''}`}>
      <span
        className="cs-numeric__label"
        onPointerDown={handleLabelPointerDown}
        title={`Drag to adjust ${ariaLabel ?? label}`}
      >
        {icon ?? label}
      </span>
      <input
        type="text"
        inputMode="decimal"
        className="cs-numeric__input tabular-nums"
        aria-label={ariaLabel ?? label}
        disabled={disabled}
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
          } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault();
            const base = value === 'mixed' ? 0 : value;
            const delta = (e.key === 'ArrowUp' ? 1 : -1) * step * (e.shiftKey ? 10 : 1);
            const next = clamp(Math.round((base + delta) * 100) / 100);
            setDraft(String(next));
            if (next !== value) {
              onChange(next);
              onCommit?.(next);
            }
          }
        }}
      />
      {unit && <span className="cs-numeric__unit">{unit}</span>}
    </div>
  );
};
