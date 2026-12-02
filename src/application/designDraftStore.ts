import { create } from 'zustand';
import { createId } from '../domain/ids';
import type {
  ArtworkDocument,
  ArtworkNode,
  AssetId,
  CharacterPose,
  NodeId,
  ObjectId,
  PoseId,
} from '../domain/models';
import type { DesignPanelKey } from './editorStore';

export type DesignToolId =
  | 'select'
  | 'node'
  | 'pen'
  | 'pencil'
  | 'brush'
  | 'shape'
  | 'line'
  | 'text'
  | 'gradient'
  | 'eyedropper'
  | 'eraser'
  | 'scissors'
  | 'hand'
  | 'zoom';

export interface DesignDraftState {
  active: boolean;
  entry:
    | { kind: 'existing'; assetId: AssetId; poseId?: PoseId; sceneObjectId?: ObjectId; isStudioAsset: boolean }
    | { kind: 'new'; role: 'character' | 'object' | 'background' }
    | null;
  artwork: ArtworkDocument | null;
  poses: CharacterPose[];
  poseArtworks: Record<PoseId, ArtworkDocument>;
  activePoseId: PoseId | null;
  onionSkinEnabled: boolean;
  dirty: boolean;
  selectedNodeIds: NodeId[];
  activeTool: DesignToolId;
  activeShapeKind: 'rectangle' | 'ellipse' | 'polygon' | 'star';
  activePanel: DesignPanelKey;
  fillColor: string;
  strokeColor: string;
  strokeWidth: number;
  zoom: number;
  undoStack: ArtworkDocument[];
  redoStack: ArtworkDocument[];

  openExistingDraft: (params: {
    assetId: AssetId;
    artwork: ArtworkDocument;
    poses?: CharacterPose[];
    poseArtworks?: Record<PoseId, ArtworkDocument>;
    activePoseId?: PoseId;
    sceneObjectId?: ObjectId;
    isStudioAsset: boolean;
  }) => void;
  openNewDraft: (role: 'character' | 'object' | 'background', sceneSize: { width: number; height: number }) => void;
  closeDraft: () => void;
  mutateArtwork: (updater: (art: ArtworkDocument) => ArtworkDocument) => void;
  selectNodes: (nodeIds: NodeId[]) => void;
  setActiveTool: (tool: DesignToolId) => void;
  setActiveShapeKind: (kind: DesignDraftState['activeShapeKind']) => void;
  setActivePanel: (panel: DesignPanelKey) => void;
  setFillColor: (color: string) => void;
  setStrokeColor: (color: string) => void;
  setStrokeWidth: (width: number) => void;
  setZoom: (zoom: number) => void;
  toggleOnionSkin: () => void;
  switchPose: (poseId: PoseId) => void;
  addPose: (name: string, duplicateCurrent: boolean) => void;
  undoDraft: () => void;
  redoDraft: () => void;
}

