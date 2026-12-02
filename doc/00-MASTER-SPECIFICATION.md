# Canopy Studio — Master Product & Implementation Specification

**File:** `00-MASTER-SPECIFICATION.md`  
**Version:** 1.1  
**Audience:** Codex, product designers, frontend/runtime engineers and QA  
**Status:** Consolidated product direction and implementation requirements; not an implementation report.  
**Companions:** 01–38 detailed specifications and `AGENTS.md` (repository instructions).

## 1. Product vision

Canopy Studio is a premium, desktop-first, no-code creative environment for making animated educational videos and interactive lessons for children. The creator is an adult teacher, instructional designer or creative professional. The learner sees the resulting lesson, not the editor. The product replaces programming-block workflows with scene composition, direct canvas editing, a timeline, contextual properties, typed data and visual event mapping. It must be possible to create a complete lesson without writing code.

A teacher can choose a hen from the library, place it in a farm scene, add narration, animate the hen, introduce three fruit illustrations, pause the scene for a question, respond to the child's selection, award points, play a celebration and continue the lesson. A designer can create or edit the hen's vector artwork and poses without entering the scene timeline. A project can contain ordinary linear scenes and interactive scenes together. It can be reopened and edited locally or delivered through an appropriate export format.

The product is not an administrative form builder, a Scratch clone with renamed blocks, a general-purpose programming environment, a separate video and interaction editor, or a collection of mock screens. Professional editor chrome should be restrained and precise; authored lesson content may be playful and colorful. The goal is genuine functionality, ease of learning and reusable creative tools rather than decorative complexity.

## 2. Authority, scope and how to read this set

The approved product decisions in this master apply across all modules. Documents 01–38 supply the detailed domain contracts, feature controls, algorithms, migration plans and acceptance tests. This master summarizes them rather than duplicating their schemas or replacing their detailed requirements. Read the applicable source sections before implementation. The source set comprises all 38 numbered companion Markdown files available during preparation; their document headers, scope and relevant contracts were inspected. This is not a line-by-line verification of every acceptance case or a review of application source code.

Use these classifications:

- **Approved product direction:** the two modes, left contextual workspace, visual-first controls, shared timeline and no-code authoring, React/TypeScript/SCSS/BEM, local mock services with functional persistence, and the requested feature families.
- **Canonical implementation contract:** the proposed shared data model, state and runtime contracts in 02–04, 15–16, 20–22 and 35. Implement consistently or document a compatible migration after repository review.
- **Proposed engineering default:** numeric thresholds, precise scheduler ordering, library candidates, resource caps, detailed control defaults, testing budgets, package formats and phase work packages. Validate before adopting; they are not existing capabilities or user-approved measurements.
- **Explicit extension:** a capability needing new schema, handler, renderer, provider or persistence support. Never expose it as working before implementing and testing those dependencies.

Where an older feature source shows a right inspector or separate Video/Interactive modes, the later approved workspace takes precedence while the underlying activity semantics remain. Where a feature document describes a new field not in 03, do not silently add untyped data: update the schema, migrations, registries, compiler and tests together. Where two contracts conflict beyond the explicit resolutions in section 19, record the discrepancy and choose a compatible, tested resolution; obtain product direction for material changes. Do not silently replace a feature-specific requirement with a generic default.

No implementation status is inferred from documentation. Phase 0 must inspect the existing application and preserve working behavior. The earlier reported timeline/compiler/mock progress is a lead to verify, not evidence that tests currently pass.

## 3. Mandatory engineering and UX invariants

1. Exactly two primary editor modes: **Scene | Design**. Video and interaction coexist in Scene.
2. A single vertical navigation rail and one contextual left panel. No permanent right inspector.
3. A large central editing surface, contextual toolbar, bottom Scene/Object Timeline and conditional Interaction States strip. Design substitutes an artboard and character pose strip where applicable.
4. Compact visual controls, direct selection, thumbnails, presets, sliders, swatches, segmented switches, popovers and editable numeric alternatives. No automatic schema-to-long-form UI.
5. **React is the only frontend framework. Use React with TypeScript (TS/TSX), SCSS and BEM; shared components and typed engines. Do not use Angular, AngularJS, Vue or any second frontend framework.** Static application styling in stylesheets, with the limited dynamic geometry/renderer exceptions in 01.
6. Local-first functionality through replaceable repository ports, mock fixtures and real persistence. Mock backend does not mean resetting edited data on reload.
7. One canonical project model; stable IDs; validated commands; atomic edits; undo/redo; revision-aware autosave.
8. Separate assets, scene instances, draft artwork, editor preferences, compiled snapshots and learner session data.
9. One authoritative timeline duration calculation. No independent editable motion duration or parallel timing stores.
10. Shared action, data, condition, event, activity, audio and playback engines. No duplicated behavior in inspector, Mapping, timeline or individual activities.
11. Preview and published player run the same semantics. Scrubbing is side-effect free. Student responses never mutate the authored project.
12. Every exposed control must work or explicitly communicate why it is unavailable. No simulated export success, fake speech scores or placeholder persistence.
13. Accessibility, child privacy, safe imports, cancellation and resource cleanup are baseline engineering concerns, not final cosmetic tasks.
14. Every phase has actual evidence and regression tests; do not claim completion from rendered UI alone.

## 4. Workspace and design system

### 4.1 Scene workspace

```text
┌──────────────────────────────────────────────────────────────────────┐
│ Canopy / Project / Save status   Scene | Design   Undo Redo Export Preview │
├────────┬──────────────────┬───────────────────────────────────────────┤
│ Rail   │ Contextual panel │ Scene breadcrumb / contextual tools       │
│ Scenes │                  ├───────────────────────────────────────────┤
│ Layers │ One active panel │                                           │
│ Assets │ only             │              Large lesson canvas         │
│ Activity                  │                                           │
│ Data   │                  ├───────────────────────────────────────────┤
│ Props  │                  │ Zoom / transport / viewport controls      │
│ Mapping│                  ├───────────────────────────────────────────┤
│        │                  │ Interaction States (activity only)        │
│        │                  ├───────────────────────────────────────────┤
│        │                  │ Scene Timeline OR Object Timeline          │
└────────┴──────────────────┴───────────────────────────────────────────┘
```

Rail sections are Scenes, Layers, Assets, Activities, Data, Properties and Mapping. Selection and the active tool determine contextual controls. The panel can resize or collapse; do not distort the authored canvas when the shell changes. Mapping may expand into the editing surface with the existing timeline optionally collapsed; it is a view, not a third mode. Keep preview and export in the application bar. Use keyboard-accessible tooltips, sensible focus restoration, scroll containment and persistent workspace preferences.

### 4.2 Design workspace

