# Canopy Studio — System Architecture

**Document:** `02-SYSTEM-ARCHITECTURE.md`  
**Version:** 1.0  
**Status:** Proposed engineering architecture aligned with approved workspace and technology direction  
**Audience:** Codex and Studio developers  
**Companion:** `01-TECH-STACK.md`  
**Scope:** Module ownership, dependency boundaries, state, editing workflows, shared runtime, rendering, integration and incremental implementation.

## 1. Purpose and non-negotiable decisions

Build a desktop-first, premium no-code educational editor. The creator should compose a narrated video, add an interactive question, customize a character, configure feedback and publish a lesson without writing code. The UI must feel like a professional creative tool, not a complex form builder.

- Exactly two primary workspaces: **Scene** and **Design**. Video and interaction are capabilities of Scene Mode, not separate modes.
- Approved left-only workspace: vertical navigation rail, one contextual left panel, large canvas, contextual toolbar and bottom timeline in Scene Mode. No permanent right-side inspector.
- Design Mode edits selected artwork in isolation; without a selection it offers Character, Object or Background creation. It has artwork tools and optional character pose strip, not a scene timeline or activity library.
- One serializable authored project model; stable references across all views. No mirrored editable copies of timing, motion, score definitions or artwork.
- Scene Timeline contains visual object, interactive activity and audio clips. Individual visual effects are edited in the Object Timeline and contextual inspector, not as independent Scene Timeline clips.
- Reusable character poses and animation sequences belong to the character asset. Applying them to a scene is an instance-level action. No mandatory rigging or skeletal animation.
- Move covers both straight and eased movement (formerly Glide). Motion and Appearance share an action system. Normal timeline audio and event-triggered audio share audio infrastructure but have different authoring workflows.
- Editor Preview, Test Interaction and exported lesson player must share core runtime semantics; test state cannot mutate the authored project.
- React, TypeScript, SCSS/BEM, reusable components, mock services and functional local persistence. Refer to `01-TECH-STACK.md` for dependency policy. Do not install speculative libraries merely because they appear in a document.

This specification is not an audit of existing source code. Before implementing, inspect the repository and reconcile existing compatible modules with these responsibilities. Do not restart a working editor or assume all prior requirements have been implemented.

## 2. System overview

```mermaid
flowchart TD
    Shell[Application shell] --> Scene[Scene workspace]
    Shell --> Design[Design workspace]
    Scene --> SharedUI[Shared controls and contextual inspector]
    Design --> SharedUI
    SharedUI --> App[Application commands and selectors]
    Scene --> App
    Design --> App
    App --> Model[Canonical authored project]
    App --> History[Command history]
    App --> Repo[Repository contracts]
    Repo --> Local[Mock and IndexedDB adapters]
    Model --> Compiler[Runtime compiler]
    Compiler --> Runtime[Shared lesson runtime]
    Runtime --> Visual[Scene renderer]
    Runtime --> Audio[Audio adapter]
    Runtime --> Interaction[Activity and data execution]
    Runtime --> Export[Frame evaluation and export]
    Model --> Artwork[Artwork and geometry adapter]
    Artwork --> Design
    Runtime --> Preview[Editor preview and student player]
```

Logical modules are not separate network services. Use a modular frontend application with a reusable runtime package or directory. A real backend is outside the current scope. Keep interfaces suitable for later replacement of local repositories with remote APIs.

## 3. Responsibility and dependency rules

| Layer | Owns | Must not own |
|---|---|---|
| Workspace/UI | Presentation, focus, tool interaction, panel layouts | Business rules, scoring, direct persistence |
| Application | Commands, orchestration, selectors, edit sessions | Renderer-specific geometry or duplicate domain state |
| Domain | Serializable entities, IDs, invariants, typed definitions | React, DOM, IndexedDB, audio nodes |
| Engines | Timing, transforms, validation, conditions, evaluation | UI markup or hidden authoring mutations |
| Runtime | Compiled lesson, session state, scheduling and execution | Editor selection or undo history |
| Adapters | Rendering, geometry libraries, storage, audio, media, workers | Product semantics or independent project truth |
| Services | Typed external operations, repository coordination | Direct UI rendering |

Dependency direction: UI -> application -> domain/engines and contracts. Runtime depends on domain contracts and pure engines. Adapters implement ports; the application composition root supplies concrete dependencies. Domain and pure engines cannot import UI, browser storage or a concrete renderer. Keep shared utility modules small; avoid a global `utils` dumping ground. Avoid circular imports and deep imports into private feature implementation. Use public feature entry points for cross-feature access, without creating barrel cycles.

## 4. Suggested repository layout

Adapt to existing folder conventions; this tree specifies logical ownership rather than a mandatory mass rename.

