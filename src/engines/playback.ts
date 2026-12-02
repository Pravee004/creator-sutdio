import { evaluateCondition } from './data';
import { createId } from '../domain/ids';
import type {
  Action,
  Activity,
  ActivityId,
  ActivityRun,
  Ms,
  ObjectId,
  ProjectDocument,
  RuntimeSession,
  SceneId,
} from '../domain/models';
import {
  evaluateSceneVisualState,
  type ActiveEventActionInstance,
  type EvaluatedObjectState,
} from './actions';
import {
  dispatchRuntimeEvent,
  type DebugTraceEntry,
  type EventExecutionHooks,
} from './events';
import {
  getEligibleStoryChoices,
  initializeActivityRun,
  reduceActivityInput,
  validateActivityRun,
  type ActivityInput,
} from './interaction';
import { compileLesson, type CompiledLesson, type CompiledScene } from './timeline';

const MAX_DEBUG_TRACE = 500;
const MAX_AUTO_NAV_CHAIN = 32;

export interface PendingFeedbackBarrier {
  activityId: ActivityId;
  requiredActionEndMs: Ms;
  pendingCompletion: boolean;
  pendingNavigationSceneId?: SceneId | 'finish';
}

export class LessonRuntimeController {
  public readonly doc: ProjectDocument;
  public readonly compiled: CompiledLesson;
  public session: RuntimeSession;
  public activeEventActions: (ActiveEventActionInstance & { wait: 'none' | 'all' })[] = [];
  public debugTrace: DebugTraceEntry[] = [];
  public activeBlockingActivityId: ActivityId | null = null;
  public pendingBarrier: PendingFeedbackBarrier | null = null;
  public lastNavigationNotice: string | null = null;

  private activatedClipIds = new Set<string>();
  private onlyScene: boolean;
  private sceneEndedEmitted = false;
  private autoNavCount = 0;
  private readonly firstScene: SceneId;
  private readonly testActivity?: ActivityId;
  private onAudioCallback?: (action: Action) => void;

  constructor(
    doc: ProjectDocument,
    options: {
      mode?: RuntimeSession['mode'];
      startSceneId?: SceneId;
      testActivityId?: ActivityId;
      onlyScene?: boolean;
      randomSeed?: number;
      onAudioAction?: (action: Action) => void;
    } = {}
  ) {
    this.onlyScene = Boolean(options.onlyScene || options.testActivityId);
    this.doc = structuredClone(doc);
    this.compiled = compileLesson(this.doc);
    this.onAudioCallback = options.onAudioAction;

    const firstSceneId =
      options.startSceneId && this.doc.scenes[options.startSceneId]
        ? options.startSceneId
        : this.doc.sceneOrder[0] ?? ('' as SceneId);

    this.firstScene = firstSceneId;
    this.testActivity = options.mode === 'test' ? options.testActivityId : undefined;
    this.session = {
      id: createId<'project'>('sess'),
      projectId: this.doc.id,
      projectRevision: this.doc.revision,
      generation: 1,
      mode: options.mode ?? 'preview',
      status: firstSceneId ? 'playing' : 'ended',
      sceneId: firstSceneId,
      sceneTimeMs: 0,
      feedbackTimeMs: 0,
      activities: {},
      variables: {},
      lists: {},
      timers: {},
      completedExecutionKeys: [],
      sceneHistory: firstSceneId ? [firstSceneId] : [],
      randomSeed: options.randomSeed ?? 42,
    };

    this.initScopeData('session');
    if (firstSceneId) {
      this.enterScene(firstSceneId);
    }
  }

  private initScopeData(scopeKind: 'session' | 'sceneEntry', sceneId?: SceneId): void {
    for (const v of Object.values(this.doc.variables)) {
      if (!v) continue;
      if (scopeKind === 'session' || (v.reset === 'sceneEntry' && v.scope.kind === 'scene' && v.scope.sceneId === sceneId)) {
        this.session.variables[v.id] = v.initial;
      }
    }
    for (const l of Object.values(this.doc.lists)) {
      if (!l) continue;
      if (scopeKind === 'session' || (l.reset === 'sceneEntry' && l.scope.kind === 'scene' && l.scope.sceneId === sceneId)) {
        this.session.lists[l.id] = [...l.initial];
      }
    }
    for (const t of Object.values(this.doc.timers)) {
      if (!t) continue;
      if (scopeKind === 'session' || (t.reset === 'sceneEntry' && t.scope.kind === 'scene' && t.scope.sceneId === sceneId)) {
        this.session.timers[t.id] = { running: false, elapsedMs: 0 };
      }
    }
  }

