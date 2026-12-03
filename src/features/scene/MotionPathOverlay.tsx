import React, { useState } from 'react';
import { useProjectStore } from '../../application/projectStore';
import { useEditorStore } from '../../application/editorStore';
import { pathData } from '../../domain/pathGeometry';
import { getObjectClip, getObjectLocalActions } from '../../engines/timeline';
import { evaluateSceneVisualState } from '../../engines/actions';
import type {
  Keyframe,
  ObjectId,
  PathSegment,
  Point,
  ProjectDocument,
} from '../../domain/models';
import { EditablePathHandles } from '../design/PathHandles';
import {
  constrainSmoothOpposite,
  parsePositionPoint,
  sampleProgressionMarks,
} from './motionPathGeometry';
import './MotionPathOverlay.scss';

function getParentOffset(doc: ProjectDocument, objectId: ObjectId): Point {
  let ox = 0;
  let oy = 0;
  let curId: ObjectId | undefined = objectId;
  const visited = new Set<string>();

  while (curId && !visited.has(curId)) {
    visited.add(curId);
    const parent = Object.values(doc.objects).find(
      (o) => o && o.kind === 'group' && o.childIds.includes(curId!)
    );
    if (!parent) break;
    ox += parent.transform.position.x;
    oy += parent.transform.position.y;
    curId = parent.id;
  }
  return { x: ox, y: oy };
}