```text
canopy-studio/
  AGENTS.md
  README.md
  docs/
    00-MASTER-SPECIFICATION.md
    01-TECH-STACK.md
    02-SYSTEM-ARCHITECTURE.md
    ...
  src/
    app/                    # composition root, providers, routing, error boundaries
    workspaces/
      scene/                # unified lesson authoring
      design/               # isolated artwork sessions
    components/
      ui/                   # controls, menus, dialogs, tooltips
      properties/           # inspector shell, shared property editors
      canvas/               # overlays, rulers, handles, toolbars
      timeline/             # shared track/ruler/playhead/clip components
      mapping/              # graph view and rule controls
      library/              # asset and activity browsing components
    features/
      projects/ scenes/ assets/ artwork/ characters/
      motion/ appearance/ audio/ activities/ data/ export/
    domain/
      models/               # canonical serializable types
      schemas/              # validation and version contracts
      references/           # dependency queries and invariants
    application/
      commands/             # transactional edits
      selectors/            # derived projections
      stores/               # authored and UI state containers
      sessions/             # edit sessions and preview orchestration
    registries/             # tools, properties, actions, activities, templates
    engines/
      geometry/ timeline/ animation/ actions/
      interaction/ data/ conditions/ events/ navigation/ history/
    runtime/
      compiler/ scheduler/ evaluator/ session/ player/
    ports/                  # storage, renderer, audio, media interfaces
    adapters/
      rendering/ geometry/ audio/ media/ storage/
    services/               # project and asset orchestration
    mocks/                  # fixtures and optional MSW handlers
    workers/                # costly geometry/media tasks
    styles/
      tokens/ themes/ base/ utilities/
  public/assets/
  tests/
    unit/ integration/ e2e/ fixtures/
```

`features/` owns feature-facing UI and application integration; `engines/` owns shared pure logic; `runtime/` coordinates execution. Do not define an extra motion evaluator inside `features/motion`, a second timeline compiler inside `components/timeline`, or a separate score store inside each activity. Use one canonical owner and import its public contract.

## 5. Application shell and workspace composition

### 5.1 Shared shell

The root initializes repositories, project loading, application store, registry composition, error boundaries, keyboard routing and theme tokens. Suggested routes: project dashboard, project editor, standalone preview/player. Scene and Design are editor workspace states, not independent project documents. Keep a single active project and a recoverable editing session.

Top bar: project identity, saved status, Scene/Design switch, undo/redo, settings, Export, Preview. In Design, context changes to artwork name and Apply & Return. Shared navigation and workspace primitives should be reusable; do not duplicate entire applications for each mode.

### 5.2 Scene workspace

```text
+-------------------------------------------------------------------+
| Project / Save          Scene | Design             Export Preview |
+------+------------------+-----------------------------------------+
| Rail | Contextual panel | Contextual canvas toolbar               |
|      | Scenes           +-----------------------------------------+
|      | Layers           |                                         |
|      | Assets           |        Large scene canvas               |
|      | Activities       |                                         |
|      | Data             +-----------------------------------------+
|      | Properties       | Interaction States (only when relevant) |
|      | Mapping          +-----------------------------------------+
|      |                  | Scene / Object Timeline                 |
+------+------------------+-----------------------------------------+
```

Only the active left panel is open by default; allow collapse, resizing and keyboard access. Keep selected scene/object/activity when changing panel. Selecting a canvas object updates inspector context; do not force disruptive navigation on every selection. Provide an obvious Properties shortcut and configurable auto-open behavior if approved. Mapping can expand into the editing area on demand, then return to the same canvas state. Canvas editing toolbar includes selection, direct selection within groups, text, shapes, lines, crop, hand and zoom. Layers, scene order and timeline are synchronized projections of the project. The timeline sits beneath the canvas, not across the left panel by default.

### 5.3 Design workspace

Use the same shell styling, one left contextual panel (Artwork Layers, Properties, Colors, Artboard, Poses where relevant), advanced vertical tool rail, large isolated artboard and contextual toolbar. Character poses are shown in a bottom strip only for characters. No permanent right inspector, no scene/audio/activity timeline, and no Mapping or Data panel.

Entry: selected character/object/background opens a draft artwork session. For a scene-native editable shape or text, preserve its geometry and identity when converting to an editable artwork document; explicitly handle unsupported media. With no selection, show new artwork options. Keep original scene and selection context for return. Apply validates and commits one undoable authored transaction; cancel discards draft changes after confirmation if dirty. Newly created artwork is saved to the library and can be placed in Scene Mode; adding/replacing a backdrop or instance is explicit. Shared asset edits require a clear choice between updating all usages and creating a detached copy where appropriate. Do not accidentally propagate a scene instance's transform into the original asset.

