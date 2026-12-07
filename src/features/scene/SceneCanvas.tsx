import { SceneSpotlight } from '../../components/render/SceneSpotlight';
import { ObjectHighlight } from '../../components/render/ObjectHighlight';
import { MotionPathOverlay } from './MotionPathOverlay';
import { CustomizeToolbarPopover } from './CustomizeToolbarPopover';
import { Tooltip } from '../../components/ui/Tooltip';
import { DEFAULT_CANVAS_TOOLBAR_TOOLS } from '../../adapters/storage/indexedDbRepo';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDownToLine,
  ArrowUpToLine,
  Copy,
  Eye,
  EyeOff,
  FlipHorizontal2,
  FlipVertical2,
  Focus,
  Grid,
  Hand,
  Layers,
  Lock,
  Maximize2,
  Minus,
  MousePointer2,
  SlidersHorizontal,
  Square,
  Trash2,
  Type,
  Ungroup,
  Unlock,
  ZoomIn,
} from 'lucide-react';
import { createId } from '../../domain/ids';
import type { ObjectId, SceneObject, Transform } from '../../domain/models';
import { useProjectStore } from '../../application/projectStore';
import { useEditorStore, type SceneToolId } from '../../application/editorStore';
import { evaluateSceneBackdropPose, evaluateSceneVisualState } from '../../engines/actions';
import { compileScene } from '../../engines/timeline';
import {
  commitTransformProperties,
  hasPropertyKeyframes,
  type TransformPropertyKey,
} from './panels/propertyKeyframeAdapter';
import { SceneObjectContent } from '../../components/render/SceneObjectContent';
import { resolveButtonVisualStyle } from '../../domain/buttonStyles';
import { InlineCanvasTextEditor } from '../../components/render/InlineCanvasTextEditor';
import { ArtworkSvgNodes } from '../../components/render/ArtworkRenderer';
import {
  BackgroundBlurBackdrop,
  ObjectEffectFilterDefs,
  compute3dSvgMatrix,
  hasSvgFilterEffects,
  resolveEvaluatedEffects,
} from '../../components/render/EffectRenderer';
import './SceneCanvas.scss';