export const useDesignDraftStore = create<DesignDraftState>((set, get) => ({
  active: false,
  entry: null,
  artwork: null,
  poses: [],
  poseArtworks: {},
  activePoseId: null,
  onionSkinEnabled: false,
  dirty: false,
  selectedNodeIds: [],
  activeTool: 'select',
  activeShapeKind: 'rectangle',
  activePanel: 'artworkLayers',
  fillColor: '#8B7CF6',
  strokeColor: '#1E293B',
  strokeWidth: 4,
  zoom: 1,
  undoStack: [],
  redoStack: [],

  openExistingDraft: ({ assetId, artwork, poses = [], poseArtworks = {}, activePoseId, sceneObjectId, isStudioAsset }) => {
    const clonedArt = structuredClone(artwork);
    set({
      active: true,
      entry: { kind: 'existing', assetId, poseId: activePoseId, sceneObjectId, isStudioAsset },
      artwork: clonedArt,
      poses: structuredClone(poses),
      poseArtworks: structuredClone(poseArtworks),
      activePoseId: activePoseId ?? null,
      onionSkinEnabled: false,
      dirty: false,
      selectedNodeIds: [],
      activeTool: 'select',
      activePanel: 'artworkLayers',
      undoStack: [],
      redoStack: [],
      zoom: 1,
    });
  },

  openNewDraft: (role, sceneSize) => {
    const artboard = role === 'background' ? { ...sceneSize } : { width: 512, height: 512 };
    const artId = createId<'artwork'>('art');
    const newArt: ArtworkDocument = {
      id: artId,
      name: role === 'character' ? 'New Character' : role === 'background' ? 'New Background' : 'New Object',
      revision: 1,
      artboard,
      registration: { x: 0.5, y: 0.5 },
      rootNodeIds: [],
      nodes: {},
      documentColors: [
        { id: 'dc1', name: 'Accent', color: '#8B7CF6' },
        { id: 'dc2', name: 'Coral', color: '#F87171' },
        { id: 'dc3', name: 'Sunshine', color: '#FACC15' },
        { id: 'dc4', name: 'Leaf', color: '#4ADE80' },
      ],
    };
    const pose: CharacterPose | undefined = role === 'character' ? {
      id: createId('pose'), characterAssetId: createId('asset'), name: 'Idle', artworkId: artId, origin: 'custom',
    } : undefined;
    set({
      active: true,
      entry: { kind: 'new', role },
      artwork: newArt,
      poses: pose ? [pose] : [],
      poseArtworks: pose ? { [pose.id]: newArt } : {},
      activePoseId: pose?.id ?? null,
      onionSkinEnabled: false,
      dirty: true,
      selectedNodeIds: [],
      activeTool: 'shape',
      activePanel: 'artworkLayers',
      undoStack: [],
      redoStack: [],
      zoom: 1,
    });
  },

  closeDraft: () =>
    set({
      active: false,
      entry: null,
      artwork: null,
      poses: [],
      poseArtworks: {},
      activePoseId: null,
      dirty: false,
      selectedNodeIds: [],
      undoStack: [],
      redoStack: [],
    }),

  mutateArtwork: (updater) => {
    const { artwork, undoStack, activePoseId, poseArtworks } = get();
    if (!artwork) return;
    const prev = structuredClone(artwork);
    const next = updater(structuredClone(artwork));
    const nextPoses = activePoseId ? { ...poseArtworks, [activePoseId]: next } : poseArtworks;
    set({
      artwork: next,
      poseArtworks: nextPoses,
      dirty: true,
      undoStack: [...undoStack.slice(-49), prev],
      redoStack: [],
    });
  },

  selectNodes: (selectedNodeIds) => set({ selectedNodeIds }),
  setActiveTool: (activeTool) => set({ activeTool }),
  setActiveShapeKind: (activeShapeKind) => set({ activeShapeKind }),
  setActivePanel: (activePanel) => set({ activePanel }),
  setFillColor: (fillColor) => set({ fillColor }),
  setStrokeColor: (strokeColor) => set({ strokeColor }),
  setStrokeWidth: (strokeWidth) => set({ strokeWidth }),
  setZoom: (zoom) => set({ zoom: Math.max(0.15, Math.min(4, zoom)) }),
  toggleOnionSkin: () => set((s) => ({ onionSkinEnabled: !s.onionSkinEnabled })),

  switchPose: (poseId) => {
    const { poseArtworks, activePoseId, artwork } = get();
    const updatedMap = { ...poseArtworks };
    if (activePoseId && artwork) {
      updatedMap[activePoseId] = structuredClone(artwork);
    }
    const targetArt = updatedMap[poseId];
    if (!targetArt) return;
    set({
      activePoseId: poseId,
      artwork: structuredClone(targetArt),
      poseArtworks: updatedMap,
      selectedNodeIds: [],
      undoStack: [],
      redoStack: [],
    });
  },

  addPose: (name, duplicateCurrent) => {
    const { artwork, poses, poseArtworks, entry } = get();
    if (!artwork) return;
    const newPoseId = createId<'pose'>('pose');
    const newArtId = createId<'artwork'>('art');
    const newArt: ArtworkDocument = duplicateCurrent
      ? { ...structuredClone(artwork), id: newArtId, name: `${artwork.name} (${name})` }
      : {
          id: newArtId,
          name: `${name}`,
          revision: 1,
          artboard: { ...artwork.artboard },
          registration: { ...artwork.registration },
          rootNodeIds: [],
          nodes: {},
          documentColors: [...artwork.documentColors],
        };
    const charId = entry?.kind === 'existing' ? entry.assetId : createId<'asset'>('asset');
    const newPose: CharacterPose = {
      id: newPoseId,
      characterAssetId: charId,
      name,
      artworkId: newArtId,
      origin: 'custom',
    };
    set({
      poses: [...poses, newPose],
      poseArtworks: { ...poseArtworks, [newPoseId]: newArt },
      activePoseId: newPoseId,
      artwork: structuredClone(newArt),
      dirty: true,
      selectedNodeIds: [],
    });
  },

  undoDraft: () => {
    const { artwork, undoStack, redoStack } = get();
    if (!artwork || undoStack.length === 0) return;
    const prev = undoStack[undoStack.length - 1]!;
    set({
      artwork: prev,
      poseArtworks: get().activePoseId ? { ...get().poseArtworks, [get().activePoseId!]: prev } : get().poseArtworks,
      undoStack: undoStack.slice(0, -1),
      redoStack: [...redoStack, structuredClone(artwork)],
    });
  },

  redoDraft: () => {
    const { artwork, undoStack, redoStack } = get();
    if (!artwork || redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1]!;
    set({
      artwork: next,
      poseArtworks: get().activePoseId ? { ...get().poseArtworks, [get().activePoseId!]: next } : get().poseArtworks,
      undoStack: [...undoStack, structuredClone(artwork)],
      redoStack: redoStack.slice(0, -1),
    });
  },
}));

