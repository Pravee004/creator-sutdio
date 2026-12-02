import React from 'react';
import './Toggle.scss';

export interface ToggleProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export const Toggle: React.FC<ToggleProps> = ({ label, checked, onChange, disabled = false }) => {
  return (
    <label className={`cs-toggle ${disabled ? 'cs-toggle--disabled' : ''}`}>
      <span className="cs-toggle__label">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        className={`cs-toggle__track ${checked ? 'cs-toggle__track--on' : ''}`}
        onClick={() => onChange(!checked)}
      >
        <span className="cs-toggle__thumb" />
      </button>
    </label>
  );
};
