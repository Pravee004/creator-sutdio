import type {
  ActivityRun,
  BuiltInKey,
  Condition,
  DataActionSpec,
  ListId,
  ProjectDocument,
  RuntimeSession,
  Scalar,
  TimerId,
  ValueRef,
  VariableId,
} from '../domain/models';

export type DataFailure =
  | 'missing-reference'
  | 'out-of-scope'
  | 'unavailable'
  | 'type-mismatch'
  | 'invalid-number'
  | 'division-by-zero'
  | 'invalid-index'
  | 'limit-exceeded'
  | 'unsupported-operation';

export type DataResult<T> = { ok: true; value: T } | { ok: false; code: DataFailure; message: string };

export interface MutationOutcome {
  changed: boolean;
  dataId: VariableId | ListId | TimerId;
  previous: unknown;
  next: unknown;
  numericDelta?: number;
  reason?: 'same-value' | 'duplicate-item' | 'missing-item';
}

const MAX_CONDITION_DEPTH = 12;
const MAX_LIST_ITEMS = 1000;

export function readBuiltInActivityValue(run: ActivityRun | undefined, key: BuiltInKey): DataResult<Scalar> {
  if (!run) {
    return { ok: false, code: 'unavailable', message: `Activity run not initialized for built-in key ${key}` };
  }
  switch (key) {
    case 'attempts':
      return { ok: true, value: run.attempts };
    case 'correctCount':
      return { ok: true, value: run.correctCount };
    case 'incorrectCount':
      return { ok: true, value: run.incorrectCount };
    case 'completed':
      return { ok: true, value: run.status === 'completed' };
    case 'lastAnswer':
      return run.lastAnswer !== undefined
        ? { ok: true, value: run.lastAnswer }
        : { ok: false, code: 'unavailable', message: 'No answer recorded yet' };
    case 'selectedCount':
      if (run.kind === 'tapClick') return { ok: true, value: run.selectedIds.length };
      if (run.kind === 'multipleChoice') return { ok: true, value: run.selectedOptionIds.length };
      return { ok: true, value: 0 };
    case 'count':
      if (run.kind === 'counting') return { ok: true, value: run.count };
      if (run.kind === 'tapClick') return { ok: true, value: run.tapHistory.length };
      return { ok: true, value: 0 };
    case 'progress':
      if (run.kind === 'drawingTracing') return { ok: true, value: Math.round(run.coverage * 100) };
      return { ok: true, value: run.status === 'completed' ? 100 : 0 };
    case 'accuracy':
      if (run.kind === 'drawingTracing') return { ok: true, value: Math.round(run.accuracy * 100) };
      return { ok: true, value: run.attempts > 0 ? Math.round((run.correctCount / run.attempts) * 100) : 0 };
    case 'elapsedMs':
      return { ok: true, value: 0 };
  }
}

export function readValueRef(
  ref: ValueRef,
  doc: ProjectDocument,
  session: RuntimeSession
): DataResult<Scalar | Scalar[]> {
  switch (ref.kind) {
    case 'literal':
      return { ok: true, value: ref.value };
    case 'variable': {
      const def = doc.variables[ref.variableId];
      if (!def) return { ok: false, code: 'missing-reference', message: `Variable ${ref.variableId} missing` };
      const val = session.variables[ref.variableId] ?? def.initial;
      return { ok: true, value: val };
    }
    case 'list': {
      const def = doc.lists[ref.listId];
      if (!def) return { ok: false, code: 'missing-reference', message: `List ${ref.listId} missing` };
      const items = session.lists[ref.listId] ?? def.initial;
      return { ok: true, value: ref.read === 'length' ? items.length : items };
    }
    case 'timer': {
      const def = doc.timers[ref.timerId];
      if (!def) return { ok: false, code: 'missing-reference', message: `Timer ${ref.timerId} missing` };
      const run = session.timers[ref.timerId] ?? { running: false, elapsedMs: 0 };
      if (ref.read === 'running') return { ok: true, value: run.running };
      if (ref.read === 'elapsed') return { ok: true, value: run.elapsedMs };
      const target = def.endMs ?? def.initialMs;
      return { ok: true, value: Math.max(0, target - run.elapsedMs) };
    }
    case 'builtIn': {
      return readBuiltInActivityValue(session.activities[ref.activityId], ref.key);
    }
  }
}

