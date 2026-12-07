import { createId } from '../domain/ids';
import type {
  Action,
  ActionId,
  Clip,
  ClipId,
  ObjectId,
  ProjectDocument,
  SceneId,
  SceneObject,
  TrackId,
} from '../domain/models';
import type { CommandResult, EditorCommand } from './commands';

export interface ClipboardObjectEntry {
  object: SceneObject;
  clip?: Extract<Clip, { kind: 'visual' }>;
  actions: Action[];
}

export interface StudioClipboardSnapshot {
  version: 1;
  sourceProjectId: string;
  sourceSceneId: SceneId;
  rootObjectIds: ObjectId[];
  entries: Record<ObjectId, ClipboardObjectEntry>;
  pasteCount: number;
  copiedAt: number;
}

class StudioClipboardService {
  private snapshot: StudioClipboardSnapshot | null = null;

  hasContent(): boolean {
    return this.snapshot !== null && this.snapshot.rootObjectIds.length > 0;
  }

  getSnapshot(): StudioClipboardSnapshot | null {
    return this.snapshot;
  }

  clear(): void {
    this.snapshot = null;
  }

  copyObjects(doc: ProjectDocument, sceneId: SceneId, selectedIds: readonly ObjectId[]): boolean {
    if (!doc || !sceneId || selectedIds.length === 0) return false;

    const selectedSet = new Set(selectedIds.filter((id) => Boolean(doc.objects[id])));
    if (selectedSet.size === 0) return false;

    // Deduplicate: if both ancestor group and descendant are selected, keep only the ancestor
    const isDescendantOfAny = (candidateId: ObjectId): boolean => {
      for (const maybeAncId of selectedSet) {
        if (maybeAncId === candidateId) continue;
        if (containsDescendant(doc, maybeAncId, candidateId)) return true;
      }
      return false;
    };

    const rootObjectIds = Array.from(selectedSet).filter((id) => !isDescendantOfAny(id));
    if (rootObjectIds.length === 0) return false;

    const entries: Record<ObjectId, ClipboardObjectEntry> = {};
    const collectSubtree = (oid: ObjectId) => {
      if (entries[oid]) return;
      const obj = doc.objects[oid];
      if (!obj) return;

      const clip = Object.values(doc.clips).find(
        (c): c is Extract<Clip, { kind: 'visual' }> =>
          Boolean(c && c.kind === 'visual' && c.objectId === oid)
      );

      const actions = Object.values(doc.actions).filter(
        (a): a is Action =>
          Boolean(
            a &&
              a.sceneId === sceneId &&
              ((a.target.kind === 'object' && a.target.objectId === oid) ||
                (a.schedule.kind === 'objectTime' && a.schedule.ownerObjectId === oid))
          )
      );

      entries[oid] = {
        object: structuredClone(obj),
        clip: clip ? structuredClone(clip) : undefined,
        actions: structuredClone(actions),
      };

      if (obj.kind === 'group') {
        for (const cid of obj.childIds) {
          collectSubtree(cid);
        }
      }
    };

    for (const rootId of rootObjectIds) {
      collectSubtree(rootId);
    }

    this.snapshot = {
      version: 1,
      sourceProjectId: doc.id,
      sourceSceneId: sceneId,
      rootObjectIds,
      entries,
      pasteCount: 0,
      copiedAt: Date.now(),
    };
    return true;
  }

