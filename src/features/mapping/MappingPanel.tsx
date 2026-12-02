import { RuleEditor } from './RuleEditor';
import React, { useState } from 'react';
import { Maximize2, Minimize2, Plus, Trash2 } from 'lucide-react';
import { createId } from '../../domain/ids';
import type { EventRule } from '../../domain/models';
import { useProjectStore } from '../../application/projectStore';
import { useEditorStore } from '../../application/editorStore';
import { Toggle } from '../../components/ui/Toggle';
import '../scene/panels/Panels.scss';

export const MappingPanel: React.FC = () => {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);
  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const mappingExpanded = useEditorStore((s) => s.mappingExpanded);
  const setMappingExpanded = useEditorStore((s) => s.setMappingExpanded);
  const selectAction = useEditorStore((s) => s.selectAction);
  const setLeftPanel = useEditorStore((s) => s.setLeftPanel);

  const [editing,setEditing] = useState<EventRule['id'] | null>(null);

  if (!doc || !activeSceneId) return null;

  const focused = editing && doc.rules[editing];
  if (focused && focused.sceneId === activeSceneId) return <RuleEditor key={focused.id} rule={focused} project={doc} close={()=>setEditing(null)}/>;
  const sceneRules = Object.values(doc.rules).filter(
    (r): r is EventRule => Boolean(r && r.sceneId === activeSceneId)
  );

  const handleAddRule = () => {
    const id = createId<'rule'>('rule');
    const rule: EventRule = {
      id,
      sceneId: activeSceneId,
      name: `Rule ${sceneRules.length + 1}`,
      enabled: true,
      trigger: { kind: 'sceneStarted' },
      then: [{ id: `grp_${id}`, mode: 'parallel', actionIds: [], wait: 'none' }],
      otherwise: [],
      priority: 10,
      execution: 'everyEvent',
    };
    if (dispatch({ type: 'addRule', rule }).ok) setEditing(id);
  };

  return (
    <div className="cs-panel-content">
      <div className="cs-panel-content__header">
        <h2 className="cs-panel-content__title">Mapping</h2>
        <div className="cs-list-item__actions">
          <button type="button" className="cs-btn cs-btn--sm" onClick={handleAddRule}>
            <Plus size={13} />
            <span>Rule</span>
          </button>
          <button
            type="button"
            className={`cs-btn cs-btn--sm ${mappingExpanded ? 'cs-btn--primary' : ''}`}
            onClick={() => setMappingExpanded(!mappingExpanded)}
          >
            {mappingExpanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            <span>{mappingExpanded ? 'Canvas' : 'Open Graph'}</span>
          </button>
        </div>
      </div>

      <div className="cs-panel-content__list">
        {sceneRules.length === 0 ? (
          <div className="cs-list-item__meta">
            No event rules in this scene yet. Add an activity or click + Rule.
          </div>
        ) : (
          sceneRules.map((rule) => (
            <div key={rule.id} className="cs-list-item">
              <div className="cs-list-item__main">
                <div>
                  <button className="cs-rule-name" onClick={()=>setEditing(rule.id)}>{rule.name}</button>
                  <div className="cs-list-item__meta">
                    {rule.trigger.kind} · {rule.execution}
                  </div>
                </div>
              </div>
              <div className="cs-list-item__actions">
                <Toggle
                  label={`Enable ${rule.name}`}
                  checked={rule.enabled}
                  onChange={(enabled) =>
                    dispatch({ type: 'replaceRule', ruleId: rule.id, next: { ...rule, enabled } })
                  }
                />
                <button
                  type="button"
                  className="cs-tool-btn cs-tool-btn--danger"
                  aria-label={`Delete ${rule.name}`}
                  onClick={() => dispatch({ type: 'deleteRule', ruleId: rule.id })}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))
        )}

        {sceneRules.map((rule) =>
          rule.then.flatMap((g) =>
            g.actionIds.map((aid) => {
              const actn = doc.actions[aid];
              if (!actn) return null;
              return (
                <button
                  key={`${rule.id}_${aid}`}
                  type="button"
                  className="cs-list-item"
                  onClick={() => {
                    selectAction(aid);
                    setLeftPanel('properties');
                  }}
                >
                  <span className="cs-list-item__meta">{rule.name} →</span>
                  <span className="cs-list-item__name">{actn.name}</span>
                </button>
              );
            })
          )
        )}
      </div>
    </div>
  );
};