export function createNewArtworkNode(
  kind: 'rectangle' | 'ellipse' | 'polygon' | 'star' | 'text',
  x: number,
  y: number,
  w: number,
  h: number,
  fillColor: string,
  strokeColor: string,
  strokeWidth: number
): ArtworkNode {
  const id = createId<'artworkNode'>('node');
  const base = {
    id,
    name: kind.charAt(0).toUpperCase() + kind.slice(1),
    transform: {
      position: { x, y },
      size: { width: w, height: h },
      rotationDeg: 0,
      flipX: false,
      flipY: false,
      anchor: { x: 0.5, y: 0.5 },
    },
    appearance: {
      opacity: 1,
      fills: [{ id: 'f1', paint: { kind: 'solid' as const, color: fillColor, opacity: 1 }, enabled: true }],
      strokes:
        strokeWidth > 0
          ? [
              {
                id: 's1',
                paint: { kind: 'solid' as const, color: strokeColor, opacity: 1 },
                width: strokeWidth,
                cap: 'round' as const,
                join: 'round' as const,
                enabled: true,
              },
            ]
          : [],
      effects: [],
    },
    visible: true,
    locked: false,
  };

  if (kind === 'text') {
    return {
      ...base,
      kind: 'text',
      text: 'Label',
      style: {
        fontFamily: 'Inter',
        fontSize: 36,
        fontWeight: 600,
        italic: false,
        underline: false,
        lineHeight: 1.2,
        letterSpacing: 0,
        align: 'center',
        direction: 'auto',
      },
    };
  }

  if (kind === 'polygon') {
    return {
      ...base,
      kind: 'shape',
      geometry: {
        kind: 'polygon',
        points: [
          { x: w / 2, y: 0 },
          { x: w, y: h },
          { x: 0, y: h },
        ],
      },
    };
  }

  if (kind === 'star') {
    return {
      ...base,
      kind: 'shape',
      geometry: { kind: 'star', points: 5, innerRatio: 0.45 },
    };
  }

  if (kind === 'ellipse') {
    return { ...base, kind: 'shape', geometry: { kind: 'ellipse' } };
  }

  return { ...base, kind: 'shape', geometry: { kind: 'rectangle', radius: 12 } };
}