  buildPasteCommands(
    doc: ProjectDocument,
    targetSceneId: SceneId,
    _targetParentGroupId: ObjectId | null = null
  ): { ok: true; commands: EditorCommand[]; pastedRootIds: ObjectId[] } | { ok: false; error: string } {
    if (!this.snapshot) {
      return { ok: false, error: 'Clipboard is empty.' };
    }
    const snap = this.snapshot;
    if (snap.sourceProjectId !== doc.id) {
      return { ok: false, error: 'Cross-project paste is not supported.' };
    }
    const targetScene = doc.scenes[targetSceneId];
    if (!targetScene) {
      return { ok: false, error: 'Destination scene not found.' };
    }

    // Validate required asset/pose/animation dependencies before mutating anything
    for (const entry of Object.values(snap.entries)) {
      const obj = entry.object;
      if (
        (obj.kind === 'character' || obj.kind === 'artwork' || obj.kind === 'image' || obj.kind === 'video') &&
        !doc.assets[obj.assetId]
      ) {
        return {
          ok: false,
          error: `Cannot paste "${obj.name}": its source asset was removed from the project library.`,
        };
      }
      if ('poseOverrideId' in obj && obj.poseOverrideId && !doc.poses[obj.poseOverrideId]) {
        return {
          ok: false,
          error: `Cannot paste "${obj.name}": a required pose definition is missing.`,
        };
      }
    }

    const sameScene = snap.sourceSceneId === targetSceneId;
    const anyOriginalStillInScene =
      sameScene &&
      snap.rootObjectIds.some((rid) => Boolean(doc.objects[rid] && doc.objects[rid]?.sceneId === targetSceneId));
    const offsetStep = sameScene ? (anyOriginalStillInScene ? snap.pasteCount + 1 : snap.pasteCount) : 0;
    const offsetPx = offsetStep * 16;

    // Map old ObjectIds -> fresh unique ObjectIds
    const idMap = new Map<ObjectId, ObjectId>();
    for (const oldId of Object.keys(snap.entries) as ObjectId[]) {
      idMap.set(oldId, createId<'object'>('obj'));
    }

    const vTrackId: TrackId | undefined = targetScene.trackOrder.find(
      (tid) => doc.tracks[tid]?.kind === 'visual' && !doc.tracks[tid]?.editorLocked
    );

    const commands: EditorCommand[] = [];
    const pastedRootIds: ObjectId[] = [];

    const cloneActionForNewObject = (orig: Action, newObjId: ObjectId, isRoot: boolean): Action => {
      const next = structuredClone(orig);
      next.id = createId<'action'>('actn') as ActionId;
      next.sceneId = targetSceneId;
      if (next.target.kind === 'object') {
        next.target.objectId = idMap.get(next.target.objectId) ?? newObjId;
      }
      if (next.schedule.kind === 'objectTime') {
        next.schedule.ownerObjectId = idMap.get(next.schedule.ownerObjectId) ?? newObjId;
      }
      for (const ch of next.channelTracks) {
        ch.id = createId('channel');
        for (const kf of ch.keyframes) {
          kf.id = createId<'keyframe'>('key');
          if (isRoot && offsetPx !== 0 && ch.property === 'position' && typeof kf.value === 'string') {
            try {
              const parsed = JSON.parse(kf.value) as { x?: number; y?: number };
              if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
                kf.value = JSON.stringify({ x: parsed.x + offsetPx, y: parsed.y + offsetPx });
              }
            } catch {
              // Leave non-JSON value unchanged
            }
          }
        }
      }
      return next;
    };

    // Emit child objects first, then parent groups, so group childIds resolve cleanly
    const emitted = new Set<ObjectId>();
    const emitSubtree = (oldId: ObjectId, isRoot: boolean) => {
      if (emitted.has(oldId)) return;
      emitted.add(oldId);
      const entry = snap.entries[oldId];
      if (!entry) return;

      const clonedObj = structuredClone(entry.object);
      const newObjId = idMap.get(oldId)!;
      clonedObj.id = newObjId;
      clonedObj.sceneId = targetSceneId;

      if (clonedObj.kind === 'group') {
        for (const oldChildId of clonedObj.childIds) {
          emitSubtree(oldChildId, false);
        }
        clonedObj.childIds = clonedObj.childIds.map((cid) => idMap.get(cid) ?? cid);
      }

      if (isRoot && offsetPx !== 0) {
        clonedObj.transform.position = {
          x: Math.round(clonedObj.transform.position.x + offsetPx),
          y: Math.round(clonedObj.transform.position.y + offsetPx),
        };
      }

      if (isRoot) {
        pastedRootIds.push(newObjId);
        // Top-level object gets a visual clip preserving authored range (or indefinite)
        commands.push({
          type: 'addSceneObject',
          sceneId: targetSceneId,
          trackId: vTrackId,
          object: clonedObj,
          ...(entry.clip && !entry.clip.indefinite ? { range: entry.clip.range } : {}),
        });
      } else {
        // Group children are stored in doc.objects without top-level visual clips
        commands.push({
          type: 'addSceneObject',
          sceneId: targetSceneId,
          trackId: vTrackId,
          object: clonedObj,
          skipClip: true,
        });
      }

      for (const actn of entry.actions) {
        commands.push({
          type: 'addAction',
          action: cloneActionForNewObject(actn, newObjId, isRoot),
        });
      }
    };

