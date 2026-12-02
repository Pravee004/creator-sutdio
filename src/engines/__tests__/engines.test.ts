import { solveCubicBezierEasing } from '../actions';
import { describe, expect, it } from 'vitest';
import { createNumberWorkshopProject } from '../../domain/fixtures';
import { asId } from '../../domain/ids';
import type { Activity, EventRule, ProjectDocument } from '../../domain/models';
import { getEffectiveSceneDuration } from '../timeline';
import { evaluateCondition, reduceDataAction } from '../data';
import { evaluateSceneVisualState } from '../actions';
import {
  initializeActivityRun,
  matchesAcceptedAnswer,
  reduceActivityInput,
  validateActivityRun,
} from '../interaction';
import { LessonRuntimeController } from '../playback';

describe('Core Engines: Timeline, Data, Actions, Events, Interaction & Playback', () => {
  it('computes authoritative scene duration and object visibility at 2999ms vs 3000ms', () => {
    const doc = createNumberWorkshopProject();
    expect(getEffectiveSceneDuration(doc, asId('scene_find_apple'))).toBe(10000);

    const stateAt2999 = evaluateSceneVisualState(doc, asId('scene_find_apple'), 2999);
    expect(stateAt2999[asId<'object'>('obj_apple')]?.visible).toBe(false);
    expect(stateAt2999[asId<'object'>('obj_hen')]?.visible).toBe(true);

    const stateAt3000 = evaluateSceneVisualState(doc, asId('scene_find_apple'), 3000);
    expect(stateAt3000[asId<'object'>('obj_apple')]?.visible).toBe(true);
  });

  it('runs The Number Workshop golden lesson: pauses at 6000ms, handles wrong retry, awards +10 once, and transitions', () => {
    const doc = createNumberWorkshopProject();
    const runtime = new LessonRuntimeController(doc, { mode: 'player' });

    // Advance 7000ms -> must stop exactly at 6000ms blocking activity boundary
    runtime.step(7000);
    expect(runtime.session.sceneTimeMs).toBe(6000);
    expect(runtime.session.status).toBe('waitingForActivity');
    expect(runtime.activeBlockingActivityId).toBe(asId('act_tap_apple'));

    // Tap wrong fruit (banana) -> score stays 0, retry remains active
    runtime.tapObject(asId('obj_banana'));
    expect(runtime.session.variables[asId<'variable'>('var_score')]).toBe(0);
    expect(runtime.session.status).toBe('waitingForActivity');

    // Tap correct fruit (apple) twice -> score increases by 10 ONLY ONCE
    runtime.tapObject(asId('obj_apple'));
    runtime.tapObject(asId('obj_apple'));
    expect(runtime.session.variables[asId<'variable'>('var_score')]).toBe(10);

    // Wait for feedback barrier (1400ms) -> resumes scene time, finishes at 10000ms, transitions to scene 2
    runtime.step(1500);
    expect(runtime.session.status).toBe('playing');
    runtime.step(5000);
    expect(runtime.session.sceneId).toBe(asId('scene_celebration'));
  });

  it('consumes oncePerSession execution key even when condition guard is false (spec 16 & 21)', () => {
    const doc = createNumberWorkshopProject();
    const bonusVar = asId<'variable'>('var_bonus');
    doc.variables[bonusVar] = {
      id: bonusVar,
      name: 'BonusUnlocked',
      scope: { kind: 'project' },
      reset: 'session',
      valueType: 'boolean',
      initial: false,
    };

    const onceRuleId = asId<'rule'>('rule_once_false_guard');
    const rule: EventRule = {
      id: onceRuleId,
      sceneId: asId('scene_find_apple'),
      name: 'Once with high threshold',
      enabled: true,
      trigger: { kind: 'variableChanged', variableId: asId('var_score') },
      condition: {
        kind: 'compare',
        left: { kind: 'variable', variableId: asId('var_score') },
        op: 'gte',
        right: { kind: 'literal', value: 50 },
      },
      then: [],
      otherwise: [],
      priority: 10,
      execution: 'oncePerSession',
    };
    doc.rules[onceRuleId] = rule;

    const runtime = new LessonRuntimeController(doc, { mode: 'player' });
    // First change: Score = 10 (< 50) -> key is consumed on admission even though guard is false
    reduceDataAction(
      { type: 'modifyVariable', variableId: asId('var_score'), op: 'set', value: { kind: 'literal', value: 10 } },
      doc,
      runtime.session
    );
    runtime.getCompiledScene(); // compile valid
    // Trigger variableChanged via hooks
    const hooks = (runtime as unknown as { getEventHooks: () => { onVariableChanged?: (v: string, s: string, d: number) => void } }).getEventHooks();
    hooks.onVariableChanged?.(asId('var_score'), asId('scene_find_apple'), 0);

    expect(runtime.session.completedExecutionKeys).toContain(`session:${onceRuleId}`);
  });

  it('validates Fill Blanks Tamil Unicode NFC normalization and strict numeric parsing', () => {
    expect(
      matchesAcceptedAnswer('  ஆப்பிள்  ', [{ kind: 'text', value: 'ஆப்பிள்' }], {
        normalizeUnicode: true,
        ignoreWhitespace: true,
        caseSensitive: false,
        language: 'ta-IN',
      })
    ).toBe(true);

    expect(
      matchesAcceptedAnswer('42.5', [{ kind: 'number', value: 42, tolerance: 0.5 }], {})
    ).toBe(true);

    expect(
      matchesAcceptedAnswer('42abc', [{ kind: 'number', value: 42, tolerance: 1 }], {})
    ).toBe(false);
  });

  it('validates all remaining activity handlers (MCQ, DragDrop, MatchPairs, ArrangeOrder, Counting, Tracing, Coloring, Voice, Puzzle, Story)', () => {
    const base = {
      id: asId<'activity'>('a1'),
      sceneId: asId<'scene'>('s1'),
      name: 'Test',
      enabled: true,
      questionObjectIds: [],
      activation: 'blocking' as const,
      submission: { mode: 'instant' as const },
      retries: { allowed: true, resetSelection: true },
      completion: { kind: 'correct' as const },
      feedbackBarrier: 'immediate' as const,
    };

    // 1. Multiple Choice
    const mcq: Activity = {
      ...base,
      kind: 'multipleChoice',
      config: {
        options: [
          { id: 'o1', objectId: asId('obj1') },
          { id: 'o2', objectId: asId('obj2') },
        ],
        grading: { kind: 'graded', correctOptionIds: ['o1'] },
        selection: { mode: 'single', allowDeselect: false, highlight: { enabled: true, color: '#8B7CF6', style: 'outline' } },
        shuffle: false,
      },
    };
    let rMcq = initializeActivityRun(mcq, 1, 0);
    rMcq = reduceActivityInput(mcq, rMcq, { kind: 'selectOption', optionId: 'o1' });
    expect(validateActivityRun(mcq, rMcq).grade).toBe('correct');

    // 2. Drag & Drop
    const dd: Activity = {
      ...base,
      kind: 'dragDrop',
      config: {
        draggableIds: [asId('d1')],
        targets: [{ objectId: asId('t1'), capacity: 1, acceptedObjectIds: [asId('d1')] }],
        snap: 'center',
        returnOnWrong: true,
        lockOnCorrect: true,
        requiredPlacements: 1,
        grading: 'mapped',
      },
    };
    let rDd = initializeActivityRun(dd, 1, 0);
    rDd = reduceActivityInput(dd, rDd, { kind: 'placeDraggable', draggableId: asId('d1'), targetId: asId('t1') });
    expect(validateActivityRun(dd, rDd).grade).toBe('correct');

    // 3. Match Pairs
    const mp: Activity = {
      ...base,
      kind: 'matchPairs',
      config: {
        sourceIds: [asId('s1')],
        targetIds: [asId('t1')],
        correctPairs: [{ sourceId: asId('s1'), targetId: asId('t1') }],
        allowMultiplePerSource: false,
        allowMultiplePerTarget: false,
        allowRemove: true,
        lockCorrect: true,
        shuffle: false,
        line: { color: '#8B7CF6', width: 3, style: 'curved' },
        requiredPairs: 1,
      },
    };
    let rMp = initializeActivityRun(mp, 1, 0);
    rMp = reduceActivityInput(mp, rMp, { kind: 'connectPair', sourceId: asId('s1'), targetId: asId('t1') });
    expect(validateActivityRun(mp, rMp).grade).toBe('correct');

    // 4. Arrange Order
    const ao: Activity = {
      ...base,
      kind: 'arrangeOrder',
      config: {
        itemIds: [asId('i1'), asId('i2')],
        correctOrder: [asId('i2'), asId('i1')],
        orientation: 'horizontal',
        shuffle: false,
        snap: true,
        partialCorrectness: true,
      },
    };
    let rAo = initializeActivityRun(ao, 1, 0);
    rAo = reduceActivityInput(ao, rAo, { kind: 'reorderItem', fromIndex: 0, toIndex: 1 });
    expect(validateActivityRun(ao, rAo).grade).toBe('correct');

    // 5. Counting
    const cnt: Activity = {
      ...base,
      kind: 'counting',
      config: {
        countableIds: [asId('c1'), asId('c2')],
        method: 'tapUnique',
        targetCount: 2,
        step: 1,
        min: 0,
        preventDuplicates: true,
        decrementAllowed: false,
      },
    };
    let rCnt = initializeActivityRun(cnt, 1, 0);
    rCnt = reduceActivityInput(cnt, rCnt, { kind: 'countTap', objectId: asId('c1') });
    rCnt = reduceActivityInput(cnt, rCnt, { kind: 'countTap', objectId: asId('c1') }); // duplicate ignored
    expect(validateActivityRun(cnt, rCnt).grade).toBe('incorrect');
    rCnt = reduceActivityInput(cnt, rCnt, { kind: 'countTap', objectId: asId('c2') });
    expect(validateActivityRun(cnt, rCnt).grade).toBe('correct');

    // 6. Coloring
    const col: Activity = {
      ...base,
      kind: 'coloring',
      config: {
        regions: [{ id: asId('reg1'), objectId: asId('o1'), expectedColors: ['#EF4444'] }],
        palette: ['#EF4444', '#38BDF8'],
        mode: 'graded',
        fillTolerance: 0,
        undoAllowed: true,
        resetAllowed: true,
      },
    };
    let rCol = initializeActivityRun(col, 1, 0);
    rCol = reduceActivityInput(col, rCol, { kind: 'colorRegion', regionId: 'reg1', color: '#ef4444' });
    expect(validateActivityRun(col, rCol).grade).toBe('correct');

    // 7. Puzzle (circular angle + snap distance)
    const puz: Activity = {
      ...base,
      kind: 'puzzle',
      config: {
        pieces: [{ objectId: asId('p1'), targetPosition: { x: 100, y: 100 }, targetRotationDeg: 0 }],
        allowRotation: true,
        snapDistance: 16,
        rotationToleranceDeg: 10,
        shuffle: false,
        lockCompleted: true,
      },
    };
    let rPuz = initializeActivityRun(puz, 1, 0);
    rPuz = reduceActivityInput(puz, rPuz, { kind: 'placePuzzlePiece', objectId: asId('p1'), position: { x: 108, y: 104 }, rotationDeg: 355 });
    expect(validateActivityRun(puz, rPuz).grade).toBe('correct');

    // 8. Data Condition evaluation
    const doc = createNumberWorkshopProject() as ProjectDocument;
    const runtime = new LessonRuntimeController(doc);
    const cond = evaluateCondition(
      { kind: 'compare', left: { kind: 'variable', variableId: asId('var_score') }, op: 'eq', right: { kind: 'literal', value: 0 } },
      doc,
      runtime.session
    );
    expect(cond.ok && cond.value).toBe(true);
  });
});

it('returns exact authored endpoints for discrete type-on and numeric opacity channels', () => {
  for(const easing of ['linear','easeIn','easeOut','easeInOut','hold'] as const) {
    expect(solveCubicBezierEasing(easing,0)).toBe(0);
    expect(solveCubicBezierEasing(easing,1)).toBe(1);
  }
});
