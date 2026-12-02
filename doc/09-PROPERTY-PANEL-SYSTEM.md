# Canopy Studio — 09: Property Panel System

**Status:** Implementation specification; approved workspace direction, proposed detailed control defaults.  
**Audience:** Codex, frontend engineers, UI/UX designers and QA.  
**Dependencies:** `01-TECH-STACK.md`, `02-SYSTEM-ARCHITECTURE.md`, `03-DATA-MODELS.md`, `04-STATE-AND-PERSISTENCE.md`, `05-DESIGN-SYSTEM.md`, `06-STUDIO-WORKSPACE-UI.md`, `07-SCENE-MODE-UI.md`, `08-DESIGN-MODE-UI.md`.

## 1. Objective and scope

Build one premium contextual inspector framework for Canopy Studio. The editor serves adult creators making educational videos and interactive lessons for children. It should feel like a creative tool inspired by Figma, Illustrator and professional animation editors, not an administration dashboard or a collection of lengthy forms.

This document owns inspector composition, interaction patterns, control contracts, applicability, accessibility, state synchronization and UI acceptance tests. Feature documents 10–34 own detailed domain semantics, algorithms, parameter constraints and defaults. The timeline document owns editing and time semantics; the design system owns shared tokens. Do not redefine their data structures here. Treat examples as structural references rather than additional features or a claim that the application already supports them.

### Non-negotiable requirements

- Exactly two main modes: Scene and Design. Scene combines video and interactive lesson creation.
- One left contextual workspace panel. No permanent right inspector, secondary property sidebar or separate action editing page.
- Preserve canvas space, the approved bottom Scene/Object Timeline and the conditional character pose strip in Design Mode.
- Use one reusable property host and typed registries, not a separate inspector architecture for each activity.
- Visual-first editing: thumbnails, direct canvas picking, icon groups, sliders, compact segments, visual presets, meaningful previews and timeline handles.
- Dropdowns, text fields and numeric values are allowed when useful. Never render every schema field as a long generic form.
- Show essential controls first; progressively disclose advanced controls. Do not hide necessary validation, actual values or destructive decisions.
- One canonical authored document; UI, canvas, timeline and Mapping edit the same records through commands.
- Real previews must use the shared evaluator. No working-looking placeholder controls, fake waveforms or simulated success.
- React + TypeScript, reusable components, SCSS/BEM, existing design tokens, no inline application styling.

## 2. Approved workspace placement

Scene Mode:

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Canopy Studio / Project / Save     Scene | Design      Undo  Export Preview │
├───────┬───────────────────┬──────────────────────────────────────────────────┤
│Scenes │ Properties      ‹ │ Contextual scene tools                        Fit │
│Layers │ [Hen] Hen 01      ├──────────────────────────────────────────────────┤
│Assets │ Position & Size   │                                                  │
│Activity│ Appearance       │                   Scene canvas                   │
│Data   │ Poses             │                                                  │
│Props ●│ Animations      + │                                                  │
│Mapping│ Motion          + ├──────────────────────────────────────────────────┤
│       │ Appearance      + │ Interaction States (only for active activity)    │
│       │                   ├──────────────────────────────────────────────────┤
│       │                   │ Scene / Object Timeline                          │
└───────┴───────────────────┴──────────────────────────────────────────────────┘
```

Properties is a navigation destination, not a permanent panel alongside the other destinations. When the creator selects an item while browsing Assets, Scenes or Layers, update selection context without automatically forcing a panel switch. Provide a clear Properties shortcut/context menu action. Opening Properties displays the current selection. Clicking the active navigation destination may collapse the panel according to document 06. Preserve panel scroll, active section, selection, canvas viewport and timeline state where valid. No project data changes when a panel is resized, collapsed or switched.

Design Mode uses its existing tool rail and left contextual artwork panel with Layers, Properties, Document Colors, Artboard and Poses where applicable. Its inspector operates on isolated artwork drafts. It does not contain scene motions, activity actions, audio, runtime data, Mapping or a scene timeline.

### Layout measurements

| Item | Default from design system | Rule |
|---|---|---|
| Navigation rail | 52 px in Scene | Design drawing rail follows 44–48 px guidance |
| Left panel | 320 px | Resizable 280–420 px; collapse available |
| Horizontal padding | 12–16 px | Keep consistent section alignment |
| Input/button height | 32 px | 28 px compact variant when appropriate |
| Icon glyph | 16–20 px | Prefer 32 px hit area; never below supported accessibility target |
| Basic row | 32 px | Let labels wrap and summaries use two lines |
| Section separation | 1 px subtle divider | Avoid enclosing every section in a card |
| Timeline | 25–30% editing height initially | Controlled by workspace; inspector spans its own column |

Use color and typography tokens from document 05. Main workspace #14141C, panels #1C1C26, elevated surface #242430, accent #8B7CF6 and selection #B6A5FF are the existing palette. Do not introduce feature-specific hardcoded themes. At narrow desktop widths, stack paired controls if needed, use overflow menus, collapse previews before truncating critical controls, and keep keyboard access to all operations. No horizontal scrolling of the entire inspector; horizontal scrolling is appropriate for a pose sequence or mini timeline.

## 3. Inspector anatomy and navigation

The shell contains a fixed or sticky header, one scrollable content area and a conditional footer for workflows requiring explicit commit. Routine changes apply through commands without a Save button on each section. The application save status reports persistence, not per-control submission.

Header composition: back breadcrumb in focused editors; object/asset/action icon or thumbnail; editable name where meaningful; type/context label; selection count; options menu; optional preview. Distinguish Scene instance from shared character asset and artwork draft. For multiple selection show a count, not a misleading first-item identity.

Section composition:

```text
▾ Position & Size
  X [24%]         Y [56%]
  W [128 px]      H [128 px]  [link]
  [rotation 0°]   [flip H] [flip V]
