import React from 'react';
import { Minimize2, Zap } from 'lucide-react';
import type { EventRule } from '../../domain/models';
import { useProjectStore } from '../../application/projectStore';
import { useEditorStore } from '../../application/editorStore';
import './Mapping.scss';

export const MappingGraphView: React.FC = () => {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);
  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const setMappingExpanded = useEditorStore((s) => s.setMappingExpanded);
  const selectAction = useEditorStore((s) => s.selectAction);
  const setLeftPanel = useEditorStore((s) => s.setLeftPanel);

  if (!doc || !activeSceneId) return null;

  const sceneRules = Object.values(doc.rules).filter(
    (r): r is EventRule => Boolean(r && r.sceneId === activeSceneId)
  );

  return (
    <div className="cs-mapping-view">
      <div className="cs-mapping-view__bar">
        <div className="cs-mapping-view__title">
          <Zap size={16} color="var(--cs-accent)" />
          <span>Event Mapping Flow — {doc.scenes[activeSceneId]?.name}</span>
          <span className="cs-mapping-view__hint">(Canonical Rules Projection)</span>
        </div>
        <button
          type="button"
          className="cs-btn cs-btn--sm"
          onClick={() => setMappingExpanded(false)}
        >
          <Minimize2 size={14} />
          <span>Back to Canvas</span>
        </button>
      </div>

      <div className="cs-mapping-view__board">
        {sceneRules.length === 0 ? (
          <div className="cs-mapping-view__empty">
            No rules in this scene. Use the Mapping panel or Activity Properties to add rules.
          </div>
        ) : (
          sceneRules.map((rule) => (
            <div key={rule.id} className="cs-mapping-flow">
              <div className="cs-mapping-node cs-mapping-node--trigger">
                <div className="cs-mapping-node__kicker">WHEN</div>
                <div className="cs-mapping-node__label">{rule.trigger.kind}</div>
                <select
                  className="cs-canvas-toolbar__select"
                  aria-label={`Execution policy for ${rule.name}`}
                  value={rule.execution}
                  onChange={(e) =>
                    dispatch({
                      type: 'replaceRule',
                      ruleId: rule.id,
                      next: { ...rule, execution: e.target.value as EventRule['execution'] },
                    })
                  }
                >
                  <option value="everyEvent">Every Event</option>
                  <option value="oncePerAttempt">Once / Attempt</option>
                  <option value="oncePerActivation">Once / Activation</option>
                  <option value="oncePerSession">Once / Session</option>
                </select>
              </div>

              <div className="cs-mapping-wire" aria-hidden="true">→</div>

              <div className="cs-mapping-node cs-mapping-node--condition">
                <div className="cs-mapping-node__kicker">IF</div>
                <div className="cs-mapping-node__label">
                  {rule.condition ? rule.condition.kind : 'Always'}
                </div>
              </div>

              <div className="cs-mapping-wire" aria-hidden="true">→</div>

              <div className="cs-mapping-actions-col">
                {rule.then.flatMap((g) =>
                  g.actionIds.map((aid) => {
                    const actn = doc.actions[aid];
                    if (!actn) return null;
                    return (
                      <button
                        key={aid}
                        type="button"
                        className="cs-mapping-node cs-mapping-node--action"
                        onClick={() => {
                          selectAction(aid);
                          setLeftPanel('properties');
                        }}
                      >
                        <div className="cs-mapping-node__kicker">{actn.category.toUpperCase()}</div>
                        <div className="cs-mapping-node__label">{actn.name}</div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