```text
┌──────────────────────────────────────────────────────────────────────┐
│ Canopy / Artwork breadcrumb   Scene | Design   Undo Redo Apply & Return │
├────────┬──────────────────┬───────────────────────────────────────────┤
│ Artwork│ Contextual panel │ Tool options / artwork breadcrumb          │
│ tools  │ Layers           ├───────────────────────────────────────────┤
│ Select │ Properties       │                                           │
│ Node   │ Colors           │                Large artboard             │
│ Pen    │ Artboard         │                                           │
│ Shape  │ Poses            ├───────────────────────────────────────────┤
│ Brush… │ (character only) │ Pose strip (character only)                │
└────────┴──────────────────┴───────────────────────────────────────────┘
```

Open the selected character, object or background artwork in isolation. Without a suitable selection, offer creation of Character, Object or Background. Do not display activity library, scene audio, Mapping, project data, or a scene timeline in Design. Poses are authored here; reusable pose-sequence animation creation and scene assignments belong to Scene. Apply and Return commits a validated artwork transaction; Cancel must handle unsaved work. If editing a shared asset affects multiple instances, make the shared change versus detached copy explicit. Do not accidentally overwrite every character while editing one intended variant.

### 4.3 Design tokens and interaction standard

Use 05–06 for exact tokens and sizing. Core palette: workspace `#14141C`, panel `#1C1C26`, elevated `#242430`, border `#343440`, accent `#8B7CF6`, selection `#B6A5FF`, primary text `#F2F2F5`, secondary `#9B9BAA`. Use semantic CSS variables and validate actual contrast. Inter or compatible sans-serif; compact labels around 12–13 px, section headings 13–14 px, controls 28–32 px, icons 16–20 px. Spacing rhythm 4/8/12/16/24/32. Proposed layout defaults: rail 52 px; contextual panel 320 px, resizable around 280–420 px; timeline approximately 25–30% of available editing height. Reference desktop sizes 1920×1080 and 2560×1600; verify usability at 1024 width. These are design defaults, not immutable pixel constraints.

Use section headers with plus for adding and chevron for expansion. Keep one selected action configuration visible instead of expanding every action. Show concise applicability explanations and relevant warnings. Destructive changes require dependency-aware handling, not arbitrary confirmation for every action. Preserve keyboard and numeric alternatives to mouse gestures. The learner player uses appropriately larger controls; do not reuse dense creator chrome for children.

## 5. Technology, architecture and ownership

Read 01–04 before selecting libraries or defining models. React with TypeScript (TS/TSX) and SCSS/BEM is the mandatory frontend foundation for the entire Studio and its player UI. Do not install, introduce or migrate to Angular, AngularJS, Vue or any other frontend framework. This requirement takes precedence over any conflicting technology instruction in companion specifications. Framework-independent TypeScript engines, browser APIs and compatible rendering, storage and testing libraries remain permitted. Vite, Zustand, Zod, Dexie, Radix primitives, Lucide, React Resizable Panels, Vitest, Testing Library and Playwright are candidates identified in the technical specification. Rendering candidates include PixiJS for Scene and SVG/Paper.js for Design; validate feature fidelity and existing repository compatibility. React Flow is a Mapping view candidate. Web Audio, MediaRecorder, browser speech adapters, WebCodecs and muxer/encoder libraries are capability-dependent. Do not install every candidate or claim browser support without an actual probe. Reuse compatible existing dependencies. Do not require a production server or credentials for the baseline local workflow.

```text
Creator UI -> commands / selectors -> canonical authored domain
                                  -> persistence repository
                                  -> compiler -> immutable snapshot
                                                  |
                            shared lesson runtime + pure evaluators
                           /       |          |       |           \
                       visuals   audio      data    events     activities
                           \       |          |       |           /
                             preview / published player / export
```

Domain and runtime must not depend on React components or Mapping layout coordinates. UI registries describe controls and authoring applicability; pure runtime registries define execution and validation. Share identifiers and contracts, not DOM or editor store state. Renderers own geometry adapters, hit testing and presentation resources; authored geometry stays serializable and library-independent. Use ports for storage, time, randomization, media, speech, export and logging so tests can inject deterministic implementations.

| State category | Owner and purpose | Persisted as project? |
|---|---|---|
| Authored project | Assets, scenes, clips, rules, data definitions | Yes |
| Editor session | Selection, active panel, viewport, tool, playhead | Only separate preferences as appropriate |
| Design draft | Isolated artwork edits awaiting Apply | Not as committed authored artwork |
| Runtime session | Student answers, counters, score, timers, overlays | No |
| Derived cache | Compiled indexes, thumbnails, waveform, hit indexes | Rebuildable; separate cache |
| Native resources | Audio nodes, blobs/URLs, streams, renderer handles | No; persist underlying supported assets separately |

Use a single source for each property. Asset artwork may be referenced by many scene instances. A scene instance owns its authored transform, appearance override and behavior references; its clip owns its lifetime. A scene backdrop is scene-level. Actions, event rules and Mapping positions have different ownership; Mapping positions do not encode runtime behavior. Runtime overlays and learner data are independent of authored defaults. 03 supplies the detailed discriminated unions and reference contracts. Do not copy them into a second master schema.

## 6. Project lifecycle and persistence

Implement project create/open/rename/duplicate/delete, scene create/select/reorder/duplicate/delete and backdrop settings. Stable IDs—not names, list indexes or visual positions—identify referenced entities. Duplication remaps owned IDs and references atomically; shared assets remain shared unless explicitly duplicated. Deletion must enumerate affected clips, rules, bindings, activity roles and destination scenes and provide a clear repair or cancellation path. Never leave a silently dangling reference. Project deletion is distinct from deleting an instance or a library asset.

Use validated commands with transaction boundaries. A pointer drag generates transient preview state and commits one meaningful undo entry on release; cancellation restores the starting state. Compound actions such as adding an activity template and its objects, creating a scene duplicate or applying a Design draft are atomic. Undo/redo operates on authored mutations, not learner interactions. Selection and hover are not authoring history. Do not hide invalid state by bypassing validation.

Local-first storage should preserve project edits and asset bytes across reloads. Use versioned document records and external asset blobs in a suitable repository such as IndexedDB. Seed demo fixtures only when appropriate; never overwrite saved projects on startup. Save by revision, avoid stale autosave races, surface errors, preserve dirty state until durable commit, support storage failure recovery and project backup. Multi-tab conflicts require a revision-aware policy; do not silently overwrite newer edits. Use migrations with fixtures and backup, and preserve unsupported data when safe. Do not equate browser storage with a permanent cloud backup. Optional durable learner checkpoints require a separate, explicitly designed store and privacy policy.

## 7. Scene composition, canvas and reusable assets