──────────────────────────────────────
▸ Effects                          +
──────────────────────────────────────
▾ Motion                           +
  [move] Move           0–2s       ⋯
  [rotate] Rotate       2–3s       ⋯
```

Chevron expands/collapses; plus opens a creation menu; ellipsis opens secondary operations; eye means visibility only where applicable; power/enable means whether an authored action participates in playback. Give each icon an accessible name. Never make a plus also collapse a section. Clicking a row opens a focused editor when it has more than a few controls. Back returns to the previous list preserving scroll and context. Escape closes transient UI first, then exits picking or cancels a draft; do not discard authored changes silently.

Suggested default: expand Position & Size for newly selected visual objects; collapse secondary sections unless user has expanded them in that context. Keep section state per mode and meaningful selection category, not persisted into the lesson. Selecting another object while editing an action returns to the new object's inspector; never edit an action belonging to a stale selection. Preserve drafts requiring explicit save via a clear Apply/Discard/Cancel decision.

## 4. Context resolver and applicability

Resolve one active inspector context from the editor session, current mode, selected entity, focused tool, and explicit inspector navigation. Do not infer selection from the last clicked DOM node or inspect renderer objects for canonical values.

| Context | Main sections |
|---|---|
| Scene, no selection | Scene identity, backdrop, scene dimensions/duration settings, applicable transitions |
| Scene shape | Position & Size, Transform, Appearance, Geometry, Fill, Stroke, Effects, Motion, Appearance Actions |
| Scene text | Common transform/appearance, Typography, supported paint/effects, actions |
| Scene raster image | Common transform/appearance, Image, crop/fit, supported effects, actions |
| Scene video | Transform/appearance, media source, supported clip/source controls, actions |
| Scene character | Common transform/appearance, supported paint/effects, Poses, Animations, Motion, Appearance Actions |
| Scene group | Common transform, group opacity, compatible group controls, actions |
| Multiple objects | Shared compatible properties, mixed values, alignment/distribution |
| Audio clip | Identity/source, waveform, Volume, Playback, Transitions, Timing, Effects, Advanced |
| Activity | Participants/roles, activity-specific controls, Validation, Completion, feedback context, Test |
| Applied action | Category-specific configuration, timing, supported keyframes, preview |
| Variable/list/timer | Identity, type, initial value/scope, supported settings |
| Mapping node | Event/condition/action-specific configuration using same controls |
| Design artboard | Artboard, registration point when applicable, document settings |
| Design shape/path | Transform, Geometry, Appearance, Fill, Stroke, Effects, supported Pathfinder and mask operations |
| Design text/raster/group | Applicable artwork-specific controls only |
| Design gradient stop/node | Selected geometry or paint-stop controls; no scene timing |
| Design pose | Pose identity, default status and artwork operations; no animation duration |

Applicability is determined by capabilities and valid references, not only a display type name. For example, an imported SVG stored as a flattened image is not an editable path. Do not show Fill or Stroke on a bitmap unless the renderer supports a clearly labeled tint or outline effect with real semantics. A locked selection can expose read-only values and an unlock affordance; do not silently mutate a locked layer. A missing asset shows a repair action rather than an invented thumbnail or values.

When multiple selection has incompatible property types, show the intersection of supported properties, not their union. If none applies, display a concise explanation and common commands. If a selection is deleted by undo, import or dependency repair, exit its focused inspector safely and select the appropriate valid context.

## 5. Shared control catalog

Each control must support label, value, disabled state/reason, accessible keyboard operation, validation, focus, and mixed state where meaningful. Controls receive canonical values via selectors and emit semantic commands; they do not directly write arbitrary store paths.

| Control | Use | Interaction contract |
|---|---|---|
| PropertySection | Group related settings | Independent expansion and optional add action |
| PropertyRow | Compact labeled properties | One or two related values, clear units |
| NumericScrubInput | X/Y, size, rotation, weight | Drag label/value area; editable text; arrow keys; commit/cancel |
| SliderValue | Opacity, strength, distance | Slider plus exact value; preview while dragging |
| IconGroup | Direction, axis, alignment | Labeled icon options and selected state |
| SegmentedControl | Small mutually exclusive choices | Keyboard navigation; never truncate meaning |
| Toggle | Boolean setting | Explicit label and state; no unlabeled switches |
| Select/Combobox | Longer named lists, fonts, languages | Search as needed; no excessive nested menus |
| ColorPicker | Paint, highlight, background | Swatch, supported alpha/hex, optional gradient, recent colors |
| VisualPresetPicker | Easing, transition, styles | Named preview tiles; actual supported presets |
| ThumbnailPicker | Asset/pose/animation | Selected thumbnail, search/upload where applicable |
| CanvasPicker | Target, destination, roles | Temporary pick mode, explicit confirm/cancel, keyboard alternative |
| ActionCard | Applied actions | Summary, enabled state, edit, contextual overflow |
| TimingControl | Instant/range/relative delay | Shared time conversion and accessible exact values |
| KeyframeControl | Supported animated channel | Add/select/remove/navigate; current time feedback |
| InlinePreview | Motion, audio, transition, pose | Actual isolated evaluator; play/pause/stop/error |
| StateThumbnail | Activity feedback states | Configured/unconfigured state and deliberate preview |
| ConditionBuilder | Visual logic | Sentence-style chips with type-compatible operators |
| ReferenceChip | Object/asset/data reference | Name, thumbnail, reveal, replace or repair |
| InlineNotice | Invalid/missing/unsupported state | Clear explanation and repair action |

Use native semantics or accessible Radix primitives where appropriate. Avoid excessive icons without labels. The inspector is not a generic JSON schema renderer; registries choose curated layout and controls. A dropdown is preferable to a large grid if the options have no meaningful visual distinction.

## 6. Editing interaction contracts

### Numeric values and units

Use an editable numeric field with a visible unit and optional scrubbing. Enter commits a valid value; Escape restores the last committed value. Blur commits valid edits and leaves invalid drafts clearly marked or restores them with explanation according to shared input policy. Never apply NaN, Infinity, empty strings or invalid intermediate input to the canonical model. Preserve user text while editing. Handle negative values only where valid. Precision, min/max and increments come from feature constraints, not arbitrary global clamping.

Scene position can be shown as percentage of scene bounds; Design geometry is artboard-local units. Width/height follow the existing domain model and explicit display conversion. Do not store both percentage and pixel copies. Zoom changes viewport, not authored dimensions. Rotation may display degrees; preserve actual rotation semantics when normalizing UI display. Aspect lock changes paired dimensions in one command and respects the initial aspect ratio. Show reset only when a defined reset value exists; resetting transform must not silently reset actions or artwork.

### Continuous gestures

Pointer down begins a transient gesture with captured initial values. Pointer move computes preview from the initial snapshot and current delta; it must not accumulate rounding errors. Pointer up validates and commits one history entry. Escape, pointer cancellation or lost context cancels and clears preview safely. Keyboard steps have a documented coalescing policy. Slider drag, color drag, timeline resize and scrubbing should not produce hundreds of history entries or database writes. Use the same command/history integration as direct canvas manipulation.

### Mixed selection

Use tagged mixed state (not literal string `mixed`, which can be valid text). Show an em dash or Mixed label, not zero. Applying a common color replaces applicable selected colors; relative numeric scrubbing may apply a delta to each selected value when explicitly defined. Absolute typed input sets the chosen shared value. For operations on an array of fills/strokes with different structures, show a clear mixed collection state and explicit replace/add operation, not an invented aligned list. All affected records change atomically; locked or incompatible records must be excluded with clear scope or block the command according to policy.

## 7. Common visual object properties in Scene Mode

Keep a stable order: identity, Position & Size, Transform, Appearance, applicable Fill/Stroke/Effects, object-specific sections, Poses/Animations when character, Motion, Appearance Actions. Transform may appear as a subsection of Position & Size to avoid repeating rotation. Do not reintroduce removed Anchor, Used As, Group or Layer Order fields as permanent common inspector sections. Layer management belongs to Layers/contextual commands; internal anchors remain in the domain model and artwork registration belongs in Design Mode.

| Section | Visible primary controls | Additional controls when applicable |
|---|---|---|
| Identity | Thumbnail, editable name, type | Reveal asset, edit artwork, replace, duplicate |
| Position & Size | X/Y, width/height, aspect lock | Size presets XS/S/M/L/XL and Custom mapped to documented size rules |
| Transform | Rotation, reset, flip H/V | Alignment/distribution for compatible selection |
| Appearance | Opacity, corner radius if supported | Visibility scope and supported effects |
| Fill | Paint rows, swatch, opacity, add | Gradient editor if renderer supports it |
| Stroke | Swatch, width, opacity, add | Supported stroke style details |
| Effects | Compact effect rows and plus | Effect-specific editor and reorder if meaningful |
| Shape | Geometry type and applicable geometry | Radius/sides/points when supported |
| Text | Inline text edit, font, size, weight, alignment | Line height, spacing, text background, outline/shadow |
| Image | Replace, crop, fit/fill, source preview | Supported mask or adjustment controls |
| Video | Source, playback and clip-aware settings | Source timing and other supported media controls |

A size preset is an editing convenience, not a separate authoritative scale value. Define its reference dimension in feature documentation before implementing. Custom retains exact current geometry. Text stays editable in Scene Mode; do not require switching to Design for simple text or shape creation. Respect Unicode and complex-script shaping; test Tamil text, IME composition and long labels. Group editing and layer ordering remain in the approved canvas/layer workflows.

## 8. Fill, Stroke and Effects — Figma-style rows

```text
▾ Fill                              +
  [■]  8B7CF6          100%   [eye] [−]
