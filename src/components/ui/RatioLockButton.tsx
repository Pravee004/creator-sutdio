import React from 'react';
import { Link2, Unlink2 } from 'lucide-react';
import './RatioLockButton.scss';

export interface RatioLockButtonProps {
  locked: boolean;
  label?: string;
  onToggle: () => void;
}

/**
 * Compact aspect-ratio / axis-link toggle button for paired numeric inputs.
 */
export const RatioLockButton: React.FC<RatioLockButtonProps> = ({
  locked,
  label = 'Lock proportions',
  onToggle,
}) => (
  <button
    type="button"
    className={`property-field__lock ${locked ? 'property-field__lock--active' : ''}`}
    aria-label={label}
    aria-pressed={locked}
    title={label}
    onClick={onToggle}
  >
    {locked ? <Link2 size={13} /> : <Unlink2 size={13} />}
  </button>
);
