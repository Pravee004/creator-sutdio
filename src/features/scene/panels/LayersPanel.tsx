import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Layers as LayersIcon,
  Lock,
  Shapes,
  Sparkles,
  Type,
  Unlock,
} from 'lucide-react';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { compileScene } from '../../../engines/timeline';
import { Tooltip } from '../../../components/ui/Tooltip';
import type { ObjectId, SceneObject } from '../../../domain/models';
import './Panels.scss';

export const LayersPanel: React.FC = () => {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);
  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const selectedObjectIds = useEditorStore((s) => s.selectedObjectIds);
  const selectObjects = useEditorStore((s) => s.selectObjects);
  const selectActivity = useEditorStore((s) => s.selectActivity);
  const canvasPickRequest = useEditorStore((s) => s.canvasPickRequest);
  const cancelCanvasPick = useEditorStore((s) => s.cancelCanvasPick);
  const [expandedGroupIds, setExpandedGroupIds] = useState<Set<ObjectId>>(() => new Set());

  if (!doc || !activeSceneId || !doc.scenes[activeSceneId]) return null;

  const scene = doc.scenes[activeSceneId]!;
  const compiled = compileScene(doc, activeSceneId);
  // Display top-to-bottom (highest stack first)
  const items = [...(compiled?.visualItems ?? [])].reverse();
  const activities = compiled?.interactiveItems ?? [];

  const toggleExpand = (groupId: ObjectId) => {
    setExpandedGroupIds((prev) => {
      const next = new Set(prev);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
  };

  const renderIcon = (obj: SceneObject) => {
    if (obj.kind === 'group') return <LayersIcon size={14} />;
    if (obj.kind === 'text' || obj.kind === 'dataDisplay') return <Type size={14} />;
    if (obj.kind === 'shape') return <Shapes size={14} />;
    return <ImageIcon size={14} />;
  };

  const renderObjectLayer = (
    objectId: ObjectId,
    depth: number,
    parentGroup?: Extract<SceneObject, { kind: 'group' }>,
  ): React.ReactNode => {
    const obj = doc.objects[objectId];
    if (!obj) return null;
    const active = selectedObjectIds.includes(obj.id);
    const isGroup = obj.kind === 'group';
    const isExpanded = isGroup && expandedGroupIds.has(obj.id);

    const parentChildIdx = parentGroup ? parentGroup.childIds.indexOf(obj.id) : -1;
    // Higher index in childIds = higher in stack (displayed higher in the Layers list)
    const canMoveUp = parentGroup != null && parentChildIdx >= 0 && parentChildIdx < parentGroup.childIds.length - 1;
    const canMoveDown = parentGroup != null && parentChildIdx > 0;

    const moveChild = (delta: 1 | -1) => {
      if (!parentGroup || parentChildIdx < 0) return;
      const targetIdx = parentChildIdx + delta;
      if (targetIdx < 0 || targetIdx >= parentGroup.childIds.length) return;
      const nextOrder = [...parentGroup.childIds];
      const [moved] = nextOrder.splice(parentChildIdx, 1);
      nextOrder.splice(targetIdx, 0, moved!);
      dispatch({ type: 'reorderGroupChildren', groupId: parentGroup.id, childIds: nextOrder });
    };

    return (
      <React.Fragment key={obj.id}>
        <div
          className={`cs-list-item ${active ? 'cs-list-item--active' : ''}`}
          style={depth > 0 ? { paddingInlineStart: `${8 + depth * 16}px` } : undefined}
          role="button"
          tabIndex={0}
          onClick={(e) => {
            if (canvasPickRequest?.onPickObject) {
              canvasPickRequest.onPickObject(obj.id);
              cancelCanvasPick();
              return;
            }
            selectObjects([obj.id], e.shiftKey);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              if (canvasPickRequest?.onPickObject) {
                canvasPickRequest.onPickObject(obj.id);
                cancelCanvasPick();
                return;
              }
              selectObjects([obj.id], e.shiftKey);
            }
          }}
        >
          <div className="cs-list-item__main">
            {isGroup && (
              <button
                type="button"
                className="cs-list-item__chevron"
                aria-label={`${isExpanded ? 'Collapse' : 'Expand'} group ${obj.name}`}
                aria-expanded={isExpanded}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpand(obj.id);
                }}
              >
                {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
              </button>
            )}
            {renderIcon(obj)}
            <span className="cs-list-item__name">{obj.name}</span>
            {isGroup && (
              <span className="cs-list-item__meta">{obj.childIds.length}</span>
            )}
          </div>
          <div className="cs-list-item__actions" onClick={(e) => e.stopPropagation()}>
            {parentGroup && (
              <>
                <Tooltip label="Move up inside group" disabled={!canMoveUp}>
                  <button
                    type="button"
                    className="cs-tool-btn"
                    aria-label={`Move ${obj.name} up`}
                    disabled={!canMoveUp}
                    onClick={() => moveChild(1)}
                  >
                    <ArrowUp size={12} />
                  </button>
                </Tooltip>
                <Tooltip label="Move down inside group" disabled={!canMoveDown}>
                  <button
                    type="button"
                    className="cs-tool-btn"
                    aria-label={`Move ${obj.name} down`}
                    disabled={!canMoveDown}
                    onClick={() => moveChild(-1)}
                  >
                    <ArrowDown size={12} />
                  </button>
                </Tooltip>
              </>
            )}
            <Tooltip label={obj.editorHidden ? 'Show in editor' : 'Hide in editor'}>
              <button
                type="button"
                className="cs-tool-btn"
                aria-label={`Toggle editor visibility for ${obj.name}`}
                onClick={() =>
                  dispatch({
                    type: 'updateSceneObject',
                    objectId: obj.id,
                    patch: { editorHidden: !obj.editorHidden },
                  })
                }
              >
                {obj.editorHidden ? <EyeOff size={13} /> : <Eye size={13} />}
              </button>
            </Tooltip>
            <Tooltip label={obj.editorLocked ? 'Unlock' : 'Lock'}>
              <button
                type="button"
                className="cs-tool-btn"
                aria-label={`Toggle lock for ${obj.name}`}
                onClick={() =>
                  dispatch({
                    type: 'updateSceneObject',
                    objectId: obj.id,
                    patch: { editorLocked: !obj.editorLocked },
                  })
                }
              >
                {obj.editorLocked ? <Lock size={13} /> : <Unlock size={13} />}
              </button>
            </Tooltip>
          </div>
        </div>
        {isGroup &&
          isExpanded &&
          [...obj.childIds].reverse().map((cid) => renderObjectLayer(cid, depth + 1, obj))}
      </React.Fragment>
    );
  };

  return (
    <div className="cs-panel-content">
      <div className="cs-panel-content__header">
        <h2 className="cs-panel-content__title">Layers</h2>
      </div>

      <div className="cs-panel-content__list">
        {activities.map((item) => (
          <div
            key={item.activityId}
            className="cs-list-item"
            role="button"
            tabIndex={0}
            onClick={() => selectActivity(item.activityId)}
          >
            <div className="cs-list-item__main">
              <Sparkles size={14} color="#E5B65D" />
              <span className="cs-list-item__name">{item.activity.name}</span>
              <span className="cs-list-item__meta">{item.activity.kind}</span>
            </div>
          </div>
        ))}

        {items.map((item) => renderObjectLayer(item.objectId, 0))}

        {/* Scene backdrop is always the bottom scene-level layer */}
        <div
          className="cs-list-item"
          role="button"
          tabIndex={0}
          onClick={() => selectObjects([])}
        >
          <div className="cs-list-item__main">
            <ImageIcon size={14} />
            <span className="cs-list-item__name">Scene Backdrop</span>
            <span className="cs-list-item__meta">
              {scene.background.kind === 'solid' ? scene.background.color : 'Artwork'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
