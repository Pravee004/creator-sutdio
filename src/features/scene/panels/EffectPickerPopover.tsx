import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Box,
  Droplet,
  Grip,
  Layers,
  Sparkles,
  Square,
  Waves,
  X,
} from 'lucide-react';
import type { NewEffectKind } from '../../../domain/models';
import { EFFECT_CATALOG } from '../../../engines/effectRegistry';
import './AnimationPickerPopover.scss';

export interface EffectPickerPopoverProps {
  open: boolean;
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onSelect: (kind: NewEffectKind) => void;
}

const EFFECT_ICONS: Record<NewEffectKind, React.FC<{ size?: number; className?: string }>> = {
  innerShadow: Square,
  dropShadow: Layers,
  layerBlur: Droplet,
  backgroundBlur: Sparkles,
  noise: Grip,
  texture: Waves,
  transform3d: Box,
};

export const EffectPickerPopover: React.FC<EffectPickerPopoverProps> = ({
  open,
  anchorEl,
  onClose,
  onSelect,
}) => {
  const popoverRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ top: number; left: number }>({ top: 12, left: 332 });
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    if (!open || !anchorEl) return;
    const updatePosition = () => {
      const rect = anchorEl.getBoundingClientRect();
      const popW = 240;
      const popH = popoverRef.current?.getBoundingClientRect().height ?? 260;
      const margin = 8;

      let left = rect.right + margin;
      if (left + popW > window.innerWidth - margin) {
        left = Math.max(margin, rect.left - popW - margin);
      }
      let top = rect.top;
      if (top + popH > window.innerHeight - margin) {
        top = Math.max(margin, window.innerHeight - popH - margin);
      }
      setCoords({ top, left });
    };
    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [open, anchorEl]);

  useEffect(() => {
    if (!open) return;
    setActiveIndex(0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        anchorEl?.focus();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (i + 1) % EFFECT_CATALOG.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (i - 1 + EFFECT_CATALOG.length) % EFFECT_CATALOG.length);
      } else if (e.key === 'Enter') {
        const entry = EFFECT_CATALOG[activeIndex];
        if (entry) {
          e.preventDefault();
          onSelect(entry.kind);
        }
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (popoverRef.current?.contains(target)) return;
      if (anchorEl?.contains(target)) return;
      onClose();
    };

    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('pointerdown', handlePointerDown, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('pointerdown', handlePointerDown, true);
    };
  }, [open, anchorEl, onClose, onSelect, activeIndex]);

  if (!open || !anchorEl) return null;

  return createPortal(
    <div
      ref={popoverRef}
      className="anim-picker"
      role="dialog"
      aria-label="Add effect"
      style={{ top: `${coords.top}px`, left: `${coords.left}px`, width: '240px' }}
    >
      <div className="anim-picker__header">
        <span className="anim-picker__title">Add Effect</span>
        <button
          type="button"
          className="anim-picker__close"
          aria-label="Close effect picker"
          onClick={() => {
            onClose();
            anchorEl.focus();
          }}
        >
          <X size={13} />
        </button>
      </div>
      <div className="anim-picker__list">
        {EFFECT_CATALOG.map((entry, idx) => {
          const Icon = EFFECT_ICONS[entry.kind];
          return (
            <button
              key={entry.kind}
              type="button"
              className={`anim-picker__row ${idx === activeIndex ? 'anim-picker__row--active' : ''}`}
              title={entry.description}
              onPointerEnter={() => setActiveIndex(idx)}
              onClick={() => onSelect(entry.kind)}
            >
              <Icon size={14} className="anim-picker__row-icon" />
              <span className="anim-picker__row-label">{entry.label}</span>
            </button>
          );
        })}
      </div>
    </div>,
    document.body
  );
};
