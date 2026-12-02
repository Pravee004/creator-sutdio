import React from 'react';
import './SliderValue.scss';

export interface SliderValueProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}

export const SliderValue: React.FC<SliderValueProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
}) => {
  return (
    <div className="cs-slider-val">
      <div className="cs-slider-val__top">
        <span className="cs-slider-val__label">{label}</span>
        <span className="cs-slider-val__readout tabular-nums">
          {Math.round(value * 100) / 100}
          {unit}
        </span>
      </div>
      <input
        type="range"
        className="cs-slider-val__range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
};
