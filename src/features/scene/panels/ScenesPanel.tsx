import React from 'react';
import { ArrowDown, ArrowUp, Copy, Plus, Pencil, Trash2 } from 'lucide-react';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { getEffectiveSceneDuration } from '../../../engines/timeline';
import { SceneThumbnail } from '../../../components/render/SceneThumbnail';
import './Panels.scss';

export const ScenesPanel: React.FC = () => {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);
  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const setActiveScene = useEditorStore((s) => s.setActiveScene);

  const [renaming, setRenaming] = React.useState<string | null>(null);
  if (!doc) return null;

  const moveScene = (index: number, delta: number) => {
    const next = [...doc.sceneOrder];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    const [item] = next.splice(index, 1);
    if (item) next.splice(target, 0, item);
    dispatch({ type: 'reorderScenes', sceneOrder: next });
  };

  return (
    <div className="cs-panel-content">
      <div className="cs-panel-content__header">
        <h2 className="cs-panel-content__title">Scenes</h2>
        <button
          type="button"
          className="cs-btn cs-btn--sm cs-btn--primary"
          onClick={() => {
            const res = dispatch({ type: 'addScene', afterSceneId: activeSceneId ?? undefined });
            if (res.ok && res.changedEntityIds[0]) {
              setActiveScene(res.changedEntityIds[0] as never);
            }
          }}
        >
          <Plus size={14} />
          <span>Add</span>
        </button>
      </div>

      <div className="cs-panel-content__list">
        {doc.sceneOrder.map((sceneId, idx) => {
          const scene = doc.scenes[sceneId];
          if (!scene) return null;
          const active = sceneId === activeSceneId;
          const durSec = (getEffectiveSceneDuration(doc, sceneId) / 1000).toFixed(1);
          const hasInteractive = Object.values(doc.activities).some((a) => a?.sceneId === sceneId);

          return (
            <div
              key={sceneId}
              className={`cs-list-item cs-scene-row ${active ? 'cs-list-item--active' : ''}`}
            >
              <button className="cs-scene-row__select" type="button" aria-label={`Open ${scene.name}`} aria-pressed={active}
                onClick={() => setActiveScene(sceneId)}>
                <SceneThumbnail project={doc} scene={scene} />
                <span className="cs-scene-row__details">
                  <span className="cs-list-item__name">{scene.name}</span>
                  <span className="cs-list-item__meta">{String(idx + 1).padStart(2, '0')} · {durSec}s{hasInteractive && ' · Interactive'}</span>
                </span>
              </button>
              {renaming === sceneId && <form className="cs-scene-row__rename" onSubmit={e => {
                e.preventDefault();
                const name = new FormData(e.currentTarget).get('name');
                if (typeof name === 'string' && dispatch({ type: 'renameScene', sceneId, name }).ok) setRenaming(null);
              }}><input name="name" aria-label="Scene name" defaultValue={scene.name} autoFocus required maxLength={120}
                onKeyDown={e => { if (e.key === 'Escape') setRenaming(null); }}/><button className="cs-btn cs-btn--sm">Save</button></form>}
              <div className="cs-list-item__actions">
                <button type="button" className="cs-tool-btn" aria-label={`Rename ${scene.name}`} title="Rename scene" onClick={() => setRenaming(sceneId)}><Pencil size={13}/></button>
                <button
                  type="button"
                  className="cs-tool-btn"
                  title="Move up"
                  aria-label={`Move ${scene.name} up`}
                  disabled={idx === 0}
                  onClick={() => moveScene(idx, -1)}
                >
                  <ArrowUp size={13} />
                </button>
                <button
                  type="button"
                  className="cs-tool-btn"
                  title="Move down"
                  aria-label={`Move ${scene.name} down`}
                  disabled={idx === doc.sceneOrder.length - 1}
                  onClick={() => moveScene(idx, 1)}
                >
                  <ArrowDown size={13} />
                </button>
                <button
                  type="button"
                  className="cs-tool-btn"
                  title="Duplicate scene"
                  aria-label={`Duplicate ${scene.name}`}
                  onClick={() => dispatch({ type: 'duplicateScene', sceneId })}
                >
                  <Copy size={13} />
                </button>
                <button
                  type="button"
                  className="cs-tool-btn cs-tool-btn--danger"
                  title="Delete scene"
                  aria-label={`Delete ${scene.name}`}
                  onClick={() => {
                    const res = dispatch({ type: 'deleteScene', sceneId });
                    if (!res.ok) {
                      if (window.confirm(`${res.diagnostics[0]?.message ?? 'Scene referenced'}. Remove references and delete?`)) {
                        dispatch({ type: 'deleteScene', sceneId, strategy: 'removeExplicitDependencies' });
                      }
                    }
                  }}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