▾ Stroke                            +
  [■]  F2F2F5          2 px   [eye] [−]
       [style options]
▾ Effects                           +
  [shadow] Drop Shadow          ⋯
```

When the model supports multiple paint/stroke/effect entries, each entry has a stable ID; reorder, duplicate and remove via commands. Do not implement multiple rows on a model that only supports one entry without an approved schema migration. If only one entry is supported, plus adds it when absent and the existing row edits/replaces it; never fake additional layers. Keep original asset and scene-instance style distinct. Explain if editing the shared artwork is required for actual geometry fills. Effects here are base appearance styling, not timed Appearance Actions.

Color popover: show solid color selector, supported gradient types, alpha, hex input, recent/document swatches, eyedropper when supported with fallback. Use non-color indicators for selection and validation. Gradient controls in Design Mode show draggable stops, offset, selected stop color/opacity and angle/handles where supported. Validate minimum stops and bounds. Stop deletion must preserve valid gradients. Close popover on deliberate outside interaction, restore focus, cancel invalid draft safely. Preview while dragging and commit one paint command per gesture.

Effects plus menu lists only supported effects, e.g. shadow, blur, glow and outline. Each effect has icon, name, summary and enabled state. Clicking an effect opens a compact contextual editor with visual preview and applicable sliders/values. Do not reuse the audio effect enum for visual effects. Unsupported features remain absent or visibly unavailable with explanation.

## 9. Character Poses and Animations

Poses and Animations are separate expandable sections in the same contextual character inspector. The approved layout supersedes older proposals for separate top-level Design/Animations/Motion tabs. This is not a new main mode. Do not mix reusable animation authoring with instance action application.

### Poses

Show thumbnail grid/strip, pose name, active instance pose and shared default indicator where applicable. Selecting a pose updates the instance starting pose without silently changing the shared default. Upload one or multiple supported SVG/PNG/WebP files via asset service, show progress/errors and refresh the shared pose list. Edit actual pose artwork in Design Mode. Use asset-level IDs, not thumbnail index or filenames. Guard deletion of referenced poses and preserve original assets. No extra pose tab or duplicate pose list store.

### Animations

Header: count, optional search, All / Presets / Custom filter, plus Create Animation. Rows show animation name, pose count, preset/custom origin, preview play/stop and overflow. Custom supports edit, rename, duplicate and delete with dependency checks. Presets are protected from destructive changes; duplicate to customize. Empty state: Create Animation.

Focused editor:

```text
‹ Animations                 Create Animation
[Hen] Selected character
Name        [Walk]
Available Poses                 Upload +
[Idle] [Walk 01] [Walk 02] [Speak]
Pose Sequence                      Clear
[1: Walk 01] [2: Walk 02] [3: Walk 01]
Speed         Slow | Normal | Fast
[character preview]  [◀] [Play] [▶]  1/3
                                  Loop ↻
