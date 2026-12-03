import type { Action, ObjectId, ProjectDocument } from '../../../domain/models';
import { getObjectClip, getObjectLocalActions } from '../../../engines/timeline';
import type { EditorSessionState } from '../../../application/editorStore';
import type { CommandResult, EditorCommand } from '../../../application/commands';
import { deleteSelectedKeyframes } from './keyframeCommands';

type DispatchFn = (cmd: EditorCommand, label?: string) => CommandResult;

function getActionOwnerId(act: Action): ObjectId | undefined {
  if (act.schedule.kind === 'objectTime') return act.schedule.ownerObjectId;
  return act.target.kind === 'object' ? act.target.objectId : undefined;
}

export function isObjectOrTrackLocked(doc: ProjectDocument, objectId: ObjectId): boolean {
  const obj = doc.objects[objectId];
  if (!obj) return false;
  if (obj.editorLocked) return true;
  const clip = getObjectClip(doc, objectId);
  if (clip && doc.tracks[clip.trackId]?.editorLocked) return true;
  return false;
}

export function getDeletableSelectionInfo(
  doc: ProjectDocument | null,
  editor: Pick<
    EditorSessionState,
    | 'activeSceneId'
    | 'selectedKeys'
    | 'selectedPropertyTrack'
    | 'selectedActionId'
    | 'selectedRuleId'
    | 'selectedClipId'
    | 'selectedActivityId'
    | 'selectedObjectIds'
  >
): { canDelete: boolean; label: string } {
  if (!doc || !editor.activeSceneId) {
    return { canDelete: false, label: 'Nothing selected to delete' };
  }

  if (editor.selectedKeys.length > 0) {
    const unlockedCount = editor.selectedKeys.filter((k) => {
      const act = doc.actions[k.actionId];
      if (!act) return false;
      const ownerId = getActionOwnerId(act);
      return !ownerId || !isObjectOrTrackLocked(doc, ownerId);
    }).length;
    if (unlockedCount > 0) {
      return {
        canDelete: true,
        label: unlockedCount > 1 ? `Delete ${unlockedCount} keyframes` : 'Delete selected keyframe',
      };
    }
    return { canDelete: false, label: 'Selected keyframe is on a locked layer' };
  }

  if (editor.selectedPropertyTrack) {
    const { ownerId, property } = editor.selectedPropertyTrack;
    if (isObjectOrTrackLocked(doc, ownerId)) {
      return { canDelete: false, label: 'Layer is locked' };
    }
    if (property.startsWith('effect:')) {
      return { canDelete: true, label: 'Delete selected effect' };
    }
    return { canDelete: true, label: `Delete ${property} keyframes` };
  }

  if (editor.selectedActionId) {
    const act = doc.actions[editor.selectedActionId];
    if (act) {
      const ownerId = getActionOwnerId(act);
      if (ownerId && isObjectOrTrackLocked(doc, ownerId)) {
        return { canDelete: false, label: 'Layer is locked' };
      }
      return { canDelete: true, label: `Delete ${act.name} animation` };
    }
  }

  if (editor.selectedRuleId && doc.rules[editor.selectedRuleId]) {
    return { canDelete: true, label: 'Delete selected interaction' };
  }

  if (editor.selectedClipId) {
    const clip = doc.clips[editor.selectedClipId];
    if (clip) {
      if (doc.tracks[clip.trackId]?.editorLocked) {
        return { canDelete: false, label: 'Track is locked' };
      }
      return { canDelete: true, label: 'Delete selected audio clip' };
    }
  }

  if (editor.selectedActivityId && doc.activities[editor.selectedActivityId]) {
    return { canDelete: true, label: 'Delete selected activity' };
  }

  if (editor.selectedObjectIds.length > 0) {
    const unlockedIds = editor.selectedObjectIds.filter((id) => !isObjectOrTrackLocked(doc, id));
    if (unlockedIds.length > 0) {
      return {
        canDelete: true,
        label:
          unlockedIds.length > 1
            ? `Delete ${unlockedIds.length} objects`
            : `Delete ${doc.objects[unlockedIds[0]!]?.name ?? 'object'}`,
      };
    }
    return { canDelete: false, label: 'Selected layer is locked' };
  }

  return { canDelete: false, label: 'Nothing selected to delete' };
}

