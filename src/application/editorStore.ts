import { create } from 'zustand';
import type {
  ActionId,
  ActivityId,
  ClipId,
  Easing,
  KeyframeId,
  Ms,
  ObjectId,
  SceneId,
  Transform,
  WorkspacePreferences,
} from '../domain/models';

export interface SelectedKeyframeRef {
  actionId: ActionId;
  property: string;
  keyId: KeyframeId;
}

export interface CopiedKeyframeItem {
  property: string;
  timeOffsetMs: Ms;
  value: number | string;
  easingToNext: Easing;
}
import type { EvaluatedObjectState } from '../engines/actions';
import { DEFAULT_PREFERENCES, LocalStoragePreferencesRepository } from '../adapters/storage/indexedDbRepo';

export type ScenePanelKey =
  | 'scenes'
  | 'layers'
  | 'assets'
  | 'activities'
  | 'data'
  | 'properties'
  | 'mapping';

export type DesignPanelKey = 'artworkLayers' | 'properties' | 'colors' | 'artboard' | 'poses';

export type SceneToolId =
  | 'select'
  | 'directSelect'
  | 'text'
  | 'shape'
  | 'line'
  | 'crop'
  | 'hand'
  | 'zoom';

export interface EditorSessionState {
  mode: 'scene' | 'design';
  activeSceneId: SceneId | null;
  selectedObjectIds: ObjectId[];
  selectedActivityId: ActivityId | null;
  selectedClipId: ClipId | null;
  selectedActionId: ActionId | null;
  selectedInteractionState: 'before' | 'correct' | 'incorrect' | 'hint' | 'completed';
  activeToolId: SceneToolId;
  activeShapeKind: 'rectangle' | 'ellipse' | 'polygon' | 'star';
  leftPanel: ScenePanelKey;
  leftPanelCollapsed: boolean;
  mappingExpanded: boolean;
  timeline: { kind: 'scene' } | { kind: 'object'; objectId: ObjectId };
  timelineCollapsed: boolean;
  expandedLayerIds: Record<string, boolean>;
  timelineLoop: boolean;
  timelinePlaying: boolean;
  timelineSnap: boolean;
  showMotionPath: boolean;
  motionPathEditMode: boolean;
  playheadMs: Ms;
  viewport: { x: number; y: number; zoom: number };
  transientTransforms: Partial<Record<ObjectId, Transform>>;
  hoverPreview: { objectId: ObjectId; evaluated: EvaluatedObjectState } | null;
  autoKeyframe: boolean;
  selectedKeys: SelectedKeyframeRef[];
  copiedKeys: CopiedKeyframeItem[];
  preferences: WorkspacePreferences;
  canvasPickRequest: {
    label: string;
    onPickObject?: (objectId: ObjectId) => void;
    onPickPoint?: (x: number, y: number) => void;
  } | null;

  setMode: (mode: 'scene' | 'design') => void;
  setActiveScene: (sceneId: SceneId) => void;
  selectObjects: (objectIds: ObjectId[], additive?: boolean) => void;
  selectActivity: (activityId: ActivityId | null) => void;
  selectClip: (clipId: ClipId | null) => void;
  selectAction: (actionId: ActionId | null) => void;
  setInteractionState: (state: EditorSessionState['selectedInteractionState']) => void;
  setActiveTool: (tool: SceneToolId) => void;
  setActiveShapeKind: (kind: EditorSessionState['activeShapeKind']) => void;
  setLeftPanel: (panel: ScenePanelKey) => void;
  toggleLeftPanelCollapsed: () => void;
  setMappingExpanded: (expanded: boolean) => void;
  openObjectTimeline: (objectId: ObjectId) => void;
  closeObjectTimeline: () => void;
  toggleTimelineCollapsed: () => void;
  toggleLayerExpanded: (objectId: ObjectId) => void;
  setLayerExpanded: (objectId: ObjectId, expanded: boolean) => void;
  setTimelineLoop: (loop: boolean) => void;
  setTimelinePlaying: (playing: boolean) => void;
  toggleTimelinePlaying: () => void;
  setTimelineSnap: (snap: boolean) => void;
  setShowMotionPath: (show: boolean) => void;
  setMotionPathEditMode: (editing: boolean) => void;
  setPlayheadMs: (ms: Ms) => void;
  setViewport: (viewport: Partial<{ x: number; y: number; zoom: number }>) => void;
  setTransientTransform: (objectId: ObjectId, transform: Transform | null) => void;
  clearTransientTransforms: () => void;
  setHoverPreview: (preview: { objectId: ObjectId; evaluated: EvaluatedObjectState } | null) => void;
  setAutoKeyframe: (enabled: boolean) => void;
  setSelectedKeys: (keys: SelectedKeyframeRef[]) => void;
  toggleKeySelection: (ref: SelectedKeyframeRef, additive: boolean) => void;
  setCopiedKeys: (keys: CopiedKeyframeItem[]) => void;
  updatePreferences: (patch: Partial<WorkspacePreferences>) => void;
  startCanvasPick: (req: EditorSessionState['canvasPickRequest']) => void;
  cancelCanvasPick: () => void;
}

const prefsRepo = new LocalStoragePreferencesRepository();