## 6. Visual-first component architecture (mandatory)

The property system must not look like an administrative form. This requirement applies to Motion, Appearance, Activities, Audio, Data, Design and future extensions.

| Component | Responsibility |
|---|---|
| WorkspacePanel | Shared shell, header, resize, collapse, scroll and focus |
| ContextualInspector | Resolve current selection and applicable sections |
| PropertySection | Expand/collapse; plus action when adding items is meaningful |
| NumericField / ScrubbableValue | Compact values with keyboard and pointer adjustment |
| SegmentedControl / IconToggle | Small sets of choices with accessible names |
| ColorSwatch / ColorPicker | Preview and edit color, alpha, optional gradients |
| AssetPicker / PosePicker / ObjectPicker | Visual thumbnails and direct canvas target assignment |
| ActionRow | Icon, name, summary, timing, enabled state and edit/menu |
| TimingRange / KeyframeControl | Shared timeline-backed range and keyframe edits |
| ContextualToolbar | Only operations applicable to selected object/tool |
| ConditionBuilder | Compact typed rules; Mapping for advanced chains |
| InlinePreview | Visual motion/transition/pose preview, isolated from authored state |

Choose direct canvas selection over manual object IDs; sliders with precise numeric alternatives over repetitive inputs; angle/direction icons and easing thumbnails over long dropdown lists; small popovers over full-screen forms; progressive disclosure over permanently visible advanced settings. A dropdown is appropriate for a long or unfamiliar choice. Do not force every control to be graphical if it reduces clarity or accessibility.

Example: selecting Motion + opens categorized motion options; selecting Bounce shows a visual preview, direction icons, height slider, speed presets, squash/stretch switch and timeline range. No independent duration input. Adding another action displays a compact row, not another expanded full form. Appearance follows the same pattern; Fill/Stroke/Effects use swatches and compact rows. Activity setup marks answer objects on canvas and configures only relevant validation options. Design controls follow the same visual system.

Use SCSS/BEM and shared tokens. Preserve keyboard access, focus, hover/selected/disabled states, mixed values and helpful tooltips. A plus adds; a chevron expands. High-frequency edits update live preview and commit a single history transaction per gesture. No JSX inline application styles; dynamic geometry exceptions follow `01-TECH-STACK.md`. Actual dimensions and detailed UI variants belong in design specifications.

## 7. Canonical data ownership

The exact TypeScript interfaces and migration details belong in `03-DATA-MODELS.md`. This document defines ownership and reference direction.

| Entity | Canonical owner | Key relationships |
|---|---|---|
| Project | Authored document | Scenes, asset references, data definitions, settings |
| Scene | Project | Background, tracks, object instances, activities, rules |
| Artwork asset | Asset library | Local geometry, styles, artwork hierarchy |
| Character asset | Asset library | Artwork, pose references, default pose, animation sequences |
| Pose | Character asset | Artwork snapshot/reference with common registration |
| Animation definition | Character asset | Ordered pose IDs and switching rate |
| Scene instance | Scene | Asset reference, base design values, visual clip association, actions |
| Track / clip | Scene | Ordered track category; clip timing, instance/activity/audio reference |
| Action definition/assignment | Canonical behavior graph | Type, trigger, target, settings, optional time range/keyframes |
| Activity | Scene | Input configuration, target IDs, correct answers, feedback rules |
| Variable/list/timer definition | Project/scene/activity scope | Type, initial value, limits, stable ID |
| Event/rule | Canonical behavior graph | Trigger, conditions, ordered action references |
| Asset blob | Repository | Media bytes, metadata and stable asset ID |

Use references rather than names for relationships. Display names may change without breaking actions. Each clip has one authoritative time range; the instance does not maintain another independently editable range. Existing behavior-based storage may remain authoritative if compatible; create adapters/selectors rather than a second action collection. A timeline row, mini timeline, mapping node or inspector card is a view of the same canonical definition. Document which field owns each property when migrating older data.

Asset and instance separation: the same hen asset can be used in many scenes. Each instance owns scene transforms, clip lifetime and assignments. Duplicating an instance creates independent IDs and action assignments but references the same assets. Deleting a scene instance cannot delete shared artwork or animation assets. Cross-reference deletion checks must include activity targets, rules, dynamic displays, pose sequences and navigation destinations. Preserve references or require explicit repair/removal; never silently leave invalid data.

## 8. State boundaries and edit transactions

