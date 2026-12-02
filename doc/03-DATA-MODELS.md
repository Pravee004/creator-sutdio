# Canopy Studio — Canonical Data Models & Domain Contracts

**Document:** `03-DATA-MODELS.md`  
**Version:** 1.0  
**Status:** Proposed implementation contracts aligned with approved product direction  
**Audience:** Codex and Studio developers  
**Companion documents:** `01-TECH-STACK.md`, `02-SYSTEM-ARCHITECTURE.md`  
**Scope:** Authored project schema, asset and artwork models, scene instances, tracks, timing, actions, activities, rules, data, runtime state, validation and migration.

## 1. Purpose and non-negotiable rules

Use a single canonical, serializable authored model across Scene Mode and Design Mode. The approved left-only workspace, spacious canvas and visual-first contextual controls must consume this model through selectors and validated commands. Data complexity must not translate into complex forms. This document defines TypeScript contracts, not a new UI layout or a database implementation.

- Scene Mode combines video and interactive authoring. Design Mode creates or edits artwork and poses, not scene behavior.
- Separate reusable artwork and character assets from scene-specific instances.
- Visual object lifetime belongs to its scene clip. Motion and appearance assignments belong to canonical behaviors, not duplicate scene clips.
- Properties, Object Timeline, Scene Timeline and Mapping are editing views of the same records.
- Preview and the final player use the same runtime; student state never changes authored definitions.
- Stable IDs are used for every reference. Names are editable labels, never foreign keys.
- Use React and TypeScript, BEM/SCSS, mock repositories and local persistence as defined in companion documents.
- Preserve existing compatible models and migrate safely. The following contracts are target shapes, not evidence of the existing repository schema. Do not introduce a parallel domain model just to match this document.

## 2. Ownership and relationships

```mermaid
flowchart TD
    P[Project] --> S[Scenes]
    P --> A[Assets]
    P --> D[Data definitions]
    S --> T[Tracks and clips]
    S --> I[Scene instances]
    S --> Q[Activities]
    P --> B[Behavior records]
    B --> R[Event rules]
    T --> I
    T --> Q
    I --> A
    A --> W[Artwork documents]
    A --> H[Character poses and animations]
    R --> B
    R --> D
```

| Record | Canonical owner | Never duplicate in |
|---|---|---|
| Asset bytes | Blob repository | JSON project, clip, history patches |
| Artwork geometry | Artwork document | Scene transform, renderer cache |
| Pose order and speed | Character animation definition | Each scene assignment |
| Scene object transform | Scene instance | Asset, clip |
| Scene clip start/end | Clip | Instance, properties panel |
| Object-local action time/keyframes | Behavior | Timeline view, motion card |
| Correct answer and configuration | Activity definition | Template, runtime feedback UI |
| Rules and action sequence | Behavior graph | Mapping nodes or storyboard cards |
| Initial variable values | Data definitions | Dynamic display |
| Current variable values | Runtime session | Saved authored project |

## 3. Common TypeScript primitives

Use branded IDs or an equivalent typed identifier approach. Runtime schemas must validate actual strings and references; TypeScript branding alone provides no runtime safety. All snippets together describe a proposed domain contract and should be integrated into feature modules rather than pasted into one monolithic file.

```ts
type Id<K extends string> = string & { readonly __kind: K };
type ProjectId = Id<'project'>;
type SceneId = Id<'scene'>;
type AssetId = Id<'asset'>;
type BlobId = Id<'blob'>;
type ArtworkId = Id<'artwork'>;
type NodeId = Id<'artworkNode'>;
type PoseId = Id<'pose'>;
type AnimationId = Id<'animation'>;
type ObjectId = Id<'object'>;
type TrackId = Id<'track'>;
type ClipId = Id<'clip'>;
type ActivityId = Id<'activity'>;
type ActionId = Id<'action'>;
type RuleId = Id<'rule'>;
type KeyframeId = Id<'keyframe'>;
type VariableId = Id<'variable'>;
type ListId = Id<'list'>;
type TimerId = Id<'timer'>;
type MarkerId = Id<'marker'>;
type RegionId = Id<'region'>;
type StrokeId = Id<'stroke'>;
type ISODate = string;
type Ms = number; // validated non-negative safe integer

type EntityMap<K extends string, T> = Partial<Record<Id<K>, T>>;
interface Point { x: number; y: number }
interface Size { width: number; height: number }
interface TimeRange { startMs: Ms; endMs: Ms }
interface Transform {
  position: Point;
  size: Size;
  rotationDeg: number;
  flipX: boolean;
  flipY: boolean;
  anchor: Point; // normalized local registration point, not necessarily exposed in inspector
}
type Easing = 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'hold';
type Scalar = number | string | boolean;
```

Time ranges use half-open intervals `[startMs, endMs)`; instantaneous actions use timestamps instead of zero-length clips. Use integer milliseconds as the proposed canonical unit, and rational frame rates for export conversion. Verify existing timing precision before migration. Geometry uses finite scene/artboard logical pixels, not device pixels or viewport coordinates. Percent inputs are derived from scene dimensions or explicitly identified reference dimensions. Angle is degrees; opacity is 0–1 internally, 0–100% in UI. Numeric values cannot contain NaN or Infinity. Store colors as validated canonical color values (hex examples below); alpha is separate where applicable. Keep ordering explicit via ID arrays; do not rely on object key order.

## 4. Project document

```ts
interface ProjectDocument {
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
}
interface ProjectSettings {
  canvas: Size;
  frameRate: { numerator: number; denominator: number };
  language: string; // BCP 47, e.g. en-IN, ta-IN
  titleSafeGuides: boolean; // editor preference may instead live in UI settings
}
```

Every ID map key must equal the corresponding record ID. Order arrays must contain unique valid references. Asset ownership is logical even when stored in normalized project maps. Repository may physically separate asset metadata and blobs. Keep a project revision consistent across records. One authored transaction increments revision; autosave does not independently mutate domain fields. Persist dates as ISO strings; no Date instances in the document. Use a distinct versioned envelope for export packages.

## 5. Assets and media references

```ts
interface AssetBase {
  id: AssetId;
  name: string;
  origin: 'studio' | 'uploaded' | 'created' | 'generated';
  tags: string[];
  createdAt: ISODate;
  updatedAt: ISODate;
}
interface BlobRef {
  blobId: BlobId;
  mimeType: string;
  byteLength: number;
  contentHash?: string;
}
interface ArtworkAsset extends AssetBase {
  kind: 'artwork';
  role: 'object' | 'background';
  artworkId: ArtworkId;
}
interface CharacterAsset extends AssetBase {
  kind: 'character';
  originalArtworkId: ArtworkId;
  defaultPoseId: PoseId;
  poseIds: PoseId[];
  animationIds: AnimationId[];
}
interface ImageAsset extends AssetBase {
  kind: 'image';
  source: BlobRef;
  intrinsicSize: Size;
}
interface AudioAsset extends AssetBase {
  kind: 'audio';
  source: BlobRef;
  durationMs: Ms;
  sampleRate?: number;
  channels?: number;
  category: 'music' | 'effect' | 'voice' | 'other';
  generation?: { provider: string; language: string; voiceId: string; mock: boolean };
}
interface VideoAsset extends AssetBase {
  kind: 'video';
  source: BlobRef;
  durationMs: Ms;
  intrinsicSize: Size;
  hasAudio: boolean;
}
type Asset = ArtworkAsset | CharacterAsset | ImageAsset | AudioAsset | VideoAsset;
```

