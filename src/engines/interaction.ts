import { createId } from '../domain/ids';
import type {
  AcceptedAnswer,
  Activity,
  ActivityRun,
  ActivityRunBase,
  Ms,
  ObjectId,
  Pair,
  Point,
  ProjectDocument,
  RuntimeSession,
  SceneId,
  StudentStroke,
} from '../domain/models';
import { evaluateCondition } from './data';
import { getRequiredSelectMultipleCount, getTapMode } from './tapClick';

export type ActivityInput =
  | { kind: 'tapObject'; objectId: ObjectId }
  | { kind: 'selectOption'; optionId: string }
  | { kind: 'placeDraggable'; draggableId: ObjectId; targetId: ObjectId }
  | { kind: 'removePlacement'; draggableId: ObjectId }
  | { kind: 'connectPair'; sourceId: ObjectId; targetId: ObjectId }
  | { kind: 'removePair'; sourceId: ObjectId; targetId: ObjectId }
  | { kind: 'reorderItem'; fromIndex: number; toIndex: number }
  | { kind: 'setBlank'; blankId: string; value: string }
  | { kind: 'countTap'; objectId: ObjectId }
  | { kind: 'countDelta'; delta: number }
  | { kind: 'addStroke'; stroke: StudentStroke }
  | { kind: 'clearStrokes' }
  | { kind: 'colorRegion'; regionId: string; color: string }
  | { kind: 'voicePhase'; phase: 'ready' | 'listening' | 'processing' | 'failed' | 'finished'; transcript?: string; errorReason?: string }
  | { kind: 'placePuzzlePiece'; objectId: ObjectId; position: Point; rotationDeg: number }
  | { kind: 'chooseStory'; choiceId: string }
  | { kind: 'submit' };

export interface ValidationResult {
  grade: 'correct' | 'incorrect' | 'partial' | 'ungraded';
  requiredSatisfied: boolean;
  reasonCode?: string;
}

export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  let s = seed || 1;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = arr[i]!;
    arr[i] = arr[j]!;
    arr[j] = tmp;
  }
  return arr;
}

export function normalizeTextForComparison(
  raw: string,
  opts: { caseSensitive?: boolean; ignoreWhitespace?: boolean; normalizeUnicode?: boolean; language?: string }
): string {
  let s = opts.normalizeUnicode !== false ? raw.normalize('NFC') : raw;
  if (opts.ignoreWhitespace) {
    s = s.trim().replace(/\s+/g, ' ');
  } else {
    s = s.trim();
  }
  if (!opts.caseSensitive) {
    s = s.toLocaleLowerCase(opts.language || undefined);
    if (opts.normalizeUnicode !== false) s = s.normalize('NFC');
  }
  return s;
}

export function parseStrictNumeric(raw: string): number | null {
  const trimmed = raw.trim();
  if (!/^-?[0-9]+(?:\.[0-9]+)?$/u.test(trimmed)) return null;
  const val = Number(trimmed);
  if (!Number.isFinite(val)) return null;
  return val;
}

export function matchesAcceptedAnswer(
  raw: string,
  accepted: AcceptedAnswer[],
  opts: { caseSensitive?: boolean; ignoreWhitespace?: boolean; normalizeUnicode?: boolean; language?: string }
): boolean {
  for (const ans of accepted) {
    if (ans.kind === 'number') {
      const parsed = parseStrictNumeric(raw);
      if (parsed !== null && Math.abs(parsed - ans.value) <= ans.tolerance) return true;
    } else {
      const normIn = normalizeTextForComparison(raw, opts);
      const normExp = normalizeTextForComparison(ans.value, opts);
      if (normIn === normExp) return true;
    }
  }
  return false;
}

export function circularAngleDistanceDeg(a: number, b: number): number {
  const normA = ((a % 360) + 360) % 360;
  const normB = ((b % 360) + 360) % 360;
  const diff = Math.abs(normA - normB);
  return Math.min(diff, 360 - diff);
}

