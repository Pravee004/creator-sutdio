import { useEffect, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import { useEditorStore } from '../../../application/editorStore';
import type { Action, ProjectDocument } from '../../../domain/models';
import { getObjectClip } from '../../../engines/timeline';

export function ActionAudition({
  action,
  project,
}: {
  action: Action;
  project: ProjectDocument;
}) {
  const raf = useRef(0);
  const [playing, setPlaying] = useState(false);
  const schedule = action.schedule;
  const timing = schedule.timing;
  const offset =
    schedule.kind === 'objectTime'
      ? (getObjectClip(project, schedule.ownerObjectId)?.range.startMs ?? 0)
      : 0;
  const start =
    offset + (timing.kind === 'range' ? timing.range.startMs : timing.atMs);
  const end =
    offset + (timing.kind === 'range' ? timing.range.endMs : timing.atMs);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  if (schedule.kind === 'event') return null;
  function toggle() {
    cancelAnimationFrame(raf.current);
    if (playing) {
      setPlaying(false);
      return;
    }
    const editor = useEditorStore.getState();
    if (schedule.kind === 'objectTime')
      editor.openObjectTimeline(schedule.ownerObjectId);
    editor.setPlayheadMs(start);
    if (start === end) return;
    const origin = performance.now();
    let previous = start;
    setPlaying(true);
    const tick = (now: number) => {
      if (useEditorStore.getState().playheadMs !== previous) {
        setPlaying(false);
        return;
      }
      previous = Math.round(Math.min(end, start + Math.max(0, now - origin)));
      editor.setPlayheadMs(previous);
      if (previous < end) raf.current = requestAnimationFrame(tick);
      else setPlaying(false);
    };
    raf.current = requestAnimationFrame(tick);
  }
  return (
    <button
      className="cs-action-audition"
      type="button"
      disabled={!action.enabled}
      onClick={toggle}
      aria-label={playing ? 'Stop action preview' : 'Preview action on canvas'}
      aria-pressed={playing}
    >
      {playing ? <Square size={13} /> : <Play size={14} />}
      <span>{playing ? 'Stop preview' : 'Preview on canvas'}</span>
      <small>{((end - start) / 1000).toFixed(2)} s</small>
    </button>
  );
}