| State category | Examples | Lifetime |
|---|---|---|
| Authored project | Scene, asset references, positions, timeline, action settings | Save/reload and undo/redo |
| Editor session | Selection, active tool, mode, active scene, zoom, transient drag | Current editor session; selected preferences may persist separately |
| Design draft | Uncommitted path/pose edits | Isolated artwork editing session |
| Runtime session | Current time, student answer, scores, attempts, timers, active effects | One preview/test/player run |
| Derived/cache | Compiled scene, thumbnails, waveform, bounds, spatial index | Rebuildable; invalidate on relevant revision |
| Resources | Texture handles, audio nodes, workers, object URLs | Adapter-managed, disposed on teardown |

Use a shared Zustand application store with scoped selectors and explicit session stores where appropriate. Do not serialize renderer objects, callbacks or audio nodes. Do not use one store per activity type. Runtime session data is separate from authored definitions; student input must not mutate saved question objects or initial score definitions.

Editing flow: UI gesture -> validated command -> atomic model update -> history entry -> derived invalidation -> relevant renderer/inspector update -> autosave scheduling. Use transient overlays for drag previews. Commit on pointer release, coalesce continuous changes; cancel restores the initial state. A text edit can commit on blur/Enter according to control semantics. Apply & Return commits an entire artwork draft as one project transaction. Undo/redo uses reversible patches or commands; do not capture binary asset blobs in each history entry. Asset deletion and history retention must be coordinated so undo does not restore missing bytes.

## 9. Commands, queries and registries

Example command families: CreateScene, ReorderScene, AddInstance, TransformSelection, GroupSelection, SetProperty, MoveClip, TrimClip, AddAction, SetActionRange, SetKeyframe, ConfigureActivity, AddRule, CreateVariable, ApplyArtworkDraft, DeleteReferencedEntity. Names are illustrative, not compulsory API names.

Commands accept stable IDs and typed payloads, validate context/revision, return structured errors or commit results, and own all authored mutations. Queries/selectors compute display order, applicable controls, selected entity summaries, effective ranges, scene duration and dependency usage without mutating state. Avoid direct store mutation in React components.

| Registry | Contract responsibilities |
|---|---|
| Tool | Applicable workspace, gesture lifecycle, cursor, shortcuts, contextual toolbar |
| Object | Supported type, capabilities, default properties, renderer adapter |
| Property | Visibility/applicability, editor component, read/write mapping |
| Action | Type, category, defaults, schema, target compatibility, editor, runtime handler |
| Activity | Type, templates, setup editor, input adapter, state reducer, validation |
| Event | Trigger type, payload schema, scope, availability |
| Template | Initial configuration and optional authored objects; never independent engine |
| Effect | Supported render/audio effect capabilities and parameter schema |

Split pure definitions and runtime handlers from UI registrations so a standalone player never imports React inspector components. Registries use exhaustive typed discriminated unions or equivalent compile-time checks, with runtime validation for imported documents. A new action must integrate through the registry and shared timing/command system, not modify every workspace.

## 10. Rendering and geometry architecture

Maintain library-independent artwork geometry and scene instance models. Design renderer uses SVG-oriented editing and a geometry port (Paper.js candidate); Scene renderer uses the validated rendering adapter (PixiJS candidate). Do not adopt both without proving round-trip fidelity and acceptable performance. Follow the rendering spike in `01-TECH-STACK.md`.

Coordinate spaces: screen/client -> viewport -> scene/artboard -> parent/group -> object local. Use consistent invertible transformation matrices, viewBox/anchor policy, percent-to-scene conversion, aspect ratio and device pixel ratio handling. UI values may be percentages while canonical geometry uses documented units. Hit testing, selection handles, drag/drop, motion paths and snapping must share coordinate conversion. Define layer/track stacking precedence once; proposed rule: higher visual track renders above lower tracks, explicit layer order resolves same-track overlap and group children use local hierarchy. Finalize tie-breaks in the timeline/model specs.

Renderer contract: initialize/resize, render evaluated snapshot, update viewport, hit test, project/unproject coordinates, capture supported frames, dispose. It must not decide whether an answer is correct, schedule score updates or mutate authored transforms. Geometry port handles path operations, bounds, intersections, transforms, Boolean operations and supported masks. Raster fallback preserves vector source and clearly reports unsupported editing/export fidelity. Sanitize SVG imports and disallow executable content/external resource access by default. Retain text editability and test Tamil/Unicode shaping.

## 11. Timeline system

Use one timeline shell and shared time/range/drag/zoom/scroll logic. Scene Timeline shows V (visual), I (interactive), A (audio) track categories, dynamically managed. Background is scene-level. Visual clips represent instance existence; interaction clips represent activation; audio clips represent placement and source trims. Scene-specific timelines are independent. Track visibility, lock, mute, solo and runtime enablement must have explicit semantics; editor-only hide/lock must not unintentionally alter exported lessons.

Object Timeline replaces Scene Timeline in the same panel when double-clicking a visual clip. It uses object-local time and contains assigned motion, appearance, character animation ranges and keyframes. Breadcrumb returns to Scene Timeline. Inspector timing fields, timeline ranges and keyframe markers are synchronized views of the same data.