Original bytes are non-destructive. Thumbnails, decoded buffers, waveforms and texture handles are derived caches keyed by resource revision and settings. A temporary object URL is never a persistent reference. Import validates actual file type, dimensions, duration, size limits and sanitizes SVG. Missing blobs must yield actionable diagnostics and replacement options. Protect Studio presets; duplication yields editable custom records. Asset deletion is a validated command with reference checks across all scenes and undo history.

## 6. Artwork documents and vector geometry

```ts
interface ArtworkDocument {
  id: ArtworkId;
  name: string;
  revision: number;
  artboard: Size;
  registration: Point; // normalized point shared by pose artwork
  rootNodeIds: NodeId[];
  nodes: EntityMap<'artworkNode', ArtworkNode>;
  documentColors: { id: string; name: string; color: string }[];
}
type Paint =
  | { kind: 'solid'; color: string; opacity: number }
  | { kind: 'linearGradient' | 'radialGradient'; stops: GradientStop[];
      start: Point; end: Point; opacity: number };
interface GradientStop { id: string; offset: number; color: string; opacity: number }
interface Stroke {
  id: string; paint: Paint; width: number;
  cap: 'butt' | 'round' | 'square';
  join: 'miter' | 'round' | 'bevel'; dash?: number[];
}
type VisualEffect =
  | { id: string; kind: 'shadow'; offset: Point; blur: number; color: string; opacity: number }
  | { id: string; kind: 'blur'; radius: number }
  | { id: string; kind: 'glow'; radius: number; color: string; opacity: number }
  | { id: string; kind: 'outline'; width: number; color: string };
interface Appearance {
  opacity: number;
  fills: { id: string; paint: Paint; enabled: boolean }[];
  strokes: Stroke[];
  effects: VisualEffect[];
}
interface TextStyle {
  fontFamily: string; fontSize: number; fontWeight: number;
  italic: boolean; underline: boolean; lineHeight: number;
  letterSpacing: number; align: 'left' | 'center' | 'right' | 'justify';
  direction: 'auto' | 'ltr' | 'rtl';
  language?: string;
}
type PathCommand =
  | { kind: 'M' | 'L'; to: Point }
  | { kind: 'C'; control1: Point; control2: Point; to: Point }
  | { kind: 'Q'; control: Point; to: Point }
  | { kind: 'Z' };
interface PathSegment { id: string; command: PathCommand }
type Geometry =
  | { kind: 'path'; segments: PathSegment[]; fillRule: 'nonzero' | 'evenodd' }
  | { kind: 'rectangle'; radius: number }
  | { kind: 'ellipse' }
  | { kind: 'polygon'; points: Point[] }
  | { kind: 'star'; points: number; innerRatio: number }
  | { kind: 'line'; from: Point; to: Point; arrowStart: boolean; arrowEnd: boolean };
interface NodeBase {
  id: NodeId; name: string; transform: Transform; appearance: Appearance;
  visible: boolean; locked: boolean; maskNodeId?: NodeId;
}
type ArtworkNode = NodeBase & (
  | { kind: 'group'; childIds: NodeId[] }
  | { kind: 'shape'; geometry: Geometry }
  | { kind: 'text'; text: string; style: TextStyle }
  | { kind: 'image'; assetId: AssetId; crop?: CropRect }
);
interface CropRect { x: number; y: number; width: number; height: number } // normalized source rectangle
```

Hierarchy uses ordered child IDs and root IDs only; parent indexes are derived. Enforce no cycles, one parent per node and valid mask relationships. Path segments have stable identities for node selection and editing. Preserve supported imported curves and fills; convert arcs to cubic segments only with a documented fidelity tolerance or extend schema. Unsupported SVG features require explicit fallback, not silent geometry loss. Paper.js objects and SVG DOM elements are adapters, never persisted. Raster uploads remain raster unless an explicit supported tracing operation is applied. Text stays editable; validate Tamil/Unicode rendering and font availability.

Design Mode uses an isolated draft with base artwork revision. Apply & Return is one authored transaction. Editing a shared asset requires a clear choice to update shared artwork or create an independent copy when relevant. Cancel discards draft, not the original. Pose-specific edits must not inadvertently mutate other poses through shared mutable objects.

## 7. Character pose and animation models

```ts
interface CharacterPose {
  id: PoseId;
  characterAssetId: AssetId;
  name: string;
  artworkId: ArtworkId;
  origin: 'studio' | 'custom';
}
interface CharacterAnimation {
  id: AnimationId;
  characterAssetId: AssetId;
  name: string;
  origin: 'studio' | 'custom';
  sequence: PoseId[];
  speed: 'slow' | 'normal' | 'fast';
}
```

A pose sequence contains at least two entries; repeated pose IDs are allowed. Distinct poses are needed for visible movement. Speed maps to one shared playback-rate policy; do not also persist a separate independently editable FPS or duration. Cycle length is derived. Default looping applies within the assigned scene/event window. Pose artwork shares a consistent artboard and registration point, including uploaded SVG/PNG/WebP via artwork wrappers. Walking changes pose appearance, not scene position; Move controls translation. Creating a sequence does not create a timeline assignment. Deletion checks default pose, sequences, scene pose overrides and Change Pose actions. No mandatory skeletal model, animation kind, editable duration or repeat count in the sequence editor.

## 8. Scenes, instances and composition

```ts
type Background =
  | { kind: 'solid'; color: string }
  | { kind: 'asset'; assetId: AssetId; fit: 'fit' | 'fill' | 'stretch' };
interface Scene {
  id: SceneId;
  name: string;
  background: Background;
  duration: { mode: 'auto' } | { mode: 'fixed'; endMs: Ms };
  trackOrder: TrackId[];
  scheduledActionOrder: ActionId[]; // authoritative order for scheduled scene/object actions
  markers: { id: MarkerId; timeMs: Ms; label: string }[];
  nextSceneId?: SceneId;
}
interface ObjectBase {
  id: ObjectId; sceneId: SceneId; name: string;
  transform: Transform; opacity: number;
  appearanceOverride?: Partial<Omit<Appearance, 'opacity'>>;
  editorLocked: boolean; editorHidden: boolean;
  initiallyVisible: boolean;
}
type SceneObject = ObjectBase & (
  | { kind: 'character'; assetId: AssetId; poseOverrideId?: PoseId }
  | { kind: 'artwork'; assetId: AssetId }
  | { kind: 'image'; assetId: AssetId; crop?: CropRect; fit: 'fit' | 'fill' | 'stretch' }
  | { kind: 'video'; assetId: AssetId; sourceRange: TimeRange; playbackRate: number; muted: boolean }
  | { kind: 'shape'; geometry: Geometry; appearance: Omit<Appearance, 'opacity'> }
  | { kind: 'text'; text: string; style: TextStyle; appearance: Omit<Appearance, 'opacity'> }
  | { kind: 'group'; childIds: ObjectId[] }
  | { kind: 'dataDisplay'; binding: ValueRef; format: DisplayFormat; style: TextStyle; appearance: Omit<Appearance, 'opacity'> }
);
interface DisplayFormat {
  kind: 'text' | 'score' | 'counter' | 'progress' | 'stars' | 'lives' | 'list' | 'timer';
  prefix?: string; suffix?: string; decimalPlaces?: number; maximum?: number;
}
```

