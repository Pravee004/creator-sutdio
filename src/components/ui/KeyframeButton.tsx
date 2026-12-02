import React from 'react';
import { Diamond } from 'lucide-react';
import './KeyframeButton.scss';

export type KeyframeState = 'hollow' | 'track' | 'active' | 'mixed' | 'unavailable';

export interface KeyframeButtonProps {
  state: KeyframeState;
  label: string;
  tooltip?: string;
  onClick?: () => void;
}

/**
 * Inline keyframe diamond control matching Figma Motion's 4-state contract:
 * hollow (no track), track (track exists, no key at playhead),
 * active (key at playhead), or unavailable (unsupported/disabled).
 */
export const KeyframeButton: React.FC<KeyframeButtonProps> = ({
  state,
  label,
  tooltip,
  onClick,
}) => {
  const isUnavailable = state === 'unavailable';
  const defaultTip =
    state === 'active'
      ? `Remove ${label} keyframe at playhead`
      : state === 'track'
        ? `Add ${label} keyframe at playhead`
        : state === 'hollow'
          ? `Animate ${label} at playhead`
          : `${label} keyframing is not yet supported`;

  return (
    <button
      type="button"
      className={`property-field__keyframe property-field__keyframe--${state}`}
      aria-label={tooltip ?? defaultTip}
      aria-pressed={state === 'active'}
      disabled={isUnavailable}
      title={tooltip ?? defaultTip}
      onClick={onClick}
    >
      <Diamond size={12} className="property-field__keyframe-icon" />
    </button>
  );
};
