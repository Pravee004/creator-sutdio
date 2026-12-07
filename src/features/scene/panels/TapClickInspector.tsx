import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Crosshair,
  Play,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { createId } from '../../../domain/ids';
import type {
  Action,
  ActionId,
  Activity,
  AudioAsset,
  Clip,
  InteractionStateKey,
  ObjectId,
  ProjectDocument,
  SceneObject,
  TapMode,
} from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { createRuleForActivityState, getRulesForActivity } from '../../../engines/events';
import {
  TAP_MODE_LABELS,
  STATE_LABELS,
  applyTapModeSwitch,
  getStatesForTapMode,
  getTapMode,
  isGradedTapMode,
  supportsSubmitButton,
  validateTapClickActivity,
} from '../../../engines/tapClick';
import { PropertySection } from '../../../components/ui/PropertySection';
import { SegmentedControl } from '../../../components/ui/SegmentedControl';
import { Toggle } from '../../../components/ui/Toggle';
import { NumericScrubInput } from '../../../components/ui/NumericScrubInput';
import { Tooltip } from '../../../components/ui/Tooltip';

export interface TapClickInspectorProps {
  doc: ProjectDocument;
  activity: Extract<Activity, { kind: 'tapClick' }>;
  activityClip?: Extract<Clip, { kind: 'interactive' }>;
  onOpenPreview?: (mode: 'project' | 'scene' | 'test', activityId?: Activity['id']) => void;
}

