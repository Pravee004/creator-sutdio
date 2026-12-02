import { useState } from 'react';
import { ChevronLeft, Plus, X } from 'lucide-react';
import { PropertySection } from '../../components/ui/PropertySection';
import { NumericScrubInput } from '../../components/ui/NumericScrubInput';
import { useProjectStore } from '../../application/projectStore';
import { createId } from '../../domain/ids';
import type {
  ActionGroup,
  Condition,
  EventRule,
  EventTrigger,
  ProjectDocument,
  Scalar,
} from '../../domain/models';

export function RuleEditor({
  rule,
  project,
  close,
}: {
  rule: EventRule;
  project: ProjectDocument;
  close: () => void;
}) {
  const dispatch = useProjectStore((s) => s.dispatch);
  const [branch, setBranch] = useState<'then' | 'otherwise'>('then');
  const save = (patch: Partial<EventRule>) =>
    dispatch({
      type: 'replaceRule',
      ruleId: rule.id,
      next: { ...rule, ...patch },
    });
  const triggers: { label: string; value: EventTrigger }[] = [
    { label: 'Scene starts', value: { kind: 'sceneStarted' } },
    { label: 'Scene ends', value: { kind: 'sceneEnded' } },
  ];
  for (const obj of Object.values(project.objects))
    if (obj?.sceneId === rule.sceneId)
      triggers.push({
        label: obj.name + ' · tapped',
        value: { kind: 'objectTapped', objectId: obj.id },
      });
  for (const a of Object.values(project.activities))
    if (a?.sceneId === rule.sceneId) {
      for (const kind of [
        'activityActivated',
        'answerSubmitted',
        'activityCompleted',
        'activityRetried',
        'hintRequested',
      ] as const)
        triggers.push({
          label: a.name + ' · ' + kind,
          value: { kind, activityId: a.id },
        });
      for (const result of [
        'correct',
        'incorrect',
        'partial',
        'ungraded',
      ] as const)
        triggers.push({
          label: a.name + ' · ' + result,
          value: { kind: 'validationResult', activityId: a.id, result },
        });
    }
  const variables = Object.values(project.variables).filter(
    (v) =>
      v &&
      (v.scope.kind === 'project' ||
        (v.scope.kind === 'scene' && v.scope.sceneId === rule.sceneId)),
  );
  for (const v of variables)
    if (v)
      triggers.push({
        label: v.name + ' · changed',
        value: { kind: 'variableChanged', variableId: v.id },
      });
  const match = (a: EventTrigger, b: EventTrigger) =>
    Object.entries(a).every(([k, v]) =>
      Object.entries(b).some(([key, value]) => key === k && value === v),
    );
  const active = triggers.findIndex((t) => match(t.value, rule.trigger));
  const groups = rule[branch];
  const updateGroup = (id: string, patch: Partial<ActionGroup>) =>
    save({
      [branch]: groups.map((g) => (g.id === id ? { ...g, ...patch } : g)),
    });
  const comparison =
    rule.condition?.kind === 'compare' ? rule.condition : undefined;
  const variable =
    comparison?.left.kind === 'variable'
      ? project.variables[comparison.left.variableId]
      : undefined;
  const literal =
    comparison?.right.kind === 'literal' ? comparison.right.value : undefined;
  const guard = (value: Scalar) =>
    comparison &&
    save({ condition: { ...comparison, right: { kind: 'literal', value } } });
  return (
    <div className="cs-panel-content">
      <div className="cs-panel-content__header">
        <button
          className="cs-tool-btn"
          aria-label="Back to rules"
          onClick={close}
        >
          <ChevronLeft size={16} />
        </button>
        <input
          className="cs-inspector-title"
          defaultValue={rule.name}
          aria-label="Rule name"
          onBlur={(e) => {
            if (e.target.value.trim()) save({ name: e.target.value.trim() });
          }}
        />
      </div>
      <PropertySection title="Trigger">
        <label className="cs-role-field">
          When
          <select
            value={active}
            onChange={(e) => {
              const t = triggers[Number(e.target.value)];
              if (t) save({ trigger: t.value });
            }}
          >
            {active < 0 && <option value={-1}>{rule.trigger.kind}</option>}
            {triggers.map((t, i) => (
              <option key={i} value={i}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
        <NumericScrubInput
          label="Priority"
          value={rule.priority}
          step={1}
          onChange={(priority) => save({ priority: Math.round(priority) })}
        />
        <label className="cs-role-field">
          Run
          <select
            value={rule.execution}
            onChange={(e) =>
              save({ execution: e.target.value as EventRule['execution'] })
            }
          >
            {[
              'everyEvent',
              'oncePerAttempt',
              'oncePerActivation',
              'oncePerSession',
            ].map((mode) => (
              <option key={mode}>{mode}</option>
            ))}
          </select>
        </label>
      </PropertySection>
      <PropertySection title="Condition">
        <label className="cs-role-field">
          Compare
          <select
            value={variable?.id ?? (rule.condition ? 'custom' : '')}
            onChange={(e) => {
              const v = variables.find((v) => v?.id === e.target.value);
              save({
                condition: v
                  ? {
                      kind: 'compare',
                      left: { kind: 'variable', variableId: v.id },
                      op: 'eq',
                      right: { kind: 'literal', value: v.initial },
                    }
                  : undefined,
              });
            }}
          >
            <option value="">Always</option>
            {rule.condition && !variable && (
              <option value="custom">Existing expression</option>
            )}
            {variables.map(
              (v) =>
                v && (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ),
            )}
          </select>
        </label>
        {comparison && variable && (
          <div className="cs-role-picker">
            <select
              aria-label="Comparison operator"
              value={comparison.op}
              className="cs-canvas-toolbar__select"
              onChange={(e) =>
                save({
                  condition: {
                    ...comparison,
                    op: e.target.value as Extract<
                      Condition,
                      { kind: 'compare' }
                    >['op'],
                  },
                })
              }
            >
              {(variable.valueType === 'number'
                ? ['eq', 'neq', 'gt', 'gte', 'lt', 'lte']
                : variable.valueType === 'text'
                  ? ['eq', 'neq', 'contains']
                  : ['eq', 'neq']
              ).map((op) => (
                <option key={op}>{op}</option>
              ))}
            </select>
            {variable.valueType === 'number' ? (
              <NumericScrubInput
                label="Value"
                value={Number(literal ?? 0)}
                onChange={guard}
              />
            ) : variable.valueType === 'boolean' ? (
              <select
                aria-label="Comparison value"
                value={String(literal)}
                onChange={(e) => guard(e.target.value === 'true')}
              >
                <option>true</option>
                <option>false</option>
              </select>
            ) : (
              <input
                key={variable.id}
                aria-label="Comparison value"
                defaultValue={String(literal ?? '')}
                onBlur={(e) => guard(e.target.value)}
              />
            )}
          </div>
        )}
      </PropertySection>
      <PropertySection
        title="Action groups"
        onAdd={() =>
          save({
            [branch]: [
              ...groups,
              {
                id: createId('group'),
                mode: 'sequence',
                wait: 'all',
                actionIds: [],
              },
            ],
          })
        }
        addLabel="Add action group"
      >
        <div className="cs-panel-content__pills">
          {(['then', 'otherwise'] as const).map((b) => (
            <button
              key={b}
              aria-pressed={branch === b}
              className={`cs-panel-content__pill ${branch === b ? 'cs-panel-content__pill--active' : ''}`}
              onClick={() => setBranch(b)}
            >
              {b === 'then' ? 'Then' : 'Otherwise'}
            </button>
          ))}
        </div>
        {groups.map((g, i) => (
          <div className="cs-rule-group" key={g.id}>
            <div className="cs-role-picker">
              <select
                aria-label={'Execution for group ' + (i + 1)}
                value={g.mode}
                onChange={(e) =>
                  updateGroup(g.id, {
                    mode:
                      e.target.value === 'sequence' ? 'sequence' : 'parallel',
                  })
                }
              >
                <option value="sequence">In sequence</option>
                <option value="parallel">In parallel</option>
              </select>
              <label>
                <input
                  type="checkbox"
                  checked={g.wait === 'all'}
                  onChange={(e) =>
                    updateGroup(g.id, {
                      wait: e.target.checked ? 'all' : 'none',
                    })
                  }
                />
                Wait
              </label>
              <button
                className="cs-tool-btn"
                aria-label={'Remove group ' + (i + 1)}
                onClick={() =>
                  save({ [branch]: groups.filter((v) => v !== g) })
                }
              >
                <X size={12} />
              </button>
            </div>
            {g.actionIds.map((id, index) => (
              <div className="cs-role-row" key={id + index}>
                {project.actions[id]?.name}
                <button
                  className="cs-tool-btn"
                  aria-label="Remove from group"
                  onClick={() =>
                    updateGroup(g.id, {
                      actionIds: g.actionIds.filter((_, j) => index !== j),
                    })
                  }
                >
                  <X size={12} />
                </button>
              </div>
            ))}
            <label className="cs-role-picker">
              <Plus size={12} />
              <select
                className="cs-canvas-toolbar__select"
                aria-label="Add event action"
                value=""
                onChange={(e) => {
                  const a = Object.values(project.actions).find(
                    (a) => a?.id === e.target.value,
                  );
                  if (a)
                    updateGroup(g.id, { actionIds: [...g.actionIds, a.id] });
                }}
              >
                <option value="">Add existing event action…</option>
                {Object.values(project.actions).map(
                  (a) =>
                    a?.sceneId === rule.sceneId &&
                    a.schedule.kind === 'event' && (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ),
                )}
              </select>
            </label>
          </div>
        ))}
      </PropertySection>
    </div>
  );
}