export function evaluateCondition(
  condition: Condition,
  doc: ProjectDocument,
  session: RuntimeSession,
  depth = 0
): DataResult<boolean> {
  if (depth > MAX_CONDITION_DEPTH) {
    return { ok: false, code: 'limit-exceeded', message: 'Condition nesting exceeds limit' };
  }

  switch (condition.kind) {
    case 'not': {
      const res = evaluateCondition(condition.child, doc, session, depth + 1);
      if (!res.ok) return res;
      return { ok: true, value: !res.value };
    }
    case 'all': {
      if (condition.children.length === 0) {
        return { ok: false, code: 'unsupported-operation', message: 'Empty ALL condition group' };
      }
      for (const child of condition.children) {
        const res = evaluateCondition(child, doc, session, depth + 1);
        if (!res.ok) return res;
        if (!res.value) return { ok: true, value: false };
      }
      return { ok: true, value: true };
    }
    case 'any': {
      if (condition.children.length === 0) {
        return { ok: false, code: 'unsupported-operation', message: 'Empty ANY condition group' };
      }
      for (const child of condition.children) {
        const res = evaluateCondition(child, doc, session, depth + 1);
        if (!res.ok) return res;
        if (res.value) return { ok: true, value: true };
      }
      return { ok: true, value: false };
    }
    case 'compare': {
      const leftRes = readValueRef(condition.left, doc, session);
      if (!leftRes.ok) return leftRes;
      const rightRes = readValueRef(condition.right, doc, session);
      if (!rightRes.ok) return rightRes;

      const l = leftRes.value;
      const r = rightRes.value;

      if (condition.op === 'contains') {
        if (Array.isArray(l)) {
          return { ok: true, value: l.includes(r as Scalar) };
        }
        if (typeof l === 'string' && typeof r === 'string') {
          return { ok: true, value: l.includes(r) };
        }
        return { ok: false, code: 'type-mismatch', message: 'contains requires list or string' };
      }

      if (typeof l !== typeof r) {
        return { ok: false, code: 'type-mismatch', message: `Cannot compare ${typeof l} with ${typeof r}` };
      }

      switch (condition.op) {
        case 'eq':
          return { ok: true, value: l === r };
        case 'neq':
          return { ok: true, value: l !== r };
        case 'gt':
          return typeof l === 'number' && typeof r === 'number'
            ? { ok: true, value: l > r }
            : { ok: false, code: 'type-mismatch', message: 'gt requires numbers' };
        case 'gte':
          return typeof l === 'number' && typeof r === 'number'
            ? { ok: true, value: l >= r }
            : { ok: false, code: 'type-mismatch', message: 'gte requires numbers' };
        case 'lt':
          return typeof l === 'number' && typeof r === 'number'
            ? { ok: true, value: l < r }
            : { ok: false, code: 'type-mismatch', message: 'lt requires numbers' };
        case 'lte':
          return typeof l === 'number' && typeof r === 'number'
            ? { ok: true, value: l <= r }
            : { ok: false, code: 'type-mismatch', message: 'lte requires numbers' };
      }
    }
  }
}

