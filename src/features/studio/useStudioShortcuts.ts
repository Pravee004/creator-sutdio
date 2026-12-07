import { useEffect } from 'react';
import { useProjectStore } from '../../application/projectStore';
import { useEditorStore } from '../../application/editorStore';
import { useDesignDraftStore } from '../../application/designDraftStore';
import type { ObjectId } from '../../domain/models';
import { getEffectiveSceneDuration } from '../../engines/timeline';
import { deleteTimelineSelection } from '../scene/timeline/timelineDelete';
import {
  studioClipboard,
  pasteClipboardToScene,
  duplicateObjectsInScene,
} from '../../application/clipboardService';

const TEXT_OR_NATIVE_SPACE_SELECTOR = [
  'input',
  'textarea',
  'select',
  '[contenteditable]',
  '[role="textbox"]',
  '[role="spinbutton"]',
  '[role="combobox"]',
  '[role="listbox"]',
  '[role="option"]',
  '[role="menuitem"]',
  '[role="menu"]',
  '[role="checkbox"]',
  '[role="switch"]',
  '[role="radio"]',
  '[role="slider"]',
].join(', ');

function isTypingOrDialogContext(target: EventTarget | null): boolean {
  if (typeof document !== 'undefined' && document.querySelector('[role="dialog"][aria-modal="true"], [role="dialog"]')) {
    return true;
  }
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  if (target.closest('[role="dialog"], [aria-modal="true"]')) return true;
  return Boolean(target.closest(TEXT_OR_NATIVE_SPACE_SELECTOR));
}