export function deleteTimelineSelection(
  doc: ProjectDocument,
  editor: EditorSessionState,
  dispatch: DispatchFn
): boolean {
  if (!editor.activeSceneId) return false;

  // 1. Selected keyframes
  if (editor.selectedKeys.length > 0) {
    const unlockedKeys = editor.selectedKeys.filter((k) => {
      const act = doc.actions[k.actionId];
      if (!act) return false;
      const ownerId = getActionOwnerId(act);
      return !ownerId || !isObjectOrTrackLocked(doc, ownerId);
    });
    if (unlockedKeys.length === 0) return false;
    deleteSelectedKeyframes(doc, unlockedKeys, dispatch);
    editor.setSelectedKeys([]);
    return true;
  }

  // 2. Selected child property track (or effect)
  if (editor.selectedPropertyTrack) {
    const { ownerId, property } = editor.selectedPropertyTrack;
    if (isObjectOrTrackLocked(doc, ownerId)) return false;

    if (property.startsWith('effect:')) {
      const effectId = property.slice('effect:'.length);
      dispatch({ type: 'removeObjectEffect', objectId: ownerId, effectId }, 'Delete effect');
      // Also clean up any keyframes for this effect channel
      const localActions = getObjectLocalActions(doc, editor.activeSceneId, ownerId);
      for (const action of localActions) {
        if (action.channelTracks.some((c) => c.property === property)) {
          dispatch(
            {
              type: 'replaceAction',
              actionId: action.id,
              next: {
                ...action,
                channelTracks: action.channelTracks.filter((c) => c.property !== property),
              },
            },
            'Remove effect keyframes'
          );
        }
      }
      editor.selectPropertyTrack(null);
      return true;
    }

    const localActions = getObjectLocalActions(doc, editor.activeSceneId, ownerId);
    let removedAny = false;
    for (const action of localActions) {
      if (action.channelTracks.some((c) => c.property === property)) {
        removedAny = true;
        dispatch(
          {
            type: 'replaceAction',
            actionId: action.id,
            next: {
              ...action,
              channelTracks: action.channelTracks.filter((c) => c.property !== property),
            },
          },
          `Remove ${property} keyframes`
        );
      }
    }
    editor.selectPropertyTrack(null);
    return removedAny;
  }

  // 3. Selected animation preset
  if (editor.selectedActionId) {
    const act = doc.actions[editor.selectedActionId];
    if (!act) return false;
    const ownerId = getActionOwnerId(act);
    if (ownerId && isObjectOrTrackLocked(doc, ownerId)) return false;
    dispatch({ type: 'deleteAction', actionId: act.id }, `Delete ${act.name} animation`);
    editor.selectAction(null);
    return true;
  }

  // 4. Selected interaction rule
  if (editor.selectedRuleId && doc.rules[editor.selectedRuleId]) {
    dispatch({ type: 'deleteRule', ruleId: editor.selectedRuleId }, 'Delete interaction');
    editor.selectRule(null);
    return true;
  }

  // 5. Selected audio clip
  if (editor.selectedClipId) {
    const clip = doc.clips[editor.selectedClipId];
    if (!clip || doc.tracks[clip.trackId]?.editorLocked) return false;
    dispatch({ type: 'deleteClip', clipId: clip.id }, 'Delete audio clip');
    editor.selectClip(null);
    return true;
  }

  // 6. Selected activity
  if (editor.selectedActivityId && doc.activities[editor.selectedActivityId]) {
    dispatch({ type: 'deleteActivity', activityId: editor.selectedActivityId }, 'Delete activity');
    editor.selectActivity(null);
    return true;
  }

  // 7. Selected object layer(s)
  if (editor.selectedObjectIds.length > 0) {
    const unlockedIds = editor.selectedObjectIds.filter((id) => !isObjectOrTrackLocked(doc, id));
    if (unlockedIds.length === 0) return false;
    const res = dispatch({ type: 'deleteObjects', objectIds: unlockedIds }, 'Delete object');
    if (!res.ok) {
      if (
        typeof window !== 'undefined' &&
        window.confirm(
          `${res.diagnostics[0]?.message ?? 'Referenced object'}. Remove references and delete?`
        )
      ) {
        dispatch(
          { type: 'deleteObjects', objectIds: unlockedIds, strategy: 'removeExplicitDependencies' },
          'Delete object and references'
        );
        editor.selectObjects([]);
        return true;
      }
      return false;
    }
    editor.selectObjects([]);
    return true;
  }

  return false;
}
