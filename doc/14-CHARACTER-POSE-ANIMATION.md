# 14 — CHARACTER POSE & ANIMATION SYSTEM

**Product:** Canopy Studio  
**Status:** Implementation specification; approved pose-based product direction, proposed engineering defaults.  
**Dependencies:** 01–13; especially 03 Data Models, 04 State and Persistence, 07 Scene Mode UI, 08 Design Mode UI, 09 Property Panel System, 12 Asset Library and 13 Vector Artwork Editor.  
**Related specifications:** 15 Timeline, 16 Shared Action Engine, 17 Motion, 18 Appearance, 19 Audio, 21 Mapping, 22 Interaction Engine, 35 Playback.  
**Source basis:** Earlier approved workspace and character requirements, original Design Mode specification (Pasted markdown (2)(1).md, sections 17–18), and original timeline specification (Pasted text(8).txt). This document consolidates those requirements with the canonical contracts in documents 03, 07–09. It is not an audit of the application repository.

## 1. Objective and mandatory product rules

Build a reusable, no-code character animation system for children's educational lessons. A teacher or designer should be able to import or draw a hen, create several poses, assemble a Walk or Speak animation, preview it, and apply it in a narrated scene or as feedback to a correct answer. The same character must remain reusable in other scenes. The workflow must be visually discoverable without requiring programming, a skeletal hierarchy, keyframing individual limbs, or an animation-specific application mode.

- Only Scene and Design modes exist. Design is isolated artwork editing; Scene combines video and interaction.
- Design Mode creates pose artwork; Scene Mode creates reusable sequences and applies them to instances.
- Use frame-based pose swapping, not automatic in-between drawing or skeletal rigging. Optional future rigging must be a separately approved extension.
- A reusable animation owns an ordered list of pose references and a speed preset. It has no editable duration, Kind, Repeat Count or Playback Mode field.
- An applied animation is a shared action whose range is owned by canonical timing. The Scene Timeline shows the character's object clip, not individual animation clips. The Object Timeline displays the applied ranges.
- Position is not encoded into Walk, Run or Fly preset semantics. Translation belongs to Move or Move Along Path. A pose can contain an intentionally drawn local displacement inside its artboard, but must not modify the instance transform.
- Do not add a permanent right inspector or a large form. Use existing compact property controls, visual thumbnails, add menus, action rows, and focused contextual editing.
- All previews and final playback must use the same animation evaluator and pose mapping. Test all supported presets with actual distinct artwork.

## 2. Concepts and ownership

| Concept | Owner | Example |
|---|---|---|
| Character asset | Project asset catalog | Hen |
| Artwork document | Artwork entity | Hen Idle vector drawing |
| Character pose | Character asset via pose ID | Walk 01 |
| Reusable animation | Character asset via animation ID | Walk: Walk 01, Walk 02, Walk 03 |
| Character instance | Scene object | Hen 02 at x=24%, y=56% |
| Starting pose override | Character instance content | Idle |
| Visual lifetime | Visual clip | Scene 2–10 seconds |
| Applied animation | Shared action | Walk at object-local 1–4 seconds |
| Animation linked to Move | Motion action reference | Walk while moving to Basket |
| Correct answer animation | Event action in rule | Clap for 1.5 seconds |
| Preview state | Isolated preview session | Pose index 2; paused |
| Effective playback pose | Derived runtime snapshot | Walk 02 at current clock |

An asset is not an instance. A pose is not a time range. A reusable animation is not a scene clip. An event action is not a separate animation definition. Do not create redundant animation state in each surface. All selectors must resolve stable IDs through normalized project entities. Renaming a pose or animation updates its display labels without changing references. Reordering the pose collection must not alter the order inside an animation sequence. The runtime must use compiled snapshots rather than mutable editor data.

## 3. Creator workflow overview

```mermaid
flowchart TD
    A[Select character or create artwork] --> B[Design Mode]
    B --> C[Draw or import poses]
    C --> D[Check common artboard and registration]
    D --> E[Apply and Return]
    E --> F[Scene Mode: Animations]
    F --> G[Name, choose poses, arrange sequence, speed]
    G --> H[Preview and save reusable animation]
    H --> I[Apply animation or link to Move]
    I --> J[Set range in Object Timeline]
    H --> K[Add Play Animation to event feedback]
    J --> L[Preview lesson]
    K --> L
```

Example: create Hen Idle, Walk 01, Walk 02, Speak Closed, Speak Open, Happy and Clap 01/02. The creator first verifies that all feet align at the same ground level. After applying artwork changes, they create Walk from Walk 01 and Walk 02; then Speak from Speak Closed and Speak Open. They place Hen in Scene 01 and use Move with Walk for two seconds, followed by a narration audio clip and Speak action for four seconds. A Tap/Click activity in Scene 02 triggers Clap and an increase to Score after a correct response. No artwork is duplicated by those scene assignments. Save and reload must preserve the authored result.

## 4. Design Mode workspace and character document

Use the exact shared shell from 06 and 08: advanced tool rail, one resizable contextual left panel, large artboard, contextual top toolbar, bottom character pose strip. No scene timeline, animation sequence builder, Data, Mapping, audio or activity controls in Design Mode. Open existing character artwork when a character instance is selected; without selection offer Character / Object / Background creation. Object and background artwork do not show a pose strip.