export function MotionPathOverlay({ zoom }: { zoom: number }) {
  const actionId = useEditorStore((s) => s.selectedActionId);
  const selectedObjectIds = useEditorStore((s) => s.selectedObjectIds);
  const selectedKeys = useEditorStore((s) => s.selectedKeys);
  const showMotionPath = useEditorStore((s) => s.showMotionPath);
  const motionPathEditMode = useEditorStore((s) => s.motionPathEditMode);
  const setSelectedKeys = useEditorStore((s) => s.setSelectedKeys);
  const setPlayheadMs = useEditorStore((s) => s.setPlayheadMs);
  const transientTransforms = useEditorStore((s) => s.transientTransforms);
  const autoKeyframe = useEditorStore((s) => s.autoKeyframe);
  const playheadMs = useEditorStore((s) => s.playheadMs);

  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);

  const [legacyPreview, setLegacyPreview] = useState<PathSegment[] | null>(null);
  const [draftKeys, setDraftKeys] = useState<Keyframe<number | string>[] | null>(null);

  if (!doc) return null;

  // 1. Legacy moveAlongPath editing
  const legacyAction = actionId ? doc.actions[actionId] : undefined;
  if (
    legacyAction &&
    legacyAction.category === 'motion' &&
    legacyAction.spec.type === 'moveAlongPath' &&
    legacyAction.target.kind === 'object'
  ) {
    const obj = doc.objects[legacyAction.target.objectId];
    if (!obj) return null;
    const path = legacyPreview ?? legacyAction.spec.segments;
    const transform = `translate(${obj.transform.size.width / 2} ${obj.transform.size.height / 2})`;
    return (
      <g aria-label="Motion path controls">
        <path
          transform={transform}
          d={pathData(path.map((s) => s.command))}
          className="cs-motion-path"
        />
        <EditablePathHandles
          key={legacyAction.id}
          segments={path}
          transform={transform}
          radius={4.5 / zoom}
          preview={setLegacyPreview}
          commit={(segments) => {
            if (legacyAction.spec.type === 'moveAlongPath') {
              dispatch({
                type: 'replaceAction',
                actionId: legacyAction.id,
                next: { ...legacyAction, spec: { ...legacyAction.spec, segments } },
              });
            }
          }}
        />
      </g>
    );
  }

  // 2. Position keyframe motion path overlay for primary selected object
  if (!showMotionPath || selectedObjectIds.length === 0) return null;
  const primaryId = selectedObjectIds[0]!;
  const obj = doc.objects[primaryId];
  if (!obj || obj.editorHidden) return null;

  const localActions = getObjectLocalActions(doc, obj.sceneId, obj.id);
  const posAction = localActions.find(
    (a) =>
      a.name.startsWith('Property:') &&
      a.channelTracks.some((c) => c.property === 'position' && c.keyframes.length > 0)
  );
  const posChannel = posAction?.channelTracks.find((c) => c.property === 'position');
  if (!posAction || !posChannel || posChannel.keyframes.length === 0) return null;

  const keys = (draftKeys ?? posChannel.keyframes).slice().sort((a, b) => a.timeMs - b.timeMs);
  const clipStart = getObjectClip(doc, obj.id)?.range.startMs ?? 0;
  const parentOff = getParentOffset(doc, obj.id);
  const transient = transientTransforms[obj.id];
  let liveDeltaX = 0;
  let liveDeltaY = 0;
  if (transient && !autoKeyframe) {
    const evalPos = evaluateSceneVisualState(doc, obj.sceneId, playheadMs)[obj.id]?.transform.position ?? obj.transform.position;
    liveDeltaX = transient.position.x - evalPos.x;
    liveDeltaY = transient.position.y - evalPos.y;
  }
  const activeSize = transient?.size ?? obj.transform.size;
  const halfW = activeSize.width / 2;
  const halfH = activeSize.height / 2;
  const toWorldCenter = (pt: Point): Point => ({
    x: pt.x + parentOff.x + halfW + liveDeltaX,
    y: pt.y + parentOff.y + halfH + liveDeltaY,
  });

  const canvasW = doc.settings.canvas.width;
  const canvasH = doc.settings.canvas.height;
  const invZ = 1 / Math.max(0.05, zoom);
  const markerR = 5 * invZ;
  const hitR = 9 * invZ;
  const handleR = 4 * invZ;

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

  const startPointDrag = (keyIndex: number, e: React.PointerEvent<SVGGElement>) => {
    e.stopPropagation();
    if (obj.editorLocked) return;
    const svg = e.currentTarget.ownerSVGElement;
    const ctm = svg?.getScreenCTM();
    if (!ctm) return;
    const inv = ctm.inverse();
    const startSvg = new DOMPoint(e.clientX, e.clientY).matrixTransform(inv);
    const origKeys = posChannel.keyframes.slice().sort((a, b) => a.timeMs - b.timeMs);
    const origKey = origKeys[keyIndex]!;
    const origPt = parsePositionPoint(origKey);

    let moved = false;
    let latestKeys = origKeys;
    e.currentTarget.setPointerCapture(e.pointerId);

    const onMove = (ev: PointerEvent) => {
      const curSvg = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(inv);
      const dx = curSvg.x - startSvg.x;
      const dy = curSvg.y - startSvg.y;
      if (Math.hypot(dx, dy) * zoom > 3) moved = true;
      const nextPt = { x: Math.round(origPt.x + dx), y: Math.round(origPt.y + dy) };
      latestKeys = origKeys.map((k, idx) =>
        idx === keyIndex ? { ...k, value: JSON.stringify(nextPt) } : k
      );
      setDraftKeys(latestKeys);
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      setDraftKeys(null);
      if (moved) {
        commitKeys(latestKeys, 'Move motion path point');
      } else {
        setSelectedKeys([
          { actionId: posAction.id, property: 'position', keyId: origKey.id },
        ]);
        setPlayheadMs(clipStart + origKey.timeMs);
      }
    };

    const onCancel = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      setDraftKeys(null);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
  };

  const startHandleDrag = (
    keyIndex: number,
    handleKind: 'outgoing' | 'incoming',
    e: React.PointerEvent<SVGCircleElement>
  ) => {
    e.stopPropagation();
    if (obj.editorLocked) return;
    const svg = e.currentTarget.ownerSVGElement;
    const ctm = svg?.getScreenCTM();
    if (!ctm) return;
    const inv = ctm.inverse();
    const startSvg = new DOMPoint(e.clientX, e.clientY).matrixTransform(inv);
    const origKeys = posChannel.keyframes.slice().sort((a, b) => a.timeMs - b.timeMs);
    const origKey = origKeys[keyIndex]!;
    const origHandle = origKey.spatial?.[handleKind] ?? { x: 0, y: 0 };

    let moved = false;
    let latestKeys = origKeys;
    e.currentTarget.setPointerCapture(e.pointerId);

    const onMove = (ev: PointerEvent) => {
      const curSvg = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(inv);
      const dx = curSvg.x - startSvg.x;
      const dy = curSvg.y - startSvg.y;
      if (Math.hypot(dx, dy) * zoom > 2) moved = true;
      const nextHandle = { x: Math.round(origHandle.x + dx), y: Math.round(origHandle.y + dy) };
      const oppositeKind = handleKind === 'outgoing' ? 'incoming' : 'outgoing';
      const tangentMode = origKey.spatial?.tangentMode ?? 'smooth';
      const origOpposite = origKey.spatial?.[oppositeKind];
      const nextOpposite =
        tangentMode === 'smooth' && origOpposite
          ? constrainSmoothOpposite(nextHandle, origOpposite)
          : origOpposite;

      latestKeys = origKeys.map((k, idx) =>
        idx === keyIndex
          ? {
              ...k,
              spatial: {
                ...k.spatial,
                [handleKind]: nextHandle,
                ...(nextOpposite ? { [oppositeKind]: nextOpposite } : {}),
              },
            }
          : k
      );
      setDraftKeys(latestKeys);
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      setDraftKeys(null);
      if (moved) commitKeys(latestKeys, 'Adjust motion path handle');
    };

    const onCancel = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      setDraftKeys(null);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
  };

  return (
    <g className="cs-motion-path-overlay" aria-label="Position motion path">
      {/* Segments + Progression marks */}
      {keys.slice(0, -1).map((left, idx) => {
        const right = keys[idx + 1]!;
        const p0 = toWorldCenter(parsePositionPoint(left));
        const p3 = toWorldCenter(parsePositionPoint(right));
        const isHold = left.easingToNext === 'hold';
        const isCubic = !isHold && left.spatial?.outgoingSegmentMode === 'cubic';

        let d = `M ${p0.x} ${p0.y} L ${p3.x} ${p3.y}`;
        if (isCubic) {
          const out = left.spatial?.outgoing ?? { x: 0, y: 0 };
          const inc = right.spatial?.incoming ?? { x: 0, y: 0 };
          const p1 = { x: p0.x + out.x, y: p0.y + out.y };
          const p2 = { x: p3.x + inc.x, y: p3.y + inc.y };
          d = `M ${p0.x} ${p0.y} C ${p1.x} ${p1.y} ${p2.x} ${p2.y} ${p3.x} ${p3.y}`;
        }

        const marks = sampleProgressionMarks(left, right, 10).map(toWorldCenter);

        return (
          <g key={`${left.id}_${right.id}`}>
            <path
              d={d}
              className={`cs-motion-path-overlay__segment ${isHold ? 'cs-motion-path-overlay__segment--hold' : ''}`}
              strokeWidth={1.75 * invZ}
              strokeDasharray={isHold ? `${4 * invZ} ${4 * invZ}` : undefined}
            />
            {marks.map((m, mi) => (
              <circle
                key={mi}
                cx={m.x}
                cy={m.y}
                r={1.75 * invZ}
                className="cs-motion-path-overlay__mark"
              />
            ))}
          </g>
        );
      })}

      {/* Tangent handles for cubic segments */}
      {keys.map((key, idx) => {
        const isSelected = selectedKeys.some(
          (sk) => sk.actionId === posAction.id && sk.property === 'position' && sk.keyId === key.id
        );
        const prevSegCubic = idx > 0 && keys[idx - 1]?.spatial?.outgoingSegmentMode === 'cubic';
        const nextSegCubic =
          idx < keys.length - 1 && key.spatial?.outgoingSegmentMode === 'cubic';
        if (!isSelected && !motionPathEditMode) return null;

        const center = toWorldCenter(parsePositionPoint(key));
        const out = key.spatial?.outgoing;
        const inc = key.spatial?.incoming;

        return (
          <g key={`handles_${key.id}`}>
            {nextSegCubic && out && (
              <>
                <line
                  x1={center.x}
                  y1={center.y}
                  x2={center.x + out.x}
                  y2={center.y + out.y}
                  className="cs-motion-path-overlay__handle-line"
                  strokeWidth={1.25 * invZ}
                />
                <circle
                  cx={center.x + out.x}
                  cy={center.y + out.y}
                  r={handleR}
                  className="cs-motion-path-overlay__handle"
                  strokeWidth={1.5 * invZ}
                  onPointerDown={(e) => startHandleDrag(idx, 'outgoing', e)}
                />
              </>
            )}
            {prevSegCubic && inc && (
              <>
                <line
                  x1={center.x}
                  y1={center.y}
                  x2={center.x + inc.x}
                  y2={center.y + inc.y}
                  className="cs-motion-path-overlay__handle-line"
                  strokeWidth={1.25 * invZ}
                />
                <circle
                  cx={center.x + inc.x}
                  cy={center.y + inc.y}
                  r={handleR}
                  className="cs-motion-path-overlay__handle"
                  strokeWidth={1.5 * invZ}
                  onPointerDown={(e) => startHandleDrag(idx, 'incoming', e)}
                />
              </>
            )}
          </g>
        );
      })}

      {/* Keyframe point markers */}
      {keys.map((key, idx) => {
        const rawPt = parsePositionPoint(key);
        const center = toWorldCenter(rawPt);
        const isSelected = selectedKeys.some(
          (sk) => sk.actionId === posAction.id && sk.property === 'position' && sk.keyId === key.id
        );
        const isEndpoint = idx === 0 || idx === keys.length - 1;
        const xPct = ((rawPt.x / canvasW) * 100).toFixed(1);
        const yPct = ((rawPt.y / canvasH) * 100).toFixed(1);

        return (
          <g
            key={key.id}
            transform={`translate(${center.x} ${center.y})`}
            className={`cs-motion-path-overlay__point ${isSelected ? 'cs-motion-path-overlay__point--selected' : ''} ${isEndpoint ? 'cs-motion-path-overlay__point--endpoint' : ''}`}
            onPointerDown={(e) => startPointDrag(idx, e)}
          >
            <title>{`${((clipStart + key.timeMs) / 1000).toFixed(2)}s · X ${xPct}% · Y ${yPct}%`}</title>
            <circle cx={0} cy={0} r={hitR} fill="transparent" />
            <rect
              x={-markerR}
              y={-markerR}
              width={markerR * 2}
              height={markerR * 2}
              transform="rotate(45)"
              strokeWidth={1.5 * invZ}
            />
          </g>
        );
      })}
    </g>
  );
}
