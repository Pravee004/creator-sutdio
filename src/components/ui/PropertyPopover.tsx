import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import './PropertyPopover.scss';

export interface PropertyPopoverProps {
  open: boolean;
  anchorEl: HTMLElement | null;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  width?: number;
}

/**
 * Anchored floating editor portal for color, stroke, effect, and overflow menus.
 * Constrains itself within the viewport, closes on Escape/outside click,
 * and restores focus to the anchor element on close.
 */
export const PropertyPopover: React.FC<PropertyPopoverProps> = ({
  open,
  anchorEl,
  title,
  onClose,
  children,
  width = 252,
}) => {
  const popoverRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ top: number; left: number }>({ top: 0, left: 0 });

  useLayoutEffect(() => {
    if (!open || !anchorEl) return;
    const updatePosition = () => {
      const rect = anchorEl.getBoundingClientRect();
      const popRect = popoverRef.current?.getBoundingClientRect();
      const popH = popRect?.height ?? 240;
      const popW = popRect?.width ?? width;
      const margin = 8;

      let left = rect.right + margin;
      if (left + popW > window.innerWidth - margin) {
        left = Math.max(margin, rect.left - popW - margin);
      }
      if (left + popW > window.innerWidth - margin) {
        left = Math.max(margin, window.innerWidth - popW - margin);
      }

      let top = rect.top;
      if (top + popH > window.innerHeight - margin) {
        top = Math.max(margin, window.innerHeight - popH - margin);
      }
      setCoords({ top, left });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [open, anchorEl, width]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        anchorEl?.focus();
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
  }, [open, anchorEl, onClose]);

  if (!open || !anchorEl) return null;

  return createPortal(
    <div
      ref={popoverRef}
      className="property-popover"
      role="dialog"
      aria-label={title}
      style={{ top: `${coords.top}px`, left: `${coords.left}px`, width: `${width}px` }}
    >
      <div className="property-popover__header">
        <span className="property-popover__title">{title}</span>
        <button
          type="button"
          className="property-popover__close"
          aria-label={`Close ${title}`}
          onClick={() => {
            onClose();
            anchorEl.focus();
          }}
        >
          <X size={13} />
        </button>
      </div>
      <div className="property-popover__body">{children}</div>
    </div>,
    document.body
  );
};