  private pushTrace(entry: DebugTraceEntry): void {
    this.debugTrace.push(entry);
    if (this.debugTrace.length > MAX_DEBUG_TRACE) {
      this.debugTrace.shift();
    }
  }

  private getEventHooks(): EventExecutionHooks {
    return {
      onSpawnVisualAction: (inst, wait) => {
        this.activeEventActions.push({ ...inst, wait });
      },
      onAudioAction: (action) => {
        this.onAudioCallback?.(action);
      },
      onNavigationAction: (action) => {
        if (action.category !== 'navigation') return;
        if (action.spec.type === 'goToScene') {
          this.requestNavigation(action.spec.sceneId);
        } else if (action.spec.type === 'nextScene') {
          const idx = this.doc.sceneOrder.indexOf(this.session.sceneId);
          const next = this.doc.sceneOrder[idx + 1];
          if (next) this.requestNavigation(next);
          else this.finishLesson();
        } else if (action.spec.type === 'previousScene') {
          const prev = this.session.sceneHistory[this.session.sceneHistory.length - 2];
          if (prev) this.requestNavigation(prev);
        } else if (action.spec.type === 'finishLesson') {
          this.finishLesson();
        }
      },
      onVariableChanged: (variableId, sceneId, depth) => {
        dispatchRuntimeEvent(
          this.doc,
          this.session,
          {
            id: createId<'project'>('evt'),
            sessionId: this.session.id,
            generation: this.session.generation,
            sceneId,
            sceneTimeMs: this.session.sceneTimeMs,
            feedbackTimeMs: this.session.feedbackTimeMs,
            payload: { kind: 'variableChanged', variableId: variableId as never },
            depth,
          },
          this.getEventHooks()
        );
      },
      onTrace: (entry) => this.pushTrace(entry),
    };
  }

  private enterScene(sceneId: SceneId): void {
    for (const run of Object.values(this.session.activities)) {
      if (run && run.status !== 'completed') run.status = 'cancelled';
    }
    this.session.generation += 1;
    this.session.sceneId = sceneId;
    this.session.sceneTimeMs = 0;
    this.session.status = 'playing';
    this.activatedClipIds.clear();
    this.activeBlockingActivityId = null;
    this.pendingBarrier = null;
    this.activeEventActions = [];
    this.sceneEndedEmitted = false;
    this.initScopeData('sceneEntry', sceneId);

    dispatchRuntimeEvent(
      this.doc,
      this.session,
      {
        id: createId<'project'>('evt'),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId,
        sceneTimeMs: 0,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: 'sceneStarted' },
        depth: 0,
      },
      this.getEventHooks()
    );