export const TapClickInspector: React.FC<TapClickInspectorProps> = ({
  doc,
  activity,
  activityClip,
  onOpenPreview,
}) => {
  const dispatch = useProjectStore((s) => s.dispatch);
  const selectedInteractionState = useEditorStore((s) => s.selectedInteractionState);
  const setInteractionState = useEditorStore((s) => s.setInteractionState);
  const startCanvasPick = useEditorStore((s) => s.startCanvasPick);
  const selectAction = useEditorStore((s) => s.selectAction);

  const [addMenuOpen, setAddMenuOpen] = useState(false);
  const [targetActionPickId, setTargetActionPickId] = useState<ObjectId | null>(null);
  const [testError, setTestError] = useState<string | null>(null);

  const mode = getTapMode(activity.config);
  const allowedStates = getStatesForTapMode(mode);
  const activeState: InteractionStateKey = allowedStates.includes(selectedInteractionState)
    ? selectedInteractionState
    : 'before';

  useEffect(() => {
    if (!allowedStates.includes(selectedInteractionState)) {
      setInteractionState('before');
    }
  }, [allowedStates, selectedInteractionState, setInteractionState]);

  const stateBuckets = getRulesForActivity(doc, activity.id);
  const activeStateRules = stateBuckets[activeState] ?? [];
  const diagnostics = validateTapClickActivity(doc, activity);
  const errors = diagnostics.filter((d) => d.severity === 'error');

  const saveActivity = (next: Extract<Activity, { kind: 'tapClick' }>) => {
    dispatch({ type: 'replaceActivity', activityId: activity.id, next });
  };

  const handleModeChange = (nextMode: TapMode) => {
    if (nextMode === mode) return;
    const hasCustomData =
      activity.config.objectIds.length > 0 &&
      ((mode === 'selectOne' || mode === 'selectMultiple') && !isGradedTapMode(nextMode));
    if (
      hasCustomData &&
      !window.confirm(
        `Switch activity type from ${TAP_MODE_LABELS[mode]} to ${TAP_MODE_LABELS[nextMode]}? Compatible participants will be preserved.`
      )
    ) {
      return;
    }
    const nextAct = applyTapModeSwitch(activity, nextMode);
    saveActivity(nextAct);
    const nextStates = getStatesForTapMode(nextMode);
    if (!nextStates.includes(selectedInteractionState)) {
      setInteractionState('before');
    }
  };

  const removeParticipant = (oid: ObjectId) => {
    const next = structuredClone(activity);
    next.config.objectIds = next.config.objectIds.filter((id) => id !== oid);
    if (next.config.requiredObjectIds) {
      next.config.requiredObjectIds = next.config.requiredObjectIds.filter((id) => id !== oid);
    }
    if (next.config.validation.kind === 'correctObjects') {
      next.config.validation.correctObjectIds = next.config.validation.correctObjectIds.filter(
        (id) => id !== oid
      );
    }
    if (next.config.validation.kind === 'sequence') {
      next.config.validation.objectIds = next.config.validation.objectIds.filter((id) => id !== oid);
    }
    if (next.config.targetActions) delete next.config.targetActions[oid];
    if (next.config.revealTargets) delete next.config.revealTargets[oid];
    saveActivity(next);
  };

  const replaceParticipant = (oldId: ObjectId, newId: ObjectId) => {
    if (oldId === newId || activity.config.objectIds.includes(newId)) return;
    const next = structuredClone(activity);
    next.config.objectIds = next.config.objectIds.map((id) => (id === oldId ? newId : id));
    if (next.config.requiredObjectIds) {
      next.config.requiredObjectIds = next.config.requiredObjectIds.map((id) =>
        id === oldId ? newId : id
      );
    }
    if (next.config.validation.kind === 'correctObjects') {
      next.config.validation.correctObjectIds = next.config.validation.correctObjectIds.map((id) =>
        id === oldId ? newId : id
      );
    }
    if (next.config.validation.kind === 'sequence') {
      next.config.validation.objectIds = next.config.validation.objectIds.map((id) =>
        id === oldId ? newId : id
      );
    }
    saveActivity(next);
  };

  const moveOrderStep = (idx: number, delta: -1 | 1) => {
    const next = structuredClone(activity);
    const seq =
      next.config.validation.kind === 'sequence'
        ? [...next.config.validation.objectIds]
        : [...next.config.objectIds];
    const target = idx + delta;
    if (target < 0 || target >= seq.length) return;
    const [moved] = seq.splice(idx, 1);
    seq.splice(target, 0, moved!);
    next.config.validation = { kind: 'sequence', objectIds: seq };
    saveActivity(next);
  };

  const createPresetAction = (
    kind:
      | 'audio'
      | 'score10'
      | 'goToScene'
      | 'highlight'
      | 'shake'
      | 'show'
      | 'hide'
      | 'complete'
      | 'hint',
    targetObjId?: ObjectId
  ): Action | null => {
    const actionId = createId<'action'>('actn');
    const sceneId = activity.sceneId;
    const firstObj =
      (targetObjId ? doc.objects[targetObjId] : undefined) ??
      Object.values(doc.objects).find((o): o is SceneObject => Boolean(o && o.sceneId === sceneId));
    const audioAssets = Object.values(doc.assets).filter(
      (a): a is AudioAsset => Boolean(a && a.kind === 'audio')
    );
    const scoreVar = Object.values(doc.variables).find((v) => v?.valueType === 'number');
    const otherSceneId = doc.sceneOrder.find((sid) => sid !== sceneId) ?? sceneId;

    switch (kind) {
      case 'audio': {
        const asset = audioAssets[0];
        if (!asset) return null;
        return {
          id: actionId,
          sceneId,
          name: `Play ${asset.name}`,
          enabled: true,
          target: { kind: 'none' },
          schedule: { kind: 'event', delayMs: 0, timing: { kind: 'instant', atMs: 0 } },
          channelTracks: [],
          endBehavior: 'hold',
          category: 'audio',
          spec: {
            type: 'playSound',
            assetId: asset.id,
            gain: 1,
            channel: `event-audio:${asset.id}`,
            loop: false,
          },
        };
      }
      case 'score10': {
        if (!scoreVar) return null;
        return {
          id: actionId,
          sceneId,
          name: `${scoreVar.name} + 10`,
          enabled: true,
          target: { kind: 'none' },
          schedule: { kind: 'event', delayMs: 0, timing: { kind: 'instant', atMs: 0 } },
          channelTracks: [],
          endBehavior: 'hold',
          category: 'data',
          spec: {
            type: 'modifyVariable',
            variableId: scoreVar.id,
            op: 'increase',
            value: { kind: 'literal', value: 10 },
          },
        };
      }
      case 'goToScene':
        return {
          id: actionId,
          sceneId,
          name: `Go to ${doc.scenes[otherSceneId]?.name ?? 'Scene'}`,
          enabled: true,
          target: { kind: 'none' },
          schedule: { kind: 'event', delayMs: 0, timing: { kind: 'instant', atMs: 0 } },
          channelTracks: [],
          endBehavior: 'hold',
          category: 'navigation',
          spec: { type: 'goToScene', sceneId: otherSceneId },
        };
      case 'shake':
        return {
          id: actionId,
          sceneId,
          name: 'Shake Target',
          enabled: true,
          target: targetObjId ? { kind: 'object', objectId: targetObjId } : { kind: 'eventObject' },
          schedule: {
            kind: 'event',
            delayMs: 0,
            timing: { kind: 'range', range: { startMs: 0, endMs: 500 }, easing: 'linear' },
          },
          channelTracks: [],
          endBehavior: 'restore',
          category: 'motion',
          spec: { type: 'shake', axis: 'horizontal', distance: 16, speed: 'fast' },
        };
      case 'show':
      case 'hide':
        return {
          id: actionId,
          sceneId,
          name: kind === 'show' ? 'Show Object' : 'Hide Object',
          enabled: true,
          target: firstObj ? { kind: 'object', objectId: firstObj.id } : { kind: 'eventObject' },
          schedule: { kind: 'event', delayMs: 0, timing: { kind: 'instant', atMs: 0 } },
          channelTracks: [],
          endBehavior: 'hold',
          category: 'appearance',
          spec: { type: kind, transition: { kind: 'instant' } },
        };
      case 'complete':
        return {
          id: actionId,
          sceneId,
          name: 'Complete Activity',
          enabled: true,
          target: { kind: 'none' },
          schedule: { kind: 'event', delayMs: 0, timing: { kind: 'instant', atMs: 0 } },
          channelTracks: [],
          endBehavior: 'hold',
          category: 'activity',
          spec: { type: 'completeActivity' },
        };
      case 'hint':
        return {
          id: actionId,
          sceneId,
          name: 'Show Hint',
          enabled: true,
          target: { kind: 'none' },
          schedule: { kind: 'event', delayMs: 0, timing: { kind: 'instant', atMs: 0 } },
          channelTracks: [],
          endBehavior: 'hold',
          category: 'activity',
          spec: { type: 'showHint' },
        };
      case 'highlight':
      default:
        return {
          id: actionId,
          sceneId,
          name: 'Highlight Target',
          enabled: true,
          target: firstObj ? { kind: 'object', objectId: firstObj.id } : { kind: 'eventObject' },
          schedule: {
            kind: 'event',
            delayMs: 0,
            timing: { kind: 'range', range: { startMs: 0, endMs: 900 }, easing: 'easeOut' },
          },
          channelTracks: [],
          endBehavior: 'restore',
          category: 'appearance',
          spec: { type: 'highlight', style: 'glow', color: '#56B89D', intensity: 0.85, width: 6 },
        };
    }
  };

  const addStateAction = (
    kind:
      | 'audio'
      | 'score10'
      | 'goToScene'
      | 'highlight'
      | 'shake'
      | 'show'
      | 'hide'
      | 'complete'
      | 'hint'
  ) => {
    const action = createPresetAction(kind);
    if (!action) return;
    let rule = activeStateRules[0];
    if (!rule) {
      const ruleId = createId<'rule'>('rule');
      rule = createRuleForActivityState(activity.sceneId, activity.id, activeState, ruleId);
      dispatch({ type: 'addRule', rule });
    }
    dispatch({ type: 'addAction', action });
    const nextRule = structuredClone(rule);
    if (!nextRule.then[0]) {
      nextRule.then.push({
        id: `grp_${rule.id}`,
        mode: 'parallel',
        actionIds: [action.id],
        wait: 'all',
      });
    } else {
      nextRule.then[0].actionIds.push(action.id);
    }
    dispatch({ type: 'replaceRule', ruleId: rule.id, next: nextRule });
    setAddMenuOpen(false);
  };

  const addPerTargetAction = (
    targetId: ObjectId,
    kind: 'audio' | 'highlight' | 'show' | 'shake'
  ) => {
    const action = createPresetAction(kind, targetId);
    if (!action) return;
    dispatch({ type: 'addAction', action });
    const next = structuredClone(activity);
    const list = next.config.targetActions?.[targetId] ?? [];
    next.config.targetActions = {
      ...next.config.targetActions,
      [targetId]: [...list, action.id],
    };
    saveActivity(next);
    setTargetActionPickId(null);
  };

  const removeStateAction = (ruleId: string, actionId: ActionId) => {
    const rule = activeStateRules.find((r) => r.id === ruleId);
    if (!rule) return;
    const nextRule = structuredClone(rule);
    for (const grp of nextRule.then) {
      grp.actionIds = grp.actionIds.filter((id) => id !== actionId);
    }
    dispatch({ type: 'replaceRule', ruleId: rule.id, next: nextRule });
  };

  const orderedIds =
    mode === 'tapInOrder' && activity.config.validation.kind === 'sequence'
      ? activity.config.validation.objectIds
      : activity.config.objectIds;

  const hasAudioAssets = Object.values(doc.assets).some((a) => a?.kind === 'audio');
  const hasNumberVar = Object.values(doc.variables).some((v) => v?.valueType === 'number');

  return (
    <div className="cs-panel-content">
      <div className="cs-panel-content__header">
        <div style={{ flex: 1, minInlineSize: 0 }}>
          <input
            type="text"
            className="cs-panel-content__search-input"
            aria-label="Activity name"
            value={activity.name}
            onChange={(e) =>
              saveActivity({ ...activity, name: e.target.value || 'Tap / Click' })
            }
          />
          <div className="cs-list-item__meta">Tap / Click · {TAP_MODE_LABELS[mode]}</div>
        </div>
        {onOpenPreview && (
          <Tooltip label="Test activity from activation time">
            <button
              type="button"
              className="cs-btn cs-btn--sm cs-btn--primary"
              onClick={() => {
                if (errors.length > 0) {
                  setTestError(errors[0]!.message);
                  return;
                }
                setTestError(null);
                onOpenPreview('test', activity.id);
              }}
            >
              <Play size={13} />
              <span>Test</span>
            </button>
          </Tooltip>
        )}
      </div>

      {(testError || diagnostics.length > 0) && (
        <div
          className="cs-audio-panel__status cs-audio-panel__status--error"
          role="status"
          style={{ marginBottom: 8 }}
        >
          <span>{testError ?? diagnostics[0]?.message}</span>
        </div>
      )}

      <PropertySection title="Activity Type">
        <select
          className="cs-canvas-toolbar__select"
          aria-label="Activity type"
          style={{ width: '100%' }}
          value={mode}
          onChange={(e) => handleModeChange(e.target.value as TapMode)}
        >
          {(Object.keys(TAP_MODE_LABELS) as TapMode[]).map((m) => (
            <option key={m} value={m}>
              {TAP_MODE_LABELS[m]}
            </option>
          ))}
        </select>
      </PropertySection>

      <PropertySection title="Participants & Roles">
        <div className="cs-prop-row">
          <span className="cs-prop-row__label">Interactive objects</span>
          <Tooltip label="Pick object on canvas">
            <button
              type="button"
              className="cs-btn cs-btn--sm"
              onClick={() =>
                startCanvasPick({
                  label: 'Click an object or group on canvas to add',
                  onPickObject: (oid) => {
                    if (activity.config.objectIds.includes(oid)) return;
                    const next = structuredClone(activity);
                    next.config.objectIds.push(oid);
                    if (mode === 'explore' || mode === 'reveal') {
                      next.config.requiredObjectIds = [
                        ...(next.config.requiredObjectIds ?? []),
                        oid,
                      ];
                    } else if (mode === 'tapInOrder' && next.config.validation.kind === 'sequence') {
                      next.config.validation.objectIds.push(oid);
                    }
                    saveActivity(next);
                  },
                })
              }
            >
              <Crosshair size={13} />
              <span>Pick Object</span>
            </button>
          </Tooltip>
        </div>

        {orderedIds.length === 0 ? (
          <div className="cs-list-item__meta">No participants yet. Click Pick Object.</div>
        ) : (
          orderedIds.map((oid, idx) => {
            const obj = doc.objects[oid];
            const isCorrect =
              activity.config.validation.kind === 'correctObjects' &&
              activity.config.validation.correctObjectIds.includes(oid);
            const isRequired = activity.config.requiredObjectIds?.includes(oid) ?? true;
            const targetActIds = activity.config.targetActions?.[oid] ?? [];
            const revealIds = activity.config.revealTargets?.[oid] ?? [];

            return (
              <div key={oid} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div className="cs-list-item">
                  <div className="cs-list-item__main">
                    {mode === 'tapInOrder' && (
                      <span className="cs-list-item__meta tabular-nums">#{idx + 1}</span>
                    )}
                    <span className="cs-list-item__name">
                      {obj ? obj.name : 'Missing object'}
                    </span>
                  </div>
                  <div className="cs-list-item__actions" onClick={(e) => e.stopPropagation()}>
                    {obj && !obj.initiallyVisible && (
                      <Tooltip label="Target is hidden at scene start — click to show in Preview">
                        <button
                          type="button"
                          className="cs-btn cs-btn--sm"
                          onClick={() =>
                            dispatch({
                              type: 'updateSceneObject',
                              objectId: oid,
                              patch: { initiallyVisible: true },
                            })
                          }
                        >
                          Hidden · Show
                        </button>
                      </Tooltip>
                    )}
                    {!obj && (
                      <button
                        type="button"
                        className="cs-btn cs-btn--sm"
                        onClick={() =>
                          startCanvasPick({
                            label: 'Pick replacement object',
                            onPickObject: (newId) => replaceParticipant(oid, newId),
                          })
                        }
                      >
                        Replace
                      </button>
                    )}

                    {(mode === 'selectOne' || mode === 'selectMultiple') && (
                      <button
                        type="button"
                        className={`cs-btn cs-btn--sm ${isCorrect ? 'cs-btn--primary' : ''}`}
                        onClick={() => {
                          const next = structuredClone(activity);
                          if (next.config.validation.kind !== 'correctObjects') return;
                          if (mode === 'selectOne') {
                            next.config.validation.correctObjectIds = [oid];
                          } else {
                            const list = next.config.validation.correctObjectIds;
                            const pos = list.indexOf(oid);
                            if (pos >= 0) list.splice(pos, 1);
                            else list.push(oid);
                            next.config.selection.requiredCount = list.length;
                            next.config.selection.limit = list.length || undefined;
                          }
                          saveActivity(next);
                        }}
                      >
                        {isCorrect ? 'Correct' : 'Distractor'}
                      </button>
                    )}

                    {(mode === 'explore' || mode === 'reveal') && (
                      <button
                        type="button"
                        className={`cs-btn cs-btn--sm ${isRequired ? 'cs-btn--primary' : ''}`}
                        onClick={() => {
                          const next = structuredClone(activity);
                          const reqs = new Set(next.config.requiredObjectIds ?? []);
                          if (reqs.has(oid)) reqs.delete(oid);
                          else reqs.add(oid);
                          next.config.requiredObjectIds = Array.from(reqs);
                          saveActivity(next);
                        }}
                      >
                        {isRequired ? 'Required' : 'Optional'}
                      </button>
                    )}

                    {mode === 'tapInOrder' && (
                      <>
                        <Tooltip label="Move step up">
                          <button
                            type="button"
                            className="cs-tool-btn"
                            aria-label={`Move ${obj?.name ?? oid} earlier`}
                            disabled={idx === 0}
                            onClick={() => moveOrderStep(idx, -1)}
                          >
                            <ArrowUp size={12} />
                          </button>
                        </Tooltip>
                        <Tooltip label="Move step down">
                          <button
                            type="button"
                            className="cs-tool-btn"
                            aria-label={`Move ${obj?.name ?? oid} later`}
                            disabled={idx === orderedIds.length - 1}
                            onClick={() => moveOrderStep(idx, 1)}
                          >
                            <ArrowDown size={12} />
                          </button>
                        </Tooltip>
                      </>
                    )}

                    {(mode === 'trigger' || mode === 'explore' || mode === 'reveal') && (
                      <Tooltip label="Add per-target action">
                        <button
                          type="button"
                          className="cs-tool-btn"
                          aria-label={`Add action for ${obj?.name ?? oid}`}
                          onClick={() =>
                            setTargetActionPickId((cur) => (cur === oid ? null : oid))
                          }
                        >
                          <Plus size={12} />
                        </button>
                      </Tooltip>
                    )}

                    <Tooltip label="Remove participant">
                      <button
                        type="button"
                        className="cs-tool-btn"
                        aria-label={`Remove ${obj?.name ?? oid}`}
                        onClick={() => removeParticipant(oid)}
                      >
                        <X size={12} />
                      </button>
                    </Tooltip>
                  </div>
                </div>

                {targetActionPickId === oid && (
                  <div className="cs-panel-content__pills" style={{ paddingInlineStart: 8 }}>
                    <button
                      type="button"
                      className="cs-panel-content__pill"
                      disabled={!hasAudioAssets}
                      onClick={() => addPerTargetAction(oid, 'audio')}
                    >
                      + Play Audio
                    </button>
                    <button
                      type="button"
                      className="cs-panel-content__pill"
                      onClick={() => addPerTargetAction(oid, 'highlight')}
                    >
                      + Highlight
                    </button>
                    {mode === 'reveal' && (
                      <button
                        type="button"
                        className="cs-panel-content__pill"
                        onClick={() =>
                          startCanvasPick({
                            label: `Pick object to reveal when ${obj?.name ?? 'target'} is tapped`,
                            onPickObject: (revId) => {
                              const next = structuredClone(activity);
                              const cur = next.config.revealTargets?.[oid] ?? [];
                              if (!cur.includes(revId)) {
                                next.config.revealTargets = {
                                  ...next.config.revealTargets,
                                  [oid]: [...cur, revId],
                                };
                                saveActivity(next);
                              }
                              setTargetActionPickId(null);
                            },
                          })
                        }
                      >
                        + Reveal Target
                      </button>
                    )}
                  </div>
                )}

                {(targetActIds.length > 0 || revealIds.length > 0) && (
                  <div className="cs-list-item__meta" style={{ paddingInlineStart: 10 }}>
                    {targetActIds.length > 0 && `${targetActIds.length} target action(s)`}
                    {targetActIds.length > 0 && revealIds.length > 0 && ' · '}
                    {revealIds.length > 0 &&
                      `Reveals: ${revealIds.map((rid) => doc.objects[rid]?.name ?? 'Missing').join(', ')}`}
                  </div>
                )}
              </div>
            );
          })
        )}
      </PropertySection>

      {/* Mode-specific Selection & Completion Rules */}
      {mode === 'trigger' && (
        <PropertySection title="Completion Rules">
          <SegmentedControl
            ariaLabel="Trigger completion"
            value={activity.config.triggerCompletion ?? 'firstClick'}
            options={[
              { value: 'firstClick', label: 'First Click' },
              { value: 'manual', label: 'Manual' },
            ]}
            onChange={(triggerCompletion) =>
              saveActivity({
                ...activity,
                completion: { kind: triggerCompletion === 'manual' ? 'manual' : 'correct' },
                config: { ...activity.config, triggerCompletion },
              })
            }
          />
        </PropertySection>
      )}

      {(mode === 'explore' || mode === 'reveal') && (
        <PropertySection title="Completion Rules">
          <SegmentedControl
            ariaLabel="Explore completion"
            value={activity.config.exploreCompletion ?? 'allRequired'}
            options={[
              { value: 'allRequired', label: 'All Required' },
              { value: 'first', label: mode === 'reveal' ? 'First Reveal' : 'First Visit' },
              { value: 'manual', label: 'Manual' },
            ]}
            onChange={(exploreCompletion) =>
              saveActivity({
                ...activity,
                completion: {
                  kind:
                    exploreCompletion === 'manual'
                      ? 'manual'
                      : exploreCompletion === 'first'
                        ? 'correct'
                        : 'allRequired',
                },
                config: { ...activity.config, exploreCompletion },
              })
            }
          />
          <Toggle
            label={mode === 'reveal' ? 'Allow Repeat Reveals' : 'Allow Repeat Visits'}
            checked={activity.config.repeatVisits ?? mode === 'explore'}
            onChange={(repeatVisits) =>
              saveActivity({
                ...activity,
                config: { ...activity.config, repeatVisits },
              })
            }
          />
        </PropertySection>
      )}

      {activityClip && (
        <PropertySection title="Activation Time">
          <NumericScrubInput
            label="Start (s)"
            value={Number((activityClip.range.startMs / 1000).toFixed(2))}
            min={0}
            step={0.1}
            onChange={(sec) => {
              const startMs = Math.max(0, Math.round(sec * 1000));
              const endMs = Math.max(startMs + 100, activityClip.range.endMs);
              dispatch({ type: 'trimClip', clipId: activityClip.id, range: { startMs, endMs } });
            }}
          />
          <SegmentedControl
            ariaLabel="End condition"
            value={activity.activation === 'blocking' ? 'untilCompleted' : (activity.config.endPolicy ?? 'fixed')}
            options={[
              { value: 'untilCompleted', label: 'Until completed' },
              {
                value: 'fixed',
                label: 'Fixed end',
              },
            ]}
            onChange={(endPolicy) => {
              if (endPolicy === 'fixed' && activity.activation === 'blocking') return;
              saveActivity({
                ...activity,
                config: { ...activity.config, endPolicy },
              });
            }}
          />
          {activity.activation === 'nonBlocking' && activity.config.endPolicy === 'fixed' && (
            <NumericScrubInput
              label="End (s)"
              value={Number((activityClip.range.endMs / 1000).toFixed(2))}
              min={Number(((activityClip.range.startMs + 100) / 1000).toFixed(2))}
              step={0.1}
              onChange={(sec) => {
                const endMs = Math.max(activityClip.range.startMs + 100, Math.round(sec * 1000));
                dispatch({
                  type: 'trimClip',
                  clipId: activityClip.id,
                  range: { startMs: activityClip.range.startMs, endMs },
                });
              }}
            />
          )}
        </PropertySection>
      )}

      <PropertySection title="Lifecycle & Grading">
        <SegmentedControl
          ariaLabel="Activation mode"
          value={activity.activation}
          options={[
            { value: 'blocking', label: 'Pause & Wait' },
            { value: 'nonBlocking', label: 'Continue' },
          ]}
          onChange={(activation) =>
            saveActivity({
              ...activity,
              activation,
              config: {
                ...activity.config,
                endPolicy:
                  activation === 'blocking'
                    ? 'untilCompleted'
                    : (activity.config.endPolicy ?? 'fixed'),
              },
            })
          }
        />

        <SegmentedControl
          ariaLabel="On completion"
          value={activity.config.onCompletion ?? 'resume'}
          options={[
            { value: 'resume', label: 'Resume' },
            { value: 'stayPaused', label: 'Stay Paused' },
          ]}
          onChange={(onCompletion) =>
            saveActivity({
              ...activity,
              config: { ...activity.config, onCompletion },
            })
          }
        />

        {supportsSubmitButton(mode) && (
          <>
            <SegmentedControl
              ariaLabel="Submission mode"
              value={activity.submission.mode}
              options={[
                { value: 'instant', label: 'Instant' },
                { value: 'manual', label: 'Submit Button' },
              ]}
              onChange={(subMode) =>
                saveActivity({
                  ...activity,
                  submission: { ...activity.submission, mode: subMode },
                })
              }
            />
            {activity.submission.mode === 'manual' && (
              <div className="cs-prop-row">
                <span className="cs-prop-row__label">
                  {activity.submission.submitObjectId
                    ? doc.objects[activity.submission.submitObjectId]?.name ?? 'Missing Submit'
                    : 'Player Submit Control'}
                </span>
                <button
                  type="button"
                  className="cs-btn cs-btn--sm"
                  onClick={() =>
                    startCanvasPick({
                      label: 'Pick custom Submit Button object on canvas',
                      onPickObject: (submitObjectId) =>
                        saveActivity({
                          ...activity,
                          submission: { mode: 'manual', submitObjectId },
                        }),
                    })
                  }
                >
                  <Crosshair size={12} />
                  <span>Pick Submit</span>
                </button>
              </div>
            )}
          </>
        )}

        {isGradedTapMode(mode) && (
          <>
            <Toggle
              label="Allow Retries"
              checked={activity.retries.allowed}
              onChange={(allowed) =>
                saveActivity({
                  ...activity,
                  retries: { ...activity.retries, allowed },
                })
              }
            />
            {activity.retries.allowed && mode === 'tapInOrder' && (
              <SegmentedControl
                ariaLabel="Order retry policy"
                value={activity.config.retryPolicy ?? 'keepProgress'}
                options={[
                  { value: 'keepProgress', label: 'Keep Progress' },
                  { value: 'restartSequence', label: 'Restart' },
                ]}
                onChange={(retryPolicy) =>
                  saveActivity({
                    ...activity,
                    config: { ...activity.config, retryPolicy },
                  })
                }
              />
            )}
            {activity.retries.allowed && (
              <NumericScrubInput
                label={mode === 'tapInOrder' ? 'Max failures (0 = ∞)' : 'Max attempts (0 = ∞)'}
                value={activity.retries.maximumAttempts ?? 0}
                min={0}
                step={1}
                onChange={(v) =>
                  saveActivity({
                    ...activity,
                    retries: {
                      ...activity.retries,
                      maximumAttempts: v > 0 ? Math.round(v) : undefined,
                    },
                  })
                }
              />
            )}
          </>
        )}
      </PropertySection>

      <PropertySection
        title={`State: ${STATE_LABELS[activeState]}`}
        onAdd={() => setAddMenuOpen((o) => !o)}
        addLabel="Add action"
      >
        {addMenuOpen && (
          <div className="cs-panel-content__pills">
            <button
              type="button"
              className="cs-panel-content__pill"
              disabled={!hasAudioAssets}
              onClick={() => addStateAction('audio')}
            >
              + Play Audio
            </button>
            <button
              type="button"
              className="cs-panel-content__pill"
              disabled={!hasNumberVar}
              onClick={() => addStateAction('score10')}
            >
              + Score +10
            </button>
            <button
              type="button"
              className="cs-panel-content__pill"
              onClick={() => addStateAction('goToScene')}
            >
              + Go to Scene
            </button>
            <button
              type="button"
              className="cs-panel-content__pill"
              onClick={() => addStateAction('highlight')}
            >
              + Highlight
            </button>
            <button
              type="button"
              className="cs-panel-content__pill"
              onClick={() => addStateAction('shake')}
            >
              + Shake
            </button>
            <button
              type="button"
              className="cs-panel-content__pill"
              onClick={() => addStateAction('show')}
            >
              + Show
            </button>
            <button
              type="button"
              className="cs-panel-content__pill"
              onClick={() => addStateAction('hide')}
            >
              + Hide
            </button>
            <button
              type="button"
              className="cs-panel-content__pill"
              onClick={() => addStateAction('complete')}
            >
              + Complete
            </button>
          </div>
        )}

        {activeState === 'before' &&
          activeStateRules.some((r) =>
            r.then.some((g) =>
              g.actionIds.some((aid) => {
                const a = doc.actions[aid];
                return a?.category === 'navigation' && a.spec.type === 'goToScene';
              })
            )
          ) && (
            <div className="cs-list-item__meta" style={{ color: 'var(--cs-warning, #f59e0b)' }}>
              Warning: "Before" runs as soon as the activity activates—Go to Scene here will navigate away before the user can click.
            </div>
          )}

        {activeStateRules.length === 0 ? (
          <div className="cs-list-item__meta">
            No actions for {STATE_LABELS[activeState]}. Click + to add.
          </div>
        ) : (
          activeStateRules.flatMap((r) =>
            r.then.flatMap((g) =>
              g.actionIds.map((aid) => {
                const actn = doc.actions[aid];
                if (!actn) return null;
                return (
                  <div
                    key={aid}
                    className="cs-list-item"
                    role="button"
                    tabIndex={0}
                    onClick={() => selectAction(aid)}
                  >
                    <div className="cs-list-item__main">
                      <span className="cs-list-item__name">{actn.name}</span>
                      <span className="cs-list-item__meta">{actn.category}</span>
                    </div>
                    <button
                      type="button"
                      className="cs-tool-btn"
                      aria-label={`Remove ${actn.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        removeStateAction(r.id, aid);
                      }}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                );
              })
            )
          )
        )}
      </PropertySection>
    </div>
  );
};
