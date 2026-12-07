import type {
  Action,
  ActionId,
  Activity,
  ActivityId,
  AnimationId,
  ArtworkDocument,
  Asset,
  AssetId,
  AudioAsset,
  Background,
  BlobRef,
  CharacterAnimation,
  CharacterPose,
  Clip,
  ClipId,
  Diagnostic,
  EventRule,
  ListDefinition,
  ListId,
  MappingLayout,
  Ms,
  ObjectId,
  PoseId,
  ProjectSettings,
  RuleId,
  Scene,
  SceneId,
  SceneObject,
  TimeRange,
  TimerDefinition,
  TimerId,
  Track,
  TrackId,
  Transform,
  VariableDefinition,
  VariableId,
} from '../domain/models';

export type EditorCommand =
  | { type: 'renameProject'; name: string }
  | { type: 'updateProjectSettings'; settings: Partial<ProjectSettings> }
  | { type: 'addScene'; name?: string; afterSceneId?: SceneId }
  | { type: 'renameScene'; sceneId: SceneId; name: string }
  | { type: 'duplicateScene'; sceneId: SceneId }
  | { type: 'reorderScenes'; sceneOrder: SceneId[] }
  | { type: 'deleteScene'; sceneId: SceneId; strategy?: 'rejectIfReferenced' | 'removeExplicitDependencies' }
  | { type: 'updateScene'; sceneId: SceneId; patch: Partial<Pick<Scene, 'name' | 'background' | 'duration' | 'nextSceneId' | 'markers'>> }
  | { type: 'setSceneBackground'; sceneId: SceneId; background: Background }
  | { type: 'addTrack'; sceneId: SceneId; kind: Track['kind']; name?: string }
  | { type: 'updateTrack'; trackId: TrackId; patch: Partial<Pick<Track, 'name' | 'enabled' | 'editorLocked' | 'editorHidden' | 'audio'>> }
  | { type: 'deleteTrack'; trackId: TrackId }
  | { type: 'addSceneObject'; sceneId: SceneId; trackId?: TrackId; object: SceneObject; range?: TimeRange; skipClip?: boolean }
  | { type: 'updateSceneObject'; objectId: ObjectId; patch: Partial<SceneObject> }
  | { type: 'removeObjectEffect'; objectId: ObjectId; effectId: string }
  | { type: 'transformObjects'; objectIds: ObjectId[]; transforms: Transform[] }
  | { type: 'duplicateObjects'; objectIds: ObjectId[] }
  | { type: 'deleteObjects'; objectIds: ObjectId[]; strategy?: 'rejectIfReferenced' | 'removeExplicitDependencies' }
  | { type: 'groupObjects'; sceneId: SceneId; objectIds: ObjectId[]; name?: string }
  | { type: 'ungroupObject'; groupId: ObjectId }
  | { type: 'reorderGroupChildren'; groupId: ObjectId; childIds: ObjectId[] }
  | { type: 'reorderClip'; trackId: TrackId; clipOrder: ClipId[] }
  | { type: 'moveClip'; clipId: ClipId; startMs: Ms; targetTrackId?: TrackId }
  | { type: 'trimClip'; clipId: ClipId; range: TimeRange; indefinite?: boolean }
  | { type: 'updateAudioClip'; clipId: ClipId; patch: Partial<Extract<Clip, { kind: 'audio' }>['settings']> }
  | { type: 'insertAudioClip'; assetId: AssetId; trackId: TrackId; startMs: Ms }
  | { type: 'splitAudioClip'; clipId: ClipId; splitAtMs: Ms }
  | { type: 'deleteClip'; clipId: ClipId }
  | { type: 'addAsset'; asset: Asset; artwork?: ArtworkDocument; poses?: CharacterPose[]; animations?: CharacterAnimation[] }
  | {
      type: 'replaceAudioAsset';
      assetId: AssetId;
      name?: string;
      source: BlobRef;
      durationMs: Ms;
      sampleRate?: number;
      channels?: number;
      generation?: AudioAsset['generation'];
    }
  | { type: 'renameAsset'; assetId: AssetId; name: string }
  | { type: 'setAssetRole'; assetId: AssetId; role: 'object' | 'character' | 'background' }
  | { type: 'duplicateAsset'; assetId: AssetId }
  | { type: 'deleteAsset'; assetId: AssetId }
  | { type: 'addPosesToAsset'; assetId: AssetId; poses: CharacterPose[]; artworks?: ArtworkDocument[] }
  | { type: 'updatePose'; poseId: PoseId; patch: Partial<Pick<CharacterPose, 'name' | 'registration' | 'offset' | 'scale'>> }
  | { type: 'reorderPoses'; assetId: AssetId; poseIds: PoseId[] }
  | { type: 'deletePose'; assetId: AssetId; poseId: PoseId; replacementPoseId?: PoseId }
  | { type: 'addAnimation'; animation: CharacterAnimation }
  | { type: 'updateAnimation'; animationId: AnimationId; patch: Partial<CharacterAnimation> }
  | { type: 'duplicateAnimation'; animationId: AnimationId }
  | { type: 'deleteAnimation'; animationId: AnimationId; removeInstances?: boolean }
  | { type: 'addActivity'; sceneId: SceneId; trackId?: TrackId; activity: Activity; range: TimeRange }
  | { type: 'replaceActivity'; activityId: ActivityId; next: Activity }
  | { type: 'deleteActivity'; activityId: ActivityId }
  | { type: 'addAction'; action: Action }
  | { type: 'replaceAction'; actionId: ActionId; next: Action }
  | { type: 'deleteAction'; actionId: ActionId }
  | { type: 'addRule'; rule: EventRule }
  | { type: 'replaceRule'; ruleId: RuleId; next: EventRule }
  | { type: 'deleteRule'; ruleId: RuleId }
  | { type: 'updateMappingLayout'; sceneId: SceneId; layout: MappingLayout }
  | { type: 'addVariable'; variable: VariableDefinition }
  | { type: 'replaceVariable'; variableId: VariableId; next: VariableDefinition }
  | { type: 'deleteVariable'; variableId: VariableId }
  | { type: 'addList'; list: ListDefinition }
  | { type: 'replaceList'; listId: ListId; next: ListDefinition }
  | { type: 'deleteList'; listId: ListId }
  | { type: 'addTimer'; timer: TimerDefinition }
  | { type: 'replaceTimer'; timerId: TimerId; next: TimerDefinition }
  | { type: 'deleteTimer'; timerId: TimerId }
  | {
      type: 'applyArtworkDraft';
      entry:
        | { kind: 'existing'; assetId: AssetId; poseId?: PoseId; sceneObjectId?: ObjectId }
        | { kind: 'new'; role: 'character' | 'object' | 'background'; addToSceneId?: SceneId };
      artwork: ArtworkDocument;
      poses?: CharacterPose[];
      poseArtworks?: Record<PoseId, ArtworkDocument>;
      updateShared: boolean;
      newAssetName?: string;
    }
  | { type: 'batch'; commands: EditorCommand[]; label?: string };

export type CommandResult =
  | { ok: true; revision: number; changedEntityIds: string[] }
  | { ok: false; diagnostics: Diagnostic[] };