export function useStudioShortcuts(options?: { onSave?: () => void }): void {
  const onSave = options?.onSave;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if (isTypingOrDialogContext(e.target)) return;

      const editor = useEditorStore.getState();
      const doc = useProjectStore.getState().document;
      const isDesign = editor.mode === 'design';

      // Global Undo / Redo / Save
      if ((e.metaKey || e.ctrlKey) && !e.altKey) {
        const lower = e.key.toLowerCase();
        if (lower === 'z') {
          e.preventDefault();
          if (isDesign) {
            const draft = useDesignDraftStore.getState();
            if (e.shiftKey) draft.redoDraft();
            else draft.undoDraft();
          } else {
            const projectStore = useProjectStore.getState();
            if (e.shiftKey) projectStore.redo();
            else projectStore.undo();
          }
          return;
        }
        if (lower === 's') {
          e.preventDefault();
          onSave?.();
          return;
        }
        if (lower === 'c' && !isDesign && doc && editor.activeSceneId && editor.selectedKeys.length === 0 && editor.selectedObjectIds.length > 0) {
          const selText = typeof window !== 'undefined' ? window.getSelection()?.toString() : '';
          if (!selText) {
            e.preventDefault();
            studioClipboard.copyObjects(doc, editor.activeSceneId, editor.selectedObjectIds);
            return;
          }
        }
        if (lower === 'v' && !isDesign && doc && editor.activeSceneId && editor.selectedKeys.length === 0 && studioClipboard.hasContent()) {
          e.preventDefault();
          const res = pasteClipboardToScene(doc, editor.activeSceneId, useProjectStore.getState().dispatch);
          if (res.ok && res.pastedRootIds.length > 0) {
            editor.setEditingGroupId(null);
            editor.selectObjects(res.pastedRootIds);
          }
          return;
        }
        if (lower === 'd' && !isDesign && doc && editor.activeSceneId && editor.selectedObjectIds.length > 0) {
          e.preventDefault();
          const res = duplicateObjectsInScene(doc, editor.activeSceneId, editor.selectedObjectIds, useProjectStore.getState().dispatch);
          if (res.ok && res.pastedRootIds.length > 0) {
            editor.setEditingGroupId(null);
            editor.selectObjects(res.pastedRootIds);
          }
          return;
        }
        if (lower === 'g' && !isDesign && doc && editor.activeSceneId) {
          e.preventDefault();
          const projectStore = useProjectStore.getState();
          if (e.shiftKey) {
            if (editor.selectedObjectIds.length === 1) {
              const target = doc.objects[editor.selectedObjectIds[0]!];
              if (target?.kind === 'group') {
                const res = projectStore.dispatch({ type: 'ungroupObject', groupId: target.id });
                if (res.ok) {
                  editor.setEditingGroupId(null);
                  editor.selectObjects(res.changedEntityIds.slice(1) as ObjectId[]);
                }
              }
            }
          } else if (editor.selectedObjectIds.length >= 2) {
            const res = projectStore.dispatch({
              type: 'groupObjects',
              sceneId: editor.activeSceneId,
              objectIds: editor.selectedObjectIds,
            });
            if (res.ok && res.changedEntityIds[0]) {
              editor.setEditingGroupId(null);
              editor.selectObjects([res.changedEntityIds[0] as ObjectId]);
            }
          }
          return;
        }
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'Escape' && !isDesign && editor.editingGroupId) {
        e.preventDefault();
        const grpId = editor.editingGroupId;
        const parentOfGrp = doc
          ? Object.values(doc.objects).find((o) => o?.kind === 'group' && o.childIds.includes(grpId))
          : undefined;
        editor.setEditingGroupId(parentOfGrp?.id ?? null);
        editor.selectObjects([grpId]);
        return;
      }

      // Global Spacebar playback toggle in Scene mode
      if (!isDesign && (e.code === 'Space' || e.key === ' ')) {
        e.preventDefault();
        if (e.repeat) return;
        editor.toggleTimelinePlaying();
        return;
      }

      // Timeline navigation shortcuts in Scene mode
      if (!isDesign && doc && editor.activeSceneId) {
        const durationMs = getEffectiveSceneDuration(doc, editor.activeSceneId);
        const fpsNum = doc.settings.frameRate?.numerator ?? 30;
        const fpsDen = doc.settings.frameRate?.denominator ?? 1;
        const frameMs = Math.max(10, Math.round((1000 * fpsDen) / Math.max(1, fpsNum)));

        if (e.key === 'Home') {
          e.preventDefault();
          editor.setPlayheadMs(0);
          return;
        }
        if (e.key === 'End') {
          e.preventDefault();
          editor.setPlayheadMs(durationMs);
          return;
        }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          const step = e.shiftKey ? frameMs * 10 : frameMs;
          const next =
            e.key === 'ArrowRight'
              ? editor.playheadMs + step
              : Math.max(0, editor.playheadMs - step);
          editor.setPlayheadMs(next);
          return;
        }
      }

      // Delete / Backspace in Scene mode
      if (!isDesign && doc && (e.key === 'Delete' || e.key === 'Backspace')) {
        e.preventDefault();
        deleteTimelineSelection(doc, editor, useProjectStore.getState().dispatch);
        return;
      }

      // Escape clears active pick / selection in Scene mode
      if (!isDesign && e.key === 'Escape') {
        e.preventDefault();
        if (editor.canvasPickRequest) {
          editor.cancelCanvasPick();
        } else if (editor.selectedKeys.length > 0) {
          editor.setSelectedKeys([]);
        } else if (editor.selectedPropertyTrack) {
          editor.selectPropertyTrack(null);
        } else if (editor.selectedActionId) {
          editor.selectAction(null);
        } else if (editor.selectedRuleId) {
          editor.selectRule(null);
        } else if (editor.selectedClipId) {
          editor.selectClip(null);
        } else if (editor.selectedActivityId) {
          editor.selectActivity(null);
        } else if (editor.selectedObjectIds.length > 0) {
          editor.selectObjects([]);
        }
        return;
      }

      // Tool shortcuts
      const key = e.key.toLowerCase();
      if (isDesign) {
        const keys = { v: 'select', u: 'shape', t: 'text', a: 'node', p: 'pen', b: 'brush', i: 'eyedropper', e: 'eraser' } as const;
        const tool = keys[key as keyof typeof keys];
        if (tool) useDesignDraftStore.getState().setActiveTool(tool);
      } else {
        const keys = { v: 'select', u: 'shape', t: 'text', h: 'hand' } as const;
        const tool = keys[key as keyof typeof keys];
        if (tool) editor.setActiveTool(tool);
        if (key === 'escape') editor.cancelCanvasPick();
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [onSave]);
}
