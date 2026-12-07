export type * from './ids';

import type {
  ActionId,
  ActivityId,
  AnimationId,
  ArtworkId,
  AssetId,
  BlobId,
  ClipId,
  ISODate,
  Id,
  KeyframeId,
  ListId,
  MarkerId,
  Ms,
  NodeId,
  ObjectId,
  PoseId,
  ProjectId,
  RegionId,
  RuleId,
  SceneId,
  StrokeId,
  TimerId,
  TrackId,
  VariableId,
} from './ids';

export type EntityMap<K extends string, T> = Partial<Record<Id<K>, T>>;

export interface Point {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface TimeRange {
  startMs: Ms;
  endMs: Ms;
}

export interface Transform {
  position: Point;
  size: Size;
  scale?: Point;
  rotationDeg: number;
  flipX: boolean;
  flipY: boolean;
  anchor: Point;
}

export type EasingPresetName =
  | 'linear'
  | 'easeIn'
  | 'easeOut'
  | 'easeInOut'
  | 'easeInBack'
  | 'easeOutBack'
  | 'easeInOutBack'
  | 'hold';

export type EasingRef =
  | { kind: 'hold' }
  | { kind: 'linear' }
  | { kind: 'bezier'; x1: number; y1: number; x2: number; y2: number; presetId?: string }
  | {
      kind: 'spring';
      mass: number;
      stiffness: number;
      damping: number;
      initialVelocity: number;
      policy: 'fixed-duration-v1';
      presetId?: string;
    };

export type Easing = EasingPresetName | EasingRef;
export type Scalar = number | string | boolean;

export const CURRENT_SCHEMA_VERSION = 1;

export interface ProjectSettings {
  canvas: Size;
  frameRate: { numerator: number; denominator: number };
  language: string;
  titleSafeGuides: boolean;
}

export interface ProjectDocument {
  schemaVersion: number;
  id: ProjectId;
  revision: number;
  name: string;
  createdAt: ISODate;
  updatedAt: ISODate;
  settings: ProjectSettings;
  sceneOrder: SceneId[];
  scenes: EntityMap<'scene', Scene>;
  assets: EntityMap<'asset', Asset>;
  artworks: EntityMap<'artwork', ArtworkDocument>;
  poses: EntityMap<'pose', CharacterPose>;
  animations: EntityMap<'animation', CharacterAnimation>;
  objects: EntityMap<'object', SceneObject>;
  tracks: EntityMap<'track', Track>;
  clips: EntityMap<'clip', Clip>;
  activities: EntityMap<'activity', Activity>;
  actions: EntityMap<'action', Action>;
  rules: EntityMap<'rule', EventRule>;
  variables: EntityMap<'variable', VariableDefinition>;
  lists: EntityMap<'list', ListDefinition>;
  timers: EntityMap<'timer', TimerDefinition>;
  mappingLayouts?: EntityMap<'scene', MappingLayout>;
}

// --- Assets & Blobs ---

export interface AssetBase {
  id: AssetId;
  name: string;
  origin: 'studio' | 'uploaded' | 'created' | 'generated';
  tags: string[];
  createdAt: ISODate;
  updatedAt: ISODate;
}

export interface BlobRef {
  blobId: BlobId;
  mimeType: string;
  byteLength: number;
  contentHash?: string;
}

export interface ArtworkAsset extends AssetBase {
  kind: 'artwork';
  role: 'object' | 'background';
  artworkId: ArtworkId;
  defaultPoseId?: PoseId;
  poseIds?: PoseId[];
  animationIds?: AnimationId[];
}

export interface CharacterAsset extends AssetBase {
  kind: 'character';
  originalArtworkId: ArtworkId;
  defaultPoseId: PoseId;
  poseIds: PoseId[];
  animationIds: AnimationId[];
}

export interface ImageAsset extends AssetBase {
  kind: 'image';
  role?: 'object' | 'character' | 'background';
  source: BlobRef;
  intrinsicSize: Size;
  defaultPoseId?: PoseId;
  poseIds?: PoseId[];
  animationIds?: AnimationId[];
}

export interface AudioAsset extends AssetBase {
  kind: 'audio';
  source: BlobRef;
  durationMs: Ms;
  sampleRate?: number;
  channels?: number;
  category: 'music' | 'effect' | 'voice' | 'other';
  generation?: {
    provider: string;
    modelVersion?: string;
    language: string;
    voiceId: string;
    voiceName?: string;
    dialogueText?: string;
    speed?: number;
    waveform?: number[];
    mock: boolean;
  };
}

export interface VideoAsset extends AssetBase {
  kind: 'video';
  source: BlobRef;
  durationMs: Ms;
  intrinsicSize: Size;
  hasAudio: boolean;
}

export type Asset = ArtworkAsset | CharacterAsset | ImageAsset | AudioAsset | VideoAsset;

// --- Artwork & Vector Geometry ---

export interface GradientStop {
  id: string;
  offset: number;
  color: string;
  opacity: number;
}

export type Paint =
  | { kind: 'solid'; color: string; opacity: number }
  | {
      kind: 'linearGradient' | 'radialGradient';
      stops: GradientStop[];
      start: Point;
      end: Point;
      opacity: number;
      units?: 'userSpaceOnUse' | 'objectBoundingBox';
    };

export interface Stroke {
  id: string;
  paint: Paint;
  width: number;
  cap: 'butt' | 'round' | 'square';
  join: 'miter' | 'round' | 'bevel';
  dash?: number[];
  enabled?: boolean;
}

export interface EffectRGBA {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface ShadowEffectParams {
  offset: Point;
  blur: number;
  spread: number;
  color: EffectRGBA;
}

export interface BlurEffectParams {
  mode: 'uniform' | 'progressive';
  radius: number;
  start: number;
  end: number;
  from: Point;
  to: Point;
}

export type VisualEffect =
  | { id: string; kind: 'shadow'; offset: Point; blur: number; color: string; opacity: number; enabled?: boolean }
  | { id: string; kind: 'blur'; radius: number; enabled?: boolean }
  | { id: string; kind: 'glow'; radius: number; color: string; opacity: number; enabled?: boolean }
  | { id: string; kind: 'outline'; width: number; color: string; enabled?: boolean }
  | { id: string; kind: 'innerShadow'; enabled: boolean; params: ShadowEffectParams }
  | {
      id: string;
      kind: 'dropShadow';
      enabled: boolean;
      params: ShadowEffectParams & { showBehindTransparentAreas: boolean };
    }
  | { id: string; kind: 'layerBlur'; enabled: boolean; params: BlurEffectParams }
  | { id: string; kind: 'backgroundBlur'; enabled: boolean; params: BlurEffectParams }
  | {
      id: string;
      kind: 'noise';
      enabled: boolean;
      params: {
        mode: 'mono' | 'duo' | 'multi';
        size: Point;
        density: number;
        monoColor: EffectRGBA;
        duoColors: [EffectRGBA, EffectRGBA];
        opacity: number;
        seed: number;
      };
    }
  | {
      id: string;
      kind: 'texture';
      enabled: boolean;
      params: { size: Point; radius: number; clipToShape: boolean; seed: number };
    }
  | {
      id: string;
      kind: 'transform3d';
      enabled: boolean;
      params: {
        rotationX: number;
        rotationY: number;
        rotationZ: number;
        depth: number;
        origin: Point;
      };
    };

export type NewEffectKind =
  | 'innerShadow'
  | 'dropShadow'
  | 'layerBlur'
  | 'backgroundBlur'
  | 'noise'
  | 'texture'
  | 'transform3d';

export interface Appearance {
  opacity: number;
  fills: { id: string; paint: Paint; enabled: boolean }[];
  strokes: Stroke[];
  effects: VisualEffect[];
}

export interface TextStyle {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  italic: boolean;
  underline: boolean;
  lineHeight: number;
  letterSpacing: number;
  align: 'left' | 'center' | 'right' | 'justify';
  direction: 'auto' | 'ltr' | 'rtl';
  language?: string;
}

export type PathCommand =
  | { kind: 'M' | 'L'; to: Point }
  | { kind: 'C'; control1: Point; control2: Point; to: Point }
  | { kind: 'Q'; control: Point; to: Point }
  | { kind: 'Z' };

export interface PathSegment {
  id: string;
  command: PathCommand;
}

export type Geometry =
  | { kind: 'path'; segments: PathSegment[]; fillRule: 'nonzero' | 'evenodd' }
  | { kind: 'rectangle'; radius: number }
  | { kind: 'ellipse' }
  | { kind: 'polygon'; points: Point[] }
  | { kind: 'star'; points: number; innerRatio: number }
  | { kind: 'line'; from: Point; to: Point; arrowStart: boolean; arrowEnd: boolean };

export interface CropRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface NodeBase {
  id: NodeId;
  name: string;
  transform: Transform;
  appearance: Appearance;
  visible: boolean;
  locked: boolean;
  maskNodeId?: NodeId;
  svgTransform?: string;
}

export type ArtworkNode = NodeBase &
  (
    | { kind: 'group'; childIds: NodeId[] }
    | { kind: 'shape'; geometry: Geometry }
    | { kind: 'text'; text: string; style: TextStyle }
    | { kind: 'image'; assetId: AssetId; crop?: CropRect }
  );

export interface ArtworkDocument {
  id: ArtworkId;
  name: string;
  revision: number;
  artboard: Size;
  registration: Point;
  rootNodeIds: NodeId[];
  nodes: EntityMap<'artworkNode', ArtworkNode>;
  documentColors: { id: string; name: string; color: string }[];
  sourceSvg?: string;
}

// --- Character Poses & Animations ---

export interface CharacterPose {
  id: PoseId;
  characterAssetId: AssetId;
  name: string;
  artworkId: ArtworkId;
  origin: 'studio' | 'custom';
  imageSource?: BlobRef;
  intrinsicSize?: Size;
  registration?: Point;
  offset?: Point;
  scale?: number;
}

export interface PoseSequenceFrame {
  id: string;
  poseId: PoseId;
  weight: number;
}

export interface CharacterAnimation {
  id: AnimationId;
  characterAssetId: AssetId;
  name: string;
  origin: 'studio' | 'custom';
  sequence: PoseId[];
  frames?: PoseSequenceFrame[];
  speed: 'slow' | 'normal' | 'fast';
  playback?: 'repeat';
}

// --- Scene & Objects ---

export type Background =
  | { kind: 'solid'; color: string }
  | { kind: 'asset'; assetId: AssetId; fit: 'fit' | 'fill' | 'stretch'; poseOverrideId?: PoseId };

export interface Scene {
  id: SceneId;
  name: string;
  background: Background;
  duration: { mode: 'auto' } | { mode: 'fixed'; endMs: Ms };
  trackOrder: TrackId[];
  scheduledActionOrder: ActionId[];
  markers: { id: MarkerId; timeMs: Ms; label: string }[];
  nextSceneId?: SceneId;
}

export interface DisplayFormat {
  kind: 'text' | 'score' | 'counter' | 'progress' | 'stars' | 'lives' | 'list' | 'timer';
  prefix?: string;
  suffix?: string;
  decimalPlaces?: number;
  maximum?: number;
}

export interface ObjectBase {
  id: ObjectId;
  sceneId: SceneId;
  name: string;
  transform: Transform;
  opacity: number;
  appearanceOverride?: Partial<Omit<Appearance, 'opacity'>>;
  editorLocked: boolean;
  editorHidden: boolean;
  initiallyVisible: boolean;
}

import type { ButtonConfig, ButtonStyleId } from './buttonStyles';
export type { ButtonConfig, ButtonStyleId };

export type SceneObject = ObjectBase &
  (
    | { kind: 'character'; assetId: AssetId; poseOverrideId?: PoseId }
    | { kind: 'artwork'; assetId: AssetId; poseOverrideId?: PoseId }
    | { kind: 'image'; assetId: AssetId; crop?: CropRect; fit: 'fit' | 'fill' | 'stretch'; poseOverrideId?: PoseId }
    | { kind: 'video'; assetId: AssetId; sourceRange: TimeRange; playbackRate: number; muted: boolean }
    | { kind: 'shape'; geometry: Geometry; appearance: Omit<Appearance, 'opacity'> }
    | { kind: 'text'; text: string; style: TextStyle; appearance: Omit<Appearance, 'opacity'> }
    | { kind: 'button'; button: ButtonConfig; appearance: Omit<Appearance, 'opacity'> }
    | { kind: 'group'; childIds: ObjectId[] }
    | {
        kind: 'dataDisplay';
        binding: ValueRef;
        format: DisplayFormat;
        style: TextStyle;
        appearance: Omit<Appearance, 'opacity'>;
      }
  );

// --- Timeline: Tracks, Clips, Keyframes, Audio ---

export type SpatialSegmentMode = 'linear' | 'cubic';
export type TangentMode = 'smooth' | 'independent';

export interface PositionSpatialMetadata {
  incoming?: Point;
  outgoing?: Point;
  tangentMode?: TangentMode;
  outgoingSegmentMode?: SpatialSegmentMode;
}

export interface Keyframe<T> {
  id: KeyframeId;
  timeMs: Ms;
  value: T;
  easingToNext: Easing;
  spatial?: PositionSpatialMetadata;
}

export type AudioEffect =
  | { id: string; kind: 'equalizer'; bands: { hz: number; gainDb: number; q: number }[] }
  | { id: string; kind: 'compressor'; thresholdDb: number; ratio: number }
  | { id: string; kind: 'reverb' | 'echo'; mix: number; decayMs: Ms };

export interface AudioClipSettings {
  sourceRange: TimeRange;
  playbackRate: number;
  loop: boolean;
  volume: number;
  muted: boolean;
  pan: number;
  fadeInMs: Ms;
  fadeOutMs: Ms;
  fadeCurve: Easing;
  volumeKeyframes: Keyframe<number>[];
  effects: AudioEffect[];
}

export interface Track {
  id: TrackId;
  sceneId: SceneId;
  name: string;
  kind: 'visual' | 'interactive' | 'audio';
  clipOrder: ClipId[];
  editorLocked: boolean;
  editorHidden: boolean;
  enabled: boolean;
  audio?: { muted: boolean; solo: boolean };
}

export interface ClipBase {
  id: ClipId;
  trackId: TrackId;
  range: TimeRange;
}

export type Clip = ClipBase &
  (
    | { kind: 'visual'; objectId: ObjectId; indefinite?: boolean }
    | { kind: 'interactive'; activityId: ActivityId }
    | { kind: 'audio'; assetId: AssetId; settings: AudioClipSettings }
  );

// --- Actions ---

export type Target =
  | { kind: 'object'; objectId: ObjectId }
  | { kind: 'activity'; activityId: ActivityId }
  | { kind: 'scene'; sceneId: SceneId }
  | { kind: 'eventObject' }
  | { kind: 'eventActivity' }
  | { kind: 'none' };

export type LocalTiming =
  | { kind: 'instant'; atMs: Ms }
  | { kind: 'range'; range: TimeRange; easing: Easing };

export type ActionSchedule =
  | { kind: 'objectTime'; ownerObjectId: ObjectId; timing: LocalTiming }
  | { kind: 'sceneTime'; timing: LocalTiming }
  | { kind: 'event'; delayMs: Ms; timing: LocalTiming };

export type EffectChannelProperty = `effect:${string}`;

export interface AnimationChannel {
  id: string;
  property:
    | 'position'
    | 'scale'
    | 'x'
    | 'y'
    | 'rotation'
    | 'scaleX'
    | 'scaleY'
    | 'width'
    | 'height'
    | 'opacity'
    | 'cornerRadius'
    | 'fill'
    | 'stroke'
    | 'color'
    | 'pose'
    | 'text'
    | 'progress'
    | EffectChannelProperty;
  keyframes: Keyframe<number | string>[];
}

export interface ActionBase {
  id: ActionId;
  sceneId: SceneId;
  name: string;
  enabled: boolean;
  target: Target;
  schedule: ActionSchedule;
  channelTracks: AnimationChannel[];
  endBehavior: 'hold' | 'restore';
}

export type Destination =
  | { kind: 'point'; position: Point }
  | { kind: 'object'; objectId: ObjectId; offset: Point }
  | { kind: 'direction'; angleDeg: number; distance: number };

export type MotionSpec =
  | { type: 'move'; destination: Destination; animationId?: AnimationId; facing?: 'fixed' | 'faceMovement' }
  | { type: 'rotate'; mode: 'by' | 'to'; angleDeg: number; direction: 'cw' | 'ccw' }
  | {
      type: 'bounce';
      direction: 'up' | 'down' | 'horizontal';
      distance: number;
      speed: 'slow' | 'normal' | 'fast';
      squashStretch: boolean;
    }
  | {
      type: 'shake';
      axis: 'horizontal' | 'vertical' | 'both' | 'rotation';
      distance: number;
      speed: 'slow' | 'normal' | 'fast';
    }
  | { type: 'scale'; mode: 'by' | 'to'; scaleX: number; scaleY: number }
  | { type: 'flip'; axis: 'horizontal' | 'vertical'; animated?: boolean }
  | { type: 'returnToPosition'; targetKind?: 'original' | 'motionStart' | 'point'; point?: Point }
  | { type: 'moveAlongPath'; segments: PathSegment[]; orientToPath: boolean };

export type Transition =
  | { kind: 'instant' }
  | { kind: 'fade' | 'scale' | 'pop' | 'reveal' }
  | { kind: 'slide'; direction: 'left' | 'right' | 'up' | 'down' };

export type AppearanceSpec =
  | { type: 'show' | 'hide'; transition: Transition }
  | {
      type: 'highlight';
      style: 'outline' | 'glow' | 'fill' | 'pulse' | 'circle' | 'box' | 'spotlight' | 'underline';
      color: string;
      intensity: number;
      width?: number;
    }
  | { type: 'changeColor'; color: string; targetPart?: 'fill' | 'stroke' | 'both' | 'textColor'; transition: Transition }
  | { type: 'changeOpacity'; opacity: number; transition: Transition }
  | { type: 'changeImage'; assetId: AssetId; transition: Transition }
  | { type: 'changePose'; poseId: PoseId; transition: Transition }
  | { type: 'changeText'; text: string; transition: Transition };

export type CharacterSpec = {
  type: 'playAnimation';
  animationId: AnimationId;
  speedMultiplier?: number;
};

export type StylePresetCategory =
  | 'basic'
  | 'enter'
  | 'cycle'
  | 'exit'
  | 'text-enter'
  | 'text-exit';

export type BasicAnimationChannel = 'position' | 'scale' | 'rotation' | 'size' | 'opacity';
export type BasicAnimationMode = 'in' | 'out' | 'custom';
export type SlideDirection = 'left' | 'right' | 'top' | 'bottom';
export type RotateDirection = 'cw' | 'ccw';
export type CustomAxis = 'x' | 'y' | 'both';
export type TextAnimateBy = 'character' | 'word' | 'line';
export type TextOrder = 'forward' | 'reverse' | 'random';

export type StyleAnimationSpec =
  | {
      kind: 'basic';
      channel: 'position';
      mode: BasicAnimationMode;
      direction: SlideDirection;
      distance: number;
      axis: CustomAxis;
      startX: number;
      startY: number;
      endX: number;
      endY: number;
    }
  | {
      kind: 'basic';
      channel: 'scale';
      mode: BasicAnimationMode;
      amountPct: number;
      axis: CustomAxis;
      linked: boolean;
      startX: number;
      startY: number;
      endX: number;
      endY: number;
    }
  | {
      kind: 'basic';
      channel: 'rotation';
      mode: BasicAnimationMode;
      direction: RotateDirection;
      amountDeg: number;
      startDeg: number;
      endDeg: number;
    }
  | {
      kind: 'basic';
      channel: 'size';
      mode: BasicAnimationMode;
      amountPx: number;
      axis: CustomAxis;
      linked: boolean;
      startW: number;
      startH: number;
      endW: number;
      endH: number;
    }
  | {
      kind: 'basic';
      channel: 'opacity';
      mode: BasicAnimationMode;
      amountPct: number;
      startPct: number;
      endPct: number;
    }
  | {
      kind: 'preset';
      presetId: string;
      presetVersion: number;
      category: Exclude<StylePresetCategory, 'basic'>;
      distance?: number;
      amount?: number;
      repeatCount?: number;
      animateBy?: TextAnimateBy;
      order?: TextOrder;
      stagger?: number;
      seed: number;
    };

export type AudioActionSpec =
  | { type: 'playSound' | 'playVoice'; assetId: AssetId; gain: number; channel: string; loop: boolean }
  | { type: 'stopSound' | 'mute' | 'unmute'; channel: string }
  | { type: 'changeVolume'; channel: string; gain: number };

export type ActivityActionSpec =
  | { type: 'select' | 'deselect' | 'enableObject' | 'disableObject' }
  | { type: 'validateAnswer' | 'submit' | 'reset' | 'retry' | 'showHint' | 'completeActivity' };

export type NavigationSpec =
  | { type: 'goToScene'; sceneId: SceneId }
  | { type: 'nextScene' | 'previousScene' | 'resumeScene' | 'finishLesson' };

export type DataActionSpec =
  | {
      type: 'modifyVariable';
      variableId: VariableId;
      op: 'set' | 'increase' | 'decrease' | 'multiply' | 'divide';
      value: ValueRef;
    }
  | { type: 'resetVariable' | 'toggleVariable'; variableId: VariableId }
  | { type: 'modifyList'; listId: ListId; op: 'append' | 'removeValue'; value: ValueRef }
  | { type: 'modifyList'; listId: ListId; op: 'insert' | 'replace'; index: number; value: ValueRef }
  | { type: 'modifyList'; listId: ListId; op: 'removeAt'; index: number }
  | { type: 'clearList' | 'resetList'; listId: ListId }
  | { type: 'timerControl'; timerId: TimerId; op: 'start' | 'pause' | 'resume' | 'stop' | 'reset' };

export type Action = ActionBase &
  (
    | { category: 'motion'; spec: MotionSpec }
    | { category: 'appearance'; spec: AppearanceSpec }
    | { category: 'character'; spec: CharacterSpec }
    | { category: 'style'; spec: StyleAnimationSpec }
    | { category: 'audio'; spec: AudioActionSpec }
    | { category: 'activity'; spec: ActivityActionSpec }
    | { category: 'navigation'; spec: NavigationSpec }
    | { category: 'data'; spec: DataActionSpec }
  );

// --- Data, Variables, Lists, Timers & Conditions ---

export type Scope =
  | { kind: 'project' }
  | { kind: 'scene'; sceneId: SceneId }
  | { kind: 'activity'; activityId: ActivityId };

export type ResetPolicy = 'session' | 'sceneEntry' | 'activityActivation' | 'manual';

export interface DataBase {
  name: string;
  scope: Scope;
  reset: ResetPolicy;
}

export type VariableDefinition = DataBase & { id: VariableId } & (
    | { valueType: 'number'; initial: number; min?: number; max?: number }
    | { valueType: 'text'; initial: string }
    | { valueType: 'boolean'; initial: boolean }
  );

export type ListDefinition = DataBase & { id: ListId; allowDuplicates: boolean } & (
    | { itemType: 'number'; initial: number[] }
    | { itemType: 'text'; initial: string[] }
    | { itemType: 'boolean'; initial: boolean[] }
  );

export interface TimerDefinition extends DataBase {
  id: TimerId;
  direction: 'up' | 'down';
  initialMs: Ms;
  clock: 'scene' | 'feedback';
  endMs?: Ms;
}

export type BuiltInKey =
  | 'attempts'
  | 'correctCount'
  | 'incorrectCount'
  | 'selectedCount'
  | 'count'
  | 'progress'
  | 'accuracy'
  | 'completed'
  | 'lastAnswer'
  | 'elapsedMs';

export type ValueRef =
  | { kind: 'literal'; value: Scalar }
  | { kind: 'variable'; variableId: VariableId }
  | { kind: 'list'; listId: ListId; read: 'items' | 'length' }
  | { kind: 'timer'; timerId: TimerId; read: 'elapsed' | 'remaining' | 'running' }
  | { kind: 'builtIn'; activityId: ActivityId; key: BuiltInKey };

export type Condition =
  | {
      kind: 'compare';
      left: ValueRef;
      op: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'contains';
      right: ValueRef;
    }
  | { kind: 'all' | 'any'; children: Condition[] }
  | { kind: 'not'; child: Condition };

// --- Events & Rules ---

export type EventTrigger =
  | { kind: 'sceneStarted' | 'sceneEnded' }
  | { kind: 'objectTapped'; objectId: ObjectId }
  | {
      kind:
        | 'activityActivated'
        | 'answerSubmitted'
        | 'activityCompleted'
        | 'hintRequested'
        | 'activityReset'
        | 'activityRetried';
      activityId: ActivityId;
    }
  | {
      kind: 'validationResult';
      activityId: ActivityId;
      result: 'correct' | 'incorrect' | 'partial' | 'ungraded';
    }
  | {
      kind: 'activityInput';
      activityId: ActivityId;
      event:
        | 'tap'
        | 'reveal'
        | 'correctStep'
        | 'incorrectStep'
        | 'drop'
        | 'connect'
        | 'stroke'
        | 'count'
        | 'listening'
        | 'processing';
    }
  | { kind: 'timerElapsed'; timerId: TimerId }
  | { kind: 'variableChanged'; variableId: VariableId };

export interface ActionGroup {
  id: string;
  mode: 'sequence' | 'parallel';
  actionIds: ActionId[];
  wait: 'none' | 'all';
}

export interface EventRule {
  id: RuleId;
  sceneId: SceneId;
  name: string;
  enabled: boolean;
  trigger: EventTrigger;
  condition?: Condition;
  then: ActionGroup[];
  otherwise: ActionGroup[];
  priority: number;
  execution: 'everyEvent' | 'oncePerAttempt' | 'oncePerActivation' | 'oncePerSession';
}

export interface MappingLayout {
  sceneId: SceneId;
  positions: { nodeKey: string; x: number; y: number }[];
  viewport: { x: number; y: number; zoom: number };
}

// --- Activities (12 Kinds) ---

export type ActivityKind =
  | 'tapClick'
  | 'multipleChoice'
  | 'dragDrop'
  | 'matchPairs'
  | 'arrangeOrder'
  | 'fillBlanks'
  | 'counting'
  | 'drawingTracing'
  | 'coloring'
  | 'voiceAnswer'
  | 'puzzle'
  | 'interactiveStory';

export type CompletionPolicy =
  | { kind: 'correct' }
  | { kind: 'submitted' }
  | { kind: 'allRequired' }
  | { kind: 'manual'; continueObjectId?: ObjectId }
  | { kind: 'condition'; condition: Condition };

export interface SelectionConfig {
  mode: 'none' | 'single' | 'multiple';
  limit?: number;
  requiredCount?: number;
  allowDeselect: boolean;
  highlight: { enabled: boolean; color: string; style: 'outline' | 'fill' | 'glow' };
}

export interface ActivityBase {
  id: ActivityId;
  sceneId: SceneId;
  name: string;
  enabled: boolean;
  templateId?: string;
  questionObjectIds: ObjectId[];
  activation: 'blocking' | 'nonBlocking';
  submission: { mode: 'instant' | 'manual'; submitObjectId?: ObjectId };
  retries: { allowed: boolean; maximumAttempts?: number; resetSelection: boolean };
  completion: CompletionPolicy;
  feedbackBarrier: 'immediate' | 'afterBlockingActions' | 'manualContinue';
}

export type TapMode =
  | 'trigger'
  | 'selectOne'
  | 'selectMultiple'
  | 'explore'
  | 'reveal'
  | 'tapInOrder';

export type InteractionStateKey =
  | 'before'
  | 'onClick'
  | 'onReveal'
  | 'correct'
  | 'incorrect'
  | 'correctStep'
  | 'incorrectStep'
  | 'hint'
  | 'completed';

export type TapOutcome = 'success' | 'failed' | 'expired' | 'cancelled';

export interface TapClickConfig {
  objectIds: ObjectId[];
  selection: SelectionConfig;
  validation:
    | { kind: 'none' }
    | { kind: 'correctObjects'; correctObjectIds: ObjectId[]; match: 'any' | 'all' }
    | { kind: 'sequence'; objectIds: ObjectId[] }
    | { kind: 'tapCount'; requiredCount: number; unique: boolean };
  purpose: 'select' | 'explore' | 'reveal' | 'trigger' | 'sequence' | 'count';
  requiredObjectIds?: ObjectId[];
  tapMode?: TapMode;
  endPolicy?: 'untilCompleted' | 'fixed';
  onCompletion?: 'resume' | 'stayPaused';
  triggerCompletion?: 'firstClick' | 'manual';
  exploreCompletion?: 'allRequired' | 'first' | 'manual';
  repeatVisits?: boolean;
  retryPolicy?: 'keepProgress' | 'restartSequence';
  targetActions?: Partial<Record<ObjectId, ActionId[]>>;
  revealTargets?: Partial<Record<ObjectId, ObjectId[]>>;
  hintObjectId?: ObjectId;
}

export interface MultipleChoiceConfig {
  options: { id: string; objectId: ObjectId; audioAssetId?: AssetId }[];
  grading: { kind: 'ungraded' } | { kind: 'graded'; correctOptionIds: string[] };
  selection: SelectionConfig;
  shuffle: boolean;
}

export interface DropTarget {
  objectId: ObjectId;
  capacity?: number;
  acceptedObjectIds: ObjectId[];
}

export interface DragDropConfig {
  draggableIds: ObjectId[];
  targets: DropTarget[];
  snap: 'none' | 'center' | 'slot';
  bounds?: ObjectId;
  returnOnWrong: boolean;
  lockOnCorrect: boolean;
  requiredPlacements: number;
  grading: 'mapped' | 'free';
}

export interface Pair {
  sourceId: ObjectId;
  targetId: ObjectId;
}

export interface MatchPairsConfig {
  sourceIds: ObjectId[];
  targetIds: ObjectId[];
  correctPairs: Pair[];
  allowMultiplePerSource: boolean;
  allowMultiplePerTarget: boolean;
  allowRemove: boolean;
  lockCorrect: boolean;
  shuffle: boolean;
  line: { color: string; width: number; style: 'straight' | 'curved' };
  requiredPairs: number;
}

export interface ArrangeOrderConfig {
  itemIds: ObjectId[];
  correctOrder: ObjectId[];
  slotIds?: ObjectId[];
  orientation: 'horizontal' | 'vertical';
  shuffle: boolean;
  snap: boolean;
  partialCorrectness: boolean;
}

export type AcceptedAnswer =
  | { kind: 'text'; value: string }
  | { kind: 'number'; value: number; tolerance: number };

export interface Blank {
  id: string;
  objectId: ObjectId;
  acceptedAnswers: AcceptedAnswer[];
  placeholder: string;
  inputType: 'text' | 'number' | 'multiline';
  maxLength?: number;
}

export interface FillBlanksConfig {
  blanks: Blank[];
  method: 'typing' | 'wordBank' | 'dragWord';
  wordBank: { id: string; label: string; objectId?: ObjectId }[];
  caseSensitive: boolean;
  ignoreWhitespace: boolean;
  normalizeUnicode: boolean;
  language: string;
  graded: boolean;
}

export interface CountingConfig {
  countableIds: ObjectId[];
  method: 'tapUnique' | 'selectiveTap' | 'increment' | 'input' | 'selectQuantity' | 'collect' | 'repeatedEvent';
  targetCount: number;
  step: number;
  min: number;
  max?: number;
  preventDuplicates: boolean;
  counterObjectId?: ObjectId;
  destinationObjectId?: ObjectId;
  decrementAllowed: boolean;
}

export interface ReferenceStroke {
  id: StrokeId;
  segments: PathSegment[];
  start?: Point;
  end?: Point;
}

export interface DrawingTracingConfig {
  mode: 'free' | 'guided';
  regionObjectId: ObjectId;
  referenceStrokes: ReferenceStroke[];
  enforceOrder: boolean;
  enforceDirection: boolean;
  tolerancePx: number;
  requiredCoverage: number;
  requiredAccuracy?: number;
  brush: { color: string; width: number };
  eraserAllowed: boolean;
}

export interface ColoringConfig {
  regions: { id: RegionId; objectId: ObjectId; artworkNodeId?: NodeId; expectedColors: string[] }[];
  palette: string[];
  mode: 'free' | 'graded';
  fillTolerance: number;
  undoAllowed: boolean;
  resetAllowed: boolean;
  requiredRegions?: number;
}

export interface VoiceAnswerConfig {
  microphoneObjectId: ObjectId;
  acceptedAnswers: AcceptedAnswer[];
  language: string;
  recordingLimitMs: Ms;
  recognitionTimeoutMs: Ms;
  grading: 'transcript' | 'pronunciation' | 'ungraded';
  pronunciationThreshold?: number;
  playbackAllowed: boolean;
  textFallback: boolean;
}

export interface PuzzleConfig {
  pieces: {
    objectId: ObjectId;
    targetPosition: Point;
    targetRotationDeg: number;
    slotObjectId?: ObjectId;
  }[];
  referenceAssetId?: AssetId;
  allowRotation: boolean;
  snapDistance: number;
  rotationToleranceDeg: number;
  shuffle: boolean;
  lockCompleted: boolean;
}

export interface InteractiveStoryConfig {
  choices: {
    id: string;
    objectId: ObjectId;
    destinationSceneId: SceneId;
    condition?: Condition;
  }[];
  fallbackSceneId?: SceneId;
  rememberChoices: boolean;
  allowPreviousChoices: boolean;
  requiredChoices?: number;
}

export type Activity = ActivityBase &
  (
    | { kind: 'tapClick'; config: TapClickConfig }
    | { kind: 'multipleChoice'; config: MultipleChoiceConfig }
    | { kind: 'dragDrop'; config: DragDropConfig }
    | { kind: 'matchPairs'; config: MatchPairsConfig }
    | { kind: 'arrangeOrder'; config: ArrangeOrderConfig }
    | { kind: 'fillBlanks'; config: FillBlanksConfig }
    | { kind: 'counting'; config: CountingConfig }
    | { kind: 'drawingTracing'; config: DrawingTracingConfig }
    | { kind: 'coloring'; config: ColoringConfig }
    | { kind: 'voiceAnswer'; config: VoiceAnswerConfig }
    | { kind: 'puzzle'; config: PuzzleConfig }
    | { kind: 'interactiveStory'; config: InteractiveStoryConfig }
  );

// --- Runtime Session & Diagnostics ---

export type PlaybackStatus =
  | 'idle'
  | 'loading'
  | 'playing'
  | 'paused'
  | 'waitingForActivity'
  | 'transitioning'
  | 'ended'
  | 'error'
  | 'disposed';

export type ActivityStatus = 'inactive' | 'active' | 'validating' | 'feedback' | 'completed' | 'cancelled';

export interface ActivityRunBase {
  activityId: ActivityId;
  activationId: string;
  attemptId: string;
  status: ActivityStatus;
  attempts: number;
  correctCount: number;
  incorrectCount: number;
  lastResult?: 'correct' | 'incorrect' | 'partial' | 'ungraded';
  lastAnswer?: Scalar;
  enabledObjectIds: ObjectId[];
  startedAtFeedbackMs: Ms;
}

export interface StudentStroke {
  points: { x: number; y: number; timeMs: Ms; pressure?: number }[];
}

export type ActivityRun = ActivityRunBase &
  (
    | {
        kind: 'tapClick';
        selectedIds: ObjectId[];
        tapHistory: ObjectId[];
        exploredIds: ObjectId[];
        revealedIds?: ObjectId[];
        acceptedOrder?: ObjectId[];
        tentativeOrder?: ObjectId[];
        failureCount?: number;
        outcome?: TapOutcome;
        beforeExecuted?: boolean;
        completedExecuted?: boolean;
      }
    | { kind: 'multipleChoice'; selectedOptionIds: string[]; optionOrder: string[] }
    | { kind: 'dragDrop'; placements: Pair[] }
    | { kind: 'matchPairs'; connections: Pair[] }
    | { kind: 'arrangeOrder'; currentOrder: ObjectId[] }
    | { kind: 'fillBlanks'; responses: Record<string, string> }
    | { kind: 'counting'; count: number; countedIds: ObjectId[] }
    | { kind: 'drawingTracing'; strokes: StudentStroke[]; coverage: number; accuracy: number }
    | { kind: 'coloring'; regionColors: Record<string, string> }
    | {
        kind: 'voiceAnswer';
        phase: 'ready' | 'listening' | 'processing' | 'failed' | 'finished';
        transcript?: string;
        errorReason?: string;
      }
    | {
        kind: 'puzzle';
        placements: { objectId: ObjectId; position: Point; rotationDeg: number; locked: boolean }[];
      }
    | { kind: 'interactiveStory'; selectedChoiceIds: string[] }
  );

export interface TimerRun {
  running: boolean;
  elapsedMs: Ms;
}

export interface RuntimeSession {
  id: string;
  projectId: ProjectId;
  projectRevision: number;
  generation: number;
  mode: 'preview' | 'test' | 'player' | 'export';
  status: PlaybackStatus;
  sceneId: SceneId;
  sceneTimeMs: Ms;
  feedbackTimeMs: Ms;
  activities: EntityMap<'activity', ActivityRun>;
  variables: EntityMap<'variable', Scalar>;
  lists: EntityMap<'list', Scalar[]>;
  timers: EntityMap<'timer', TimerRun>;
  completedExecutionKeys: string[];
  sceneHistory: SceneId[];
  randomSeed: number;
}

export interface Diagnostic {
  code: string;
  severity: 'error' | 'warning' | 'info';
  message: string;
  entityId?: string;
  fieldPath?: string;
  repairHint?: string;
}

export type CanvasToolbarToolId =
  | 'duplicate'
  | 'group'
  | 'ungroup'
  | 'flipHorizontal'
  | 'flipVertical'
  | 'delete'
  | 'alignment'
  | 'visibility'
  | 'lock'
  | 'bringToFront'
  | 'sendToBack';

export interface WorkspacePreferences {
  leftPanelWidth: number;
  timelineHeight: number;
  collapsedPanels: string[];
  timelineZoom: number;
  trackHeights: Partial<Record<TrackId, number>>;
  guidesVisible: boolean;
  gridVisible: boolean;
  canvasToolbarTools: CanvasToolbarToolId[];
}