Only root scene objects have independent visual clips in the proposed grouping policy; grouped children inherit parent lifetime and use local transforms. They remain addressable for interaction and compatible visual actions. Group/ungroup must preserve world transforms and existing authored timing; if existing clips/actions cannot be represented losslessly, reject grouping with a repair option until a supported nested timing policy is implemented. Do not silently delete or retime clips. A group may be a single animation or interaction target. The same character asset can be referenced by many scene instances without sharing instance transform or behavior state. Background has no visual clip. Editor hide/lock are distinct from runtime visibility and enablement. Track order and clip order determine stacking as described below. Avoid storing a redundant layer order in the instance.

For overrides, absent fields inherit asset appearance; defined fields override according to a documented merge policy. Do not apply partial array merges by index. For ordinary text/shapes, `appearance` owns fill/stroke/effects and the common opacity field is authoritative for scene-instance opacity; the renderer must not multiply two independently editable scene opacity values. The scene-specific appearance types omit opacity; asset artwork opacity remains part of artwork geometry/style.

## 9. Tracks, clips and time

```ts
interface Track {
  id: TrackId; sceneId: SceneId; name: string;
  kind: 'visual' | 'interactive' | 'audio';
  clipOrder: ClipId[];
  editorLocked: boolean; editorHidden: boolean;
  enabled: boolean;
  audio?: { muted: boolean; solo: boolean };
}
interface ClipBase { id: ClipId; trackId: TrackId; range: TimeRange }
type Clip = ClipBase & (
  | { kind: 'visual'; objectId: ObjectId }
  | { kind: 'interactive'; activityId: ActivityId }
  | { kind: 'audio'; assetId: AssetId; settings: AudioClipSettings }
);
interface Keyframe<T> {
  id: KeyframeId; timeMs: Ms; value: T; easingToNext: Easing;
}
interface AudioClipSettings {
  sourceRange: TimeRange;
  playbackRate: number;
  loop: boolean;
  volume: number; // linear gain, 1 = original level
  muted: boolean;
  pan: number; // -1 to 1
  fadeInMs: Ms; fadeOutMs: Ms;
  fadeCurve: Easing;
  volumeKeyframes: Keyframe<number>[];
  effects: AudioEffect[];
}
type AudioEffect =
  | { id: string; kind: 'equalizer'; bands: { hz: number; gainDb: number; q: number }[] }
  | { id: string; kind: 'compressor'; thresholdDb: number; ratio: number }
  | { id: string; kind: 'reverb' | 'echo'; mix: number; decayMs: Ms };
```

V/I/A categories are dynamic. Track kind must match clip kind. One root visual instance owns exactly one visual clip; one activity has one activation clip in the baseline model. Multiple activations require explicit separate instances or a later approved scheduling policy. Each audio clip references audio media and has independent source trims. Track/clip locks are editing constraints. Runtime enablement and audio mute/solo must have explicit semantics, including export policy. Track height, timeline zoom and scroll belong to workspace preferences. Track order is top-to-bottom with first visual track highest; within a visual track, later clip in `clipOrder` is drawn above earlier overlapping clips. This is a proposed deterministic tie-break to verify against existing code.

```ts
function duration(range: TimeRange): Ms {
  return range.endMs - range.startMs;
}
function localToScene(range: TimeRange, localMs: Ms): Ms {
  return range.startMs + localMs;
}
```

Example: Apple clip 2000–6000 ms; Move local 1000–2000 ms resolves to scene 3000–4000 ms. Move the clip to 5000–9000 ms and the same action resolves to 6000–7000 ms. No effect data changes. Shortening a visual clip preserves authored out-of-range effects and shows a warning. New actions must fit the currently valid lifetime. Do not proportionally stretch effects unless explicitly requested. Normal audio trim adjusts source window and/or scene window without silently changing playback rate. A non-looping audio clip cannot play past available source; validation must flag or constrain it. Fixed scene duration clips evaluation without deleting authored content. Auto duration uses one shared function over enabled relevant clips and approved scene-level scheduled content; minimum empty-scene duration is a feature policy, not a second stored duration. Blocking interaction wait does not enlarge authored scene time. Split/ripple/slip/slide must be transactional and respect references; detailed semantics belong to `15-TIMELINE-SYSTEM.md`.

## 10. Shared action model

A canonical action record is either scheduled or triggered by a rule. The same action registry supplies target compatibility, defaults, schema, editor metadata and execution handler. Do not store copies of action settings in motion cards, clip metadata or interaction states.

```ts
type Target =
  | { kind: 'object'; objectId: ObjectId }
  | { kind: 'activity'; activityId: ActivityId }
  | { kind: 'scene'; sceneId: SceneId }
  | { kind: 'eventObject' }
  | { kind: 'eventActivity' }
  | { kind: 'none' };
type LocalTiming =
  | { kind: 'instant'; atMs: Ms }
  | { kind: 'range'; range: TimeRange; easing: Easing };
type ActionSchedule =
  | { kind: 'objectTime'; ownerObjectId: ObjectId; timing: LocalTiming }
  | { kind: 'sceneTime'; timing: LocalTiming }
  | { kind: 'event'; delayMs: Ms; timing: LocalTiming };
interface ActionBase {
  id: ActionId; sceneId: SceneId; name: string;
  enabled: boolean; target: Target; schedule: ActionSchedule;
  channelTracks: AnimationChannel[];
  endBehavior: 'hold' | 'restore';
}
interface AnimationChannel {
  id: string;
  property: 'x' | 'y' | 'rotation' | 'scaleX' | 'scaleY' | 'opacity' | 'color' | 'pose' | 'text' | 'progress';
  keyframes: Keyframe<number | string>[];
}
type Destination =
  | { kind: 'point'; position: Point }
  | { kind: 'object'; objectId: ObjectId; offset: Point }
  | { kind: 'direction'; angleDeg: number; distance: number };
type MotionSpec =
  | { type: 'move'; destination: Destination; animationId?: AnimationId }
  | { type: 'rotate'; mode: 'by' | 'to'; angleDeg: number; direction: 'cw' | 'ccw' }
  | { type: 'bounce'; direction: 'up' | 'down' | 'horizontal'; distance: number; speed: 'slow' | 'normal' | 'fast'; squashStretch: boolean }
  | { type: 'shake'; axis: 'horizontal' | 'vertical' | 'both'; distance: number; speed: 'slow' | 'normal' | 'fast' }
  | { type: 'scale'; mode: 'by' | 'to'; scaleX: number; scaleY: number }
  | { type: 'flip'; axis: 'horizontal' | 'vertical' }
  | { type: 'returnToPosition' }
  | { type: 'moveAlongPath'; segments: PathSegment[]; orientToPath: boolean };
type Transition =
  | { kind: 'instant' }
  | { kind: 'fade' | 'scale' | 'pop' | 'reveal' }
  | { kind: 'slide'; direction: 'left' | 'right' | 'up' | 'down' };
type AppearanceSpec =
  | { type: 'show' | 'hide'; transition: Transition }
  | { type: 'highlight'; style: 'outline' | 'glow' | 'fill' | 'pulse'; color: string; intensity: number; width?: number }
  | { type: 'changeColor'; color: string; transition: Transition }
  | { type: 'changeOpacity'; opacity: number; transition: Transition }
  | { type: 'changeImage'; assetId: AssetId; transition: Transition }
  | { type: 'changePose'; poseId: PoseId; transition: Transition }
  | { type: 'changeText'; text: string; transition: Transition };
type CharacterSpec = { type: 'playAnimation'; animationId: AnimationId };
type AudioActionSpec =
  | { type: 'playSound' | 'playVoice'; assetId: AssetId; gain: number; channel: string; loop: boolean }
  | { type: 'stopSound' | 'mute' | 'unmute'; channel: string }
  | { type: 'changeVolume'; channel: string; gain: number };
type ActivityActionSpec =
  | { type: 'select' | 'deselect' | 'enableObject' | 'disableObject' }
  | { type: 'validateAnswer' | 'submit' | 'reset' | 'retry' | 'showHint' };
type NavigationSpec =
  | { type: 'goToScene'; sceneId: SceneId }
  | { type: 'nextScene' | 'previousScene' | 'resumeScene' | 'finishLesson' };
type Action = ActionBase & (
  | { category: 'motion'; spec: MotionSpec }
  | { category: 'appearance'; spec: AppearanceSpec }
  | { category: 'character'; spec: CharacterSpec }
  | { category: 'audio'; spec: AudioActionSpec }
  | { category: 'activity'; spec: ActivityActionSpec }
  | { category: 'navigation'; spec: NavigationSpec }
  | { category: 'data'; spec: DataActionSpec }
);
```