The scene canvas is a WYSIWYG authoring view of the authored artboard. Scene objects include text, shapes, characters, images, groups and supported media. Provide selection, multiselect, nested layer selection, drag, resize, rotate, flip, alignment, distribution, snapping and guides; allow precise numeric inputs and accessible alternatives. Coordinate conversion must consistently account for viewport scale, transforms and artboard units. Display percentage positions where specified, convert at the command boundary and do not confuse screen pixels with authored units. Layer order and track order must have one documented compositing rule. Editor hide/lock are not automatically equivalent to authored visibility or student interaction disabling.

The library presents visual cards, categories, search, thumbnails and a reusable asset picker. Support importing appropriate images, SVG, audio and video according to actual decode capability. Normalize safe vector input, reject or sanitize unsafe markup, preserve source bytes where useful and provide honest raster fallback if vector fidelity cannot be preserved. Do not claim imported bitmap content has editable vector paths. Manage media resources with explicit ownership and disposal; no object URLs stored as permanent references. Asset import and placement must create actual saved entities. Shared assets survive removal of an instance. Asset deletion requires reference checks, including activity configuration and alternate character poses.

Scene-level tools should cover common lightweight editing tasks needed in both video and interactive authoring: selection, text, basic shape creation, transforms, grouping, media framing and applicable appearance controls. Advanced vector node editing belongs to Design. Use the precise tool inventory from 07, 11 and 13. Do not move every task into Design unnecessarily.

## 8. Design artwork and characters

Design provides professional vector editing in an isolated draft: selection and node editing, Pen/Bézier paths, shapes, Pencil/Brush, text, fill, stroke, gradients, eyedropper, eraser, grouping, alignment, path operations and applicable artwork effects. Use 13 for the exact tool registry and eligibility. Pathfinder operations should commit explicit validated geometry results rather than leave unsupported live Boolean objects. Masking, text outlining and advanced effects require defined model and renderer capabilities. The editor must preserve consistent geometry and rendering across artwork preview, scene placement and export. When a feature cannot round-trip faithfully, disclose limitations and offer a safe supported path.

A character is reusable artwork with pose variants, not a scene-specific sprite copy. Poses share a consistent artboard/registration convention to prevent visual jumps. Pose creation, rename, duplicate, deletion and selection belong to Design and must validate animation and scene dependencies. Dirty draft behavior when switching poses must be explicit; do not silently discard artwork. Optional onion skin is an editor-only overlay.

Reusable animation definitions are pose sequences authored in Scene using a compact visual editor. Built-in labels include Speak, Walk, Run, Jump, Fly, Clap, Smile, Wave, Dance and Custom; a label is not evidence that arbitrary uploaded characters already have compatible poses. Offer only compatible sequences or a guided setup. Choose/upload poses, name the animation and configure supported playback options. No standalone editable animation duration: assignment timing is authored in the Object Timeline. Pose speed and loop behavior determine sampling inside that range. Motion and pose animation can run together; the pose channel changes displayed artwork while motion changes the instance transform. Skeletal rigging is not assumed by the pose-based baseline; advanced rigging requires separate approved contracts and tooling.

## 9. Property inspector and shared controls

Properties is a contextual left panel using a shared registry. For a scene object, show Name, Position & Size, Transform, Appearance, Fill, Stroke, Effects and applicable object-specific sections. Position uses editable X/Y percentages as specified; sizes offer visual XS–XL/custom presets; rotation, reset and flip are compact controls. Show opacity, applicable corner radius, fill/stroke color and weight. Poses and Animations appear for characters only. Avoid obsolete fields such as Used as, Anchor, Group or Layer order in the generic inspector; grouping and ordering remain available through appropriate canvas/layer controls. Do not put a redundant duration field into animation properties.

Motion and Appearance sections list assigned actions. Plus opens a categorized action picker, choosing an action opens only its applicable configuration. Common timing edits update the canonical timeline range, not a shadow field. Audio selection opens audio properties; activity selection opens its role/answer inspector and Interaction States. Advanced controls are progressively disclosed. Direct canvas assignment is the preferred interface for targets, correct answers, paths, regions and sequence ordering. Dropdowns and forms are useful for precise values where compact, not as the entire UX. Every inspector uses the same validation, command and undo model. Inspectors, timeline and Mapping must reflect edits immediately through selectors.

## 10. Timeline, timing and composition

Scene Timeline tracks are V1…Vn visual objects, I1…In activities and A1…An audio. Add tracks as needed. Backdrop is scene-level; the main visual tracks show object lifetimes rather than separate motion clips. Double-click or open an object to switch the same bottom region into Object Timeline, with a clear breadcrumb back to Scene Timeline. The object-local view exposes motion, appearance and pose assignments. It does not duplicate object lifetime or canonical action records. Track lock/visibility and audio mute/solo controls follow their documented editor versus authored playback semantics.

Use integer milliseconds and half-open intervals for ranged clips, explicit instants for zero-duration actions. One duration function/compiler drives timeline, preview, player and export. Moving an object clip preserves local action offsets. Shortening a clip does not silently delete or stretch authored actions: preserve and diagnose out-of-range behavior according to 15. Explicit retime is a separate transaction. Audio trim affects source in/out and timeline range, not playback rate unless an explicit supported rate feature exists. Layer and track priority must produce stable ordering. Use waveform and thumbnail caches only as derived UI data.

The scheduler must process crossed boundaries in chronological order, including when a render frame jumps across an activation timestamp. It must stop exactly at a blocking activity boundary, not at the next animation frame. Repeated render evaluation is not a source of student events. Scrub, seek and state audition use the deterministic visual evaluator without granting scores or triggering navigation. Refer to 15 and 35 for exact endpoint, tie and seek policies; validate those proposed policies in the repository.

## 11. Shared actions, motion and appearance

The action engine is common to scheduled behaviors and event-linked feedback. Use typed discriminated configurations, validated targets, stable IDs, a property registry and runtime executors. Separate scheduled visual evaluation from one-shot event side effects. Define channel ownership, conflicts, interpolation, temporary effects and final holds per 16–18. Unsupported combinations must yield actionable diagnostics rather than silently fail. Event feedback runs on the appropriate clock even while the scene clock is waiting. Sequence and parallel groups share the same engine; wait policies and bounded handles are explicit.

| Motion action | Purpose and principal controls |
|---|---|
| Move (including Glide) | Destination via canvas, coordinates, object or direction; easing; optional character animation |
| Rotate | By/To, angle, direction, easing; supported keyframes |
| Bounce | Direction, height/distance, speed, squash/stretch where implemented; repeats within range |
| Shake | Direction, strength, speed; temporary attention offset |
| Scale | Relative/absolute scale, supported axes and easing |
| Flip | Horizontal/vertical; instant or supported animated transition |
| Return to Position | Return to documented reference transform |
| Move Along Path | Authored path, direction/orientation and timing as supported |

