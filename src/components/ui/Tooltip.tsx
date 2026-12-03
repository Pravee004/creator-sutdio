import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './Tooltip.scss';

export interface TooltipProps {
  label: string;
  shortcut?: string;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  disabled?: boolean;
  children: React.ReactElement<Record<string, unknown>>;
}

const COLD_DELAY_MS = 350;
const WARM_DELAY_MS = 40;
const WARM_WINDOW_MS = 450;
const FOCUS_DELAY_MS = 120;

let lastHideAt = 0;

export const Tooltip: React.FC<TooltipProps> = ({
  label,
  shortcut,
  placement = 'bottom',
  disabled = false,
  children,
}) => {
  const tooltipId = useId();
  const triggerRef = useRef<HTMLElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number }>({ top: -9999, left: -9999 });

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const hideNow = () => {
    clearTimer();
    setVisible((prev) => {
      if (prev) lastHideAt = Date.now();
      return false;
    });
  };

  const scheduleShow = (delayMs: number) => {
    if (disabled || !label) return;
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setVisible(true);
    }, delayMs);
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  useEffect(() => {
    if (disabled && visible) {
      clearTimer();
      setVisible(false);
    }
  }, [disabled, visible]);

  useLayoutEffect(() => {
    if (!visible || !triggerRef.current || !tooltipRef.current) return;
    const tr = triggerRef.current.getBoundingClientRect();
    const tt = tooltipRef.current.getBoundingClientRect();
    const gap = 6;
    const margin = 8;

    let top = tr.bottom + gap;
    let left = tr.left + (tr.width - tt.width) / 2;

    if (placement === 'top') {
      top = tr.top - tt.height - gap;
    } else if (placement === 'left') {
      top = tr.top + (tr.height - tt.height) / 2;
      left = tr.left - tt.width - gap;
    } else if (placement === 'right') {
      top = tr.top + (tr.height - tt.height) / 2;
      left = tr.right + gap;
    }

    // Flip vertically if clipped
    if (placement === 'bottom' && top + tt.height > window.innerHeight - margin) {
      top = tr.top - tt.height - gap;
    } else if (placement === 'top' && top < margin) {
      top = tr.bottom + gap;
    }

    left = Math.max(margin, Math.min(window.innerWidth - tt.width - margin, left));
    top = Math.max(margin, Math.min(window.innerHeight - tt.height - margin, top));
    setCoords({ top: Math.round(top), left: Math.round(left) });
  }, [visible, placement, label, shortcut]);

  const childProps = children.props;
  const origRef = childProps.ref as React.Ref<HTMLElement> | undefined;

  const setMergedRef = (node: HTMLElement | null) => {
    triggerRef.current = node;
    if (typeof origRef === 'function') origRef(node);
    else if (origRef && typeof origRef === 'object' && 'current' in origRef) {
      (origRef as React.MutableRefObject<HTMLElement | null>).current = node;
    }
  };

  const cloned = React.cloneElement(children, {
    ref: setMergedRef,
    title: undefined,
    'aria-describedby': visible ? tooltipId : childProps['aria-describedby'],
    onPointerEnter: (e: React.PointerEvent) => {
      const orig = childProps.onPointerEnter as ((ev: React.PointerEvent) => void) | undefined;
      orig?.(e);
      const isWarm = Date.now() - lastHideAt <= WARM_WINDOW_MS;
      scheduleShow(isWarm ? WARM_DELAY_MS : COLD_DELAY_MS);
    },
    onPointerLeave: (e: React.PointerEvent) => {
      const orig = childProps.onPointerLeave as ((ev: React.PointerEvent) => void) | undefined;
      orig?.(e);
      hideNow();
    },
    onPointerDown: (e: React.PointerEvent) => {
      const orig = childProps.onPointerDown as ((ev: React.PointerEvent) => void) | undefined;
      orig?.(e);
      hideNow();
    },
    onFocus: (e: React.FocusEvent) => {
      const orig = childProps.onFocus as ((ev: React.FocusEvent) => void) | undefined;
      orig?.(e);
      scheduleShow(FOCUS_DELAY_MS);
    },
    onBlur: (e: React.FocusEvent) => {
      const orig = childProps.onBlur as ((ev: React.FocusEvent) => void) | undefined;
      orig?.(e);
      hideNow();
    },
  });

  return (
    <>
      {cloned}
      {visible &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={tooltipRef}
            id={tooltipId}
            role="tooltip"
            className="cs-tooltip"
            style={{ top: `${coords.top}px`, left: `${coords.left}px` }}
          >
            <span className="cs-tooltip__label">{label}</span>
            {shortcut && <span className="cs-tooltip__shortcut">{shortcut}</span>}
          </div>,
          document.body
        )}
    </>
  );
};