**Execution rules:**

- Move includes the former Glide behavior through easing; migrate legacy Glide only when its semantics are preserved.
- Timing is edited from the timeline or compact timing controls. No independent duration value; a timed action's length is derived.
- For event actions, delay is relative to trigger time; the inner timing is relative to that delay. Instant event actions normally use zero for both. Never interpret event timing as scene time.
- Object schedules require a compatible object target/owner; event-relative targets resolve only within a matching event context. Reject unresolved targets and invalid cross-scene references.
- Channel values must match the channel schema. Numeric/color interpolation differs from discrete text and pose transitions. Validate keyframes and resolve duplicates deterministically; use time and stable order, not render frame count.
- Scheduled actions are evaluated in deterministic start-time order, then stable explicit priority/order. Use Scene.scheduledActionOrder as the authoritative ordering of scheduled actions (or preserve an equivalent existing ordering); do not depend on map enumeration. Event sequence ordering belongs to the rule.
- Compatible channels compose; conflicting writers on the same channel require a documented priority/blend policy and visible diagnostics. Pose animation and scene motion can coexist. Temporary highlight must restore or hold as configured, not permanently mutate the base design.
- Clip lifetime gates rendering. Show cannot make a deleted or out-of-lifetime object appear. Event-triggered visual actions must obey the approved activity feedback and lifetime policy.
- Normal timeline audio is a clip, not a required Play Sound action. Interactive audio is an event action using the same audio infrastructure.
- Detailed parameter options, defaults and constraints belong to the relevant motion, appearance, audio and action specifications. Extend the discriminated union deliberately as features are approved; do not use an unrestricted `Record<string, any>` escape hatch.

## 11. Shared activity definitions

The 12 activity types share a lifecycle, validation/submission policy, retry and completion handling, feedback rules and activation timing. Templates initialize these definitions. Do not make eight separate engines for eight Tap / Click scenarios or duplicate a score field for every activity.

```ts
type ActivityKind = 'tapClick' | 'multipleChoice' | 'dragDrop' | 'matchPairs' |
  'arrangeOrder' | 'fillBlanks' | 'counting' | 'drawingTracing' |
  'coloring' | 'voiceAnswer' | 'puzzle' | 'interactiveStory';
type CompletionPolicy =
  | { kind: 'correct' }
  | { kind: 'submitted' }
  | { kind: 'allRequired' }
  | { kind: 'manual'; continueObjectId?: ObjectId }
  | { kind: 'condition'; condition: Condition };
interface ActivityBase {
  id: ActivityId; sceneId: SceneId; name: string; enabled: boolean;
  templateId?: string; questionObjectIds: ObjectId[];
  activation: 'blocking' | 'nonBlocking';
  submission: { mode: 'instant' | 'manual'; submitObjectId?: ObjectId };
  retries: { allowed: boolean; maximumAttempts?: number; resetSelection: boolean };
  completion: CompletionPolicy;
  feedbackBarrier: 'immediate' | 'afterBlockingActions' | 'manualContinue';
}
interface SelectionConfig {
  mode: 'none' | 'single' | 'multiple';
  limit?: number; requiredCount?: number; allowDeselect: boolean;
  highlight: { enabled: boolean; color: string; style: 'outline' | 'fill' | 'glow' };
}
type Activity = ActivityBase & (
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
```

An activity's activation time comes from its I-track clip. Feedback is expressed as event rules referencing the activity, not copied `onCorrectActions` arrays stored in each activity. Before/Correct/Incorrect/Hint/Completed storyboard states are filtered views or simulated states of the same rule definitions. Specialized events such as listening, processing, connection made and drop rejected can be added via the typed event registry. A validation result may be correct, incorrect, partial or ungraded. Do not treat every open response as wrong. Configuration fields are shown only when applicable; a template's default values are not a second source of truth.

## 12. Activity-specific configuration contracts

The following interfaces establish a common integration baseline. Tap / Click through Voice Answer are grounded in existing activity requirements; Coloring, Puzzle and Interactive Story are provisional contracts pending their dedicated feature specifications. Specialized schema details can be extended with versioned changes; keep common lifecycle fields centralized.

