import { duplicateScene } from '../domain/duplicateScene';
import { applyPatches, current, isDraft, enablePatches, produceWithPatches, type Patch } from 'immer';
import { createId, nowIso } from '../domain/ids';
import type {
  AssetId,
  BlobId,
  CharacterAsset,
  Clip,
  Diagnostic,
  ProjectDocument,
  SceneObject,
} from '../domain/models';
import {
  findAssetReferences,
  findObjectReferences,
  findSceneReferences,
  findVariableReferences,
} from '../domain/references';
import { validateProjectDocument } from '../domain/schemas';
import type { CommandResult, EditorCommand } from './commands';
import { create } from 'zustand';

enablePatches();

export interface HistoryEntry {
  id: string;
  label: string;
  forward: readonly Patch[];
  inverse: readonly Patch[];
  affectedEntityIds: readonly string[];
  retainedBlobIds: readonly BlobId[];
  committedAt: string;
}

const MAX_HISTORY_ENTRIES = 100;

export interface ProjectStoreState {
  document: ProjectDocument | null;
  lifecycle: 'closed' | 'loading' | 'ready' | 'error';
  loadError: string | null;
  undoStack: HistoryEntry[];
  redoStack: HistoryEntry[];
  lastDiagnostics: Diagnostic[];

  openProject: (doc: ProjectDocument) => void;
  closeProject: () => void;
  setLoading: () => void;
  setLoadError: (msg: string) => void;
  dispatch: (cmd: EditorCommand, label?: string) => CommandResult;
  undo: () => CommandResult;
  redo: () => CommandResult;
}

function getCommandLabel(cmd: EditorCommand): string {
  switch (cmd.type) {
    case 'renameProject':
      return 'Rename project';
    case 'addScene':
      return 'Add scene';
    case 'duplicateScene':
      return 'Duplicate scene';
    case 'deleteScene':
      return 'Delete scene';
    case 'transformObjects':
      return 'Transform objects';
    case 'moveClip':
      return 'Move clip';
    case 'trimClip':
      return 'Trim clip';
    case 'addAction':
      return 'Add action';
    case 'replaceAction':
      return 'Edit action';
    case 'applyArtworkDraft':
      return 'Apply artwork';
    default:
      return cmd.type;
  }
}

