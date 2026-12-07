import type {
  Action,
  ActionGroup,
  ActionId,
  ActivityId,
  EventRule,
  EventTrigger,
  InteractionStateKey,
  Ms,
  ObjectId,
  ProjectDocument,
  RuleId,
  RuntimeSession,
  SceneId,
} from '../domain/models';
import { evaluateCondition, reduceDataAction } from './data';
import type { ActiveEventActionInstance } from './actions';

export interface RuntimeEvent {
  id: string;
  sessionId: string;
  generation: number;
  sceneId: SceneId;
  sceneTimeMs: Ms;
  feedbackTimeMs: Ms;
  payload: EventTrigger;
  activityId?: ActivityId;
  activationId?: string;
  attemptId?: string;
  objectId?: ObjectId;
  depth: number;
}

export interface DebugTraceEntry {
  timestampMs: Ms;
  kind: 'event' | 'rule' | 'action' | 'navigation' | 'error';
  summary: string;
}

export interface EventExecutionHooks {
  onSpawnVisualAction?: (inst: ActiveEventActionInstance, wait: 'none' | 'all') => void;
  onAudioAction?: (action: Action) => void;
  onNavigationAction?: (action: Action) => void;
  onActivityAction?: (action: Action, activityId?: ActivityId) => void;
  onVariableChanged?: (variableId: string, sceneId: SceneId, depth: number) => void;
  onTrace?: (entry: DebugTraceEntry) => void;
}

const MAX_CAUSAL_DEPTH = 32;
const MAX_ADMISSIONS_PER_ROOT = 256;

function triggersMatch(ruleTrigger: EventTrigger, eventPayload: EventTrigger): boolean {
  if (ruleTrigger.kind !== eventPayload.kind) return false;
  switch (ruleTrigger.kind) {
    case 'sceneStarted':
    case 'sceneEnded':
      return true;
    case 'objectTapped':
      return eventPayload.kind === 'objectTapped' && ruleTrigger.objectId === eventPayload.objectId;
    case 'activityActivated':
    case 'answerSubmitted':
    case 'activityCompleted':
    case 'hintRequested':
    case 'activityReset':
    case 'activityRetried':
      return 'activityId' in eventPayload && ruleTrigger.activityId === eventPayload.activityId;
    case 'validationResult':
      return (
        eventPayload.kind === 'validationResult' &&
        ruleTrigger.activityId === eventPayload.activityId &&
        ruleTrigger.result === eventPayload.result
      );
    case 'activityInput':
      return (
        eventPayload.kind === 'activityInput' &&
        ruleTrigger.activityId === eventPayload.activityId &&
        ruleTrigger.event === eventPayload.event
      );
    case 'timerElapsed':
      return eventPayload.kind === 'timerElapsed' && ruleTrigger.timerId === eventPayload.timerId;
    case 'variableChanged':
      return eventPayload.kind === 'variableChanged' && ruleTrigger.variableId === eventPayload.variableId;
  }
}

function buildExecutionKey(rule: EventRule, event: RuntimeEvent): string | null {
  switch (rule.execution) {
    case 'everyEvent':
      return null;
    case 'oncePerAttempt':
      return `attempt:${rule.id}:${event.attemptId ?? event.activationId ?? event.sceneId}`;
    case 'oncePerActivation':
      return `activation:${rule.id}:${event.activationId ?? event.sceneId}`;
    case 'oncePerSession':
      return `session:${rule.id}`;
  }
}