export function initializeActivityRun(
  activity: Activity,
  seed: number,
  feedbackTimeMs: Ms
): ActivityRun {
  const base: ActivityRunBase = {
    activityId: activity.id,
    activationId: createId<'activity'>('actv'),
    attemptId: createId<'activity'>('att'),
    status: 'active',
    attempts: 0,
    correctCount: 0,
    incorrectCount: 0,
    enabledObjectIds: [...activity.questionObjectIds],
    startedAtFeedbackMs: feedbackTimeMs,
  };

  switch (activity.kind) {
    case 'tapClick':
      return {
        ...base,
        kind: 'tapClick',
        selectedIds: [],
        tapHistory: [],
        exploredIds: [],
        revealedIds: [],
        acceptedOrder: [],
        tentativeOrder: [],
        failureCount: 0,
        beforeExecuted: false,
        completedExecuted: false,
      };
    case 'multipleChoice': {
      const ids = activity.config.options.map((o) => o.id);
      return {
        ...base,
        kind: 'multipleChoice',
        selectedOptionIds: [],
        optionOrder: activity.config.shuffle ? seededShuffle(ids, seed) : ids,
      };
    }
    case 'dragDrop':
      return { ...base, kind: 'dragDrop', placements: [] };
    case 'matchPairs':
      return { ...base, kind: 'matchPairs', connections: [] };
    case 'arrangeOrder':
      return {
        ...base,
        kind: 'arrangeOrder',
        currentOrder: activity.config.shuffle
          ? seededShuffle(activity.config.itemIds, seed)
          : [...activity.config.itemIds],
      };
    case 'fillBlanks':
      return { ...base, kind: 'fillBlanks', responses: {} };
    case 'counting':
      return { ...base, kind: 'counting', count: 0, countedIds: [] };
    case 'drawingTracing':
      return { ...base, kind: 'drawingTracing', strokes: [], coverage: 0, accuracy: 0 };
    case 'coloring':
      return { ...base, kind: 'coloring', regionColors: {} };
    case 'voiceAnswer':
      return { ...base, kind: 'voiceAnswer', phase: 'ready' };
    case 'puzzle':
      return {
        ...base,
        kind: 'puzzle',
        placements: activity.config.pieces.map((p, idx) => ({
          objectId: p.objectId,
          position: activity.config.shuffle
            ? { x: 240 + (idx % 4) * 220, y: 740 }
            : { x: p.targetPosition.x - 160, y: p.targetPosition.y },
          rotationDeg: 0,
          locked: false,
        })),
      };
    case 'interactiveStory':
      return { ...base, kind: 'interactiveStory', selectedChoiceIds: [] };
  }
}

function computeTracingMetrics(
  strokes: StudentStroke[],
  refStrokes: { segments: { command: { kind: string; to?: Point } }[] }[],
  tolerancePx: number
): { coverage: number; accuracy: number } {
  const refPoints: Point[] = [];
  for (const rs of refStrokes) {
    for (const seg of rs.segments) {
      if (seg.command.to) refPoints.push(seg.command.to);
    }
  }
  const allStudentPts = strokes.flatMap((s) => s.points);
  if (refPoints.length === 0 || allStudentPts.length === 0) {
    return { coverage: 0, accuracy: 0 };
  }

  let coveredCount = 0;
  for (const rp of refPoints) {
    const hit = allStudentPts.some((sp) => Math.hypot(sp.x - rp.x, sp.y - rp.y) <= tolerancePx * 2);
    if (hit) coveredCount++;
  }

  let insideCount = 0;
  for (const sp of allStudentPts) {
    const near = refPoints.some((rp) => Math.hypot(sp.x - rp.x, sp.y - rp.y) <= tolerancePx * 2);
    if (near) insideCount++;
  }

  return {
    coverage: coveredCount / refPoints.length,
    accuracy: insideCount / allStudentPts.length,
  };
}