```ts
interface TapClickConfig {
  objectIds: ObjectId[];
  selection: SelectionConfig;
  validation:
    | { kind: 'none' }
    | { kind: 'correctObjects'; correctObjectIds: ObjectId[]; match: 'any' | 'all' }
    | { kind: 'sequence'; objectIds: ObjectId[] }
    | { kind: 'tapCount'; requiredCount: number; unique: boolean };
  purpose: 'select' | 'explore' | 'reveal' | 'trigger' | 'sequence' | 'count';
  requiredObjectIds?: ObjectId[];
}
interface MultipleChoiceConfig {
  options: { id: string; objectId: ObjectId; audioAssetId?: AssetId }[];
  grading: { kind: 'ungraded' } | { kind: 'graded'; correctOptionIds: string[] };
  selection: SelectionConfig;
  shuffle: boolean;
}
interface DropTarget {
  objectId: ObjectId; capacity?: number; acceptedObjectIds: ObjectId[];
}
interface DragDropConfig {
  draggableIds: ObjectId[]; targets: DropTarget[];
  snap: 'none' | 'center' | 'slot';
  bounds?: ObjectId;
  returnOnWrong: boolean; lockOnCorrect: boolean;
  requiredPlacements: number;
  grading: 'mapped' | 'free';
}
interface Pair { sourceId: ObjectId; targetId: ObjectId }
interface MatchPairsConfig {
  sourceIds: ObjectId[]; targetIds: ObjectId[]; correctPairs: Pair[];
  allowMultiplePerSource: boolean; allowMultiplePerTarget: boolean;
  allowRemove: boolean; lockCorrect: boolean; shuffle: boolean;
  line: { color: string; width: number; style: 'straight' | 'curved' };
  requiredPairs: number;
}
interface ArrangeOrderConfig {
  itemIds: ObjectId[]; correctOrder: ObjectId[];
  slotIds?: ObjectId[]; orientation: 'horizontal' | 'vertical';
  shuffle: boolean; snap: boolean; partialCorrectness: boolean;
}
type AcceptedAnswer =
  | { kind: 'text'; value: string }
  | { kind: 'number'; value: number; tolerance: number };
interface Blank {
  id: string; objectId: ObjectId; acceptedAnswers: AcceptedAnswer[];
  placeholder: string; inputType: 'text' | 'number' | 'multiline'; maxLength?: number;
}
interface FillBlanksConfig {
  blanks: Blank[];
  method: 'typing' | 'wordBank' | 'dragWord';
  wordBank: { id: string; label: string; objectId?: ObjectId }[];
  caseSensitive: boolean; ignoreWhitespace: boolean;
  normalizeUnicode: boolean; language: string; graded: boolean;
}
interface CountingConfig {
  countableIds: ObjectId[];
  method: 'tapUnique' | 'selectiveTap' | 'increment' | 'input' | 'selectQuantity' | 'collect' | 'repeatedEvent';
  targetCount: number; step: number; min: number; max?: number;
  preventDuplicates: boolean;
  counterObjectId?: ObjectId; destinationObjectId?: ObjectId;
  decrementAllowed: boolean;
}
interface ReferenceStroke {
  id: StrokeId; segments: PathSegment[];
  start?: Point; end?: Point;
}
interface DrawingTracingConfig {
  mode: 'free' | 'guided'; regionObjectId: ObjectId;
  referenceStrokes: ReferenceStroke[];
  enforceOrder: boolean; enforceDirection: boolean;
  tolerancePx: number; requiredCoverage: number; requiredAccuracy?: number;
  brush: { color: string; width: number }; eraserAllowed: boolean;
}
interface ColoringConfig {
  regions: { id: RegionId; objectId: ObjectId; artworkNodeId?: NodeId; expectedColors: string[] }[];
  palette: string[]; mode: 'free' | 'graded'; fillTolerance: number;
  undoAllowed: boolean; resetAllowed: boolean; requiredRegions?: number;
}
interface VoiceAnswerConfig {
  microphoneObjectId: ObjectId;
  acceptedAnswers: AcceptedAnswer[]; language: string;
  recordingLimitMs: Ms; recognitionTimeoutMs: Ms;
  grading: 'transcript' | 'pronunciation' | 'ungraded';
  pronunciationThreshold?: number;
  playbackAllowed: boolean; textFallback: boolean;
}
interface PuzzleConfig {
  pieces: { objectId: ObjectId; targetPosition: Point; targetRotationDeg: number; slotObjectId?: ObjectId }[];
  referenceAssetId?: AssetId; allowRotation: boolean;
  snapDistance: number; rotationToleranceDeg: number; shuffle: boolean;
  lockCompleted: boolean;
}
interface InteractiveStoryConfig {
  choices: { id: string; objectId: ObjectId; destinationSceneId: SceneId; condition?: Condition }[];
  fallbackSceneId?: SceneId; rememberChoices: boolean;
  allowPreviousChoices: boolean; requiredChoices?: number;
}
```

### Activity-specific validation rules

| Activity | Key invariants and runtime behavior |
|---|---|
| Tap / Click | Correct/required IDs are within eligible targets; sequence order is explicit; duplicates permitted only by scenario; ungraded exploration does not require a correct answer. |
| Multiple Choice | Option IDs unique; correct options subset of options; single-answer mode cannot demand multiple distinct options; shuffling changes display order, not correct IDs. |
| Drag & Drop | Target capacity positive where specified; expected references valid; required placements feasible; hit testing uses shared geometry; free placement is ungraded. |
| Match Pairs | Pair endpoints in source/target sets; cardinality constraints consistent; authoring connections hidden from student; objects remain in place. |
| Arrange Order | Correct order is a permutation of eligible items; slot count compatible; shuffle never mutates expected order; partial score policy explicit. |
| Fill Blanks | Graded blanks have accepted answers; parse numerical input explicitly, not permissive `parseInt`; normalize Unicode/case/whitespace as configured; empty response policy explicit. |
| Counting | Bounds and step valid; quantity achievable; count internal to activity runtime and exposed through built-in data; no repeated manual increment action per apple. |
| Drawing / Tracing | Guided mode requires usable reference path; tolerance positive; thresholds 0–1; compare in scene/artboard logical units, not zoomed screen coordinates. |
| Coloring | Region IDs unique; expected colors valid for graded mode; compare canonical colors with explicit tolerance semantics; free coloring can complete manually. |
| Voice Answer | Positive time limits; fallback supported; transcript matching does not imply pronunciation assessment; provider capability gates pronunciation grading. |
| Puzzle | Unique piece IDs; target geometry and tolerance valid; completion based on actual snapped/validated pieces. |
| Interactive Story | Destination scenes exist; conditions valid; if every branch is unavailable use explicit fallback or show a recoverable error; history policy explicit. |

Question text and option artwork generally reference existing scene objects; do not duplicate editable text in question metadata. Correct answer labels may be derived from those objects, but correctness references remain stable when labels change. Authoring previews may simulate feedback without writing student state or awarding score.

## 13. Data definitions, bindings and conditions

```ts
type Scope =
  | { kind: 'project' }
  | { kind: 'scene'; sceneId: SceneId }
  | { kind: 'activity'; activityId: ActivityId };
type ResetPolicy = 'session' | 'sceneEntry' | 'activityActivation' | 'manual';
interface DataBase { name: string; scope: Scope; reset: ResetPolicy }
type VariableDefinition = DataBase & { id: VariableId } & (
  | { valueType: 'number'; initial: number; min?: number; max?: number }
  | { valueType: 'text'; initial: string }
  | { valueType: 'boolean'; initial: boolean }
);
type ListDefinition = DataBase & { id: ListId; allowDuplicates: boolean } & (
  | { itemType: 'number'; initial: number[] }
  | { itemType: 'text'; initial: string[] }
  | { itemType: 'boolean'; initial: boolean[] }
);
interface TimerDefinition extends DataBase {
  id: TimerId; direction: 'up' | 'down'; initialMs: Ms;
  clock: 'scene' | 'feedback'; endMs?: Ms;
}
type BuiltInKey = 'attempts' | 'correctCount' | 'incorrectCount' | 'selectedCount' |
  'count' | 'progress' | 'accuracy' | 'completed' | 'lastAnswer' | 'elapsedMs';
type ValueRef =
  | { kind: 'literal'; value: Scalar }
  | { kind: 'variable'; variableId: VariableId }
  | { kind: 'list'; listId: ListId; read: 'items' | 'length' }
  | { kind: 'timer'; timerId: TimerId; read: 'elapsed' | 'remaining' | 'running' }
  | { kind: 'builtIn'; activityId: ActivityId; key: BuiltInKey };
type Condition =
  | { kind: 'compare'; left: ValueRef; op: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'contains'; right: ValueRef }
  | { kind: 'all' | 'any'; children: Condition[] }
  | { kind: 'not'; child: Condition };
type DataActionSpec =
  | { type: 'modifyVariable'; variableId: VariableId; op: 'set' | 'increase' | 'decrease' | 'multiply' | 'divide'; value: ValueRef }
  | { type: 'resetVariable' | 'toggleVariable'; variableId: VariableId }
  | { type: 'modifyList'; listId: ListId; op: 'append' | 'removeValue'; value: ValueRef }
  | { type: 'modifyList'; listId: ListId; op: 'insert' | 'replace'; index: number; value: ValueRef }
  | { type: 'modifyList'; listId: ListId; op: 'removeAt'; index: number }
  | { type: 'clearList' | 'resetList'; listId: ListId }
  | { type: 'timerControl'; timerId: TimerId; op: 'start' | 'pause' | 'resume' | 'stop' | 'reset' };
```

