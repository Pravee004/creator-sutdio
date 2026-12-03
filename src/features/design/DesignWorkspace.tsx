import React, { useLayoutEffect, useRef, useState } from 'react';
import {
  Check,
  Eraser,
  Eye,
  EyeOff,
  MousePointer2,
  Paintbrush,
  PenTool,
  Spline,
  Pipette,
  Plus,
  Redo2,
  Square,
  Circle,
  Triangle,
  Star,
  Trash2,
  Type,
  Undo2,
  User,
  Image as ImageIcon,
  Shapes,
  X,
} from 'lucide-react';
import { createId } from '../../domain/ids';
import type { ArtworkNode, Point } from '../../domain/models';
import { useProjectStore } from '../../application/projectStore';
import { useEditorStore } from '../../application/editorStore';
import {
  createNewArtworkNode,
  useDesignDraftStore,
  type DesignToolId,
} from '../../application/designDraftStore';
import { ArtworkSvgNodes, ArtworkThumbnail } from '../../components/render/ArtworkRenderer';
import { InlineCanvasTextEditor } from '../../components/render/InlineCanvasTextEditor';
import { PropertySection } from '../../components/ui/PropertySection';
import { NumericScrubInput } from '../../components/ui/NumericScrubInput';
import { ColorPicker } from '../../components/ui/ColorPicker';
import { SliderValue } from '../../components/ui/SliderValue';
import { Toggle } from '../../components/ui/Toggle';
import { resizeArtworkNode } from '../../domain/pathGeometry';
import { PathHandles } from './PathHandles';
import { PenSurface } from './PenSurface';
import { FillEditor } from './FillEditor';
import './DesignWorkspace.scss';

