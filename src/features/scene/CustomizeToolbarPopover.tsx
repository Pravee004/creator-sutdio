import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlignCenter,
  ArrowDownToLine,
  ArrowUpToLine,
  Copy,
  Eye,
  FlipHorizontal2,
  FlipVertical2,
  Layers,
  Lock,
  RotateCcw,
  Trash2,
  Ungroup,
} from 'lucide-react';
import type { CanvasToolbarToolId } from '../../domain/models';
import { DEFAULT_CANVAS_TOOLBAR_TOOLS } from '../../adapters/storage/indexedDbRepo';

export interface CustomizeToolbarOption {
  id: CanvasToolbarToolId;
  label: string;
  icon: React.ReactNode;
}

export const CUSTOMIZE_TOOLBAR_OPTIONS: CustomizeToolbarOption[] = [
  { id: 'duplicate', label: 'Duplicate', icon: <Copy size={13} /> },
  { id: 'group', label: 'Group', icon: <Layers size={13} /> },
  { id: 'ungroup', label: 'Ungroup', icon: <Ungroup size={13} /> },
  { id: 'flipHorizontal', label: 'Flip Horizontal', icon: <FlipHorizontal2 size={13} /> },
  { id: 'flipVertical', label: 'Flip Vertical', icon: <FlipVertical2 size={13} /> },
  { id: 'delete', label: 'Delete', icon: <Trash2 size={13} /> },
  { id: 'alignment', label: 'Alignment', icon: <AlignCenter size={13} /> },
  { id: 'visibility', label: 'Show / Hide', icon: <Eye size={13} /> },
  { id: 'lock', label: 'Lock / Unlock', icon: <Lock size={13} /> },
  { id: 'bringToFront', label: 'Bring to Front', icon: <ArrowUpToLine size={13} /> },
  { id: 'sendToBack', label: 'Send to Back', icon: <ArrowDownToLine size={13} /> },
];

export interface CustomizeToolbarPopoverProps {
  anchorRef: React.RefObject<HTMLButtonElement | null>;
  enabledTools: CanvasToolbarToolId[];
  onChange: (nextTools: CanvasToolbarToolId[]) => void;
  onClose: () => void;
}

export const CustomizeToolbarPopover: React.FC<CustomizeToolbarPopoverProps> = ({
  anchorRef,
  enabledTools,
  onChange,
  onClose,
}) => {
  const popRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 48, left: 16 });

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const pop = popRef.current;
    if (!anchor || !pop) return;
    const ar = anchor.getBoundingClientRect();
    const pr = pop.getBoundingClientRect();
    const margin = 8;
    const top = Math.min(window.innerHeight - pr.height - margin, ar.bottom + 6);
    const left = Math.max(margin, Math.min(window.innerWidth - pr.width - margin, ar.right - pr.width));
    setPos({ top: Math.round(top), left: Math.round(left) });
  }, [anchorRef]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (popRef.current?.contains(target) || anchorRef.current?.contains(target)) return;
      onClose();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [anchorRef, onClose]);

  const toggleTool = (id: CanvasToolbarToolId) => {
    const has = enabledTools.includes(id);
    if (has) {
      onChange(enabledTools.filter((t) => t !== id));
    } else {
      const ordered = CUSTOMIZE_TOOLBAR_OPTIONS.map((o) => o.id).filter(
        (tid) => tid === id || enabledTools.includes(tid)
      );
      onChange(ordered);
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={popRef}
      className="cs-customize-toolbar"
      role="dialog"
      aria-label="Customize toolbar"
      style={{ top: `${pos.top}px`, left: `${pos.left}px` }}
    >
      <div className="cs-customize-toolbar__header">
        <span className="cs-customize-toolbar__title">Customize toolbar</span>
        <span className="cs-customize-toolbar__count">{enabledTools.length} selected</span>
      </div>
      <div className="cs-customize-toolbar__list">
        {CUSTOMIZE_TOOLBAR_OPTIONS.map((opt) => {
          const checked = enabledTools.includes(opt.id);
          return (
            <label key={opt.id} className="cs-customize-toolbar__item">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleTool(opt.id)}
              />
              <span className="cs-customize-toolbar__icon">{opt.icon}</span>
              <span className="cs-customize-toolbar__label">{opt.label}</span>
            </label>
          );
        })}
      </div>
      <div className="cs-customize-toolbar__footer">
        <button
          type="button"
          className="cs-customize-toolbar__reset"
          onClick={() => onChange([...DEFAULT_CANVAS_TOOLBAR_TOOLS])}
        >
          <RotateCcw size={12} />
          <span>Reset to default</span>
        </button>
      </div>
    </div>,
    document.body
  );
};
