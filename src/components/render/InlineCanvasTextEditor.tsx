import React, { useLayoutEffect, useRef, useState } from 'react';
import './InlineCanvasTextEditor.scss';

export interface InlineCanvasTextEditorProps {
  x: number;
  y: number;
  width: number;
  height: number;
  initialText: string;
  color: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  italic?: boolean;
  underline?: boolean;
  lineHeight: number;
  letterSpacing?: number;
  align: 'left' | 'center' | 'right' | 'justify';
  ariaLabel?: string;
  onDraftChange?: (text: string) => void;
  onCommit: (text: string) => void;
  onCancel: () => void;
}

export const InlineCanvasTextEditor: React.FC<InlineCanvasTextEditorProps> = ({
  x,
  y,
  width,
  height,
  initialText,
  color,
  fontFamily,
  fontSize,
  fontWeight,
  italic = false,
  underline = false,
  lineHeight,
  letterSpacing = 0,
  align,
  ariaLabel = 'Edit text on canvas',
  onDraftChange,
  onCommit,
  onCancel,
}) => {
  const [value, setValue] = useState(initialText);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const cancelledRef = useRef(false);
  const initializedRef = useRef(false);

  useLayoutEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    if (!initializedRef.current) {
      initializedRef.current = true;
      el.focus();
      const len = el.value.length;
      el.setSelectionRange(len, len);
    }
    el.style.height = 'auto';
    el.style.height = `${Math.min(height, Math.max(fontSize * lineHeight, el.scrollHeight))}px`;
  }, [value, height, fontSize, lineHeight]);

  return (
    <foreignObject
      x={x}
      y={y}
      width={Math.max(16, width)}
      height={Math.max(16, height)}
      onPointerDown={(e) => e.stopPropagation()}
      onDoubleClick={(e) => e.stopPropagation()}
    >
      <div className="cs-inline-text-editor">
        <textarea
          ref={textareaRef}
          className="cs-inline-text-editor__input"
          aria-label={ariaLabel}
          rows={1}
          value={value}
          style={{
            color,
            fontFamily,
            fontSize,
            fontWeight,
            fontStyle: italic ? 'italic' : 'normal',
            textDecoration: underline ? 'underline' : 'none',
            lineHeight,
            letterSpacing: letterSpacing ? `${letterSpacing}px` : undefined,
            textAlign: align,
          }}
          onChange={(e) => {
            setValue(e.target.value);
            onDraftChange?.(e.target.value);
          }}
          onBlur={() => {
            if (cancelledRef.current) {
              onCancel();
              return;
            }
            onCommit(value);
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            e.stopPropagation();
            if (e.key === 'Escape') {
              e.preventDefault();
              cancelledRef.current = true;
              onDraftChange?.(initialText);
              textareaRef.current?.blur();
            } else if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              textareaRef.current?.blur();
            }
          }}
        />
      </div>
    </foreignObject>
  );
};