export function reduceDataAction(
  spec: DataActionSpec,
  doc: ProjectDocument,
  session: RuntimeSession
): DataResult<MutationOutcome> {
  switch (spec.type) {
    case 'modifyVariable': {
      const def = doc.variables[spec.variableId];
      if (!def) return { ok: false, code: 'missing-reference', message: `Variable ${spec.variableId} not found` };
      const prev = session.variables[spec.variableId] ?? def.initial;
      const valRes = readValueRef(spec.value, doc, session);
      if (!valRes.ok) return valRes;
      const operand = valRes.value;

      if (spec.op === 'set') {
        if (typeof operand !== typeof def.initial) {
          return { ok: false, code: 'type-mismatch', message: 'Operand type mismatch' };
        }
        let next = operand as Scalar;
        if (def.valueType === 'number' && typeof next === 'number') {
          if (!Number.isFinite(next)) return { ok: false, code: 'invalid-number', message: 'Non-finite number' };
          if (def.min !== undefined) next = Math.max(def.min, next);
          if (def.max !== undefined) next = Math.min(def.max, next);
        }
        session.variables[spec.variableId] = next;
        return {
          ok: true,
          value: {
            changed: prev !== next,
            dataId: spec.variableId,
            previous: prev,
            next,
            reason: prev === next ? 'same-value' : undefined,
          },
        };
      }

      if (def.valueType !== 'number' || typeof prev !== 'number' || typeof operand !== 'number') {
        return { ok: false, code: 'type-mismatch', message: 'Arithmetic requires number variable and operand' };
      }
      if (!Number.isFinite(operand)) {
        return { ok: false, code: 'invalid-number', message: 'Non-finite operand' };
      }

      let rawNext = prev;
      if (spec.op === 'increase') rawNext = prev + operand;
      else if (spec.op === 'decrease') rawNext = prev - operand;
      else if (spec.op === 'multiply') rawNext = prev * operand;
      else if (spec.op === 'divide') {
        if (operand === 0) return { ok: false, code: 'division-by-zero', message: 'Cannot divide by zero' };
        rawNext = prev / operand;
      }

      if (!Number.isFinite(rawNext) || Math.abs(rawNext) > 1e12) {
        return { ok: false, code: 'invalid-number', message: 'Numeric overflow' };
      }

      let clamped = rawNext;
      if (def.min !== undefined) clamped = Math.max(def.min, clamped);
      if (def.max !== undefined) clamped = Math.min(def.max, clamped);

      session.variables[spec.variableId] = clamped;
      return {
        ok: true,
        value: {
          changed: prev !== clamped,
          dataId: spec.variableId,
          previous: prev,
          next: clamped,
          numericDelta: clamped - prev,
          reason: prev === clamped ? 'same-value' : undefined,
        },
      };
    }

    case 'resetVariable': {
      const def = doc.variables[spec.variableId];
      if (!def) return { ok: false, code: 'missing-reference', message: 'Variable not found' };
      const prev = session.variables[spec.variableId] ?? def.initial;
      session.variables[spec.variableId] = def.initial;
      return {
        ok: true,
        value: {
          changed: prev !== def.initial,
          dataId: spec.variableId,
          previous: prev,
          next: def.initial,
          reason: prev === def.initial ? 'same-value' : undefined,
        },
      };
    }

    case 'toggleVariable': {
      const def = doc.variables[spec.variableId];
      if (!def || def.valueType !== 'boolean') {
        return { ok: false, code: 'type-mismatch', message: 'Toggle requires boolean variable' };
      }
      const prev = Boolean(session.variables[spec.variableId] ?? def.initial);
      const next = !prev;
      session.variables[spec.variableId] = next;
      return { ok: true, value: { changed: true, dataId: spec.variableId, previous: prev, next } };
    }

    case 'modifyList': {
      const def = doc.lists[spec.listId];
      if (!def) return { ok: false, code: 'missing-reference', message: 'List not found' };
      const current = [...(session.lists[spec.listId] ?? def.initial)];
      const prev = [...current];

      if (spec.op === 'removeAt') {
        if (spec.index < 0 || spec.index >= current.length) {
          return { ok: false, code: 'invalid-index', message: 'List index out of bounds' };
        }
        current.splice(spec.index, 1);
        session.lists[spec.listId] = current;
        return { ok: true, value: { changed: true, dataId: spec.listId, previous: prev, next: current } };
      }

      const valRes = readValueRef(spec.value, doc, session);
      if (!valRes.ok) return valRes;
      const item = valRes.value as Scalar;

      if (spec.op === 'append') {
        if (!def.allowDuplicates && current.includes(item)) {
          return { ok: true, value: { changed: false, dataId: spec.listId, previous: prev, next: current, reason: 'duplicate-item' } };
        }
        if (current.length >= MAX_LIST_ITEMS) {
          return { ok: false, code: 'limit-exceeded', message: 'List item limit reached' };
        }
        current.push(item);
      } else if (spec.op === 'removeValue') {
        const idx = current.indexOf(item);
        if (idx === -1) {
          return { ok: true, value: { changed: false, dataId: spec.listId, previous: prev, next: current, reason: 'missing-item' } };
        }
        current.splice(idx, 1);
      } else if (spec.op === 'insert') {
        if (spec.index < 0 || spec.index > current.length) {
          return { ok: false, code: 'invalid-index', message: 'Insert index out of bounds' };
        }
        if (!def.allowDuplicates && current.includes(item)) {
          return { ok: true, value: { changed: false, dataId: spec.listId, previous: prev, next: current, reason: 'duplicate-item' } };
        }
        current.splice(spec.index, 0, item);
      } else if (spec.op === 'replace') {
        if (spec.index < 0 || spec.index >= current.length) {
          return { ok: false, code: 'invalid-index', message: 'Replace index out of bounds' };
        }
        current[spec.index] = item;
      }

      session.lists[spec.listId] = current;
      return { ok: true, value: { changed: true, dataId: spec.listId, previous: prev, next: current } };
    }

    case 'clearList': {
      const def = doc.lists[spec.listId];
      if (!def) return { ok: false, code: 'missing-reference', message: 'List not found' };
      const prev = session.lists[spec.listId] ?? def.initial;
      session.lists[spec.listId] = [];
      return { ok: true, value: { changed: prev.length > 0, dataId: spec.listId, previous: prev, next: [] } };
    }

    case 'resetList': {
      const def = doc.lists[spec.listId];
      if (!def) return { ok: false, code: 'missing-reference', message: 'List not found' };
      const prev = session.lists[spec.listId] ?? def.initial;
      session.lists[spec.listId] = [...def.initial];
      return { ok: true, value: { changed: true, dataId: spec.listId, previous: prev, next: [...def.initial] } };
    }

    case 'timerControl': {
      const def = doc.timers[spec.timerId];
      if (!def) return { ok: false, code: 'missing-reference', message: 'Timer not found' };
      const run = session.timers[spec.timerId] ?? { running: false, elapsedMs: 0 };
      const prev = { ...run };
      if (spec.op === 'start' || spec.op === 'resume') run.running = true;
      else if (spec.op === 'pause' || spec.op === 'stop') run.running = false;
      else if (spec.op === 'reset') {
        run.running = false;
        run.elapsedMs = 0;
      }
      session.timers[spec.timerId] = run;
      return { ok: true, value: { changed: true, dataId: spec.timerId, previous: prev, next: { ...run } } };
    }
  }
}

export function formatDisplayValue(value: Scalar | Scalar[] | undefined, prefix = '', suffix = ''): string {
  if (value === undefined) return `${prefix}—${suffix}`;
  if (Array.isArray(value)) return `${prefix}${value.join(', ')}${suffix}`;
  return `${prefix}${String(value)}${suffix}`;
}