[Cancel]                          [Create]
```

Click a pose to append; support repeated entries, reorder by drag and keyboard, remove a sequence entry without deleting source pose, Clear sequence only. Upload from the editor refreshes available poses immediately and makes them reusable. Name required; at least two entries; warn if all entries use identical artwork and therefore show no movement, without inventing interpolation. Preview uses the chosen switching rate, loops by default and supports frame navigation. No Duration, Kind, Playback Mode or Repeat Count fields; speed controls pose switching rate. Total applied playback length is authored in timeline/action timing. Create/Save commits the reusable animation; Cancel/Close protects unsaved changes. Uploads already saved to the shared pose collection are not silently deleted when an unfinished animation is discarded.

Applying an animation opens the compatible shared action editor, with animation reference and timeline range. Do not create a separate animation clip in the Scene Timeline. Detailed asset rules belong to document 14.

## 10. Add Action and focused action editor

Motion and Appearance Actions have their own categorized sections but use the same underlying registry and action cards. A character animation assignment is a compatible character action using the same infrastructure. In activity or Mapping context, Add Action can also expose audio, activity, data and navigation categories.

Menu behavior: anchor to plus, filter by selection/target capability and authoring context, support search when useful, show icon/name/short explanation, hide incompatible options or provide a disabled reason if discovery matters. Keyboard focus enters menu and returns to plus after dismissal. A simple motion such as Rotate should be discoverable in one menu click, not hidden under multiple nested tabs.

Applied rows show name, category where ambiguous, concise parameter summary, timing, enabled state and options. Selecting a row opens only its editor in the same panel. Duplicating creates a new stable action ID with copied configuration and validated timing; reorder edits the authoritative schedule/rule order only when allowed. Deleting uses dependency checks and undo. Preview never modifies base transform or artwork. An uncommitted creation draft cannot execute in playback. Commit a valid default action atomically or commit explicitly when required references have been picked; cancel must not leave invalid ghost actions.

In object context, target is already known and should not be repeated as a dropdown. In activity feedback or Mapping, show target picker only where the action requires an explicit target or event-context target. Display event-relative timing there rather than misleading scene timestamps.

## 11. Motion controls — visual-first pattern matrix

The approved motion list is eight actions. Glide is not a separate action; Move with easing covers smooth glide behavior. Feature details, numerical bounds, interpolation and composition are owned by document 17. Use canonical MotionSpec names from document 03; do not add undocumented serialized values for visual presets.

| Motion | Main visual control | Secondary controls |
|---|---|---|
| Move | Pick a destination on canvas; path preview | Point/object/direction, coordinates or offset/distance, easing, optional compatible character animation |
| Rotate | Circular angle visualization; 45/90/180/360° presets and custom value | By/To, CW/CCW, easing, supported keyframes |
| Bounce | Trajectory preview, direction arrows | Distance/height, Slow/Normal/Fast, Squash & Stretch |
| Shake | Small axis preview | Horizontal/Vertical/Both, distance, speed |
| Scale | Size/scale preview | By/To, X/Y scale values, link control, easing |
| Flip | Before/after thumbnail and H/V icons | Supported instant/range semantics only |
| Return to Position | Initial position indicator | Easing and applicable timing; no arbitrary destination field |
| Move Along Path | Draw/select path on canvas | Path editing, orient-to-path, easing |

### Move example

```text
‹ Motion                   Move         ⋯
[Apple] Apple 01                  [Preview]
[small canvas preview with start → destination]
Destination    Canvas point | Object | Direction
[Pick on canvas]                X 70% Y 42%
Easing         [curve] Ease In Out      ▾
Timing                         0.00 – 2.00s
[────────── Move ──────────]   mini timeline
```

Canvas point and coordinate entry are two UI methods for the same point destination. Object destination uses stable reference and offset; direction uses angle/distance. Do not render all destination options simultaneously. If character animation is applicable, show a compact thumbnail/picker; ordinary images do not show it. Preview movement using actual coordinate conversion and evaluator.

### Bounce example

```text
‹ Motion                   Bounce       ⋯
[trajectory preview]              [Play]
Direction                    [↑] [↓] [↔]
Height                    ━━━●━━━━  25%
Speed                    Slow | Normal | Fast
Squash & Stretch                     [on]
Timing                         0.00–2.00s
[──────── Bounce ──────────────]
```

Display height/distance in the agreed domain units; percentage shown here is an illustrative display conversion, not a new stored property. Preview should reflect direction, speed and squash/stretch when supported. No separate Duration field. Do not make users configure irrelevant easing or keyframe options if the action's implementation does not support them. Similar examples for Rotate use an arc and angle chips; Shake uses axis icons; Scale uses side-by-side size visualization; path actions use actual canvas path editing, not a textarea of SVG path commands.

## 12. Appearance Actions — visual-first pattern matrix

These eight actions alter runtime appearance, not the original library asset. Detailed transition compatibility, hold/restore semantics and exact parameters belong to document 18.

| Action | Primary controls | Contextual controls |
|---|---|---|
| Show | Reveal transition thumbnails | Instant timestamp or range, slide direction/easing where supported |
| Hide | Exit transition thumbnails | Same conditional timing patterns |
| Highlight | Outline/Glow/Fill/Pulse style previews | Color, intensity, width when applicable, timing |
| Change Color | Target swatch and preview | Supported transition, timing |
| Change Opacity | Slider plus exact percentage | Supported transition, timing |
| Change Image | Asset thumbnail picker | Replace displayed asset reference, transition if supported |
| Change Pose | Character pose thumbnail picker | Discrete pose switch and compatible transition |
| Change Text | Inline editable replacement text | Compatible transition and timing |

Show/Hide transition menu uses labels such as Instant, Fade, Scale, Pop, Reveal and Slide with direction when the canonical transition permits. Do not expose a fade field for an instant event or pretend pose/image interpolation is skeletal motion. Highlight may restore the previous state or hold according to configured end behavior; preview and playback must honor it. If selected action is out of object lifetime, show concise warning and repair option; do not silently change authored timing. Show cannot bypass clip lifetime or revive deleted objects.

## 13. Timing and keyframe UI

Use shared TimingControl and timeline conversion helpers. ActionSchedule in document 03 distinguishes objectTime, sceneTime and event schedules; LocalTiming is instant or range. Derive duration from range; no independent editable duration. Scene time and object-local time must be explicitly labeled. Event-relative delay and range are not scene time.

```text
Object time                   0.00 – 4.00s
Start [1.00s]                  End [3.00s]
0s       1s       2s       3s       4s
|--------[====== Highlight ======]------|
Scene time: 3.00 – 5.00s (read-only)
[Open Object Timeline]
```

The mini timeline is a focused view of the same authored action. It uses the shared time unit (integer ms in the existing proposed domain), same snapping, validation and range semantics as document 15. Drag edges to trim range, body to move range, marker for instant events; keyboard and exact values provide equivalent operations. Preview playhead is distinct from selected marker. A user can open the full Object Timeline without losing inspector context. Trim of object lifetime preserves existing out-of-range actions as specified; mark inactive portions clearly and allow explicit repair. Do not create new actions outside allowed bounds.

For supported animated channels, display diamond keyframe control with previous/next and add/remove. Show current interpolated value at playhead distinctly from the base value. Do not auto-create keyframes on every base style change; use explicit keyframe editing or approved auto-key mode. Validate compatible channel types and timestamp policy. Discrete values such as text/pose use hold or supported transitions, not numeric interpolation. Editing keyframe value and time updates the same channel record in both timeline and inspector. Preview must reconstruct correct state when seeking backward and forward.

## 14. Audio inspector

Audio clips are selected from A tracks and edited in the same left inspector. Normal audio playback does not require a Play Sound action. Interactive audio is an event-triggered action in Activity States/Mapping, using the same audio infrastructure.

| Section | Controls |
|---|---|
| Source | Editable name, format, waveform, audition play/stop, Replace Audio |
| Volume | Slider and exact value, mute, reset, supported volume keyframes |
| Playback | Once/loop, speed only where supported |
| Transitions | Fade in/out handles and fields, supported curve and crossfade |
| Timing | Scene range, source in/out, calculated clip length |
| Effects | Add effect menu and compact configured effect rows |
| Advanced | Pan and supported processing options |

Waveform and trim preview must use actual source data; loading or unavailable waveform has honest fallback. Source trim and scene range are synchronized with the timeline. Resizing a clip must not silently alter playback speed. Stop audition when switching context or starting lesson preview. Microphone and speech permissions require deliberate user action; do not imply browser synthesis/recognition is always available. Advanced noise reduction, compressor, EQ and similar features appear only when processing is implemented. Document 19 defines audio scheduling and effects.

## 15. Shared activity inspector

Every activity uses direct visual canvas setup. One shared inspector host renders activity-specific sections registered by activity kind. Ready-made templates initialize the same configuration model, not separate engines or pages. Common lifecycle and validation belong to document 22.

Primary layout: activity identity and I-track context, participants/role assignments, input/selection, validation/submission, completion, contextual feedback summary, Test Interaction and Advanced Settings. Show only necessary fields for chosen purpose. Before/Correct/Incorrect/Hint/Completed Interaction States below the canvas are filtered views of shared event rules. Additional state types are registered only for relevant activity (e.g. Voice Listening/Processing). Correct/Incorrect feedback should not be duplicated as permanent form sections inside every inspector. The state selector does not mutate real runtime data or consume attempts.

Canvas picking uses role indicators such as correct check, source/target label, order number or path handles; these authoring overlays never leak to learner playback. Clicking an object thumbnail can reveal/select that object. Explicit role editing is separate from ordinary selection. Offer a list-based accessible alternative to canvas gestures. Use stable IDs and show missing role references with a repair action.

### Activity-specific controls

| Activity | Main visual setup | Contextual controls |
|---|---|---|
| Tap / Click | Select canvas objects; correct marks or ordered chips | None/Single/Multiple; correct objects/sequence/tap count/none; selection style; submit where applicable |
| Multiple Choice | Question and option thumbnails; correct badges | Single/Multiple, shuffle, instant/on submit, graded/ungraded |
| Drag & Drop | Pick draggables and targets; visual connections | Capacity, snap, boundaries, return on wrong, lock on correct, required placements |
| Match Pairs | Connect source and target objects | Line color/style/width, allowed cardinality, remove/lock, shuffle, required pairs |
| Arrange Order | Author correct order on canvas | Orientation, shuffle, snap, partial correctness, slots if used |
| Fill Blanks | Pick input fields and accepted answers | Typing/word bank/drag word, case/whitespace/Unicode, input type, character limit, language |
| Counting | Pick countable objects and counter | Method, target/step, min/max, duplicate prevention, destination if collect |
| Drawing / Tracing | Select drawing area and reference paths | Free/guided, brush size/color, order/direction, tolerance, coverage/accuracy, eraser |
| Coloring | Pick regions and color swatches | Free/graded, expected colors, tolerance, completion and reset/undo |
| Voice Answer | Microphone object, question and accepted answers | Language, recording limit, recognition timeout, supported assessment, retry/playback/text fallback |
| Puzzle | Pick pieces and target positions | Rotation, reference image, snap distance, rotation tolerance, shuffle, lock |
| Interactive Story | Pick choices and destination scene cards | Conditions, fallback, required choices, remembered choices/backtracking |

Coloring, Puzzle and Interactive Story controls remain provisional pending documents 31, 33 and 34. Do not introduce extra canonical fields just because a visual prototype shows an option. Speech recognition is not pronunciation assessment; expose pronunciation controls only with a validated capability. Counting uses internal activity counter and built-in data, not a manually duplicated increment action for every apple.

### Tap / Click example

```text
[Tap icon] Tap / Click          Activity 01
Interactive Objects                     +
[🍎 ✓] [🍌] [🍇]              [Pick canvas]
Selection                    None | Single | Multiple
Validation                   Correct Objects ▾
Validate                     Instant | On Submit
On Tap Actions                           +
[highlight] Highlight selected object    ⋯
Completion                   Correct answer ▾
[Test Interaction]
Advanced Settings                        ▸
```

For Explore/Reveal/Trigger with no grading, hide correct-answer controls and show relevant completion policy. For sequence, replace correct marks with ordered entries. For multiple selection, enforce feasible required count and allow deselect according to model. Never silently change correct IDs when switching selection mode; show conflict and require a valid configuration. Test Interaction creates an isolated runtime and does not award permanent authored score.

## 16. Interaction States and feedback action editor

Clicking a state thumbnail changes the inspector context to that state and shows its configured action cards. Selecting Correct should allow Add Action → Data → Increase Score; audio celebration and character animation are separate cards using the same event rule. Avoid duplicating score controls inside every activity.

```text
‹ Tap / Click              Correct feedback
[play] Play celebration          ⋯
[data] Score +10                 ⋯
[pose] Hen · Dance               ⋯
+ Add Action
[Preview State]      [Test Interaction]
```

Preview State visualizes feedback without changing authored project data; any temporary simulated runtime values are discarded. Test Interaction creates a scoped runtime session and exercises real input/validation. Only explicit authored command changes the event rule. Mapping shows the same rule and action IDs; editing a graph node updates these cards without copying arrays. Feedback timing follows activity barrier and navigation policy. Show if feedback cannot complete because of invalid target or missing reference. Prevent duplicate awards via runtime policy, not by disabling all repeat interactions indiscriminately.

## 17. Data, conditions and Mapping properties

Data panel owns creation and management of variables, lists, timers and displays. When selected, the inspector edits relevant definitions using typed commands. Number, Text and Boolean are common variable types; initial value and scope are contextual. Built-in activity data is read-only to the creator unless an explicit supported action changes it. Live value shown during Test is not initial value.

Example action: `[Score ▾] [Increase ▾] [10]` with read-only summary `Score + 10`. Target picker filters variable type, scope and operation. Set/Increase/Decrease/Reset/Toggle operations appear only where supported; list operations and timer actions use their own relevant controls. Validate division by zero, type incompatibility, missing reference and scope. Do not accept raw JavaScript, arbitrary expressions or JSON as the normal authoring path.

Condition builder uses sentence-style chips: `If [Score] [≥] [100]`, optional AND/OR groups and true/false actions. Use typed comparisons, explicit grouping and readable summaries. Complex graphs expand in the approved Mapping workspace, with inspector configuration in the same left panel. Graph positions are presentation metadata, not executable duplicate logic. Data bindings show source chip, formatting and supported display style. Dynamic score display is a scene object bound to data; hiding the object does not reset the score. Documents 20–21 own precise operators, graph semantics, event ordering and loop safeguards.

## 18. Design Mode artwork properties

Design Mode inspector operates on the selected artwork draft and not the originating scene transform. Shared controls reuse primitives and visual styling, but commands target the draft. Apply & Return validates/commits the artwork changes through document 04; no scene timing or interaction data is edited in this mode.

| Selection | Primary controls |
|---|---|
| Artboard | Width/height, artboard background, supported registration settings, guides |
| Shape | Transform, geometry-specific controls, appearance, fill, stroke, effects |
| Path | Transform, paint, stroke, selected anchor controls, open/closed operations where supported |
| Text | Typography and supported path conversion/appearance |
| Raster | Crop, fit, opacity, supported masks and effects |
| Group | Transform, opacity, applicable mask/effects; no misleading single-path geometry |
| Multiple paths | Align/distribute, Pathfinder, compatible style controls |
| Gradient stop | Color/alpha, offset and valid add/remove |
| Character pose | Name, default status, duplicate/upload/edit, reference overlay controls |

Pathfinder buttons show Unite, Subtract, Intersect and Exclude only for valid editable geometry; explain which layer is used as subtraction operand and support undo. Mask creation and release should make nesting visible in Layers. Node editing primarily happens on artboard; inspector supports precise coordinates/handle controls where useful without forcing manual coordinate entry. Gradient, brush, pencil and pen use contextual toolbar plus inspector for persistent relevant settings. Onion Skin/reference overlay is editor-only; it must not appear in export or student playback. Design Mode never contains action timing, Motion, Appearance Actions, activity controls or audio effects. Character pose artwork is authored here; reusable sequences are assembled in Scene Mode.

## 19. Typed registries and component architecture

Use existing registries and command contracts. Do not introduce a second data model. The following is an implementation sketch that extends the property descriptor concept from document 03, not a replacement for its interfaces. Exact naming/import paths must be verified in repository.

```ts
// UI-only metadata. Do not serialize into the authored project document.
type ReadResult<T> =
  | { kind: 'value'; value: T }
  | { kind: 'mixed' }
  | { kind: 'unavailable'; reason: string };

