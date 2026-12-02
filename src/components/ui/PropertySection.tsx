import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Plus } from 'lucide-react';
import './PropertySection.scss';

export interface PropertySectionProps {
  title: string;
  defaultOpen?: boolean;
  onAdd?: () => void;
  addLabel?: string;
  addDisabled?: boolean;
  addTitle?: string;
  headerActions?: React.ReactNode;
  badge?: string | number;
  invalid?: boolean;
  children: React.ReactNode;
}

export const PropertySection: React.FC<PropertySectionProps> = ({
  title,
  defaultOpen = true,
  onAdd,
  addLabel = 'Add',
  addDisabled = false,
  addTitle,
  headerActions,
  badge,
  invalid = false,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className={`cs-prop-section ${invalid ? 'cs-prop-section--invalid' : ''}`}>
      <div className="cs-prop-section__header">
        <button
          type="button"
          className="cs-prop-section__toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          <span className="cs-prop-section__title">{title}</span>
          {badge !== undefined && <span className="cs-prop-section__badge tabular-nums">{badge}</span>}
        </button>
        <div className="cs-prop-section__actions">
          {headerActions}
          {onAdd && (
            <button
              type="button"
              className="cs-prop-section__add"
              disabled={addDisabled}
              onClick={(e) => {
                e.stopPropagation();
                setOpen(true);
                onAdd();
              }}
              title={addTitle ?? addLabel}
              aria-label={addLabel}
            >
              <Plus size={14} />
            </button>
          )}
        </div>
      </div>
      {open && <div className="cs-prop-section__body">{children}</div>}
    </section>
  );
};