Glide is the eased form of Move in the reconciled inventory, not a duplicate motion engine. Preserve source behavior when migrating older Glide records. Linear, Ease In, Ease Out and Ease In Out are common easing choices where relevant. Bounce/Shake use temporary offsets and restore them; they should not corrupt base positions. Duration is controlled by assignment timing. Keyframes and advanced motion options require the explicit typed support in 17.

| Appearance action | Purpose |
|---|---|
| Show | Reveal an existing object |
| Hide | Conceal without deletion |
| Highlight | Temporary visual emphasis |
| Change Color | Scoped fill/stroke or supported color override |
| Change Opacity | Transparency independent of visibility |
| Change Image | Replace displayed artwork without mutating the source |
| Change Pose | Select a character pose |
| Change Text | Update displayed content |

Show/Hide and change actions retain final runtime state as specified; Highlight is temporary. Never implement a student feedback color change by editing a shared asset. Transition presets and advanced appearance effects require actual evaluator support. Use the same add-action picker for feedback cards and Mapping rules; no duplicated logic.

## 12. Audio and narration

Audio belongs on A tracks for ordinary narration, music and sound effects. Provide library import, clip placement, waveform, trim, split, gain, fades, mute and supported automation. Use the selected clip's properties and existing timeline; no independent Audio Mode or redundant timeline. Keep source offset and clip time synchronized; changing clip duration must not silently alter playback speed. Support creator-recorded narration and capability-dependent text-to-audio generation. Generated narration should become a real reusable media asset after successful creation, not be regenerated during playback. Do not claim TTS voices or codecs are available without testing.

Interaction-linked audio is authored as event actions: Play Sound, Stop Sound, Play Voice, Mute, Unmute and Change Volume, with supported target semantics. Ordinary scheduled audio freezes with the scene during a blocking activity by default. Feedback audio and character animation continue on the feedback clock. Explicit user pause freezes both clocks. Speech recognition should coordinate with audio output to avoid listening to its own prompt. Audio playback, recording, decoding and object URLs must be released on cancellation, scene exit and disposal. Advanced mixer/DSP features are capability-dependent extensions, not promised baseline effects.

## 13. Data, variables, lists and conditions

Data enables no-code scoring, counters, inventory, progress and adaptive content. Use typed Number, Text and Boolean variables, supported typed lists and timers. Project, scene and activity scopes and reset policies are explicit. Initialize session data from authored definitions. Data bindings reference stable IDs and read values; dynamic displays do not maintain duplicate writable scores. Built-in activity values (attempts, correct/incorrect counts, count, progress, completed and other supported keys) are read-only. Ordinary count/progress and score are distinct. Show a variable creation preset for Score, for example, that creates a Number defaulting to zero rather than an implicit reward subsystem.

Modify Variable actions use the typed operations in 20 (set, increase/decrease, and applicable arithmetic/text/Boolean operations). Reject invalid types and invalid arithmetic; no implicit arbitrary JavaScript. Lists use typed item operations and documented duplicate rules. Advanced object lists, randomization and sorting require model support. Conditions use typed comparisons, all/any groups and negation, with bounded complexity. Display binding supports text, numerical counters, progress and supported visual tokens. Timers explicitly choose scene or feedback clock and scope; do not use wall-clock callbacks as the only source of elapsed time.

Example: create project variable Score = 0, add a text object displaying Score, configure Tap/Click correct feedback with Increase Score by 10, and grant it according to an explicit once-per-attempt/completion or item reward policy. A retry does not reset project score unless authored policy says so. Duplicate input cannot award the same reward twice. Score changes should emit supported events only when the value actually changes. Student session results never overwrite the definition's initial value.

## 14. Mapping and events

Mapping is a visual projection and editing interface for the same canonical rules. A rule is a trigger, optional condition, ordered then/otherwise action groups, priority and execution policy. Show a visual flow from event to condition to actions. Use semantic references, not arbitrary wires as executable scripts. Graph layout positions and viewport are authoring metadata only. All rule edits go through validated commands. Interaction States cards edit the same rule records as Mapping, not flattened copies. Rule duplication creates new owned records and references safely; deletion handles dependencies.

Baseline events include scene start/end, object tap, activity activation, answer submission, validation result, activity completion, hint, retry/reset, supported activity input, timer elapsed and variable changed. Specialized events require registry/schema support. Dispatch uses immutable event identity, session, scene generation and relevant activation/attempt identity. Deduplicate events, reserve execution keys atomically, enforce priority and bounded causal processing. The execution semantics in 16 and 21 are essential: once-policy keys are consumed on admission even when a condition evaluates false. To award a threshold bonus when Score reaches 50, use everyEvent on Score changed with `Score >= 50 AND BonusUnlocked = false`, set BonusUnlocked true before celebration; do not use a once-per-session rule whose key could be consumed below the threshold. A separate first-true policy would need explicit extension.

One navigation coordinator owns transitions. Feedback and routing cannot each independently change the scene. Resolve destinations by stable scene IDs, reserve one transition, cancel stale work and handle invalid routes. Allow intentional revisits but limit automatic zero-time cycles. The visual graph must not introduce an alternate state machine that diverges from the player.

## 15. Shared interaction engine

All 12 activity handlers reuse one lifecycle, input gateway, activity registry, feedback/action system, data integration and scheduler. The creator selects a template, assigns roles directly on the canvas, configures answers, sets activation/completion and adds feedback. Template creation commits valid objects and activity records atomically or rolls back. An incomplete draft is visible and cannot publish without repair. Each activity has only its contextual controls. Activity types supply specialized input reducers and validators; they do not create separate timeline, reward or persistence engines.

Common lifecycle: inactive -> active -> validating -> feedback -> completed, with retry/reset and cancellation transitions. Correctness and completion are distinct: an exploratory activity can complete ungraded; a correct intermediate step may not complete a multi-item task. Outcomes include correct, incorrect, partial and ungraded where applicable. Attempts count accepted validation attempts according to 22, not raw pointer moves or infrastructure errors. Input gates reject disabled, hidden or unavailable objects, stale events and duplicate submission. Use pointer capture and transform-aware hit testing for spatial activities; keyboard and tap alternatives where practical. Transient drag/connection/stroke previews are not committed responses until the semantic input completes.