export const SceneCanvas: React.FC = () => {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);

  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const selectedObjectIds = useEditorStore((s) => s.selectedObjectIds);
  const activeToolId = useEditorStore((s) => s.activeToolId);
  const activeShapeKind = useEditorStore((s) => s.activeShapeKind);
  const playheadMs = useEditorStore((s) => s.playheadMs);
  const viewport = useEditorStore((s) => s.viewport);
  const transientTransforms = useEditorStore((s) => s.transientTransforms);
  const hoverPreview = useEditorStore((s) => s.hoverPreview);
  const preferences = useEditorStore((s) => s.preferences);
  const canvasPickRequest = useEditorStore((s) => s.canvasPickRequest);

  const selectObjects = useEditorStore((s) => s.selectObjects);
  const setActiveTool = useEditorStore((s) => s.setActiveTool);
  const setActiveShapeKind = useEditorStore((s) => s.setActiveShapeKind);
  const setViewport = useEditorStore((s) => s.setViewport);
  const setTransientTransform = useEditorStore((s) => s.setTransientTransform);
  const clearTransientTransforms = useEditorStore((s) => s.clearTransientTransforms);
  const updatePreferences = useEditorStore((s) => s.updatePreferences);
  const cancelCanvasPick = useEditorStore((s) => s.cancelCanvasPick);
  const editingGroupId = useEditorStore((s) => s.editingGroupId);
  const setEditingGroupId = useEditorStore((s) => s.setEditingGroupId);
  const [groupError, setGroupError] = useState<string | null>(null);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const customizeBtnRef = useRef<HTMLButtonElement | null>(null);



  const [textEditor,setTextEditor]=useState<ObjectId|null>(null);
  const creation=useRef<{x:number;y:number;pointer:number;object:SceneObject}|null>(null);
  const [creationBounds,setCreationBounds]=useState<{x:number;y:number;width:number;height:number}|null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [snapGuide, setSnapGuide] = useState<{ x?: number; y?: number } | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const [fitZoom, setFitZoom] = useState(0.45);
  const [fitView, setFitView] = useState(true);
  const [zoomDraft, setZoomDraft] = useState<string | null>(null);
  const canvasW = doc?.settings.canvas.width ?? 1920;
  const canvasH = doc?.settings.canvas.height ?? 1080;
  const zoom = fitView ? fitZoom : viewport.zoom;

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) {
        setFitZoom(Math.max(0.05, Math.min(width / canvasW, height / canvasH)));
      }
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [canvasW, canvasH, activeSceneId]);

  const changeZoom = (value: number, anchorClient?: { x: number; y: number }) => {
    const clamped = Math.max(0.05, Math.min(4, value));
    const currentZoom = fitView ? fitZoom : viewport.zoom;
    if (anchorClient && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const cx = anchorClient.x - (rect.left + rect.width / 2);
      const cy = anchorClient.y - (rect.top + rect.height / 2);
      const scale = clamped / currentZoom;
      setFitView(false);
      setViewport({
        zoom: clamped,
        x: cx - (cx - viewport.x) * scale,
        y: cy - (cy - viewport.y) * scale,
      });
      return;
    }
    setFitView(false);
    setViewport({ zoom: clamped });
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const ed = useEditorStore.getState();
      const curZoom = fitView ? fitZoom : ed.viewport.zoom;
      if (e.ctrlKey || e.metaKey) {
        const factor = Math.exp(-e.deltaY * 0.008);
        const nextZoom = Math.max(0.05, Math.min(4, curZoom * factor));
        const rect = stage.getBoundingClientRect();
        const cx = e.clientX - (rect.left + rect.width / 2);
        const cy = e.clientY - (rect.top + rect.height / 2);
        const scale = nextZoom / curZoom;
        setFitView(false);
        ed.setViewport({
          zoom: nextZoom,
          x: cx - (cx - ed.viewport.x) * scale,
          y: cy - (cy - ed.viewport.y) * scale,
        });
      } else {
        setFitView(false);
        ed.setViewport({
          zoom: curZoom,
          x: ed.viewport.x - e.deltaX,
          y: ed.viewport.y - e.deltaY,
        });
      }
    };
    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, [fitView, fitZoom]);

  if (!doc || !activeSceneId || !doc.scenes[activeSceneId]) {
    return (
      <div className="cs-canvas-area cs-canvas-area--empty">
        <p>No active scene. Create a scene in the Scenes panel.</p>
      </div>
    );
  }

  const scene = doc.scenes[activeSceneId]!;
  const compiled = compileScene(doc, activeSceneId);
  const evaluated = evaluateSceneVisualState(doc, activeSceneId, playheadMs);

  const clientToWorld = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    const w = rect.width > 0 ? rect.width : canvasW;
    const h = rect.height > 0 ? rect.height : canvasH;
    return {
      x: ((clientX - rect.left) / w) * canvasW,
      y: ((clientY - rect.top) / h) * canvasH,
    };
  };

  const startStagePan = (e: React.PointerEvent) => {
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = viewport.x;
    const origY = viewport.y;
    const curZoom = fitView ? fitZoom : viewport.zoom;
    setFitView(false);
    setViewport({ zoom: curZoom });
    const onMove = (ev: PointerEvent) => {
      setViewport({ x: origX + (ev.clientX - startX), y: origY + (ev.clientY - startY) });
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button === 1 || (e.button === 0 && activeToolId === 'hand')) {
      e.preventDefault();
      startStagePan(e);
    }
  };

  const handleBackgroundPointerDown = (e: React.PointerEvent) => {
    if (e.button === 1 || (e.button === 0 && activeToolId === 'hand')) {
      e.stopPropagation();
      startStagePan(e);
      return;
    }
    if(e.button!==0)return;
    if (canvasPickRequest?.onPickPoint) {
      const pt = clientToWorld(e.clientX, e.clientY);
      canvasPickRequest.onPickPoint(Math.round(pt.x), Math.round(pt.y));
      cancelCanvasPick();
      return;
    }

    if (activeToolId === 'text' || activeToolId === 'shape') {
      const pt = clientToWorld(e.clientX, e.clientY);
      const objId = createId<'object'>('obj');
      const newObj: SceneObject =
        activeToolId === 'text'
          ? {
              id: objId,
              sceneId: activeSceneId,
              name: 'Text',
              kind: 'text',
              text: 'New Text',
              style: {
                fontFamily: 'Inter',
                fontSize: 44,
                fontWeight: 600,
                italic: false,
                underline: false,
                lineHeight: 1.2,
                letterSpacing: 0,
                align: 'center',
                direction: 'auto',
              },
              appearance: {
                fills: [{ id: 'f1', paint: { kind: 'solid', color: '#1E293B', opacity: 1 }, enabled: true }],
                strokes: [],
                effects: [],
              },
              transform: {
                position: { x: Math.round(pt.x - 160), y: Math.round(pt.y - 40) },
                size: { width: 320, height: 80 },
                rotationDeg: 0,
                flipX: false,
                flipY: false,
                anchor: { x: 0.5, y: 0.5 },
              },
              opacity: 1,
              editorLocked: false,
              editorHidden: false,
              initiallyVisible: true,
            }
          : {
              id: objId,
              sceneId: activeSceneId,
              name: activeShapeKind.charAt(0).toUpperCase() + activeShapeKind.slice(1),
              kind: 'shape',
              geometry:
                activeShapeKind === 'ellipse'
                  ? { kind: 'ellipse' }
                  : activeShapeKind === 'star'
                  ? { kind: 'star', points: 5, innerRatio: 0.45 }
                  : activeShapeKind === 'polygon'
                  ? { kind: 'polygon', points: [{ x: 100, y: 0 }, { x: 200, y: 180 }, { x: 0, y: 180 }] }
                  : { kind: 'rectangle', radius: 16 },
              appearance: {
                fills: [{ id: 'f1', paint: { kind: 'solid', color: '#8B7CF6', opacity: 1 }, enabled: true }],
                strokes: [{ id: 's1', paint: { kind: 'solid', color: '#312E81', opacity: 1 }, width: 4, cap: 'round', join: 'round', enabled: true }],
                effects: [],
              },
              transform: {
                position: { x: Math.round(pt.x - 100), y: Math.round(pt.y - 100) },
                size: { width: 200, height: 200 },
                rotationDeg: 0,
                flipX: false,
                flipY: false,
                anchor: { x: 0.5, y: 0.5 },
              },
              opacity: 1,
              editorLocked: false,
              editorHidden: false,
              initiallyVisible: true,
            };
      creation.current={...pt,pointer:e.pointerId,object:newObj};
      svgRef.current?.setPointerCapture(e.pointerId);
      return;
    }

    setEditingGroupId(null);
    selectObjects([]);
  };

  const getCreationBounds=(e:React.PointerEvent)=>{
    const start=creation.current;
    if(!start || start.pointer!==e.pointerId)return null;
    const p=clientToWorld(e.clientX,e.clientY);
    let dx=p.x-start.x,dy=p.y-start.y;
    if(Math.hypot(dx,dy)*zoom<4)return null;
    if(e.shiftKey){const side=Math.max(Math.abs(dx),Math.abs(dy));dx=(dx<0?-1:1)*side;dy=(dy<0?-1:1)*side;}
    return {x:Math.round(start.x+Math.min(0,dx)),y:Math.round(start.y+Math.min(0,dy)),width:Math.max(1,Math.round(Math.abs(dx))),height:Math.max(1,Math.round(Math.abs(dy)))};
  };
  const finishCreation=(e:React.PointerEvent)=>{
    const start=creation.current;if(!start||start.pointer!==e.pointerId)return;
    const box=getCreationBounds(e);
    creation.current=null;setCreationBounds(null);
    const obj=start.object;
    if(box){
      obj.transform={...obj.transform,position:{x:box.x,y:box.y},size:{width:box.width,height:box.height}};
      if(obj.kind==='shape' && obj.geometry.kind==='polygon')obj.geometry={kind:'polygon',points:[{x:box.width/2,y:0},{x:box.width,y:box.height},{x:0,y:box.height}]};
    }
    if(!dispatch({type:'addSceneObject',sceneId:activeSceneId,object:obj}).ok)return;
    selectObjects([obj.id]);setActiveTool('select');
    if(obj.kind==='text')setTextEditor(obj.id);
  };

  const findParentGroup = (id: ObjectId): Extract<SceneObject, { kind: 'group' }> | undefined =>
    Object.values(doc.objects).find(
      (o): o is Extract<SceneObject, { kind: 'group' }> =>
        Boolean(o && o.kind === 'group' && o.childIds.includes(id))
    );

  const resolveClickTargetObject = (clicked: SceneObject): SceneObject => {
    const chain: SceneObject[] = [clicked];
    let cur: SceneObject = clicked;
    const seen = new Set<string>([cur.id]);
    while (true) {
      const parent = findParentGroup(cur.id);
      if (!parent || seen.has(parent.id)) break;
      seen.add(parent.id);
      chain.push(parent);
      cur = parent;
    }
    if (!editingGroupId) return chain[chain.length - 1]!;
    const editIdx = chain.findIndex((o) => o.id === editingGroupId);
    if (editIdx > 0) return chain[editIdx - 1]!;
    if (editIdx === 0) return chain[0]!;
    return chain[chain.length - 1]!;
  };

  const handleObjectPointerDown = (rawObj: SceneObject, e: React.PointerEvent) => {
    e.stopPropagation();
    setGroupError(null);
    const obj = resolveClickTargetObject(rawObj);

    if (canvasPickRequest?.onPickObject) {
      canvasPickRequest.onPickObject(obj.id);
      cancelCanvasPick();
      return;
    }

    if (activeToolId !== 'select' || canvasPickRequest?.onPickPoint) {
      handleBackgroundPointerDown(e);
      return;
    }
    const item = compiled?.visualItems.find(item => item.objectId === obj.id);
    if (obj.editorLocked || (item && doc.tracks[item.trackId]?.editorLocked)) return;

    const isSelected = selectedObjectIds.includes(obj.id);
    const activeIds = e.shiftKey
      ? isSelected
        ? selectedObjectIds
        : [...selectedObjectIds, obj.id]
      : isSelected
      ? selectedObjectIds
      : [obj.id];

    selectObjects(activeIds);

    const primaryObj = doc.objects[activeIds[0]!] ?? obj;
    const targetEl =
      stageRef.current?.querySelector(`[data-object-id="${primaryObj.id}"]`) ?? e.currentTarget;
    const parentEl = targetEl.parentElement;
    const parentCtmInv =
      parentEl && 'getScreenCTM' in parentEl
        ? (parentEl as unknown as SVGGraphicsElement).getScreenCTM()?.inverse() ?? null
        : null;

    const clientToParentSpace = (clientX: number, clientY: number) => {
      if (parentCtmInv) {
        const pt = new DOMPoint(clientX, clientY).matrixTransform(parentCtmInv);
        return { x: pt.x, y: pt.y };
      }
      return clientToWorld(clientX, clientY);
    };

    const startPt = clientToParentSpace(e.clientX, e.clientY);
    const startTransforms = activeIds
      .map((id) => {
        const base = evaluated[id]?.transform ?? doc.objects[id]?.transform;
        return base ? { id, t: structuredClone(base) } : null;
      })
      .filter((item): item is { id: ObjectId; t: Transform } => Boolean(item));

    let moved = false;
    let cancelled = false;

    const onMove = (ev: PointerEvent) => {
      const curPt = clientToParentSpace(ev.clientX, ev.clientY);
      let dx = curPt.x - startPt.x;
      let dy = curPt.y - startPt.y;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;

      // Center snapping for primary top-level object
      const primary = startTransforms[0];
      const isGrouped = primary
        ? Object.values(doc.objects).some((o) => o?.kind === 'group' && o.childIds.includes(primary.id))
        : false;
      if (primary && !isGrouped) {
        const nextCx = primary.t.position.x + dx + primary.t.size.width / 2;
        const nextCy = primary.t.position.y + dy + primary.t.size.height / 2;
        let guideX: number | undefined;
        let guideY: number | undefined;
        if (Math.abs(nextCx - canvasW / 2) < 16) {
          dx += canvasW / 2 - nextCx;
          guideX = canvasW / 2;
        }
        if (Math.abs(nextCy - canvasH / 2) < 16) {
          dy += canvasH / 2 - nextCy;
          guideY = canvasH / 2;
        }
        setSnapGuide(guideX !== undefined || guideY !== undefined ? { x: guideX, y: guideY } : null);
      }

      for (const item of startTransforms) {
        const nextT: Transform = {
          ...structuredClone(item.t),
          position: {
            x: Math.round(item.t.position.x + dx),
            y: Math.round(item.t.position.y + dy),
          },
        };
        setTransientTransform(item.id, nextT);
      }
    };

    const cleanup = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('keydown', onKeyDown);
      setSnapGuide(null);
      clearTransientTransforms();
    };

    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        cancelled = true;
        cleanup();
      }
    };

    const onUp = () => {
      if (cancelled) return;
      const latestTransients = useEditorStore.getState().transientTransforms;
      if (moved) {
        const isAutoKey = useEditorStore.getState().autoKeyframe;
        const commitItems = startTransforms
          .map((startItem) => {
            const obj = doc.objects[startItem.id];
            const nextT = latestTransients[startItem.id];
            if (!obj || !nextT) return null;
            return {
              obj,
              preTransform: startItem.t,
              nextTransform: nextT,
              changedProps: { position: true },
            };
          })
          .filter((x): x is NonNullable<typeof x> => Boolean(x));

        if (commitItems.length > 0) {
          commitTransformProperties(
            doc,
            activeSceneId,
            commitItems,
            useEditorStore.getState().playheadMs,
            isAutoKey,
            dispatch,
            'Move objects'
          );
        }
      }
      cleanup();
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('keydown', onKeyDown);
  };

  const handleResizePointerDown = (
    obj: SceneObject,
    handle: 'nw' | 'ne' | 'sw' | 'se' | 'n' | 's' | 'e' | 'w',
    e: React.PointerEvent
  ) => {
    e.stopPropagation();
    const item = compiled?.visualItems.find((it) => it.objectId === obj.id);
    if (obj.editorLocked || (item && doc.tracks[item.trackId]?.editorLocked)) return;

    const parentEl: Element | null = e.currentTarget.closest('.cs-canvas-obj')?.parentElement ?? null;
    const parentCtmInv =
      parentEl && 'getScreenCTM' in parentEl
        ? (parentEl as unknown as SVGGraphicsElement).getScreenCTM()?.inverse() ?? null
        : null;
    const toParent = (clientX: number, clientY: number) => {
      if (parentCtmInv) {
        const pt = new DOMPoint(clientX, clientY).matrixTransform(parentCtmInv);
        return { x: pt.x, y: pt.y };
      }
      return clientToWorld(clientX, clientY);
    };

    const startPt = toParent(e.clientX, e.clientY);
    const orig = structuredClone(evaluated[obj.id]?.transform ?? obj.transform);
    const isCorner = handle === 'nw' || handle === 'ne' || handle === 'sw' || handle === 'se';
    const hasScaleKeys = hasPropertyKeyframes(doc, activeSceneId, obj.id, 'scale');
    const hasSizeKeys =
      hasPropertyKeyframes(doc, activeSceneId, obj.id, 'width') ||
      hasPropertyKeyframes(doc, activeSceneId, obj.id, 'height');
    const mode: 'scale' | 'size' =
      obj.kind === 'group'
        ? hasSizeKeys && !hasScaleKeys
          ? 'size'
          : 'scale'
        : isCorner
          ? hasSizeKeys && !hasScaleKeys
            ? 'size'
            : e.altKey && !hasScaleKeys
              ? 'size'
              : 'scale'
          : hasScaleKeys && !hasSizeKeys
            ? 'scale'
            : 'size';

    const rotRad = (orig.rotationDeg * Math.PI) / 180;
    const cosR = Math.cos(rotRad);
    const sinR = Math.sin(rotRad);
    const origSx = orig.scale?.x ?? 1;
    const origSy = orig.scale?.y ?? 1;
    const origW = orig.size.width;
    const origH = orig.size.height;

    let moved = false;
    let cancelled = false;
    let changedProps: Partial<Record<TransformPropertyKey, boolean>> = {};

    const onMove = (ev: PointerEvent) => {
      const cur = toParent(ev.clientX, ev.clientY);
      const dxWorld = cur.x - startPt.x;
      const dyWorld = cur.y - startPt.y;
      if (Math.abs(dxWorld) > 1 || Math.abs(dyWorld) > 1) moved = true;

      const dxLocal = dxWorld * cosR + dyWorld * sinR;
      const dyLocal = -dxWorld * sinR + dyWorld * cosR;

      const { scaleLinked, dimLinked } = useEditorStore.getState();

      if (mode === 'scale') {
        const effSx = Math.abs(origSx) > 1e-4 ? origSx : 1;
        const effSy = Math.abs(origSy) > 1e-4 ? origSy : 1;
        const signX = origSx < 0 ? -1 : 1;
        const signY = origSy < 0 ? -1 : 1;
        let nextAbsSx = Math.abs(origSx);
        let nextAbsSy = Math.abs(origSy);

        const dirX = handle.includes('e') ? 1 : handle.includes('w') ? -1 : 0;
        const dirY = handle.includes('s') ? 1 : handle.includes('n') ? -1 : 0;

        if (dirX !== 0) {
          nextAbsSx = Math.max(0.05, Math.abs(origSx) + (dirX * dxLocal) / Math.max(16, origW));
        }
        if (dirY !== 0) {
          nextAbsSy = Math.max(0.05, Math.abs(origSy) + (dirY * dyLocal) / Math.max(16, origH));
        }

        const proportional = isCorner ? (ev.shiftKey ? !scaleLinked : scaleLinked) : false;
        if (proportional && dirX !== 0 && dirY !== 0) {
          const rx = nextAbsSx / Math.abs(effSx);
          const ry = nextAbsSy / Math.abs(effSy);
          const ratio = Math.abs(rx - 1) >= Math.abs(ry - 1) ? rx : ry;
          nextAbsSx = Math.max(0.05, Math.abs(origSx) * ratio);
          nextAbsSy = Math.max(0.05, Math.abs(origSy) * ratio);
        }

        const nextSx = Math.round(signX * nextAbsSx * 1000) / 1000;
        const nextSy = Math.round(signY * nextAbsSy * 1000) / 1000;

        // Keep opposite corner/edge anchored by shifting center half the visual size delta
        const dVisW = (nextAbsSx - Math.abs(origSx)) * origW;
        const dVisH = (nextAbsSy - Math.abs(origSy)) * origH;
        const shiftLocalX = dirX * (dVisW / 2);
        const shiftLocalY = dirY * (dVisH / 2);
        const shiftWorldX = shiftLocalX * cosR - shiftLocalY * sinR;
        const shiftWorldY = shiftLocalX * sinR + shiftLocalY * cosR;
        const posMoved = Math.abs(shiftWorldX) > 1e-4 || Math.abs(shiftWorldY) > 1e-4;
        const nextX = posMoved ? Math.round(orig.position.x + shiftWorldX) : orig.position.x;
        const nextY = posMoved ? Math.round(orig.position.y + shiftWorldY) : orig.position.y;

        changedProps = {
          scale: true,
          ...(posMoved ? { position: true } : {}),
        };

        setTransientTransform(obj.id, {
          ...orig,
          position: { x: nextX, y: nextY },
          scale: { x: nextSx, y: nextSy },
        });
      } else {
        const safeSx = Math.abs(origSx) > 1e-4 ? Math.abs(origSx) : 1;
        const safeSy = Math.abs(origSy) > 1e-4 ? Math.abs(origSy) : 1;
        const dWLocal = dxLocal / safeSx;
        const dHLocal = dyLocal / safeSy;

        let width = origW;
        let height = origH;
        const dirX = handle.includes('e') ? 1 : handle.includes('w') ? -1 : 0;
        const dirY = handle.includes('s') ? 1 : handle.includes('n') ? -1 : 0;

        if (dirX !== 0) width = Math.max(16, origW + dirX * dWLocal);
        if (dirY !== 0) height = Math.max(16, origH + dirY * dHLocal);

        const proportional = dimLinked || (isCorner && ev.shiftKey);
        if (proportional) {
          const aspect = origH > 0 ? origW / origH : 1;
          if (dirX !== 0 && (dirY === 0 || Math.abs(width - origW) >= Math.abs(height - origH))) {
            height = Math.max(16, width / aspect);
          } else if (dirY !== 0) {
            width = Math.max(16, height * aspect);
          }
        }

        const roundedW = Math.round(width);
        const roundedH = Math.round(height);
        const dW = roundedW - origW;
        const dH = roundedH - origH;
        const anchorShiftX = handle.includes('w') ? -dW * safeSx : 0;
        const anchorShiftY = handle.includes('n') ? -dH * safeSy : 0;
        const shiftWorldX = anchorShiftX * cosR - anchorShiftY * sinR;
        const shiftWorldY = anchorShiftX * sinR + anchorShiftY * cosR;
        const posMoved = Math.abs(shiftWorldX) > 1e-4 || Math.abs(shiftWorldY) > 1e-4;
        const nextX = posMoved ? Math.round(orig.position.x + shiftWorldX) : orig.position.x;
        const nextY = posMoved ? Math.round(orig.position.y + shiftWorldY) : orig.position.y;

        changedProps = {
          ...(roundedW !== origW ? { width: true } : {}),
          ...(roundedH !== origH ? { height: true } : {}),
          ...(posMoved ? { position: true } : {}),
        };

        setTransientTransform(obj.id, {
          ...orig,
          position: { x: nextX, y: nextY },
          size: { width: roundedW, height: roundedH },
        });
      }
    };

    const cleanup = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('keydown', onKeyDown);
      clearTransientTransforms();
    };

    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        cancelled = true;
        cleanup();
      }
    };

    const onUp = () => {
      if (cancelled) return;
      const finalT = useEditorStore.getState().transientTransforms[obj.id];
      if (moved && finalT) {
        const isAutoKey = useEditorStore.getState().autoKeyframe;
        commitTransformProperties(
          doc,
          activeSceneId,
          [
            {
              obj,
              preTransform: orig,
              nextTransform: finalT,
              changedProps,
            },
          ],
          playheadMs,
          isAutoKey,
          dispatch,
          mode === 'scale' ? 'Scale object' : 'Resize object'
        );
      }
      cleanup();
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('keydown', onKeyDown);
  };

  const handleRotatePointerDown = (obj: SceneObject, e: React.PointerEvent) => {
    e.stopPropagation();
    const item = compiled?.visualItems.find((it) => it.objectId === obj.id);
    if (obj.editorLocked || (item && doc.tracks[item.trackId]?.editorLocked)) return;

    const parentEl: Element | null = e.currentTarget.closest('.cs-canvas-obj')?.parentElement ?? null;
    const parentCtmInv =
      parentEl && 'getScreenCTM' in parentEl
        ? (parentEl as unknown as SVGGraphicsElement).getScreenCTM()?.inverse() ?? null
        : null;
    const toParent = (clientX: number, clientY: number) => {
      if (parentCtmInv) {
        const pt = new DOMPoint(clientX, clientY).matrixTransform(parentCtmInv);
        return { x: pt.x, y: pt.y };
      }
      return clientToWorld(clientX, clientY);
    };

    const orig = structuredClone(evaluated[obj.id]?.transform ?? obj.transform);
    const cx = orig.position.x + orig.size.width / 2;
    const cy = orig.position.y + orig.size.height / 2;
    const startPt = toParent(e.clientX, e.clientY);
    let prevAngle = (Math.atan2(startPt.y - cy, startPt.x - cx) * 180) / Math.PI;
    let accumulatedDelta = 0;
    let moved = false;
    let cancelled = false;

    const onMove = (ev: PointerEvent) => {
      const curPt = toParent(ev.clientX, ev.clientY);
      const curAngle = (Math.atan2(curPt.y - cy, curPt.x - cx) * 180) / Math.PI;
      const stepDelta = ((curAngle - prevAngle + 540) % 360) - 180;
      prevAngle = curAngle;
      accumulatedDelta += stepDelta;
      if (Math.abs(accumulatedDelta) > 0.2) moved = true;

      let nextRot = orig.rotationDeg + accumulatedDelta;
      if (ev.shiftKey) {
        nextRot = Math.round(nextRot / 15) * 15;
      } else {
        nextRot = Math.round(nextRot * 10) / 10;
      }

      setTransientTransform(obj.id, {
        ...orig,
        rotationDeg: nextRot,
      });
    };

    const cleanup = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('keydown', onKeyDown);
      clearTransientTransforms();
    };

    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        cancelled = true;
        cleanup();
      }
    };

    const onUp = () => {
      if (cancelled) return;
      const finalT = useEditorStore.getState().transientTransforms[obj.id];
      if (moved && finalT) {
        const isAutoKey = useEditorStore.getState().autoKeyframe;
        commitTransformProperties(
          doc,
          activeSceneId,
          [
            {
              obj,
              preTransform: orig,
              nextTransform: finalT,
              changedProps: { rotation: true },
            },
          ],
          playheadMs,
          isAutoKey,
          dispatch,
          'Rotate object'
        );
      }
      cleanup();
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('keydown', onKeyDown);
  };

  const renderSceneObject = (obj: SceneObject) => {
    if (obj.editorHidden) return null;
    const ev = (hoverPreview?.objectId === obj.id ? hoverPreview.evaluated : undefined) ?? evaluated[obj.id];
    if (ev && !ev.visible) return null;

    const t = transientTransforms[obj.id] ?? ev?.transform ?? obj.transform;
    const { x, y } = t.position;
    const { width, height } = t.size;
    const cx = x + width / 2;
    const cy = y + height / 2;
    const rot = t.rotationDeg + (ev?.offsetRotationDeg ?? 0);
    const ox = ev?.offsetX ?? 0;
    const oy = ev?.offsetY ?? 0;

    const sx = (t.flipX ? -1 : 1) * (t.scale?.x ?? 1) * (ev?.squashX ?? 1);
    const sy = (t.flipY ? -1 : 1) * (t.scale?.y ?? 1) * (ev?.squashY ?? 1);
    const resolvedEffects = resolveEvaluatedEffects(obj, ev);
    const eff3d = resolvedEffects.find(
      (e): e is Extract<typeof e, { kind: 'transform3d' }> => e.kind === 'transform3d'
    );
    const matrix3d = compute3dSvgMatrix(eff3d, cx, cy);
    const transformAttr = `translate(${ox} ${oy}) rotate(${rot} ${cx} ${cy}) translate(${cx} ${cy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})${matrix3d ? ` ${matrix3d}` : ''}`;
    const filterId = `cs-eff-${obj.id}`;
    const useFilter = hasSvgFilterEffects(resolvedEffects);

    let content = <SceneObjectContent doc={doc} obj={obj} ev={ev} transform={t} />;
    if (obj.kind === 'group') {
      content = (
        <g transform={`translate(${x} ${y})`}>
          {obj.childIds.map((cid) => {
            const child = doc.objects[cid];
            return child ? renderSceneObject(child) : null;
          })}
        </g>
      );
    }

    const isSelected = selectedObjectIds.includes(obj.id);

    return (
      <g
        key={obj.id}
        data-object-id={obj.id}
        transform={transformAttr}
        opacity={ev?.opacity ?? obj.opacity}
        onPointerDown={(e) => handleObjectPointerDown(obj, e)}
        onDoubleClick={(e) => {
          e.stopPropagation();
          if (canvasPickRequest) return;
          const parentGrp = findParentGroup(obj.id);
          if (parentGrp && editingGroupId !== parentGrp.id) {
            const topOrNext = resolveClickTargetObject(obj);
            if (topOrNext.kind === 'group') {
              setEditingGroupId(topOrNext.id);
              const directChild =
                obj.id === topOrNext.id
                  ? topOrNext.childIds[0]
                    ? doc.objects[topOrNext.childIds[0]]
                    : undefined
                  : obj;
              if (directChild) selectObjects([directChild.id]);
              return;
            }
          }
          if (
            (obj.kind === 'text' || obj.kind === 'button') &&
            !obj.editorLocked &&
            !compiled?.visualItems.some(
              (item) => item.objectId === obj.id && doc.tracks[item.trackId]?.editorLocked
            )
          ) {
            setTextEditor(obj.id);
          }
        }}
        className="cs-canvas-obj"
      >
        <ObjectEffectFilterDefs filterId={filterId} effects={resolvedEffects} />
        <BackgroundBlurBackdrop x={x} y={y} width={width} height={height} effects={resolvedEffects} />
        {obj.kind === 'text' && textEditor === obj.id ? (
          <InlineCanvasTextEditor
            x={x}
            y={y}
            width={width}
            height={height}
            initialText={ev?.overrideText ?? obj.text}
            color={
              ev?.overrideColor ??
              (obj.appearance.fills[0]?.paint.kind === 'solid'
                ? obj.appearance.fills[0].paint.color
                : '#1E293B')
            }
            fontFamily={obj.style.fontFamily}
            fontSize={obj.style.fontSize}
            fontWeight={obj.style.fontWeight}
            italic={obj.style.italic}
            underline={obj.style.underline}
            lineHeight={obj.style.lineHeight}
            letterSpacing={obj.style.letterSpacing}
            align={obj.style.align}
            onDraftChange={(text) =>
              useEditorStore.getState().setInlineTextDraft({ targetId: obj.id, text })
            }
            onCommit={(nextText) => {
              useEditorStore.getState().setInlineTextDraft(null);
              if (nextText !== obj.text) {
                dispatch({
                  type: 'updateSceneObject',
                  objectId: obj.id,
                  patch: { text: nextText } as Partial<SceneObject>,
                });
              }
              setTextEditor(null);
            }}
            onCancel={() => {
              useEditorStore.getState().setInlineTextDraft(null);
              setTextEditor(null);
            }}
          />
        ) : obj.kind === 'button' && textEditor === obj.id ? (
          (() => {
            const btnStyle = resolveButtonVisualStyle(obj.button, ev?.overrideButtonStyleId);
            const rx = Math.min(ev?.overrideCornerRadius ?? btnStyle.cornerRadius, Math.min(width, height) / 2);
            const gradId = `cs-btn-edit-grad-${obj.id}`;
            return (
              <g>
                {btnStyle.gradientTo && !ev?.overrideColor && (
                  <defs>
                    <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={btnStyle.fill} />
                      <stop offset="100%" stopColor={btnStyle.gradientTo} />
                    </linearGradient>
                  </defs>
                )}
                <rect
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                  rx={rx}
                  ry={rx}
                  fill={btnStyle.gradientTo && !ev?.overrideColor ? `url(#${gradId})` : (ev?.overrideColor ?? btnStyle.fill)}
                  stroke={ev?.overrideStrokeColor ?? btnStyle.stroke}
                  strokeWidth={ev?.overrideStrokeWidth ?? btnStyle.strokeWidth}
                />
                <InlineCanvasTextEditor
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                  initialText={ev?.overrideText ?? obj.button.label}
                  color={btnStyle.textColor}
                  fontFamily={btnStyle.fontFamily}
                  fontSize={btnStyle.fontSize}
                  fontWeight={btnStyle.fontWeight}
                  italic={false}
                  underline={false}
                  lineHeight={1.2}
                  letterSpacing={0}
                  align="center"
                  onDraftChange={(text) =>
                    useEditorStore.getState().setInlineTextDraft({ targetId: obj.id, text })
                  }
                  onCommit={(nextText) => {
                    useEditorStore.getState().setInlineTextDraft(null);
                    if (nextText !== obj.button.label) {
                      dispatch({
                        type: 'updateSceneObject',
                        objectId: obj.id,
                        patch: { button: { ...obj.button, label: nextText } } as Partial<SceneObject>,
                      });
                    }
                    setTextEditor(null);
                  }}
                  onCancel={() => {
                    useEditorStore.getState().setInlineTextDraft(null);
                    setTextEditor(null);
                  }}
                />
              </g>
            );
          })()
        ) : (
          <g filter={useFilter ? `url(#${filterId})` : undefined}>{content}</g>
        )}
        {ev?.highlight && <ObjectHighlight effect={ev.highlight} transform={t}/>}
        {isSelected && (
          <g className="cs-selection-box">
            <rect
              x={x}
              y={y}
              width={width}
              height={height}
              fill="none"
              stroke="var(--cs-accent)"
              strokeWidth={3}
            />
            <line
              x1={cx}
              y1={y}
              x2={cx}
              y2={y - 28}
              stroke="var(--cs-accent)"
              strokeWidth={2}
            />
            <circle
              cx={cx}
              cy={y - 32}
              r={7}
              fill="var(--cs-text)"
              stroke="var(--cs-accent)"
              strokeWidth={2.5}
              className="cs-selection-box__rotate-handle"
              data-handle="rotate"
              aria-label="Rotate object"
              onPointerDown={(e) => handleRotatePointerDown(obj, e)}
            />
            {(['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'] as const).map((handle) => {
              const hx = handle.includes('e') ? x + width : handle.includes('w') ? x : cx;
              const hy = handle.includes('s') ? y + height : handle.includes('n') ? y : cy;
              return (
                <rect
                  key={handle}
                  x={hx - 7}
                  y={hy - 7}
                  width={14}
                  height={14}
                  rx={3}
                  fill="var(--cs-text)"
                  stroke="var(--cs-accent)"
                  strokeWidth={2.5}
                  className={`cs-selection-box__handle cs-selection-box__handle--${handle}`}
                  data-handle={handle}
                  aria-label={`Resize ${handle}`}
                  onPointerDown={(e) => handleResizePointerDown(obj, handle, e)}
                />
              );
            })}
          </g>
        )}
      </g>
    );
  };

  const orderedObjects = (compiled?.visualItems ?? [])
    .filter(item => !doc.tracks[item.trackId]?.editorHidden)
    .map((item) => doc.objects[item.objectId])
    .filter((o): o is SceneObject => Boolean(o));

  const bgAsset = scene.background.kind === 'asset' ? doc.assets[scene.background.assetId] : undefined;
  const bgPoseId = evaluateSceneBackdropPose(doc, activeSceneId, playheadMs);
  const bgPose = bgPoseId ? doc.poses[bgPoseId] : undefined;
  const bgArtwork = bgPose?.artworkId
    ? doc.artworks[bgPose.artworkId]
    : bgAsset?.kind === 'artwork'
      ? doc.artworks[bgAsset.artworkId]
      : bgAsset?.kind === 'character'
        ? doc.artworks[bgAsset.originalArtworkId]
        : undefined;

  const tools: { id: SceneToolId; label: string; icon: React.ReactNode }[] = [
    { id: 'select', label: 'Select (V)', icon: <MousePointer2 size={15} /> },
    { id: 'text', label: 'Text (T)', icon: <Type size={15} /> },
    { id: 'shape', label: 'Shape (U)', icon: <Square size={15} /> },
    { id: 'hand', label: 'Hand (H)', icon: <Hand size={15} /> },
  ];

  const primarySelectedObj = selectedObjectIds[0] ? doc.objects[selectedObjectIds[0]] : undefined;

  const fitSelectedToView = () => {
    const stage = stageRef.current;
    if (!stage || selectedObjectIds.length === 0) return;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const id of selectedObjectIds) {
      const o = doc.objects[id];
      if (!o) continue;
      const t = transientTransforms[id] ?? evaluated[id]?.transform ?? o.transform;
      minX = Math.min(minX, t.position.x);
      minY = Math.min(minY, t.position.y);
      maxX = Math.max(maxX, t.position.x + t.size.width);
      maxY = Math.max(maxY, t.position.y + t.size.height);
    }
    if (!Number.isFinite(minX)) return;
    const rect = stage.getBoundingClientRect();
    const boxW = Math.max(40, maxX - minX);
    const boxH = Math.max(40, maxY - minY);
    const nextZoom = Math.max(0.1, Math.min(4, Math.min((rect.width - 64) / boxW, (rect.height - 64) / boxH)));
    const objCx = (minX + maxX) / 2;
    const objCy = (minY + maxY) / 2;
    setFitView(false);
    setViewport({
      zoom: nextZoom,
      x: -(objCx - canvasW / 2) * nextZoom,
      y: -(objCy - canvasH / 2) * nextZoom,
    });
  };

  let dotStep = 24 * zoom;
  while (dotStep < 12) dotStep *= 2;
  while (dotStep > 48) dotStep /= 2;

  const enabledToolbarTools = preferences.canvasToolbarTools ?? DEFAULT_CANVAS_TOOLBAR_TOOLS;
  const hasToolbarTool = (id: (typeof enabledToolbarTools)[number]) => enabledToolbarTools.includes(id);
  const canGroup = selectedObjectIds.length >= 2;
  const canUngroup = selectedObjectIds.length === 1 && primarySelectedObj?.kind === 'group';

  const moveStackOrder = (direction: 'front' | 'back') => {
    if (!primarySelectedObj) return;
    const parentGrp = findParentGroup(primarySelectedObj.id);
    if (parentGrp) {
      const rest = parentGrp.childIds.filter((id) => id !== primarySelectedObj.id);
      const next = direction === 'front' ? [...rest, primarySelectedObj.id] : [primarySelectedObj.id, ...rest];
      dispatch({ type: 'reorderGroupChildren', groupId: parentGrp.id, childIds: next });
      return;
    }
    const visualItem = compiled?.visualItems.find((it) => it.objectId === primarySelectedObj.id);
    if (!visualItem) return;
    const trk = doc.tracks[visualItem.trackId];
    if (!trk) return;
    const rest = trk.clipOrder.filter((cid) => cid !== visualItem.clipId);
    const next = direction === 'front' ? [...rest, visualItem.clipId] : [visualItem.clipId, ...rest];
    dispatch({ type: 'reorderClip', trackId: trk.id, clipOrder: next });
  };

  return (
    <div className="cs-canvas-area">
      {/* Contextual Canvas Toolbar (40px) */}
      <div className="cs-canvas-toolbar">
        <div className="cs-canvas-toolbar__group">
          {tools.map((t) => (
            <Tooltip key={t.id} label={t.label}>
              <button
                type="button"
                className={`cs-tool-btn ${activeToolId === t.id ? 'cs-tool-btn--active' : ''}`}
                aria-label={t.label}
                onClick={() => setActiveTool(t.id)}
              >
                {t.icon}
              </button>
            </Tooltip>
          ))}
          {activeToolId === 'shape' && (
            <select
              className="cs-canvas-toolbar__select"
              aria-label="Shape kind"
              value={activeShapeKind}
              onChange={(e) => setActiveShapeKind(e.target.value as typeof activeShapeKind)}
            >
              <option value="rectangle">Rectangle</option>
              <option value="ellipse">Ellipse</option>
              <option value="polygon">Triangle</option>
              <option value="star">Star</option>
            </select>
          )}
        </div>

        <div className="cs-canvas-toolbar__group">
          {selectedObjectIds.length > 0 && (
            <>
              {hasToolbarTool('duplicate') && (
                <Tooltip label="Duplicate" shortcut="Cmd/Ctrl + D">
                  <button
                    type="button"
                    className="cs-tool-btn"
                    aria-label="Duplicate selected"
                    onClick={() => dispatch({ type: 'duplicateObjects', objectIds: selectedObjectIds })}
                  >
                    <Copy size={14} />
                  </button>
                </Tooltip>
              )}
              {hasToolbarTool('group') && (
                <Tooltip label="Group" shortcut="Cmd/Ctrl + G" disabled={!canGroup}>
                  <button
                    type="button"
                    className="cs-tool-btn"
                    aria-label="Group selected"
                    disabled={!canGroup}
                    onClick={() => {
                      const res = dispatch({
                        type: 'groupObjects',
                        sceneId: activeSceneId,
                        objectIds: selectedObjectIds,
                      });
                      if (res.ok && res.changedEntityIds[0]) {
                        setGroupError(null);
                        setEditingGroupId(null);
                        selectObjects([res.changedEntityIds[0] as ObjectId]);
                      } else if (!res.ok) {
                        setGroupError(res.diagnostics[0]?.message ?? 'Could not group objects.');
                      }
                    }}
                  >
                    <Layers size={14} />
                  </button>
                </Tooltip>
              )}
              {hasToolbarTool('ungroup') && (
                <Tooltip label="Ungroup" shortcut="Cmd/Ctrl + Shift + G" disabled={!canUngroup}>
                  <button
                    type="button"
                    className="cs-tool-btn"
                    aria-label="Ungroup selected"
                    disabled={!canUngroup}
                    onClick={() => {
                      if (!primarySelectedObj) return;
                      const res = dispatch({ type: 'ungroupObject', groupId: primarySelectedObj.id });
                      if (res.ok) {
                        setGroupError(null);
                        setEditingGroupId(null);
                        selectObjects(res.changedEntityIds.slice(1) as ObjectId[]);
                      } else {
                        setGroupError(res.diagnostics[0]?.message ?? 'Cannot ungroup.');
                      }
                    }}
                  >
                    <Ungroup size={14} />
                  </button>
                </Tooltip>
              )}
              {groupError && <span className="cs-list-item__meta" role="status">{groupError}</span>}
              {primarySelectedObj && (
                <>
                  {hasToolbarTool('flipHorizontal') && (
                    <Tooltip label="Flip Horizontal">
                      <button
                        type="button"
                        className="cs-tool-btn"
                        aria-label="Flip Horizontal"
                        onClick={() =>
                          dispatch({
                            type: 'transformObjects',
                            objectIds: [primarySelectedObj.id],
                            transforms: [{ ...primarySelectedObj.transform, flipX: !primarySelectedObj.transform.flipX }],
                          })
                        }
                      >
                        <FlipHorizontal2 size={14} />
                      </button>
                    </Tooltip>
                  )}
                  {hasToolbarTool('flipVertical') && (
                    <Tooltip label="Flip Vertical">
                      <button
                        type="button"
                        className="cs-tool-btn"
                        aria-label="Flip Vertical"
                        onClick={() =>
                          dispatch({
                            type: 'transformObjects',
                            objectIds: [primarySelectedObj.id],
                            transforms: [{ ...primarySelectedObj.transform, flipY: !primarySelectedObj.transform.flipY }],
                          })
                        }
                      >
                        <FlipVertical2 size={14} />
                      </button>
                    </Tooltip>
                  )}
                  {hasToolbarTool('alignment') && (
                    <>
                      <Tooltip label="Align Left">
                        <button
                          type="button"
                          className="cs-tool-btn"
                          aria-label="Align Left"
                          onClick={() =>
                            dispatch({
                              type: 'transformObjects',
                              objectIds: [primarySelectedObj.id],
                              transforms: [{ ...primarySelectedObj.transform, position: { ...primarySelectedObj.transform.position, x: 48 } }],
                            })
                          }
                        >
                          <AlignLeft size={14} />
                        </button>
                      </Tooltip>
                      <Tooltip label="Align Center">
                        <button
                          type="button"
                          className="cs-tool-btn"
                          aria-label="Align Center"
                          onClick={() =>
                            dispatch({
                              type: 'transformObjects',
                              objectIds: [primarySelectedObj.id],
                              transforms: [
                                {
                                  ...primarySelectedObj.transform,
                                  position: {
                                    ...primarySelectedObj.transform.position,
                                    x: Math.round((canvasW - primarySelectedObj.transform.size.width) / 2),
                                  },
                                },
                              ],
                            })
                          }
                        >
                          <AlignCenter size={14} />
                        </button>
                      </Tooltip>
                      <Tooltip label="Align Right">
                        <button
                          type="button"
                          className="cs-tool-btn"
                          aria-label="Align Right"
                          onClick={() =>
                            dispatch({
                              type: 'transformObjects',
                              objectIds: [primarySelectedObj.id],
                              transforms: [
                                {
                                  ...primarySelectedObj.transform,
                                  position: {
                                    ...primarySelectedObj.transform.position,
                                    x: Math.round(canvasW - primarySelectedObj.transform.size.width - 48),
                                  },
                                },
                              ],
                            })
                          }
                        >
                          <AlignRight size={14} />
                        </button>
                      </Tooltip>
                    </>
                  )}
                  {hasToolbarTool('visibility') && (
                    <Tooltip label={primarySelectedObj.editorHidden ? 'Show' : 'Hide'}>
                      <button
                        type="button"
                        className={`cs-tool-btn ${primarySelectedObj.editorHidden ? 'cs-tool-btn--active' : ''}`}
                        aria-label={primarySelectedObj.editorHidden ? 'Show selected' : 'Hide selected'}
                        onClick={() =>
                          dispatch({
                            type: 'updateSceneObject',
                            objectId: primarySelectedObj.id,
                            patch: { editorHidden: !primarySelectedObj.editorHidden },
                          })
                        }
                      >
                        {primarySelectedObj.editorHidden ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </Tooltip>
                  )}
                  {hasToolbarTool('lock') && (
                    <Tooltip label={primarySelectedObj.editorLocked ? 'Unlock' : 'Lock'}>
                      <button
                        type="button"
                        className={`cs-tool-btn ${primarySelectedObj.editorLocked ? 'cs-tool-btn--active' : ''}`}
                        aria-label={primarySelectedObj.editorLocked ? 'Unlock selected' : 'Lock selected'}
                        onClick={() =>
                          dispatch({
                            type: 'updateSceneObject',
                            objectId: primarySelectedObj.id,
                            patch: { editorLocked: !primarySelectedObj.editorLocked },
                          })
                        }
                      >
                        {primarySelectedObj.editorLocked ? <Lock size={14} /> : <Unlock size={14} />}
                      </button>
                    </Tooltip>
                  )}
                  {hasToolbarTool('bringToFront') && (
                    <Tooltip label="Bring to Front">
                      <button
                        type="button"
                        className="cs-tool-btn"
                        aria-label="Bring to Front"
                        onClick={() => moveStackOrder('front')}
                      >
                        <ArrowUpToLine size={14} />
                      </button>
                    </Tooltip>
                  )}
                  {hasToolbarTool('sendToBack') && (
                    <Tooltip label="Send to Back">
                      <button
                        type="button"
                        className="cs-tool-btn"
                        aria-label="Send to Back"
                        onClick={() => moveStackOrder('back')}
                      >
                        <ArrowDownToLine size={14} />
                      </button>
                    </Tooltip>
                  )}
                </>
              )}
              {hasToolbarTool('delete') && (
                <Tooltip label="Delete" shortcut="Delete">
                  <button
                    type="button"
                    className="cs-tool-btn cs-tool-btn--danger"
                    aria-label="Delete selected"
                    onClick={() => {
                      const res = dispatch({ type: 'deleteObjects', objectIds: selectedObjectIds });
                      if (!res.ok) {
                        if (window.confirm(`${res.diagnostics[0]?.message ?? 'Referenced object'}. Remove references and delete?`)) {
                          dispatch({ type: 'deleteObjects', objectIds: selectedObjectIds, strategy: 'removeExplicitDependencies' });
                        }
                      } else {
                        setEditingGroupId(null);
                        selectObjects([]);
                      }
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </Tooltip>
              )}
              <span className="cs-canvas-toolbar__divider" aria-hidden="true" />
            </>
          )}
          <Tooltip label="Customize toolbar">
            <button
              ref={customizeBtnRef}
              type="button"
              className={`cs-tool-btn ${customizeOpen ? 'cs-tool-btn--active' : ''}`}
              aria-label="Customize toolbar"
              aria-expanded={customizeOpen}
              onClick={() => setCustomizeOpen((prev) => !prev)}
            >
              <SlidersHorizontal size={14} />
            </button>
          </Tooltip>
        </div>

        {customizeOpen && (
          <CustomizeToolbarPopover
            anchorRef={customizeBtnRef}
            enabledTools={enabledToolbarTools}
            onChange={(nextTools) => updatePreferences({ canvasToolbarTools: nextTools })}
            onClose={() => setCustomizeOpen(false)}
          />
        )}

        <div className="cs-canvas-toolbar__group">
          <Tooltip label="Toggle Grid">
            <button
              type="button"
              className={`cs-tool-btn ${preferences.gridVisible ? 'cs-tool-btn--active' : ''}`}
              aria-label="Toggle Grid"
              onClick={() => updatePreferences({ gridVisible: !preferences.gridVisible })}
            >
              <Grid size={14} />
            </button>
          </Tooltip>
          <Tooltip label="Zoom Out">
            <button
              type="button"
              className="cs-tool-btn"
              aria-label="Zoom Out"
              onClick={() => changeZoom(zoom - 0.1)}
            >
              <Minus size={14} />
            </button>
          </Tooltip>
          <input
            type="text"
            className="cs-canvas-toolbar__zoom-input"
            aria-label="Zoom percentage"
            value={zoomDraft ?? `${Math.round(zoom * 100)}%`}
            onFocus={(e) => {
              setZoomDraft(`${Math.round(zoom * 100)}`);
              e.currentTarget.select();
            }}
            onChange={(e) => setZoomDraft(e.target.value)}
            onBlur={() => {
              if (zoomDraft !== null) {
                const parsed = parseFloat(zoomDraft.replace('%', '').trim());
                if (Number.isFinite(parsed) && parsed > 0) changeZoom(parsed / 100);
                setZoomDraft(null);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.currentTarget.blur();
              } else if (e.key === 'Escape') {
                setZoomDraft(null);
                e.currentTarget.blur();
              }
            }}
          />
          <Tooltip label="Zoom In">
            <button
              type="button"
              className="cs-tool-btn"
              aria-label="Zoom In"
              onClick={() => changeZoom(zoom + 0.1)}
            >
              <ZoomIn size={14} />
            </button>
          </Tooltip>
          <Tooltip label="Reset to 100% zoom">
            <button
              type="button"
              className="cs-tool-btn cs-canvas-toolbar__zoom-btn"
              aria-label="Reset to 100% zoom"
              onClick={() => { setFitView(false); setViewport({ zoom: 1, x: 0, y: 0 }); }}
            >
              100%
            </button>
          </Tooltip>
          <Tooltip label="Fit selected object" disabled={selectedObjectIds.length === 0}>
            <button
              type="button"
              className="cs-tool-btn"
              aria-label="Fit selected object"
              disabled={selectedObjectIds.length === 0}
              onClick={fitSelectedToView}
            >
              <Focus size={14} />
            </button>
          </Tooltip>
          <Tooltip label="Fit scene to viewport">
            <button
              type="button"
              className="cs-tool-btn"
              aria-label="Fit artboard"
              onClick={() => { setFitView(true); setViewport({ x: 0, y: 0 }); }}
            >
              <Maximize2 size={14} />
            </button>
          </Tooltip>
        </div>
      </div>

      {canvasPickRequest && (
        <div className="cs-canvas-pick-banner" role="status">
          <span>{canvasPickRequest.label}</span>
          <button type="button" className="cs-btn cs-btn--sm" onClick={cancelCanvasPick}>
            Cancel
          </button>
        </div>
      )}

      {/* Pasteboard & Artboard */}
      <div className="cs-canvas-caption"><span>{scene.name}</span><span>{canvasW} × {canvasH}</span></div>
      <div
        className={`cs-canvas-stage ${activeToolId === 'hand' ? 'cs-canvas-stage--hand' : ''} ${canvasPickRequest ? 'cs-canvas-stage--picking' : ''}`}
        ref={stageRef}
        onPointerDown={handleStagePointerDown}
        style={{
          ['--cs-dot-step' as string]: `${dotStep}px`,
          ['--cs-pan-x' as string]: `${viewport.x}px`,
          ['--cs-pan-y' as string]: `${viewport.y}px`,
        }}
      >
        <div
          className="cs-canvas-artboard-wrap"
          style={{
            transform: `translate(${viewport.x}px, ${viewport.y}px)`,
            width: `${Math.round(canvasW * zoom)}px`,
            height: `${Math.round(canvasH * zoom)}px`,
          }}
        >
          <svg
            ref={svgRef}
            className="cs-canvas-svg"
            viewBox={`0 0 ${canvasW} ${canvasH}`}
            onPointerDown={handleBackgroundPointerDown}
            onPointerMove={e=>{if(creation.current)setCreationBounds(getCreationBounds(e));}}
            onPointerUp={finishCreation} onPointerCancel={()=>{creation.current=null;setCreationBounds(null);}}
          >
            {/* Scene Background */}
            {scene.background.kind === 'solid' ? (
              <rect x={0} y={0} width={canvasW} height={canvasH} fill={scene.background.color} />
            ) : bgArtwork ? (
              <svg key={`${bgArtwork.id}:${bgArtwork.revision}`} x={0} y={0} width={canvasW} height={canvasH} viewBox={`0 0 ${bgArtwork.artboard.width} ${bgArtwork.artboard.height}`} preserveAspectRatio="xMidYMid slice">
                <ArtworkSvgNodes key={`${bgArtwork.id}:${bgArtwork.revision}`} artwork={bgArtwork} />
              </svg>
            ) : (
              <rect x={0} y={0} width={canvasW} height={canvasH} fill="#F8FAFC" />
            )}

            {/* Optional Grid */}
            {preferences.gridVisible && (
              <g opacity={0.18} pointerEvents="none">
                {Array.from({ length: Math.floor(canvasW / 120) }, (_, i) => (
                  <line key={`gx_${i}`} x1={(i + 1) * 120} y1={0} x2={(i + 1) * 120} y2={canvasH} stroke="#64748B" strokeWidth={2} />
                ))}
                {Array.from({ length: Math.floor(canvasH / 120) }, (_, i) => (
                  <line key={`gy_${i}`} x1={0} y1={(i + 1) * 120} x2={canvasW} y2={(i + 1) * 120} stroke="#64748B" strokeWidth={2} />
                ))}
              </g>
            )}

            {/* Objects in Compiled Stacking Order */}
            {orderedObjects.map((obj) => renderSceneObject(obj))}

            <SceneSpotlight states={evaluated} width={canvasW} height={canvasH} included={orderedObjects.filter(o=>!o.editorHidden).map(o=>o.id)}/>
            {creationBounds && <rect {...creationBounds} className="cs-design-artboard__draw-bounds"/>}
            <MotionPathOverlay zoom={zoom}/>
            {/* Snap Guides */}
            {snapGuide?.x !== undefined && (
              <line x1={snapGuide.x} y1={0} x2={snapGuide.x} y2={canvasH} stroke="var(--cs-accent)" strokeWidth={2} strokeDasharray="8 6" pointerEvents="none" />
            )}
            {snapGuide?.y !== undefined && (
              <line x1={0} y1={snapGuide.y} x2={canvasW} y2={snapGuide.y} stroke="var(--cs-accent)" strokeWidth={2} strokeDasharray="8 6" pointerEvents="none" />
            )}
          </svg>
        </div>
      </div>
    </div>
  );
};