export function reduceActivityInput(
  activity: Activity,
  run: ActivityRun,
  input: ActivityInput
): ActivityRun {
  if (run.status !== 'active' && run.status !== 'feedback') return run;

  if (activity.kind === 'tapClick' && run.kind === 'tapClick' && input.kind === 'tapObject') {
    if (!activity.config.objectIds.includes(input.objectId)) return run;
    const mode = getTapMode(activity.config);

    if (mode === 'explore') {
      const repeat = activity.config.repeatVisits ?? true;
      if (!repeat && run.exploredIds.includes(input.objectId)) return run;
      const tapHistory = [...run.tapHistory, input.objectId];
      const exploredIds = run.exploredIds.includes(input.objectId)
        ? run.exploredIds
        : [...run.exploredIds, input.objectId];
      return { ...run, tapHistory, exploredIds, lastAnswer: input.objectId };
    }

    if (mode === 'reveal') {
      const repeat = activity.config.repeatVisits ?? false;
      const prevRevealed = run.revealedIds ?? [];
      if (!repeat && prevRevealed.includes(input.objectId)) return run;
      const tapHistory = [...run.tapHistory, input.objectId];
      const revealedIds = prevRevealed.includes(input.objectId)
        ? prevRevealed
        : [...prevRevealed, input.objectId];
      return { ...run, tapHistory, revealedIds, lastAnswer: input.objectId };
    }

    if (mode === 'tapInOrder') {
      const order =
        activity.config.validation.kind === 'sequence'
          ? activity.config.validation.objectIds
          : activity.config.objectIds;
      const accepted = [...(run.acceptedOrder ?? [])];
      const expectedNext = order[accepted.length];
      const tapHistory = [...run.tapHistory, input.objectId];
      if (expectedNext && input.objectId === expectedNext) {
        accepted.push(input.objectId);
        return {
          ...run,
          tapHistory,
          acceptedOrder: accepted,
          lastResult: accepted.length === order.length ? 'correct' : 'partial',
          lastAnswer: input.objectId,
        };
      }
      return {
        ...run,
        tapHistory,
        failureCount: (run.failureCount ?? 0) + 1,
        lastResult: 'incorrect',
        lastAnswer: input.objectId,
      };
    }

    if (mode === 'trigger') {
      const tapHistory = [...run.tapHistory, input.objectId];
      const exploredIds = run.exploredIds.includes(input.objectId)
        ? run.exploredIds
        : [...run.exploredIds, input.objectId];
      return { ...run, tapHistory, exploredIds, lastAnswer: input.objectId };
    }

    const tapHistory = [...run.tapHistory, input.objectId];
    const exploredIds = run.exploredIds.includes(input.objectId)
      ? run.exploredIds
      : [...run.exploredIds, input.objectId];

    let selectedIds = [...run.selectedIds];
    if (mode === 'selectOne' || activity.config.selection.mode === 'single') {
      selectedIds =
        activity.config.selection.allowDeselect && selectedIds.includes(input.objectId)
          ? []
          : [input.objectId];
    } else if (mode === 'selectMultiple' || activity.config.selection.mode === 'multiple') {
      if (selectedIds.includes(input.objectId)) {
        selectedIds = selectedIds.filter((id) => id !== input.objectId);
      } else {
        const reqCount = getRequiredSelectMultipleCount(activity.config);
        const limit = reqCount > 0 ? reqCount : activity.config.selection.limit;
        if (!limit || selectedIds.length < limit) {
          selectedIds.push(input.objectId);
        }
      }
    }
    return { ...run, selectedIds, tapHistory, exploredIds, lastAnswer: input.objectId };
  }

  if (activity.kind === 'multipleChoice' && run.kind === 'multipleChoice' && input.kind === 'selectOption') {
    const valid = activity.config.options.some((o) => o.id === input.optionId);
    if (!valid) return run;
    let selectedOptionIds = [...run.selectedOptionIds];
    if (activity.config.selection.mode === 'single') {
      selectedOptionIds =
        activity.config.selection.allowDeselect && selectedOptionIds.includes(input.optionId)
          ? []
          : [input.optionId];
    } else {
      if (selectedOptionIds.includes(input.optionId) && activity.config.selection.allowDeselect) {
        selectedOptionIds = selectedOptionIds.filter((id) => id !== input.optionId);
      } else if (!selectedOptionIds.includes(input.optionId)) {
        const limit = activity.config.selection.limit;
        if (!limit || selectedOptionIds.length < limit) selectedOptionIds.push(input.optionId);
      }
    }
    return { ...run, selectedOptionIds, lastAnswer: input.optionId };
  }

  if (activity.kind === 'dragDrop' && run.kind === 'dragDrop') {
    if (input.kind === 'placeDraggable') {
      if (!activity.config.draggableIds.includes(input.draggableId)) return run;
      const target = activity.config.targets.find((t) => t.objectId === input.targetId);
      if (!target) return run;
      const existingOnTarget = run.placements.filter((p) => p.targetId === input.targetId);
      if (target.capacity !== undefined && existingOnTarget.length >= target.capacity) {
        return run;
      }
      const filtered = run.placements.filter((p) => p.sourceId !== input.draggableId);
      return {
        ...run,
        placements: [...filtered, { sourceId: input.draggableId, targetId: input.targetId }],
        lastAnswer: `${input.draggableId}->${input.targetId}`,
      };
    }
    if (input.kind === 'removePlacement') {
      return {
        ...run,
        placements: run.placements.filter((p) => p.sourceId !== input.draggableId),
      };
    }
  }

  if (activity.kind === 'matchPairs' && run.kind === 'matchPairs') {
    if (input.kind === 'connectPair') {
      if (!activity.config.sourceIds.includes(input.sourceId) || !activity.config.targetIds.includes(input.targetId)) return run;
      const exists = run.connections.some(
        (c) => c.sourceId === input.sourceId && c.targetId === input.targetId
      );
      if (exists) return run;
      let next = [...run.connections];
      if (!activity.config.allowMultiplePerSource) {
        next = next.filter((c) => c.sourceId !== input.sourceId);
      }
      if (!activity.config.allowMultiplePerTarget) {
        next = next.filter((c) => c.targetId !== input.targetId);
      }
      next.push({ sourceId: input.sourceId, targetId: input.targetId });
      return { ...run, connections: next };
    }
    if (input.kind === 'removePair' && activity.config.allowRemove) {
      return {
        ...run,
        connections: run.connections.filter(
          (c) => !(c.sourceId === input.sourceId && c.targetId === input.targetId)
        ),
      };
    }
  }

  if (activity.kind === 'arrangeOrder' && run.kind === 'arrangeOrder' && input.kind === 'reorderItem') {
    const arr = [...run.currentOrder];
    if (
      input.fromIndex < 0 ||
      input.fromIndex >= arr.length ||
      input.toIndex < 0 ||
      input.toIndex >= arr.length
    ) {
      return run;
    }
    const [moved] = arr.splice(input.fromIndex, 1);
    if (moved) arr.splice(input.toIndex, 0, moved);
    return { ...run, currentOrder: arr };
  }

  if (activity.kind === 'fillBlanks' && run.kind === 'fillBlanks' && input.kind === 'setBlank') {
    return {
      ...run,
      responses: { ...run.responses, [input.blankId]: input.value },
      lastAnswer: input.value,
    };
  }

  if (activity.kind === 'counting' && run.kind === 'counting') {
    if (input.kind === 'countTap') {
      if (!activity.config.countableIds.includes(input.objectId)) return run;
      if (activity.config.preventDuplicates && run.countedIds.includes(input.objectId)) {
        return run;
      }
      const nextCount = run.count + activity.config.step;
      if (activity.config.max !== undefined && nextCount > activity.config.max) return run;
      return {
        ...run,
        count: nextCount,
        countedIds: run.countedIds.includes(input.objectId)
          ? run.countedIds
          : [...run.countedIds, input.objectId],
        lastAnswer: nextCount,
      };
    }
    if (input.kind === 'countDelta') {
      const nextCount = run.count + input.delta;
      if (nextCount < activity.config.min) return run;
      if (activity.config.max !== undefined && nextCount > activity.config.max) return run;
      return { ...run, count: nextCount, lastAnswer: nextCount };
    }
  }

  if (activity.kind === 'drawingTracing' && run.kind === 'drawingTracing') {
    if (input.kind === 'addStroke') {
      const strokes = [...run.strokes, input.stroke];
      const metrics = computeTracingMetrics(
        strokes,
        activity.config.referenceStrokes,
        activity.config.tolerancePx
      );
      return { ...run, strokes, ...metrics };
    }
    if (input.kind === 'clearStrokes') {
      return { ...run, strokes: [], coverage: 0, accuracy: 0 };
    }
  }

  if (activity.kind === 'coloring' && run.kind === 'coloring' && input.kind === 'colorRegion') {
    return {
      ...run,
      regionColors: { ...run.regionColors, [input.regionId]: input.color.toUpperCase() },
      lastAnswer: input.color.toUpperCase(),
    };
  }

  if (activity.kind === 'voiceAnswer' && run.kind === 'voiceAnswer' && input.kind === 'voicePhase') {
    return {
      ...run,
      phase: input.phase,
      transcript: input.transcript ?? run.transcript,
      errorReason: input.errorReason,
      lastAnswer: input.transcript ?? run.lastAnswer,
    };
  }

  if (activity.kind === 'puzzle' && run.kind === 'puzzle' && input.kind === 'placePuzzlePiece') {
    const pieceDef = activity.config.pieces.find((p) => p.objectId === input.objectId);
    if (!pieceDef || run.placements.some(p => p.objectId === input.objectId && p.locked)) return run;
    const dist = Math.hypot(
      input.position.x - pieceDef.targetPosition.x,
      input.position.y - pieceDef.targetPosition.y
    );
    const angleErr = circularAngleDistanceDeg(input.rotationDeg, pieceDef.targetRotationDeg);
    const matched = dist <= activity.config.snapDistance && angleErr <= activity.config.rotationToleranceDeg;
    const finalPos = matched ? { ...pieceDef.targetPosition } : input.position;
    const finalRot = matched ? pieceDef.targetRotationDeg : input.rotationDeg;

    return {
      ...run,
      placements: run.placements.map((pl) =>
        pl.objectId === input.objectId
          ? {
              ...pl,
              position: finalPos,
              rotationDeg: finalRot,
              locked: activity.config.lockCompleted && matched,
            }
          : pl
      ),
    };
  }

  if (activity.kind === 'interactiveStory' && run.kind === 'interactiveStory' && input.kind === 'chooseStory') {
    return {
      ...run,
      selectedChoiceIds: [input.choiceId],
      lastAnswer: input.choiceId,
    };
  }

  return run;
}