Interaction States strip appears only in activity context. Before, Correct, Incorrect, Hint and Completed are common state cards; activity-specific states such as Dragging, Connecting or Listening appear only when supported. Add motion, appearance, audio, data and activity/navigation actions through the common picker. State audition is not actual validation. Feedback waits only on explicit required barriers. If a required action fails, use documented recovery and do not replay committed rewards blindly. Retry/reset semantics are explicit: new attempt identity, retained activation where appropriate, configured response cleanup and no accidental authored mutation. Blocking activity ownership and overlaps must follow 22/35 arbitration rules. Nonblocking activities respect scene boundaries.

## 16. All twelve activity specifications

The following table is a routing index, not a replacement for the dedicated feature contracts. Each document owns the exact scenarios, applicable controls, supported outcomes, extensions and regression cases. Build one full Tap/Click vertical slice before expanding the catalog.

| Activity / owner | Core authoring controls | Runtime responsibility |
|---|---|---|
| 23 Tap / Click | Interactive objects, correct/incorrect roles, selection, required count, sequence, reveal/trigger targets | Select One, Select Multiple, Explore, Reveal, Trigger, Tap in Order, Tap All, Continue |
| 24 Multiple Choice | Question, answer cards, correct IDs, single/multiple, layouts, shuffle, submit | Structured response selection and exact or supported partial validation; ungraded poll |
| 25 Drag & Drop | Draggables, targets, relationships, capacity, snap, bounds, wrong-drop behavior | Placement and occupancy, committed/provisional answers, return/lock and completion |
| 26 Match Pairs | Source and target items, correct pairs, line style, connection method, remove/lock | Connection graph and relationship validation without moving source objects |
| 27 Arrange Order | Sortable items, expected sequence, initial order, orientation, reorder mode, snap | Insert/swap permutations, exact sequence and supported partial validation |
| 28 Fill Blanks | Fields, accepted answers, placeholder, input type, normalization, word bank, keyboard | Text/numeric response validation, composition-safe multilingual input |
| 29 Counting | Countable objects, target, method, minimum/maximum, duplicate prevention, counter display | Quantity tracking and validation; separate score data |
| 30 Drawing / Tracing | Drawing area, reference paths, stroke order, brush, tolerance, completion, eraser | Runtime ink, geometric coverage/accuracy and supported stroke rules |
| 31 Coloring | Regions, palette, expected colors, free/guided mode, fill tolerance, undo/reset | Region-scoped runtime color overrides and validation |
| 32 Voice Answer | Expected words, language, limit, recording control, retry, playback, alternative input | Capture/recognition lifecycle, answer validation and supported pronunciation assessment |
| 33 Puzzle | Pieces, target positions, rotation, snap tolerance, reference guide, shuffle, lock | Piece pose validation and assembly completion |
| 34 Interactive Story | Choice objects, destinations, conditions, required choices, remembered progress, fallback | Choice eligibility, single navigation commit and controlled branching/revisits |

Important distinctions:

- Tap/Click provides general object interactions; Multiple Choice provides structured question/option semantics. Do not create duplicate scoring systems for them.
- Drag & Drop validates placements and target occupancy; Match Pairs connects stable objects; Arrange Order manipulates permutations; Puzzle checks target position and orientation. Reuse hit-test and gesture primitives while retaining distinct validation.
- Fill Blanks uses typed input, accepted answer normalization, native IME composition and optional word bank. Do not reject Tamil composition mid-keystroke. Numeric validation needs explicit parsing rather than string equality or arbitrary evaluation.
- Counting owns quantity, not the reward score. Source-defined count methods and proposed event/weighted extensions must be distinguished according to 29. Duplicate prevention uses stable item identity. Do not assume a visual collection is a unique quantity if weighted items or repeat counts are configured.
- Drawing/Tracing evaluates the centerline independently of brush thickness. Coverage and accuracy are different metrics; a child drawing only one correct segment should not automatically pass a complete path. Stroke order and direction are separately configured. Free drawing is ungraded unless an explicit supported assessment exists.
- Coloring baseline is explicit vector or authored region assignment; an arbitrary PNG does not automatically expose regions. Raster flood fill, color similarity and advanced palette behavior need verified extensions.
- Voice recognition confidence is not pronunciation quality. A specialized assessment provider must supply genuine supported metrics. Microphone denial, network failure or unavailable locale are infrastructure states, not wrong answers. Provide configured text fallback, but do not pretend that text proves pronunciation.
- Puzzle rotation comparison uses circular angular distance; correct placement must meet the configured position and orientation rules. Automatic jigsaw generation, alternative solutions and interchangeable pieces are proposed extensions.
- Interactive Story uses canonical destinations, condition evaluation and navigation. Remembered session choices are not durable personal history by default. A story overview graph is a projection of the same choices and rules, not another executable graph.

The detailed Coloring, Puzzle and Interactive Story documents extend previously stated requirements without a separate original detailed activity source. Their proposed template catalogs and algorithms require the same implementation review as other extensions. Do not claim they are pre-existing features. All twelve activities must share the same property panel, setup flow, feedback states, save/reload, preview and published player contracts.

## 17. Playback, preview and runtime clocks

Use one immutable compiled snapshot for each preview or learner session. The compiler resolves the project revision, stable references, track and action indexes, activity roles, supported capabilities and diagnostics. Editor scrubbing and action audition evaluate the visual state without creating learner side effects. Play Scene and Play Project create fresh isolated sessions; Test Interaction creates an explicit selected-activity fixture and clearly labels any overrides. The published player imports the same runtime without authoring tools. Export uses the same deterministic visual evaluator with an explicit offline clock and resolved path.

Two independent clock domains are mandatory. Scene time advances only while the authored scene is playing. Feedback/session time advances while playing and while waiting for an activity, allowing event feedback, narration and supported timers to continue. Explicit user pause freezes both. Loading/transition/disposal must follow the lifecycle in 35; asynchronous providers cannot mutate stale generations. No reward logic runs merely because a frame was rendered.

| Playback context | Authored mutation | Student side effects | Expected behavior |
|---|---|---|---|
| Scrub / audition | None | None | Evaluate visual state; optional explicit audio audition |
| Play Scene | None | Isolated fresh session | Preview selected scene and report intended navigation per policy |
| Play Project | None | Isolated fresh session | Follow real branches and transitions |
| Test Interaction | None | Isolated activity session | Test answer, retry, score and feedback without editing defaults |
| Published Player | None | Learner runtime only | Deliver the authored lesson |
| Linear export | None | Explicit finite replay only | Render the resolved path offline |

The scheduler processes exact boundaries, prioritizes blocking ownership, commits completion once and waits only for configured required feedback. On transition, cancel obsolete actions, media and input handles; do not allow a callback from the previous scene or attempt to change score or navigate. Navigation after a committed story choice must preserve the reserved destination or handle explicit recovery, rather than independently resolving another branch. Seeking must not implicitly replay answer submissions, score changes, microphone access or story decisions. Follow the seek restrictions and snapshot policies in 35; do not promise arbitrary reversal of learner state.

