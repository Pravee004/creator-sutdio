import type {
  Activity,
  Diagnostic,
  InteractionStateKey,
  ObjectId,
  ProjectDocument,
  SceneObject,
  TapClickConfig,
  TapMode,
} from '../domain/models';
import { inferTapModeFromLegacy } from '../domain/migrations';

export const TAP_MODE_LABELS: Record<TapMode, string> = {
  trigger: 'Trigger',
  selectOne: 'Select One',
  selectMultiple: 'Select Multiple',
  explore: 'Explore',
  reveal: 'Reveal',
  tapInOrder: 'Tap in Order',
};

export const STATE_LABELS: Record<InteractionStateKey, string> = {
  before: 'Before',
  onClick: 'On Click',
  onReveal: 'On Reveal',
  correct: 'Correct',
  incorrect: 'Incorrect',
  correctStep: 'Correct Step',
  incorrectStep: 'Incorrect Step',
  hint: 'Hint',
  completed: 'Completed',
};

export function getTapMode(config: TapClickConfig): TapMode {
  return inferTapModeFromLegacy(config);
}

export function getStatesForTapMode(mode: TapMode): InteractionStateKey[] {
  switch (mode) {
    case 'trigger':
    case 'explore':
      return ['before', 'onClick', 'completed'];
    case 'reveal':
      return ['before', 'onReveal', 'completed'];
    case 'selectOne':
    case 'selectMultiple':
      return ['before', 'correct', 'incorrect', 'hint', 'completed'];
    case 'tapInOrder':
      return ['before', 'correctStep', 'incorrectStep', 'hint', 'completed'];
  }
}

export function isGradedTapMode(mode: TapMode): boolean {
  return mode === 'selectOne' || mode === 'selectMultiple' || mode === 'tapInOrder';
}

export function supportsSubmitButton(mode: TapMode): boolean {
  return mode === 'selectOne' || mode === 'selectMultiple';
}

export function getRequiredSelectMultipleCount(config: TapClickConfig): number {
  if (config.validation.kind === 'correctObjects') {
    return config.validation.correctObjectIds.length;
  }
  return config.selection.requiredCount ?? 0;
}

/**
 * Checks whether `ancestorId` contains `descendantId` (directly or recursively) via group childIds.
 */
export function isObjectAncestor(
  doc: ProjectDocument,
  ancestorId: ObjectId,
  descendantId: ObjectId
): boolean {
  if (ancestorId === descendantId) return false;
  const visited = new Set<ObjectId>();
  const stack: ObjectId[] = [ancestorId];
  while (stack.length > 0) {
    const curId = stack.pop()!;
    if (visited.has(curId)) continue;
    visited.add(curId);
    const cur = doc.objects[curId];
    if (!cur || cur.kind !== 'group') continue;
    if (cur.childIds.includes(descendantId)) return true;
    for (const cid of cur.childIds) stack.push(cid);
  }
  return false;
}

/**
 * Resolves a clicked SceneObject (e.g. text inside a Group) to the matching eligible target ID
 * in `eligibleObjectIds`: prefers the object itself if explicitly listed, otherwise walks up
 * parent groups so clicking text inside a grouped button fires the group target once.
 */
export function resolveTapTargetId(
  doc: ProjectDocument,
  clickedObjectId: ObjectId,
  eligibleObjectIds: readonly ObjectId[]
): ObjectId | null {
  if (eligibleObjectIds.includes(clickedObjectId)) return clickedObjectId;

  const findParentGroup = (id: ObjectId): Extract<SceneObject, { kind: 'group' }> | undefined =>
    Object.values(doc.objects).find(
      (o): o is Extract<SceneObject, { kind: 'group' }> =>
        Boolean(o && o.kind === 'group' && o.childIds.includes(id))
    );

  let curId: ObjectId | undefined = clickedObjectId;
  const seen = new Set<ObjectId>();
  while (curId && !seen.has(curId)) {
    seen.add(curId);
    const parent = findParentGroup(curId);
    if (!parent) break;
    if (eligibleObjectIds.includes(parent.id)) return parent.id;
    curId = parent.id;
  }
  return null;
}