Character document controls: editable name, artboard width and height, derived artwork type (Vector/Raster/Mixed), default pose selection, document colors, transparent background by default and common internal registration. Registration is a Design Mode alignment concept; do not bring back a generic Anchor field in the Scene inspector. Use shared artwork layers, selection, pen, node editing, gradients, shapes, text, masks and other vector capabilities per 13. Artboard bounds are a common coordinate space, not a per-pose tight crop. Default suggested new character size is 512 × 512 logical pixels, consistent with 08; preserve existing sizes during migration. The initial pose is created with the new asset transaction, with an editable blank artwork document. Do not persist an asset with zero poses or a missing default pose. Blank artwork is allowed during authoring but warn on application if a required visual is empty.

```text
‹ Hen Character                   Scene | Design                 Apply & Return
┌───────┬──────────────────────┬─────────────────────────────────────────────┐
│ Tools │ Layers / Properties  │ Node Edit       Align      Fit 100%           │
│ Select│ Hen > Head            │                                             │
│ Node  │       Eyes            │          ┌────────────────────┐             │
│ Pen   │       Beak            │          │   Character        │             │
│ Brush │       Body            │          │   artwork          │             │
│ Shape │       Wing            │          │   registration +   │             │
│ ...   │       Legs            │          └────────────────────┘             │
│       │ Colors / Artboard     ├─────────────────────────────────────────────┤
│       │                      │ Poses    [Idle*] [Walk 01] [Walk 02] [+]     │
└───────┴──────────────────────┴─────────────────────────────────────────────┘
```

The pose collection is not an animation timeline: its order is organizational only, and no durations or playhead are shown there. Use 05 design tokens, 08 sizing, thumbnail strips with stable dimensions and accessible focus. Selection is indicated by border and label; default pose by icon plus accessible text, not by color alone. Show an empty artwork hint rather than a fake character image.

## 5. Pose creation and management

The Add Pose menu offers Create Blank Pose, Duplicate Current Pose and Upload Pose. All use the same asset/import and draft infrastructure. No separate character-specific file uploader or geometry engine. The user may click a thumbnail to open its artwork in the existing artboard. Preserve each pose's pending changes when switching. The active pose is editor context, not the asset default.

| Operation | Required behavior |
|---|---|
| Create Blank | Generate new pose and artwork IDs; initialize common dimensions and registration; select it in draft. |
| Duplicate | Deep-copy editable node graph with new IDs, preserve immutable media references, name copy, keep alignment. |
| Upload | Decode supported SVG/PNG/WebP, show alignment preview, validate and create a pose for each successful import. |
| Edit | Edit paths, shapes, colors, text or raster crop within the selected artwork; do not mutate another pose. |
| Rename | Update name, preserve ID; validate nonempty Unicode name and show duplicate-name ambiguity if allowed. |
| Replace | Explicitly replace artwork for same pose ID, preserving dependent sequences; show impact and registration preview. |
| Set as Default | Update character default pose in draft; do not overwrite instance overrides. |
| Reorder | Reorder asset.poseIds only; no sequence changes. |
| Delete | Dependency check and explicit repair or refusal; keep at least one pose and valid default. |
| Reference Overlay | Choose another pose and compare registration; non-interactive, editor-only. |

Use compact contextual menu for less common operations, confirmation only when meaningful destructive/shared changes occur. Multiple-file import shows per-file progress, names and error states, and an explicit success summary. Do not claim that PNG files contain vector parts; wrap decoded raster as an artwork node. SVG import follows the security and fidelity constraints of 12/13. Upload cancellation must not leave partially committed records or missing media. Do not create empty pose placeholders as if decoding succeeded. Failed uploads should be individually retryable. An imported transparent image should retain alpha. Preserve source bytes when needed for round-trip and allow export via the artwork specification. Use lazy thumbnail regeneration after edits rather than embedding image strings into every pose reference.

## 6. Common registration and artwork normalization

Pose swapping should not cause accidental jumps in the character's size, orientation or baseline. Keep a shared artboard width W, height H and normalized registration r=(rx,ry) for all poses within a character. For example, bottom-center r=(0.5,0.9) places the ground reference slightly above the artboard bottom; this is an illustrative creator choice, not a mandatory global anchor. The artwork coordinate of that registration is R=(rx·W,ry·H). During rendering the corresponding scene instance anchor must stay invariant for every pose. Use the transform and registration mapping of 03 and 11; do not multiply both a normalized anchor and a separately baked translation twice.

Conceptually, for a point p in common pose artwork coordinates, `worldPoint = instanceMatrix × registrationMapping × p`, where registrationMapping maps the common artwork frame into the canonical instance local frame. If the renderer uses origin-at-registration local coordinates, it may equivalently use `p - R` followed by scaling and instance transform with the corresponding origin. Choose one consistent convention and verify against existing transforms. Do not use a changing visible-pixel bounding box as the anchor or size reference. Keep all poses' viewBox dimensions consistent. An intentional raised wing or jump pose may extend or move inside this frame without resizing the scene object.

Import alignment workflow: show source artwork ghosted against common artboard and registration crosshair. Default preserve aspect ratio and center or registration-align only according to a documented fit policy; never silently stretch. Let creator reposition/scale imported artwork before commit; warn when important content falls outside the artboard. Different raster dimensions are acceptable if normalized into the shared frame using artwork wrapper transforms. Changing a character's artboard or registration affects all poses and potentially every instance: require preview of impact, update in a single transaction, preserve intended scene transform where possible and block incompatible changes rather than silently shifting scenes. Cropping for library thumbnail is separate from the actual pose frame.