Provide compact transport controls, current scene time and authored duration, play/pause, stop, restart, mute and supported fullscreen. Creator diagnostics may expose active clock, activity, rule, barrier and bounded event trace without storing private child responses. Make the difference between waiting for activity and manually paused visible. Missing assets, compile errors, unsupported media and failed actions require actionable recovery. Do not hide errors with a fake successful preview.

## 18. Export, publishing and privacy

There are four output families. Their proposed names and formats come from 36; verify actual encoders, browser capabilities and package structure before exposing them.

| Family | Proposed output | Required guarantee |
|---|---|---|
| Editable project | `.canopy` archive | Reopen authored document with all referenced assets and editable relationships |
| Interactive lesson | HTML-based ZIP | Shared player, reachable assets and supported activity behavior on compatible hosting |
| Linear video | MP4 or WebM | Actual decodable media with deterministic frames and audio; explicit finite interaction path |
| Artwork | SVG / PNG | Faithful supported geometry or raster output, with applicable transparency |

Do not create a third Export mode. Export is a contextual workflow from the existing application. A creator chooses family, applicable scope, format and quality, reviews preflight diagnostics and starts a cancellable job. Use an immutable revision and complete asset dependency closure. An editable backup is not an interactive player package; an interactive package is not automatically a public hosted URL. Static distribution must include deployment instructions and capability limitations. Voice-dependent content needs actual provider support in the target environment and a configured fallback when required.

MP4 and WebM cannot retain clickable activity semantics. Resolve interaction paths explicitly through presentation-only rules or a supported scripted demonstration with defined answers, waits and branches. No hidden auto-answering, unbounded scene traversal or arbitrary default branch. Offline video rendering shares visual evaluation, uses explicit frame times and a finite audio mix, and validates actual encoded bytes before reporting success. If a codec is not available, expose a truthful alternative or diagnostic, never rename a file to suggest another container.

Archive import must validate paths, sizes, versions, manifest and assets before atomic commit. Sanitize untrusted SVG and other executable content; avoid external dependencies that silently compromise local operation. Do not export editor debug state, provider secrets, private learner responses, raw recordings or runtime overlays in project or lesson packages. Microphone recording starts only after intentional input and applicable permission; temporary media is released on exit, retry, reset and cancellation. Any persistent learner progress or external processing needs a separately explicit policy. No production server or deployment account is assumed in the local-first baseline.

## 19. Cross-document reconciliation and decisions

The following resolutions consolidate explicit policies already described in the companion specifications. They do not approve every proposed extension. If the existing code uses different compatible names, preserve them or perform a tested migration rather than blindly rename everything.

| Topic | Master resolution | Detailed owner |
|---|---|---|
| Old Video/Interactive/Design layout | Exactly Scene and Design; video/interaction together | 05–09 |
| Old right properties panel | One contextual left panel, no permanent right panel | 05–09 |
| Scene vs object timeline | One bottom region; object effects not separate main visual clips | 15 |
| Timing vs inspector duration | One clip/assignment range; inspector may edit it through commands | 03, 15–17 |
| Glide vs Move | Eased Move variant; migrate older Glide semantics | 17 |
| Character poses vs animations | Pose artwork in Design; reusable sequence and assignment in Scene | 14 |
| Shared asset vs instance | Asset edits explicitly shared or detached; runtime changes isolated | 03, 04, 12–14 |
| Mapping vs rule data | Graph projection, canonical rules only | 21 |
| False condition on once-policy | Execution key consumed on admission; use Boolean threshold guard for first true | 16, 20–21 |
| Correct vs complete | Independent validation and completion decisions | 22–34 |
| Count vs score | Quantity built-in, explicit reward variable actions | 20, 29 |
| Tap/Click scenario list | Continue is a scenario; Tap Count is a validation option | 23 |
| Deferred feedback and score | Required feedback barrier; do not re-award committed data on recovery | 16, 22, 35 |
| Ordinary audio vs feedback audio | A-track scene clock vs event feedback clock | 19, 35 |
| Preview vs published | Shared compiler/runtime, separate presentation and context policy | 35 |
| Scrub vs student simulation | Scrub is visual only; isolated test sessions run real inputs | 35 |
| Speech recognition vs pronunciation | Separate provider capabilities and metrics | 32 |
| Project save vs learner progress | Authored storage isolated from runtime; optional separate checkpoints | 04, 34–36 |
| Feature list vs canonical schema | Explicit migrations and typed extensions before enabling controls | 03, 16, 22–34 |
| Video vs interactive export | Linear resolved path versus playable lesson package | 36 |
| Documentation vs code status | Specifications are not proof of implementation | 37–38 |

### Decisions requiring repository evidence or further product approval

Record decisions in a lightweight decision log with owner, rationale, source references, alternatives, migration impact and tests. Do not freeze implementation choices simply because they appeared in an illustrative diagram or earlier answer.

- Actual installed library versions and rendering fidelity; SVG masks/gradients/text/pose support, Tamil typography, hit-testing accuracy and safe fallback.
- Existing project/behavior schema compatibility and migration of any duplicated duration or action records.
- Dirty-pose draft lifecycle and any multi-artwork draft extension.
- Exact clock boundary ordering, pause/hidden-tab policy, action overlap priorities, retry and feedback recovery, navigation arbitration and resource limits.
- Advanced activity config schemas, per-item reward ledgers, alternative solutions, rich normalization and specialized events.
- Voice recognition/assessment/TTS provider, locale coverage, consent/processing and browser capability checks.
- Raster flood fill, auto-slicing/jigsaw generation, skeletal rigging and other advanced rendering capabilities.
- Archive manifest format, actual codecs, interactive deployment target, offline/network constraints and optional learner checkpoints.
- Performance budgets, device/browser support matrix, CI setup and release evidence.

A numeric default is an initial proposal unless explicitly established as a source requirement. Do not silently change a user-facing behavior when tuning performance. Record changes and test both old migration fixtures and new projects.

## 20. Golden product workflow — The Number Workshop

This illustrative reference fixture joins the architecture contracts without inventing a new activity engine. Use a real reusable hen asset with supported poses and fruit objects, a valid narrated scene and a Tap/Click activity. The exact visual styling and timings below are a proposed deterministic test fixture.