Recommend integer milliseconds internally, with explicit frame conversions; confirm existing units and migrate safely. Example: object scene range 2–6s, local Move 1–2s -> scene 3–4s. Moving object to 5–9s -> Move occurs at 6–7s; local data unchanged. Extending a clip does not stretch existing effects. Shortening clips limits evaluation and preserves out-of-range authored effects with warnings; explicit retime is optional. Audio trims preserve playback speed by default and use source in/out separately from scene placement.

The compiler validates references, resolves time ranges, normalizes scheduling events and derives scene duration consistently. One duration function drives timeline, preview and player. Document explicit scene-duration overrides and clipping policy in `15-TIMELINE-SYSTEM.md`. Avoid silently changing authored durations or deriving duration from an unrelated cache. Keyframe overlap, split behavior for visual instances/activities, and ripple editing rules require feature-level definition before implementation.

## 12. Action, motion and animation architecture

Action definitions share a type, target, scope, settings, enabled state and execution semantics. Support scheduled visual actions and event-driven actions through the same definitions where compatible, but distinguish pure time evaluation from side effects.

- Motion: Move (including easing/Glide), Rotate, Bounce, Shake, Scale, Flip, Return to Position, Move Along Path.
- Appearance: Show, Hide, Highlight, Change Color, Change Opacity, Change Image, Change Pose, Change Text.
- Character: assign reusable pose animation sequences to an instance for a timeline/event range.
- Event-driven audio: play/stop supported sounds/voices, adjust volume or mute relevant targets; ordinary authored audio remains on A tracks.
- Activity: select/deselect, validate, submit, reset, retry, hint, enable/disable supported targets.
- Data: variable/list/timer actions and typed calculations.
- Navigation/control: scene transitions, continuation, branching, action cancellation where defined.

A reusable animation asset contains at least two ordered pose entries, repeated poses permitted, switching rate and origin (preset/custom). No separate editable duration in Create Animation. Pose playback loops within the assigned range by default. Pose changes affect artwork appearance, not scene translation. Walking while moving combines pose playback and Move. Preserve common canvas/registration point to avoid jitter.

Visual evaluator computes an effective snapshot from base properties and active effects without accumulating frame-to-frame drift. Define deterministic effect composition by property channels, explicit evaluation order and stable IDs. Compatible channels can overlap (Move + Rotate + pose); conflicting writers need a documented priority/composition policy. Do not implement every effect by imperatively mutating the base object each frame. Instant changes and continuous transitions need explicit persistence after their range. Restore/reconstruct state when seeking; do not re-award score or replay one-shot sounds merely because a playhead moved. Feature specifications finalize easing, keyframe types, overlap and hold policies.

## 13. Shared runtime and clocks

```mermaid
flowchart LR
    Doc[Validated project snapshot] --> Compile[Compile lesson]
    Compile --> Session[Runtime session]
    Clock[Clock controller] --> Session
    Input[Student input] --> Session
    Session --> Rules[Events, conditions and actions]
    Rules --> State[Runtime data and activity state]
    State --> Eval[Visual evaluator]
    Session --> Eval
    Eval --> Frame[Render snapshot]
    Rules --> Audio[Audio commands]
    Rules --> Nav[Navigation requests]
    Nav --> Session
```

Runtime receives a validated immutable project revision plus resource providers. Compiler creates scene indexes, timing schedule, target/reference indexes, typed rule graph and diagnostics. Session owns current scene, playback state, activity states, variable values and execution identities. Scheduler coordinates clock, events, action queues, audio and transitions. Evaluator produces deterministic snapshots at requested time. Rendering and audio adapters perform output. Standalone player imports shared runtime, not editor UI or history.

Recommended playback states: idle, loading, playing, paused, waiting-for-activity, transitioning, ended, error, disposed. Distinguish authored scene time from monotonic session time; during a blocking interaction the scene clock can pause while an event-feedback clock continues for feedback animations/audio and activity timers according to explicit policies. User pause suspends intended clocks; navigation cancels scene-scoped work. Never use requestAnimationFrame frame count as elapsed time. Synchronize scheduled audio with the clock; pause/seek must reschedule and cancel stale playback.

At an activity activation boundary, enter the configured blocking/non-blocking policy. For blocking activity, pause scene progression, accept input, evaluate response, run feedback and completion actions, then resume or navigate. Explicitly define completion barrier (immediate, after selected actions or manual continue) and avoid deadlock when feedback fails. Scene-end and same-time events require deterministic ordering. Use per-session generation IDs and cancellation tokens so callbacks from a previous scene or test cannot affect the current one.

