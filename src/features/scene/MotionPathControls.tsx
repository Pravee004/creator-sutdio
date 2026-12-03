import React, { useRef, useState } from 'react';
import {
  Activity,
  Eye,
  EyeOff,
  GitCommitHorizontal,
  Minus,
  Plus,
  RotateCcw,
  Spline,
  Unlink2,
} from 'lucide-react';
import { createId } from '../../domain/ids';
import type { Easing, Keyframe, SceneObject } from '../../domain/models';
import { useProjectStore } from '../../application/projectStore';
import { useEditorStore } from '../../application/editorStore';
import { evaluateSceneVisualState } from '../../engines/actions';
import { getEasingLabel } from '../../engines/easing';
import { getObjectClip, getObjectLocalActions } from '../../engines/timeline';
import { EasingEditorPopover } from './panels/EasingEditorPopover';
import {
  defaultChordHandles,
  parsePositionPoint,
  splitCubicDeCasteljau,
} from './motionPathGeometry';

export interface MotionPathControlsProps {
  object: SceneObject;
}

export const MotionPathControls: React.FC<MotionPathControlsProps> = ({ object }) => {
  const [easingOpen, setEasingOpen] = useState(false);
  const easingBtnRef = useRef<HTMLButtonElement | null>(null);
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);

  const playheadMs = useEditorStore((s) => s.playheadMs);
  const selectedKeys = useEditorStore((s) => s.selectedKeys);
  const showMotionPath = useEditorStore((s) => s.showMotionPath);
  const motionPathEditMode = useEditorStore((s) => s.motionPathEditMode);
  const setShowMotionPath = useEditorStore((s) => s.setShowMotionPath);
  const setMotionPathEditMode = useEditorStore((s) => s.setMotionPathEditMode);
  const setSelectedKeys = useEditorStore((s) => s.setSelectedKeys);

  if (!doc) return null;

  const localActions = getObjectLocalActions(doc, object.sceneId, object.id);
  const posAction = localActions.find(
    (a) =>
      a.name.startsWith('Property:') &&
      a.channelTracks.some((c) => c.property === 'position' && c.keyframes.length > 0)
  );
  const posChannel = posAction?.channelTracks.find((c) => c.property === 'position');
  if (!posAction || !posChannel || posChannel.keyframes.length === 0) return null;

  const keys = posChannel.keyframes.slice().sort((a, b) => a.timeMs - b.timeMs);
  const clip = getObjectClip(doc, object.id);
  const clipStart = clip?.range.startMs ?? 0;
  const clipEnd = clip?.kind === 'visual' && clip.indefinite ? Number.POSITIVE_INFINITY : (clip?.range.endMs ?? Number.POSITIVE_INFINITY);
  const localTimeMs = Math.max(0, Math.round(playheadMs - clipStart));
  const inClipBounds = playheadMs >= clipStart && playheadMs <= clipEnd;

  const selectedRef = selectedKeys.find(
    (sk) => sk.actionId === posAction.id && sk.property === 'position'
  );
  const selectedIdx = selectedRef
    ? keys.findIndex((k) => k.id === selectedRef.keyId)
    : keys.findIndex((k) => Math.abs(k.timeMs - localTimeMs) <= 1);
  const activeIdx = selectedIdx >= 0 ? selectedIdx : 0;
  const activeKey = keys[activeIdx];
  const segLeftIdx = activeIdx < keys.length - 1 ? activeIdx : Math.max(0, keys.length - 2);
  const segLeft = keys[segLeftIdx];
  const segRight = keys[segLeftIdx + 1];

  const isCubic = segLeft?.spatial?.outgoingSegmentMode === 'cubic';
  const tangentMode = activeKey?.spatial?.tangentMode ?? 'smooth';

  const commitKeys = (nextKeys: Keyframe<number | string>[], label: string) => {
    dispatch(
      {
        type: 'replaceAction',
        actionId: posAction.id,
        next: {
          ...posAction,
          channelTracks: posAction.channelTracks.map((c) =>
            c === posChannel ? { ...c, keyframes: nextKeys } : c
          ),
        },
      },
      label
    );
  };

  const toggleSegmentMode = (mode: 'linear' | 'cubic') => {
    if (!segLeft || !segRight || keys.length < 2) return;
    const p0 = parsePositionPoint(segLeft);
    const p3 = parsePositionPoint(segRight);
    const defaults = defaultChordHandles(p0, p3);

    const nextKeys = keys.map((k, idx) => {
      if (idx === segLeftIdx) {
        return {
          ...k,
          spatial: {
            ...k.spatial,
            outgoingSegmentMode: mode,
            outgoing: mode === 'cubic' ? k.spatial?.outgoing ?? defaults.outgoing : k.spatial?.outgoing,
          },
        };
      }
      if (idx === segLeftIdx + 1 && mode === 'cubic') {
        return {
          ...k,
          spatial: {
            ...k.spatial,
            incoming: k.spatial?.incoming ?? defaults.incoming,
          },
        };
      }
      return k;
    });
    commitKeys(nextKeys, mode === 'cubic' ? 'Curve motion path segment' : 'Straighten motion path segment');
  };

  const toggleTangentMode = () => {
    if (!activeKey) return;
    const nextMode = tangentMode === 'smooth' ? 'independent' : 'smooth';
    const nextKeys = keys.map((k, idx) =>
      idx === activeIdx ? { ...k, spatial: { ...k.spatial, tangentMode: nextMode as 'smooth' | 'independent' } } : k
    );
    commitKeys(nextKeys, `Set ${nextMode} tangents`);
  };

  const resetHandles = () => {
    if (!segLeft || !segRight || keys.length < 2) return;
    const defaults = defaultChordHandles(parsePositionPoint(segLeft), parsePositionPoint(segRight));
    const nextKeys = keys.map((k, idx) => {
      if (idx === segLeftIdx) {
        return { ...k, spatial: { ...k.spatial, outgoing: defaults.outgoing } };
      }
      if (idx === segLeftIdx + 1) {
        return { ...k, spatial: { ...k.spatial, incoming: defaults.incoming } };
      }
      return k;
    });
    commitKeys(nextKeys, 'Reset motion path handles');
  };

  const addPointAtPlayhead = () => {
    if (!inClipBounds || object.editorLocked) return;
    const existing = keys.find((k) => Math.abs(k.timeMs - localTimeMs) <= 1);
    if (existing) {
      setSelectedKeys([{ actionId: posAction.id, property: 'position', keyId: existing.id }]);
      return;
    }

    const leftIdx = keys.findIndex(
      (k, i) => i < keys.length - 1 && localTimeMs > k.timeMs && localTimeMs < keys[i + 1]!.timeMs
    );

    if (leftIdx >= 0 && keys[leftIdx]!.spatial?.outgoingSegmentMode === 'cubic') {
      const left = keys[leftIdx]!;
      const right = keys[leftIdx + 1]!;
      const t = (localTimeMs - left.timeMs) / Math.max(1, right.timeMs - left.timeMs);
      const split = splitCubicDeCasteljau(
        parsePositionPoint(left),
        left.spatial?.outgoing ?? { x: 0, y: 0 },
        right.spatial?.incoming ?? { x: 0, y: 0 },
        parsePositionPoint(right),
        t
      );
      const newKeyId = createId<'keyframe'>('key');
      const nextKeys = keys.map((k, idx) => {
        if (idx === leftIdx) {
          return { ...k, spatial: { ...k.spatial, outgoing: split.leftOutgoing } };
        }
        if (idx === leftIdx + 1) {
          return { ...k, spatial: { ...k.spatial, incoming: split.rightIncoming } };
        }
        return k;
      });
      nextKeys.push({
        id: newKeyId,
        timeMs: localTimeMs,
        value: JSON.stringify(split.midPoint),
        easingToNext: left.easingToNext,
        spatial: {
          outgoingSegmentMode: 'cubic',
          tangentMode: 'smooth',
          incoming: split.midIncoming,
          outgoing: split.midOutgoing,
        },
      });
      nextKeys.sort((a, b) => a.timeMs - b.timeMs);
      commitKeys(nextKeys, 'Add curved path point');
      setSelectedKeys([{ actionId: posAction.id, property: 'position', keyId: newKeyId }]);
      return;
    }

    const evPos =
      evaluateSceneVisualState(doc, object.sceneId, playheadMs)[object.id]?.transform.position ??
      object.transform.position;
    const newKeyId = createId<'keyframe'>('key');
    const nextKeys = [
      ...keys,
      {
        id: newKeyId,
        timeMs: localTimeMs,
        value: JSON.stringify(evPos),
        easingToNext: 'linear' as const,
      },
    ].sort((a, b) => a.timeMs - b.timeMs);
    commitKeys(nextKeys, 'Add motion path point');
    setSelectedKeys([{ actionId: posAction.id, property: 'position', keyId: newKeyId }]);
  };

  const deleteSelectedPoint = () => {
    if (!activeKey || object.editorLocked) return;
    const nextKeys = keys.filter((k) => k.id !== activeKey.id);
    if (nextKeys.length === 0) {
      const otherChannels = posAction.channelTracks.filter((c) => c !== posChannel);
      if (otherChannels.length === 0) {
        dispatch({ type: 'deleteAction', actionId: posAction.id }, 'Remove position track');
      } else {
        dispatch(
          {
            type: 'replaceAction',
            actionId: posAction.id,
            next: { ...posAction, channelTracks: otherChannels },
          },
          'Delete motion path point'
        );
      }
      setSelectedKeys([]);
      return;
    }
    commitKeys(nextKeys, 'Delete motion path point');
    setSelectedKeys([]);
  };

  const updateSegmentEasing = (nextEasing: Easing) => {
    if (!segLeft || !segRight) return;
    const nextKeys = keys.map((k, idx) =>
      idx === segLeftIdx ? { ...k, easingToNext: nextEasing } : k
    );
    commitKeys(nextKeys, 'Change motion path easing');
  };

  return (
    <>
      <div className="cs-canvas-toolbar__divider" />
      <button
        type="button"
        className={`cs-tool-btn ${showMotionPath ? 'cs-tool-btn--active' : ''}`}
        title={showMotionPath ? 'Hide motion path' : 'Show motion path'}
        aria-label={showMotionPath ? 'Hide motion path' : 'Show motion path'}
        aria-pressed={showMotionPath}
        onClick={() => setShowMotionPath(!showMotionPath)}
      >
        {showMotionPath ? <Eye size={14} /> : <EyeOff size={14} />}
      </button>
      <button
        type="button"
        className={`cs-tool-btn ${motionPathEditMode ? 'cs-tool-btn--active' : ''}`}
        title="Edit motion path handles"
        aria-label="Edit motion path"
        aria-pressed={motionPathEditMode}
        onClick={() => setMotionPathEditMode(!motionPathEditMode)}
      >
        <Spline size={14} />
      </button>
      {keys.length >= 2 && (
        <>
          <button
            type="button"
            className={`cs-tool-btn ${!isCubic ? 'cs-tool-btn--active' : ''}`}
            title="Straight segment"
            aria-label="Straight motion path segment"
            onClick={() => toggleSegmentMode('linear')}
          >
            <GitCommitHorizontal size={14} />
          </button>
          <button
            type="button"
            className={`cs-tool-btn ${isCubic ? 'cs-tool-btn--active' : ''}`}
            title="Curve segment (Bézier)"
            aria-label="Curve motion path segment"
            onClick={() => toggleSegmentMode('cubic')}
          >
            <Spline size={13} />
          </button>
        </>
      )}
      {isCubic && (
        <>
          <button
            type="button"
            className={`cs-tool-btn ${tangentMode === 'independent' ? 'cs-tool-btn--active' : ''}`}
            title={tangentMode === 'smooth' ? 'Smooth tangents (click for independent)' : 'Independent tangents'}
            aria-label="Toggle tangent mode"
            onClick={toggleTangentMode}
          >
            <Unlink2 size={13} />
          </button>
          <button
            type="button"
            className="cs-tool-btn"
            title="Reset curve handles"
            aria-label="Reset motion path handles"
            onClick={resetHandles}
          >
            <RotateCcw size={13} />
          </button>
        </>
      )}
      <button
        type="button"
        className="cs-tool-btn"
        disabled={!inClipBounds || object.editorLocked}
        title="Add path point at playhead"
        aria-label="Add motion path point"
        onClick={addPointAtPlayhead}
      >
        <Plus size={14} />
      </button>
      <button
        type="button"
        className="cs-tool-btn"
        disabled={!activeKey || object.editorLocked}
        title="Delete selected path point"
        aria-label="Delete motion path point"
        onClick={deleteSelectedPoint}
      >
        <Minus size={14} />
      </button>
      {keys.length >= 2 && segLeft && segRight && (
        <>
          <button
            ref={easingBtnRef}
            type="button"
            className={`cs-tool-btn ${easingOpen ? 'cs-tool-btn--active' : ''}`}
            disabled={activeIdx >= keys.length - 1 || object.editorLocked}
            title={
              activeIdx >= keys.length - 1
                ? 'Final keyframe has no outgoing segment'
                : `Segment easing: ${getEasingLabel(segLeft.easingToNext)}`
            }
            aria-label="Edit motion path easing"
            onClick={() => setEasingOpen((v) => !v)}
          >
            <Activity size={13} />
          </button>
          <EasingEditorPopover
            open={easingOpen}
            anchorEl={easingBtnRef.current}
            value={segLeft.easingToNext}
            durationSeconds={Math.max(0.05, (segRight.timeMs - segLeft.timeMs) / 1000)}
            previewTarget={{
              objectId: object.id,
              startMs: clipStart + segLeft.timeMs,
              endMs: clipStart + segRight.timeMs,
              actionId: posAction.id,
              trackChannel: 'position',
              keyId: segLeft.id,
            }}
            onClose={() => setEasingOpen(false)}
            onChange={updateSegmentEasing}
          />
        </>
      )}
    </>
  );
};