    // Check any 0ms boundaries immediately
    const item = this.testActivity && this.compiled.scenes[sceneId]?.interactiveItems.find(item => item.activityId === this.testActivity);
    this.session.sceneTimeMs = item ? item.range.startMs : 0;
    this.processBoundariesAt(this.session.sceneTimeMs);
  }

  private finishLesson(): void {
    this.session.status = 'ended';
    this.activeBlockingActivityId = null;
    this.pendingBarrier = null;
  }

  private requestNavigation(targetSceneId: SceneId): void {
    if (this.onlyScene) { this.finishLesson(); return; }
    if (!this.doc.scenes[targetSceneId]) {
      this.pushTrace({
        timestampMs: this.session.feedbackTimeMs,
        kind: 'error',
        summary: `Invalid navigation target ${targetSceneId}`,
      });
      return;
    }
    this.autoNavCount += 1;
    if (this.autoNavCount > MAX_AUTO_NAV_CHAIN) {
      this.session.status = 'error';
      this.pushTrace({
        timestampMs: this.session.feedbackTimeMs,
        kind: 'error',
        summary: 'Navigation loop budget exceeded',
      });
      return;
    }
    this.session.sceneHistory.push(targetSceneId);
    this.enterScene(targetSceneId);
  }

  public get activeInputActivityId(): ActivityId | null {
    if (this.activeBlockingActivityId) return this.activeBlockingActivityId;
    const active = this.getCompiledScene()?.interactiveItems.filter(item =>
      item.activity.activation === 'nonBlocking' && this.session.activities[item.activityId]?.status === 'active' &&
      this.session.sceneTimeMs >= item.range.startMs && this.session.sceneTimeMs < item.range.endMs);
    return active?.[0]?.activityId ?? null;
  }

  public continueAfterFeedback(): void {
    const barrier = this.pendingBarrier;
    if (!barrier || this.session.status !== 'waitingForActivity' || this.session.feedbackTimeMs < barrier.requiredActionEndMs) return;
    if (this.doc.activities[barrier.activityId]?.feedbackBarrier === 'manualContinue') barrier.pendingCompletion = true;
  }

  public getCompiledScene(): CompiledScene | undefined {
    return this.compiled.scenes[this.session.sceneId];
  }

  public pause(): void {
    if (this.session.status === 'playing' || this.session.status === 'waitingForActivity') {
      this.session.status = 'paused';
    }
  }

  public resume(): void {
    if (this.session.status === 'paused') {
      this.session.status = this.activeBlockingActivityId ? 'waitingForActivity' : 'playing';
    }
  }

  public restart(): void {
    const first = this.firstScene;
    this.session.activities = {};
    this.session.feedbackTimeMs = 0;
    this.debugTrace = [];
    this.autoNavCount = 0;
    this.session.completedExecutionKeys = [];
    this.session.sceneHistory = first ? [first] : [];
    this.initScopeData('session');
    if (first) this.enterScene(first);
  }

  public step(deltaMs: Ms): void {
    if (deltaMs <= 0) return;
    const status = this.session.status;
    if (status === 'paused' || status === 'ended' || status === 'error' || status === 'disposed') {
      return;
    }

    // Feedback clock advances during both 'playing' and 'waitingForActivity'
    const feedbackBefore = this.session.feedbackTimeMs;
    this.session.feedbackTimeMs += deltaMs;
    let sceneDelta = deltaMs;

    // Advance feedback-clock timers
    for (const t of Object.values(this.doc.timers)) {
      if (!t || t.clock !== 'feedback') continue;
      const run = this.session.timers[t.id];
      if (run?.running) {
        run.elapsedMs += deltaMs;
      }
    }

    // Prune completed 'restore' event actions & check feedback barrier
    if (this.pendingBarrier?.pendingCompletion && this.session.feedbackTimeMs >= this.pendingBarrier.requiredActionEndMs) {
      const barrier = this.pendingBarrier;
      sceneDelta = Math.max(0, this.session.feedbackTimeMs - Math.max(feedbackBefore,barrier.requiredActionEndMs));
      this.pendingBarrier = null;
      if (barrier.pendingCompletion) {
        const actRun = this.session.activities[barrier.activityId];
        if (actRun) actRun.status = 'completed';
        this.activeBlockingActivityId = null;
        this.session.status = 'playing';

        if (barrier.pendingNavigationSceneId === 'finish') {
          this.finishLesson();
          return;
        } else if (barrier.pendingNavigationSceneId) {
          this.requestNavigation(barrier.pendingNavigationSceneId);
          return;
        }
      }
    }

    this.activeEventActions = this.activeEventActions.filter(
      (a) => !(a.action.endBehavior === 'restore' && this.session.feedbackTimeMs >= a.endAtFeedbackMs)
    );

    if (this.session.status !== 'playing') {
      return;
    }

    // Advance scene clock, stopping at exact blocking activity boundaries
    const scene = this.getCompiledScene();
    if (!scene) {
      this.finishLesson();
      return;
    }

    const advanceTo = (ms: number) => {
      const elapsed = ms - this.session.sceneTimeMs;
      this.session.sceneTimeMs = ms;
      for (const timer of Object.values(this.doc.timers)) {
        if (!timer || timer.clock !== 'scene') continue;
        const run = this.session.timers[timer.id];
        if (run?.running) run.elapsedMs += elapsed;
      }
    };
    const targetTime = Math.min(scene.durationMs, this.session.sceneTimeMs + sceneDelta);
    const crossedBoundaries = scene.boundaries.filter(
      (b) => b > this.session.sceneTimeMs && b <= targetTime
    );

    for (const b of crossedBoundaries) {
      advanceTo(b);
      this.processBoundariesAt(b);
      if (this.session.status !== 'playing') {
        // Stopped at exact blocking activity boundary!
        return;
      }
    }

    advanceTo(targetTime);

    if (this.session.sceneTimeMs >= scene.durationMs && !this.sceneEndedEmitted) {
      this.sceneEndedEmitted = true;
      const generation = this.session.generation;
      dispatchRuntimeEvent(
        this.doc,
        this.session,
        {
          id: createId<'project'>('evt'),
          sessionId: this.session.id,
          generation: this.session.generation,
          sceneId: scene.id,
          sceneTimeMs: this.session.sceneTimeMs,
          feedbackTimeMs: this.session.feedbackTimeMs,
          payload: { kind: 'sceneEnded' },
          depth: 0,
        },
        this.getEventHooks()
      );

      if (this.session.status === 'playing' && this.session.generation === generation) {
        const sceneDoc = this.doc.scenes[scene.id];
        const nextId =
          sceneDoc?.nextSceneId ??
          this.doc.sceneOrder[this.doc.sceneOrder.indexOf(scene.id) + 1];
        if (nextId && this.doc.scenes[nextId]) {
          this.requestNavigation(nextId);
        } else {
          this.finishLesson();
        }
      }
    }
  }

  private processBoundariesAt(timeMs: Ms): void {
    const scene = this.getCompiledScene();
    if (!scene) return;

    // 1. Activate eligible interactive clips at startMs
    for (const item of scene.interactiveItems) {
      if (item.range.endMs === timeMs && item.activity.activation === 'nonBlocking') {
        const run = this.session.activities[item.activityId];
        if (run?.status === 'active') run.status = 'cancelled';
      }
      if (this.testActivity && item.activityId !== this.testActivity) continue;
      if (item.range.startMs === timeMs && !this.activatedClipIds.has(item.clipId)) {
        this.activatedClipIds.add(item.clipId);
        const run = initializeActivityRun(
          item.activity,
          this.session.randomSeed + item.orderIndex,
          this.session.feedbackTimeMs
        );
        this.session.activities[item.activityId] = run;

        if (item.activity.activation === 'blocking' || this.testActivity === item.activityId) {
          this.activeBlockingActivityId = item.activityId;
          this.session.status = 'waitingForActivity';
        }

        dispatchRuntimeEvent(
          this.doc,
          this.session,
          {
            id: createId<'project'>('evt'),
            sessionId: this.session.id,
            generation: this.session.generation,
            sceneId: scene.id,
            sceneTimeMs: timeMs,
            feedbackTimeMs: this.session.feedbackTimeMs,
            payload: { kind: 'activityActivated', activityId: item.activityId },
            activityId: item.activityId,
            activationId: run.activationId,
            attemptId: run.attemptId,
            depth: 0,
          },
          this.getEventHooks()
        );

        if (this.session.status === 'waitingForActivity') {
          return;
        }
      }
    }
  }

  public submitActivityInput(activityId: ActivityId, input: ActivityInput): void {
    if (this.session.status === 'paused' || this.session.status === 'ended') return;
    const activity = this.doc.activities[activityId];
    const run = this.session.activities[activityId];
    if (!activity || !run || activity.sceneId !== this.session.sceneId || run.status !== 'active') return;
    if (this.activeBlockingActivityId && this.activeBlockingActivityId !== activityId) return;
    if (activity.kind === 'interactiveStory' && input.kind === 'chooseStory' &&
      !getEligibleStoryChoices(activity, this.doc, this.session, activity.sceneId).some(choice => choice.id === input.choiceId)) return;


    this.autoNavCount = 0;

    if (input.kind !== 'submit') {
      const nextRun = reduceActivityInput(activity, run, input);
      if (nextRun === run) return;
      this.session.activities[activityId] = nextRun;

      const inputEventKind =
        input.kind === 'placeDraggable'
          ? 'drop'
          : input.kind === 'connectPair'
          ? 'connect'
          : input.kind === 'addStroke'
          ? 'stroke'
          : input.kind === 'countTap' || input.kind === 'countDelta'
          ? 'count'
          : 'tap';

      dispatchRuntimeEvent(
        this.doc,
        this.session,
        {
          id: createId<'project'>('evt'),
          sessionId: this.session.id,
          generation: this.session.generation,
          sceneId: this.session.sceneId,
          sceneTimeMs: this.session.sceneTimeMs,
          feedbackTimeMs: this.session.feedbackTimeMs,
          payload: { kind: 'activityInput', activityId, event: inputEventKind },
          activityId,
          activationId: nextRun.activationId,
          attemptId: nextRun.attemptId,
          objectId: 'objectId' in input ? input.objectId : undefined,
          depth: 0,
        },
        this.getEventHooks()
      );

      // Interactive story commits navigation immediately on choice
      if (activity.kind === 'interactiveStory' && input.kind === 'chooseStory') {
        const choice = activity.config.choices.find((c) => c.id === input.choiceId);
        if (choice) {
          this.validateAndComplete(activity, nextRun, 'objectId' in input ? (input.objectId as ObjectId) : undefined, choice.destinationSceneId);
          return;
        }
      }

      if (activity.submission.mode === 'instant') {
        const shouldAutoValidate = this.shouldAutoValidateOnInstant(activity, nextRun, input);
        if (shouldAutoValidate) {
          this.validateAndComplete(
            activity,
            nextRun,
            'objectId' in input ? (input.objectId as ObjectId) : undefined
          );
        }
      }
    } else {
      this.validateAndComplete(activity, run);
    }
  }

  private shouldAutoValidateOnInstant(activity: Activity, run: ActivityRun, input: ActivityInput): boolean {
    if (activity.kind === 'tapClick') return true;
    if (activity.kind === 'multipleChoice') return activity.config.selection.mode === 'single';
    if (activity.kind === 'counting' && run.kind === 'counting') {
      return run.count >= activity.config.targetCount;
    }
    if (activity.kind === 'puzzle' && run.kind === 'puzzle') {
      return validateActivityRun(activity, run).requiredSatisfied;
    }
    if (activity.kind === 'dragDrop' && input.kind === 'placeDraggable') {
      return validateActivityRun(activity, run).grade !== 'partial';
    }
    if (activity.kind === 'matchPairs' && input.kind === 'connectPair') {
      const res = validateActivityRun(activity, run);
      return res.grade === 'correct' || res.grade === 'incorrect';
    }
    if (activity.kind === 'drawingTracing' && input.kind === 'addStroke') {
      return validateActivityRun(activity, run).requiredSatisfied;
    }
    if (activity.kind === 'coloring' && input.kind === 'colorRegion') {
      return validateActivityRun(activity, run).requiredSatisfied;
    }
    return false;
  }

  private validateAndComplete(
    activity: Activity,
    run: ActivityRun,
    triggerObjectId?: ObjectId,
    storyDestination?: SceneId
  ): void {
    run.status = 'validating';
    run.attempts += 1;

    dispatchRuntimeEvent(
      this.doc,
      this.session,
      {
        id: createId<'project'>('evt'),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: 'answerSubmitted', activityId: activity.id },
        activityId: activity.id,
        activationId: run.activationId,
        attemptId: run.attemptId,
        objectId: triggerObjectId,
        depth: 0,
      },
      this.getEventHooks()
    );

    const validation = validateActivityRun(activity, run);
    run.lastResult = validation.grade;
    if (validation.grade === 'correct') run.correctCount += 1;
    else if (validation.grade === 'incorrect') run.incorrectCount += 1;

    const beforeActionCount = this.activeEventActions.length;

    dispatchRuntimeEvent(
      this.doc,
      this.session,
      {
        id: createId<'project'>('evt'),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: 'validationResult', activityId: activity.id, result: validation.grade },
        activityId: activity.id,
        activationId: run.activationId,
        attemptId: run.attemptId,
        objectId: triggerObjectId,
        depth: 0,
      },
      this.getEventHooks()
    );

    const spawnedActions = this.activeEventActions.slice(beforeActionCount);
    const maxWaitEnd = spawnedActions
      .filter((a) => a.wait === 'all')
      .reduce((m, a) => Math.max(m, a.endAtFeedbackMs), this.session.feedbackTimeMs);

    const canComplete =
      activity.completion.kind === 'submitted' ||
      (activity.completion.kind === 'correct' && (validation.grade === 'correct' || (validation.grade === 'ungraded' && validation.requiredSatisfied))) ||
      (activity.completion.kind === 'allRequired' && validation.requiredSatisfied) ||
      (activity.completion.kind === 'manual' && validation.requiredSatisfied) ||
      (activity.completion.kind === 'condition' && (() => {
        const condition = evaluateCondition(activity.completion.condition,this.doc,this.session);
        return condition.ok && condition.value;
      })());

    if (canComplete) {
      run.status = 'feedback';
      dispatchRuntimeEvent(
        this.doc,
        this.session,
        {
          id: createId<'project'>('evt'),
          sessionId: this.session.id,
          generation: this.session.generation,
          sceneId: this.session.sceneId,
          sceneTimeMs: this.session.sceneTimeMs,
          feedbackTimeMs: this.session.feedbackTimeMs,
          payload: { kind: 'activityCompleted', activityId: activity.id },
          activityId: activity.id,
          activationId: run.activationId,
          attemptId: run.attemptId,
          depth: 0,
        },
        this.getEventHooks()
      );

      const completionWait = this.activeEventActions.slice(beforeActionCount).filter(action => action.wait === 'all')
        .reduce((end, action) => Math.max(end, action.endAtFeedbackMs), maxWaitEnd);
      if (this.activeBlockingActivityId === activity.id && (activity.feedbackBarrier === 'manualContinue' ||
          (activity.feedbackBarrier === 'afterBlockingActions' && completionWait > this.session.feedbackTimeMs))) {
        this.pendingBarrier = {
          activityId: activity.id,
          requiredActionEndMs: completionWait,
          pendingCompletion: activity.feedbackBarrier !== 'manualContinue',
          pendingNavigationSceneId: storyDestination,
        };
      } else {
        run.status = 'completed';
        this.activeBlockingActivityId = null;
        this.session.status = 'playing';
        if (storyDestination) {
          this.requestNavigation(storyDestination);
        }
      }
    } else {
      // Allow retry if configured and attempts remain
      const maxAtt = activity.retries.maximumAttempts;
      if (activity.retries.allowed && (maxAtt === undefined || run.attempts < maxAtt)) {
        run.status = 'active';
        run.attemptId = createId<'activity'>('att');
        if (activity.retries.resetSelection) {
          const reset = initializeActivityRun(activity,this.session.randomSeed,run.startedAtFeedbackMs);
          this.session.activities[activity.id] = { ...reset, activationId:run.activationId, attemptId:run.attemptId,
            attempts:run.attempts,correctCount:run.correctCount,incorrectCount:run.incorrectCount,lastResult:run.lastResult };
        }
      } else {
        run.status = 'completed';
        this.activeBlockingActivityId = null;
        this.session.status = 'playing';
      }
    }
  }

  public tapObject(objectId: ObjectId): void {
    if (this.session.status === 'paused' || this.session.status === 'ended') return;
    this.autoNavCount = 0;

    dispatchRuntimeEvent(
      this.doc,
      this.session,
      {
        id: createId<'project'>('evt'),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: 'objectTapped', objectId },
        objectId,
        depth: 0,
      },
      this.getEventHooks()
    );

    const owner = this.activeInputActivityId;
    if (owner) {
      const act = this.doc.activities[owner];
      if (act?.kind === 'tapClick') {
        this.submitActivityInput(act.id, { kind: 'tapObject', objectId });
      } else if (act?.kind === 'counting') {
        this.submitActivityInput(act.id, { kind: 'countTap', objectId });
      } else if (act?.kind === 'multipleChoice') {
        const opt = act.config.options.find((o) => o.objectId === objectId);
        if (opt) this.submitActivityInput(act.id, { kind: 'selectOption', optionId: opt.id });
      } else if (act?.kind === 'interactiveStory') {
        const ch = act.config.choices.find((c) => c.objectId === objectId);
        if (ch) this.submitActivityInput(act.id, { kind: 'chooseStory', choiceId: ch.id });
      }
    }
  }

  public evaluateVisuals(): Partial<Record<ObjectId, EvaluatedObjectState>> {
    return evaluateSceneVisualState(
      this.doc,
      this.session.sceneId,
      this.session.sceneTimeMs,
      this.session.feedbackTimeMs,
      this.activeEventActions
    );
  }
}