export const DesignWorkspace: React.FC = () => {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);
  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const setMode = useEditorStore((s) => s.setMode);

  const draft = useDesignDraftStore();
  const [addToSceneOnApply, setAddToSceneOnApply] = useState(true);
  const [shapeDrag, setShapeDrag] = useState<{ origin: Point; end: Point } | null>(null);
  const [pathPreview,setPathPreview] = useState<Extract<ArtworkNode,{kind:'shape'}>|null>(null);
  const [stroke, setStroke] = useState<Point[]>([]);
  const pointsRef = useRef<Point[] | null>(null);
  const [applyError, setApplyError] = useState('');
  const svgRef = useRef<SVGSVGElement>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const [fitScale, setFitScale] = useState(1);
  const [dragPreview, setDragPreview] = useState<{ id: ArtworkNode['id']; position: Point } | null>(null);
  const [editingTextNodeId, setEditingTextNodeId] = useState<string | null>(null);
  const inlineTextDraft = useEditorStore((s) => s.inlineTextDraft);
  const width = draft.artwork?.artboard.width;
  const height = draft.artwork?.artboard.height;
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage || !width || !height) return;
    const measure = () => setFitScale(Math.max(0.01, Math.min(
      (stage.clientWidth - 48) / width, (stage.clientHeight - 48) / height, 1
    )));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [width, height, draft.active]);

  if (!doc) return null;

  // Empty state: Create New Artwork chooser
  if (!draft.active || !draft.artwork || !draft.entry) {
    return (
      <div className="cs-design-empty">
        <div className="cs-design-empty__card">
          <h2 className="cs-design-empty__title">Create New Artwork</h2>
          <p className="cs-design-empty__desc">
            Choose what you want to design in isolation, or select an object in Scene Mode and switch to <strong>Design</strong>.
          </p>
          <div className="cs-design-empty__options">
            <button
              type="button"
              className="cs-design-choice"
              onClick={() => draft.openNewDraft('character', doc.settings.canvas)}
            >
              <User size={24} />
              <span className="cs-design-choice__name">Character</span>
              <span className="cs-design-choice__meta">512×512 · Supports Poses</span>
            </button>
            <button
              type="button"
              className="cs-design-choice"
              onClick={() => draft.openNewDraft('object', doc.settings.canvas)}
            >
              <Shapes size={24} />
              <span className="cs-design-choice__name">Object / Prop</span>
              <span className="cs-design-choice__meta">512×512 · Reusable</span>
            </button>
            <button
              type="button"
              className="cs-design-choice"
              onClick={() => draft.openNewDraft('background', doc.settings.canvas)}
            >
              <ImageIcon size={24} />
              <span className="cs-design-choice__name">Background</span>
              <span className="cs-design-choice__meta">
                {doc.settings.canvas.width}×{doc.settings.canvas.height}
              </span>
            </button>
          </div>
          <button type="button" className="cs-btn" onClick={() => setMode('scene')}>
            Return to Scene
          </button>
        </div>
      </div>
    );
  }

  const art = draft.artwork;
  const movingNode = dragPreview && art.nodes[dragPreview.id];
  const displayedArt = movingNode && dragPreview ? { ...art, nodes: { ...art.nodes,
    [movingNode.id]: { ...movingNode, transform: { ...movingNode.transform, position: dragPreview.position } }
  } } : pathPreview ? {...art,nodes:{...art.nodes,[pathPreview.id]:pathPreview}} : art;
  const selectedNode = draft.selectedNodeIds[0] ? art.nodes[draft.selectedNodeIds[0]] : undefined;
  const isCharacter =
    (draft.entry.kind === 'existing' && draft.poses.length > 0) ||
    (draft.entry.kind === 'new' && draft.entry.role === 'character');

  const clientToArtboard = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * art.artboard.width,
      y: ((clientY - rect.top) / rect.height) * art.artboard.height,
    };
  };

  const handleArtboardPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    const pt = clientToArtboard(e.clientX, e.clientY);

    if (draft.activeTool === 'brush') {
      e.currentTarget.setPointerCapture(e.pointerId);
      pointsRef.current = [pt];
      setStroke([pt]);
      return;
    }
    if (draft.activeTool === 'shape' || draft.activeTool === 'text') {
      e.currentTarget.setPointerCapture(e.pointerId);
      setShapeDrag({origin:pt,end:pt});
      return;
    }

    if(draft.activeTool !== 'node') draft.selectNodes([]);
  };

  const drawEnd = (e: React.PointerEvent<SVGSVGElement>, origin: Point) => {
    const pt=clientToArtboard(e.clientX,e.clientY);
    if(!e.shiftKey) return pt;
    const dx=pt.x-origin.x, dy=pt.y-origin.y, side=Math.max(Math.abs(dx),Math.abs(dy));
    return {x:origin.x+(dx<0?-side:side),y:origin.y+(dy<0?-side:side)};
  };
  const finishShape = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!shapeDrag) return;
    const start=shapeDrag.origin, end=drawEnd(e,start);
    const clicked=Math.hypot(end.x-start.x,end.y-start.y)*fitScale*draft.zoom<4;
    const text=draft.activeTool==='text';
    const w=clicked?(text?180:120):Math.max(1,Math.abs(end.x-start.x));
    const h=clicked?(text?56:120):Math.max(1,Math.abs(end.y-start.y));
    const node=createNewArtworkNode(text?'text':draft.activeShapeKind,
      clicked?start.x-w/2:Math.min(start.x,end.x),clicked?start.y-h/2:Math.min(start.y,end.y),
      w,h,draft.fillColor,draft.strokeColor,draft.strokeWidth);
    setShapeDrag(null);
    draft.mutateArtwork(a=>({...a,rootNodeIds:[...a.rootNodeIds,node.id],nodes:{...a.nodes,[node.id]:node}}));
    draft.selectNodes([node.id]);draft.setActiveTool('select');draft.setActivePanel('properties');
    if(text) requestAnimationFrame(()=>svgRef.current?.closest('.cs-design-workspace')?.querySelector<HTMLTextAreaElement>('.cs-design-panel__text')?.select());
  };

  const finishStroke = () => {
    const points = pointsRef.current;
    pointsRef.current = null;
    setStroke([]);
    if (!points || points.length < 2) return;
    const bounds = points.reduce<Point & { right: number; bottom: number }>((box, pt) => ({
      x: Math.min(box.x, pt.x), y: Math.min(box.y, pt.y),
      right: Math.max(box.right, pt.x), bottom: Math.max(box.bottom, pt.y),
    }), { ...points[0]!, right: points[0]!.x, bottom: points[0]!.y });
    const base = createNewArtworkNode('rectangle', bounds.x, bounds.y, Math.max(1, bounds.right - bounds.x),
      Math.max(1, bounds.bottom - bounds.y), draft.fillColor, draft.strokeColor, Math.max(1, draft.strokeWidth));
    const node: ArtworkNode = { ...base, kind: 'shape', name: 'Brush stroke',
      appearance: { ...base.appearance, fills: [] }, geometry: { kind: 'path', fillRule: 'nonzero',
        segments: points.map((pt, index) => ({ id: createId('point'), command: { kind: index ? 'L' : 'M',
          to: { x: pt.x - bounds.x, y: pt.y - bounds.y } } })) } };
    draft.mutateArtwork(a => ({ ...a, nodes: { ...a.nodes, [node.id]: node }, rootNodeIds: [...a.rootNodeIds, node.id] }));
    draft.selectNodes([node.id]);
  };

  const handleNodeSelect = (nodeId: ArtworkNode['id'], e: React.MouseEvent) => {
    if (draft.activeTool === 'eraser') {
      draft.mutateArtwork((a) => {
        const nextNodes = { ...a.nodes };
        delete nextNodes[nodeId];
        return {
          ...a,
          rootNodeIds: a.rootNodeIds.filter((id) => id !== nodeId),
          nodes: nextNodes,
        };
      });
      draft.selectNodes([]);
      return;
    }

    if (draft.activeTool === 'eyedropper') {
      const node = art.nodes[nodeId];
      const fill = node?.appearance.fills[0]?.paint;
      if (fill && fill.kind === 'solid') draft.setFillColor(fill.color);
      draft.setActiveTool('select');
      return;
    }

    draft.selectNodes([nodeId]);
    const node = art.nodes[nodeId];
    if (!node || node.locked || draft.activeTool === 'node') return;

    const startPt = clientToArtboard(e.clientX, e.clientY);
    const origPos = { ...node.transform.position };
    let moved = false;

    const onMove = (ev: MouseEvent) => {
      const cur = clientToArtboard(ev.clientX, ev.clientY);
      const dx = cur.x - startPt.x;
      const dy = cur.y - startPt.y;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
      if (moved) setDragPreview({ id: nodeId, position: { x: origPos.x + dx, y: origPos.y + dy } });
    };

    const onUp = (ev: MouseEvent) => {
      setDragPreview(null);
      if (moved) {
        const pt = clientToArtboard(ev.clientX, ev.clientY);
        const position = { x: Math.round(origPos.x + pt.x - startPt.x), y: Math.round(origPos.y + pt.y - startPt.y) };
        draft.mutateArtwork(a => {
          const target = a.nodes[nodeId];
          return target ? { ...a, nodes: { ...a.nodes, [nodeId]: { ...target, transform: { ...target.transform, position } } } } : a;
        });
      }
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const handleApply = (updateShared: boolean) => {
    if (!draft.entry) return;
    const entry = draft.entry.kind === 'existing' ? {
      kind: 'existing' as const, assetId: draft.entry.assetId, poseId: draft.activePoseId ?? undefined,
      sceneObjectId: draft.entry.sceneObjectId,
    } : {
      kind: 'new' as const, role: draft.entry.role, addToSceneId: addToSceneOnApply ? activeSceneId ?? undefined : undefined,
    };
    const result = dispatch({ type: 'applyArtworkDraft', entry, artwork: art, updateShared,
      poses: draft.poses, poseArtworks: draft.poseArtworks });
    if (!result.ok) {
      setApplyError(result.diagnostics.map(d => d.message).join(' · '));
      return;
    }
    draft.closeDraft();
    setMode('scene');
  };

  const handleCancel = () => {
    if (draft.dirty && !window.confirm('Discard unsaved artwork changes?')) return;
    draft.closeDraft();
    setMode('scene');
  };

  const tools: { id: DesignToolId; label: string; icon: React.ReactNode }[] = [
    { id: 'select', label: 'Select (V)', icon: <MousePointer2 size={16} /> },
    { id: 'shape', label: 'Shape (U)', icon: <Square size={16} /> },
    { id: 'node', label: 'Edit path points (A)', icon: <Spline size={16}/> },
    { id: 'pen', label: 'Pen (P)', icon: <PenTool size={16}/> },
    { id: 'text', label: 'Text (T)', icon: <Type size={16} /> },
    { id: 'brush', label: 'Brush (B)', icon: <Paintbrush size={16} /> },
    { id: 'eyedropper', label: 'Eyedropper (I)', icon: <Pipette size={16} /> },
    { id: 'eraser', label: 'Eraser (E)', icon: <Eraser size={16} /> },
  ];

  // Previous pose for optional onion skin
  const prevPoseIdx = draft.activePoseId
    ? draft.poses.findIndex((p) => p.id === draft.activePoseId) - 1
    : -1;
  const onionArtwork =
    draft.onionSkinEnabled && prevPoseIdx >= 0
      ? draft.poseArtworks[draft.poses[prevPoseIdx]!.id]
      : undefined;

  return (
    <div className="cs-design-workspace">
      {/* Design Tool Rail */}
      <aside className="cs-design-rail" aria-label="Artwork tools">
        {tools.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`cs-tool-btn ${draft.activeTool === t.id ? 'cs-tool-btn--active' : ''}`}
            aria-pressed={draft.activeTool === t.id}
            title={t.label}
            aria-label={t.label}
            onClick={() => draft.setActiveTool(t.id)}
          >
            {t.icon}
          </button>
        ))}
        <div className="cs-design-rail__divider" />
        <button
          type="button"
          className="cs-tool-btn"
          title="Undo Draft"
          aria-label="Undo Draft"
          disabled={draft.undoStack.length === 0}
          onClick={draft.undoDraft}
        >
          <Undo2 size={15} />
        </button>
        <button
          type="button"
          className="cs-tool-btn"
          title="Redo Draft"
          aria-label="Redo Draft"
          disabled={draft.redoStack.length === 0}
          onClick={draft.redoDraft}
        >
          <Redo2 size={15} />
        </button>
      </aside>

      {/* Design Contextual Left Panel */}
      <aside className="cs-design-panel" aria-label="Artwork inspector">
        <div className="cs-design-panel__tabs">
          {(['artworkLayers', 'properties', 'colors', 'artboard'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              className={`cs-panel-content__pill ${draft.activePanel === tab ? 'cs-panel-content__pill--active' : ''}`}
              onClick={() => draft.setActivePanel(tab)}
            >
              {tab === 'artworkLayers' ? 'Layers' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="cs-design-panel__body">
          {draft.activePanel === 'artworkLayers' && (
            <PropertySection title="Artwork Layers" badge={art.rootNodeIds.length}>
              {[...art.rootNodeIds].reverse().map((nid) => {
                const node = art.nodes[nid];
                if (!node) return null;
                const active = draft.selectedNodeIds.includes(nid);
                return (
                  <div
                    key={nid}
                    className={`cs-list-item ${active ? 'cs-list-item--active' : ''}`}
                    onClick={() => draft.selectNodes([nid])}
                  >
                    <span className="cs-list-item__name">{node.name}</span>
                    <div className="cs-list-item__actions" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        className="cs-tool-btn"
                        aria-label={`Toggle ${node.name} visibility`}
                        onClick={() =>
                          draft.mutateArtwork((a) => ({
                            ...a,
                            nodes: { ...a.nodes, [nid]: { ...node, visible: !node.visible } },
                          }))
                        }
                      >
                        {node.visible ? <Eye size={12} /> : <EyeOff size={12} />}
                      </button>
                      <button
                        type="button"
                        className="cs-tool-btn cs-tool-btn--danger"
                        aria-label={`Delete ${node.name}`}
                        onClick={() =>
                          draft.mutateArtwork((a) => {
                            const next = { ...a.nodes };
                            delete next[nid];
                            return { ...a, rootNodeIds: a.rootNodeIds.filter((id) => id !== nid), nodes: next };
                          })
                        }
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </PropertySection>
          )}

          {draft.activePanel === 'properties' && (
            <>
              {selectedNode ? (
                <PropertySection title={selectedNode.name}>
                  <div className="cs-prop-row__grid-2">
                    <NumericScrubInput
                      label="X"
                      value={selectedNode.transform.position.x}
                      onChange={(x) =>
                        draft.mutateArtwork((a) => ({
                          ...a,
                          nodes: {
                            ...a.nodes,
                            [selectedNode.id]: {
                              ...selectedNode,
                              transform: { ...selectedNode.transform, position: { ...selectedNode.transform.position, x } },
                            },
                          },
                        }))
                      }
                    />
                    <NumericScrubInput
                      label="Y"
                      value={selectedNode.transform.position.y}
                      onChange={(y) =>
                        draft.mutateArtwork((a) => ({
                          ...a,
                          nodes: {
                            ...a.nodes,
                            [selectedNode.id]: {
                              ...selectedNode,
                              transform: { ...selectedNode.transform, position: { ...selectedNode.transform.position, y } },
                            },
                          },
                        }))
                      }
                    />
                    <NumericScrubInput
                      label="W"
                      value={selectedNode.transform.size.width}
                      min={8}
                      onChange={(width) =>
                        draft.mutateArtwork((a) => ({
                          ...a,
                          nodes: {
                            ...a.nodes,
                            [selectedNode.id]: resizeArtworkNode(selectedNode,{...selectedNode.transform.size,width}),
                          },
                        }))
                      }
                    />
                    <NumericScrubInput
                      label="H"
                      value={selectedNode.transform.size.height}
                      min={8}
                      onChange={(height) =>
                        draft.mutateArtwork((a) => ({
                          ...a,
                          nodes: {
                            ...a.nodes,
                            [selectedNode.id]: resizeArtworkNode(selectedNode,{...selectedNode.transform.size,height}),
                          },
                        }))
                      }
                    />
                  </div>
                  {selectedNode.kind === 'text' && <>
                    <label className="cs-role-field">Text
                      <textarea
                        key={selectedNode.id + selectedNode.text}
                        aria-label="Artwork text"
                        className="cs-design-panel__text"
                        value={
                          inlineTextDraft && inlineTextDraft.targetId === selectedNode.id
                            ? inlineTextDraft.text
                            : selectedNode.text
                        }
                        onChange={(e) => {
                          const text = e.target.value;
                          draft.mutateArtwork((a) => ({
                            ...a,
                            nodes: { ...a.nodes, [selectedNode.id]: { ...selectedNode, text } },
                          }));
                        }}
                      />
                    </label>
                    <NumericScrubInput label="Font size" unit="px" min={1} value={selectedNode.style.fontSize}
                      onChange={fontSize=>draft.mutateArtwork(a=>({...a,nodes:{...a.nodes,[selectedNode.id]:{...selectedNode,style:{...selectedNode.style,fontSize}}}}))}/>
                  </>}
                  <FillEditor node={selectedNode} colors={art.documentColors} onChange={paint =>
                    draft.mutateArtwork(a => {
                      const node = a.nodes[selectedNode.id];
                      if (!node) return a;
                      const active = node.appearance.fills.find(f => f.enabled);
                      const fills = active ? node.appearance.fills.map(f => f.id === active.id ? { ...f, paint } : f)
                        : [...node.appearance.fills, { id: createId('fill'), paint, enabled: true }];
                      return { ...a, nodes: { ...a.nodes, [node.id]: { ...node, appearance: { ...node.appearance, fills } } } };
                    })
                  }/>
                  <SliderValue
                    label="Opacity"
                    value={Math.round(selectedNode.appearance.opacity * 100)}
                    min={0}
                    max={100}
                    unit="%"
                    onChange={(pct) =>
                      draft.mutateArtwork((a) => ({
                        ...a,
                        nodes: {
                          ...a.nodes,
                          [selectedNode.id]: {
                            ...selectedNode,
                            appearance: { ...selectedNode.appearance, opacity: pct / 100 },
                          },
                        },
                      }))
                    }
                  />
                </PropertySection>
              ) : (
                <PropertySection title="Tool Paint">
                  <ColorPicker
                    label="Default Fill"
                    value={draft.fillColor}
                    documentColors={art.documentColors}
                    onChange={draft.setFillColor}
                  />
                  <ColorPicker
                    label="Default Stroke"
                    value={draft.strokeColor}
                    documentColors={art.documentColors}
                    onChange={draft.setStrokeColor}
                  />
                </PropertySection>
              )}
            </>
          )}

          {draft.activePanel === 'colors' && (
            <PropertySection title="Document Colors">
              <div className="cs-panel-content__pills">
                {art.documentColors.map((dc) => (
                  <button
                    key={dc.id}
                    type="button"
                    className="cs-panel-content__pill"
                    onClick={() => draft.setFillColor(dc.color)}
                  >
                    {dc.name} ({dc.color})
                  </button>
                ))}
              </div>
            </PropertySection>
          )}

          {draft.activePanel === 'artboard' && (
            <PropertySection title="Artboard & Registration">
              <input
                type="text"
                className="cs-panel-content__search-input"
                aria-label="Artwork name"
                value={art.name}
                onChange={(e) => draft.mutateArtwork((a) => ({ ...a, name: e.target.value }))}
              />
              <div className="cs-prop-row__grid-2">
                <NumericScrubInput
                  label="W"
                  value={art.artboard.width}
                  min={64}
                  onChange={(width) =>
                    draft.mutateArtwork((a) => ({ ...a, artboard: { ...a.artboard, width } }))
                  }
                />
                <NumericScrubInput
                  label="H"
                  value={art.artboard.height}
                  min={64}
                  onChange={(height) =>
                    draft.mutateArtwork((a) => ({ ...a, artboard: { ...a.artboard, height } }))
                  }
                />
              </div>
              {draft.entry.kind === 'new' && (
                <Toggle
                  label="Add to current scene on Apply"
                  checked={addToSceneOnApply}
                  onChange={setAddToSceneOnApply}
                />
              )}
            </PropertySection>
          )}
        </div>
      </aside>

      {/* Main Artboard + Pose Strip */}
      <div className="cs-design-main">
        <div className="cs-design-toolbar">
          <div className="cs-design-toolbar__left">
            <span className="cs-design-toolbar__name">{art.name}</span>
            {draft.entry.kind === 'existing' && draft.entry.isStudioAsset && (
              <span className="cs-design-toolbar__badge">Preset · saves as a copy</span>
            )}
            {draft.activeTool === 'pen' && <small className="cs-design-toolbar__hint">Click for corner · Drag for curve · Enter to finish</small>}
            {draft.activeTool === 'shape' && (
              <div className="cs-shape-tools" role="group" aria-label="Shape tools">
                {([{kind:'rectangle',label:'Rectangle',Icon:Square},{kind:'ellipse',label:'Ellipse',Icon:Circle},
                  {kind:'polygon',label:'Triangle',Icon:Triangle},{kind:'star',label:'Star',Icon:Star}] as const).map(({kind,label,Icon}) =>
                  <button type="button" key={kind} className="cs-tool-btn" aria-label={label} title={label}
                    aria-pressed={draft.activeShapeKind===kind} onClick={()=>draft.setActiveShapeKind(kind)}><Icon size={15}/></button>)}
              </div>
            )}
          </div>

          <div className="cs-design-toolbar__actions">
            <select className="cs-canvas-toolbar__select" aria-label="Artboard zoom relative to fit"
              value={draft.zoom} onChange={event => draft.setZoom(Number(event.target.value))}>
              {[0.5, 0.75, 1, 1.5, 2, 4].map(value => <option key={value} value={value}>
                {value === 1 ? 'Fit' : Math.round(value * 100) + '% of fit'}
              </option>)}
            </select>
            <button type="button" className="cs-btn cs-btn--sm" onClick={handleCancel}>
              <X size={14} />
              <span>Cancel</span>
            </button>
            {draft.entry.kind === 'existing' && !draft.entry.isStudioAsset ? (
              <>
                <button type="button" className="cs-btn cs-btn--sm" onClick={() => handleApply(false)}>
                  Save as New Copy
                </button>
                <button type="button" className="cs-btn cs-btn--sm cs-btn--primary" onClick={() => handleApply(true)}>
                  <Check size={14} />
                  <span>Apply &amp; Return</span>
                </button>
              </>
            ) : (
              <button type="button" className="cs-btn cs-btn--sm cs-btn--primary" onClick={() => handleApply(false)}>
                <Check size={14} />
                <span>Apply &amp; Return</span>
              </button>
            )}
          </div>
        </div>

        {applyError && <p role="alert">{applyError}</p>}
        <div className="cs-design-stage" ref={stageRef}>
          <div
            className="cs-design-artboard"
            style={{
              width: `${Math.round(art.artboard.width * fitScale * draft.zoom)}px`,
              height: `${Math.round(art.artboard.height * fitScale * draft.zoom)}px`,
            }}
          >
            <svg
              ref={svgRef}
              className="cs-canvas-svg"
              viewBox={`0 0 ${art.artboard.width} ${art.artboard.height}`}
              onPointerDown={handleArtboardPointerDown}
              onPointerMove={e => {
                if(shapeDrag) { setShapeDrag({...shapeDrag,end:drawEnd(e,shapeDrag.origin)}); return; }
                if (!pointsRef.current) return;
                pointsRef.current.push(clientToArtboard(e.clientX, e.clientY));
                setStroke([...pointsRef.current]);
              }}
              onPointerUp={e => { if(shapeDrag) finishShape(e); else finishStroke(); }}
              onPointerCancel={() => { setShapeDrag(null);pointsRef.current = null; setStroke([]); }}
            >
              <rect x={0} y={0} width={art.artboard.width} height={art.artboard.height} fill="#FFFFFF" fillOpacity={0.04} />
              {onionArtwork && <ArtworkSvgNodes artwork={onionArtwork} opacity={0.3} />}
              <ArtworkSvgNodes
                artwork={displayedArt}
                selectedNodeIds={draft.selectedNodeIds}
                editingNodeId={editingTextNodeId ?? undefined}
                onSelectNode={['select','node','eyedropper','eraser'].includes(draft.activeTool) ? handleNodeSelect : undefined}
                onDoubleClickNode={(nodeId, e) => {
                  const targetNode = displayedArt.nodes[nodeId];
                  if (targetNode?.kind === 'text' && !targetNode.locked) {
                    e.stopPropagation();
                    setEditingTextNodeId(nodeId);
                  }
                }}
                renderEditingTextNode={(node, bounds) => (
                  <InlineCanvasTextEditor
                    x={bounds.x}
                    y={bounds.y}
                    width={bounds.width}
                    height={bounds.height}
                    initialText={node.text}
                    color={bounds.color}
                    fontFamily={node.style.fontFamily}
                    fontSize={node.style.fontSize}
                    fontWeight={node.style.fontWeight}
                    italic={node.style.italic}
                    underline={node.style.underline}
                    lineHeight={node.style.lineHeight}
                    letterSpacing={node.style.letterSpacing}
                    align={node.style.align}
                    onDraftChange={(text) =>
                      useEditorStore.getState().setInlineTextDraft({ targetId: node.id, text })
                    }
                    onCommit={(nextText) => {
                      useEditorStore.getState().setInlineTextDraft(null);
                      if (nextText !== node.text) {
                        draft.mutateArtwork((a) => ({
                          ...a,
                          nodes: { ...a.nodes, [node.id]: { ...node, text: nextText } },
                        }));
                      }
                      setEditingTextNodeId(null);
                    }}
                    onCancel={() => {
                      useEditorStore.getState().setInlineTextDraft(null);
                      setEditingTextNodeId(null);
                    }}
                  />
                )}
              />
              {draft.activeTool === 'node' && selectedNode?.kind === 'shape' && !selectedNode.locked &&
                <PathHandles key={selectedNode.id} node={pathPreview??selectedNode} preview={setPathPreview}
                  commit={node=>draft.mutateArtwork(a=>({...a,nodes:{...a.nodes,[node.id]:node}}))}/>}
              {shapeDrag && <rect className="cs-design-artboard__draw-bounds" x={Math.min(shapeDrag.origin.x,shapeDrag.end.x)} y={Math.min(shapeDrag.origin.y,shapeDrag.end.y)}
                width={Math.abs(shapeDrag.end.x-shapeDrag.origin.x)} height={Math.abs(shapeDrag.end.y-shapeDrag.origin.y)}/>}
              {draft.activeTool === 'pen' && <PenSurface key={art.id}/>}
              {stroke.length > 0 && <polyline points={stroke.map(p => p.x + ',' + p.y).join(' ')} fill="none"
                stroke={draft.strokeColor} strokeWidth={draft.strokeWidth} strokeLinecap="round" strokeLinejoin="round" />}
            </svg>
          </div>
        </div>

        {isCharacter && draft.poses.length > 0 && (
          <div className="cs-pose-strip" role="region" aria-label="Character poses">
            {draft.poses.map((pose) => {
              const pArt = draft.poseArtworks[pose.id];
              const active = pose.id === draft.activePoseId;
              return (
                <button
                  key={pose.id}
                  type="button"
                  className={`cs-pose-thumb ${active ? 'cs-pose-thumb--active' : ''}`}
                  onClick={() => draft.switchPose(pose.id)}
                >
                  <ArtworkThumbnail artwork={pArt} className="cs-pose-thumb__svg" />
                  <span className="cs-pose-thumb__name">{pose.name}</span>
                </button>
              );
            })}
            <button
              type="button"
              className="cs-pose-thumb cs-pose-thumb--add"
              onClick={() => draft.addPose(`Pose ${draft.poses.length + 1}`, true)}
            >
              <Plus size={16} />
              <span className="cs-pose-thumb__name">+ Pose</span>
            </button>
            <div className="cs-pose-strip__onion">
              <Toggle
                label="Onion Skin"
                checked={draft.onionSkinEnabled}
                onChange={draft.toggleOnionSkin}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