Onion Skin: select reference pose from thumbnails, show overlay under active artwork, default suggested opacity 30%, slider with numeric alternative, toggle and clear. Do not allow reference equal to active pose unless explicitly meaningful. Reference is drawn in the same artboard coordinates and not hit-testable. It is never included in artwork output, thumbnail, scene preview or student lesson. When active pose changes, preserve valid reference or choose an explicit fallback; do not guess a replacement based on animation order. This is a visual alignment tool, not interpolation.

## 7. Scene Mode: Poses section

Selecting a character instance opens Properties with common Position & Size, Transform, Appearance, applicable Fill/Stroke/Effects, Poses, Animations, Motion and Appearance Actions. Follow 09; do not reintroduce permanent Used As, Anchor, Group or Layer Order fields. Poses and Animations are distinct expandable sections, not additional main modes.

```text
Poses                                     Upload +   ⌄
[Idle ★]  [Walk 01]  [Walk 02]  [Speak 01]
[Speak 02] [Happy]  [Clap 01]  [Clap 02]
Starting pose: Idle                          Reset ↶
Edit artwork in Design                       ↗
```

The Scene Poses section only shows available character poses and actions for selecting or importing them. Select thumbnail to change this instance's authored starting pose (`poseOverrideId`). Reset removes the override and uses the asset's default. A shared default indicator and instance selection indicator must be distinct. Changing the starting pose must not start a reusable animation or add a Change Pose action automatically. If playhead evaluation is currently showing a different pose, label it separately as effective preview state; do not modify base pose unless creator explicitly edits starting pose. Design Mode is where vector editing and full pose lifecycle management occur. Scene Mode Upload Poses is a previously approved shortcut to the same asset-level import service, with common registration validation; no additional pose editor in Scene. Warn if uploading to a protected preset character requires a project-owned editable copy. Never attach a pose from a different character directly merely because its name matches.

## 8. Scene Mode: Animations section and built-in presets

The Animations section is the reusable asset library for the selected character. Header shows count and plus Create Animation. Provide optional compact search and All / Presets / Custom filter when the collection warrants it. Rows contain thumbnail, name, pose count, origin, preview toggle and options. A row action to Apply is explicit; clicking preview does not insert a timeline range. No Current Animation box or Kind/Duration form. An applied instance range is visible in Motion/action rows and the Object Timeline, not confused with the reusable definition.

```text
Animations (4)                                  +
All | Presets | Custom
[▶] Walk          3 poses · Preset        Apply ⋯
[▶] Speak         2 poses · Preset        Apply ⋯
[▶] Clap          3 poses · Custom        Apply ⋯
[▶] Happy         2 poses · Custom        Apply ⋯
+ Create Animation
```

Suggested built-in catalog labels from the user direction: Speak, Walk, Run, Jump, Fly, Clap, Smile, Wave, Dance; Custom is creator-defined, not a required animation type field. Only expose presets that have actual compatible pose sequences for the selected character. A hen with no wing-up/wing-down artwork cannot honestly offer a working Fly animation just because the catalog has that name. Built-in assets may supply curated poses and sequences; they are data fixtures, not special-case runtime behavior. Preset origin is metadata, not a creator-selected Kind control. Protect original Studio presets; duplicate to customize. Project-owned copies may be edited and saved according to 12. Preview all available sequences and show missing-pose diagnostics on invalid legacy entries. A single Happy pose can be used via Change Pose, whereas a Smile animation requires at least two pose entries. Do not use generated emoji thumbnails as proof of a functional preset.

## 9. Create / Edit Animation — visual-first editor

Open a focused editor within the existing left panel with breadcrumb and character identity. Use an accessible transient expanded editor only when needed for space; no permanent right sidebar. Character is supplied by selection; show identity and do not add a redundant character dropdown. If entry originates without a selected character, use the shared visual character picker first. Primary controls are only Name, Available Poses, Sequence and Speed. Use a real isolated character preview. Provide Cancel and Create/Save; when editing a shared definition, show affected instance count and confirm significant changes. Do not auto-apply on save.

```text
‹ Animations                      Create Animation
[Hen thumbnail] Hen
Name     [ Walk                         ]
Available poses                      Upload +
[Idle] [Walk 01] [Walk 02] [Walk 03]
[Speak 01] [Speak 02] [Happy]
Pose sequence                        Clear
[1 Walk 01] → [2 Walk 02] → [3 Walk 01]
Speed         Slow | Normal | Fast
┌─────────────────────────────────────┐
│            Character preview        │
│          ◀  Play/Pause  ▶           │
│             Frame 1 / 3             │
└─────────────────────────────────────┘
Cancel                                    Create
```

Click available thumbnail to append an entry. Repeated pose references are allowed, for example A,B,A,C; this allows an artist to hold or revisit a pose through repeated entries without a per-frame duration field. Each sequence entry has an ephemeral UI identity independent of its source pose ID, so two occurrences can be reordered and removed independently. Persist only the ordered PoseId array in the canonical model. Use drag reorder with keyboard move-left/right equivalents, remove button and clear confirmation when appropriate. Removing an entry does not delete the source pose. Never infer sequence from collection order after save. At least two entries and a nonblank name required; validate ownership of every reference. If all artwork is identical, show a warning that no visible movement will occur, not a fabricated animation. A repeated pose may be intentional and should remain valid. Preview controls: play/pause, step previous/next, stop/reset, current frame indicator. Loop by default; no mode/repeat dropdown. Speed uses segmented Slow/Normal/Fast controls, not an editable frame rate. Read-only cycle information is optional, not a second duration control. Do not add per-frame duration, transitions or limb keyframes to this baseline editor.

