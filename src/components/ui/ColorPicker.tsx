import React, { useEffect, useState } from 'react';
import './ColorPicker.scss';

const STUDIO_SWATCHES = [
  '#F8FAFC',
  '#1E293B',
  '#8B7CF6',
  '#EF4444',
  '#F59E0B',
  '#FACC15',
  '#4ADE80',
  '#56B89D',
  '#38BDF8',
  '#9333EA',
];

export interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (color: string) => void;
  documentColors?: { id: string; name: string; color: string }[];
}

export const ColorPicker: React.FC<ColorPickerProps> = ({
  label,
  value,
  onChange,
  documentColors = [],
}) => {
  const [open, setOpen] = useState(false);

  const [hex,setHex]=useState(value.toUpperCase());
  useEffect(()=>setHex(value.toUpperCase()),[value]);
  function commit() {
    const next=hex.trim().replace(/^#?/,'#').toUpperCase();
    if(/^#[0-9A-F]{6}$/.test(next)){if(next!==value.toUpperCase())onChange(next);setHex(next);}
    else setHex(value.toUpperCase());
  }
  return (
    <div className="cs-color-picker">
      <div className="cs-color-picker__row">
        <span className="cs-color-picker__label">{label}</span>
        <div className="cs-color-picker__controls">
          <button
            type="button"
            className="cs-color-picker__swatch-btn"
            aria-label={`Choose ${label}`}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <rect x="0" y="0" width="16" height="16" rx="3" fill={value} />
            </svg>
          </button>
          <input
            type="text"
            className="cs-color-picker__hex tabular-nums"
            aria-label={`${label} hex`}
            value={hex} spellCheck={false}
            onChange={e=>setHex(e.target.value)}
            onBlur={commit}
            onKeyDown={e=>{if(e.nativeEvent.isComposing)return;if(e.key==='Enter')e.currentTarget.blur();
              if(e.key==='Escape'){setHex(value.toUpperCase());e.stopPropagation();}
            }}
          />
          <input
            type="color"
            className="cs-color-picker__native"
            aria-label={`${label} native picker`}
            value={/^#[0-9A-Fa-f]{6}$/.test(value) ? value : '#8B7CF6'}
            onChange={(e) => onChange(e.target.value.toUpperCase())}
          />
        </div>
      </div>

      {open && (
        <div className="cs-color-picker__popover" role="dialog" aria-label={`${label} palette`}>
          <div className="cs-color-picker__swatches">
            {(documentColors.length > 0 ? documentColors.map((d) => d.color) : STUDIO_SWATCHES).map((hex) => (
              <button
                key={hex}
                type="button"
                className={`cs-color-picker__tile ${hex.toUpperCase() === value.toUpperCase() ? 'cs-color-picker__tile--active' : ''}`}
                title={hex}
                aria-label={`Color ${hex}`}
                onClick={() => {
                  onChange(hex.toUpperCase());
                  setOpen(false);
                }}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <rect x="0" y="0" width="18" height="18" rx="3" fill={hex} />
                </svg>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