export function dispatchRuntimeEvent(
  doc: ProjectDocument,
  session: RuntimeSession,
  event: RuntimeEvent,
  hooks: EventExecutionHooks = {}
): { blockingFeedbackPending: boolean; admittedActions: number } {
  if (event.generation !== session.generation) {
    return { blockingFeedbackPending: false, admittedActions: 0 };
  }
  if (event.depth > MAX_CAUSAL_DEPTH) {
    hooks.onTrace?.({
      timestampMs: event.feedbackTimeMs,
      kind: 'error',
      summary: `Causal depth limit (${MAX_CAUSAL_DEPTH}) reached for ${event.payload.kind}`,
    });
    return { blockingFeedbackPending: false, admittedActions: 0 };
  }

  hooks.onTrace?.({
    timestampMs: event.feedbackTimeMs,
    kind: 'event',
    summary: `Event ${event.payload.kind} (depth ${event.depth})`,
  });

  const sceneRules = Object.values(doc.rules)
    .filter((r): r is EventRule => Boolean(r && r.sceneId === event.sceneId && r.enabled))
    .sort((a, b) => {
      if (b.priority !== a.priority) return b.priority - a.priority;
      return a.id.localeCompare(b.id);
    });

  let admittedCount = 0;
  let blockingFeedbackPending = false;

  for (const rule of sceneRules) {
    if (admittedCount >= MAX_ADMISSIONS_PER_ROOT) break;
    if (!triggersMatch(rule.trigger, event.payload)) continue;

    // Reserve execution key BEFORE evaluating condition (per 16 & 21 spec)
    const execKey = buildExecutionKey(rule, event);
    if (execKey) {
      if (session.completedExecutionKeys.includes(execKey)) continue;
      session.completedExecutionKeys.push(execKey);
    }

    let conditionPassed = true;
    if (rule.condition) {
      const condRes = evaluateCondition(rule.condition, doc, session);
      if (!condRes.ok) {
        hooks.onTrace?.({
          timestampMs: event.feedbackTimeMs,
          kind: 'error',
          summary: `Rule "${rule.name}" condition error: ${condRes.message}`,
        });
        continue;
      }
      conditionPassed = condRes.value;
    }

    hooks.onTrace?.({
      timestampMs: event.feedbackTimeMs,
      kind: 'rule',
      summary: `Rule "${rule.name}" -> ${conditionPassed ? 'then' : 'otherwise'}`,
    });

    const groups: ActionGroup[] = conditionPassed ? rule.then : rule.otherwise;
    for (const grp of groups) {
      let groupOffsetMs = 0;
      for (const actionId of grp.actionIds) {
        if (admittedCount >= MAX_ADMISSIONS_PER_ROOT) break;
        const action = doc.actions[actionId as ActionId];
        if (!action || !action.enabled) continue;
        admittedCount += 1;

        const delayMs = action.schedule.kind === 'event' ? action.schedule.delayMs : 0;
        const durationMs =
          action.schedule.timing.kind === 'range'
            ? action.schedule.timing.range.endMs - action.schedule.timing.range.startMs
            : 0;
        const startMs = event.feedbackTimeMs + delayMs + (grp.mode === 'sequence' ? groupOffsetMs : 0);
        const endMs = startMs + durationMs;

        if (grp.wait === 'all' && durationMs > 0) {
          blockingFeedbackPending = true;
        }
        if (grp.mode === 'sequence') {
          groupOffsetMs += delayMs + durationMs;
        }

        if (action.category === 'data') {
          const mutRes = reduceDataAction(action.spec, doc, session);
          if (mutRes.ok && mutRes.value.changed && action.spec.type === 'modifyVariable') {
            hooks.onVariableChanged?.(action.spec.variableId, event.sceneId, event.depth + 1);
          }
        } else if (action.category === 'audio') {
          hooks.onAudioAction?.(action);
        } else if (action.category === 'navigation') {
          hooks.onNavigationAction?.(action);
        } else if (action.category === 'activity') {
          hooks.onActivityAction?.(action, event.activityId);
        } else {
          // Motion, Appearance, Character
          const targetObjectId =
            action.target.kind === 'eventObject'
              ? event.objectId
              : action.target.kind === 'object'
              ? action.target.objectId
              : undefined;
          hooks.onSpawnVisualAction?.(
            {
              action,
              targetObjectId,
              startedAtFeedbackMs: startMs,
              endAtFeedbackMs: endMs,
            },
            grp.wait
          );
        }

        hooks.onTrace?.({
          timestampMs: event.feedbackTimeMs,
          kind: 'action',
          summary: `Admitted ${action.category}:${action.name}`,
        });
      }
    }
  }

  return { blockingFeedbackPending, admittedActions: admittedCount };
}