export function validateActivityRun(activity: Activity, run: ActivityRun): ValidationResult {
  switch (activity.kind) {
    case 'tapClick': {
      if (run.kind !== 'tapClick') return { grade: 'incorrect', requiredSatisfied: false };
      const mode = getTapMode(activity.config);
      const v = activity.config.validation;

      if (mode === 'trigger') {
        const manual = activity.config.triggerCompletion === 'manual';
        return {
          grade: 'ungraded',
          requiredSatisfied: manual ? false : run.tapHistory.length > 0,
        };
      }

      if (mode === 'explore') {
        const policy = activity.config.exploreCompletion ?? 'allRequired';
        if (policy === 'manual') return { grade: 'ungraded', requiredSatisfied: false };
        if (policy === 'first') return { grade: 'ungraded', requiredSatisfied: run.exploredIds.length >= 1 };
        const req = activity.config.requiredObjectIds ?? [];
        const done = req.length > 0 && req.every((id) => run.exploredIds.includes(id));
        return { grade: 'ungraded', requiredSatisfied: done };
      }

      if (mode === 'reveal') {
        const policy = activity.config.exploreCompletion ?? 'allRequired';
        const revealed = run.revealedIds ?? [];
        if (policy === 'manual') return { grade: 'ungraded', requiredSatisfied: false };
        if (policy === 'first') return { grade: 'ungraded', requiredSatisfied: revealed.length >= 1 };
        const req = activity.config.requiredObjectIds ?? [];
        const done = req.length > 0 && req.every((id) => revealed.includes(id));
        return { grade: 'ungraded', requiredSatisfied: done };
      }

      if (mode === 'tapInOrder' || v.kind === 'sequence') {
        const seq = v.kind === 'sequence' ? v.objectIds : activity.config.objectIds;
        const accepted = run.acceptedOrder ?? run.tapHistory;
        if (run.lastResult === 'incorrect') {
          return { grade: 'incorrect', requiredSatisfied: false };
        }
        if (accepted.length >= seq.length && seq.length > 0) {
          return { grade: 'correct', requiredSatisfied: true };
        }
        return { grade: 'partial', requiredSatisfied: false };
      }

      if (v.kind === 'none') {
        const req = activity.config.requiredObjectIds;
        const done = req ? req.every((id) => run.exploredIds.includes(id)) : true;
        return { grade: 'ungraded', requiredSatisfied: done };
      }
      if (v.kind === 'correctObjects') {
        if (mode === 'selectOne' || v.match === 'any') {
          const ok =
            run.selectedIds.length === 1 && v.correctObjectIds.includes(run.selectedIds[0]!);
          return { grade: ok ? 'correct' : 'incorrect', requiredSatisfied: ok };
        }
        const expected = new Set(v.correctObjectIds);
        const actual = new Set(run.selectedIds);
        if (actual.size < expected.size && run.selectedIds.every((id) => expected.has(id))) {
          return { grade: 'partial', requiredSatisfied: false };
        }
        const hasWrong = run.selectedIds.some((id) => !expected.has(id));
        const allRight = expected.size === actual.size && !hasWrong;
        if (allRight) return { grade: 'correct', requiredSatisfied: true };
        return { grade: 'incorrect', requiredSatisfied: false };
      }
      if (v.kind === 'tapCount') {
        const count = v.unique ? run.exploredIds.length : run.tapHistory.length;
        const ok = count >= v.requiredCount;
        return { grade: ok ? 'correct' : 'incorrect', requiredSatisfied: ok };
      }
      return { grade: 'ungraded', requiredSatisfied: true };
    }

    case 'multipleChoice': {
      if (run.kind !== 'multipleChoice') return { grade: 'incorrect', requiredSatisfied: false };
      if (activity.config.grading.kind === 'ungraded') {
        return { grade: 'ungraded', requiredSatisfied: run.selectedOptionIds.length > 0 };
      }
      const expected = new Set(activity.config.grading.correctOptionIds);
      const actual = new Set(run.selectedOptionIds);
      const hasWrong = run.selectedOptionIds.some((id) => !expected.has(id));
      if (!hasWrong && actual.size === expected.size) {
        return { grade: 'correct', requiredSatisfied: true };
      }
      if (!hasWrong && actual.size > 0 && actual.size < expected.size) {
        return { grade: 'partial', requiredSatisfied: false };
      }
      return { grade: 'incorrect', requiredSatisfied: false };
    }

    case 'dragDrop': {
      if (run.kind !== 'dragDrop') return { grade: 'incorrect', requiredSatisfied: false };
      if (activity.config.grading === 'free') {
        const ok = run.placements.length >= activity.config.requiredPlacements;
        return { grade: ok ? 'ungraded' : 'partial', requiredSatisfied: ok };
      }
      let correctCount = 0;
      let wrongCount = 0;
      for (const pl of run.placements) {
        const target = activity.config.targets.find((t) => t.objectId === pl.targetId);
        if (target && target.acceptedObjectIds.includes(pl.sourceId)) correctCount++;
        else wrongCount++;
      }
      if (wrongCount === 0 && correctCount >= activity.config.requiredPlacements) {
        return { grade: 'correct', requiredSatisfied: true };
      }
      if (wrongCount > 0) return { grade: 'incorrect', requiredSatisfied: false };
      return { grade: 'partial', requiredSatisfied: false };
    }

    case 'matchPairs': {
      if (run.kind !== 'matchPairs') return { grade: 'incorrect', requiredSatisfied: false };
      const isPairCorrect = (p: Pair) =>
        activity.config.correctPairs.some(
          (cp) => cp.sourceId === p.sourceId && cp.targetId === p.targetId
        );
      const wrong = run.connections.some((c) => !isPairCorrect(c));
      if (wrong) return { grade: 'incorrect', requiredSatisfied: false };
      const ok = run.connections.length >= activity.config.requiredPairs;
      return { grade: ok ? 'correct' : 'partial', requiredSatisfied: ok };
    }

    case 'arrangeOrder': {
      if (run.kind !== 'arrangeOrder') return { grade: 'incorrect', requiredSatisfied: false };
      const exp = activity.config.correctOrder;
      const cur = run.currentOrder;
      const exact = exp.length === cur.length && exp.every((id, idx) => cur[idx] === id);
      if (exact) return { grade: 'correct', requiredSatisfied: true };
      const matches = cur.filter((id, idx) => exp[idx] === id).length;
      if (activity.config.partialCorrectness && matches > 0) {
        return { grade: 'partial', requiredSatisfied: false };
      }
      return { grade: 'incorrect', requiredSatisfied: false };
    }

    case 'fillBlanks': {
      if (run.kind !== 'fillBlanks') return { grade: 'incorrect', requiredSatisfied: false };
      if (!activity.config.graded) {
        const allFilled = activity.config.blanks.every((b) => (run.responses[b.id] ?? '').trim().length > 0);
        return { grade: 'ungraded', requiredSatisfied: allFilled };
      }
      let allCorrect = true;
      let anyCorrect = false;
      for (const blank of activity.config.blanks) {
        const resp = run.responses[blank.id] ?? '';
        const ok = matchesAcceptedAnswer(resp, blank.acceptedAnswers, {
          caseSensitive: activity.config.caseSensitive,
          ignoreWhitespace: activity.config.ignoreWhitespace,
          normalizeUnicode: activity.config.normalizeUnicode,
          language: activity.config.language,
        });
        if (ok) anyCorrect = true;
        else allCorrect = false;
      }
      if (allCorrect) return { grade: 'correct', requiredSatisfied: true };
      if (anyCorrect) return { grade: 'partial', requiredSatisfied: false };
      return { grade: 'incorrect', requiredSatisfied: false };
    }

    case 'counting': {
      if (run.kind !== 'counting') return { grade: 'incorrect', requiredSatisfied: false };
      const ok = run.count === activity.config.targetCount;
      return { grade: ok ? 'correct' : 'incorrect', requiredSatisfied: ok };
    }

    case 'drawingTracing': {
      if (run.kind !== 'drawingTracing') return { grade: 'incorrect', requiredSatisfied: false };
      if (activity.config.mode === 'free') {
        return { grade: 'ungraded', requiredSatisfied: run.strokes.length > 0 };
      }
      const covOk = run.coverage >= activity.config.requiredCoverage;
      const accOk =
        activity.config.requiredAccuracy === undefined ||
        run.accuracy >= activity.config.requiredAccuracy;
      const ok = covOk && accOk;
      return { grade: ok ? 'correct' : 'incorrect', requiredSatisfied: ok };
    }

    case 'coloring': {
      if (run.kind !== 'coloring') return { grade: 'incorrect', requiredSatisfied: false };
      if (activity.config.mode === 'free') {
        return { grade: 'ungraded', requiredSatisfied: Object.keys(run.regionColors).length > 0 };
      }
      const allCorrect = activity.config.regions.every((reg) => {
        const c = run.regionColors[reg.id];
        return c ? reg.expectedColors.map((e) => e.toUpperCase()).includes(c.toUpperCase()) : false;
      });
      return { grade: allCorrect ? 'correct' : 'incorrect', requiredSatisfied: allCorrect };
    }

    case 'voiceAnswer': {
      if (run.kind !== 'voiceAnswer') return { grade: 'incorrect', requiredSatisfied: false };
      if (activity.config.grading === 'pronunciation') return { grade: 'ungraded', requiredSatisfied: false, reasonCode: 'assessment-unavailable' };
      if (activity.config.grading === 'ungraded') {
        return { grade: 'ungraded', requiredSatisfied: Boolean(run.transcript?.trim()) };
      }
      const text = run.transcript ?? '';
      if (!text.trim()) return { grade: 'incorrect', requiredSatisfied: false };
      const ok = matchesAcceptedAnswer(text, activity.config.acceptedAnswers, {
        caseSensitive: false,
        ignoreWhitespace: true,
        normalizeUnicode: true,
        language: activity.config.language,
      });
      return { grade: ok ? 'correct' : 'incorrect', requiredSatisfied: ok };
    }

    case 'puzzle': {
      if (run.kind !== 'puzzle') return { grade: 'incorrect', requiredSatisfied: false };
      const allPlaced = activity.config.pieces.every((pieceDef) => {
        const pl = run.placements.find((p) => p.objectId === pieceDef.objectId);
        if (!pl) return false;
        const dist = Math.hypot(
          pl.position.x - pieceDef.targetPosition.x,
          pl.position.y - pieceDef.targetPosition.y
        );
        const ang = circularAngleDistanceDeg(pl.rotationDeg, pieceDef.targetRotationDeg);
        return dist <= activity.config.snapDistance && ang <= activity.config.rotationToleranceDeg;
      });
      return { grade: allPlaced ? 'correct' : 'incorrect', requiredSatisfied: allPlaced };
    }

    case 'interactiveStory': {
      if (run.kind !== 'interactiveStory') return { grade: 'incorrect', requiredSatisfied: false };
      const ok = run.selectedChoiceIds.length > 0;
      return { grade: 'ungraded', requiredSatisfied: ok };
    }
  }
}

export function getEligibleStoryChoices(
  activity: Extract<Activity, { kind: 'interactiveStory' }>,
  doc: ProjectDocument,
  session: RuntimeSession,
  sceneId: SceneId
) {
  const run = session.activities[activity.id];
  const prevSelected = run?.kind === 'interactiveStory' ? run.selectedChoiceIds : [];
  return activity.config.choices.filter((choice) => {
    if (!doc.scenes[choice.destinationSceneId]) return false;
    if (choice.destinationSceneId === sceneId && !activity.config.allowPreviousChoices) return false;
    if (!activity.config.allowPreviousChoices && prevSelected.includes(choice.id)) return false;
    if (choice.condition) {
      const res = evaluateCondition(choice.condition, doc, session);
      if (!res.ok || !res.value) return false;
    }
    return true;
  });
}