Definitions contain initial values, not live values. Built-in data is a read-only projection of runtime activity state. Dynamic display binds to a stable typed reference and derives formatted output. It must not hold an independently incremented score or counter. Hiding the display does not stop updates. Resolve scope explicitly: project values persist for a run across scenes; scene values follow configured scene-entry policy; activity values follow activation policy. Manual reset does not imply restoring initial state on every retry. Validate scope visibility when authoring and when running rules.

Only defined operators are executable; no arbitrary scripts or expression evaluation. No implicit string-to-number coercion. Division by zero, invalid list index, incompatible operand type and out-of-scope references produce structured errors. Define bounds policy (clamp or reject) explicitly; proposed default is clamp numeric variables with configured limits and reject invalid types. List index representation is zero-based internally, user-facing numbering may be one-based. Dynamic operands are validated again at execution time. Conditions short-circuit in stable order and have bounded nesting. An empty all/any group is invalid authored configuration, not an invisible always-true condition.

## 14. Events, rules and Mapping

```ts
type EventTrigger =
  | { kind: 'sceneStarted' | 'sceneEnded' }
  | { kind: 'objectTapped'; objectId: ObjectId }
  | { kind: 'activityActivated' | 'answerSubmitted' | 'activityCompleted' | 'hintRequested' | 'activityReset' | 'activityRetried'; activityId: ActivityId }
  | { kind: 'validationResult'; activityId: ActivityId; result: 'correct' | 'incorrect' | 'partial' | 'ungraded' }
  | { kind: 'activityInput'; activityId: ActivityId; event: 'tap' | 'drop' | 'connect' | 'stroke' | 'count' | 'listening' | 'processing' }
  | { kind: 'timerElapsed'; timerId: TimerId }
  | { kind: 'variableChanged'; variableId: VariableId };
interface ActionGroup {
  id: string; mode: 'sequence' | 'parallel';
  actionIds: ActionId[]; wait: 'none' | 'all';
}
interface EventRule {
  id: RuleId; sceneId: SceneId; name: string; enabled: boolean;
  trigger: EventTrigger; condition?: Condition;
  then: ActionGroup[]; otherwise: ActionGroup[];
  priority: number;
  execution: 'everyEvent' | 'oncePerAttempt' | 'oncePerActivation' | 'oncePerSession';
}
interface MappingLayout {
  sceneId: SceneId;
  positions: { nodeKey: string; x: number; y: number }[];
  viewport: { x: number; y: number; zoom: number };
}
```

Mapping positions and viewport are presentation metadata. Persist separately if desired; execution comes from EventRule records and Action records, not React Flow edges. A semantic graph edit must be converted into a validated rule command. Rules run in priority order with stable ID tie-breaks; ordered groups preserve creator intent. `wait: all` for a group waits only for explicitly bounded asynchronous operations; looping audio/animations require a stop/window or nonblocking policy. Every event has a runtime execution identity. Repeated pointer input or duplicate delivery must not run a once-per-attempt score reward twice. Once-per-attempt applies to activity events with attempt identity; disallow nonsensical scope combinations. When a rule is removed, remove its owned event actions if unreferenced; do not remove scheduled actions accidentally. Propose one owning rule branch per event action to simplify editing and deletion, with cloning for explicit reuse.

Guard recursion, event depth and total action budgets. A variable-changed rule that sets the same value should not re-emit a change event. Detect obvious authored dependency cycles and handle dynamic cycles with runtime limits and clear diagnostics. Navigation is a controlled scheduler request; cancel stale scene work on transition. No function callbacks, promises, DOM events or user JavaScript in persisted records.

## 15. Runtime session (never saved as the authored project)

```ts
type PlaybackStatus = 'idle' | 'loading' | 'playing' | 'paused' |
  'waitingForActivity' | 'transitioning' | 'ended' | 'error' | 'disposed';
type ActivityStatus = 'inactive' | 'active' | 'validating' | 'feedback' | 'completed' | 'cancelled';
interface ActivityRunBase {
  activityId: ActivityId; activationId: string; attemptId: string;
  status: ActivityStatus; attempts: number; lastResult?: 'correct' | 'incorrect' | 'partial' | 'ungraded';
  enabledObjectIds: ObjectId[];
}
interface StudentStroke { points: { x: number; y: number; timeMs: Ms; pressure?: number }[] }
type ActivityRun = ActivityRunBase & (
  | { kind: 'tapClick'; selectedIds: ObjectId[]; tapHistory: ObjectId[]; exploredIds: ObjectId[] }
  | { kind: 'multipleChoice'; selectedOptionIds: string[]; optionOrder: string[] }
  | { kind: 'dragDrop'; placements: Pair[] }
  | { kind: 'matchPairs'; connections: Pair[] }
  | { kind: 'arrangeOrder'; currentOrder: ObjectId[] }
  | { kind: 'fillBlanks'; responses: Record<string, string> }
  | { kind: 'counting'; count: number; countedIds: ObjectId[] }
  | { kind: 'drawingTracing'; strokes: StudentStroke[]; coverage: number; accuracy: number }
  | { kind: 'coloring'; regionColors: Record<string, string> }
  | { kind: 'voiceAnswer'; phase: 'ready' | 'listening' | 'processing' | 'failed' | 'finished'; transcript?: string }
  | { kind: 'puzzle'; placements: { objectId: ObjectId; position: Point; rotationDeg: number; locked: boolean }[] }
  | { kind: 'interactiveStory'; selectedChoiceIds: string[] }
);
interface TimerRun { running: boolean; elapsedMs: Ms }
interface RuntimeSession {
  id: string; projectId: ProjectId; projectRevision: number;
  generation: number; mode: 'preview' | 'test' | 'player' | 'export';
  status: PlaybackStatus; sceneId: SceneId; sceneTimeMs: Ms; feedbackTimeMs: Ms;
  activities: EntityMap<'activity', ActivityRun>;
  variables: EntityMap<'variable', Scalar>;
  lists: EntityMap<'list', Scalar[]>;
  timers: EntityMap<'timer', TimerRun>;
  completedExecutionKeys: string[];
  sceneHistory: SceneId[];
  randomSeed: number;
}
```