type InspectorContext =
  | { kind: 'scene'; sceneId: SceneId }
  | { kind: 'objects'; sceneId: SceneId; objectIds: ObjectId[] }
  | { kind: 'action'; actionId: ActionId }
  | { kind: 'activity'; activityId: ActivityId }
  | { kind: 'audioClip'; clipId: ClipId }
  | { kind: 'artwork'; draftId: string; nodeIds: NodeId[] };
// Add other typed contexts using existing IDs (data, rule, pose, etc.).

interface InspectorSectionDefinition<C> {
  id: string;
  title: string;
  order: number;
  applicable(context: C): boolean;
  // Render curated, typed section component; not schema field iteration.
  render(context: C): React.ReactNode;
}
```

Domain model stays framework-independent. UI registry can refer to React components; runtime registry cannot import inspector components. Registry maps supported types to curated editors; compile-time exhaustive coverage plus runtime handling of unknown imported kinds. Feature-specific editors should use discriminated union narrowing and emit existing typed commands; do not use `any`, unchecked string paths or force casts to bypass schema validation. Use stable section keys and action IDs to avoid remounting focused inputs on each store update.

Suggested component organization (adapt to existing repository):

```text
components/properties/
  ContextualInspector.tsx
  InspectorHeader.tsx
  InspectorBreadcrumb.tsx
  PropertySection.tsx
  PropertyRow.tsx
  NumericScrubInput.tsx
  SliderValue.tsx
  IconGroup.tsx
  VisualPresetPicker.tsx
  ThumbnailPicker.tsx
  CanvasPicker.tsx
  ReferenceChip.tsx
  ActionCard.tsx
  AddActionMenu.tsx
  TimingControl.tsx
  KeyframeControl.tsx
  InlinePreview.tsx
  InspectorNotice.tsx