Seeking/scrubbing in editor is a visual reconstruction, not student gameplay. Recompute scheduled visual state at target time without executing score, navigation or microphone side effects. For interactive test, use a fresh run or explicit recorded input replay; do not pretend arbitrary seek reconstructs unknown child choices. Export linear video follows the same deterministic evaluator and an explicit policy for interactive scenes (omit interaction, chosen scripted path, or other approved policy). Interactive export retains activity runtime.

## 14. Interaction engine

All 12 activity types share lifecycle, event dispatch, feedback, data, completion, reset and preview orchestration. Each type owns only input interpretation and specialized validation. Templates select defaults; they do not create new independent engines.

| Activity | Specialized logic |
|---|---|
| Tap / Click | Target hits, selection sets, tap sequence, reveal/explore/trigger |
| Multiple Choice | Option sets, answer selection, shuffle, submission |
| Drag & Drop | Draggable/target geometry, capacity, placement and snapping |
| Match Pairs | Source-target links, connection rules |
| Arrange Order | Permutation/slot order and sequence validation |
| Fill Blanks | Text/numeric normalization, accepted values, word bank |
| Counting | Unique object/event counting, required quantity, duplicate prevention |
| Drawing / Tracing | Pointer strokes, path coverage, tolerance, direction and order |
| Coloring | Region detection, palette/expected color and completion |
| Voice Answer | Permission, recording/transcription adapter, accepted answers |
| Puzzle | Piece placement, rotation, target tolerance |
| Interactive Story | Choices, eligibility, destination scene and branch completion |

Suggested lifecycle: inactive -> active -> validating -> feedback -> active (retry) or completed; reset/cancel are explicit transitions. Permit ungraded exploration and free-response templates without inventing a correct answer. Validate configuration before activation, including missing targets, invalid answer sets and impossible completion conditions. Support input modality abstraction (mouse/touch/keyboard and optional voice), pointer capture and accessible equivalents. Prevent editor selection gestures from reaching student runtime.

Authoring workflow: select a template or existing objects -> visually assign roles -> configure only applicable properties -> assign feedback in Interaction States -> add optional data/navigation actions -> test. Reuse one interaction inspector and state strip; activity-specific editors register visual controls. Before/Correct/Incorrect/Hint/Completed are common authoring state presets, with additional states only where needed (e.g. Listening/Processing). State previews simulate visual feedback without changing real runtime data. Test Interaction initializes a scoped runtime session and discards temporary data when closed.

## 15. Event, condition, data and Mapping architecture

Use typed events such as scene started, scheduled activation, object tapped, answer submitted, validation result, activity completed, timer elapsed and variable changed. Payload includes context IDs and execution identity where needed. Event dispatcher resolves matching rules, evaluates conditions against scoped runtime values, then executes ordered actions. Rules may use sequential or explicitly parallel groups; define completion behavior. No arbitrary JavaScript, eval or user-supplied code execution. Bound event depth/action budgets and detect cycles; report errors instead of hanging the player.

Data engine holds typed Number/Text/Boolean variables, lists, built-in data and timers, with project/scene/activity scope. Authored definitions and initial values are separate from runtime values. Use stable IDs, typed operations, explicit coercion policy, bounds, division-by-zero handling and reset rules. Dynamic displays subscribe to values without owning duplicate counters. Counting internal progress is managed by activity logic; expose it via built-in data, not repeated manual increment actions.

Score example: creator makes project variable Score = 0; correct feedback adds Data action Increase Score by 10. Runtime validation emits a correct result, action executor commits the increase, bound Score display refreshes and completion can continue. Deduplicate rewards using configured attempt/completion identity, not only pointer debounce. Retry and reset policies determine when points can be awarded again. Repeated input during feedback must not accidentally run the same reward twice.

Mapping is an optional advanced visual editor of the same rules. React Flow node/edge positions are view metadata. Adding a condition through a compact action card and editing it through Mapping must update the same canonical rule. Do not create a second executable graph. Validate graph integrity and unreachable/invalid references. Simple activity configuration must never require node wiring.

## 16. Audio, voice and media architecture

Asset repository owns original audio/video data and metadata. Audio clips reference source assets and contain scene placement, source trim range, volume automation, fades and supported playback settings. Waveform cache is derived; WaveSurfer is a visualization/preview adapter, not an independent scheduler for each timeline clip. Web Audio adapter owns mixing, scheduling, gain and supported effects. Event-triggered audio uses the same resource and output system, independent of scene audio authoring forms.

Synchronize clip placement with scene clock; on seek recreate scheduled nodes at correct source offsets, honoring trims, playback speed and loop settings. Dispose nodes on stop/scene exit and handle browser autoplay policies through explicit user interaction. Normal resizing trims playback window, not time-stretching by default. Volume keyframes use the shared timing infrastructure.