Upload from the animation editor uses the same Scene pose shortcut, immediately adds successfully committed poses to the shared collection and refreshes available thumbnails. Explicitly separate the unsaved sequence draft from durable pose imports: canceling the animation does not silently delete successfully saved reusable poses. If the import is still pending, cancel or wait for the transaction before changing context. Dirty sequence navigation offers Save / Discard / Continue Editing. Editing a preset requires duplicate first. Errors keep the draft intact and explain how to repair missing or invalid references.

## 10. Canonical TypeScript contracts

Reuse types from document 03 rather than redefining competing interfaces. The following excerpts repeat the relevant model for clarity. Do not add duration, FPS, loop or repeat fields to CharacterAnimation. Project maps and asset.poseIds/animationIds are the authoritative references. Verify existing Asset discriminants before migrating.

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
type CharacterSpec = { type: 'playAnimation'; animationId: AnimationId };
// Existing MotionSpec move variant:
// { type: 'move'; destination: Destination; animationId?: AnimationId }
// Existing AppearanceSpec changePose variant:
// { type: 'changePose'; poseId: PoseId; transition: Transition }
```

The asset has defaultPoseId and ordered poseIds, animationIds. Character instance content is `{ kind: 'character'; assetId: AssetId; poseOverrideId?: PoseId }`. Shared ActionBase supplies target, enabled, schedule, channelTracks and endBehavior. A Play Animation action must target a compatible character instance and use a positive range, object-local or event-relative as appropriate. A Move optional animation must resolve to the same character asset. Change Pose resolves a pose of the target character. Dynamic eventObject target compatibility must be checked at runtime as well as authoring. Do not add a currentAnimationId to the instance or store a second animation timing on it. Any migration from legacy currentAnimation or per-definition duration must be explicit and preserve authored playback where possible; do not silently reinterpret old data.

Runtime compiled definitions can include resolved artwork handles, pose frame counts, derived rate and diagnostics, but these are not persisted authored fields. Preview cursor, selected sequence entry, upload progress and local sequence draft belong to session state. The effective pose and event execution records belong to the runtime session. Runtime must never overwrite `poseOverrideId`, defaultPoseId or artwork data to display a frame.

## 11. Deterministic sequence playback algorithm

Proposed initial speed mapping (verify existing behavior before adoption): Slow = 4 poses/second, Normal = 8, Fast = 12. Use one shared policy in the animation engine; never separately encode it in cards, preview and player. Rates are step frequencies, not video frame rates or durations. For N entries at rate R, the derived cycle length is N/R seconds. Each sequence entry is sampled as a discrete frame; no interpolated body geometry or crossfade by default. Loop within the assigned range. At the beginning of an assignment display the first pose immediately; playback uses elapsed time from assignment start, not global scene time or number of rendered frames.

```ts
const POSE_RATE = { slow: 4, normal: 8, fast: 12 } as const;
function samplePose(animation: CharacterAnimation, elapsedMs: number): PoseId {
  if (!Number.isFinite(elapsedMs) || elapsedMs < 0 || animation.sequence.length < 2) {
    throw new Error('Invalid animation sample'); // adapt to structured domain error
  }
  const rate = POSE_RATE[animation.speed];
  const index = Math.floor(elapsedMs * rate / 1000) % animation.sequence.length;
  return animation.sequence[index];
}
```

This pure illustrative helper assumes validated ownership and speed; compiler performs schema/reference validation first. Use integer-millisecond canonical timing and rational/accurate conversion for frame export per 03. Do not increment frame index on requestAnimationFrame; dropped frames should sample the correct pose for the new time. Pause freezes elapsed time. Resume continues from the same elapsed time. Seeking directly reconstructs the frame without replaying events. A new activation starts at phase zero even if it references the same animation. Looping is modulo index, not a timer that schedules itself indefinitely. User pause stops applicable preview and runtime clocks. Dispose any transient playback resource when the session exits. Do not create per-character independent intervals in React components.

Example: sequence [A,B,C], Normal=8, period 125 ms per entry, cycle 375 ms. At 0 ms A, 124 ms A, 125 ms B, 250 ms C, 375 ms A, 500 ms B. An applied range [1000,2000) uses elapsed 0 at 1000, not elapsed 1000. At exclusive end, the action no longer contributes active samples. Restore/hold behavior is resolved by shared channel composition; if holding, use last representable sample inside the range (endMs−1 with integer ms), not the first frame of the next loop. A shortened assignment retains phase and rate, not speed-stretching. If source sequence changes, newly compiled playback reflects it, with existing action ranges preserved. Existing saved lesson playback snapshots are immutable for their session.

## 12. Applying animation and editing timing

A saved sequence is available for any instance of its owning character. The creator can apply it by clicking Apply on its row or selecting Play Animation from the compatible character action picker. Both routes produce the same canonical `category: 'character'` action and reference its animation ID. Creation first stages a configuration, then commits once the target, sequence and range are valid. Do not automatically add multiple actions when the creator clicks preview repeatedly or changes a selection. Use existing action command APIs and ownership contracts in 03/16.

```text
‹ Character actions                   Play Animation
Hen 01                                    [Preview]
Animation             [ Walk       ▾ ]
Timing                 1.00s — 3.00s
0s       1s       2s       3s       4s
         [======= Walk =======]