features/motion/       # action-specific configuration UI
features/appearance/   # appearance-specific UI
features/activities/   # activity-specific role and validation editors
features/artwork/      # vector/artwork-specific sections
registries/            # UI registry bindings, separate from domain/runtime
```

Each section has one responsibility. Avoid mega-components with dozens of feature flags and duplicate CSS classes. Use BEM e.g. `.property-section`, `.property-section__header`, `.property-section__content`, `.property-section--expanded`, `.action-card--invalid`, `.numeric-control--mixed`. Use semantic HTML buttons and inputs, focus-visible styles and existing token variables. Dynamic visual data (e.g. SVG path geometry) belongs to rendering, not hardcoded inline application layout styles. Respect the existing exception/adapter policy in document 01 for unavoidable library rendering styles.

## 20. State, commands and synchronization

Read canonical authored entities through narrow selectors. Editor state stores selection, open sections, panel navigation and transient gestures. Design drafts are isolated. Runtime sessions store actual learner scores, answers and temporary playback state. Do not persist open property section state as part of the lesson or write runtime values to authored definitions.

Flow:

```text
User edits inspector / canvas / timeline / Mapping
  → validate semantic command
  → atomic authored change (or artwork draft change)
  → one history transaction when committed
  → selectors update all views
  → shared runtime invalidation / isolated preview
  → centralized revision-aware autosave (authored changes only)