1. Create a local project named The Number Workshop and a scene named Find the Apple. Add a backdrop as a scene property.
2. Import or create a hen character; edit its artwork and poses in Design if needed; Apply and Return. Place one instance. Confirm editing a detached variant does not modify unrelated instances.
3. Add apple, banana and grapes. Position them on canvas. Use V tracks for visual lifetime; make the fruits appear at the configured timestamp. Add motion and pose assignments inside the hen Object Timeline.
4. Import a 10-second narration asset and place it on A1. Configure supported clip gain/fades. Choose a total authored scene duration of 10 seconds through the authoritative duration contract.
5. Create project Number variable Score with initial zero. Add a visible score text bound to that variable.
6. Add Tap/Click Select One activity on I1 with activation at 6,000 ms. Assign the apple as the correct object and other fruits as distractors. Configure Pause & Wait and the required completion condition.
7. Before state displays the question. Correct feedback highlights the apple, increases Score by 10 through a Data Action with an explicit deduplication scope, and plays a compatible clap pose animation and feedback sound. Incorrect state shakes the selected object and provides a retry hint. Configure an appropriate required feedback barrier; completion occurs once.
8. Save, reload and verify stable references, timing, bindings and all feedback rules. Undo/redo a meaningful authored edit and check persistence. Scrub to 5,999 and 6,000 ms; no score or navigation event is emitted.
9. Play Project. At 6,000 ms the scene clock and timeline narration pause. Let the learner wait several seconds; the feedback clock remains available. Tap the wrong object, observe feedback, retry and tap the apple. Award ten points once, despite duplicate click delivery. Complete the required feedback and resume scene time from the exact boundary.
10. Verify scene duration remains 10 seconds even when interactive wall/session time is longer. Confirm scene exit cancels stale callbacks and no learner response changes authored Score initial value.
11. Reopen a fresh preview; Score begins at zero. Compare actual player behavior with preview using the same fixture and inputs. Verify the editable project archive can reopen, and the interactive package plays from compatible hosting. Export linear video only after explicitly resolving the activity demonstration or presentation path.

This fixture is the first end-to-end milestone, not a replacement for the twelve activity-specific test matrices. Extend it with a counting task, drag/drop, a Tamil response, a coloring task, voice fallback and a conditional story route in later phases. Verify complete workflows rather than isolated UI widgets.

## 21. Implementation roadmap and release criteria

The implementation order is inherited from 38, not the numeric order of every feature document. Complete dependencies before exposing controls that rely on them. Existing compatible implementation may satisfy a phase only after evidence is recorded.

| Phase | Outcome | Essential gate |
|---|---|---|
| 0 | Repository audit | Baseline build/test results, feature inventory, migration and reuse plan |
| 1 | Canonical domain, commands and persistence | Create/save/reload, undo/redo, reference checks and revision safety |
| 2 | Design system and workspace | Approved Scene/Design shell, functional contextual controls |
| 3 | Scene canvas and assets | Real scene creation, transforms, import, asset reuse and reload |
| 4 | Timeline and compiler | Shared duration, exact boundaries, deterministic basic preview |
| 5 | Artwork and poses | Isolated vector edits, Apply/Cancel, valid pose registration |
| 6 | Actions and audio | Working motion, appearance, character animation and synchronized audio |
| 7 | First interactive lesson | Shared data/events, Tap/Click, deduplicated score, pause/feedback/resume |
| 8 | Complete activity studio | Remaining eleven handlers, visual Mapping and full authoring/player workflows |
| 9 | Delivery | Shared published player and verified supported outputs |
| 10 | Hardening | Quality gates, privacy, performance, compatibility and release evidence |

Use 37 for unit, component, integration, E2E, visual regression, accessibility, security, export and performance checks. Test pure engines using deterministic clocks, IDs, random seeds and mock ports. Test the real browser and actual storage/renderer behavior; a fake repository alone cannot prove persistence. Preserve tests for prior working features. Validate 1024-width usability and target desktop layouts; check keyboard navigation, focus and touch paths where relevant. Verify Tamil/Unicode rendering and IME input, not only English fixtures. Verify real decode/reopen for supported exports and isolated clean-host player operation.

A work package is done only when relevant contracts are implemented, actual tests and build checks pass, the authoring workflow works in browser, saved data reloads, applicable undo/redo works, preview/player semantics match, unsupported cases are explicit, and changes/evidence are reported. Proposed budgets in 37 (such as 60 FPS reference canvas target, 85% core branch coverage and input/seek latency goals) require measured evidence on a defined fixture and device. They are not pre-achieved metrics. Do not weaken tests or use broad `any` to force a passing build. If a dependency or environment blocks a gate, record the precise command, result and limitation and leave the phase incomplete rather than marking success.

## 22. Codex execution protocol

Start by reading this master and the applicable companion files. Read and follow AGENTS.md as the repository instructions. Do not assume that documentation directory paths or package scripts already exist. Proposed organization: keep `AGENTS.md` at repository root and numbered files under `docs/specifications/` together, preserving their filenames and relative links. Adapt to the actual repository conventions.

Phase 0: inspect package manifests, source tree, Git status, existing domain models, commands, services, rendering, timeline, compiler, playback, tests and fixtures. Identify completed, partial, missing and conflicting features with exact file paths and evidence. Preserve user changes and avoid destructive resets. Establish a baseline by running available checks. Do not assume the whole repository needs rewriting. Identify migration and compatibility requirements before changing persisted data.

For each subsequent phase: select the smallest dependency-complete vertical slice; read exact relevant contracts; define acceptance tests; implement real domain behavior, persistence and runtime with reusable UI; test integration; record actual commands and results; review regression risks; commit or report according to repository workflow. Do not merely generate pages with buttons and postpone all behavior. Do not claim all phases passed after one successful build. Do not change the approved workspace or add a third mode without explicit product direction.

Use a status report containing phase/work-package ID, implemented behavior, exact changed files, tests and build commands with results, verified browser workflows, preserved functionality, migration notes, unresolved issues and next eligible work. Proposed extensions remain disabled or clearly unavailable until their contract and tests exist. If external capabilities cannot be verified, use honest mock adapters for development and label them as mock, without presenting fake production speech, rendering or export results.

### Starter prompt for the repository

```text
Read AGENTS.md if present, 00-MASTER-SPECIFICATION.md, and all applicable
numbered specifications. Follow 38-IMPLEMENTATION-ROADMAP.md and the quality
gates in 37-TESTING-AND-QUALITY.md. Begin with Phase 0 repository audit.
Inspect existing code and tests before editing. Preserve compatible working
features and user changes. Identify conflicts and migrations explicitly.
Implement dependency-complete functional slices, not disconnected UI mocks.
Use React only as the frontend framework, with TypeScript (TS/TSX), reusable
components and SCSS/BEM. Do not use Angular, AngularJS, Vue or a second frontend
framework. Use functional local persistence and shared engines. Preserve exactly Scene and Design modes, the
single contextual left panel and visual-first controls. Run actual checks and
report evidence, limitations and remaining work. Do not mark a phase complete
without satisfying its gates.
```

## 23. Complete specification index

