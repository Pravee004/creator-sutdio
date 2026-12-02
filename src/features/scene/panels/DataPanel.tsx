import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { createId } from '../../../domain/ids';
import type { SceneObject, VariableDefinition } from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { PropertySection } from '../../../components/ui/PropertySection';
import { DataLists } from './DataLists';
import { NumericScrubInput } from '../../../components/ui/NumericScrubInput';
import './Panels.scss';

export const DataPanel: React.FC = () => {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);
  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const selectObjects = useEditorStore((s) => s.selectObjects);

  const [newVarName, setNewVarName] = useState('');
  const [newVarType, setNewVarType] = useState<'number' | 'text' | 'boolean'>('number');

  if (!doc || !activeSceneId) return null;

  const variables = Object.values(doc.variables).filter((v): v is VariableDefinition => Boolean(v));
  const timers = Object.values(doc.timers).filter((t): t is NonNullable<typeof t> => Boolean(t));

  const handleAddVariable = (presetName?: string) => {
    const name = (presetName ?? newVarName).trim() || 'Score';
    const id = createId<'variable'>('var');
    const variable: VariableDefinition =
      newVarType === 'number' || presetName
        ? { id, name, scope: { kind: 'project' }, reset: 'session', valueType: 'number', initial: 0 }
        : newVarType === 'boolean'
        ? { id, name, scope: { kind: 'project' }, reset: 'session', valueType: 'boolean', initial: false }
        : { id, name, scope: { kind: 'project' }, reset: 'session', valueType: 'text', initial: '' };
    dispatch({ type: 'addVariable', variable });
    if (!presetName) setNewVarName('');
  };

  const handlePlaceDisplay = (variable: VariableDefinition) => {
    const objId = createId<'object'>('obj');
    const obj: SceneObject = {
      id: objId,
      sceneId: activeSceneId,
      name: `${variable.name} Display`,
      kind: 'dataDisplay',
      binding: { kind: 'variable', variableId: variable.id },
      format: { kind: variable.valueType === 'number' ? 'score' : 'text', prefix: `${variable.name}: ` },
      style: {
        fontFamily: 'Inter',
        fontSize: 36,
        fontWeight: 700,
        italic: false,
        underline: false,
        lineHeight: 1.2,
        letterSpacing: 0,
        align: 'left',
        direction: 'auto',
      },
      appearance: {
        fills: [{ id: 'f1', paint: { kind: 'solid', color: '#312E81', opacity: 1 }, enabled: true }],
        strokes: [],
        effects: [],
      },
      transform: {
        position: { x: 120, y: 60 },
        size: { width: 320, height: 64 },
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
    dispatch({ type: 'addSceneObject', sceneId: activeSceneId, object: obj });
    selectObjects([objId]);
  };

  return (
    <div className="cs-panel-content">
      <div className="cs-panel-content__header">
        <h2 className="cs-panel-content__title">Data</h2>
        <button
          type="button"
          className="cs-btn cs-btn--sm"
          onClick={() => handleAddVariable('Score')}
        >
          <Plus size={13} />
          <span>Score Preset</span>
        </button>
      </div>

      <PropertySection title="Variables" badge={variables.length}>
        <div className="cs-prop-row">
          <input
            type="text"
            className="cs-panel-content__search-input"
            placeholder="Variable name…"
            aria-label="New variable name"
            value={newVarName}
            onChange={(e) => setNewVarName(e.target.value)}
          />
          <select
            className="cs-canvas-toolbar__select"
            aria-label="Variable type"
            value={newVarType}
            onChange={(e) => setNewVarType(e.target.value as typeof newVarType)}
          >
            <option value="number">Number</option>
            <option value="text">Text</option>
            <option value="boolean">Boolean</option>
          </select>
          <button type="button" className="cs-btn cs-btn--sm cs-btn--primary" onClick={() => handleAddVariable()}>
            Add
          </button>
        </div>

        {variables.map((v) => (
          <div key={v.id} className="cs-list-item">
            <div className="cs-list-item__main">
              <div>
                <div className="cs-list-item__name">{v.name}</div>
                <div className="cs-list-item__meta tabular-nums">
                  {v.valueType}
                  {v.valueType === 'number' && <NumericScrubInput label="Initial" ariaLabel={'Initial ' + v.name}
                    value={v.initial} min={v.min} max={v.max} onChange={initial => dispatch({ type: 'replaceVariable', variableId: v.id, next: { ...v, initial } })}/>}
                  {v.valueType === 'boolean' && <label><input type="checkbox" aria-label={'Initial ' + v.name}
                    checked={v.initial} onChange={e => dispatch({ type: 'replaceVariable', variableId: v.id, next: { ...v, initial: e.target.checked } })}/> Initial</label>}
                  {v.valueType === 'text' && <input key={v.initial} className="cs-panel-content__search-input" aria-label={'Initial ' + v.name}
                    defaultValue={v.initial} placeholder="Initial text…" onBlur={e => { if (e.target.value !== v.initial) dispatch({ type: 'replaceVariable', variableId: v.id, next: { ...v, initial: e.target.value } }); }}
                    onKeyDown={e => { if(e.key === 'Enter') e.currentTarget.blur(); }}/>}
                </div>
              </div>
            </div>
            <div className="cs-list-item__actions">
              <button
                type="button"
                className="cs-btn cs-btn--sm"
                title="Add Dynamic Display to Canvas"
                onClick={() => handlePlaceDisplay(v)}
              >
                Display
              </button>
              <button
                type="button"
                className="cs-tool-btn cs-tool-btn--danger"
                aria-label={`Delete ${v.name}`}
                onClick={() => {
                  const res = dispatch({ type: 'deleteVariable', variableId: v.id });
                  if (!res.ok) window.alert(res.diagnostics[0]?.message);
                }}
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </PropertySection>

      <DataLists/>

      <PropertySection
        title="Timers"
        badge={timers.length}
        defaultOpen={false}
        onAdd={() =>
          dispatch({
            type: 'addTimer',
            timer: {
              id: createId<'timer'>('tmr'),
              name: `Timer ${timers.length + 1}`,
              scope: { kind: 'scene', sceneId: activeSceneId },
              reset: 'sceneEntry',
              direction: 'down',
              initialMs: 10000,
              clock: 'feedback',
              endMs: 0,
            },
          })
        }
      >
        {timers.length === 0 ? (
          <div className="cs-list-item__meta">No timers yet. Click + to add.</div>
        ) : (
          timers.map((t) => (
            <div key={t.id} className="cs-list-item">
              <div className="cs-list-item__name">{t.name}</div>
              <div className="cs-list-item__meta tabular-nums">{t.initialMs / 1000}s ({t.clock})</div>
            </div>
          ))
        )}
      </PropertySection>

      <PropertySection title="Built-in Read-Only Data" defaultOpen={false}>
        <div className="cs-list-item__meta">
          Available in Conditions: attempts, correctCount, incorrectCount, selectedCount, count, progress, accuracy, completed.
        </div>
      </PropertySection>
    </div>
  );
};
