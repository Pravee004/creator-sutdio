import { SceneSpotlight } from '../../components/render/SceneSpotlight';
import { ObjectHighlight } from '../../components/render/ObjectHighlight';
import { MotionPathOverlay } from './MotionPathOverlay';
import { MotionPathControls } from './MotionPathControls';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Copy,
  FlipHorizontal2,
  FlipVertical2,
  Focus,
  Grid,
  Hand,
  Layers,
  Maximize2,
  Minus,
  MousePointer2,
  Square,
  Trash2,
  Type,
  ZoomIn,
} from 'lucide-react';
import { createId } from '../../domain/ids';
import type { ObjectId, SceneObject, Transform } from '../../domain/models';
import { useProjectStore } from '../../application/projectStore';
import { useEditorStore, type SceneToolId } from '../../application/editorStore';
import { evaluateSceneVisualState } from '../../engines/actions';
import { compileScene } from '../../engines/timeline';
import { commitPropertyValue } from './panels/propertyKeyframeAdapter';
import { SceneObjectContent } from '../../components/render/SceneObjectContent';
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
    return {
      x: ((clientX - rect.left) / rect.width) * canvasW,
      y: ((clientY - rect.top) / rect.height) * canvasH,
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

  const handleObjectPointerDown = (obj: SceneObject, e: React.PointerEvent) => {
    e.stopPropagation();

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

    const startPt = clientToWorld(e.clientX, e.clientY);
    const startTransforms = activeIds
      .map((id) => ({ id, t: structuredClone(doc.objects[id]?.transform) }))
      .filter((item): item is { id: ObjectId; t: Transform } => Boolean(item.t));

    let moved = false;

    const onMove = (ev: PointerEvent) => {
      const curPt = clientToWorld(ev.clientX, ev.clientY);
      let dx = curPt.x - startPt.x;
      let dy = curPt.y - startPt.y;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;

      // Center snapping for primary object
      const primary = startTransforms[0];
      if (primary) {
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

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      setSnapGuide(null);

      if (moved) {
        const latestTransients = useEditorStore.getState().transientTransforms;
        const ids: ObjectId[] = [];
        const transforms: Transform[] = [];
        for (const item of startTransforms) {
          const t = latestTransients[item.id];
          if (t) {
            ids.push(item.id);
            transforms.push(t);
          }
        }
        if (ids.length > 0) {
          const isAutoKey = useEditorStore.getState().autoKeyframe;
          if (isAutoKey) {
            for (let i = 0; i < ids.length; i++) {
              const oid = ids[i]!;
              const obj = doc.objects[oid];
              const nextT = transforms[i]!;
              const startItem = startTransforms.find((s) => s.id === oid);
              if (obj && startItem) {
                commitPropertyValue(
                  doc,
                  activeSceneId,
                  obj,
                  'position',
                  JSON.stringify(nextT.position),
                  JSON.stringify(startItem.t.position),
                  playheadMs,
                  true,
                  () => dispatch({ type: 'transformObjects', objectIds: [oid], transforms: [nextT] }),
                  dispatch
                );
              }
            }
          } else {
            dispatch({ type: 'transformObjects', objectIds: ids, transforms });
          }
        }
      }
      clearTransientTransforms();
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleResizePointerDown = (
    obj: SceneObject,
    corner: 'nw' | 'ne' | 'sw' | 'se',
    e: React.PointerEvent
  ) => {
    e.stopPropagation();
    const startPt = clientToWorld(e.clientX, e.clientY);
    const orig = structuredClone(obj.transform);

    const onMove = (ev: PointerEvent) => {
      const cur = clientToWorld(ev.clientX, ev.clientY);
      const dx = cur.x - startPt.x;
      const dy = cur.y - startPt.y;
      let { x, y } = orig.position;
      let { width, height } = orig.size;

      if (corner.includes('e')) width = Math.max(20, orig.size.width + dx);
      if (corner.includes('s')) height = Math.max(20, orig.size.height + dy);
      if (corner.includes('w')) {
        width = Math.max(20, orig.size.width - dx);
        x = orig.position.x + (orig.size.width - width);
      }
      if (corner.includes('n')) {
        height = Math.max(20, orig.size.height - dy);
        y = orig.position.y + (orig.size.height - height);
      }

      setTransientTransform(obj.id, {
        ...orig,
        position: { x: Math.round(x), y: Math.round(y) },
        size: { width: Math.round(width), height: Math.round(height) },
      });
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      const finalT = useEditorStore.getState().transientTransforms[obj.id];
      if (finalT) {
        dispatch({ type: 'transformObjects', objectIds: [obj.id], transforms: [finalT] });
      }
      clearTransientTransforms();
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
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
        transform={transformAttr}
        opacity={ev?.opacity ?? obj.opacity}
        onPointerDown={(e) => handleObjectPointerDown(obj, e)}
        onDoubleClick={e=>{if(obj.kind==='text' && !obj.editorLocked && !compiled?.visualItems.some(item=>item.objectId===obj.id && doc.tracks[item.trackId]?.editorLocked)){e.stopPropagation();setTextEditor(obj.id);}}}
        className="cs-canvas-obj"
      >
        <ObjectEffectFilterDefs filterId={filterId} effects={resolvedEffects} />
        <BackgroundBlurBackdrop x={x} y={y} width={width} height={height} effects={resolvedEffects} />
        {obj.kind==='text' && textEditor===obj.id ?
          <foreignObject x={x} y={y} width={width} height={height} onPointerDown={e=>e.stopPropagation()} onDoubleClick={e=>e.stopPropagation()}>
            <textarea className="cs-canvas-text-editor" aria-label="Edit text on canvas" defaultValue={obj.text}
              ref={el=>{if(el && !el.dataset.ready){el.dataset.ready='true';el.focus();el.select();}}}
              style={{fontSize:obj.style.fontSize,fontFamily:obj.style.fontFamily,fontWeight:obj.style.fontWeight,textAlign:obj.style.align}}
              onBlur={e=>{if(!e.target.dataset.cancel && e.target.value!==obj.text)dispatch({type:'updateSceneObject',objectId:obj.id,patch:{text:e.target.value} as Partial<SceneObject>});setTextEditor(null);}}
              onKeyDown={e=>{if(e.nativeEvent.isComposing)return;if(e.key==='Escape'){e.currentTarget.dataset.cancel='true';e.currentTarget.blur();}else if(e.key==='Enter' && !e.shiftKey){e.preventDefault();e.currentTarget.blur();}}}/>
          </foreignObject> : <g filter={useFilter ? `url(#${filterId})` : undefined}>{content}</g>}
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
            {(['nw', 'ne', 'sw', 'se'] as const).map((corner) => {
              const hx = corner.includes('e') ? x + width : x;
              const hy = corner.includes('s') ? y + height : y;
              return (
                <rect
                  key={corner}
                  x={hx - 8}
                  y={hy - 8}
                  width={16}
                  height={16}
                  rx={3}
                  fill="var(--cs-text)"
                  stroke="var(--cs-accent)"
                  strokeWidth={3}
                  onPointerDown={(e) => handleResizePointerDown(obj, corner, e)}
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
  const bgArtwork = bgAsset?.kind === 'artwork' ? doc.artworks[bgAsset.artworkId] : undefined;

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

  return (
    <div className="cs-canvas-area">
      {/* Contextual Canvas Toolbar (40px) */}
      <div className="cs-canvas-toolbar">
        <div className="cs-canvas-toolbar__group">
          {tools.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`cs-tool-btn ${activeToolId === t.id ? 'cs-tool-btn--active' : ''}`}
              title={t.label}
              aria-label={t.label}
              onClick={() => setActiveTool(t.id)}
            >
              {t.icon}
            </button>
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

        {selectedObjectIds.length > 0 && (
          <div className="cs-canvas-toolbar__group">
            <button
              type="button"
              className="cs-tool-btn"
              title="Duplicate"
              aria-label="Duplicate selected"
              onClick={() => dispatch({ type: 'duplicateObjects', objectIds: selectedObjectIds })}
            >
              <Copy size={14} />
            </button>
            {selectedObjectIds.length >= 2 && (
              <button
                type="button"
                className="cs-tool-btn"
                title="Group"
                aria-label="Group selected"
                onClick={() => dispatch({ type: 'groupObjects', sceneId: activeSceneId, objectIds: selectedObjectIds })}
              >
                <Layers size={14} />
              </button>
            )}
            {primarySelectedObj && (
              <>
                <button
                  type="button"
                  className="cs-tool-btn"
                  title="Flip Horizontal"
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
                <button
                  type="button"
                  className="cs-tool-btn"
                  title="Flip Vertical"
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
                <MotionPathControls object={primarySelectedObj} />
                <button
                  type="button"
                  className="cs-tool-btn"
                  title="Align Left"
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
                <button
                  type="button"
                  className="cs-tool-btn"
                  title="Align Center"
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
                <button
                  type="button"
                  className="cs-tool-btn"
                  title="Align Right"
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
              </>
            )}
            <button
              type="button"
              className="cs-tool-btn cs-tool-btn--danger"
              title="Delete"
              aria-label="Delete selected"
              onClick={() => {
                const res = dispatch({ type: 'deleteObjects', objectIds: selectedObjectIds });
                if (!res.ok) {
                  if (window.confirm(`${res.diagnostics[0]?.message ?? 'Referenced object'}. Remove references and delete?`)) {
                    dispatch({ type: 'deleteObjects', objectIds: selectedObjectIds, strategy: 'removeExplicitDependencies' });
                  }
                } else {
                  selectObjects([]);
                }
              }}
            >
              <Trash2 size={14} />
            </button>
          </div>
        )}

        <div className="cs-canvas-toolbar__group">
          <button
            type="button"
            className={`cs-tool-btn ${preferences.gridVisible ? 'cs-tool-btn--active' : ''}`}
            title="Toggle Grid"
            aria-label="Toggle Grid"
            onClick={() => updatePreferences({ gridVisible: !preferences.gridVisible })}
          >
            <Grid size={14} />
          </button>
          <button
            type="button"
            className="cs-tool-btn"
            title="Zoom Out"
            aria-label="Zoom Out"
            onClick={() => changeZoom(zoom - 0.1)}
          >
            <Minus size={14} />
          </button>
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
          <button
            type="button"
            className="cs-tool-btn"
            title="Zoom In"
            aria-label="Zoom In"
            onClick={() => changeZoom(zoom + 0.1)}
          >
            <ZoomIn size={14} />
          </button>
          <button
            type="button"
            className="cs-tool-btn cs-canvas-toolbar__zoom-btn"
            title="Reset to 100% zoom"
            aria-label="Reset to 100% zoom"
            onClick={() => { setFitView(false); setViewport({ zoom: 1, x: 0, y: 0 }); }}
          >
            100%
          </button>
          <button
            type="button"
            className="cs-tool-btn"
            title="Fit selected object"
            aria-label="Fit selected object"
            disabled={selectedObjectIds.length === 0}
            onClick={fitSelectedToView}
          >
            <Focus size={14} />
          </button>
          <button
            type="button"
            className="cs-tool-btn"
            title="Fit scene to viewport"
            aria-label="Fit artboard"
            onClick={() => { setFitView(true); setViewport({ x: 0, y: 0 }); }}
          >
            <Maximize2 size={14} />
          </button>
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
        className={`cs-canvas-stage ${activeToolId === 'hand' ? 'cs-canvas-stage--hand' : ''}`}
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
              <svg x={0} y={0} width={canvasW} height={canvasH} viewBox={`0 0 ${bgArtwork.artboard.width} ${bgArtwork.artboard.height}`} preserveAspectRatio="xMidYMid slice">
                <ArtworkSvgNodes artwork={bgArtwork} />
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
