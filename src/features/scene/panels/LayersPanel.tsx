import React from 'react';
import { Eye, EyeOff, Image as ImageIcon, Lock, Shapes, Sparkles, Type, Unlock } from 'lucide-react';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { compileScene } from '../../../engines/timeline';
import './Panels.scss';

export const LayersPanel: React.FC = () => {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);
  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const selectedObjectIds = useEditorStore((s) => s.selectedObjectIds);
  const selectObjects = useEditorStore((s) => s.selectObjects);
  const selectActivity = useEditorStore((s) => s.selectActivity);

  if (!doc || !activeSceneId || !doc.scenes[activeSceneId]) return null;

  const scene = doc.scenes[activeSceneId]!;
  const compiled = compileScene(doc, activeSceneId);
  // Display top-to-bottom (highest stack first)
  const items = [...(compiled?.visualItems ?? [])].reverse();
  const activities = compiled?.interactiveItems ?? [];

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

        {items.map((item) => {
          const obj = doc.objects[item.objectId];
          if (!obj) return null;
          const active = selectedObjectIds.includes(obj.id);
          return (
            <div
              key={obj.id}
              className={`cs-list-item ${active ? 'cs-list-item--active' : ''}`}
              role="button"
              tabIndex={0}
              onClick={(e) => selectObjects([obj.id], e.shiftKey)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') selectObjects([obj.id], e.shiftKey);
              }}
            >
              <div className="cs-list-item__main">
                {obj.kind === 'text' || obj.kind === 'dataDisplay' ? (
                  <Type size={14} />
                ) : obj.kind === 'shape' ? (
                  <Shapes size={14} />
                ) : (
                  <ImageIcon size={14} />
                )}
                <span className="cs-list-item__name">{obj.name}</span>
              </div>
              <div className="cs-list-item__actions" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className="cs-tool-btn"
                  title={obj.editorHidden ? 'Show in editor' : 'Hide in editor'}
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
                <button
                  type="button"
                  className="cs-tool-btn"
                  title={obj.editorLocked ? 'Unlock' : 'Lock'}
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
              </div>
            </div>
          );
        })}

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