This serializable diagnostic shape is separate from adapter resources. Active audio nodes, textures, cancellation controllers and pending promises are managed in ephemeral runtime resource maps, not JSON. In-memory sets/maps may optimize lookups; serialize only when an explicit replay or diagnostic format is needed. Student progress persistence is a distinct optional product feature with its own consent and retention model, not the editor's project autosave. Raw child audio should not be retained by default. Do not include actual student data in mock fixtures, exports, logs or error telemetry.

Scene clock and feedback clock have explicit ownership. Blocking activities stop scene progression; feedback may continue using its configured clock. Pause and scene navigation coordinate cancellation. Editor scrub reconstructs visual state without score, navigation or microphone side effects. Unknown child input cannot be reconstructed by time alone. Interactive testing starts a separate session and discards temporary score/attempt state on exit. Seeded shuffling/replay preserves reproducibility. Bound execution-key storage and release obsolete activations after safe cleanup.

## 16. Editor state, design drafts and compiled snapshots

```ts
interface EditorSession {
  mode: 'scene' | 'design'; activeSceneId: SceneId;
  selectedObjectIds: ObjectId[]; selectedActivityId?: ActivityId;
  selectedClipId?: ClipId; selectedActionId?: ActionId;
  activeToolId: string;
  leftPanel: 'scenes' | 'layers' | 'assets' | 'activities' | 'data' | 'properties' | 'mapping' | 'artworkLayers' | 'colors' | 'artboard' | 'poses';
  timeline: { kind: 'scene' } | { kind: 'object'; objectId: ObjectId };
  playheadMs: Ms;
  viewport: { x: number; y: number; zoom: number };
}
interface DesignDraft {
  id: string; projectRevision: number;
  entry: { kind: 'existing'; assetId: AssetId; poseId?: PoseId; baseArtworkRevision: number }
       | { kind: 'new'; role: 'character' | 'object' | 'background' };
  artwork: ArtworkDocument; dirty: boolean;
}
interface WorkspacePreferences {
  leftPanelWidth: number; timelineHeight: number; collapsedPanels: string[];
  timelineZoom: number; trackHeights: EntityMap<'track', number>;
  guidesVisible: boolean; gridVisible: boolean;
}
interface Diagnostic {
  code: string; severity: 'error' | 'warning' | 'info';
  message: string; entityId?: string; fieldPath?: string;
  repairHint?: string;
}
```

Selection state and tool state are not business records. Reset invalid selection on delete or scene switch. Draft creation with no selected artwork opens a blank document after choosing a role. Draft conflict detection uses revision; do not overwrite changes from another editor without explicit resolution. Separate project history from draft-local undo until Apply & Return. Store preferences outside authored project where possible. Compiled snapshots are derived from a validated project revision and include indexes, resolved schedules, draw ordering and diagnostics; never become a second editable source. Runtime consumes immutable snapshots, not live mutable editor state.

## 17. Visual-first property registry contract

The data model must support the approved Figma-style left inspector without exposing raw schema fields as a long form. Reuse semantic controls, contextual sections, thumbnail pickers, direct canvas gestures, icon groups, mini previews and compact numeric inputs. Dropdowns are acceptable when useful; do not stack unnecessary dropdowns or display every advanced property by default.

```ts
type ControlKind = 'numeric' | 'slider' | 'toggle' | 'segmented' | 'iconGroup' |
  'color' | 'thumbnailPicker' | 'canvasPicker' | 'inlineText' | 'popover' | 'timing' | 'visualPreset';
interface PropertyDescriptor<Context, Value> {
  key: string; sectionId: string; label: string; control: ControlKind;
  advanced?: boolean;
  applicable(context: Context): boolean;
  read(context: Context): Value | 'mixed';
  command(context: Context, value: Value): EditorCommand;
}
```

Descriptors are code registries, not serialized authored data. `mixed` is a UI representation for multi-selection; use a tagged result instead of a literal sentinel in implementation when actual text can equal `mixed`. Descriptors route changes to typed commands. The UI must not use unchecked generic string-path writes for domain mutation. Property groups are capability-driven: text has typography, image has crop, character has poses and animations, all compatible visual objects have Motion and Appearance Actions. Plus icons launch filtered action pickers. Selecting one action reveals only its relevant controls; no separate full-screen form. Design Mode shows artwork properties, not applied scene motion.

| Example | Model binding | Visual control |
|---|---|---|
| Move destination | `spec.destination` | Select canvas point/object, direction icons |
| Bounce height | `spec.distance` | Slider + visual path preview |
| Bounce speed | `spec.speed` | Slow / Normal / Fast segmented control |
| Rotation | `spec.angleDeg` | Angle scrubber + presets |
| Fill | Artwork paint entry | Color swatch/popover and plus icon |
| Pose | `poseOverrideId` or selected pose artwork | Thumbnail strip |
| Score | `ValueRef` + DataActionSpec | Variable selector, operation chips, inline amount |
| Correct answer | Activity correct IDs | Direct canvas selection and check indicators |
| Timing | Clip range or action schedule | Timeline drag handles + compact time fields |

Numeric UI conversions must round-trip to canonical values. Advanced controls are progressively disclosed. Maintain keyboard/focus accessibility and meaningful labels. One data field must never have multiple independent editable states in different panels.

## 18. Commands, history and dependency management

```ts
type EditorCommand =
  | { type: 'moveClip'; clipId: ClipId; startMs: Ms }
  | { type: 'trimClip'; clipId: ClipId; range: TimeRange }
  | { type: 'transformObjects'; objectIds: ObjectId[]; transforms: Transform[] }
  | { type: 'addAction'; action: Action }
  | { type: 'replaceAction'; actionId: ActionId; next: Action }
  | { type: 'replaceActivity'; activityId: ActivityId; next: Activity }
  | { type: 'addRule'; rule: EventRule }
  | { type: 'replaceVariable'; variableId: VariableId; next: VariableDefinition }
  | { type: 'applyArtworkDraft'; draftId: string; updateShared: boolean }
  | { type: 'deleteEntity'; entityId: string; strategy: 'rejectIfReferenced' | 'removeExplicitDependencies' };
type CommandResult =
  | { ok: true; revision: number; changedEntityIds: string[] }
  | { ok: false; diagnostics: Diagnostic[] };
```

This is an illustrative command subset, not a limit on features. Expand commands for create, group, reorder, duplicate, keyframe edits, assets and every supported edit. `addAction` for an event action must be combined atomically with its rule assignment. Validate ID consistency, scope, revision and permissions before commit. Command groups support atomic updates across related maps. A transform gesture commits one undo entry, not one per pointer event. Undo/redo uses reversible commands or patches and preserves referenced blobs. Runtime changes never enter authoring history.

Maintain a derived reverse-reference index for deletion and duplication. Deleting a scene must account for incoming branches; deleting a variable must account for conditions, displays and actions; deleting a pose must account for default pose, sequence and scene references. Deleting a scene object must consider activities, path destinations, groups, masks and rules. Show dependencies and explicit repair options. Default to rejecting unsafe deletion. Duplication remaps internal IDs and references, retains intentionally shared assets and does not automatically link copied instance behaviors to the original. A scene duplicate must remap internal objects, tracks, clips, activities, local variables, rules and relevant actions, while preserving valid project-scoped references.

## 19. Runtime schema validation

