import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useTimelineAudioSync } from '../../player/useTimelineAudioSync';
import {
  Activity,
  Box,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ClipboardPaste,
  Copy,
  Eye,
  EyeOff,
  Film,
  Flag,
  Image as ImageIcon,
  Layers,
  Lock,
  Magnet,
  Maximize2,
  MousePointerClick,
  Move,
  Music,
  Palette,
  Pause,
  Play,
  Repeat,
  RotateCw,
  SkipBack,
  SkipForward,
  Sparkles,
  Square,
  Trash2,
  Type,
  Unlock,
  User,
  UserCheck,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ActionId, AudioAsset, Easing, KeyframeId, Ms, ObjectId, SceneObject } from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { Tooltip } from '../../../components/ui/Tooltip';
import { STATE_LABELS, getStatesForTapMode, getTapMode } from '../../../engines/tapClick';
import { getEffectiveSceneDuration, getObjectClip, getObjectLocalActions } from '../../../engines/timeline';
import { evaluateSceneVisualState } from '../../../engines/actions';
import { getEasingLabel, normalizeEasing } from '../../../engines/easing';
import { getRulesForActivity } from '../../../engines/events';
import { EasingEditorPopover } from '../panels/EasingEditorPopover';
import { AudioWaveform } from '../../../components/render/AudioWaveform';
import { togglePropertyKeyframe, type TrackableProperty } from '../panels/propertyKeyframeAdapter';
import { deleteTimelineSelection, getDeletableSelectionInfo } from './timelineDelete';
import {
  copySelectedKeyframes,
  moveKeyframeByDelta,
  nextKeyTime,
  pasteKeyframesAtPlayhead,
  previousKeyTime,
} from './keyframeCommands';
import {
  buildTimelineRows,
  type TimelineActivityRow,
  type TimelineAudioRow,
  type TimelineChildRow,
  type TimelineLayerRow,
  type TimelinePresetChildRow,
  type TimelineRootRow,
} from './timelineRowModel';
import './TimelineShell.scss';

type FlatDisplayRow =
  | { kind: 'root'; row: TimelineRootRow }
  | { kind: 'child'; row: TimelineChildRow };

function renderLayerIcon(kind: SceneObject['kind']) {
  const cls = 'cs-motion-row-header__icon';
  switch (kind) {
    case 'text':
      return <Type size={12} className={cls} />;
    case 'shape':
      return <Square size={12} className={cls} />;
    case 'artwork':
      return <ImageIcon size={12} className={cls} />;
    case 'character':
      return <User size={12} className={cls} />;
    case 'video':
      return <Film size={12} className={cls} />;
    case 'group':
      return <Box size={12} className={cls} />;
    default:
      return <Layers size={12} className={cls} />;
  }
}

function renderPropertyIcon(property: string) {
  if (property === 'position' || property === 'x' || property === 'y') {
    return <Move size={13} className="cs-motion-row-header__prop-icon" />;
  }
  if (
    property === 'scale' ||
    property === 'scaleX' ||
    property === 'scaleY' ||
    property === 'width' ||
    property === 'height'
  ) {
    return <Maximize2 size={13} className="cs-motion-row-header__prop-icon" />;
  }
  if (property === 'rotation') {
    return <RotateCw size={13} className="cs-motion-row-header__prop-icon" />;
  }
  if (property === 'opacity') {
    return <Eye size={13} className="cs-motion-row-header__prop-icon" />;
  }
  if (property === 'cornerRadius') {
    return <Square size={13} className="cs-motion-row-header__prop-icon" />;
  }
  if (property === 'fill' || property === 'stroke' || property === 'color') {
    return <Palette size={13} className="cs-motion-row-header__prop-icon" />;
  }
  if (property === 'pose') {
    return <UserCheck size={13} className="cs-motion-row-header__prop-icon cs-motion-row-header__prop-icon--pose" />;
  }
  if (property.startsWith('effect:')) {
    return <Sparkles size={13} className="cs-motion-row-header__prop-icon cs-motion-row-header__prop-icon--effect" />;
  }
  return <span className="cs-motion-row-header__prop-dot" />;
}