function executeCommandMutation(
  draft: ProjectDocument,
  cmd: EditorCommand
): { ok: true; changedIds: string[] } | { ok: false; diagnostics: Diagnostic[] } {
  const now = nowIso();

  switch (cmd.type) {
    case 'renameProject': {
      const trimmed = cmd.name.trim();
      if (!trimmed || trimmed.length > 120) {
        return { ok: false, diagnostics: [{ code: 'INVALID_NAME', severity: 'error', message: 'Project name must be 1–120 characters' }] };
      }
      draft.name = trimmed;
      return { ok: true, changedIds: [draft.id] };
    }

    case 'updateProjectSettings': {
      draft.settings = { ...draft.settings, ...cmd.settings };
      return { ok: true, changedIds: [draft.id] };
    }

    case 'addScene': {
      const sceneId = createId<'scene'>('scene');
      const v1 = createId<'track'>('trk');
      const i1 = createId<'track'>('trk');
      const a1 = createId<'track'>('trk');
      const count = draft.sceneOrder.length + 1;
      const name = cmd.name?.trim() || `Scene ${String(count).padStart(2, '0')}`;

      draft.scenes[sceneId] = {
        id: sceneId,
        name,
        background: { kind: 'solid', color: '#F8FAFC' },
        duration: { mode: 'auto' },
        trackOrder: [v1, i1, a1],
        scheduledActionOrder: [],
        markers: [],
      };
      draft.tracks[v1] = { id: v1, sceneId, name: 'V1', kind: 'visual', clipOrder: [], editorLocked: false, editorHidden: false, enabled: true };
      draft.tracks[i1] = { id: i1, sceneId, name: 'I1', kind: 'interactive', clipOrder: [], editorLocked: false, editorHidden: false, enabled: true };
      draft.tracks[a1] = { id: a1, sceneId, name: 'A1', kind: 'audio', clipOrder: [], editorLocked: false, editorHidden: false, enabled: true, audio: { muted: false, solo: false } };

      if (cmd.afterSceneId) {
        const idx = draft.sceneOrder.indexOf(cmd.afterSceneId);
        if (idx >= 0) {
          draft.sceneOrder.splice(idx + 1, 0, sceneId);
        } else {
          draft.sceneOrder.push(sceneId);
        }
      } else {
        draft.sceneOrder.push(sceneId);
      }
      return { ok: true, changedIds: [sceneId] };
    }

    case 'renameScene': {
      const scene = draft.scenes[cmd.sceneId];
      if (!scene) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Scene not found' }] };
      const trimmed = cmd.name.trim();
      if (!trimmed) return { ok: false, diagnostics: [{ code: 'INVALID_NAME', severity: 'error', message: 'Scene name cannot be empty' }] };
      scene.name = trimmed;
      return { ok: true, changedIds: [cmd.sceneId] };
    }

    case 'duplicateScene': {
      const src = draft.scenes[cmd.sceneId];
      if (!src) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Scene not found' }] };

      const copy = duplicateScene(draft, src);
      return { ok: true, changedIds: [copy.id] };
    }

    case 'reorderScenes': {
      draft.sceneOrder = [...cmd.sceneOrder];
      return { ok: true, changedIds: [...cmd.sceneOrder] };
    }

    case 'deleteScene': {
      const scene = draft.scenes[cmd.sceneId];
      if (!scene) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Scene not found' }] };
      const refs = findSceneReferences(draft, cmd.sceneId);
      if (refs.length > 0 && cmd.strategy !== 'removeExplicitDependencies') {
        return {
          ok: false,
          diagnostics: refs.map((r) => ({
            code: 'REFERENCE_EXISTS',
            severity: 'error',
            message: r.description,
            entityId: r.entityId,
          })),
        };
      }
      // Clean up owned entities
      for (const tid of scene.trackOrder) {
        const trk = draft.tracks[tid];
        if (trk) {
          for (const cid of trk.clipOrder) delete draft.clips[cid];
          delete draft.tracks[tid];
        }
      }
      for (const obj of Object.values(draft.objects)) {
        if (obj?.sceneId === cmd.sceneId) delete draft.objects[obj.id];
      }
      for (const act of Object.values(draft.activities)) {
        if (act?.sceneId === cmd.sceneId) delete draft.activities[act.id];
      }
      for (const actn of Object.values(draft.actions)) {
        if (actn?.sceneId === cmd.sceneId) delete draft.actions[actn.id];
      }
      for (const rule of Object.values(draft.rules)) {
        if (rule?.sceneId === cmd.sceneId) delete draft.rules[rule.id];
      }
      if (cmd.strategy === 'removeExplicitDependencies') {
        for (const s of Object.values(draft.scenes)) {
          if (s && s.nextSceneId === cmd.sceneId) delete s.nextSceneId;
        }
      }
      delete draft.scenes[cmd.sceneId];
      draft.sceneOrder = draft.sceneOrder.filter((id) => id !== cmd.sceneId);
      return { ok: true, changedIds: [cmd.sceneId] };
    }

    case 'updateScene': {
      const scene = draft.scenes[cmd.sceneId];
      if (!scene) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Scene not found' }] };
      Object.assign(scene, cmd.patch);
      return { ok: true, changedIds: [cmd.sceneId] };
    }

    case 'setSceneBackground': {
      const scene = draft.scenes[cmd.sceneId];
      if (!scene) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Scene not found' }] };
      scene.background = cmd.background;
      return { ok: true, changedIds: [cmd.sceneId] };
    }

    case 'addTrack': {
      const scene = draft.scenes[cmd.sceneId];
      if (!scene) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Scene not found' }] };
      const prefix = cmd.kind === 'visual' ? 'V' : cmd.kind === 'interactive' ? 'I' : 'A';
      const existingCount = scene.trackOrder.filter((tid) => draft.tracks[tid]?.kind === cmd.kind).length;
      const trackId = createId<'track'>('trk');
      draft.tracks[trackId] = {
        id: trackId,
        sceneId: cmd.sceneId,
        name: cmd.name?.trim() || `${prefix}${existingCount + 1}`,
        kind: cmd.kind,
        clipOrder: [],
        editorLocked: false,
        editorHidden: false,
        enabled: true,
        ...(cmd.kind === 'audio' ? { audio: { muted: false, solo: false } } : {}),
      };
      // Maintain V -> I -> A ordering
      const orderRank = { visual: 0, interactive: 1, audio: 2 };
      const insertIdx = scene.trackOrder.findIndex((tid) => {
        const t = draft.tracks[tid];
        return t ? orderRank[t.kind] > orderRank[cmd.kind] : false;
      });
      if (insertIdx === -1) {
        scene.trackOrder.push(trackId);
      } else {
        scene.trackOrder.splice(insertIdx, 0, trackId);
      }
      return { ok: true, changedIds: [trackId, cmd.sceneId] };
    }

    case 'updateTrack': {
      const trk = draft.tracks[cmd.trackId];
      if (!trk) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Track not found' }] };
      Object.assign(trk, cmd.patch);
      return { ok: true, changedIds: [cmd.trackId] };
    }

    case 'deleteTrack': {
      const trk = draft.tracks[cmd.trackId];
      if (!trk) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Track not found' }] };
      if (trk.clipOrder.length > 0) {
        return { ok: false, diagnostics: [{ code: 'TRACK_NOT_EMPTY', severity: 'error', message: 'Remove clips before deleting track' }] };
      }
      const scene = draft.scenes[trk.sceneId];
      if (scene) scene.trackOrder = scene.trackOrder.filter((id) => id !== cmd.trackId);
      delete draft.tracks[cmd.trackId];
      return { ok: true, changedIds: [cmd.trackId] };
    }

    case 'addSceneObject': {
      const scene = draft.scenes[cmd.sceneId];
      if (!scene) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Scene not found' }] };
      const targetTrackId =
        cmd.trackId ?? scene.trackOrder.find((tid) => draft.tracks[tid]?.kind === 'visual');
      if (!targetTrackId || !draft.tracks[targetTrackId]) {
        return { ok: false, diagnostics: [{ code: 'NO_VISUAL_TRACK', severity: 'error', message: 'No visual track available' }] };
      }
      const range = cmd.range ?? {
        startMs: 0,
        endMs: scene.duration.mode === 'fixed' ? scene.duration.endMs : 5000,
      };
      draft.objects[cmd.object.id] = cmd.object;
      const clipId = createId<'clip'>('clip');
      draft.clips[clipId] = {
        id: clipId,
        trackId: targetTrackId,
        kind: 'visual',
        objectId: cmd.object.id,
        range,
      };
      draft.tracks[targetTrackId]!.clipOrder.push(clipId);
      return { ok: true, changedIds: [cmd.object.id, clipId] };
    }

    case 'updateSceneObject': {
      const obj = draft.objects[cmd.objectId];
      if (!obj) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Object not found' }] };
      Object.assign(obj, cmd.patch);
      return { ok: true, changedIds: [cmd.objectId] };
    }

    case 'removeObjectEffect': {
      const obj = draft.objects[cmd.objectId];
      if (!obj) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Object not found' }] };
      if (obj.kind === 'shape' || obj.kind === 'text' || obj.kind === 'dataDisplay') {
        obj.appearance.effects = obj.appearance.effects.filter((e) => e.id !== cmd.effectId);
      } else if (obj.appearanceOverride?.effects) {
        obj.appearanceOverride.effects = obj.appearanceOverride.effects.filter((e) => e.id !== cmd.effectId);
      }
      const prefix = `effect:${cmd.effectId}:`;
      const changedIds: string[] = [cmd.objectId];
      for (const action of Object.values(draft.actions)) {
        if (!action || action.target.kind !== 'object' || action.target.objectId !== cmd.objectId) continue;
        const before = action.channelTracks.length;
        action.channelTracks = action.channelTracks.filter((c) => !c.property.startsWith(prefix));
        if (action.channelTracks.length !== before) {
          changedIds.push(action.id);
          if (action.channelTracks.length === 0 && action.name.startsWith('Effect:')) {
            delete draft.actions[action.id];
            const scene = draft.scenes[action.sceneId];
            if (scene) {
              scene.scheduledActionOrder = scene.scheduledActionOrder.filter((id) => id !== action.id);
            }
          }
        }
      }
      return { ok: true, changedIds };
    }

    case 'transformObjects': {
      if (cmd.objectIds.length !== cmd.transforms.length) {
        return { ok: false, diagnostics: [{ code: 'INVALID_TRANSFORM', severity: 'error', message: 'Mismatched transform array' }] };
      }
      for (let i = 0; i < cmd.objectIds.length; i++) {
        const oid = cmd.objectIds[i]!;
        const obj = draft.objects[oid];
        if (!obj) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: `Object ${oid} not found` }] };
        if (obj.editorLocked) {
          return { ok: false, diagnostics: [{ code: 'OBJECT_LOCKED', severity: 'error', message: `Object "${obj.name}" is locked` }] };
        }
        obj.transform = cmd.transforms[i]!;
      }
      return { ok: true, changedIds: [...cmd.objectIds] };
    }

    case 'duplicateObjects': {
      const created: string[] = [];
      for (const oid of cmd.objectIds) {
        const src = draft.objects[oid];
        if (!src) continue;
        const newId = createId<'object'>('obj');
        const copy = structuredClone(current(src));
        copy.id = newId;
        copy.name = `${src.name} (Copy)`;
        copy.transform.position.x += 32;
        copy.transform.position.y += 32;
        draft.objects[newId] = copy;

        // Find source clip to copy range & track
        const srcClip = Object.values(draft.clips).find((c) => c?.kind === 'visual' && c.objectId === oid);
        if (srcClip && draft.tracks[srcClip.trackId]) {
          const newClipId = createId<'clip'>('clip');
          draft.clips[newClipId] = {
            id: newClipId,
            trackId: srcClip.trackId,
            kind: 'visual',
            objectId: newId,
            range: { ...srcClip.range },
          };
          draft.tracks[srcClip.trackId]!.clipOrder.push(newClipId);
          created.push(newClipId);
        }
        created.push(newId);
      }
      return { ok: true, changedIds: created };
    }

    case 'deleteObjects': {
      for (const oid of cmd.objectIds) {
        const refs = findObjectReferences(draft, oid);
        if (refs.length > 0 && cmd.strategy !== 'removeExplicitDependencies') {
          return {
            ok: false,
            diagnostics: refs.map((r) => ({
              code: 'REFERENCE_EXISTS',
              severity: 'error',
              message: r.description,
              entityId: r.entityId,
            })),
          };
        }
      }
      for (const oid of cmd.objectIds) {
        // Remove visual clip
        for (const clip of Object.values(draft.clips)) {
          if (clip?.kind === 'visual' && clip.objectId === oid) {
            const trk = draft.tracks[clip.trackId];
            if (trk) trk.clipOrder = trk.clipOrder.filter((id) => id !== clip.id);
            delete draft.clips[clip.id];
          }
        }
        if (cmd.strategy === 'removeExplicitDependencies') {
          for (const action of Object.values(draft.actions)) {
            if (action && action.target.kind === 'object' && action.target.objectId === oid) {
              delete draft.actions[action.id];
            }
          }
        }
        delete draft.objects[oid];
      }
      return { ok: true, changedIds: [...cmd.objectIds] };
    }

    case 'groupObjects': {
      if (cmd.objectIds.length < 2) {
        return { ok: false, diagnostics: [{ code: 'MIN_TWO_OBJECTS', severity: 'error', message: 'Select at least 2 objects to group' }] };
      }
      const objs = cmd.objectIds.map((id) => draft.objects[id]).filter((o): o is SceneObject => Boolean(o));
      if (objs.length < 2) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Objects not found' }] };

      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const o of objs) {
        minX = Math.min(minX, o.transform.position.x);
        minY = Math.min(minY, o.transform.position.y);
        maxX = Math.max(maxX, o.transform.position.x + o.transform.size.width);
        maxY = Math.max(maxY, o.transform.position.y + o.transform.size.height);
      }

      const groupId = createId<'object'>('grp');
      // Convert children positions to group-local
      for (const o of objs) {
        o.transform.position.x -= minX;
        o.transform.position.y -= minY;
        // Remove child visual clips (grouped children inherit root lifetime)
        for (const clip of Object.values(draft.clips)) {
          if (clip?.kind === 'visual' && clip.objectId === o.id) {
            const trk = draft.tracks[clip.trackId];
            if (trk) trk.clipOrder = trk.clipOrder.filter((cid) => cid !== clip.id);
            delete draft.clips[clip.id];
          }
        }
      }

      draft.objects[groupId] = {
        id: groupId,
        sceneId: cmd.sceneId,
        name: cmd.name?.trim() || 'Group',
        kind: 'group',
        childIds: objs.map((o) => o.id),
        transform: {
          position: { x: minX, y: minY },
          size: { width: Math.max(1, maxX - minX), height: Math.max(1, maxY - minY) },
          rotationDeg: 0,
          flipX: false,
          flipY: false,
          anchor: { x: 0.5, y: 0.5 },
        },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      };

      const scene = draft.scenes[cmd.sceneId];
      const vTrackId = scene?.trackOrder.find((tid) => draft.tracks[tid]?.kind === 'visual');
      if (vTrackId && draft.tracks[vTrackId]) {
        const clipId = createId<'clip'>('clip');
        draft.clips[clipId] = {
          id: clipId,
          trackId: vTrackId,
          kind: 'visual',
          objectId: groupId,
          range: { startMs: 0, endMs: scene?.duration.mode === 'fixed' ? scene.duration.endMs : 5000 },
        };
        draft.tracks[vTrackId]!.clipOrder.push(clipId);
      }
      return { ok: true, changedIds: [groupId, ...cmd.objectIds] };
    }

    case 'ungroupObject': {
      const grp = draft.objects[cmd.groupId];
      if (!grp || grp.kind !== 'group') {
        return { ok: false, diagnostics: [{ code: 'NOT_A_GROUP', severity: 'error', message: 'Selected object is not a group' }] };
      }
      const grpClip = Object.values(draft.clips).find((c) => c?.kind === 'visual' && c.objectId === grp.id);
      const range = grpClip ? { ...grpClip.range } : { startMs: 0, endMs: 5000 };
      const trackId = grpClip?.trackId ?? draft.scenes[grp.sceneId]?.trackOrder.find((tid) => draft.tracks[tid]?.kind === 'visual');

      for (const childId of grp.childIds) {
        const child = draft.objects[childId];
        if (!child) continue;
        child.transform.position.x += grp.transform.position.x;
        child.transform.position.y += grp.transform.position.y;
        if (trackId && draft.tracks[trackId]) {
          const cid = createId<'clip'>('clip');
          draft.clips[cid] = { id: cid, trackId, kind: 'visual', objectId: childId, range: { ...range } };
          draft.tracks[trackId]!.clipOrder.push(cid);
        }
      }
      if (grpClip && draft.tracks[grpClip.trackId]) {
        draft.tracks[grpClip.trackId]!.clipOrder = draft.tracks[grpClip.trackId]!.clipOrder.filter((id) => id !== grpClip.id);
        delete draft.clips[grpClip.id];
      }
      delete draft.objects[grp.id];
      return { ok: true, changedIds: [cmd.groupId, ...grp.childIds] };
    }

    case 'reorderClip': {
      const trk = draft.tracks[cmd.trackId];
      if (!trk) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Track not found' }] };
      trk.clipOrder = [...cmd.clipOrder];
      return { ok: true, changedIds: [cmd.trackId] };
    }

    case 'moveClip': {
      const clip = draft.clips[cmd.clipId];
      if (!clip) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Clip not found' }] };
      const len = clip.range.endMs - clip.range.startMs;
      const nextStart = Math.max(0, Math.round(cmd.startMs));
      clip.range = { startMs: nextStart, endMs: nextStart + len };

      if (cmd.targetTrackId && cmd.targetTrackId !== clip.trackId) {
        const oldTrk = draft.tracks[clip.trackId];
        const newTrk = draft.tracks[cmd.targetTrackId];
        if (oldTrk && newTrk && newTrk.kind === clip.kind) {
          oldTrk.clipOrder = oldTrk.clipOrder.filter((id) => id !== clip.id);
          newTrk.clipOrder.push(clip.id);
          clip.trackId = cmd.targetTrackId;
        }
      }
      return { ok: true, changedIds: [cmd.clipId] };
    }

    case 'trimClip': {
      const clip = draft.clips[cmd.clipId];
      if (!clip) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Clip not found' }] };
      const startMs = Math.max(0, Math.round(cmd.range.startMs));
      let endMs = Math.max(startMs + 33, Math.round(cmd.range.endMs));
      if (clip.kind === 'audio' && !clip.settings.loop) {
        const asset = draft.assets[clip.assetId];
        if (asset?.kind === 'audio') {
          const rate = clip.settings.playbackRate;
          const sourceStart = Math.min(asset.durationMs - 1, Math.max(0,clip.settings.sourceRange.startMs + Math.round((startMs - clip.range.startMs)*rate)));
          const sourceEnd = Math.min(asset.durationMs,sourceStart + Math.round((endMs-startMs)*rate));
          clip.settings.sourceRange = {startMs:sourceStart,endMs:sourceEnd};
          endMs = startMs + Math.max(1,Math.round((sourceEnd-sourceStart)/rate));
        }
      }
      clip.range = { startMs, endMs };
      return { ok: true, changedIds: [cmd.clipId] };
    }

    case 'insertAudioClip': {
      const asset = draft.assets[cmd.assetId];
      const track = draft.tracks[cmd.trackId];
      if (asset?.kind !== 'audio' || track?.kind !== 'audio' || track.editorLocked || !(asset.durationMs > 0)) {
        return { ok: false, diagnostics: [{ code: 'INVALID_AUDIO_TARGET', severity: 'error', message: 'Choose an unlocked audio track and a valid recording.' }] };
      }
      const id = createId<'clip'>('clip');
      const startMs = Math.max(0, Math.round(cmd.startMs));
      draft.clips[id] = { id, kind: 'audio', trackId: track.id, assetId: asset.id,
        range: { startMs, endMs: startMs + asset.durationMs },
        settings: { sourceRange: { startMs: 0, endMs: asset.durationMs }, playbackRate: 1, loop: false,
          volume: 1, muted: false, pan: 0, fadeInMs: 0, fadeOutMs: 0, fadeCurve: 'linear', volumeKeyframes: [], effects: [] } };
      track.clipOrder.push(id);
      return { ok: true, changedIds: [id] };
    }
    case 'updateAudioClip': {
      const clip = draft.clips[cmd.clipId];
      if (!clip || clip.kind !== 'audio') return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Audio clip not found' }] };
      if (cmd.patch.sourceRange || cmd.patch.playbackRate) {
        const range = cmd.patch.sourceRange ?? clip.settings.sourceRange;
        const rate = cmd.patch.playbackRate ?? clip.settings.playbackRate;
        const asset = draft.assets[clip.assetId];
        if (asset?.kind !== 'audio' || range.startMs < 0 || range.endMs > asset.durationMs ||
            range.endMs <= range.startMs || !(rate > 0)) {
          return { ok: false, diagnostics: [{ code: 'INVALID_AUDIO_RANGE', severity: 'error', message: 'Source trim is outside the recording.' }] };
        }
        if (!clip.settings.loop) clip.range.endMs = clip.range.startMs + Math.max(1, Math.round((range.endMs - range.startMs) / rate));
      }
      Object.assign(clip.settings, cmd.patch);
      return { ok: true, changedIds: [cmd.clipId] };
    }

    case 'splitAudioClip': {
      const clip = draft.clips[cmd.clipId];
      if (!clip || clip.kind !== 'audio') return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Audio clip not found' }] };
      const p = Math.round(cmd.splitAtMs);
      if (p <= clip.range.startMs || p >= clip.range.endMs) {
        return { ok: false, diagnostics: [{ code: 'INVALID_SPLIT', severity: 'error', message: 'Split point must be inside clip range' }] };
      }
      const r = clip.settings.playbackRate || 1;
      const sourceSplit = Math.round(clip.settings.sourceRange.startMs + (p - clip.range.startMs) * r);
      const rightClipId = createId<'clip'>('clip');
      const rightClip: Clip = {
        ...structuredClone(current(clip)),
        id: rightClipId,
        range: { startMs: p, endMs: clip.range.endMs },
        settings: {
          ...structuredClone(current(clip.settings)),
          sourceRange: { startMs: sourceSplit, endMs: clip.settings.sourceRange.endMs },
        },
      };
      clip.range.endMs = p;
      clip.settings.sourceRange.endMs = sourceSplit;
      draft.clips[rightClipId] = rightClip;
      const trk = draft.tracks[clip.trackId];
      if (trk) {
        const idx = trk.clipOrder.indexOf(clip.id);
        trk.clipOrder.splice(idx + 1, 0, rightClipId);
      }
      return { ok: true, changedIds: [clip.id, rightClipId] };
    }

    case 'deleteClip': {
      const clip = draft.clips[cmd.clipId];
      if (!clip) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Clip not found' }] };
      const trk = draft.tracks[clip.trackId];
      if (trk) trk.clipOrder = trk.clipOrder.filter((id) => id !== clip.id);
      delete draft.clips[clip.id];
      return { ok: true, changedIds: [cmd.clipId] };
    }

    case 'addAsset': {
      draft.assets[cmd.asset.id] = cmd.asset;
      if (cmd.artwork) draft.artworks[cmd.artwork.id] = cmd.artwork;
      if (cmd.poses) {
        for (const p of cmd.poses) draft.poses[p.id] = p;
      }
      if (cmd.animations) {
        for (const a of cmd.animations) draft.animations[a.id] = a;
      }
      return { ok: true, changedIds: [cmd.asset.id] };
    }

    case 'deleteAsset': {
      const asset = draft.assets[cmd.assetId];
      if (!asset) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Asset not found' }] };
      if (asset.origin === 'studio') {
        return { ok: false, diagnostics: [{ code: 'STUDIO_ASSET_PROTECTED', severity: 'error', message: 'Built-in Studio assets cannot be deleted' }] };
      }
      const refs = findAssetReferences(draft, cmd.assetId);
      if (refs.length > 0) {
        return {
          ok: false,
          diagnostics: refs.map((r) => ({ code: 'REFERENCE_EXISTS', severity: 'error', message: r.description, entityId: r.entityId })),
        };
      }
      delete draft.assets[cmd.assetId];
      return { ok: true, changedIds: [cmd.assetId] };
    }

    case 'addAnimation': {
      if (cmd.animation.sequence.length < 2) {
        return { ok: false, diagnostics: [{ code: 'INVALID_SEQUENCE', severity: 'error', message: 'Animation requires at least 2 poses' }] };
      }
      draft.animations[cmd.animation.id] = cmd.animation;
      const char = draft.assets[cmd.animation.characterAssetId];
      if (char?.kind === 'character' && !char.animationIds.includes(cmd.animation.id)) {
        char.animationIds.push(cmd.animation.id);
      }
      return { ok: true, changedIds: [cmd.animation.id] };
    }

    case 'updateAnimation': {
      const anim = draft.animations[cmd.animationId];
      if (!anim) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Animation not found' }] };
      Object.assign(anim, cmd.patch);
      return { ok: true, changedIds: [cmd.animationId] };
    }

    case 'deleteAnimation': {
      const anim = draft.animations[cmd.animationId];
      if (!anim) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Animation not found' }] };
      const char = draft.assets[anim.characterAssetId];
      if (char?.kind === 'character') {
        char.animationIds = char.animationIds.filter((id) => id !== cmd.animationId);
      }
      delete draft.animations[cmd.animationId];
      return { ok: true, changedIds: [cmd.animationId] };
    }

    case 'addActivity': {
      const scene = draft.scenes[cmd.sceneId];
      if (!scene) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Scene not found' }] };
      const iTrackId = cmd.trackId ?? scene.trackOrder.find((tid) => draft.tracks[tid]?.kind === 'interactive');
      if (!iTrackId || !draft.tracks[iTrackId]) {
        return { ok: false, diagnostics: [{ code: 'NO_INTERACTIVE_TRACK', severity: 'error', message: 'No interactive track available' }] };
      }
      draft.activities[cmd.activity.id] = cmd.activity;
      const clipId = createId<'clip'>('clip');
      draft.clips[clipId] = {
        id: clipId,
        trackId: iTrackId,
        kind: 'interactive',
        activityId: cmd.activity.id,
        range: cmd.range,
      };
      draft.tracks[iTrackId]!.clipOrder.push(clipId);
      return { ok: true, changedIds: [cmd.activity.id, clipId] };
    }

    case 'replaceActivity': {
      draft.activities[cmd.activityId] = cmd.next;
      return { ok: true, changedIds: [cmd.activityId] };
    }

    case 'deleteActivity': {
      for (const clip of Object.values(draft.clips)) {
        if (clip?.kind === 'interactive' && clip.activityId === cmd.activityId) {
          const trk = draft.tracks[clip.trackId];
          if (trk) trk.clipOrder = trk.clipOrder.filter((id) => id !== clip.id);
          delete draft.clips[clip.id];
        }
      }
      delete draft.activities[cmd.activityId];
      return { ok: true, changedIds: [cmd.activityId] };
    }

    case 'addAction': {
      draft.actions[cmd.action.id] = cmd.action;
      if (cmd.action.schedule.kind !== 'event') {
        const scene = draft.scenes[cmd.action.sceneId];
        if (scene && !scene.scheduledActionOrder.includes(cmd.action.id)) {
          scene.scheduledActionOrder.push(cmd.action.id);
        }
      }
      return { ok: true, changedIds: [cmd.action.id] };
    }

    case 'replaceAction': {
      const old=draft.actions[cmd.actionId]?.schedule.timing,newTiming=cmd.next.schedule.timing;
      if(old?.kind==='range' && newTiming.kind==='range' && cmd.next.channelTracks.length){
        const delta=newTiming.range.startMs-old.range.startMs;
        if(delta && delta===newTiming.range.endMs-old.range.endMs){
          draft.actions[cmd.actionId]={...cmd.next,channelTracks:cmd.next.channelTracks.map(channel=>({...channel,
            keyframes:channel.keyframes.map(key=>({...key,timeMs:Math.max(0,key.timeMs+delta)}))}))};
          return {ok:true,changedIds:[cmd.actionId]};
        }
      }
      draft.actions[cmd.actionId] = cmd.next;
      return { ok: true, changedIds: [cmd.actionId] };
    }

    case 'deleteAction': {
      const action = draft.actions[cmd.actionId];
      if (action) {
        const scene = draft.scenes[action.sceneId];
        if (scene) {
          scene.scheduledActionOrder = scene.scheduledActionOrder.filter((id) => id !== cmd.actionId);
        }
        for (const rule of Object.values(draft.rules)) {
          if (!rule) continue;
          for (const grp of [...rule.then, ...rule.otherwise]) {
            grp.actionIds = grp.actionIds.filter((id) => id !== cmd.actionId);
          }
        }
      }
      delete draft.actions[cmd.actionId];
      return { ok: true, changedIds: [cmd.actionId] };
    }

    case 'addRule': {
      draft.rules[cmd.rule.id] = cmd.rule;
      return { ok: true, changedIds: [cmd.rule.id] };
    }

    case 'replaceRule': {
      draft.rules[cmd.ruleId] = cmd.next;
      return { ok: true, changedIds: [cmd.ruleId] };
    }

    case 'deleteRule': {
      delete draft.rules[cmd.ruleId];
      return { ok: true, changedIds: [cmd.ruleId] };
    }

    case 'updateMappingLayout': {
      draft.mappingLayouts = draft.mappingLayouts ?? {};
      draft.mappingLayouts[cmd.sceneId] = cmd.layout;
      return { ok: true, changedIds: [cmd.sceneId] };
    }

    case 'addVariable': {
      draft.variables[cmd.variable.id] = cmd.variable;
      return { ok: true, changedIds: [cmd.variable.id] };
    }

    case 'replaceVariable': {
      draft.variables[cmd.variableId] = cmd.next;
      return { ok: true, changedIds: [cmd.variableId] };
    }

    case 'deleteVariable': {
      const refs = findVariableReferences(draft, cmd.variableId);
      if (refs.length > 0) {
        return {
          ok: false,
          diagnostics: refs.map((r) => ({ code: 'REFERENCE_EXISTS', severity: 'error', message: r.description, entityId: r.entityId })),
        };
      }
      delete draft.variables[cmd.variableId];
      return { ok: true, changedIds: [cmd.variableId] };
    }

    case 'addList': {
      draft.lists[cmd.list.id] = cmd.list;
      return { ok: true, changedIds: [cmd.list.id] };
    }

    case 'replaceList': {
      draft.lists[cmd.listId] = cmd.next;
      return { ok: true, changedIds: [cmd.listId] };
    }

    case 'deleteList': {
      delete draft.lists[cmd.listId];
      return { ok: true, changedIds: [cmd.listId] };
    }

    case 'addTimer': {
      draft.timers[cmd.timer.id] = cmd.timer;
      return { ok: true, changedIds: [cmd.timer.id] };
    }

    case 'replaceTimer': {
      draft.timers[cmd.timerId] = cmd.next;
      return { ok: true, changedIds: [cmd.timerId] };
    }

    case 'deleteTimer': {
      delete draft.timers[cmd.timerId];
      return { ok: true, changedIds: [cmd.timerId] };
    }

    case 'applyArtworkDraft': {
      const nextArt = structuredClone(cmd.artwork);
      nextArt.revision += 1;

      const writePoses = (target: CharacterAsset, detached: boolean) => {
        const ids = new Map<CharacterAsset['defaultPoseId'], CharacterAsset['defaultPoseId']>();
        for (const pose of cmd.poses ?? []) {
          const source = cmd.poseArtworks?.[pose.id] ?? draft.artworks[pose.artworkId];
          if (!source) continue;
          const art = structuredClone(isDraft(source) ? current(source) : source);
          art.revision += 1;
          if (detached) art.id = createId('art');
          const id = detached ? createId<'pose'>('pose') : pose.id;
          ids.set(pose.id, id);
          draft.artworks[art.id] = art;
          draft.poses[id] = { ...pose, id, characterAssetId: target.id, artworkId: art.id, origin: 'custom' };
        }
        if (ids.size) {
          target.poseIds = [...ids.values()];
          target.defaultPoseId = ids.get(target.defaultPoseId) ?? target.poseIds[0]!;
          target.originalArtworkId = draft.poses[target.defaultPoseId]!.artworkId;
        }
        return ids;
      };

      if (cmd.entry.kind === 'existing') {
        const asset = draft.assets[cmd.entry.assetId];
        if (!asset) return { ok: false, diagnostics: [{ code: 'NOT_FOUND', severity: 'error', message: 'Target asset not found' }] };

        if (cmd.updateShared && asset.origin !== 'studio') {
          draft.artworks[nextArt.id] = nextArt;
          if (cmd.poses && asset.kind === 'character') {
            writePoses(asset, false);
          }
          asset.updatedAt = now;
          return { ok: true, changedIds: [asset.id, nextArt.id] };
        } else {
          // Detached copy (or studio asset) -> create new custom asset & remap instance
          const newAssetId = createId<'asset'>('asset');
          const newArtId = createId<'artwork'>('art');
          nextArt.id = newArtId;
          nextArt.name = cmd.newAssetName || `${nextArt.name} (Custom)`;
          draft.artworks[newArtId] = nextArt;

          if (asset.kind === 'character') {
            const newPoseId = createId<'pose'>('pose');
            const charAsset: CharacterAsset = {
              id: newAssetId,
              name: nextArt.name,
              origin: 'created',
              tags: [...asset.tags],
              createdAt: now,
              updatedAt: now,
              kind: 'character',
              originalArtworkId: newArtId,
              defaultPoseId: newPoseId,
              poseIds: [newPoseId],
              animationIds: [],
            };
            const poseIds = writePoses(charAsset, true);
            if (!poseIds.size) {
              draft.poses[newPoseId] = { id: newPoseId, characterAssetId: newAssetId, name: 'Default', artworkId: newArtId, origin: 'custom' };
            } else {
              charAsset.defaultPoseId = poseIds.get(asset.defaultPoseId) ?? charAsset.defaultPoseId;
              charAsset.originalArtworkId = draft.poses[charAsset.defaultPoseId]!.artworkId;
              delete draft.artworks[newArtId];
            }
            const sceneObjectId = cmd.entry.sceneObjectId;
            const instance = sceneObjectId && draft.objects[sceneObjectId];
            if (instance?.kind === 'character' && instance.poseOverrideId) instance.poseOverrideId = poseIds.get(instance.poseOverrideId);
            for (const originalId of asset.animationIds) {
              const original = draft.animations[originalId];
              if (!original) continue;
              const id = createId<'animation'>('anim');
              draft.animations[id] = { ...original, id, characterAssetId: newAssetId, origin: 'custom',
                sequence: original.sequence.flatMap(pose => poseIds.get(pose) ?? []) };
              charAsset.animationIds.push(id);
              for (const action of Object.values(draft.actions)) {
                if (action?.target.kind === 'object' && action.target.objectId === sceneObjectId &&
                    'type' in action.spec && (action.spec.type === 'playAnimation' || action.spec.type === 'move') && action.spec.animationId === originalId) {
                  action.spec.animationId = id;
                }
              }
            }
            draft.assets[newAssetId] = charAsset;
          } else if (asset.kind === 'artwork') {
            draft.assets[newAssetId] = {
              id: newAssetId,
              name: nextArt.name,
              origin: 'created',
              tags: [...asset.tags],
              createdAt: now,
              updatedAt: now,
              kind: 'artwork',
              role: asset.role,
              artworkId: newArtId,
            };
          }

          if (cmd.entry.sceneObjectId) {
            const obj = draft.objects[cmd.entry.sceneObjectId];
            if (obj && (obj.kind === 'artwork' || obj.kind === 'character')) {
              obj.assetId = newAssetId;
            }
          }
          return { ok: true, changedIds: [newAssetId, newArtId] };
        }
      } else {
        // New artwork asset
        const newAssetId: AssetId = createId<'asset'>('asset');
        const newArtId = nextArt.id;
        draft.artworks[newArtId] = nextArt;

        if (cmd.entry.role === 'character') {
          const poseId = createId<'pose'>('pose');
          draft.assets[newAssetId] = {
            id: newAssetId,
            name: nextArt.name,
            origin: 'created',
            tags: ['character'],
            createdAt: now,
            updatedAt: now,
            kind: 'character',
            originalArtworkId: newArtId,
            defaultPoseId: poseId,
            poseIds: [poseId],
            animationIds: [],
          };
          const character = draft.assets[newAssetId];
          if (character?.kind === 'character' && cmd.poses?.length) writePoses(character, false);
          else draft.poses[poseId] = { id: poseId, characterAssetId: newAssetId, name: 'Idle', artworkId: newArtId, origin: 'custom' };

        } else {
          draft.assets[newAssetId] = {
            id: newAssetId,
            name: nextArt.name,
            origin: 'created',
            tags: [cmd.entry.role],
            createdAt: now,
            updatedAt: now,
            kind: 'artwork',
            role: cmd.entry.role,
            artworkId: newArtId,
          };
        }

        if (cmd.entry.addToSceneId && draft.scenes[cmd.entry.addToSceneId]) {
          const scene = draft.scenes[cmd.entry.addToSceneId]!;
          if (cmd.entry.role === 'background') {
            scene.background = { kind: 'asset', assetId: newAssetId, fit: 'fill' };
          } else {
            const objId = createId<'object'>('obj');
            const obj: SceneObject =
              cmd.entry.role === 'character'
                ? {
                    id: objId,
                    sceneId: scene.id,
                    name: nextArt.name,
                    kind: 'character',
                    assetId: newAssetId,
                    transform: {
                      position: { x: 400, y: 300 },
                      size: { ...nextArt.artboard },
                      rotationDeg: 0,
                      flipX: false,
                      flipY: false,
                      anchor: { ...nextArt.registration },
                    },
                    opacity: 1,
                    editorLocked: false,
                    editorHidden: false,
                    initiallyVisible: true,
                  }
                : {
                    id: objId,
                    sceneId: scene.id,
                    name: nextArt.name,
                    kind: 'artwork',
                    assetId: newAssetId,
                    transform: {
                      position: { x: 400, y: 300 },
                      size: { ...nextArt.artboard },
                      rotationDeg: 0,
                      flipX: false,
                      flipY: false,
                      anchor: { ...nextArt.registration },
                    },
                    opacity: 1,
                    editorLocked: false,
                    editorHidden: false,
                    initiallyVisible: true,
                  };
            draft.objects[objId] = obj;
            const vTrack = scene.trackOrder.find((tid) => draft.tracks[tid]?.kind === 'visual');
            if (vTrack && draft.tracks[vTrack]) {
              const clipId = createId<'clip'>('clip');
              draft.clips[clipId] = {
                id: clipId,
                trackId: vTrack,
                kind: 'visual',
                objectId: objId,
                range: { startMs: 0, endMs: scene.duration.mode === 'fixed' ? scene.duration.endMs : 5000 },
              };
              draft.tracks[vTrack]!.clipOrder.push(clipId);
            }
          }
        }
        return { ok: true, changedIds: [newAssetId, newArtId] };
      }
    }
  }
}