export function applyTapModeSwitch(activity: Extract<Activity, { kind: 'tapClick' }>, nextMode: TapMode): Extract<Activity, { kind: 'tapClick' }> {
  const prev = activity.config;
  const objectIds = [...new Set(prev.objectIds)];
  const next = structuredClone(activity);
  next.config.tapMode = nextMode;

  switch (nextMode) {
    case 'trigger': {
      next.config.purpose = 'trigger';
      next.config.selection = { ...prev.selection, mode: 'none', allowDeselect: false };
      next.config.validation = { kind: 'none' };
      next.config.triggerCompletion = prev.triggerCompletion ?? 'firstClick';
      next.submission = { mode: 'instant' };
      next.completion = { kind: prev.triggerCompletion === 'manual' ? 'manual' : 'correct' };
      break;
    }
    case 'selectOne': {
      next.config.purpose = 'select';
      next.config.selection = { ...prev.selection, mode: 'single', allowDeselect: false };
      const existingCorrect =
        prev.validation.kind === 'correctObjects' ? prev.validation.correctObjectIds.slice(0, 1) : [];
      next.config.validation = {
        kind: 'correctObjects',
        correctObjectIds: existingCorrect.length > 0 ? existingCorrect : objectIds.slice(0, 1),
        match: 'any',
      };
      next.completion = { kind: 'correct' };
      break;
    }
    case 'selectMultiple': {
      next.config.purpose = 'select';
      const existingCorrect =
        prev.validation.kind === 'correctObjects' ? [...prev.validation.correctObjectIds] : objectIds.slice(0, 1);
      next.config.selection = {
        ...prev.selection,
        mode: 'multiple',
        allowDeselect: true,
        requiredCount: existingCorrect.length,
        limit: existingCorrect.length || undefined,
      };
      next.config.validation = {
        kind: 'correctObjects',
        correctObjectIds: existingCorrect,
        match: 'all',
      };
      next.submission = { mode: 'manual', submitObjectId: activity.submission?.submitObjectId };
      next.completion = { kind: 'correct' };
      break;
    }
    case 'explore': {
      next.config.purpose = 'explore';
      next.config.selection = { ...prev.selection, mode: 'none', allowDeselect: false };
      next.config.validation = { kind: 'none' };
      next.config.requiredObjectIds = prev.requiredObjectIds?.length ? [...prev.requiredObjectIds] : [...objectIds];
      next.config.exploreCompletion = prev.exploreCompletion ?? 'allRequired';
      next.config.repeatVisits = prev.repeatVisits ?? true;
      next.submission = { mode: 'instant' };
      next.completion = {
        kind:
          next.config.exploreCompletion === 'manual'
            ? 'manual'
            : next.config.exploreCompletion === 'first'
              ? 'correct'
              : 'allRequired',
      };
      break;
    }
    case 'reveal': {
      next.config.purpose = 'reveal';
      next.config.selection = { ...prev.selection, mode: 'none', allowDeselect: false };
      next.config.validation = { kind: 'none' };
      next.config.requiredObjectIds = prev.requiredObjectIds?.length ? [...prev.requiredObjectIds] : [...objectIds];
      next.config.exploreCompletion = prev.exploreCompletion ?? 'allRequired';
      next.config.repeatVisits = false;
      next.submission = { mode: 'instant' };
      next.completion = {
        kind:
          next.config.exploreCompletion === 'manual'
            ? 'manual'
            : next.config.exploreCompletion === 'first'
              ? 'correct'
              : 'allRequired',
      };
      break;
    }
    case 'tapInOrder': {
      next.config.purpose = 'sequence';
      next.config.selection = { ...prev.selection, mode: 'none', allowDeselect: false };
      const order =
        prev.validation.kind === 'sequence' && prev.validation.objectIds.length > 0
          ? prev.validation.objectIds.filter((id) => objectIds.includes(id))
          : [...objectIds];
      for (const id of objectIds) {
        if (!order.includes(id)) order.push(id);
      }
      next.config.validation = { kind: 'sequence', objectIds: order };
      next.config.retryPolicy = prev.retryPolicy ?? 'keepProgress';
      next.submission = { mode: 'instant' };
      next.completion = { kind: 'correct' };
      break;
    }
  }
  return next;
}