export const useEditorStore = create<EditorSessionState>((set, get) => ({
  mode: 'scene',
  activeSceneId: null,
  selectedObjectIds: [],
  selectedActivityId: null,
  selectedClipId: null,
  selectedActionId: null,
  selectedInteractionState: 'before',
  activeToolId: 'select',
  activeShapeKind: 'rectangle',
  leftPanel: 'scenes',
  leftPanelCollapsed: false,
  mappingExpanded: false,
  timeline: { kind: 'scene' },
  timelineCollapsed: false,
  expandedLayerIds: {},
  timelineLoop: false,
  timelinePlaying: false,
  timelineSnap: true,
  showMotionPath: true,
  motionPathEditMode: false,
  playheadMs: 0,
  viewport: { x: 0, y: 0, zoom: 0.45 },
  transientTransforms: {},
  hoverPreview: null,
  autoKeyframe: false,
  selectedKeys: [],
  copiedKeys: [],
  preferences: typeof window !== 'undefined' ? prefsRepo.load() : { ...DEFAULT_PREFERENCES },
  canvasPickRequest: null,

  setMode: (mode) => set({ mode, hoverPreview: null, timelinePlaying: false }),

  setActiveScene: (sceneId) =>
    set({
      activeSceneId: sceneId,
      selectedObjectIds: [],
      selectedActivityId: null,
      selectedClipId: null,
      selectedActionId: null,
      hoverPreview: null,
      timeline: { kind: 'scene' },
      timelinePlaying: false,
      playheadMs: 0,
    }),

  selectObjects: (objectIds, additive = false) => {
    const current = get().selectedObjectIds;
    const next = additive
      ? Array.from(new Set([...current, ...objectIds]))
      : objectIds;
    set({
      selectedObjectIds: next,
      selectedActivityId: next.length > 0 ? null : get().selectedActivityId,
      selectedActionId: null,
      hoverPreview: null,
      leftPanel: next.length > 0 ? 'properties' : get().leftPanel,
      leftPanelCollapsed: next.length > 0 ? false : get().leftPanelCollapsed,
    });
  },

  selectActivity: (activityId) =>
    set({
      selectedActivityId: activityId,
      selectedObjectIds: [],
      selectedActionId: null,
      leftPanel: activityId ? 'properties' : get().leftPanel,
      leftPanelCollapsed: activityId ? false : get().leftPanelCollapsed,
    }),

  selectClip: (clipId) => set({ selectedClipId: clipId }),
  selectAction: (actionId) => set(actionId ? { selectedActionId: actionId, leftPanel: 'properties', leftPanelCollapsed: false } : { selectedActionId: null }),
  setInteractionState: (selectedInteractionState) => set({ selectedInteractionState }),
  setActiveTool: (activeToolId) => set({ activeToolId }),
  setActiveShapeKind: (activeShapeKind) => set({ activeShapeKind }),
  setLeftPanel: (leftPanel) => set({ leftPanel, leftPanelCollapsed: false }),
  toggleLeftPanelCollapsed: () => set((s) => ({ leftPanelCollapsed: !s.leftPanelCollapsed })),
  setMappingExpanded: (mappingExpanded) => set({ mappingExpanded }),
  openObjectTimeline: (objectId) => set({ timeline: { kind: 'object', objectId }, timelineCollapsed: false }),
  closeObjectTimeline: () => set({ timeline: { kind: 'scene' } }),
  toggleTimelineCollapsed: () => set((s) => ({ timelineCollapsed: !s.timelineCollapsed })),
  toggleLayerExpanded: (objectId) =>
    set((s) => ({
      expandedLayerIds: {
        ...s.expandedLayerIds,
        [objectId]: !s.expandedLayerIds[objectId],
      },
    })),
  setLayerExpanded: (objectId, expanded) =>
    set((s) => ({
      expandedLayerIds: {
        ...s.expandedLayerIds,
        [objectId]: expanded,
      },
    })),
  setTimelineLoop: (timelineLoop) => set({ timelineLoop }),
  setTimelinePlaying: (timelinePlaying) => set({ timelinePlaying }),
  toggleTimelinePlaying: () => set((s) => ({ timelinePlaying: !s.timelinePlaying })),
  setTimelineSnap: (timelineSnap) => set({ timelineSnap }),
  setShowMotionPath: (showMotionPath) => set({ showMotionPath }),
  setMotionPathEditMode: (motionPathEditMode) => set({ motionPathEditMode }),
  setPlayheadMs: (ms) => set({ playheadMs: Math.max(0, Math.round(ms)) }),
  setViewport: (patch) => set((s) => ({ viewport: { ...s.viewport, ...patch } })),

  setTransientTransform: (objectId, transform) =>
    set((s) => {
      const next = { ...s.transientTransforms };
      if (transform) next[objectId] = transform;
      else delete next[objectId];
      return { transientTransforms: next };
    }),

  clearTransientTransforms: () => set({ transientTransforms: {} }),
  setHoverPreview: (hoverPreview) => set({ hoverPreview }),
  setAutoKeyframe: (autoKeyframe) => set({ autoKeyframe }),
  setSelectedKeys: (selectedKeys) => set({ selectedKeys }),
  toggleKeySelection: (ref, additive) =>
    set((s) => {
      const exists = s.selectedKeys.some(
        (k) => k.actionId === ref.actionId && k.property === ref.property && k.keyId === ref.keyId
      );
      if (!additive) return { selectedKeys: [ref] };
      if (exists) {
        return {
          selectedKeys: s.selectedKeys.filter(
            (k) => !(k.actionId === ref.actionId && k.property === ref.property && k.keyId === ref.keyId)
          ),
        };
      }
      return { selectedKeys: [...s.selectedKeys, ref] };
    }),
  setCopiedKeys: (copiedKeys) => set({ copiedKeys }),

  updatePreferences: (patch) =>
    set((s) => {
      const next = { ...s.preferences, ...patch };
      prefsRepo.save(next);
      return { preferences: next };
    }),

  startCanvasPick: (canvasPickRequest) => set({ canvasPickRequest }),
  cancelCanvasPick: () => set({ canvasPickRequest: null }),
}));