```

Example: change Move end time from 2s to 3s in the inspector. The existing action range changes once; Object Timeline and row summary reflect it; Scene Timeline object clip remains unchanged; compiler invalidates affected schedule; undo restores both views; save/reload restores the value. Do not use a separate local `endTime` value as permanent storage. Temporary edit strings and gesture previews are allowed; reconcile them on commit, cancel, selection change or external undo.

Preview state must distinguish authored base, evaluated runtime value and temporary gesture overlay. Editing an action while playback runs follows a documented pause/recompile or safe live-update policy; do not let the inspector mutate active student sessions. Do not add independent autosave effects to each property component. Follow document 04 revision and recovery policy.

## 21. Accessibility, usability and error states

- All icon-only actions have descriptive accessible names and tooltips; tooltips supplement, not replace, visible meaningful labels.
- Keyboard navigation reaches section headers, plus menus, input values, thumbnails, action rows and contextual previews in sensible order. Use roving focus for composite controls where appropriate.
- All drag-only operations have keyboard or exact-value alternatives. Canvas target picking has an accessible object-list option. Pose reorder and timeline changes have non-drag alternatives.
- Use visible focus rings and token contrast; verify selected/disabled/mixed/error states with more than color alone. Do not reduce readable text below design-system guidance to fit narrow panels.
- Respect reduced motion for UI transitions. Preview motion only on deliberate user action; avoid autoplay sound or expensive continuous previews for all action rows.
- Validate inputs inline. Explain missing assets, unsupported effects, unavailable speech recognition, out-of-range actions and incompatible selections. Provide repair/retry options when possible.
- Confirmation for destructive operations with dependency impact. Undo ordinary edits. Don't silently reset incompatible config when changing a selector; preserve inactive values only if the domain contract allows it, otherwise make the conversion explicit.
- Support Unicode, IME composition, localization and long labels. Avoid intercepting editing shortcuts inside text inputs; handle Escape and focus restoration consistently.
- Empty state for no actions/poses/animations uses a concise explanation and a relevant plus/Create button; no ornamental large illustrations consuming inspector space.

## 22. Implementation sequence for Codex

1. Audit current property components, state selectors, domain types, command registry, styles and workspace shell. Identify duplicates and map existing behaviour to this contract. Do not replace functional components solely for naming consistency.
2. Implement or consolidate shared section/header/row controls and Storybook variants. Integrate the approved left panel and context resolver. Verify no permanent right inspector.
3. Connect common visual object properties and multi-selection to canonical commands. Test canvas/inspector sync, undo/redo, save/reload, locked/missing contexts.
4. Consolidate fill/stroke/effect rows and visual pickers. Verify renderer support and avoid false multi-paint or vector editing claims.
5. Integrate character pose and animation sections using existing asset service and draft rules. Test references and preset protection.
6. Integrate shared action picker/card and focused editor. Implement one complete Move or Bounce workflow before adding other actions. Verify real preview and timing synchronization.
7. Integrate audio inspector and common activity inspector; complete one Tap / Click lesson with score, feedback and preview through the shared runtime before generalizing.
8. Connect Data/Mapping and artwork context editors. Verify draft isolation and shared event/action references.
9. Finish accessibility, responsive behavior, performance and browser tests. Report unsupported features honestly; do not count decorative prototypes as implemented.

At each step run existing type check, lint, unit/integration tests and relevant Playwright workflows. Implement feature-specific algorithms from their owning documents. Do not invent a parallel engine to make a UI demo appear to work.

## 23. Acceptance criteria

| Test | Expected result |
|---|---|
| Select shape, image, text, character | One inspector updates applicable sections; unsupported fields absent |
| Select while Assets panel open | Context updates without disruptive forced switch; Properties opens current selection |
| Resize/collapse left panel | Canvas responds; no authored project change |
| Multi-select differing opacities | Mixed indicator; one atomic common edit and undo |
| Drag numeric control/slider | Live preview; one committed history entry; cancel restores initial value |
| Edit position on canvas | Inspector updates exact converted values; save/reload preserves canonical geometry |
| Click section plus | Opens filtered add menu; does not collapse section |
| Add/Edit/Duplicate/Delete action | Stable IDs, valid defaults, dependency checks; one canonical list |
| Cancel incomplete action | No ghost action or invalid authored configuration |
| Modify Bounce height/direction | Real isolated preview reflects values; no base artwork mutation |
| Edit action timing in inspector | Object Timeline updates; main Scene Timeline remains object-only |
| Edit timing/keyframe in timeline | Inspector updates same record; seeking remains consistent |
| Trim object below effect range | Warning and inactive region; authored out-of-range effect preserved |
| Upload pose from animation editor | Shared pose collection refreshes; no duplicate image record |
| Create animation with fewer than two entries | Clear validation; cannot save invalid sequence |
| Switch Design Mode and back | Isolated draft, explicit apply/discard, original scene position/timing preserved |
| Select audio clip | Actual waveform or honest unavailable state; volume/trim sync with timeline |
| Configure Tap correct answer | Canvas/thumbnail role state synchronized; no answer overlays in player |
| Add Score action to Correct | Single rule updates Mapping; isolated Test does not alter initial score |
| Edit Mapping condition | Same rule visible in feedback cards; no second logic model |
| Keyboard-only workflow | Controls, menus, pickers and equivalent editing actions reachable |
| Narrow desktop layout | No clipped critical controls, readable labels, scroll/collapse works |
| Missing asset or stale selection | Clear diagnostic, valid fallback context, no crash |
| Save failure | Existing authored edits retained; centralized retry/recovery state visible |

### Definition of done

- One shared inspector shell in both modes, with capability-driven sections and reusable controls.
- Approved left-only layout remains intact; no new primary mode, permanent right panel or independent activity inspector framework.
- Visual-first controls are usable, discoverable, accessible and connected to real canonical values.
- Preview, timeline, Mapping and inspector agree; history and persistence pass integration tests.
- No fake functionality, duplicate state, raw schema forms, duplicated runtime logic or unapproved package additions.
- Feature limitations, migration needs and unresolved conflicts are documented before marking implementation complete.

## 24. Source alignment and open decisions

This specification consolidates the approved layout from the Stitch prompt and documents 05–08, the descriptor/command concepts from 02–04, and the supplied motion, appearance, audio, character and activity requirements. It supersedes older conflicting right-inspector and separate tab layouts for UI composition only. It does not supersede the runtime or domain ownership of the feature specifications.

Decisions already established: Scene + Design only; one left contextual panel; Motion and Appearance Actions as categorized inspector sections; Move includes former Glide behavior; pose-based animations; no independent editable duration; normal audio uses timeline clips; shared event feedback and scoring. Proposed details to verify: default section expansion, exact scrub sensitivity and input precision, size preset mappings, supported paint stacking, per-effect preview capabilities, keyboard shortcuts, focused editor commit behavior and any repository-specific naming/migration. Coloring/Puzzle/Interactive Story detailed configuration remains provisional. If a feature's data model cannot represent a control, implement the supported subset or propose a reviewed schema change, never an ad hoc second state store.

No source code audit, actual Figma design or application implementation is implied by this document. Codex must inspect the existing repository, preserve compatible features, and test before declaring completion.

**Next:** `10-PROJECT-SCENE-MANAGEMENT.md`.