export function executeActionIds(
  doc: ProjectDocument,
  session: RuntimeSession,
  actionIds: readonly ActionId[],
  context: {
    sceneId: SceneId;
    sceneTimeMs: Ms;
    feedbackTimeMs: Ms;
    objectId?: ObjectId;
    activityId?: ActivityId;
    depth?: number;
  },
  hooks: EventExecutionHooks = {}
): void {
  const depth = context.depth ?? 0;
  for (const aid of actionIds) {
    const action = doc.actions[aid];
    if (!action || !action.enabled) continue;

    if (action.category === 'navigation') {
      hooks.onNavigationAction?.(action);
      return;
    }

    if (action.category === 'audio') {
      hooks.onAudioAction?.(action);
    } else if (action.category === 'data') {
      const mutRes = reduceDataAction(action.spec, doc, session);
      if (mutRes.ok && mutRes.value.changed && action.spec.type === 'modifyVariable') {
        hooks.onVariableChanged?.(action.spec.variableId, context.sceneId, depth + 1);
      }
    } else if (action.category === 'activity') {
      hooks.onActivityAction?.(action, context.activityId);
    } else {
      const delayMs = action.schedule.kind === 'event' ? action.schedule.delayMs : 0;
      const startMs = context.feedbackTimeMs + delayMs;
      const durMs =
        action.schedule.timing.kind === 'range'
          ? Math.max(0, action.schedule.timing.range.endMs - action.schedule.timing.range.startMs)
          : 0;
      const endMs = startMs + durMs;
      const targetObjectId =
        action.target.kind === 'eventObject'
          ? context.objectId
          : action.target.kind === 'object'
            ? action.target.objectId
            : undefined;
      hooks.onSpawnVisualAction?.(
        {
          action,
          targetObjectId,
          startedAtFeedbackMs: startMs,
          endAtFeedbackMs: endMs,
        },
        'all'
      );
    }

    hooks.onTrace?.({
      timestampMs: context.feedbackTimeMs,
      kind: 'action',
      summary: `Admitted ${action.category}:${action.name}`,
    });
  }
}

export function getRulesForActivity(
  doc: ProjectDocument,
  activityId: ActivityId
): Record<InteractionStateKey, EventRule[]> {
  const buckets: Record<InteractionStateKey, EventRule[]> = {
    before: [],
    onClick: [],
    onReveal: [],
    correct: [],
    incorrect: [],
    correctStep: [],
    incorrectStep: [],
    hint: [],
    completed: [],
  };

  for (const rule of Object.values(doc.rules)) {
    if (!rule) continue;
    const t = rule.trigger;
    if (t.kind === 'activityActivated' && t.activityId === activityId) buckets.before.push(rule);
    else if (t.kind === 'activityInput' && t.activityId === activityId && t.event === 'tap') buckets.onClick.push(rule);
    else if (t.kind === 'activityInput' && t.activityId === activityId && t.event === 'reveal') buckets.onReveal.push(rule);
    else if (t.kind === 'validationResult' && t.activityId === activityId && t.result === 'correct') buckets.correct.push(rule);
    else if (t.kind === 'validationResult' && t.activityId === activityId && t.result === 'incorrect') buckets.incorrect.push(rule);
    else if (t.kind === 'activityInput' && t.activityId === activityId && t.event === 'correctStep') buckets.correctStep.push(rule);
    else if (t.kind === 'activityInput' && t.activityId === activityId && t.event === 'incorrectStep') buckets.incorrectStep.push(rule);
    else if (t.kind === 'hintRequested' && t.activityId === activityId) buckets.hint.push(rule);
    else if (t.kind === 'activityCompleted' && t.activityId === activityId) buckets.completed.push(rule);
  }
  return buckets;
}

export function createRuleForActivityState(
  sceneId: SceneId,
  activityId: ActivityId,
  state: InteractionStateKey,
  ruleId: RuleId
): EventRule {
  let trigger: EventTrigger;
  switch (state) {
    case 'before':
      trigger = { kind: 'activityActivated', activityId };
      break;
    case 'onClick':
      trigger = { kind: 'activityInput', activityId, event: 'tap' };
      break;
    case 'onReveal':
      trigger = { kind: 'activityInput', activityId, event: 'reveal' };
      break;
    case 'correct':
      trigger = { kind: 'validationResult', activityId, result: 'correct' };
      break;
    case 'incorrect':
      trigger = { kind: 'validationResult', activityId, result: 'incorrect' };
      break;
    case 'correctStep':
      trigger = { kind: 'activityInput', activityId, event: 'correctStep' };
      break;
    case 'incorrectStep':
      trigger = { kind: 'activityInput', activityId, event: 'incorrectStep' };
      break;
    case 'hint':
      trigger = { kind: 'hintRequested', activityId };
      break;
    case 'completed':
      trigger = { kind: 'activityCompleted', activityId };
      break;
  }

  return {
    id: ruleId,
    sceneId,
    name: `${state.charAt(0).toUpperCase() + state.slice(1)} Feedback`,
    enabled: true,
    trigger,
    then: [{ id: `grp_${ruleId}`, mode: 'parallel', actionIds: [], wait: 'all' }],
    otherwise: [],
    priority: 10,
    execution: state === 'correct' ? 'oncePerActivation' : 'everyEvent',
  };
}