End behavior             Restore | Hold
```

Default proposed assignment starts at the object-local playhead clamped to a valid start and extends to the visual clip end; if no usable remaining range exists, show a range selection or repair action. Do not create zero-length ranges. The creator drags the edges or enters exact start/end values. Any end behavior control belongs to the applied action, not the reusable sequence editor; expose it only if compatible with the shared action implementation. Restore is the proposed default for looping pose animation so a character returns to the underlying pose when walking or speaking stops; Hold is an optional shared action setting, not an animation kind. Disabled action rows remain authored but do not contribute output.

Scene Timeline: V1 Hen 01 contains an fx badge; I1 Counting activity and A1 narration remain separate tracks. Double-click Hen 01 to open Object Timeline in the same bottom panel. The animation range appears alongside object-local motion, appearance and compatible channels. The main scene clip can be moved without altering local phase/timing; the action moves with its owner. Trimming the object lifetime does not scale pose speed. Preserve and flag out-of-range portions; the effective clip lifetime gates execution. If length is restored, originally authored actions become valid again. Explicit retiming, if supported later, must be a distinct operation. Both the compact inspector and full timeline must edit the same range and dispatch the same commands.

## 13. Combining animation with motion

The Move action may optionally reference a compatible character animation. Use the same animation picker, with None and named reusable sequences. Movement evaluates the position channel over its authored range using its easing curve; pose playback evaluates the pose channel over the same elapsed time. There is no automatic gait synchronization or distance-to-step correction in the baseline. Easing affects translation, not pose switching speed. For example, Move from x=20% to x=70% across 2 seconds with Walk at Normal uses an eased or linear position and loops Walk's pose sequence at 8 steps/second. On completion, translation may hold at destination while the pose component returns to underlying state according to the shared action policy. Because the existing action has one endBehavior, do not introduce separate per-channel persisted end behaviors without a model change: proposed baseline treats the attached gait as a temporary visual contribution even when Move holds position, documented as a Move-specific policy and verified by shared engine tests. If existing implementation cannot support that distinction, surface the limitation and use an explicit independent Play Animation action with Restore, instead of silently holding an arbitrary walking frame.

For moving along a custom path, apply a separate Play Animation action over the corresponding object-local range; the current Move Along Path schema does not contain animationId. Do not add a new reference just to make a picker look consistent. The same approach works for Bounce, Rotate and Scale. A Jump pose sequence may show a raised body, while Bounce produces scene-coordinate displacement; combine deliberately to avoid doubling the intended movement. Fly changes wing pose, Move changes location. Flip uses instance transform without modifying the artwork. Speak does not move the character or produce speech audio by itself. Move without attached animation must remain available for both characters and ordinary objects. Non-character targets must not expose a character animation picker.

## 14. Pose channel composition and conflicts

A character can have many concurrent compatible effects, but only one effective pose at a given sample unless the renderer explicitly supports a validated transition. The pose channel has a base value (instance override or character default), discrete Change Pose effects and Play Animation contributions (including Move-linked pose playback). Avoid sequential imperative mutations that depend on render frame count. Evaluate all channels with a shared stable ordering. For scheduled contributions, use effective start time followed by the existing scene scheduledActionOrder; later starting contribution wins, equal-time ties resolve using explicit order. This is a proposed baseline to coordinate with 16/18; do not invent another priority field in the asset. Event feedback pose contributions temporarily override scheduled pose while active, using stable execution order within that feedback context; restore reveals the underlying evaluated scheduled state at current scene time. If a new event interrupts another event, use deterministic execution ordering and shared cancellation policy, not object mutation.

Hold contributions retain their last sampled pose beyond the active window within valid object lifetime; Restore contributions cease at end. A later compatible writer supersedes a held pose. Distinguish a persistent discrete Change Pose from a temporary animation. No automatic blend between unrelated pose shapes or arbitrary keyframe interpolation. Pose channel keyframes, where supported by 16, use discrete sampling and validated pose IDs. If the same action contains both a generated pose sequence and authored pose keyframes, reject ambiguous configuration until an explicit composition policy is approved. Show overlapping conflicting pose ranges as a warning with actions to trim or reorder; never hide which contribution wins. Move plus Rotate plus Speak is generally compatible because channels differ; two simultaneous Speak and Walk sequences conflict on pose. To speak while walking, create a curated combined set of walk-and-mouth poses or choose which pose channel wins. Do not imply automatic limb-level blending.

## 15. Audio, narration and speaking

Narration is a normal audio clip on an A track with source trims, gain and playback scheduling per 19. Speak is a pose sequence assignment on the character's object timeline. The creator aligns the two authored ranges using the shared ruler, snapping and waveform. For example, place narration at scene 3–7 seconds, and apply Speak for the corresponding local range on a hen whose visual clip starts at scene 1 second: local 2–6 seconds. Use exact conversion, not a separately entered audio duration in the sequence editor. Waveform can be displayed in the audio clip for manual alignment. Audio speed, sample rate or language does not automatically change pose frequency. Speak animation is a looping mouth appearance effect, not phoneme lip-sync; do not advertise precise speech synchronization or automatic pronunciation matching. A future phoneme-driven animation requires a separate approved schema, speech model and timing integration.

For an interactive event, Play Voice and Play Animation can be ordered or run in parallel using the shared rule action group. Both must have bounded completion or be explicitly nonblocking. Do not let an infinite looping sequence block a lesson forever. Media loading failure must not silently simulate audio. The feedback completion barrier follows the event engine contract and should expose diagnostics when an expected audio or animation action fails. Manual preview of a sequence is silent unless the creator explicitly previews a scene containing narration.

## 16. Interactive feedback and runtime isolation

Use the same Play Animation action in Mapping and Interaction States. For a Tap/Click lesson, the creator selects the Correct state, adds Character Animation → Play Animation, picks Hen 01 on canvas, chooses Clap, and sets its event-relative range through the shared timing control. A separate Data Increase Score action and audio action live in the same event rule. No extra score field on the animation. Wrong feedback may choose a Sad pose or Shake motion; completion may choose Dance. Correct reward must be deduplicated by event/attempt identity, not by counting animation loops.

Example: at scene 6 seconds, a blocking question activates and freezes scene time. Student selects the correct apple. The rule increments Score by 10 exactly once, starts Clap for 1500 ms and a celebration sound, then completes and resumes scene according to its barrier policy. While scene time remains 6000 ms, event feedback time advances so Clap visibly changes frames. Global pause freezes applicable feedback clocks, cancellation stops event animations, scene navigation disposes all scene-scoped effects. If the character is outside the valid lifetime at the frozen scene time, reject or warn at authoring and do not revive it implicitly at runtime. A reset clears the relevant event contributions and runtime state per activity rules, not the authored animation asset. Seeking alone must never trigger a score reward or feedback sequence. An explicit Test Interaction is a new isolated session.

Use `ActionSchedule` event delay and LocalTiming range exactly as defined in 03. Delay is relative to triggering event; inner timing is relative to delay. Runtime execution resolves target and validates references after event dispatch. Cancel stale asynchronous operations with session/activation IDs; avoid late media callbacks updating a new scene. Never persist effective pose, student answer or transient feedback phase as a project edit. Learner progress persistence, if enabled, remains separate from authored project storage.

## 17. Preview and renderer integration

Animation asset preview uses a small isolated artboard or focused preview in the inspector. It renders the actual pose artwork, uses the same sample function and registration mapping as scene playback, and does not edit the instance or playhead. When another preview starts, stop the prior isolated preview unless a deliberate multi-preview feature is implemented. When speed/sequence changes during creation, reset phase or preserve explicit cursor using a documented preview policy; proposed default resets to first entry. Previous/Next buttons pause and move to discrete entry; play resumes from selected entry. Stop returns to first pose. On exit or context switch, cancel listeners and release temporary resources. Support reduced motion by not autoplaying previews without user intent, while still providing frame stepping. Do not globally disable authored educational animations without a deliberate accessibility policy.

Scene renderer receives evaluated snapshot containing pose artwork reference, transform, opacity, visibility, compatible effects and clipping. Render pose changes as a change of artwork content within the same logical instance bounds. Do not recreate the entire object hierarchy or re-register hit regions every frame when only texture/artwork changed. Actual hit testing must use supported evaluated geometry/alpha policy per 11 and activity requirements; editor selection handles remain based on canonical instance frame unless contextual artwork editing is requested. Preview, final player and supported video export use identical sampling and registration at equivalent authored times. No frame-count dependence. For media with missing pose resources, show structured diagnostics in editor; compiler must fail or use an explicitly defined placeholder policy, never pretend a successful animation. Export must not silently omit unsupported frames. Reuse renderer resource adapter, bounded caches and invalidation by artwork revision. Avoid storing DOM, textures or GPU resources in canonical JSON.

## 18. References, editing, duplication and deletion

Maintain reverse-reference index for character assets, poses, animation definitions and artwork. Pose dependencies include defaultPoseId, poseIds collection, instance poseOverrideId, sequence entries (including repeated references), Change Pose actions, compatible discrete pose channels and any relevant approved bindings. Animation dependencies include Play Animation, Move.animationId and rule-owned event actions. Editing name or speed preserves IDs and affects all referencing assignments on the next compile; show usage count for shared edits. A scene instance's unique configuration is not copied into a reusable definition. Duplicating animation creates independent ID and sequence array, retains pose IDs, and does not copy scene assignments. Renaming or reordering poses does not modify saved sequences. Deleting an unused custom animation removes its asset reference and entity atomically; deletion does not remove poses.

Deleting a referenced pose or animation must list usage locations and refuse by default. Repair options may explicitly replace with compatible reference, remove dependent action, or edit affected sequence. When removing repeated occurrences, validate the new sequence still has at least two entries. If deleting default pose, require another valid default in the same transaction. Last pose cannot be removed until replacement exists. Repair cannot change a target to an unrelated character or silently drop an event rule. Revalidate all touched entities before commit. Protected preset entries are read-only unless copied into editable project content; avoid modifying shared Studio fixtures. Deleting an instance removes owned actions and clip with dependency checks but not shared assets. Shared asset deletion follows 12 and must account for all scene references.

Design Apply scope: Update Shared Asset affects all instances and sequences referencing changed pose artwork; Only This Instance creates a detached character copy, including new character/pose/artwork/animation IDs and remapped sequences. Remap all compatible references to the originating object's pose override, Play Animation and Move links, Change Pose actions and channels, including event rules that target it. For dynamic event targets shared across characters, do not automatically rewrite ambiguous references; present explicit repair or block until compatible. Other instances retain original asset. Preserve scene transforms, clip ranges and action IDs where compatible. One atomic command, undoable with dependency-safe media retention. New copy must not accidentally share mutable artwork node structures, though immutable blobs may be shared.

## 19. Persistence, history and migration

Use canonical project repository and draft coordinator in 04. Design pose collection and its artwork edits are staged in isolated draft; commit Apply & Return once after checking base revisions and reference integrity. Multi-pose drafts persist recoverable changes separately from committed project; switching pose cannot discard pending edits. Scene animation builder is an isolated temporary sequence draft, saved on explicit Create/Save. Each edit in that draft may have local undo/reorder support, but only committed animation changes enter project-level history. Already saved pose uploads are separate durable transactions, visibly explained to creator. Scene starting pose choice, apply animation, range resize, speed change and definition duplication use shared undoable commands. One drag gesture equals one history entry. Undo restores old references and artwork version; redo revalidates retained resources. No frame playback updates autosave or history.

Store immutable source media separately from normalized records in IndexedDB/Dexie adapter; persist project and media references atomically as supported by repository. Use revision-aware saves and recovery. Reload restores definition and assignment, not active preview cursor or previous learner phase. Restore editor session context only when valid. Check missing blob/metadata and provide repair flow. Migration inventory: identify legacy costumes, animation arrays, per-instance current animation, per-definition duration, speed or FPS; map stable IDs, copy/normalize artwork registration, preserve existing valid ranges and compare sampled playback before cutover. If legacy rates cannot be represented by three presets without changing results, report and plan explicit compatible migration or schema extension; do not silently round. Keep backup and rollback. No permanent dual writes or library-specific serialized objects.

## 20. Suggested components and application boundaries

```text
features/characters/
  components/CharacterPoseStrip.tsx
  components/PoseTile.tsx
  components/PoseReferenceOverlay.tsx
  components/CharacterPosesSection.tsx
  components/CharacterAnimationsSection.tsx
  components/AnimationSequenceEditor.tsx
  components/AnimationSequenceEntry.tsx
  components/AnimationPicker.tsx
  components/AnimationPreview.tsx
  components/PlayAnimationInspector.tsx
  commands/characterCommands.ts
  selectors/characterSelectors.ts
  validation/characterValidation.ts