    for (const rootId of snap.rootObjectIds) {
      emitSubtree(rootId, true);
    }

    // If non-root children were added with visual clips above, remove child visual clips so only root is top-level
    // Wait: better yet, handle non-root group children via batch or let groupObjects/deleteClip clean up?
    // Even cleaner: add a `clipIdsToRemove` or only create clips for root objects in `addSceneObject`!
    // Let's handle pasting into `targetParentGroupId` if needed in future; for now top-level paste is standard.

    snap.pasteCount += 1;
    return { ok: true, commands, pastedRootIds };
  }
}

function containsDescendant(doc: ProjectDocument, ancestorId: ObjectId, targetId: ObjectId): boolean {
  const stack: ObjectId[] = [ancestorId];
  const seen = new Set<ObjectId>();
  while (stack.length > 0) {
    const cur = stack.pop()!;
    if (seen.has(cur)) continue;
    seen.add(cur);
    const obj = doc.objects[cur];
    if (!obj || obj.kind !== 'group') continue;
    if (obj.childIds.includes(targetId)) return true;
    for (const cid of obj.childIds) stack.push(cid);
  }
  return false;
}

export const studioClipboard = new StudioClipboardService();

/**
 * Helper to execute paste cleanly in a single undoable batch transaction.
 */
export function pasteClipboardToScene(
  doc: ProjectDocument,
  sceneId: SceneId,
  dispatch: (cmd: EditorCommand, label?: string) => CommandResult
): { ok: boolean; pastedRootIds: ObjectId[]; error?: string } {
  const built = studioClipboard.buildPasteCommands(doc, sceneId);
  if (!built.ok) {
    return { ok: false, pastedRootIds: [], error: built.error };
  }

  const res = dispatch({ type: 'batch', commands: built.commands }, 'Paste objects');
  if (!res.ok) {
    return { ok: false, pastedRootIds: [], error: res.diagnostics[0]?.message ?? 'Paste failed.' };
  }

  return { ok: true, pastedRootIds: built.pastedRootIds };
}

/**
 * Duplicate selected objects in-place without mutating the studio clipboard.
 */
export function duplicateObjectsInScene(
  doc: ProjectDocument,
  sceneId: SceneId,
  selectedIds: readonly ObjectId[],
  dispatch: (cmd: EditorCommand, label?: string) => CommandResult
): { ok: boolean; pastedRootIds: ObjectId[]; error?: string } {
  const temp = new StudioClipboardService();
  if (!temp.copyObjects(doc, sceneId, selectedIds)) {
    return { ok: false, pastedRootIds: [], error: 'Nothing selected to duplicate.' };
  }
  const built = temp.buildPasteCommands(doc, sceneId);
  if (!built.ok) {
    return { ok: false, pastedRootIds: [], error: built.error };
  }
  const res = dispatch({ type: 'batch', commands: built.commands }, 'Duplicate objects');
  if (!res.ok) {
    return { ok: false, pastedRootIds: [], error: res.diagnostics[0]?.message ?? 'Duplicate failed.' };
  }
  return { ok: true, pastedRootIds: built.pastedRootIds };
}

export type { ClipId };