export const useProjectStore = create<ProjectStoreState>((set, get) => ({
  document: null,
  lifecycle: 'closed',
  loadError: null,
  undoStack: [],
  redoStack: [],
  lastDiagnostics: [],

  openProject: (doc) => {
    set({
      document: structuredClone(doc),
      lifecycle: 'ready',
      loadError: null,
      undoStack: [],
      redoStack: [],
      lastDiagnostics: [],
    });
  },

  closeProject: () => {
    set({
      document: null,
      lifecycle: 'closed',
      loadError: null,
      undoStack: [],
      redoStack: [],
      lastDiagnostics: [],
    });
  },

  setLoading: () => set({ lifecycle: 'loading', loadError: null }),
  setLoadError: (msg) => set({ lifecycle: 'error', loadError: msg }),

  dispatch: (cmd, label) => {
    const { document, undoStack } = get();
    if (!document) {
      return { ok: false, diagnostics: [{ code: 'NO_OPEN_PROJECT', severity: 'error', message: 'No project open' }] };
    }

    let outcome: { ok: true; changedIds: string[] } | { ok: false; diagnostics: Diagnostic[] } = {
      ok: false,
      diagnostics: [],
    };

    const [nextDoc, patches, inversePatches] = produceWithPatches(document, (draft) => {
      outcome = executeCommandMutation(draft, cmd);
      if (outcome.ok) {
        draft.revision += 1;
        draft.updatedAt = nowIso();
      }
    });

    const resolvedOutcome = outcome as { ok: true; changedIds: string[] } | { ok: false; diagnostics: Diagnostic[] };
    if (!resolvedOutcome.ok) {
      set({ lastDiagnostics: resolvedOutcome.diagnostics });
      return { ok: false, diagnostics: resolvedOutcome.diagnostics };
    }

    const validationDiagnostics = validateProjectDocument(nextDoc);
    const errors = validationDiagnostics.filter((d) => d.severity === 'error');
    if (errors.length > 0) {
      set({ lastDiagnostics: errors });
      return { ok: false, diagnostics: errors };
    }

    const entry: HistoryEntry = {
      id: createId<'project'>('hist'),
      label: label ?? getCommandLabel(cmd),
      forward: patches,
      inverse: inversePatches,
      affectedEntityIds: resolvedOutcome.changedIds,
      retainedBlobIds: [],
      committedAt: nowIso(),
    };

    const nextUndo = [...undoStack, entry];
    if (nextUndo.length > MAX_HISTORY_ENTRIES) {
      nextUndo.shift();
    }

    set({
      document: nextDoc,
      undoStack: nextUndo,
      redoStack: [],
      lastDiagnostics: validationDiagnostics,
    });

    return { ok: true, revision: nextDoc.revision, changedEntityIds: resolvedOutcome.changedIds };
  },

  undo: () => {
    const { document, undoStack, redoStack } = get();
    if (!document || undoStack.length === 0) {
      return { ok: false, diagnostics: [{ code: 'NOTHING_TO_UNDO', severity: 'info', message: 'Nothing to undo' }] };
    }

    const entry = undoStack[undoStack.length - 1]!;
    // Apply inverse patches, then increment revision monotonically
    const reverted = applyPatches(document, entry.inverse as Patch[]);
    const nextDoc: ProjectDocument = {
      ...reverted,
      revision: document.revision + 1,
      updatedAt: nowIso(),
    };

    set({
      document: nextDoc,
      undoStack: undoStack.slice(0, -1),
      redoStack: [...redoStack, entry],
    });

    return { ok: true, revision: nextDoc.revision, changedEntityIds: [...entry.affectedEntityIds] };
  },

  redo: () => {
    const { document, undoStack, redoStack } = get();
    if (!document || redoStack.length === 0) {
      return { ok: false, diagnostics: [{ code: 'NOTHING_TO_REDO', severity: 'info', message: 'Nothing to redo' }] };
    }

    const entry = redoStack[redoStack.length - 1]!;
    const reapplied = applyPatches(document, entry.forward as Patch[]);
    const nextDoc: ProjectDocument = {
      ...reapplied,
      revision: document.revision + 1,
      updatedAt: nowIso(),
    };

    set({
      document: nextDoc,
      undoStack: [...undoStack, entry],
      redoStack: redoStack.slice(0, -1),
    });

    return { ok: true, revision: nextDoc.revision, changedEntityIds: [...entry.affectedEntityIds] };
  },
}));
