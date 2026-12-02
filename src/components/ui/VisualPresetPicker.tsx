import React from 'react';
import './VisualPresetPicker.scss';

export interface VisualPresetOption<T extends string> {
  value: T;
  label: string;
  preview?: React.ReactNode;
}

export interface VisualPresetPickerProps<T extends string> {
  label?: string;
  value: T;
  options: readonly VisualPresetOption<T>[];
  onChange: (value: T) => void;
  columns?: 2 | 3 | 4;
}

export function VisualPresetPicker<T extends string>({
  label,
  value,
  options,
  onChange,
  columns = 4,
}: VisualPresetPickerProps<T>) {
  return (
    <div className="cs-preset-picker">
      {label && <span className="cs-preset-picker__label">{label}</span>}
      <div className={`cs-preset-picker__grid cs-preset-picker__grid--cols-${columns}`}>
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              className={`cs-preset-picker__tile ${active ? 'cs-preset-picker__tile--active' : ''}`}
              onClick={() => onChange(opt.value)}
              aria-pressed={active}
            >
              {opt.preview && <div className="cs-preset-picker__preview">{opt.preview}</div>}
              <span className="cs-preset-picker__name">{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