Voice generation and recognition use capability-based service ports. Browser APIs or mock responses may support development; generated demo voice must be labeled appropriately. Recognition does not guarantee pronunciation assessment. Provide microphone permission/denial, cancellation, unsupported language, timeout and text fallback. Do not store children's raw recordings by default. Real speech providers, consent and retention require separate production approval.

## 17. Persistence, mock services and recovery

Use typed ProjectRepository, AssetRepository and optional settings/recovery interfaces. Implement local IndexedDB/Dexie adapters; MSW is optional for HTTP-shaped mocks. Keep fixtures separate from persistent projects; seed only absent demo projects. Store media as blobs with IDs, not base64 in every model snapshot. Persist schema version and migration functions; validate imports and reject/repair missing dependencies explicitly. Use atomic transactions where metadata and blobs must agree. Track dirty/saving/saved/error states; never claim saved before successful commit. Handle quota, browser storage deletion and unavailable permissions. Offer project archive export as backup.

Autosave schedules after committed commands, not every pointer move. Prevent stale asynchronous save results from marking a newer revision saved. Maintain recoverable drafts where appropriate; ensure cancel does not accidentally save uncommitted artwork. Undo/redo need not survive reload unless explicitly specified, but authored content and assets must. Preserve compatible existing service APIs and migrate incrementally.

## 18. Export and publishing boundaries

Separate four outputs: editable project archive, artwork SVG/PNG, linear video, interactive lesson package. Export service uses validated authored snapshot and resource manifest. Video sampling calls the same visual evaluator and respects audio timing; media adapters encode/mux supported formats after capability checks. Interactive package contains runtime and referenced resources, with player entry point and version manifest. Do not package editor-only panels or raw debug records by default. Interactive branching cannot be preserved in ordinary MP4. Explicitly configure linearization policy before exporting such lessons.

Preflight checks include missing assets/fonts, invalid rules, unsupported effects/codec, target dimensions and resource limits. Exports are cancellable, report progress and produce an actual validated output before success. Do not substitute a screenshot or mock file for an implemented exporter. Browser support, output profiles and performance budgets belong in export specification.

## 19. Debugging, observability and failure handling

Provide a contextual debug panel accessible during Preview/Test, not a new mode. Show active scene/time, activity lifecycle, current variable values, event/action execution log, condition result, missing reference diagnostics and reset controls. Logs should include IDs, timestamps and execution status without exposing children's voice or unnecessary personal data. Limit log size and distinguish simulated state preview from actual runtime execution.

Use structured diagnostics (severity, code, entity ID, message, suggested repair). Validate project before preview/export; local editing errors should be recoverable and shown inline. Provide error boundaries around workspace and advanced panels. Failed media/geometry operations must leave previous valid state intact. Clean up resources, timers, listeners, workers and object URLs when leaving a session. Never swallow errors to make UI appear functional.

## 20. Integration example — complete interactive lesson

1. Create scene `Let's count the apples`; add hen, five apples and basket from asset library. Each gets stable scene instance IDs.
2. Author visual clips and narration on V/A tracks. Apply Move and reusable Speak animation to hen; visual effects appear in its Object Timeline only.
3. Create Tap/Click or Counting activity, select eligible apples directly on canvas, configure validation. Add I-track activation after narration.
4. Create project variable Score and dynamic text binding. Configure Correct/Completed feedback with one increase action, celebration audio and hen animation. Define whether reward is per object or once per activity; prevent double award.
5. Preview: compiler resolves clip ranges and references; renderer evaluates scheduled visuals; audio plays in sync. Activity activates, pauses timeline if configured, accepts child input and evaluates completion.
6. Event dispatcher runs feedback through shared action engine; Data engine updates Score and the bound display. After completion barrier, resume or navigate.
7. Stop preview: cancel pending actions/audio; discard student state. Authored scene is unchanged. Save/reopen restores authored project and media. Export/player evaluates the same definitions.

Every UI surface in this workflow edits the canonical project or reads runtime state; no hidden secondary timeline, score engine or animation model is allowed.

## 21. Performance, accessibility and security boundaries

Keep frame/pointer updates outside broad React rerenders. Use scoped subscriptions, spatial indexes, cached textures and thumbnails, virtualization for large lists, worker adapters for heavy operations and lazy loading of advanced workspaces/media. Measure before adding dependencies. Invalidate caches by project/asset revision; never use stale cache as canonical data. Test panel resize, high-DPI canvas, nested groups, long timelines, many assets and target desktop widths including 1024px.