export function validateTapClickActivity(
  doc: ProjectDocument,
  activity: Extract<Activity, { kind: 'tapClick' }>
): Diagnostic[] {
  const diagnostics: Diagnostic[] = [];
  const cfg = activity.config;
  const mode = getTapMode(cfg);
  const clip = Object.values(doc.clips).find((c) => c?.kind === 'interactive' && c.activityId === activity.id);

  if (clip) {
    if (!Number.isFinite(clip.range.startMs) || clip.range.startMs < 0) {
      diagnostics.push({
        code: 'INVALID_TIMING',
        severity: 'error',
        entityId: activity.id,
        message: 'Activation start time must be finite and non-negative.',
      });
    }
    if (cfg.endPolicy === 'fixed') {
      if (activity.activation === 'blocking') {
        diagnostics.push({
          code: 'INCOMPATIBLE_LIFECYCLE_END',
          severity: 'error',
          entityId: activity.id,
          message: 'Pause & Wait activities cannot use Fixed End timing because the scene clock is paused.',
        });
      }
      if (!Number.isFinite(clip.range.endMs) || clip.range.endMs <= clip.range.startMs) {
        diagnostics.push({
          code: 'INVALID_TIMING',
          severity: 'error',
          entityId: activity.id,
          message: 'Fixed End time must be greater than Start time.',
        });
      }
    }
  }

  // Participant checks
  const seen = new Set<ObjectId>();
  for (const oid of cfg.objectIds) {
    if (seen.has(oid)) {
      diagnostics.push({
        code: 'DUPLICATE_PARTICIPANT',
        severity: 'error',
        entityId: activity.id,
        message: `Duplicate participant target (${oid}).`,
      });
    }
    seen.add(oid);
    if (!doc.objects[oid]) {
      diagnostics.push({
        code: 'MISSING_TARGET',
        severity: 'error',
        entityId: activity.id,
        message: `Missing participant object (${oid}). Replace or remove it.`,
      });
    }
  }

  // Ancestor / descendant overlap conflict inside the same activity
  for (let i = 0; i < cfg.objectIds.length; i++) {
    for (let j = i + 1; j < cfg.objectIds.length; j++) {
      const a = cfg.objectIds[i]!;
      const b = cfg.objectIds[j]!;
      if (isObjectAncestor(doc, a, b) || isObjectAncestor(doc, b, a)) {
        diagnostics.push({
          code: 'ANCESTOR_CONFLICT',
          severity: 'error',
          entityId: activity.id,
          message: 'A group and its child cannot both be targets in the same activity.',
        });
      }
    }
  }

  // Mode-specific validations
  if (mode === 'trigger') {
    if (cfg.objectIds.length < 1) {
      diagnostics.push({
        code: 'NO_TARGETS',
        severity: 'error',
        entityId: activity.id,
        message: 'Trigger requires at least 1 interactive object.',
      });
    }
    if (cfg.triggerCompletion === 'manual' && activity.activation === 'blocking') {
      const hasCompleteAction = Object.values(doc.rules).some(
        (r) =>
          r &&
          r.sceneId === activity.sceneId &&
          'activityId' in r.trigger &&
          r.trigger.activityId === activity.id &&
          r.then.some((g) =>
            g.actionIds.some((aid) => {
              const actn = doc.actions[aid];
              return (
                (actn?.category === 'activity' && actn.spec.type === 'completeActivity') ||
                actn?.category === 'navigation'
              );
            })
          )
      );
      if (!hasCompleteAction) {
        diagnostics.push({
          code: 'UNREACHABLE_COMPLETION',
          severity: 'warning',
          entityId: activity.id,
          message: 'Manual Completion with Pause & Wait requires a Complete Activity or Navigation action.',
        });
      }
    }
  } else if (mode === 'selectOne') {
    if (cfg.objectIds.length < 2) {
      diagnostics.push({
        code: 'INSUFFICIENT_TARGETS',
        severity: 'error',
        entityId: activity.id,
        message: 'Select One requires at least 2 participant objects.',
      });
    }
    const correctCount =
      cfg.validation.kind === 'correctObjects' ? cfg.validation.correctObjectIds.length : 0;
    if (correctCount !== 1) {
      diagnostics.push({
        code: 'INVALID_ROLE_COUNT',
        severity: 'error',
        entityId: activity.id,
        message: 'Select One requires exactly 1 Correct target.',
      });
    }
  } else if (mode === 'selectMultiple') {
    if (cfg.objectIds.length < 2) {
      diagnostics.push({
        code: 'INSUFFICIENT_TARGETS',
        severity: 'error',
        entityId: activity.id,
        message: 'Select Multiple requires at least 2 participant objects.',
      });
    }
    const correctCount =
      cfg.validation.kind === 'correctObjects' ? cfg.validation.correctObjectIds.length : 0;
    if (correctCount < 1) {
      diagnostics.push({
        code: 'INVALID_ROLE_COUNT',
        severity: 'error',
        entityId: activity.id,
        message: 'Select Multiple requires at least 1 Correct target.',
      });
    }
  } else if (mode === 'explore' || mode === 'reveal') {
    if (cfg.objectIds.length < 1) {
      diagnostics.push({
        code: 'NO_TARGETS',
        severity: 'error',
        entityId: activity.id,
        message: `${TAP_MODE_LABELS[mode]} requires at least 1 participant object.`,
      });
    }
    if ((cfg.exploreCompletion ?? 'allRequired') === 'allRequired') {
      const reqCount = (cfg.requiredObjectIds ?? []).filter((id) => cfg.objectIds.includes(id)).length;
      if (reqCount < 1) {
        diagnostics.push({
          code: 'ZERO_REQUIRED_TARGETS',
          severity: 'error',
          entityId: activity.id,
          message: 'All Required completion requires at least 1 Required participant.',
        });
      }
    }
    if (mode === 'reveal') {
      for (const reqId of cfg.requiredObjectIds ?? []) {
        const hasRevealTargets = (cfg.revealTargets?.[reqId]?.length ?? 0) > 0;
        const hasTargetActions = (cfg.targetActions?.[reqId]?.length ?? 0) > 0;
        const hasSharedOnReveal = Object.values(doc.rules).some(
          (r) =>
            r &&
            r.trigger.kind === 'activityInput' &&
            r.trigger.activityId === activity.id &&
            r.trigger.event === 'reveal' &&
            r.then.some((g) => g.actionIds.length > 0)
        );
        if (!hasRevealTargets && !hasTargetActions && !hasSharedOnReveal) {
          diagnostics.push({
            code: 'MISSING_REVEAL_OPERATION',
            severity: 'warning',
            entityId: activity.id,
            message: `Reveal target "${doc.objects[reqId]?.name ?? reqId}" has no reveal target or On Reveal action.`,
          });
        }
      }
    }
  } else if (mode === 'tapInOrder') {
    if (cfg.objectIds.length < 2) {
      diagnostics.push({
        code: 'INSUFFICIENT_TARGETS',
        severity: 'error',
        entityId: activity.id,
        message: 'Tap in Order requires at least 2 distinct participants.',
      });
    }
    const order = cfg.validation.kind === 'sequence' ? cfg.validation.objectIds : [];
    const sameSet =
      order.length === cfg.objectIds.length &&
      cfg.objectIds.every((id) => order.includes(id));
    if (!sameSet) {
      diagnostics.push({
        code: 'INCONSISTENT_ORDER',
        severity: 'error',
        entityId: activity.id,
        message: 'Tap in Order sequence must include every participant exactly once.',
      });
    }
  }

  // Submit button validation
  if (supportsSubmitButton(mode) && activity.submission.mode === 'manual' && activity.submission.submitObjectId) {
    const sid = activity.submission.submitObjectId;
    if (!doc.objects[sid]) {
      diagnostics.push({
        code: 'MISSING_SUBMIT_TARGET',
        severity: 'error',
        entityId: activity.id,
        message: 'Configured Submit Button object is missing.',
      });
    } else if (cfg.objectIds.includes(sid)) {
      diagnostics.push({
        code: 'SUBMIT_TARGET_CONFLICT',
        severity: 'error',
        entityId: activity.id,
        message: 'Submit Button cannot also be a graded choice target.',
      });
    }
  }

  return diagnostics;
}
