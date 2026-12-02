import { useRef, useState } from 'react';
import type { Action, PoseId } from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';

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
  const dispatch = useProjectStore((s) => s.dispatch);
  const poses = useProjectStore((s) => s.document?.poses);
  const select = useEditorStore((s) => s.selectAction);
  const selected = useEditorStore((s) => s.selectedActionId === action.id);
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
    {action.channelTracks.find(c=>c.property==='opacity')?.keyframes.map(key=><button type="button" key={key.id}
      className="cs-timeline-key" aria-label={'Seek opacity key at '+key.timeMs+' ms'} title={key.timeMs+' ms · '+Math.round(Number(key.value)*100)+'%'}
      style={{left:(key.timeMs + range.start-start)*scale}} onClick={()=>{select(action.id);useEditorStore.getState().setPlayheadMs(origin+key.timeMs);}}>
      <span/></button>)}
    {action.channelTracks.find(c=>c.property==='pose')?.keyframes.map(key=><button type="button" key={key.id}
      className="cs-timeline-key" aria-label={'Seek pose key at '+key.timeMs+' ms'} title={key.timeMs+' ms · '+(poses?.[key.value as PoseId]?.name ?? String(key.value))}
      style={{left:(key.timeMs + range.start-start)*scale}} onClick={()=>{select(action.id);useEditorStore.getState().setPlayheadMs(origin+key.timeMs);}}>
      <span/></button>)}
    {action.channelTracks.filter(c=>c.property.startsWith('effect:')).flatMap(ch=>ch.keyframes.map(key=><button type="button" key={key.id}
      className="cs-timeline-key" aria-label={'Seek effect key at '+key.timeMs+' ms'} title={key.timeMs+' ms · Effect'}
      style={{left:(key.timeMs + range.start-start)*scale}} onClick={()=>{select(action.id);useEditorStore.getState().setPlayheadMs(origin+key.timeMs);}}>
      <span/></button>))}
    </>);
}