Ensure keyboard-operable controls, focus management, tooltips, text labels for icon actions, readable contrast and alternatives for canvas-only operations. Student player supports touch and keyboard where feasible; provide non-voice input alternative. UI and lesson accessibility are separate verification targets. Sanitize imported SVG/text and archive paths, enforce supported media types/size limits, reject executable content and validate schema. No arbitrary creator scripts. Local mock phase does not establish production security or child privacy compliance.

## 22. Integration order and Codex execution protocol

Implement by dependency and usable vertical slice, not by screen count.

| Stage | Deliverable | Required gate |
|---|---|---|
| 0 | Existing repository audit | Inventory current engines, stores, schemas, routes, dependencies, tests; identify conflicts and migration plan |
| 1 | Domain/contracts, commands, repositories, history | Create/save/reopen project and undo basic edits |
| 2 | Shared UI and approved workspace shell | Two modes, left panels, accessible compact controls, canvas resize |
| 3 | Rendering spike and core scene editing | Asset import, selection/transforms, grouping, fidelity proof |
| 4 | Timeline/compiler and preview | Independent scenes, object lifetime, seeking and consistent duration |
| 5 | Artwork editor and poses | Isolated edit, Apply/Cancel, round-trip, reusable pose assets |
| 6 | Actions and animation/audio | Object-local effects, deterministic evaluation, narration synchronization |
| 7 | Interaction/data/events vertical slice | One full Tap/Click lesson with score, feedback, navigation, persistence |
| 8 | Remaining activities and Mapping | Registry integrations and equivalent shared execution |
| 9 | Player and export | Actual output, runtime parity and capability validation |
| 10 | Hardening | Performance, accessibility, error recovery and cross-browser tests |

At each task: read applicable specs and `AGENTS.md` when available; inspect existing code; state assumptions/conflicts; reuse compatible modules; implement smallest coherent change; update tests and migration as required; run typecheck/lint/build/relevant tests; verify real browser workflow; report changed files, passed/failed tests, incomplete items. Do not mark features complete based on mock screenshots, nonfunctional controls or TypeScript compilation alone. Do not rewrite unrelated panels. Do not invent missing feature contracts; isolate uncertain behavior and document decisions for approval.

## 23. Architecture acceptance checklist

- [ ] Exactly two primary modes with approved left-only layout and responsive canvas.
- [ ] One canonical authored project; no editable duplicated timing or action state.
- [ ] UI components cannot directly mutate persistent document or runtime rules.
- [ ] Contextual inspector displays compact visual controls, hides irrelevant properties and provides keyboard alternatives.
- [ ] Scene and Design share asset IDs while isolating draft artwork edits.
- [ ] Instance duplicate/delete and asset dependency checks preserve references.
- [ ] Scene Timeline and Object Timeline share timing logic and edits remain synchronized.
- [ ] Seek reconstructs visual state deterministically without firing student rewards.
- [ ] Overlapping compatible effects and pose animations play consistently in preview/player.
- [ ] Interaction engine uses shared lifecycle, data and actions; specialized validators are isolated.
- [ ] Mapping and action cards edit the same canonical behavior graph.
- [ ] Audio, feedback and scene clocks pause/resume/cancel correctly.
- [ ] Preview/test never mutates authored project or leaks runtime state into next run.
- [ ] Save/reload restores assets, timelines, rules, artwork and variable definitions.
- [ ] One complete interactive lesson passes end-to-end test including duplicate reward prevention.
- [ ] Renderer compatibility and media export capabilities are actually tested.
- [ ] Resource disposal, failure recovery, schema migration and import validation are tested.
- [ ] No mandatory skeletal rigging, no complex form-heavy panel, no permanent right sidebar.

## 24. Open decisions and specification ownership

This architecture deliberately does not freeze every TypeScript field, rendering dependency or UI dimension. Finalize canonical schema and migration in `03-DATA-MODELS.md`; storage/history mechanics in `04-STATE-AND-PERSISTENCE.md`; design tokens and panel controls in `05`–`09`; scene/asset/artwork/timeline semantics in `10`–`15`; actions/data/events in `16`–`22`; specialized activity rules in `23`–`34`; clock/seek/feedback/export policies in `35`–`36`; tests and rollout in `37`–`38`.

Proposed engineering decisions requiring verification include integer-millisecond timing, renderer/geometry adapters, same-track stacking rules, feedback clock and completion barriers, runtime event limits, history retention, SVG fallback behavior and media export policies. The approved product direction is fixed unless the user explicitly changes it. If future specifications conflict, record the discrepancy and reconcile it with the master specification before implementation. Do not silently implement both alternatives.

**Definition of success:** A single coherent Studio where users visually create artwork, compose scenes, animate objects, add audio and activities, configure scores and feedback, and play or export the same lesson reliably. Each system has one authoritative owner; all other views are projections or adapters of that system.