export const TimelineShell: React.FC = () => {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);

  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const selectedObjectIds = useEditorStore((s) => s.selectedObjectIds);
  const selectedActivityId = useEditorStore((s) => s.selectedActivityId);
  const selectedClipId = useEditorStore((s) => s.selectedClipId);
  const selectedActionId = useEditorStore((s) => s.selectedActionId);
  const selectedPropertyTrack = useEditorStore((s) => s.selectedPropertyTrack);
  const selectedRuleId = useEditorStore((s) => s.selectedRuleId);
  const selectedInteractionState = useEditorStore((s) => s.selectedInteractionState);
  const timelineCollapsed = useEditorStore((s) => s.timelineCollapsed);
  const expandedLayerIds = useEditorStore((s) => s.expandedLayerIds);
  const timelineLoop = useEditorStore((s) => s.timelineLoop);
  const isScrubPlaying = useEditorStore((s) => s.timelinePlaying);
  const timelineSnap = useEditorStore((s) => s.timelineSnap);
  const playheadMs = useEditorStore((s) => s.playheadMs);
  useTimelineAudioSync(doc, activeSceneId, playheadMs, isScrubPlaying);
  const preferences = useEditorStore((s) => s.preferences);
  const autoKeyframe = useEditorStore((s) => s.autoKeyframe);
  const selectedKeys = useEditorStore((s) => s.selectedKeys);
  const copiedKeys = useEditorStore((s) => s.copiedKeys);

  const selectObjects = useEditorStore((s) => s.selectObjects);
  const selectActivity = useEditorStore((s) => s.selectActivity);
  const selectClip = useEditorStore((s) => s.selectClip);
  const selectAction = useEditorStore((s) => s.selectAction);
  const selectPropertyTrack = useEditorStore((s) => s.selectPropertyTrack);
  const selectRule = useEditorStore((s) => s.selectRule);
  const setInteractionState = useEditorStore((s) => s.setInteractionState);
  const toggleTimelineCollapsed = useEditorStore((s) => s.toggleTimelineCollapsed);
  const toggleLayerExpanded = useEditorStore((s) => s.toggleLayerExpanded);
  const setTimelineLoop = useEditorStore((s) => s.setTimelineLoop);
  const toggleTimelinePlaying = useEditorStore((s) => s.toggleTimelinePlaying);
  const setTimelineSnap = useEditorStore((s) => s.setTimelineSnap);
  const setPlayheadMs = useEditorStore((s) => s.setPlayheadMs);
  const updatePreferences = useEditorStore((s) => s.updatePreferences);
  const setAutoKeyframe = useEditorStore((s) => s.setAutoKeyframe);
  const setSelectedKeys = useEditorStore((s) => s.setSelectedKeys);
  const toggleKeySelection = useEditorStore((s) => s.toggleKeySelection);
  const setCopiedKeys = useEditorStore((s) => s.setCopiedKeys);

  const [dragClip, setDragClip] = useState<{ clipId: string; startMs: Ms; endMs: Ms } | null>(null);
  const [dragLayerAnim, setDragLayerAnim] = useState<{ objectId: ObjectId; startMs: Ms; endMs: Ms } | null>(null);
  const [dragPreset, setDragPreset] = useState<{ actionId: string; startSceneMs: Ms; endSceneMs: Ms } | null>(null);
  const [dragKey, setDragKey] = useState<{ keyId: KeyframeId; deltaMs: number } | null>(null);
  const [snapGuideMs, setSnapGuideMs] = useState<Ms | null>(null);
  const [easingOpen, setEasingOpen] = useState(false);
  const easingBtnRef = useRef<HTMLButtonElement | null>(null);
  const [timelineHeightPx, setTimelineHeightPx] = useState(260);
  const [headerWidthPx, setHeaderWidthPx] = useState(210);
  const [workspaceExtentMs, setWorkspaceExtentMs] = useState(0);
  const [segmentPopover, setSegmentPopover] = useState<{
    anchorEl: HTMLElement;
    actionId: ActionId;
    property: string;
    keyId: KeyframeId;
    easing: Easing;
    durationSeconds: number;
    targetObjId?: ObjectId;
    startMs: Ms;
    endMs: Ms;
    isPose: boolean;
  } | null>(null);

  const timelineRef = useRef<HTMLDivElement>(null);
  const headersRef = useRef<HTMLDivElement>(null);
  const tracksAreaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = timelineRef.current;
    if (!el) return;
    el.style.setProperty('--cs-timeline-height', `${timelineHeightPx}px`);
    el.style.setProperty('--cs-timeline-header-width', `${headerWidthPx}px`);
  }, [timelineHeightPx, headerWidthPx]);

  useEffect(() => {
    const firstId = selectedObjectIds[0];
    if (!firstId || !headersRef.current) return;
    const rowEl = headersRef.current.querySelector(`[data-layer-object-id="${firstId}"]`) as HTMLElement | null;
    rowEl?.scrollIntoView?.({ block: 'nearest' });
  }, [selectedObjectIds]);

  const selectedSegment = useMemo(() => {
    if (!doc || selectedKeys.length !== 1) return null;
    const ref = selectedKeys[0]!;
    const act = doc.actions[ref.actionId];
    if (!act) return null;
    const ch = act.channelTracks.find((c) => c.property === ref.property);
    if (!ch) return null;
    const sorted = ch.keyframes.slice().sort((a, b) => a.timeMs - b.timeMs);
    const idx = sorted.findIndex((k) => k.id === ref.keyId);
    if (idx < 0 || idx >= sorted.length - 1) return null;
    const left = sorted[idx]!;
    const right = sorted[idx + 1]!;
    const targetObjId = act.target.kind === 'object' ? act.target.objectId : undefined;
    const clip = targetObjId ? getObjectClip(doc, targetObjId) : undefined;
    const clipStart = clip?.range.startMs ?? 0;
    return {
      action: act,
      channel: ch,
      left,
      right,
      targetObjId,
      clipStart,
      isPose: ch.property === 'pose',
    };
  }, [doc, selectedKeys]);

  const updateSelectedSegmentEasing = (nextEasing: Easing) => {
    if (!selectedSegment) return;
    const { action: act, channel, left } = selectedSegment;
    dispatch(
      {
        type: 'replaceAction',
        actionId: act.id,
        next: {
          ...act,
          channelTracks: act.channelTracks.map((c) =>
            c === channel
              ? {
                  ...c,
                  keyframes: c.keyframes.map((k) =>
                    k.id === left.id ? { ...k, easingToNext: nextEasing } : k
                  ),
                }
              : c
          ),
        },
      },
      'Change keyframe easing'
    );
  };

  const durationMs = doc && activeSceneId ? getEffectiveSceneDuration(doc, activeSceneId) : 5000;
  const pxPerMs = preferences.timelineZoom || 0.12;

  const rootRows = useMemo(
    () => (doc && activeSceneId ? buildTimelineRows(doc, activeSceneId, expandedLayerIds) : []),
    [doc, activeSceneId, expandedLayerIds]
  );

  const flatRows: FlatDisplayRow[] = useMemo(() => {
    const out: FlatDisplayRow[] = [];
    const pushLayer = (layer: TimelineLayerRow) => {
      out.push({ kind: 'root', row: layer });
      if (layer.expanded) {
        for (const child of layer.children) {
          out.push({ kind: 'child', row: child });
        }
        for (const nested of layer.nestedLayers) {
          pushLayer(nested);
        }
      }
    };
    for (const root of rootRows) {
      if (root.kind === 'layer') {
        pushLayer(root);
      } else {
        out.push({ kind: 'root', row: root });
      }
    }
    return out;
  }, [rootRows]);

  useEffect(() => {
    if (!isScrubPlaying) return;
    let last = performance.now();
    let rafId = 0;
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      const cur = useEditorStore.getState().playheadMs;
      const next = cur + dt;
      if (timelineLoop) {
        const loopEnd = Math.max(100, durationMs);
        if (next >= loopEnd) {
          setPlayheadMs(0);
          rafId = requestAnimationFrame(tick);
          return;
        }
      }
      setPlayheadMs(next);
      if (next > workspaceExtentMs) {
        setWorkspaceExtentMs(next + 4000);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isScrubPlaying, durationMs, timelineLoop, workspaceExtentMs, setPlayheadMs]);

  if (!doc || !activeSceneId || !doc.scenes[activeSceneId]) return null;

  const snapTime = (rawMs: Ms): Ms => {
    const clamped = Math.max(0, Math.round(rawMs));
    if (!timelineSnap) return clamped;
    const grid = 50;
    const snappedGrid = Math.round(clamped / grid) * grid;
    if (Math.abs(clamped - playheadMs) * pxPerMs < 6) {
      setSnapGuideMs(playheadMs);
      return playheadMs;
    }
    setSnapGuideMs(snappedGrid);
    return snappedGrid;
  };

  const formatTimecode = (ms: Ms) => `${(ms / 1000).toFixed(2)}s`;

  const handleRulerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const updateFromClient = (clientX: number) => {
      const x = Math.max(0, clientX - rect.left);
      const ms = Math.max(0, Math.round(x / pxPerMs));
      setPlayheadMs(ms);
      if (ms > workspaceExtentMs) {
        setWorkspaceExtentMs(ms + 2000);
      }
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

  const startLayerAnimDrag = (
    layer: TimelineLayerRow,
    mode: 'move' | 'trimLeft' | 'trimRight',
    e: React.PointerEvent
  ) => {
    e.stopPropagation();
    selectObjects([layer.objectId]);
    if (layer.locked || layer.animStartMs === null || layer.animEndMs === null) return;

    const origStart = layer.animStartMs;
    const origEnd = layer.animEndMs;
    const origSpan = origEnd - origStart;
    if ((mode === 'trimLeft' || mode === 'trimRight') && origSpan <= 0) return;

    const startX = e.clientX;
    let moved = false;
    let finalStart = origStart;
    let finalEnd = origEnd;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      if (Math.abs(dx) > 3) moved = true;
      const delta = Math.round(dx / pxPerMs);
      if (mode === 'move') {
        const nextStart = Math.max(0, snapTime(origStart + delta));
        finalStart = nextStart;
        finalEnd = nextStart + origSpan;
      } else if (mode === 'trimLeft') {
        finalStart = Math.max(0, Math.min(origEnd - 50, snapTime(origStart + delta)));
        finalEnd = origEnd;
      } else {
        finalStart = origStart;
        finalEnd = Math.max(origStart + 50, snapTime(origEnd + delta));
      }
      setDragLayerAnim({ objectId: layer.objectId, startMs: finalStart, endMs: finalEnd });
      if (finalEnd > workspaceExtentMs) {
        setWorkspaceExtentMs(finalEnd + 2000);
      }
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      setSnapGuideMs(null);
      setDragLayerAnim(null);
      if (!moved || (finalStart === origStart && finalEnd === origEnd)) return;

      const localActions = getObjectLocalActions(doc, activeSceneId, layer.objectId);
      const mapSceneTime = (sceneT: Ms): Ms => {
        if (mode === 'move' || origSpan === 0) {
          return Math.max(0, sceneT + (finalStart - origStart));
        }
        const ratio = (sceneT - origStart) / origSpan;
        return Math.max(0, Math.round(finalStart + ratio * (finalEnd - finalStart)));
      };

      for (const act of localActions) {
        const origin = act.schedule.kind === 'objectTime' ? layer.startMs : 0;
        const mapLocal = (localT: Ms) => Math.max(0, mapSceneTime(origin + localT) - origin);
        const nextTiming =
          act.schedule.timing.kind === 'range'
            ? {
                ...act.schedule.timing,
                range: {
                  startMs: mapLocal(act.schedule.timing.range.startMs),
                  endMs: Math.max(
                    mapLocal(act.schedule.timing.range.startMs) + 33,
                    mapLocal(act.schedule.timing.range.endMs)
                  ),
                },
              }
            : {
                ...act.schedule.timing,
                atMs: mapLocal(act.schedule.timing.atMs),
              };
        const nextChannels = act.channelTracks.map((ch) => ({
          ...ch,
          keyframes: ch.keyframes.map((k) => ({
            ...k,
            timeMs: mapLocal(k.timeMs),
          })),
        }));
        dispatch(
          {
            type: 'replaceAction',
            actionId: act.id,
            next: {
              ...act,
              schedule: { ...act.schedule, timing: nextTiming },
              channelTracks: nextChannels,
            },
          },
          mode === 'move' ? `Move ${layer.label} animations` : `Retime ${layer.label} animations`
        );
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const startClipDrag = (
    clipId: string,
    origStart: Ms,
    origEnd: Ms,
    locked: boolean,
    mode: 'move' | 'trimLeft' | 'trimRight',
    e: React.PointerEvent,
    indefinite?: boolean
  ) => {
    e.stopPropagation();
    if (locked) return;
    const startX = e.clientX;
    let moved = false;
    let finalStart = origStart;
    let finalEnd = origEnd;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      if (Math.abs(dx) > 3) moved = true;
      const delta = Math.round(dx / pxPerMs);
      if (mode === 'trimRight') {
        finalEnd = Math.max(origStart + 100, snapTime(origEnd + delta));
        setDragClip({ clipId, startMs: origStart, endMs: finalEnd });
      } else if (mode === 'trimLeft') {
        finalStart = Math.max(0, Math.min(origEnd - 100, snapTime(origStart + delta)));
        setDragClip({ clipId, startMs: finalStart, endMs: origEnd });
      } else {
        finalStart = Math.max(0, snapTime(origStart + delta));
        finalEnd = finalStart + (origEnd - origStart);
        setDragClip({ clipId, startMs: finalStart, endMs: finalEnd });
      }
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      setSnapGuideMs(null);
      setDragClip(null);
      if (!moved) return;
      if (mode === 'trimRight' && finalEnd !== origEnd) {
        dispatch({ type: 'trimClip', clipId: clipId as never, range: { startMs: origStart, endMs: finalEnd }, indefinite: false });
      } else if (mode === 'trimLeft' && finalStart !== origStart) {
        dispatch({ type: 'trimClip', clipId: clipId as never, range: { startMs: finalStart, endMs: origEnd }, indefinite });
      } else if (mode === 'move' && finalStart !== origStart) {
        dispatch({ type: 'moveClip', clipId: clipId as never, startMs: finalStart });
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const startPresetDrag = (
    row: TimelinePresetChildRow,
    mode: 'move' | 'trimLeft' | 'trimRight',
    e: React.PointerEvent
  ) => {
    e.stopPropagation();
    selectObjects([row.ownerId]);
    selectAction(row.actionId);
    const timing = row.action.schedule.timing;
    if (timing.kind !== 'range') return;

    const startX = e.clientX;
    const origLocalStart = timing.range.startMs;
    const origLocalEnd = timing.range.endMs;
    let moved = false;
    let finalStart = origLocalStart;
    let finalEnd = origLocalEnd;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      if (Math.abs(dx) > 3) moved = true;
      const delta = Math.round(dx / pxPerMs);
      if (mode === 'trimRight') {
        finalEnd = Math.max(origLocalStart + 50, snapTime(origLocalEnd + delta));
        setDragPreset({
          actionId: row.actionId,
          startSceneMs: row.clipStartMs + origLocalStart,
          endSceneMs: row.clipStartMs + finalEnd,
        });
      } else if (mode === 'trimLeft') {
        finalStart = Math.max(0, Math.min(origLocalEnd - 50, snapTime(origLocalStart + delta)));
        setDragPreset({
          actionId: row.actionId,
          startSceneMs: row.clipStartMs + finalStart,
          endSceneMs: row.clipStartMs + origLocalEnd,
        });
      } else {
        const len = origLocalEnd - origLocalStart;
        finalStart = Math.max(0, snapTime(origLocalStart + delta));
        finalEnd = finalStart + len;
        setDragPreset({
          actionId: row.actionId,
          startSceneMs: row.clipStartMs + finalStart,
          endSceneMs: row.clipStartMs + finalEnd,
        });
      }
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      setSnapGuideMs(null);
      setDragPreset(null);
      if (!moved || (finalStart === origLocalStart && finalEnd === origLocalEnd)) return;
      dispatch({
        type: 'replaceAction',
        actionId: row.actionId,
        next: {
          ...row.action,
          schedule: {
            ...row.action.schedule,
            timing: { ...timing, range: { startMs: finalStart, endMs: finalEnd } },
          },
        },
      });
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const startHeightResize = (e: React.PointerEvent) => {
    e.preventDefault();
    const startY = e.clientY;
    const origH = timelineHeightPx;
    const onMove = (ev: PointerEvent) => {
      setTimelineHeightPx(Math.max(160, Math.min(520, origH + (startY - ev.clientY))));
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const startColResize = (e: React.PointerEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const origW = headerWidthPx;
    const onMove = (ev: PointerEvent) => {
      setHeaderWidthPx(Math.max(140, Math.min(360, origW + (ev.clientX - startX))));
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const selectedActivity = selectedActivityId ? doc.activities[selectedActivityId] : undefined;
  const activityRuleBuckets = selectedActivity ? getRulesForActivity(doc, selectedActivity.id) : null;
  const evaluated = evaluateSceneVisualState(doc, activeSceneId, playheadMs);
  const deletableInfo = getDeletableSelectionInfo(doc, {
    activeSceneId,
    selectedKeys,
    selectedPropertyTrack,
    selectedActionId,
    selectedRuleId,
    selectedClipId,
    selectedActivityId,
    selectedObjectIds,
  });

  const keyTargetObjectId = selectedPropertyTrack?.ownerId ?? selectedObjectIds[0];
  const prevKeyMs = keyTargetObjectId
    ? previousKeyTime(doc, activeSceneId, keyTargetObjectId, playheadMs)
    : undefined;
  const nextKeyMs = keyTargetObjectId
    ? nextKeyTime(doc, activeSceneId, keyTargetObjectId, playheadMs)
    : undefined;

  const displayDurationMs = Math.max(
    durationMs,
    dragClip?.endMs ?? 0,
    dragLayerAnim?.endMs ?? 0,
    dragPreset?.endSceneMs ?? 0,
    playheadMs,
    workspaceExtentMs
  );
  const totalWidthPx = Math.max(800, Math.round((displayDurationMs + 4000) * pxPerMs));
  const rulerMaxMs = Math.max(displayDurationMs, Math.ceil(totalWidthPx / pxPerMs));
  const tickStepMs = pxPerMs >= 0.16 ? 500 : pxPerMs >= 0.07 ? 1000 : 2000;
  const minorStepMs = tickStepMs / 4;
  const secondTicks = Array.from(
    { length: Math.floor(rulerMaxMs / tickStepMs) + 1 },
    (_, i) => i * tickStepMs
  );
  const minorTicks = Array.from(
    { length: Math.floor(rulerMaxMs / minorStepMs) + 1 },
    (_, i) => i * minorStepMs
  ).filter((t) => t % tickStepMs !== 0);

  const fitTimelineToWidth = () => {
    const area = tracksAreaRef.current;
    if (!area || durationMs <= 0) return;
    const usable = Math.max(240, area.clientWidth - 48);
    updatePreferences({ timelineZoom: Math.max(0.04, Math.min(0.4, usable / durationMs)) });
  };

  return (
    <div className="cs-bottom-area">
      {selectedActivity && activityRuleBuckets && (
        <div className="cs-states-strip" role="region" aria-label="Interaction States">
          <span className="cs-states-strip__label">Interaction States:</span>
          {(selectedActivity.kind === 'tapClick'
            ? getStatesForTapMode(getTapMode(selectedActivity.config))
            : (['before', 'correct', 'incorrect', 'hint', 'completed'] as const)
          ).map((st) => {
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
                <span>{STATE_LABELS[st]}</span>
                <span className="cs-state-chip__count tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <div
        ref={timelineRef}
        className={`cs-timeline ${timelineCollapsed ? 'cs-timeline--collapsed' : ''}`}
      >
        {!timelineCollapsed && (
          <div
            className="cs-timeline__height-resizer"
            role="separator"
            aria-orientation="horizontal"
            aria-label="Resize timeline height"
            onPointerDown={startHeightResize}
          />
        )}
        <div className="cs-timeline__toolbar">
          <div className="cs-timeline__left-tools">
            <span className="cs-timeline__title">Motion Timeline</span>
          </div>

          <div className="cs-timeline__transport">
            <Tooltip label="Jump to start" placement="top">
              <button
                type="button"
                className="cs-tool-btn"
                aria-label="Jump to start"
                onClick={() => setPlayheadMs(0)}
              >
                <SkipBack size={13} />
              </button>
            </Tooltip>
            <Tooltip label={isScrubPlaying ? 'Pause' : 'Play'} shortcut="Space" placement="top">
              <button
                type="button"
                className="cs-tool-btn"
                aria-label={isScrubPlaying ? 'Pause timeline scrub' : 'Play timeline scrub'}
                onClick={() => toggleTimelinePlaying()}
              >
                {isScrubPlaying ? <Pause size={14} /> : <Play size={14} />}
              </button>
            </Tooltip>
            <Tooltip label="Jump to end" placement="top">
              <button
                type="button"
                className="cs-tool-btn"
                aria-label="Jump to end"
                onClick={() => setPlayheadMs(durationMs)}
              >
                <SkipForward size={13} />
              </button>
            </Tooltip>
            <span className="cs-timeline__timecode tabular-nums">
              {formatTimecode(playheadMs)}
            </span>
            <Tooltip label="Loop playback" placement="top">
              <button
                type="button"
                className={`cs-tool-btn ${timelineLoop ? 'cs-tool-btn--active' : ''}`}
                aria-label="Loop playback"
                aria-pressed={timelineLoop}
                onClick={() => setTimelineLoop(!timelineLoop)}
              >
                <Repeat size={13} />
              </button>
            </Tooltip>
            <Tooltip
              label={
                isScrubPlaying
                  ? 'Pause playback to toggle auto-keyframe'
                  : autoKeyframe
                    ? 'Auto-keyframe: On'
                    : 'Auto-keyframe: Off'
              }
              placement="top"
              disabled={isScrubPlaying}
            >
              <button
                type="button"
                className={`cs-tool-btn cs-timeline__record-btn ${autoKeyframe ? 'cs-timeline__record-btn--active' : ''}`}
                aria-label={autoKeyframe ? 'Disable auto-keyframe recording' : 'Enable auto-keyframe recording'}
                aria-pressed={autoKeyframe}
                disabled={isScrubPlaying}
                onClick={() => setAutoKeyframe(!autoKeyframe)}
              >
                <svg
                  viewBox="0 0 16 16"
                  width="14"
                  height="14"
                  aria-hidden="true"
                  className="cs-timeline__diamond-icon"
                >
                  <path d="M8 2.25L13.75 8L8 13.75L2.25 8Z" />
                </svg>
              </button>
            </Tooltip>
            <Tooltip label={timelineSnap ? 'Snapping ON' : 'Snapping OFF'} placement="top">
              <button
                type="button"
                className={`cs-tool-btn ${timelineSnap ? 'cs-tool-btn--active' : ''}`}
                aria-label="Toggle timeline snapping"
                aria-pressed={timelineSnap}
                onClick={() => setTimelineSnap(!timelineSnap)}
              >
                <Magnet size={13} />
              </button>
            </Tooltip>
            <Tooltip label="Previous keyframe" placement="top" disabled={prevKeyMs === undefined}>
              <button
                type="button"
                className="cs-tool-btn"
                aria-label="Previous keyframe"
                disabled={prevKeyMs === undefined}
                onClick={() => {
                  if (prevKeyMs !== undefined) setPlayheadMs(prevKeyMs);
                }}
              >
                <ChevronLeft size={13} />
              </button>
            </Tooltip>
            <Tooltip label="Next keyframe" placement="top" disabled={nextKeyMs === undefined}>
              <button
                type="button"
                className="cs-tool-btn"
                aria-label="Next keyframe"
                disabled={nextKeyMs === undefined}
                onClick={() => {
                  if (nextKeyMs !== undefined) setPlayheadMs(nextKeyMs);
                }}
              >
                <ChevronRight size={13} />
              </button>
            </Tooltip>
            {selectedKeys.length > 0 && (
              <>
                {selectedSegment && (
                  <>
                    <button
                      ref={easingBtnRef}
                      type="button"
                      className={`cs-tool-btn ${easingOpen ? 'cs-tool-btn--active' : ''}`}
                      aria-label="Edit keyframe easing"
                      title={`Outgoing easing: ${getEasingLabel(selectedSegment.left.easingToNext)}`}
                      onClick={() => setEasingOpen((v) => !v)}
                    >
                      <Activity size={12} />
                    </button>
                    <EasingEditorPopover
                      open={easingOpen}
                      anchorEl={easingBtnRef.current}
                      value={selectedSegment.isPose ? 'hold' : selectedSegment.left.easingToNext}
                      disabledHoldOnly={selectedSegment.isPose}
                      durationSeconds={Math.max(
                        0.05,
                        (selectedSegment.right.timeMs - selectedSegment.left.timeMs) / 1000
                      )}
                      previewTarget={
                        selectedSegment.targetObjId
                          ? {
                              objectId: selectedSegment.targetObjId,
                              startMs: selectedSegment.clipStart + selectedSegment.left.timeMs,
                              endMs: selectedSegment.clipStart + selectedSegment.right.timeMs,
                              actionId: selectedSegment.action.id,
                              trackChannel: selectedSegment.channel.property,
                              keyId: selectedSegment.left.id,
                            }
                          : undefined
                      }
                      onClose={() => setEasingOpen(false)}
                      onChange={updateSelectedSegmentEasing}
                    />
                  </>
                )}
                <Tooltip label="Copy selected keyframes" shortcut="Cmd/Ctrl + C" placement="top">
                  <button
                    type="button"
                    className="cs-tool-btn"
                    aria-label="Copy selected keyframes"
                    onClick={() => setCopiedKeys(copySelectedKeyframes(doc, selectedKeys))}
                  >
                    <Copy size={12} />
                  </button>
                </Tooltip>
              </>
            )}
            <Tooltip label={deletableInfo.label} shortcut="Delete" placement="top" disabled={!deletableInfo.canDelete}>
              <button
                type="button"
                className="cs-tool-btn cs-tool-btn--danger"
                aria-label={deletableInfo.label}
                disabled={!deletableInfo.canDelete}
                onClick={() => deleteTimelineSelection(doc, useEditorStore.getState(), dispatch)}
              >
                <Trash2 size={12} />
              </button>
            </Tooltip>
            {copiedKeys.length > 0 && keyTargetObjectId && (
              <Tooltip label="Paste keyframes at playhead" shortcut="Cmd/Ctrl + V" placement="top">
                <button
                  type="button"
                  className="cs-tool-btn"
                  aria-label="Paste keyframes at playhead"
                  onClick={() =>
                    pasteKeyframesAtPlayhead(
                      doc,
                      activeSceneId,
                      keyTargetObjectId,
                      playheadMs,
                      copiedKeys,
                      dispatch
                    )
                  }
                >
                  <ClipboardPaste size={12} />
                </button>
              </Tooltip>
            )}
          </div>

          <div className="cs-timeline__right-tools">
            <Tooltip label="Zoom out timeline" placement="top">
              <button
                type="button"
                className="cs-tool-btn"
                aria-label="Zoom out timeline"
                onClick={() => updatePreferences({ timelineZoom: Math.max(0.04, pxPerMs - 0.03) })}
              >
                <ZoomOut size={14} />
              </button>
            </Tooltip>
            <Tooltip label="Zoom in timeline" placement="top">
              <button
                type="button"
                className="cs-tool-btn"
                aria-label="Zoom in timeline"
                onClick={() => updatePreferences({ timelineZoom: Math.min(0.4, pxPerMs + 0.03) })}
              >
                <ZoomIn size={14} />
              </button>
            </Tooltip>
            <Tooltip label="Fit scene to timeline" placement="top">
              <button
                type="button"
                className="cs-tool-btn"
                aria-label="Fit scene to timeline"
                onClick={fitTimelineToWidth}
              >
                <Maximize2 size={13} />
              </button>
            </Tooltip>
            <Tooltip label={timelineCollapsed ? 'Expand timeline' : 'Collapse timeline'} placement="top">
              <button
                type="button"
                className="cs-tool-btn"
                aria-label={timelineCollapsed ? 'Expand timeline' : 'Collapse timeline'}
                onClick={toggleTimelineCollapsed}
              >
                {timelineCollapsed ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
            </Tooltip>
          </div>
        </div>

        {!timelineCollapsed && (
          <div className="cs-timeline__body">
            {/* Left Dynamic Layer Tree Headers */}
            <div
              className="cs-timeline__headers"
              ref={headersRef}
              onScroll={(e) => {
                if (tracksAreaRef.current) tracksAreaRef.current.scrollTop = e.currentTarget.scrollTop;
              }}
            >
              <div className="cs-timeline__ruler-spacer">Layers</div>
              {flatRows.length === 0 ? (
                <div className="cs-timeline__empty-msg">No layers in scene</div>
              ) : (
                flatRows.map((item) => {
                  if (item.kind === 'root') {
                    const r = item.row;
                    if (r.kind === 'layer') {
                      const layer: TimelineLayerRow = r;
                      const isSel =
                        selectedObjectIds.includes(layer.objectId) &&
                        !selectedPropertyTrack &&
                        !selectedActionId &&
                        !selectedRuleId;
                      const hasChildren = layer.children.length > 0 || layer.nestedLayers.length > 0;
                      return (
                        <div
                          key={layer.id}
                          data-layer-object-id={layer.objectId}
                          className={`cs-motion-row-header ${isSel ? 'cs-motion-row-header--selected' : ''}`}
                          style={layer.depth > 0 ? { paddingInlineStart: `${8 + layer.depth * 14}px` } : undefined}
                          onClick={() => selectObjects([layer.objectId])}
                        >
                          <button
                            type="button"
                            className="cs-motion-row-header__chevron"
                            disabled={!hasChildren}
                            aria-label={layer.expanded ? `Collapse ${layer.label}` : `Expand ${layer.label}`}
                            aria-expanded={hasChildren ? layer.expanded : undefined}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (hasChildren) toggleLayerExpanded(layer.objectId);
                            }}
                          >
                            {hasChildren ? (
                              layer.expanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />
                            ) : null}
                          </button>
                          {renderLayerIcon(layer.objectKind)}
                          <span className="cs-motion-row-header__label" title={layer.label}>
                            {layer.label}
                          </span>
                          <div className="cs-motion-row-header__actions">
                            <button
                              type="button"
                              className="cs-tool-btn"
                              aria-label={`Toggle ${layer.label} visibility`}
                              onClick={(e) => {
                                e.stopPropagation();
                                dispatch({
                                  type: 'updateSceneObject',
                                  objectId: layer.objectId,
                                  patch: { editorHidden: !layer.hidden },
                                });
                              }}
                            >
                              {layer.hidden ? <EyeOff size={11} /> : <Eye size={11} />}
                            </button>
                            <button
                              type="button"
                              className="cs-tool-btn"
                              aria-label={`Toggle ${layer.label} lock`}
                              onClick={(e) => {
                                e.stopPropagation();
                                dispatch({
                                  type: 'updateSceneObject',
                                  objectId: layer.objectId,
                                  patch: { editorLocked: !layer.locked },
                                });
                              }}
                            >
                              {layer.locked ? <Lock size={11} /> : <Unlock size={11} />}
                            </button>
                          </div>
                        </div>
                      );
                    }
                    if (r.kind === 'audio') {
                      const audio: TimelineAudioRow = r;
                      const isSel = selectedClipId === audio.clipId;
                      return (
                        <div
                          key={audio.id}
                          className={`cs-motion-row-header ${isSel ? 'cs-motion-row-header--selected' : ''}`}
                          onClick={() => selectClip(audio.clipId)}
                        >
                          <span className="cs-motion-row-header__chevron" />
                          <Music size={12} className="cs-motion-row-header__icon cs-motion-row-header__icon--audio" />
                          <span className="cs-motion-row-header__label" title={audio.label}>
                            {audio.label}
                          </span>
                          <div className="cs-motion-row-header__actions">
                            <button
                              type="button"
                              className="cs-tool-btn"
                              aria-label={`Mute ${audio.label}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                dispatch({
                                  type: 'updateTrack',
                                  trackId: audio.trackId,
                                  patch: { audio: { muted: !audio.muted, solo: false } },
                                });
                              }}
                            >
                              {audio.muted ? <VolumeX size={11} /> : <Volume2 size={11} />}
                            </button>
                          </div>
                        </div>
                      );
                    }
                    const act: TimelineActivityRow = r;
                    const isSel = selectedActivityId === act.activityId;
                    return (
                      <div
                        key={act.id}
                        className={`cs-motion-row-header ${isSel ? 'cs-motion-row-header--selected' : ''}`}
                        onClick={() => selectActivity(act.activityId)}
                      >
                        <span className="cs-motion-row-header__chevron" />
                        <Flag size={12} className="cs-motion-row-header__icon cs-motion-row-header__icon--activity" />
                        <span className="cs-motion-row-header__label" title={act.label}>
                          {act.label}
                        </span>
                      </div>
                    );
                  }

                  const child = item.row;
                  const isParentSel =
                    selectedObjectIds.includes(child.ownerId) &&
                    !selectedPropertyTrack &&
                    !selectedActionId &&
                    !selectedRuleId;
                  const isSel =
                    (child.kind === 'preset' && selectedActionId === child.actionId) ||
                    (child.kind === 'property' &&
                      selectedPropertyTrack?.ownerId === child.ownerId &&
                      selectedPropertyTrack?.property === child.property) ||
                    (child.kind === 'interaction' && selectedRuleId === child.ruleId);

                  const ownerObj = doc.objects[child.ownerId];
                  const evObj = evaluated[child.ownerId];
                  let propValueReadout: string | null = null;
                  if (child.kind === 'property' && isSel && ownerObj) {
                    const t = evObj?.transform ?? ownerObj.transform;
                    if (child.property === 'position') {
                      propValueReadout = `${Math.round(t.position.x)}, ${Math.round(t.position.y)}`;
                    } else if (child.property === 'scale') {
                      propValueReadout = `${(t.scale?.x ?? 1).toFixed(2)}×`;
                    } else if (child.property === 'rotation') {
                      propValueReadout = `${Math.round(t.rotationDeg)}°`;
                    } else if (child.property === 'opacity') {
                      propValueReadout = `${Math.round((evObj?.opacity ?? ownerObj.opacity) * 100)}%`;
                    } else if (child.property === 'width') {
                      propValueReadout = `${Math.round(t.size.width)}`;
                    } else if (child.property === 'height') {
                      propValueReadout = `${Math.round(t.size.height)}`;
                    }
                  }

                  const isTrackableProp =
                    child.kind === 'property' &&
                    ['position', 'scale', 'rotation', 'width', 'height', 'cornerRadius', 'fill', 'stroke'].includes(
                      child.property
                    );
                  const hasKeyAtPlayhead =
                    child.kind === 'property' &&
                    child.keyframes.some((k) => Math.abs(k.sceneTimeMs - playheadMs) <= 10);

                  return (
                    <div
                      key={child.id}
                      className={`cs-motion-row-header cs-motion-row-header--child ${
                        isSel
                          ? 'cs-motion-row-header--selected'
                          : isParentSel
                            ? 'cs-motion-row-header--parent-selected'
                            : ''
                      }`}
                      onClick={() => {
                        if (child.kind === 'property') {
                          selectPropertyTrack({ ownerId: child.ownerId, property: child.property });
                        } else if (child.kind === 'preset') {
                          selectObjects([child.ownerId]);
                          selectAction(child.actionId);
                        } else if (child.kind === 'interaction') {
                          selectRule(child.ruleId, child.ownerId);
                        }
                      }}
                    >
                      {child.kind === 'preset' ? (
                        <Sparkles size={13} className="cs-motion-row-header__icon" />
                      ) : child.kind === 'interaction' ? (
                        <MousePointerClick size={13} className="cs-motion-row-header__icon cs-motion-row-header__icon--activity" />
                      ) : (
                        renderPropertyIcon(child.property)
                      )}
                      <span className="cs-motion-row-header__label" title={child.label}>
                        {child.label}
                      </span>
                      {propValueReadout && (
                        <span className="cs-motion-row-header__value tabular-nums">{propValueReadout}</span>
                      )}
                      {isTrackableProp && ownerObj && (
                        <button
                          type="button"
                          className={`cs-motion-row-header__key-btn ${
                            hasKeyAtPlayhead ? 'cs-motion-row-header__key-btn--active' : ''
                          }`}
                          title={
                            hasKeyAtPlayhead
                              ? `Remove ${child.label} keyframe at playhead`
                              : `Add ${child.label} keyframe at playhead`
                          }
                          aria-label={`Toggle ${child.label} keyframe at playhead`}
                          onClick={(e) => {
                            e.stopPropagation();
                            const t = evObj?.transform ?? ownerObj.transform;
                            const val =
                              child.property === 'position'
                                ? JSON.stringify(t.position)
                                : child.property === 'scale'
                                  ? JSON.stringify(t.scale ?? { x: 1, y: 1 })
                                  : child.property === 'rotation'
                                    ? t.rotationDeg
                                    : child.property === 'width'
                                      ? t.size.width
                                      : child.property === 'height'
                                        ? t.size.height
                                        : 0;
                            togglePropertyKeyframe(
                              doc,
                              activeSceneId,
                              ownerObj,
                              child.property as TrackableProperty,
                              val,
                              playheadMs,
                              dispatch
                            );
                          }}
                        >
                          <span />
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            <div
              className="cs-timeline__col-resizer"
              role="separator"
              aria-orientation="vertical"
              aria-label="Resize layers column"
              onPointerDown={startColResize}
            />

            {/* Right Synchronized Time Lanes */}
            <div
              className="cs-timeline__lanes"
              ref={tracksAreaRef}
              onDragOver={(e) => {
                if (e.dataTransfer.types.includes('application/x-canopy-audio-asset')) {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = 'copy';
                }
              }}
              onDrop={(e) => {
                const assetId = e.dataTransfer.getData('application/x-canopy-audio-asset');
                if (!assetId || !doc || !activeSceneId) return;
                e.preventDefault();
                const rect = e.currentTarget.getBoundingClientRect();
                const x = Math.max(0, e.clientX - rect.left + e.currentTarget.scrollLeft);
                const startMs = Math.max(0, Math.round(x / pxPerMs));
                const scene = doc.scenes[activeSceneId];
                if (!scene) return;
                let trackId = scene.trackOrder.find(
                  (tid) => doc.tracks[tid]?.kind === 'audio' && !doc.tracks[tid]?.editorLocked
                );
                if (!trackId) {
                  const res = dispatch({ type: 'addTrack', sceneId: activeSceneId, kind: 'audio', name: 'Audio 1' });
                  if (res.ok && res.changedEntityIds[0]) {
                    trackId = res.changedEntityIds[0] as typeof trackId;
                  }
                }
                if (trackId) {
                  dispatch({
                    type: 'insertAudioClip',
                    assetId: assetId as AudioAsset['id'],
                    trackId,
                    startMs,
                  });
                }
              }}
              onScroll={(e) => {
                const el = e.currentTarget;
                if (headersRef.current) headersRef.current.scrollTop = el.scrollTop;
                if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 200) {
                  const nextExtent = Math.ceil((el.scrollLeft + el.clientWidth + 600) / pxPerMs);
                  if (nextExtent > workspaceExtentMs) {
                    setWorkspaceExtentMs(nextExtent);
                  }
                }
              }}
            >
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
                {minorTicks.map((t) => (
                  <div
                    key={`m_${t}`}
                    className="cs-timeline__minor-tick"
                    style={{ left: `${Math.round(t * pxPerMs)}px` }}
                  />
                ))}
                <div
                  className={`cs-timeline__playhead-cap ${autoKeyframe ? 'cs-timeline__playhead-cap--recording' : ''}`}
                  style={{ left: `${Math.round(playheadMs * pxPerMs)}px` }}
                />
              </div>

              <div className="cs-timeline__tracks" style={{ width: `${totalWidthPx}px` }}>
                {secondTicks.map((t) => (
                  <div
                    key={`grid_${t}`}
                    className="cs-timeline__grid-line"
                    style={{ left: `${Math.round(t * pxPerMs)}px` }}
                  />
                ))}
                {flatRows.map((item) => {
                  if (item.kind === 'root') {
                    const r = item.row;
                    if (r.kind === 'layer') {
                      const isSel =
                        selectedObjectIds.includes(r.objectId) &&
                        !selectedPropertyTrack &&
                        !selectedActionId &&
                        !selectedRuleId;
                      const isDraggingAnim = dragLayerAnim && dragLayerAnim.objectId === r.objectId;
                      const effStart = isDraggingAnim ? dragLayerAnim.startMs : r.animStartMs;
                      const effEnd = isDraggingAnim ? dragLayerAnim.endMs : r.animEndMs;
                      const hasAnim = effStart !== null && effEnd !== null;
                      const isSinglePoint = hasAnim && effEnd === effStart;
                      const left = hasAnim ? Math.round(effStart * pxPerMs) : 0;
                      const width = hasAnim
                        ? Math.max(10, Math.round((effEnd - effStart) * pxPerMs))
                        : 0;
                      return (
                        <div
                          key={r.id}
                          className={`cs-motion-lane ${isSel ? 'cs-motion-lane--selected' : ''}`}
                          onClick={() => selectObjects([r.objectId])}
                        >
                          {hasAnim && isSinglePoint && (
                            <div
                              className={`cs-motion-single-bar ${isSel ? 'cs-motion-single-bar--selected' : ''}`}
                              style={{ left }}
                              title={`${r.label}: keyframe at ${(effStart / 1000).toFixed(2)}s`}
                              onPointerDown={(e) => startLayerAnimDrag(r, 'move', e)}
                            >
                              <span />
                            </div>
                          )}
                          {hasAnim && !isSinglePoint && (
                            <div
                              className={`cs-motion-lifetime ${isSel ? 'cs-motion-lifetime--selected' : ''}`}
                              style={{ left, width }}
                              title={`${r.label}: ${(effStart / 1000).toFixed(2)}s – ${(effEnd / 1000).toFixed(2)}s`}
                              onPointerDown={(e) => startLayerAnimDrag(r, 'move', e)}
                            >
                              <div
                                className="cs-motion-lifetime__trim cs-motion-lifetime__trim--left"
                                onPointerDown={(e) => startLayerAnimDrag(r, 'trimLeft', e)}
                              />
                              {!r.expanded &&
                                r.summaryKeySceneTimes.map((t) => (
                                  <span
                                    key={t}
                                    className="cs-motion-summary-key"
                                    style={{ left: Math.round((t - effStart) * pxPerMs) }}
                                    title={`Keyframe at ${(t / 1000).toFixed(2)}s`}
                                  />
                                ))}
                              <div
                                className="cs-motion-lifetime__trim cs-motion-lifetime__trim--right"
                                onPointerDown={(e) => startLayerAnimDrag(r, 'trimRight', e)}
                              />
                            </div>
                          )}
                        </div>
                      );
                    }

                    if (r.kind === 'audio') {
                      const effRange =
                        dragClip && dragClip.clipId === r.clipId
                          ? { startMs: dragClip.startMs, endMs: dragClip.endMs }
                          : { startMs: r.startMs, endMs: r.endMs };
                      const left = Math.round(effRange.startMs * pxPerMs);
                      const width = Math.max(28, Math.round((effRange.endMs - effRange.startMs) * pxPerMs));
                      const isSel = selectedClipId === r.clipId;
                      const clip = doc.clips[r.clipId];
                      const audioAsset = doc.assets[r.assetId];
                      return (
                        <div key={r.id} className={`cs-motion-lane ${isSel ? 'cs-motion-lane--selected' : ''}`}>
                          <div
                            className={`cs-clip cs-clip--audio ${isSel ? 'cs-clip--selected' : ''}`}
                            style={{ left, width }}
                            onPointerDown={(e) => {
                              selectClip(r.clipId);
                              startClipDrag(r.clipId, r.startMs, r.endMs, r.locked, 'move', e);
                            }}
                          >
                            <div
                              className="cs-clip__trim-left"
                              onPointerDown={(e) => {
                                selectClip(r.clipId);
                                startClipDrag(r.clipId, r.startMs, r.endMs, r.locked, 'trimLeft', e);
                              }}
                            />
                            {audioAsset?.kind === 'audio' && clip?.kind === 'audio' ? (
                              <AudioWaveform
                                blobId={audioAsset.source.blobId}
                                sourceRange={clip.settings.sourceRange}
                              />
                            ) : (
                              <span className="cs-clip__label">{r.label}</span>
                            )}
                            <div
                              className="cs-clip__trim-right"
                              onPointerDown={(e) => {
                                selectClip(r.clipId);
                                startClipDrag(r.clipId, r.startMs, r.endMs, r.locked, 'trimRight', e);
                              }}
                            />
                          </div>
                        </div>
                      );
                    }

                    const effRange =
                      dragClip && dragClip.clipId === r.clipId
                        ? { startMs: dragClip.startMs, endMs: dragClip.endMs }
                        : { startMs: r.startMs, endMs: r.endMs };
                    const left = Math.round(effRange.startMs * pxPerMs);
                    const width = Math.max(20, Math.round((effRange.endMs - effRange.startMs) * pxPerMs));
                    const isSel = selectedActivityId === r.activityId;
                    return (
                      <div key={r.id} className={`cs-motion-lane ${isSel ? 'cs-motion-lane--selected' : ''}`}>
                        <div
                          className={`cs-clip cs-clip--interactive ${isSel ? 'cs-clip--selected' : ''}`}
                          style={{ left, width }}
                          onPointerDown={(e) => {
                            selectActivity(r.activityId);
                            startClipDrag(r.clipId, r.startMs, r.endMs, false, 'move', e);
                          }}
                        >
                          <div
                            className="cs-clip__trim-left"
                            onPointerDown={(e) => {
                              selectActivity(r.activityId);
                              startClipDrag(r.clipId, r.startMs, r.endMs, false, 'trimLeft', e);
                            }}
                          />
                          <span className="cs-clip__label">{r.label}</span>
                          <div
                            className="cs-clip__trim-right"
                            onPointerDown={(e) => {
                              selectActivity(r.activityId);
                              startClipDrag(r.clipId, r.startMs, r.endMs, false, 'trimRight', e);
                            }}
                          />
                        </div>
                      </div>
                    );
                  }

                  const child = item.row;
                  const isParentSel =
                    selectedObjectIds.includes(child.ownerId) &&
                    !selectedPropertyTrack &&
                    !selectedActionId &&
                    !selectedRuleId;
                  if (child.kind === 'property') {
                    const isPropSel =
                      selectedPropertyTrack?.ownerId === child.ownerId &&
                      selectedPropertyTrack?.property === child.property;
                    const effectiveKeys = child.keyframes.map((k) => {
                      const delta = dragKey?.keyId === k.keyId ? dragKey.deltaMs : 0;
                      return {
                        ...k,
                        displaySceneMs: Math.max(0, k.sceneTimeMs + delta),
                      };
                    });
                    return (
                      <div
                        key={child.id}
                        className={`cs-motion-lane cs-motion-lane--child ${
                          isPropSel
                            ? 'cs-motion-lane--selected cs-motion-lane--prop-selected'
                            : isParentSel
                              ? 'cs-motion-lane--parent-selected'
                              : ''
                        }`}
                        onPointerDown={() =>
                          selectPropertyTrack({ ownerId: child.ownerId, property: child.property })
                        }
                      >
                        {effectiveKeys.slice(0, -1).map((leftKey, idx) => {
                          const rightKey = effectiveKeys[idx + 1]!;
                          const segLeft = Math.round(leftKey.displaySceneMs * pxPerMs);
                          const segWidth = Math.max(
                            2,
                            Math.round((rightKey.displaySceneMs - leftKey.displaySceneMs) * pxPerMs)
                          );
                          const norm = normalizeEasing(leftKey.easingToNext);
                          const isPose = child.property === 'pose';
                          const isSegSelected =
                            segmentPopover?.keyId === leftKey.keyId ||
                            selectedKeys.some(
                              (sk) => sk.keyId === leftKey.keyId || sk.keyId === rightKey.keyId
                            );
                          const isSegHighlighted = isSegSelected || isPropSel;
                          const openSegEasing = (anchorEl: HTMLElement) => {
                            selectPropertyTrack({ ownerId: child.ownerId, property: child.property });
                            setSelectedKeys([
                              {
                                actionId: leftKey.actionId,
                                property: leftKey.property,
                                keyId: leftKey.keyId,
                              },
                            ]);
                            setSegmentPopover({
                              anchorEl,
                              actionId: leftKey.actionId,
                              property: leftKey.property,
                              keyId: leftKey.keyId,
                              easing: isPose ? 'hold' : leftKey.easingToNext,
                              durationSeconds: Math.max(
                                0.05,
                                (rightKey.sceneTimeMs - leftKey.sceneTimeMs) / 1000
                              ),
                              targetObjId: child.ownerId,
                              startMs: leftKey.sceneTimeMs,
                              endMs: rightKey.sceneTimeMs,
                              isPose,
                            });
                          };
                          return (
                            <React.Fragment key={`seg_${leftKey.keyId}`}>
                              <button
                                type="button"
                                className={`cs-motion-segment cs-motion-segment--${norm.kind} ${isSegHighlighted ? 'cs-motion-segment--selected' : ''}`}
                                style={{ left: segLeft, width: segWidth }}
                                aria-label={`${child.label} easing: ${getEasingLabel(leftKey.easingToNext)}`}
                                title={`${getEasingLabel(leftKey.easingToNext)} (click to edit easing)`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openSegEasing(e.currentTarget);
                                }}
                              />
                              {isSegHighlighted && segWidth >= 28 && (
                                <button
                                  type="button"
                                  className="cs-motion-easing-pill"
                                  style={{ left: segLeft + Math.round(segWidth / 2) }}
                                  aria-label={`Edit ${child.label} easing (${getEasingLabel(leftKey.easingToNext)})`}
                                  title={`Easing: ${getEasingLabel(leftKey.easingToNext)}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openSegEasing(e.currentTarget);
                                  }}
                                >
                                  <svg viewBox="0 0 14 14" width="11" height="11" aria-hidden="true">
                                    <path
                                      d={
                                        norm.kind === 'hold'
                                          ? 'M2.5 10.5H7.5V3.5H11.5'
                                          : 'M2.5 11.5C5.5 11.5 8.5 2.5 11.5 2.5'
                                      }
                                    />
                                  </svg>
                                </button>
                              )}
                            </React.Fragment>
                          );
                        })}
                        {child.keyframes.map((key) => {
                          const isKeySel = selectedKeys.some(
                            (sk) =>
                              sk.actionId === key.actionId &&
                              sk.property === key.property &&
                              sk.keyId === key.keyId
                          );
                          const delta = dragKey?.keyId === key.keyId ? dragKey.deltaMs : 0;
                          const displaySceneMs = Math.max(0, key.sceneTimeMs + delta);
                          return (
                            <button
                              type="button"
                              key={key.keyId}
                              className={`cs-timeline-key cs-motion-key ${isKeySel ? 'cs-timeline-key--selected' : ''} ${key.outOfRange ? 'cs-motion-key--out' : ''}`}
                              aria-label={`${child.label} key at ${(key.sceneTimeMs / 1000).toFixed(2)}s`}
                              aria-pressed={isKeySel}
                              style={{ left: Math.round(displaySceneMs * pxPerMs) }}
                              onPointerDown={(e) => {
                                e.stopPropagation();
                                const startX = e.clientX;
                                let moved = false;
                                let finalDelta = 0;
                                e.currentTarget.setPointerCapture(e.pointerId);

                                const onMove = (ev: PointerEvent) => {
                                  const dx = ev.clientX - startX;
                                  if (Math.abs(dx) > 3) moved = true;
                                  const rawTarget = key.sceneTimeMs + Math.round(dx / pxPerMs);
                                  const snapped = snapTime(rawTarget);
                                  finalDelta = snapped - key.sceneTimeMs;
                                  setDragKey({ keyId: key.keyId, deltaMs: finalDelta });
                                };

                                const onUp = () => {
                                  window.removeEventListener('pointermove', onMove);
                                  window.removeEventListener('pointerup', onUp);
                                  window.removeEventListener('pointercancel', onCancel);
                                  setSnapGuideMs(null);
                                  setDragKey(null);
                                  if (moved && finalDelta !== 0) {
                                    moveKeyframeByDelta(
                                      doc,
                                      { actionId: key.actionId, property: key.property, keyId: key.keyId },
                                      finalDelta,
                                      dispatch
                                    );
                                  } else {
                                    selectPropertyTrack({ ownerId: child.ownerId, property: child.property });
                                    toggleKeySelection(
                                      { actionId: key.actionId, property: key.property, keyId: key.keyId },
                                      e.shiftKey
                                    );
                                    setPlayheadMs(key.sceneTimeMs);
                                  }
                                };

                                const onCancel = () => {
                                  window.removeEventListener('pointermove', onMove);
                                  window.removeEventListener('pointerup', onUp);
                                  window.removeEventListener('pointercancel', onCancel);
                                  setSnapGuideMs(null);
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
                        })}
                      </div>
                    );
                  }

                  if (child.kind === 'preset') {
                    const eff =
                      dragPreset && dragPreset.actionId === child.actionId
                        ? { startSceneMs: dragPreset.startSceneMs, endSceneMs: dragPreset.endSceneMs }
                        : { startSceneMs: child.startSceneMs, endSceneMs: child.endSceneMs };
                    const left = Math.round(eff.startSceneMs * pxPerMs);
                    const width = Math.max(16, Math.round((eff.endSceneMs - eff.startSceneMs) * pxPerMs));
                    const isSel = selectedActionId === child.actionId;
                    return (
                      <div
                        key={child.id}
                        className={`cs-motion-lane cs-motion-lane--child ${
                          isSel
                            ? 'cs-motion-lane--selected'
                            : isParentSel
                              ? 'cs-motion-lane--parent-selected'
                              : ''
                        }`}
                      >
                        <div
                          className={`cs-motion-preset-bar ${isSel ? 'cs-motion-preset-bar--selected' : ''} ${!child.enabled ? 'cs-motion-preset-bar--disabled' : ''}`}
                          style={{ left, width }}
                          title={`${child.label} (${((eff.endSceneMs - eff.startSceneMs) / 1000).toFixed(2)}s)`}
                          onPointerDown={(e) => startPresetDrag(child, 'move', e)}
                        >
                          <div
                            className="cs-motion-preset-bar__trim cs-motion-preset-bar__trim--left"
                            onPointerDown={(e) => startPresetDrag(child, 'trimLeft', e)}
                          />
                          <span className="cs-motion-preset-bar__label">{child.label}</span>
                          <div
                            className="cs-motion-preset-bar__trim cs-motion-preset-bar__trim--right"
                            onPointerDown={(e) => startPresetDrag(child, 'trimRight', e)}
                          />
                        </div>
                      </div>
                    );
                  }

                  const isRuleSel = selectedRuleId === child.ruleId;
                  return (
                    <div
                      key={child.id}
                      className={`cs-motion-lane cs-motion-lane--child ${
                        isRuleSel
                          ? 'cs-motion-lane--selected'
                          : isParentSel
                            ? 'cs-motion-lane--parent-selected'
                            : ''
                      }`}
                      onClick={() => selectRule(child.ruleId, child.ownerId)}
                    >
                      <span
                        className={`cs-motion-interaction-badge ${isRuleSel ? 'cs-motion-interaction-badge--selected' : ''}`}
                        title={`Interaction trigger: ${child.label}`}
                      >
                        <MousePointerClick size={11} />
                        <span>{child.label}</span>
                      </span>
                    </div>
                  );
                })}

                {snapGuideMs !== null && (
                  <div
                    className="cs-timeline__snap-guide"
                    style={{ left: `${Math.round(snapGuideMs * pxPerMs)}px` }}
                  />
                )}

                <div
                  className={`cs-timeline__playhead ${autoKeyframe ? 'cs-timeline__playhead--recording' : ''}`}
                  style={{ left: `${Math.round(playheadMs * pxPerMs)}px` }}
                />
              </div>
            </div>
          </div>
        )}
        {segmentPopover && (
          <EasingEditorPopover
            open={true}
            anchorEl={segmentPopover.anchorEl}
            value={segmentPopover.easing}
            disabledHoldOnly={segmentPopover.isPose}
            durationSeconds={segmentPopover.durationSeconds}
            previewTarget={
              segmentPopover.targetObjId
                ? {
                    objectId: segmentPopover.targetObjId,
                    startMs: segmentPopover.startMs,
                    endMs: segmentPopover.endMs,
                    actionId: segmentPopover.actionId,
                    trackChannel: segmentPopover.property,
                    keyId: segmentPopover.keyId,
                  }
                : undefined
            }
            onClose={() => setSegmentPopover(null)}
            onChange={(nextEasing) => {
              const act = doc.actions[segmentPopover.actionId];
              if (!act) return;
              dispatch(
                {
                  type: 'replaceAction',
                  actionId: act.id,
                  next: {
                    ...act,
                    channelTracks: act.channelTracks.map((c) =>
                      c.property === segmentPopover.property
                        ? {
                            ...c,
                            keyframes: c.keyframes.map((k) =>
                              k.id === segmentPopover.keyId
                                ? { ...k, easingToNext: nextEasing }
                                : k
                            ),
                          }
                        : c
                    ),
                  },
                },
                'Change keyframe easing'
              );
              setSegmentPopover((prev) => (prev ? { ...prev, easing: nextEasing } : null));
            }}
          />
        )}
      </div>
    </div>
  );
};