Use Zod or existing validated schema tooling to enforce structure and then cross-entity invariants. TypeScript interfaces are not validation. Keep a schema registry for discriminated variants, exhaustive type coverage and explicit unsupported-version errors. Prefer deriving TypeScript types from runtime schemas or testing schema/type equivalence; do not maintain diverging hand-written definitions.

Validation stages:

1. Parse JSON and validate supported schema version, file size and safe primitive types.
2. Migrate known older schemas without mutating original stored data.
3. Validate entity shapes, enum values, finite coordinates and time ranges.
4. Build indexes and validate references, graph ownership, scopes, hierarchy and assets.
5. Validate semantic feasibility and capabilities (activity targets, action channels, media and rendering support).
6. Compile a runtime snapshot with diagnostics. Block execution/export on fatal errors; allow safe warnings with explicit behavior.

Do not silently repair missing required answers, unknown action types or broken references. Unknown future schemas should be rejected or opened in a safe read-only recovery flow, not destructively stripped. Constrain recursive conditions, geometry segments, asset sizes and imported package expansion. Validate SVG content before rendering, even in local mode. Imported actions are declarative only. Revalidate dynamic operations at runtime.

## 20. Mock repositories and migration boundaries

```ts
interface ProjectRepository {
  load(id: ProjectId): Promise<ProjectDocument | null>;
  save(doc: ProjectDocument, expectedPreviousRevision: number | null): Promise<void>;
  list(): Promise<{ id: ProjectId; name: string; updatedAt: ISODate }[]>;
  remove(id: ProjectId): Promise<void>;
}
interface BlobRepository {
  put(blob: Blob): Promise<BlobRef>;
  get(id: BlobId): Promise<Blob | null>;
  remove(id: BlobId): Promise<void>;
}
```

These are adapter ports, not domain entity fields. Mock fixture factories should generate valid complete references, deterministic IDs for tests and independent copies for each session. Persist actual edits using the repository, not static fixture replacement. Blob and project commits must be coordinated so an autosave never references unavailable bytes. Use existing mock service/MSW and IndexedDB strategy in `01-TECH-STACK.md`; detailed storage transaction, recovery and history implementation belongs to `04-STATE-AND-PERSISTENCE.md`.

Migration checklist: inventory existing model and time units; map legacy scene/behavior fields to canonical ownership; reconcile old independent duration fields; convert Glide only when equivalent; preserve animation/pose references and media; normalize old event names; validate all references; verify equivalent preview and player output before switching reads/writes. Keep backup/recovery and idempotent migration tests. Do not maintain permanent dual writes to old and new models. No invented existing version numbers or migration guarantees without inspecting actual project data.

## 21. End-to-end example — Hen asks the child to select an apple

This is a compact relationship example, not a full valid serialized project. Human-readable IDs are illustrative; fixture factories must construct the complete records from the schemas.

| Record | Authored configuration |
|---|---|
| Character asset `henAsset` | Original artwork, Idle and Speak poses; reusable `danceAnimation` |
| Scene `fruitLesson` | 1920 × 1080; garden background; duration 12 seconds |
| Instance `hen01` | References `henAsset`, own transform |
| Instances `apple01`, `banana01`, `grape01` | Independent visual objects |
| Visual clip `henClip` | 0–12000 ms, references `hen01` |
| Narration audio clip | 0–3000 ms, source trims on A1 |
| Activity `selectFruit` | Tap / Click, single selection, correct object `apple01`, instant validation, blocking |
| I-track clip | 3000–12000 ms, references `selectFruit` |
| Project variable `score` | Number, initial 0 |
| Score display | Dynamic binding to `score` |
| Rule `rewardCorrect` | Correct result from `selectFruit`, once per activation |
| Data action | Increase `score` by 10 |
| Audio action | Play celebration sound once |
| Character action | Play `danceAnimation` on `hen01` for bounded feedback time |
| Completion rule | Resume scene when configured feedback barrier resolves |

At 3000 ms, the scheduler activates the activity and pauses scene time. The child selects Apple; the validator emits a typed correct result with activation and attempt IDs. The rule executes once, updates runtime score, plays sound and starts the pose sequence. Score display reads 10 from runtime data. Feedback clock advances according to policy. Completion resumes the scene. A repeated tap cannot award the same reward again. The authored variable remains initialized to zero, and reopening the project restores definitions, not the previous test score.

In the editor, selecting the apple shows its transform and applicable appearance controls in the left inspector. The Motion plus icon creates an action record and opens its compact visual controls. The Object Timeline reads the same action range. Changing the range there updates the inspector without copying data.

## 22. Required model tests and acceptance criteria

- [ ] One canonical project model; no duplicate editable timing or action stores.
- [ ] Strict TypeScript checks and exhaustive discriminated unions for supported variants.
- [ ] Runtime schemas validate all persisted entities and references.
- [ ] JSON serialization round-trips authored data without renderer or browser handles.
- [ ] Existing fixtures and migration tests preserve behavior and timing.
- [ ] Asset/instance distinction survives duplication, editing and deletion.
- [ ] Pose uploads, repeated sequence entries and preset duplication survive save/reload.
- [ ] Moving a visual clip preserves object-local effect time.
- [ ] Shortening and re-extending a clip preserves out-of-range authored effects.
- [ ] Scene and Object Timeline, inspector and Mapping edit the same records.
- [ ] Every activity has a valid typed config and specialized validator; shared lifecycle is reused.
- [ ] Correctness, scoring and feedback do not duplicate runtime state.
- [ ] Duplicate events cannot bypass configured reward deduplication.
- [ ] Variables, lists, timer definitions and displays enforce scope and types.
- [ ] Editor seek does not execute interaction side effects.
- [ ] Test sessions do not mutate initial scores or authored artwork.
- [ ] Broken dependencies block unsafe deletion and provide diagnostics.
- [ ] Undo/redo restores coherent multi-entity edits and asset references.
- [ ] Local persistence saves actual changes and handles missing blobs/revision conflicts.
- [ ] Unsupported SVG, speech and media capabilities are surfaced, not simulated as production features.
- [ ] Property registries provide contextual visual-first controls instead of generating generic long forms.

## 23. Codex implementation protocol and unresolved decisions

Before coding, inspect current repository models, stores, behavior compiler, asset manager, timeline and player. Produce a short ownership/migration map and identify existing compatible code. Implement model/schema changes in small tested increments. Do not install libraries or rewrite modules merely because they appear in proposed interfaces. Add runtime validation and fixture tests alongside each feature. Preserve working scene playback and project data. Run typecheck, relevant tests and browser integration checks; report failures and incomplete features accurately.

The two-mode workspace, left-only layout, visual-first controls, pose sequences, shared data and runtime, object-level actions, mock backend and reusable components are approved direction. Engineering decisions introduced here include branded IDs, normalized entity maps, integer milliseconds, half-open intervals, clip-based lifetime, root grouping policy, track tie-break, action group representation, feedback clock policies, bounds handling and repository revision contracts. Verify them against the existing implementation and future feature documents. The detailed Drawing, Voice, Coloring, Puzzle, Interactive Story and advanced vector/media capabilities require dedicated acceptance criteria and compatibility testing. No actual repository audit or runtime implementation has been performed by writing this document.

**Next document:** `04-STATE-AND-PERSISTENCE.md` — store organization, edit transactions, undo/redo, mock API, IndexedDB, autosave, recovery, migrations and storage tests.