Read the following documents in conjunction with this master. Each linked filename is relative to the specification directory. AGENTS.md supplies repository-level instructions and is maintained separately from the numbered specification index.

| Document | Phase | Detailed ownership |
|---|---|---|
| [01-TECH-STACK.md](01-TECH-STACK.md) | 0–10 | Technology constraints and dependency evaluation |
| [02-SYSTEM-ARCHITECTURE.md](02-SYSTEM-ARCHITECTURE.md) | 0–10 | System boundaries and integration order |
| [03-DATA-MODELS.md](03-DATA-MODELS.md) | 1–9 | Canonical model contracts and schemas |
| [04-STATE-AND-PERSISTENCE.md](04-STATE-AND-PERSISTENCE.md) | 1–10 | Commands, state ownership, storage and history |
| [05-DESIGN-SYSTEM.md](05-DESIGN-SYSTEM.md) | 2–10 | Tokens, components and accessibility patterns |
| [06-STUDIO-WORKSPACE-UI.md](06-STUDIO-WORKSPACE-UI.md) | 2–10 | Workspace shell and panel layout |
| [07-SCENE-MODE-UI.md](07-SCENE-MODE-UI.md) | 2–8 | Scene authoring composition |
| [08-DESIGN-MODE-UI.md](08-DESIGN-MODE-UI.md) | 2, 5 | Isolated artwork workspace |
| [09-PROPERTY-PANEL-SYSTEM.md](09-PROPERTY-PANEL-SYSTEM.md) | 2–8 | Registry and contextual visual controls |
| [10-PROJECT-SCENE-MANAGEMENT.md](10-PROJECT-SCENE-MANAGEMENT.md) | 1, 3 | Project/scene lifecycle and dependencies |
| [11-CANVAS-AND-OBJECT-EDITING.md](11-CANVAS-AND-OBJECT-EDITING.md) | 3–8 | Object geometry, transforms and gestures |
| [12-ASSET-LIBRARY.md](12-ASSET-LIBRARY.md) | 3, 5–6 | Reusable assets, import and resource handling |
| [13-VECTOR-ARTWORK-EDITOR.md](13-VECTOR-ARTWORK-EDITOR.md) | 5 | Vector authoring and drafts |
| [14-CHARACTER-POSE-ANIMATION.md](14-CHARACTER-POSE-ANIMATION.md) | 5–6 | Pose/animation definitions and assignment |
| [15-TIMELINE-SYSTEM.md](15-TIMELINE-SYSTEM.md) | 4–9 | Canonical timing and timeline views |
| [16-SHARED-ACTION-ENGINE.md](16-SHARED-ACTION-ENGINE.md) | 6–9 | Action registry, execution and event admission |
| [17-MOTION-ACTIONS.md](17-MOTION-ACTIONS.md) | 6 | Motion evaluation and controls |
| [18-APPEARANCE-ACTIONS.md](18-APPEARANCE-ACTIONS.md) | 6 | Appearance evaluation and controls |
| [19-AUDIO-AND-NARRATION.md](19-AUDIO-AND-NARRATION.md) | 6, 9 | Audio and narration scheduling/adapters |
| [20-DATA-VARIABLES-CONDITIONS.md](20-DATA-VARIABLES-CONDITIONS.md) | 7–9 | Typed data, bindings, conditions and mutation |
| [21-MAPPING-AND-EVENTS.md](21-MAPPING-AND-EVENTS.md) | 7–8 | Rule editing, event contracts and graph projection |
| [22-INTERACTION-ENGINE.md](22-INTERACTION-ENGINE.md) | 7–9 | Common activity lifecycle and input |
| [23-ACTIVITY-TAP-CLICK.md](23-ACTIVITY-TAP-CLICK.md) | 7 | First activity and scenario configuration |
| [24-ACTIVITY-MULTIPLE-CHOICE.md](24-ACTIVITY-MULTIPLE-CHOICE.md) | 8 | Choice handler |
| [25-ACTIVITY-DRAG-DROP.md](25-ACTIVITY-DRAG-DROP.md) | 8 | Placement handler |
| [26-ACTIVITY-MATCH-PAIRS.md](26-ACTIVITY-MATCH-PAIRS.md) | 8 | Connection handler |
| [27-ACTIVITY-ARRANGE-ORDER.md](27-ACTIVITY-ARRANGE-ORDER.md) | 8 | Sequence handler |
| [28-ACTIVITY-FILL-BLANKS.md](28-ACTIVITY-FILL-BLANKS.md) | 8 | Text and word-bank handler |
| [29-ACTIVITY-COUNTING.md](29-ACTIVITY-COUNTING.md) | 8 | Quantity handler |
| [30-ACTIVITY-DRAWING-TRACING.md](30-ACTIVITY-DRAWING-TRACING.md) | 8 | Drawing and path metrics |
| [31-ACTIVITY-COLORING.md](31-ACTIVITY-COLORING.md) | 8 | Region fill handler |
| [32-ACTIVITY-VOICE-ANSWER.md](32-ACTIVITY-VOICE-ANSWER.md) | 8 | Speech capability and response handler |
| [33-ACTIVITY-PUZZLE.md](33-ACTIVITY-PUZZLE.md) | 8 | Piece pose validation |
| [34-ACTIVITY-INTERACTIVE-STORY.md](34-ACTIVITY-INTERACTIVE-STORY.md) | 8 | Choice routing and story state |
| [35-PLAYBACK-AND-PREVIEW-ENGINE.md](35-PLAYBACK-AND-PREVIEW-ENGINE.md) | 4, 6–9 | Shared compiler/session/scheduler/transport |
| [36-EXPORT-AND-PUBLISHING.md](36-EXPORT-AND-PUBLISHING.md) | 9 | Artifact formats, preflight and verification |
| [37-TESTING-AND-QUALITY.md](37-TESTING-AND-QUALITY.md) | 0–10 | Test strategy, release gates and evidence |
| [38-IMPLEMENTATION-ROADMAP.md](38-IMPLEMENTATION-ROADMAP.md) | 0–10 | Implementation sequence, dependencies and phase gates |

## 24. Final handoff and completion status

This master, documents 01–38 and `AGENTS.md` form the complete 40-document specification set. AGENTS.md contains repository instructions and pointers to this master and the roadmap rather than repeating all feature specifications. The earlier documents may still describe this master as pending because their original versions predate it; that historical status is superseded by this file.

The specification set describes the intended product and proposed implementation contracts. It does not establish that the application is implemented, production-ready, tested or deployable. No repository source files have been modified or application tests executed during creation of this master. All library candidates, detailed default values, proposed extensions and release targets remain subject to actual repository verification and, where appropriate, product approval. Begin with Phase 0 and use evidence to determine the next eligible implementation phase.