engines/animation/
  poseRatePolicy.ts
  samplePose.ts
  poseChannelComposition.ts
runtime/compiler/
  compileCharacterAssets.ts
adapters/rendering/
  characterArtworkAdapter.ts
```

Paths are suggestions aligned to 02, not evidence of existing files. Reuse shared PropertySection, ThumbnailPicker, AssetPicker, ActionCard, TimingControl, InlinePreview, context menu, dialog, error state and command services. Domain modules remain UI-independent; the pure sampler has no React, DOM or repository imports. Runtime compiler validates and resolves references; evaluator decides effective pose; renderer draws it. The editor preview consumes the same engine via a preview session adapter. Registries supply compatible action descriptor and runtime handler separately as specified in 02. No imperative action mutations inside components. Use typed selectors, memoized derived lists and narrowly subscribed state. Do not duplicate normalized arrays into independent writable Zustand stores. Use React TypeScript, SCSS BEM and shared tokens; static styling must not be inline CSS. Dynamic geometry/viewport positioning follows the explicit renderer exception from 01.

```scss
.character-animation-editor {
  display: flex;
  flex-direction: column;
  gap: var(--space-12);
  &__poses { display: grid; grid-template-columns: repeat(auto-fill, minmax(64px, 1fr)); }
  &__sequence { display: flex; overflow-x: auto; gap: var(--space-8); }
  &__entry { flex: 0 0 auto; }
  &__entry--selected { outline: 1px solid var(--color-selection); }
}
```

Use actual token names from 05/repository, not an additional theme. At narrow panel widths permit sequence horizontal scroll, keep actions accessible and do not scroll whole inspector horizontally. Thumbnail preview sizes should preserve common registration and distinguish blank/missing assets. Buttons and menu actions must perform their advertised operation or clearly explain unavailability.

## 21. Accessibility, performance and error handling

Keyboard navigation through pose tiles, available poses and ordered sequence entries; accessible names include position and pose name for repeated entries. Support append, remove, reorder and frame stepping without drag-only interactions. Provide visible focus, selection state not based solely on color, tooltips for compact icons, Unicode/Tamil names and long-label truncation with full accessible label. Announce meaningful edits and validation, not every frame. Explicit play/pause for previews; do not force automatic preview on hover. Use shared overlay dismissal/focus rules; Escape must not discard dirty draft silently.

Performance: avoid rebuilding thumbnails on every frame; cache by pose/artwork revision and requested display resolution, lazy-load visible thumbnails, preload the currently assigned sequence's needed resources under a bounded budget. Deduplicate immutable media, release URLs/textures/listeners when no longer used, and virtualize large libraries if profiling warrants. Rendering should sample directly from clock on seek rather than simulate every intermediate frame. Test with a representative multi-character scene, mixed SVG/raster poses, repeated sequences and concurrent narration. Do not claim a particular FPS without measured evidence. Avoid unbounded animation length from untrusted imported data; use configurable resource limits consistent with 12/13, and report rejected imports honestly.

Errors: missing character, missing pose/animation, foreign owner, invalid speed, invalid range, protected preset edit, incompatible artwork dimensions, decode failure, blocked reference deletion, concurrent draft conflict and quota failure. Use structured errors mapped to concise messages and relevant repair actions. Do not silently substitute a random first pose or fake a completed preview. During authoring an explicit placeholder may preserve editability; during publish require validated references and supported media. Ensure failed commands leave prior valid document intact.

## 22. End-to-end educational example — The Number Workshop

1. Create or import Hen Character with transparent 512×512 artwork. Draw Idle with feet aligned to the common registration; duplicate and edit two walking poses, two mouth poses, two clapping poses. Save artwork via Apply & Return.
2. In Scene Mode select Hen 01. Set starting pose Idle without modifying character default. Create Walk sequence [Walk 01, Walk 02], Normal; Speak [Speak Closed, Speak Open], Slow; Clap [Clap 01, Clap 02, Clap 01], Normal. Preview each using actual art. No automatic assignment is created.
3. Add Hen 01 to V1 from scene 0–12s. On its Object Timeline add Move local [0,2000) with Walk, destination x=35%, easing Ease In Out. Add Speak local [2000,6000) and align an A1 narration clip from scene 2–6s. At 6s add a blocking Tap/Click activity on I1. The Scene Timeline continues to show only Hen, other visuals, activity and audio.
4. Ask the child to tap the apple. On Correct, add Increase Score by 10, Play Animation Clap on Hen 01 (event delay 0, range [0,1500)), and celebration sound with bounded completion. The feedback clock continues while scene clock is paused at 6s; the score increments once per approved completion rule.
5. After feedback finishes, resume the scene; Clap restores underlying Idle pose if no other pose writer is active. Hen remains at Move destination. At scene 12s its lifetime ends; no pose action can show it outside lifetime. Save, reload, test preview and publish with same sampling behavior.
6. Duplicate the scene. Hen 02 references the same character asset and reusable animations but has new independent instance/action IDs and remapped rule targets. Editing Hen 02's motion does not modify Hen 01. Editing shared Clap sequence affects both after recompilation, with usage warning. Detach artwork if customization should be isolated.

## 23. Implementation sequence and acceptance criteria

First inspect existing character, artwork, pose, behavior, timeline and player code. Record which contracts already work and which require migration. Implement in small increments: (a) canonical pose ownership/reference validation and fixtures; (b) Design pose collection and common registration; (c) Scene Poses and Animations UI with draft sequence and isolated preview; (d) deterministic sampler/compiler and renderer integration; (e) Play Animation and Move-linked action timing; (f) event feedback and audio alignment; (g) dependency repair, persistence and export parity. Do not claim a phase complete without tests.

| Test | Acceptance |
|---|---|
| New character | Valid default pose and independent artwork; no empty pose collection. |
| Duplicate pose | New identities; editing wing does not mutate original. |
| Upload mixed sizes | Registration preview and stable scene anchor; no silent stretch. |
| Onion Skin | Overlay visible only in editor; never exported. |
| Reorder pose collection | Existing saved sequence order unchanged. |
| Sequence A,B,A,C | Repeated entries preserved through reorder, save and reload. |
| One entry / invalid owner | Save rejected with repair message; no partial definition. |
| Identical poses | Warning; no claim of visible motion. |
| Preview/Cancel | No scene clip or action inserted; no project state changed by sampling. |
| Create animation | Reusable definition saved; explicit Apply still required. |
| Speed mapping | At expected boundaries, correct discrete frame; equal result regardless of render cadence. |
| Seek backwards | Reconstruct same pose at time without replaying event effects. |
| Move + Walk | Independent translation and frame stepping; no unintended double shift. |
| Speak + narration | Manual alignment; no implied phoneme sync. |
| Two pose actions | Deterministic documented winner and overlap diagnostic. |
| End behavior | Restore underlying pose or hold last in-range sample as specified. |
| Trim visual clip | Original local range retained; out-of-lifetime poses not drawn. |
| Correct feedback | Feedback clock advances; Score once; no authored mutation. |
| Pause/scene switch | Applicable clocks freeze/cancel; no late callbacks. |
| Delete referenced pose | Refused or repaired atomically; sequences valid. |
| Detach character | All compatible originating references remapped; other instances unchanged. |
| Save/reload | Definitions, ranges, pose art and media retained. |
| Export parity | Same frame sample and artwork registration at equivalent time; no overlays. |
| Accessibility | All sequence operations keyboard accessible; clear focus and errors. |

Write pure unit tests for rate, boundaries, loop, invalid inputs, hold/restore and stable ordering; model/reference tests for ownership, duplication, deletion, detachment; integration tests for draft Apply/Cancel, storage reload and renderer registration; browser tests for complete create-preview-apply-timeline-feedback workflow. Run TypeScript checks and existing regression tests. Use real SVG and raster fixtures with intentionally different silhouette bounds. Check narrow desktop layout and keyboard-only sequence editing. Do not substitute screenshots for functional verification.

## 24. Decision boundaries and handoff to Codex

Approved product direction: two modes; left contextual panel; visual-first controls; pose-to-pose frame-based animation; actual pose artwork in Design; reusable sequence in Scene; available pose thumbnails; name, sequence and speed controls; no animation Kind or duration field; timeline-owned assignment; no mandatory rigging; character animations inside Object Timeline; reusable assets and event feedback integration. The earlier original Design specification locates pose uploads in Design Mode; later consolidated Scene/Properties specs explicitly permit a Scene upload shortcut. This document preserves that shortcut without moving artwork editing out of Design. Earlier separate inspector tabs are superseded by expandable sections in the approved layout.

Proposed defaults requiring verification: 4/8/12 pose steps per second, default blank character dimensions and overlay opacity, assignment initial range, Restore default, Move-linked temporary gait contribution, pose conflict order, import alignment policy and component paths. Coordinate conflict/end semantics with 15–18 and event clock/barrier with 21–22/35. Do not silently add independent timing fields or unsupported blending. No automatic rigging, interpolation, lip-sync, voice synthesis or raster vectorization is implied. Existing repository and actual preset assets have not been audited; no application code was modified or tested by this Markdown deliverable. Codex must report incompatible legacy data, missing actual assets, unsupported rendering features and test results before declaring implementation complete.
