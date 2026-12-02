import React from 'react';
import { NumericScrubInput } from './NumericScrubInput';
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
        <div className="cs-slider-val__readout">
          <NumericScrubInput label="" ariaLabel={label+' value'} value={value} min={min} max={max} step={step} unit={unit}
            onChange={n=>onChange(Math.min(max,Math.max(min, Number((min + Math.round((n-min)/step)*step).toFixed(8)))))} />
        </div>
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
