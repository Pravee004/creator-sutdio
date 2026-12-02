import { ObjectActionClip } from './ObjectActionClip';
import { AudioWaveform } from '../../../components/render/AudioWaveform';
import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Eye,
  EyeOff,
  Lock,
  Pause,
  Play,
  Plus,
  Unlock,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { Clip, Ms, Track } from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { getEffectiveSceneDuration, getObjectClip, getObjectLocalActions } from '../../../engines/timeline';
import { getRulesForActivity } from '../../../engines/events';
import './TimelineShell.scss';

export const TimelineShell: React.FC = () => {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);

  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const selectedObjectIds = useEditorStore((s) => s.selectedObjectIds);
  const selectedActivityId = useEditorStore((s) => s.selectedActivityId);
  const selectedClipId = useEditorStore((s) => s.selectedClipId);
  const selectedInteractionState = useEditorStore((s) => s.selectedInteractionState);
  const timeline = useEditorStore((s) => s.timeline);
  const timelineCollapsed = useEditorStore((s) => s.timelineCollapsed);
  const playheadMs = useEditorStore((s) => s.playheadMs);
  const preferences = useEditorStore((s) => s.preferences);

  const selectObjects = useEditorStore((s) => s.selectObjects);
  const selectActivity = useEditorStore((s) => s.selectActivity);
  const selectClip = useEditorStore((s) => s.selectClip);
  const setInteractionState = useEditorStore((s) => s.setInteractionState);
  const openObjectTimeline = useEditorStore((s) => s.openObjectTimeline);
  const closeObjectTimeline = useEditorStore((s) => s.closeObjectTimeline);
  const toggleTimelineCollapsed = useEditorStore((s) => s.toggleTimelineCollapsed);
  const setPlayheadMs = useEditorStore((s) => s.setPlayheadMs);
  const updatePreferences = useEditorStore((s) => s.updatePreferences);

  const [isScrubPlaying, setIsScrubPlaying] = useState(false);
  const [dragOffset, setDragOffset] = useState<{ clipId: string; startMs: Ms; endMs: Ms } | null>(null);
  const headersRef = useRef<HTMLDivElement>(null);
  const tracksAreaRef = useRef<HTMLDivElement>(null);

  const durationMs = doc && activeSceneId ? getEffectiveSceneDuration(doc, activeSceneId) : 5000;
  const clipRange = doc && timeline.kind === 'object' ? getObjectClip(doc, timeline.objectId)?.range : undefined;
  const originMs = clipRange?.startMs ?? 0;
  const limitMs = clipRange?.endMs ?? durationMs;
  const rulerDurationMs = Math.max(0, limitMs - originMs);
  const pxPerMs = preferences.timelineZoom || 0.12;

  useEffect(() => {
    if (!isScrubPlaying) return;
    let last = performance.now();
    let rafId = 0;
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      const cur = useEditorStore.getState().playheadMs;
      const next = Math.max(originMs, cur) + dt;
      if (next >= limitMs) {
        setPlayheadMs(originMs);
        setIsScrubPlaying(false);
        return;
      }
      setPlayheadMs(next);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isScrubPlaying, originMs, limitMs, setPlayheadMs]);

  if (!doc || !activeSceneId || !doc.scenes[activeSceneId]) return null;
  const scene = doc.scenes[activeSceneId]!;

  const rows = new Map<string, number>();
  const trackHeights = new Map<string, number>();
  for (const tid of scene.trackOrder) {
    const ends: number[] = [];
    const clips = (doc.tracks[tid]?.clipOrder ?? []).map(id => doc.clips[id])
      .filter((clip): clip is Clip => Boolean(clip))
      .sort((a, b) => a.range.startMs - b.range.startMs);
    for (const clip of clips) {
      const available = ends.findIndex(end => end <= clip.range.startMs);
      const row = available < 0 ? ends.length : available;
      rows.set(clip.id, row);
      ends[row] = Math.max(clip.range.endMs, clip.range.startMs + 24 / pxPerMs);
    }
    trackHeights.set(tid, Math.max(32, ends.length * 22 + 6));
  }

  const formatTimecode = (ms: Ms) => {
    const totalSec = ms / 1000;
    return `${totalSec.toFixed(2)}s`;
  };

  const handleRulerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const updateFromClient = (clientX: number) => {
      const x = Math.max(0, clientX - rect.left);
      const ms = originMs + Math.min(rulerDurationMs, Math.round(x / pxPerMs));
      setPlayheadMs(ms);
    };
    updateFromClient(e.clientX);
    const onMove = (ev: PointerEvent) => updateFromClient(ev.clientX);
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleClipPointerDown = (clip: Clip, trk: Track, e: React.PointerEvent) => {
    e.stopPropagation();
    selectClip(clip.id);
    if (clip.kind === 'visual') selectObjects([clip.objectId]);
    else if (clip.kind === 'interactive') selectActivity(clip.activityId);

    if (clip.kind === 'audio') {
      selectObjects([]); selectActivity(null); useEditorStore.getState().setLeftPanel('properties');
    }
    if (trk.editorLocked) return;

    const startX = e.clientX;
    const origStart = clip.range.startMs;
    const origEnd = clip.range.endMs;
    let moved = false;
    let finalStart = origStart;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      if (Math.abs(dx) > 3) moved = true;
      const deltaMs = Math.round(dx / pxPerMs / 50) * 50; // 50ms snap
      const nextStart = Math.max(0, origStart + deltaMs);
      finalStart = nextStart;
      setDragOffset({ clipId: clip.id, startMs: nextStart, endMs: nextStart + (origEnd - origStart) });
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (moved && finalStart !== origStart) dispatch({ type: 'moveClip', clipId: clip.id, startMs: finalStart });
      setDragOffset(null);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleClipTrimPointerDown = (clip: Clip, trk: Track, e: React.PointerEvent) => {
    e.stopPropagation();
    if (trk.editorLocked) return;
    const startX = e.clientX;
    const origEnd = clip.range.endMs;

    let finalEnd = origEnd;
    const onMove = (ev: PointerEvent) => {
      const deltaMs = Math.round((ev.clientX - startX) / pxPerMs / 50) * 50;
      const nextEnd = Math.max(clip.range.startMs + 100, origEnd + deltaMs);
      finalEnd = nextEnd;
      setDragOffset({ clipId: clip.id, startMs: clip.range.startMs, endMs: nextEnd });
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (finalEnd !== origEnd) dispatch({ type: 'trimClip', clipId: clip.id, range: { startMs: clip.range.startMs, endMs: finalEnd } });
      setDragOffset(null);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const selectedActivity = selectedActivityId ? doc.activities[selectedActivityId] : undefined;
  const activityRuleBuckets = selectedActivity ? getRulesForActivity(doc, selectedActivity.id) : null;

  const totalWidthPx = Math.max(800, Math.round(rulerDurationMs * pxPerMs) + 120);
  const secondTicks = Array.from({ length: Math.floor(rulerDurationMs / 1000) + 1 }, (_, i) => i * 1000);

  return (
    <div className="cs-bottom-area">
      {/* Contextual Interaction States Strip (only when an activity is selected) */}
      {selectedActivity && activityRuleBuckets && (
        <div className="cs-states-strip" role="region" aria-label="Interaction States">
          <span className="cs-states-strip__label">Interaction States:</span>
          {(['before', 'correct', 'incorrect', 'hint', 'completed'] as const).map((st) => {
            const count = activityRuleBuckets[st].reduce(
              (acc, r) => acc + r.then.reduce((a2, g) => a2 + g.actionIds.length, 0),
              0
            );
            const active = selectedInteractionState === st;
            return (
              <button
                key={st}
                type="button"
                className={`cs-state-chip ${active ? 'cs-state-chip--active' : ''}`}
                onClick={() => setInteractionState(st)}
              >
                <span>{st.charAt(0).toUpperCase() + st.slice(1)}</span>
                <span className="cs-state-chip__count tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Timeline Shell */}
      <div className={`cs-timeline ${timelineCollapsed ? 'cs-timeline--collapsed' : ''}`}>
        <div className="cs-timeline__toolbar">
          <div className="cs-timeline__left-tools">
            {timeline.kind === 'object' ? (
              <button type="button" className="cs-btn cs-btn--sm" onClick={closeObjectTimeline}>
                <ChevronLeft size={14} />
                <span>Scene Timeline / {doc.objects[timeline.objectId]?.name}</span>
              </button>
            ) : (
              <>
                <span className="cs-timeline__title">Scene Timeline</span>
                <button
                  type="button"
                  className="cs-btn cs-btn--sm"
                  onClick={() => dispatch({ type: 'addTrack', sceneId: activeSceneId, kind: 'visual' })}
                >
                  <Plus size={12} /> V
                </button>
                <button
                  type="button"
                  className="cs-btn cs-btn--sm"
                  onClick={() => dispatch({ type: 'addTrack', sceneId: activeSceneId, kind: 'interactive' })}
                >
                  <Plus size={12} /> I
                </button>
                <button
                  type="button"
                  className="cs-btn cs-btn--sm"
                  onClick={() => dispatch({ type: 'addTrack', sceneId: activeSceneId, kind: 'audio' })}
                >
                  <Plus size={12} /> A
                </button>
              </>
            )}
          </div>

          <div className="cs-timeline__transport">
            <button
              type="button"
              className="cs-tool-btn"
              aria-label={isScrubPlaying ? 'Pause timeline scrub' : 'Play timeline scrub'}
              onClick={() => setIsScrubPlaying((v) => !v)}
            >
              {isScrubPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>
            <span className="cs-timeline__timecode tabular-nums">
              {formatTimecode(Math.min(rulerDurationMs, Math.max(0, playheadMs - originMs)))} / {formatTimecode(rulerDurationMs)}
            </span>
          </div>

          <div className="cs-timeline__right-tools">
            <button
              type="button"
              className="cs-tool-btn"
              aria-label="Zoom out timeline"
              onClick={() => updatePreferences({ timelineZoom: Math.max(0.04, pxPerMs - 0.03) })}
            >
              <ZoomOut size={14} />
            </button>
            <button
              type="button"
              className="cs-tool-btn"
              aria-label="Zoom in timeline"
              onClick={() => updatePreferences({ timelineZoom: Math.min(0.4, pxPerMs + 0.03) })}
            >
              <ZoomIn size={14} />
            </button>
            <button
              type="button"
              className="cs-tool-btn"
              aria-label={timelineCollapsed ? 'Expand timeline' : 'Collapse timeline'}
              onClick={toggleTimelineCollapsed}
            >
              {timelineCollapsed ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        </div>

        {!timelineCollapsed && timeline.kind === 'scene' && (
          <div className="cs-timeline__body">
            {/* Track Headers */}
            <div className="cs-timeline__headers" ref={headersRef} onScroll={e => { if (tracksAreaRef.current) tracksAreaRef.current.scrollTop = e.currentTarget.scrollTop; }}>
              <div className="cs-timeline__ruler-spacer" />
              {scene.trackOrder.map((tid) => {
                const trk = doc.tracks[tid];
                if (!trk) return null;
                return (
                  <div key={tid} className="cs-track-header" style={{ height: trackHeights.get(tid) }}>
                    <span className={`cs-track-header__badge cs-track-header__badge--${trk.kind}`}>
                      {trk.name}
                    </span>
                    <span className="cs-track-header__kind">{trk.kind}</span>
                    <div className="cs-track-header__controls">
                      <button
                        type="button"
                        className="cs-tool-btn"
                        aria-label={`Toggle ${trk.name} visibility`}
                        onClick={() =>
                          dispatch({
                            type: 'updateTrack',
                            trackId: tid,
                            patch: { editorHidden: !trk.editorHidden },
                          })
                        }
                      >
                        {trk.editorHidden ? <EyeOff size={12} /> : <Eye size={12} />}
                      </button>
                      <button
                        type="button"
                        className="cs-tool-btn"
                        aria-label={`Toggle ${trk.name} lock`}
                        onClick={() =>
                          dispatch({
                            type: 'updateTrack',
                            trackId: tid,
                            patch: { editorLocked: !trk.editorLocked },
                          })
                        }
                      >
                        {trk.editorLocked ? <Lock size={12} /> : <Unlock size={12} />}
                      </button>
                      {trk.kind === 'audio' && (
                        <button
                          type="button"
                          className="cs-tool-btn"
                          aria-label={`Mute ${trk.name}`}
                          onClick={() =>
                            dispatch({
                              type: 'updateTrack',
                              trackId: tid,
                              patch: { audio: { muted: !trk.audio?.muted, solo: trk.audio?.solo ?? false } },
                            })
                          }
                        >
                          {trk.audio?.muted ? <VolumeX size={12} /> : <Volume2 size={12} />}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Scrollable Ruler + Tracks */}
            <div className="cs-timeline__lanes" ref={tracksAreaRef} onScroll={e => { if (headersRef.current) headersRef.current.scrollTop = e.currentTarget.scrollTop; }}>
              <div
                className="cs-timeline__ruler"
                style={{ width: `${totalWidthPx}px` }}
                onPointerDown={handleRulerPointerDown}
              >
                {secondTicks.map((t) => (
                  <div
                    key={t}
                    className="cs-timeline__tick tabular-nums"
                    style={{ left: `${Math.round(t * pxPerMs)}px` }}
                  >
                    {t / 1000}s
                  </div>
                ))}
              </div>

              <div className="cs-timeline__tracks" style={{ width: `${totalWidthPx}px` }}>
                {scene.trackOrder.map((tid) => {
                  const trk = doc.tracks[tid];
                  if (!trk) return null;
                  return (
                    <div key={tid} className="cs-track-lane" style={{ height: trackHeights.get(tid) }}>
                      {trk.clipOrder.map((cid) => {
                        const clip = doc.clips[cid];
                        if (!clip) return null;
                        const effectiveRange =
                          dragOffset && dragOffset.clipId === cid
                            ? { startMs: dragOffset.startMs, endMs: dragOffset.endMs }
                            : clip.range;

                        const left = Math.round(effectiveRange.startMs * pxPerMs);
                        const width = Math.max(
                          clip.kind === 'interactive' ? 20 : 28,
                          Math.round((effectiveRange.endMs - effectiveRange.startMs) * pxPerMs)
                        );
                        const label =
                          clip.kind === 'visual'
                            ? doc.objects[clip.objectId]?.name ?? 'Object'
                            : clip.kind === 'interactive'
                            ? doc.activities[clip.activityId]?.name ?? 'Activity'
                            : doc.assets[clip.assetId]?.name ?? 'Audio';
                        const isSelected =
                          selectedClipId === cid ||
                          (clip.kind === 'visual' && selectedObjectIds.includes(clip.objectId)) ||
                          (clip.kind === 'interactive' && selectedActivityId === clip.activityId);

                        const audioAsset = clip.kind === 'audio' ? doc.assets[clip.assetId] : undefined;
                        const hasFx =
                          clip.kind === 'visual' &&
                          getObjectLocalActions(doc, activeSceneId, clip.objectId).length > 0;

                        return (
                          <div
                            key={cid}
                            className={`cs-clip cs-clip--${clip.kind} ${isSelected ? 'cs-clip--selected' : ''}`}
                            style={{ left, width, top: 3 + (rows.get(cid) ?? 0) * 22 }}
                            onPointerDown={(e) => handleClipPointerDown(clip, trk, e)}
                            onDoubleClick={() => {
                              if (clip.kind === 'visual') openObjectTimeline(clip.objectId);
                            }}
                          >
                            {audioAsset?.kind === 'audio' && clip.kind === 'audio' && <AudioWaveform blobId={audioAsset.source.blobId} sourceRange={clip.settings.sourceRange}/>}
                            <span className="cs-clip__label">{label}</span>
                            {hasFx && <span className="cs-clip__fx">fx</span>}
                            {clip.kind !== 'interactive' && (
                              <div
                                className="cs-clip__trim-right"
                                onPointerDown={(e) => handleClipTrimPointerDown(clip, trk, e)}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}

                {/* Playhead */}
                <div
                  className="cs-timeline__playhead"
                  style={{ left: `${Math.round(playheadMs * pxPerMs)}px` }}
                />
              </div>
            </div>
          </div>
        )}

        {!timelineCollapsed && timeline.kind === 'object' && (
          <div className="cs-timeline__body">
            <div className="cs-timeline__headers">
              <div className="cs-timeline__ruler-spacer" />
              {getObjectLocalActions(doc, activeSceneId, timeline.objectId).map((actn) => (
                <div key={actn.id} className="cs-track-header">
                  <span className="cs-track-header__badge cs-track-header__badge--visual">
                    {actn.name}
                  </span>
                </div>
              ))}
            </div>
            <div className="cs-timeline__lanes">
              <div className="cs-timeline__ruler" style={{ width: `${totalWidthPx}px` }} onPointerDown={handleRulerPointerDown}>
                {secondTicks.map((t) => (
                  <div key={t} className="cs-timeline__tick tabular-nums" style={{ left: `${Math.round(t * pxPerMs)}px` }}>
                    +{t / 1000}s
                  </div>
                ))}
              </div>
              <div className="cs-timeline__tracks" style={{ width: `${totalWidthPx}px` }}>
                {getObjectLocalActions(doc, activeSceneId, timeline.objectId).map(action => (
                  <div key={action.id} className="cs-track-lane"><ObjectActionClip action={action} scale={pxPerMs} limit={rulerDurationMs} origin={originMs}/></div>
                ))}
                {playheadMs >= originMs && playheadMs <= limitMs && (
                  <div className="cs-timeline__playhead" style={{ left: Math.round((playheadMs - originMs) * pxPerMs) }} />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
