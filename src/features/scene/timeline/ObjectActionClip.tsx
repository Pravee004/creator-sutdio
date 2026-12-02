import { useRef, useState } from 'react';
import type { Action, KeyframeId, PoseId } from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { moveKeyframeByDelta } from './keyframeCommands';

export function ObjectActionClip({
  action,
  scale,
  limit,
  origin,
}: {
  action: Action;
  scale: number;
  limit: number;
  origin:number;
}) {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);
  const poses = doc?.poses;
  const select = useEditorStore((s) => s.selectAction);
  const selectedKeys = useEditorStore((s) => s.selectedKeys);
  const toggleKeySelection = useEditorStore((s) => s.toggleKeySelection);
  const selected = useEditorStore((s) => s.selectedActionId === action.id);
  const [dragKey, setDragKey] = useState<{ keyId: KeyframeId; deltaMs: number } | null>(null);
  const timing = action.schedule.timing;
  const start = timing.kind === 'range' ? timing.range.startMs : timing.atMs;
  const end = timing.kind === 'range' ? timing.range.endMs : start;
  const gesture = useRef<{
    x: number;
    resize: boolean;
    pointer: number;
  } | null>(null);
  const [preview, setPreview] = useState<{ start: number; end: number } | null>(
    null,
  );
  const range = preview ?? { start, end };
  function adjusted(delta: number, resize: boolean) {
    const shift = Math.max(-start, delta);
    return resize
      ? { start, end: Math.max(start + 50, end + delta) }
      : { start: start + shift, end: end + shift };
  }
  function commit(next: { start: number; end: number }) {
    if (next.start === start && next.end === end) return;
    const updated =
      timing.kind === 'instant'
        ? { ...timing, atMs: next.start }
        : { ...timing, range: { startMs: next.start, endMs: next.end } };
    dispatch({
      type: 'replaceAction',
      actionId: action.id,
      next: { ...action, schedule: { ...action.schedule, timing: updated } },
    });
  }
  const outside = range.end > limit;
  return (<>
    <button
      type="button"
      aria-label={'Edit ' + action.name + ' timing'}
      aria-pressed={selected}
      title="Drag to move · Drag right edge to trim · Arrow keys move · Shift + arrows trim"
      className={[
        'cs-clip',
        'cs-clip--visual',
        selected ? 'cs-clip--selected' : '',
        outside ? 'cs-clip--warn' : '',
      ].join(' ')}
      style={{
        left: Math.round(range.start * scale),
        width: Math.max(24, Math.round((range.end - range.start) * scale)),
      }}
      onClick={() => select(action.id)}
      onKeyDown={(e) => {
        if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
        e.preventDefault();
        e.stopPropagation();
        select(action.id);
        commit(
          adjusted(
            e.key === 'ArrowRight' ? 50 : -50,
            e.shiftKey && timing.kind === 'range',
          ),
        );
      }}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.stopPropagation();
        select(action.id);
        gesture.current = {
          x: e.clientX,
          resize: (e.target as Element).classList.contains(
            'cs-clip__trim-right',
          ),
          pointer: e.pointerId,
        };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const g = gesture.current;
        if (g?.pointer === e.pointerId)
          setPreview(
            adjusted(50 * Math.round((e.clientX - g.x) / scale / 50), g.resize),
          );
      }}
      onPointerUp={(e) => {
        const g = gesture.current;
        if (g?.pointer === e.pointerId)
          commit(
            adjusted(50 * Math.round((e.clientX - g.x) / scale / 50), g.resize),
          );
        gesture.current = null;
        setPreview(null);
      }}
      onPointerCancel={() => {
        gesture.current = null;
        setPreview(null);
      }}
    >
      <span className="cs-clip__label">
        {action.name}
        {outside ? ' · Outside clip' : ''}
      </span>
      {timing.kind === 'range' && <span className="cs-clip__trim-right" />}
    </button>
    {action.channelTracks.flatMap((ch) =>
      ch.keyframes.map((key) => {
        const isKeySelected = selectedKeys.some(
          (sk) => sk.actionId === action.id && sk.property === ch.property && sk.keyId === key.id
        );
        const offsetMs = dragKey?.keyId === key.id ? dragKey.deltaMs : 0;
        const displayTimeMs = Math.max(0, key.timeMs + offsetMs);
        const label =
          ch.property === 'opacity'
            ? `${Math.round(Number(key.value) * 100)}%`
            : ch.property === 'pose'
              ? poses?.[key.value as PoseId]?.name ?? String(key.value)
              : ch.property;

        return (
          <button
            type="button"
            key={`${ch.id}_${key.id}`}
            className={`cs-timeline-key ${isKeySelected ? 'cs-timeline-key--selected' : ''}`}
            aria-label={`Seek ${ch.property} key at ${key.timeMs} ms`}
            aria-pressed={isKeySelected}
            title={`${(displayTimeMs / 1000).toFixed(2)}s · ${label} (drag to retime)`}
            style={{ left: (displayTimeMs + range.start - start) * scale }}
            onPointerDown={(e) => {
              e.stopPropagation();
              const startX = e.clientX;
              let moved = false;
              let finalDelta = 0;
              e.currentTarget.setPointerCapture(e.pointerId);

              const onMove = (ev: PointerEvent) => {
                const dx = ev.clientX - startX;
                if (Math.abs(dx) > 3) moved = true;
                finalDelta = 50 * Math.round(dx / scale / 50);
                setDragKey({ keyId: key.id, deltaMs: finalDelta });
              };
              const onUp = () => {
                window.removeEventListener('pointermove', onMove);
                window.removeEventListener('pointerup', onUp);
                window.removeEventListener('pointercancel', onCancel);
                setDragKey(null);
                if (moved && finalDelta !== 0 && doc) {
                  moveKeyframeByDelta(
                    doc,
                    { actionId: action.id, property: ch.property, keyId: key.id },
                    finalDelta,
                    dispatch
                  );
                } else {
                  toggleKeySelection(
                    { actionId: action.id, property: ch.property, keyId: key.id },
                    e.shiftKey
                  );
                  select(action.id);
                  useEditorStore.getState().setPlayheadMs(origin + key.timeMs);
                }
              };
              const onCancel = () => {
                window.removeEventListener('pointermove', onMove);
                window.removeEventListener('pointerup', onUp);
                window.removeEventListener('pointercancel', onCancel);
                setDragKey(null);
              };
              window.addEventListener('pointermove', onMove);
              window.addEventListener('pointerup', onUp);
              window.addEventListener('pointercancel', onCancel);
            }}
          >
            <span />
          </button>
        );
      })
    )}
    </>);
}
