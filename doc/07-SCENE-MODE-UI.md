# Canopy Studio — 07: Scene Mode UI

**Status:** Implementation specification; approved workspace direction with proposed workflow details.  
**Audience:** Codex, frontend engineers, UI/UX designers and QA.  
**Dependencies:** `01-TECH-STACK.md`, `02-SYSTEM-ARCHITECTURE.md`, `03-DATA-MODELS.md`, `04-STATE-AND-PERSISTENCE.md`, `05-DESIGN-SYSTEM.md`, `06-STUDIO-WORKSPACE-UI.md`.  
**Related planned specifications:** `08-DESIGN-MODE-UI.md`, `09-PROPERTY-PANEL-SYSTEM.md`, `10-PROJECT-SCENE-MANAGEMENT.md` through `38-IMPLEMENTATION-ROADMAP.md` as applicable.

## 1. Objective and scope

Scene Mode is the single lesson authoring workspace. A creator can compose a static scene, make a narrated video, animate characters, introduce an interactive question, provide feedback, update a score and continue playback without changing the main editor mode. It combines the precision of a professional video editor with approachable no-code lesson authoring. The interface is designed for adult creators; the lesson artwork, not the editor chrome, may be playful.

This document owns Scene Mode screen composition, contextual UI, authoring journeys, selection transitions, affordances and observable UI behaviour. It does not introduce new canonical data entities or redefine the action scheduler, geometry, validation or storage algorithms. Documents 01–06 remain the shared foundation; detailed feature documents own the individual domain rules.

### Non-negotiable requirements

- Exactly two main modes: Scene and Design. Video and interaction are not tabs, separate modes or competing editors.
- One left navigation rail, one active contextual panel and a large editing column. No permanent right-hand inspector.
- A scene has one Scene Timeline. A selected object has an Object Timeline shown in the same bottom region.
- An object with multiple motions or appearance effects remains a single visual object clip in the main timeline.
- A scene backdrop is a scene property, not a mandatory video track.
- Character artwork and poses are editable in Design Mode; reusable pose-sequence animations are created and applied in Scene Mode.
- Properties are visual-first: direct manipulation, thumbnails, compact numeric controls, segmented presets, sliders, inline action rows and contextual popovers. No long administrative forms.
- All editing views operate on the canonical document through validated commands. No duplicate stores or runtime engines.
- Preview and Test Interaction use isolated runtime state. They must never modify authored score defaults, pose artwork, object positions or other project content merely through playback.
- Preserve existing functional editor behaviour; inspect the repository before changing architecture.

## 2. Approved screen layout

```text
┌───────────────────────────────────────────────────────────────────────────────┐
│ Canopy / The Number Workshop / Saved locally    Scene | Design    Undo Export Preview │
├────────┬──────────────────────┬──────────────────────────────────────────────┤
│ Scenes │ Active left panel    │ Scene breadcrumb + contextual canvas tools │
│ Layers │ Header / search      ├──────────────────────────────────────────────┤
│ Assets │                      │                                              │
│ Activity  Scrollable content  │             Large lesson canvas              │
│ Data   │                      │                                              │
│ Props  │                      │             16:9 example artboard             │
│ Mapping│                      ├──────────────────────────────────────────────┤
│        │                      │ Fit / zoom / guides / playback status        │
│        │                      ├──────────────────────────────────────────────┤
│        │                      │ Interaction States (only when relevant)     │
│        │                      ├──────────────────────────────────────────────┤
│        │                      │ Scene Timeline or Object Timeline            │
└────────┴──────────────────────┴──────────────────────────────────────────────┘
```

Use document 06's shell layout. The timeline spans the editing column, not the navigation rail or left inspector. The left panel remains usable when editing clips and keyframes. Canvas height changes with timeline resizing and optional feedback-strip expansion; artboard geometry never changes as a result.

| Region | Default reference | Behaviour |
|---|---|---|
| Application bar | 52 px | Shared project actions and mode switching |
| Navigation rail | 52 px | Icon-first navigation; accessible labels |
| Left contextual panel | 320 px | Resizable 280–420 px; collapsible |
| Contextual toolbar | 40 px | Active tool and selection-aware commands |
| Editing viewport | Remaining space | Independent pan, zoom, fit and artboard |
| Timeline | 25–30% editing height | Resizable; typical desktop starting height 240–320 px |
| Track row | 36 px | Adjustable using shared timeline component |
| Interaction States | Content-dependent | Compact, collapsible, horizontal overflow |

These are shared defaults, not additional hard-coded tokens. Use the palette, Inter typography, spacing, icon sizes, focus and component styles in document 05. Design reference sizes: 1920×1080 and 2560×1600; verify 1440×900, 1280×720 and 1024×768. At constrained widths, collapse or temporarily overlay the left panel rather than add a right panel or shrink all text. Preserve an accessible timeline restore affordance. No body-level horizontal scrolling.

## 3. Screen contexts and navigation

Scene Mode has a persistent workspace shell with contextual content. Do not implement these contexts as different application routes or modes.

| Context | Canvas | Left panel when explicitly opened | Bottom region |
|---|---|---|---|
| Scene composition | Authored scene at current time | Scenes, Layers or scene Properties | Scene Timeline |
| Object editing | Selection bounds and tool overlays | Object Properties | Scene Timeline |
| Motion editing | Motion guide or isolated action preview | Focused motion editor | Scene or Object Timeline |
| Character animation authoring | Character preview in contextual editor | Animations / Create Animation | Existing timeline retained |
| Audio editing | Scene visual content unchanged | Audio clip Properties | Scene Timeline |
| Activity editing | Role markers, direct editing and contextual toolbar | Activity Properties | Interaction States + Scene Timeline |
| Mapping | Expanded rule graph when requested | Mapping summary or node inspector | Existing timeline collapsed/retained by preference |
| Test Interaction | Isolated learner-facing runtime | Test controls or debugger | Authored timeline not editable during test |
| Full preview | Learner-facing scene, no authoring overlays | Preview controls only | Runtime playback controls, not authoring tracks |

The active left panel and the selected entity are separate concepts. Clicking an object updates selection but does not forcibly switch a creator away from Assets or Layers. Explicit Edit Motion, Edit Activity, Open Properties and Edit Audio commands open Properties with the relevant contextual entity. Selection remains synchronized through canvas, Layers and timeline. Switching panels does not reset the playhead, draft, history or authored values.

If a selected entity is deleted or becomes invalid after undo, clear or resolve selection via stable IDs. Never keep editing a stale component-local object. When a contextual editor closes, restore its parent inspector and initiating focus where valid.

## 4. Application bar and global actions

The shared top bar displays the Canopy logo, project name, genuine save status, centered Scene | Design switcher, undo, redo, settings, Export and primary Preview. Follow document 06 for exact placement and overflow.

Project title supports inline rename; Enter commits, Escape cancels. The save label reflects actual repository status: Unsaved changes, Saving, Saved locally, Couldn't save or recovered draft. Failure opens a compact recovery action, not a fake success toast. Undo/redo availability comes from the command history. Use tooltips showing the actual undoable operation when feasible.

Project settings expose artboard size, aspect ratio, frame rate, language and applicable project settings in a focused popover/dialog. Changes with potential destructive consequences show an impact summary and explicit confirmation. Export opens export options; it never changes the active main mode. Preview opens a frozen authored revision in the shared runtime. Uncommitted gestures should be committed or cancelled before creating a preview snapshot.

Switch to Design with a selected character, object or backdrop to edit its artwork in isolation. With no artwork selected, offer Character, Object and Background creation. Audio clips, activities, multi-selection and other non-artwork selections must not be silently interpreted as a character asset: offer an explicit eligible artwork choice or blank creation. Preserve Scene context for Apply & Return per documents 04 and 06.

## 5. Scenes panel

Use a compact vertical thumbnail list, not large dashboard cards. Header: Scenes, add button and overflow. Each row shows thumbnail, editable name, ordinal position and effective duration; optionally indicate configured interactive content with a restrained icon and accessible label.

```text
Scenes                         +  ···
[thumbnail] 01 Introduction     00:08
[thumbnail] 02 Count the apples 00:12  selected
[thumbnail] 03 Well done         00:05
+ Add scene
```

Operations: add, select, rename, duplicate, reorder, delete, change backdrop and scene settings. Use keyboard-accessible reorder actions in addition to drag-and-drop. Duplicating a scene creates independent scene-instance data with remapped internal references, retaining shared reusable asset references. Exact copy/reference behaviour belongs to document 10 and model contracts.

Selecting another scene loads its own objects, tracks, activities and duration. Save scene-specific zoom/scroll preferences when practical, but never carry over stale selected IDs. End any active canvas gesture first. An active runtime preview requires a deliberate exit or restart; switching authored scenes must not mutate an already running student session.

Deletion reports affected incoming navigation rules and offers explicit repair, cancellation or an approved removal operation. Do not silently redirect branch destinations. Empty project state offers Add Scene; whether the final scene can be removed is governed by the project domain policy.

## 6. Layers panel and composition

Use a nested tree with compact rows, small type/thumbnail icons, indentation, expand/collapse, lock, editor visibility and contextual overflow. Show the backdrop as a distinct scene-level entry, not a normal visual object clip.

```text
Layers                         +  ···
Scene backdrop                       eye
▾ Question card                      eye lock
    Heading                          T
    Apple 01                         image
    Apple 02                         image
    Answer button                    group
  Hen 01                             character
  Basket                             image
```

Support selection, multi-selection, rename, group, ungroup, duplicate, delete, reorder and deliberate nested editing. Contextual menu includes Bring Forward, Send Backward, Bring to Front, Send to Back and Edit in Design where applicable. Respect authoritative layer ordering and visual track stacking policy from the domain model: cross-track reorder must update the correct canonical relationship, not only change tree order. If an operation is incompatible with track/group constraints, explain why and offer a valid alternative.

Lock and hide controls must communicate their scope. Editor-only hiding and locking do not automatically change runtime visibility or student interaction permissions. Authored visibility is configured through object properties, lifetime and appearance actions. Do not conflate disabled activity input with editor lock. Child nodes under a hidden/locked parent reflect inherited editor restrictions.

Selecting a tree row highlights the same object on canvas and timeline. Objects outside the current playhead lifetime remain discoverable in Layers; provide a clear Jump to clip affordance instead of moving the playhead automatically. A selected hidden object shows its state rather than a misleading editable bounding box. Tree expansion is editor state, not project data.

## 7. Assets panel and library workflow

Use a search field, compact category filters and a responsive thumbnail grid. Categories: Characters, Objects/Props, Backgrounds, Images, Video, Audio and reusable templates where supported. Show preset/custom origin only when useful. Upload is a clear action; drag-and-drop is supported with keyboard and click alternatives.

Character tiles show artwork thumbnail and name. Audio tiles show an audio icon/waveform summary and preview. Video tiles show a poster and duration when known. Do not autoplay every tile. Stop or dispose previews when changing assets, leaving the panel or entering lesson playback.

### Adding an asset

1. Select or drag a library tile onto the canvas or supported timeline track.
2. Use a placement preview with valid coordinates and track compatibility feedback.
3. On commit, create the correct scene instance/clip referencing the existing asset; never duplicate source media bytes unnecessarily.
4. Select the new instance and display handles; leave Assets open unless the creator explicitly opens Properties.
5. Make its authored lifetime visible in the Scene Timeline using the domain-defined placement policy.

Backdrop application changes the scene background rather than inserting a visual object track. Audio placement creates an audio clip on a compatible A track; video creates a supported visual media clip. Provide clear placement errors and Undo for successful imports/placements. Imported assets must be validated, sanitized where appropriate and saved by the repository before claiming persistence. Failed or unsupported uploads show actionable feedback.

Library options: preview, rename, duplicate metadata where appropriate, edit artwork, replace and delete with dependency checks. Clarify whether replacement affects all referencing instances or a selected instance. Preserve stable asset IDs according to the model contract; do not silently modify shared artwork. Use document 12 for detailed asset lifecycle and formats.

## 8. Canvas and viewport UI

The central editing surface displays authored artboard content at the current preview time, with a dark surround independent of lesson colors. Default fixture: The Number Workshop, a 16:9 educational scene with a hen, individual apples, basket, garden backdrop and editable text. Use reusable fixture data and licensed or original artwork, not hard-coded screenshots.

### Canvas toolbar

| Tool | Shortcut proposal | Visual interaction |
|---|---|---|
| Selection | V | Select, move, resize, rotate, marquee |
| Direct selection | A | Select nested scene elements within a group |
| Text | T | Create and edit text directly |
| Shape | U | Open compact shape palette; drag to create |
| Line/Arrow | L | Draw and adjust endpoints |
| Crop | C | Non-destructive crop of supported images/media |
| Hand | H / Space temporarily | Pan viewport |
| Zoom | Z | Zoom around pointer or selected region |

These are Scene Mode tools, not the advanced vector editor. Direct selection does not edit individual SVG Bézier anchors. Pen, node editing, Pathfinder, scissors and advanced drawing operations belong to Design Mode. Keyboard shortcuts must not trigger while typing or editing a numeric input; reconcile existing shortcuts before adoption.

The toolbar exposes active tool state and contextual commands: group/ungroup, align, distribute, flip, duplicate, edit artwork and crop. Use icon groups and tooltips; overflow less frequent actions. Do not show every command for every selection. Provide an accessible menu alternative.

### Viewport controls

Fit, zoom percentage, zoom in/out, pan, artboard dimensions, guides, grid and focus-canvas. Playback controls show Play/Pause, current time, total duration and scene navigation where relevant. Avoid duplicate competing transport controls: timeline and canvas controls read the same runtime transport. Zoom and pan affect only the editor viewport. Canvas zoom is independent of timeline zoom.

Use one coordinate adapter for screen-to-artboard and local-object transformations, hit testing, selection bounds, motion paths and activity overlays. Device pixel ratio is rendering detail, not authored resolution. Preserve aspect ratio and meaningful focal point during panel resize. Clip or indicate content outside artboard bounds according to editor policy; do not silently change object geometry.

## 9. Direct object editing tools

### Selection and transforms

Single click selects; modifier-click and marquee select multiple objects. Show thin purple bounding boxes, accessible resize handles and rotation affordance. Drag uses smart guides and snapping; Shift or other documented modifiers constrain proportions or axes. Commit one undoable operation per completed gesture. Escape cancels an active gesture. Respect locked objects and groups. Contextual numeric editing remains available for precision and keyboard-only use.

Multi-selection exposes common compatible transform controls and mixed property indicators. Group editing enters an explicit group context with breadcrumb and exit. Moving a group preserves child-relative transforms. Grouping can produce a single eligible activity target without flattening or losing children. Avoid accidental selection of a group child during normal click; use direct selection or enter-group command.

### Text

Click or drag with Text tool to create text, double-click to edit existing text. Provide a compact typography toolbar/inspector: font, size, weight, emphasis, alignment, color, line height, letter spacing and applicable background/outline/shadow. Use a searchable font picker with previews and script-aware fallbacks. Support Tamil and other Unicode text with composition-safe input handling; Enter behaviour depends on single-line/multiline context. Text editing must not accidentally run global shortcuts. Canvas text editing, property controls and runtime display share one authored content model. Dynamic text bindings are clearly identified; editing static text must not silently remove a binding.

### Shapes and lines

Shape palette contains Rectangle, Rounded Rectangle, Ellipse, Triangle, Polygon, Star, Line and Arrow. Show visual shape icons. Drag creation and preset sizing use actual geometry; fill, stroke, corner radius and applicable polygon/star parameters appear contextually. Lines/arrows expose endpoint and stroke settings. Advanced path operations stay in Design Mode. Do not introduce unsupported shape tools as functional controls.

### Images and video

Provide Crop, Replace, Fit/Fill, Flip, rotation, opacity and supported simple masking/appearance adjustments. Crop mode shows the frame, source bounds and crop handles; Apply/Cancel clearly commits or discards. Source media is not destructively altered. Replace preserves intended frame/transform and exposes source-scope choice. Video media supports preview/trim controls via the timeline and contextual inspector; unsupported decode formats produce a useful error instead of an empty rectangle.

### Alignment, grouping and layer operations

When multiple objects are selected, show alignment and distribution controls: left/center/right, top/middle/bottom, distribute horizontal/vertical and equal size where valid. Use a reference selector only when necessary (selection/artboard/key object). Show tooltip explanations. Operations are atomic commands and must preserve references to affected scene objects. Duplicate, copy/paste, delete, group/ungroup and layer ordering should be accessible via context menu and shortcuts. Do not copy actions or activity references in ways that point accidentally to the original scene; use model-defined remapping.

## 10. Contextual Properties panel

Properties is a left-panel destination, not a permanently open second inspector. Its header identifies the selected entity with thumbnail/icon, editable name, type and an overflow menu. Show only applicable sections, in a stable ordering that does not jump unexpectedly as values change.

```text
Properties                         ···
[thumbnail] Hen 01 · Character
──────────────────────────────────────
Position & Size                     ▾
 X 24%        Y 56%
 W 128        H 128            [lock]
 Rotation 0°       [flip H] [flip V]
Appearance                          ▸
Fill                                +
Stroke                              +
Effects                             +
Poses                               ▸
Animations                          +
Motion                              +
  [move] Move      0.00–2.00s      ···
Appearance Actions                  +
```

This is an illustrative section arrangement. Use applicability registry; do not expose fill/stroke on assets whose renderer cannot edit those properties. Pose and Animations sections are character-specific. For a text object show Typography; image/video shows media controls; group shows compatible group controls. No selection exposes scene name, background and scene settings. Audio clip selection exposes audio inspector; activity selection exposes activity inspector; action row selection opens a focused editor in the same panel.

Use 12–16 px horizontal padding and compact paired fields where readable. Use dividers rather than stacking large decorative cards. Plus means add an entry, chevron expands/collapses, ellipsis opens secondary actions. A section that supports add and expand needs separate affordances. Values should have explicit units, labels and reset where applicable. Show mixed values, inherited state, unsupported and validation errors accurately.

**Mandatory visual-first standard:** direct canvas manipulation is preferred for destination, target and placement; visual arrows for direction; angle presets and numeric scrubbing for rotation; segmented speed choices; swatches and color pickers; thumbnail pose selection; easing curve presets; mini timeline for timing; compact inline action summaries. Dropdowns are allowed for longer choices and precise values. Hide advanced controls behind deliberate expansion. Do not generate inspector fields automatically from all TypeScript keys. Document 09 owns detailed section contracts.

## 11. Character poses and reusable animation workflow

Character instance Properties includes Poses and Animations as distinct sections within the approved inspector, not additional main modes. Poses shows thumbnails, names, selected/default state and Upload Poses. Editing the actual pose paths opens Design Mode. Changing the instance's authored starting pose does not silently change the shared character default for all scenes.

Animations displays character identity, animation count, search, All / Presets / Custom filtering and compact rows. Each row shows name, pose count, preset/custom origin, preview play/stop and options. Presets can be previewed and duplicated; protect originals. Custom entries support edit, rename, duplicate and delete subject to dependency validation. Empty state: Create Animation.

### Create Animation contextual editor

Open a focused editor in the same left panel, with back navigation, the selected character identity and a clear Create/Save action. Keep the scene canvas and timeline context intact. Use an expanded popover or focused dialog only if the available width cannot support accessible sequence editing; do not introduce a permanent right panel.

```text
‹ Animations                 Create Animation
[character thumbnail] Hen
Name     Walk
Available poses                  Upload +
[Idle] [Walk 01] [Walk 02] [Walk 03]
Pose sequence                       Clear
[1: Walk 01] → [2: Walk 02] → [3: Walk 03]
Speed           Slow | Normal | Fast
[Character preview]
[Previous] [Play/Pause] [Next]    1 / 3  Loop
Cancel                            Create
```

Available poses append to the sequence on selection. Allow duplicates in sequence, drag/keyboard reorder and remove individual entries without deleting assets. Upload one or more supported SVG/PNG/WebP poses; validate, persist and add to the same character's pose collection. Upload does not automatically create an animation. At least two pose entries and a valid name are required; warn if all entries are identical. Speed controls pose switching rate, not scene duration. Loop by default. Do not introduce Duration, Kind, Repeat Count or Playback Mode fields into this editor. Preview may show read-only cycle information. Preserve registration point and artwork coordinate consistency across poses. Cancel warns about unsaved sequence edits; already committed reusable pose uploads are governed by asset persistence, not silently removed.

Creating an animation asset does not automatically apply it to a scene. Provide an explicit Apply Animation operation that references the reusable animation from the selected instance's action list and sets its timing through the shared timeline. Preview of an animation asset changes appearance only, not scene position. Combining Walk with Move is an explicit scene action configuration. Detailed sequence logic belongs to document 14.

## 12. Motion and Appearance Actions UI

Motion and Appearance Actions are categorized sections in the same contextual inspector. They use the same action registry, action row, timing controls and execution contracts. Clicking plus opens a compact searchable visual menu with names, icons and short descriptions. Show only actions applicable to the current selection. No duplicate Motion versus Appearance engine or second authored action list.

Motion options: Move (including eased glide), Rotate, Bounce, Shake, Scale, Flip, Return to Position, Move Along Path. Appearance options: Show, Hide, Highlight, Change Color, Change Opacity, Change Image, Change Pose, Change Text. Reusable character animation application uses the shared action infrastructure as well. Do not reintroduce Glide as a separate authoring action without an approved change to the master architecture.

Each applied entry shows name, enabled state, compact configuration summary, timing (instant timestamp or range), edit affordance and overflow. Support duplicate, reorder and delete when meaningful; reorder must respect runtime action ordering and explain conflicts where needed. Disabled entries remain authored but not executed. Selecting a row opens a focused editor with breadcrumb back to the object. Add action opens a picker, then a contextual editor; avoid dumping all action forms simultaneously. Do not create duplicate default actions from repeated clicks or cancelled creation.

| Action | Primary visual interaction | Compact controls |
|---|---|---|
| Move | Pick destination on canvas, preview path | Destination type, X/Y, easing, optional character animation |
| Rotate | Angle arc or rotation handle | By/To, presets/custom angle, direction, easing |
| Bounce | Small trajectory preview | Direction icon group, height/distance slider, speed segments, squash/stretch |
| Shake | Small direction preview | Applicable amplitude, speed and direction controls |
| Scale | Visual resize preview | Relative/target scale, aspect lock, easing |
| Flip | Horizontal/vertical icons | Axis and supported timing |
| Return to Position | Preview destination | Applicable initial/reference position and easing |
| Move Along Path | Select or author path on canvas | Path reference, supported orientation and easing |
| Show / Hide | Transition thumbnails | Transition, direction/easing when applicable |
| Highlight | Outline/glow style preview | Style, color, applicable strength and timing |
| Change Color / Opacity | Swatch or slider | Target value, transition where supported |
| Change Image / Pose | Asset or pose thumbnails | Replacement reference, supported transition |
| Change Text | Inline content editing | Replacement text, supported transition |

The table describes UI patterns, not new domain fields. Exact controls, ranges, defaults and applicability are owned by documents 17–18 and existing validated contracts. Do not imply unsupported interpolation or effects through a decorative preview.

### Example: Bounce focused editor

```text
‹ Motion                         Bounce  ···
Apple 01                        [Preview]
       trajectory visualization
Direction              [↑] [↓] [↔]
Height                  ━━━●━━━━  25%
Speed                   Slow | Normal | Fast
Squash & Stretch                     [on]
Timing                         0.00 – 2.00s
        [==== Bounce ====]      mini timeline
Advanced                              ▸
```

A preview must use the real action evaluator or an explicitly illustrative non-authoring demo. Speed/direction/height edits should update the isolated preview accurately. Timing is authored once using the applicable object-local range or instant timestamp. Mini timeline, inspector and Object Timeline edit the same action entity. No independent editable duration; derived duration can be displayed read-only. Event-triggered actions use event-relative timing where supported, not arbitrary object-local timestamps. Follow shared timing contracts. Do not add redundant target selectors when the object context already supplies the target; interaction action cards may require a distinct target picker.

## 13. Timeline authoring workspace

Use the same TimelineShell for Scene and Object Timeline. The timeline is always a bottom editing region in Scene Mode, resizable or collapsible without modifying authored time. Header: breadcrumb, play/pause, timecode, duration, zoom and relevant commands. Toolbar: Select, Trim, Split, Snap, Marker, Add Track and Hand/Pan. Track selection and additional advanced tools may appear in overflow. Ripple, Slip and Slide are later capabilities; do not expose working-looking controls until supported.

### Scene Timeline

```text
Scene 02 / Timeline             00:04.000   [Play] [− zoom +]
[Select] [Split] [Trim] [Snap] [Marker] [+ Track]
Track controls     0s       2s       4s       6s       8s     12s
V3 Apples          |    [Apple 01 fx] [Apple 02 fx] ...       |
V2 Basket          | [Basket                                ]|
V1 Hen             | [Hen 01 fx                             ]|
I1 Activity        |                  [Counting activity    ]|
A1 Narration       | [~~~~~~~~~~~~~~]                        |
A2 Music           | [~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~]|
```

Track categories V/I/A are dynamic, grouped in that order. Visual track rows use purple clips, interactive amber, audio teal per document 05. Clips show readable labels, thumbnails where useful, handles, selected/disabled/locked state, and FX indicator for applied object-level actions. Audio shows waveform where available. Track header and row scroll remain synchronized. Sticky ruler/track headers must not cover active handles or focus indicators. Provide an accessible keyboard alternative to drag, trim, split and reorder.

Visual object clips represent object lifetimes, not individual motions. A group uses the canonical group/clip policy from the timeline model, not additional duplicate track records. Background is scene-level. Activity clips represent configured activation windows/triggers; interactive completion may wait for learner input rather than treating clip width as a guaranteed learner response time. Audio clips represent source and scene ranges; resizing must not silently change speed. Track lock, editor visibility, authored enabled state and audio mute/solo are distinct concepts. Show tooltips with actual scope.

Single-click clip selects without automatically seeking; ruler click and explicit seek commands change playhead. Double-click visual clip or Open Object Timeline switches the same bottom panel to the selected object's internal timeline. Moving a visual clip changes scene placement, not local effect times. Trimming restricts visible lifetime while preserving existing out-of-range effects according to document 15; indicate affected effects rather than silently deleting them. Timeline and properties use one duration calculator. Snap guides use shared time conversion and domain boundaries.

### Object Timeline

```text
Scene 02  /  Hen 01                  Local time 00:01.200
Object lifetime     0s       1s       2s       3s       4s
Move                 [===========]
  Position X        ◇           ◇
Rotate                         [==========]
Animation: Walk     [=================================]
Highlight                                 [======]
```

Show only selected object's authored motion, appearance and character animation ranges, applicable keyframes and instant action markers. Expand property channels; use diamond keyframes and clear selected state. Scene/local time labels must be explicit. The same playhead is converted using object placement. Returning to Scene Timeline restores its scroll/zoom and relevant selection. Track changes, keyframes and timing changes are validated commands; do not store independent mini-timeline data. Audio clip automation remains within supported audio editing context. Detailed algorithms, track stacking, frame conversion and duration constraints belong to document 15.

## 14. Audio and narration editing UI

Normal audio is edited as timeline clips, not mandatory Play Sound actions. Asset Library Audio contains music, effects, narration, voices, imported/generated/recorded audio where supported. Provide preview, search, category filters and upload. Text-to-audio and recording open focused editors with clear provider/permission/error states. Mock generation must be visibly labelled as mock, not claim real speech synthesis or processing.

Selecting an A-track clip exposes audio inspector sections: source identity and waveform, volume, playback, transitions, timing, supported audio effects and advanced controls. Use volume slider plus numeric edit, mute toggle, fade handles, curve presets, source trim readouts and volume keyframes. Effects use Add Effect menu, then compact configurable rows. Avoid one long settings form. Replace audio is non-destructive and respects source bounds. Advanced effects may be progressively implemented; unsupported controls are omitted or explicitly unavailable.

Audio timeline waveform, fade handles and inspector edit the same canonical clip settings. Trimming changes source/scene ranges without silently changing playback speed. Stop audition when selection/context changes or learner playback begins; handle browser audio unlock and permission errors with a user-initiated control. Interactive sound actions are configured in activity feedback or Mapping through the shared Action engine, not by duplicating an unrelated normal audio clip. Document 19 owns media capabilities, scheduling and effects.

## 15. Activity Library and visual setup

Activities is a left navigation destination, not a primary mode. Display compact visual templates with icons, short examples and category/search filters. All 12 types are discoverable; features not implemented must be clearly unavailable rather than silently acting as fake demos. Each type may expose multiple template configurations of the same engine.

| Activity | Visual setup interaction | Common inspector emphasis |
|---|---|---|
| Tap / Click | Select existing objects, mark roles | Selection, validation, actions, completion |
| Multiple Choice | Create question/options or reference existing objects | Correct answers, shuffle, submit |
| Drag & Drop | Pick draggable objects and targets, visualize assignments | Snap, capacity, return, placement rules |
| Match the Pairs | Draw creator-only connections between source and target | Pair mapping, connection style, validation |
| Arrange in Order | Arrange correct sequence directly on canvas | Order, shuffle, layout, submit |
| Fill in the Blanks | Place input fields or word-bank elements | Accepted answers, normalization, input type |
| Counting | Pick eligible objects, position counter | Count method, target quantity, duplicate policy |
| Drawing / Tracing | Draw or select reference path and drawing region | Stroke order, brush, tolerance, completion |
| Coloring | Select colorable regions and palette | Expected colors, fill mode, completion |
| Voice Answer | Position microphone and question elements | Language, accepted answers, retry, alternative input |
| Puzzle | Select pieces and target placements | Rotation, snapping, shuffle, completion |
| Interactive Story | Select choice objects and destination scenes | Conditions, branching, progress |

Coloring, Puzzle and Interactive Story controls are provisional until their dedicated specifications are approved. Do not implement detailed algorithms solely from this table. Voice recognition availability varies by browser/provider; pronunciation assessment is distinct from ordinary speech recognition. Provide a text/other accessible fallback and avoid retaining children's audio by default without explicit approved privacy policy.

### Common creation workflow

Choose a template or blank activity; show concise instructions in the left panel and direct role assignment on canvas. Reuse existing objects by stable ID; ready-made templates may create new objects through explicit commands. Display selection count and role indicators, and provide confirm/cancel. A floating toolbar supports applicable role operations (mark correct, mark incorrect, add target, assign sequence, connect pairs, add input). Confirm creates/updates the activity and its canonical activation reference. Do not leave partially created objects or action records after cancellation; use the shared transaction policy.

Activity editing opens a contextual inspector with key controls first: participants, selection/input, validation, completion and test. Advanced settings stay collapsed. Use object thumbnail chips, canvas pickers, visual previews and compact segments. Do not repeat full generic feedback and score forms in every activity. All types share Interaction States, Add Action, Data bindings, Test Interaction and Mapping. The activity engine owns built-in counters, attempts, correctness and completion. Detailed lifecycle and validators belong to documents 22–34.

## 16. Interaction States and feedback authoring

Show a compact horizontal strip above the timeline only when an activity with feedback states is being edited. Common states: Before, Correct, Incorrect, Hint and Completed; the registry may provide other applicable states (e.g. listening/processing for voice or ungraded submission). Each tile has label, small meaningful thumbnail and subtle configured indicator. Selected state is purple. Scroll horizontally; support collapse and keyboard navigation. Do not permanently consume canvas height for irrelevant states.

Selecting a state previews authored feedback context and opens its configured actions within the left inspector. Merely selecting a state does not execute permanent data writes, consume a real attempt or mutate base artwork. State preview and runtime Test Interaction are distinct. Provide a clear Preview State or Test Interaction control for deliberate simulation. If a thumbnail cannot be generated, use a meaningful icon and label, not fake feedback.

### Shared Add Action menu

Categories: Motion, Appearance, Character Animation, Audio, Activity, Data and Navigation. Filter by event, target and capability. A selected action opens its compact configuration editor; target is picked on canvas or from thumbnail/list where required. Show action summary, enable, reorder, duplicate and delete. Support conditional action groups through the existing rule model. Use the same registry as object action authoring, with context-specific timing and eligibility. Do not copy action definitions into separate storyboard and Mapping stores.

Example Correct state: Highlight selected apple; Play celebration sound; Play Hen Dance; Increase Score by 10; Complete Activity and continue. Incorrect state: Shake selected object; Play retry voice; allow retry. The common engine handles execution order, parallel/sequential rules, repeated scoring prevention and completion. The UI must not silently award points twice by adding a built-in increment plus an identical explicit action; clarify scoring policy and warn about conflicting configuration.

## 17. Data panel and score authoring

Data panel is a compact management surface, not a separate mode or spreadsheet. Sections: Variables, Lists, Built-in Data, Timers and Dynamic Displays. Rows show type icon, name, initial value and scope; when testing, show live runtime value with clear Test label distinct from initial value. Search and plus actions are contextual. Built-in data is read-only unless the domain explicitly supports mutation. Deletion checks references across actions, bindings and conditions.

Create Variable opens a compact editor with Name, Type (Number/Text/Boolean), initial value and scope (Project/Scene/Activity). Use appropriate input and collapse optional limits. Scope changes must validate references. Create dynamic display by choosing a visual template (score, counter, text, progress, stars, lives, supported list display), bind to data and place on canvas. Display is a scene object with authored styling and lifetime; visibility does not stop data updates. Use a small binding badge and open source action.

To award points: select activity → Correct state → Add Action → Data → Modify Variable → choose Score → Increase → 10. Use sentence-like controls (Increase [Score] by [10]) rather than a multi-page form. In test, runtime Score changes and bound display updates; on exit authored initial value remains unchanged. Prevent duplicate awards according to shared policy. Document 20 owns variables, lists, conditions, timers and expression semantics.

## 18. Mapping workspace

Mapping rail item opens compact rule summaries relevant to the scene or selected activity. Show trigger, conditions, action count, target and validation status. Open Mapping expands the graph into the main editing column while preserving the shared shell and left panel. Do not squeeze a full graph next to an unusably small canvas. Breadcrumb or Close Mapping returns to previous canvas context, selected IDs, zoom and relevant timeline state.

Use visual nodes for events, condition branches, action sequences and navigation. Canvas selection and action cards are the default simple authoring experience; Mapping is for advanced logic, not mandatory for every question. Node inspector uses contextual controls, not raw code or JSON. Creating/editing a node updates canonical rule/action definitions; node coordinates and viewport preferences are separate layout metadata. Graph and list views must agree. Detect dangling references and unsupported/cyclic rules according to engine policy, with clear repair actions. Do not allow a second independent runtime graph. Document 21 owns graph semantics and event execution.

## 19. Preview, Test Interaction and debugging

Top Preview launches the same shared lesson runtime used by the final player. Scene transport may preview authored timeline at current time; full Preview can start from configured entry/current scene as explicitly labelled. Test Interaction starts isolated runtime state for the selected activity. Make the context visible, with Play/Pause, Reset, Exit and relevant navigation. No editor-only guides, correct answer markers, layer handles or authoring reference paths may appear in learner preview or export, except deliberately authored learner-facing content.

Do not let learner input mutate authored project state or undo history. Exit restores valid editor context and disposes runtime audio, listeners, timers, media and resources. Seeking is deterministic for time-based visual state; interactive replay policies must follow runtime contract rather than inventing learner answers. Pausing for input must preserve correct feedback and audio scheduling. Show loading, unsupported format, missing reference and permission states honestly.

Provide an optional compact debugger through test context/Mapping or overflow: active activity, current time, live variables, attempts, event trace, validation outcome, action execution status and warnings. Use actual runtime events, not fabricated logs. Allow reset; avoid retaining sensitive learner responses or microphone recordings in debug logs. Debugger is not a new primary mode or persistent right panel. Document 35 owns runtime semantics.

## 20. Component composition and implementation

Reuse the existing component inventory and registry APIs rather than creating a competing shell. Suggested components (names are proposals; inspect repository before implementation):

```text
StudioShell (shared)
└── SceneWorkspace
    ├── WorkspaceNavigationRail (shared)
    ├── ContextualPanelHost (shared)
    │   ├── SceneListPanel / LayerTreePanel / AssetLibraryPanel
    │   ├── ActivityLibraryPanel / DataPanel / MappingSummaryPanel
    │   └── PropertyInspector (shared registry)
    │       ├── Object / Audio / Activity sections
    │       └── FocusedActionEditor / CharacterAnimationEditor
    └── EditingColumn
        ├── ContextualToolbar
        ├── SceneViewport OR ExpandedMappingSurface
        ├── ViewportControls
        ├── InteractionStatesStrip (contextual)
        └── TimelineShell
            ├── SceneTimelineView OR ObjectTimelineView
            └── Shared track/ruler/clip/keyframe controls
```

React components render selectors and issue commands; domain engines calculate geometry, time, validation and playback. Reuse document 03 IDs, schemas and discriminated unions. Do not introduce UI-local copies of persisted properties. Keep selected IDs and active panel independent. Use temporary gesture drafts for continuous drag/slider input; validate and commit one transaction on release/confirmation. Derived labels and duration calculations come from shared selectors. Repository saves authored revisions; workspace resizing is preference state; preview scores belong to runtime state.

Use React + TypeScript, SCSS, BEM, semantic design tokens, accessible primitives and mock services with IndexedDB persistence. No inline application styling. Dynamic renderer geometry (e.g. canvas drawing, SVG geometry, transforms through renderer API) is not a substitute for stylesheet-based application styling. Use approved mechanisms for dynamic layout values, not hard-coded per-panel styles. Do not install redundant renderers or drag libraries without compatibility proof from document 01.

Suggested BEM blocks: `scene-workspace`, `scene-list`, `layer-tree`, `asset-library`, `scene-viewport`, `contextual-toolbar`, `interaction-states`, `property-inspector`, `timeline-shell`. Prefer shared controls such as NumericInput, ColorPicker, AssetPicker, PosePicker, TimingControl, ActionRow and ObjectPicker. Implement loading, empty, disabled, error, hover, focus and selected states from document 05. Ensure all actual buttons, menu entries and keyboard shortcuts have meaningful behavior or explicit unavailability.

## 21. Reference screen set for Figma / Stitch and browser review

All frames use the approved shell and same design tokens. Do not generate independent visual themes or duplicate application navigation for each frame. The following are design deliverables, not actual Figma files included with this Markdown.

| Frame | Visible context | Key approval question |
|---|---|---|
| Scene / composition | Scenes panel, hen lesson canvas, multitrack timeline | Is the canvas large and scene navigation clear? |
| Scene / object properties | Apple selected, left inspector, canvas handles | Do properties feel compact and professional? |
| Scene / character animation | Hen, poses/animations, focused creation editor | Is sequence creation intuitive within the left panel? |
| Scene / motion | Bounce editor, trajectory, mini timeline | Are controls attractive and understandable without a long form? |
| Scene / object timeline | Hen internal effects and keyframes | Is local timing clearly distinct from scene time? |
| Scene / audio | Selected narration, waveform and volume/fade controls | Is audio editing discoverable without a separate mode? |
| Scene / interaction | Tap/Click or Counting, role markers, states strip | Does interaction authoring preserve workspace consistency? |
| Scene / data | Score variable, bound display, correct-state action | Can creator configure scoring visually? |
| Scene / Mapping | Expanded rule graph, left rule inspector | Is advanced logic optional and navigable? |
| Scene / constrained desktop | Collapsed panel or timeline, usable canvas | Does responsive layout preserve core controls? |
| Scene / test | Learner preview with clear exit/reset | Are editor and runtime visibly distinct? |

Use real component variants and Auto Layout for design references. Keep lesson mock content consistent across frames; prefer original/licensed vector artwork. Show alternate empty/loading/error states. Validate typography and target sizes at actual CSS-pixel resolution, not only a scaled screenshot. Review the layout before adding advanced feature density.

## 22. Codex implementation order and acceptance tests

Start by auditing the existing code and tests. Map current shell, scene data, rendering adapters, timeline, preview, actions and persistence to documents 01–06. Record gaps and conflicts before replacing working features. Implement in small end-to-end slices; each slice must compile, save/reload and be demonstrable in the browser.

1. Reuse shell and navigation host; implement Scene context and responsive panel behavior.
2. Connect Scenes, Layers and Assets to canonical state and functional commands.
3. Connect selection, viewport transforms and common editing controls; verify grouped operations and history.
4. Connect Properties registry, visual action rows and timeline selection; use real state rather than static example cards.
5. Connect Scene/Object Timeline and shared transport; verify lifetimes and seeking.
6. Integrate character pose/animation and motion/appearance editors as their feature engines become available.
7. Integrate audio and one complete Tap/Click or Counting activity with Data and feedback.
8. Extend other activities through shared registries, then Mapping and export workflows according to roadmap.

| Acceptance workflow | Expected result |
|---|---|
| Switch Scenes → Assets → Layers → Properties | Same scene, valid selection, playhead and history retained |
| Collapse/resize left panel and timeline | Artboard not distorted; authored project unchanged |
| Select object in canvas, tree or timeline | Same stable instance selected everywhere |
| Select object outside current lifetime | Discoverable in tree; explicit jump-to-clip action |
| Drag and resize object | Correct artboard coordinates; one undo per gesture |
| Create text, shape and cropped image | Editable, persisted, previewed correctly |
| Group and ungroup objects | No silent loss of transforms or references |
| Add Move then Bounce | One main object clip; two internal effects; synchronized timing |
| Change keyframe or trim object | Correct preview, preserved out-of-range authored effects as specified |
| Create reusable animation | Valid pose sequence persists; no automatic scene assignment |
| Apply animation with Move | Appearance and position evaluated together correctly |
| Trim audio and adjust fade | Waveform/inspector agree; source unaffected |
| Create activity using existing apples | References same scene objects; no unnecessary clones |
| Select Correct feedback state | No permanent score or artwork mutation |
| Test correct response | Configured score changes once, sound/animation execute, completion works |
| Exit test and reopen project | Authored defaults and valid editor data preserved |
| Edit Mapping then inspect action cards | Same rule/action data reflected in both views |
| Open Design and return | Correct isolated artwork workflow; no scene data corruption |
| Save fails / missing asset / unsupported media | Honest actionable state; no silent data loss |
| Keyboard and constrained viewport | Core commands accessible; no clipped essential controls |

Use Vitest for pure selectors/commands, React Testing Library for contextual control behavior and Playwright for full browser workflows. Test native pointer and keyboard operation, high zoom, localization, locked/hidden objects, grouped transforms, cancelled gestures, invalid references, failed persistence and runtime isolation. Use actual fixtures with a complete lesson, not screenshot-only acceptance. Validate no duplicate event listeners, renderer loops or audio previews after repeated panel/mode changes.

## 23. Definition of done and decision boundaries

- Approved left-only shell is retained; no third main editor mode and no permanent right inspector.
- Common video and interaction tools remain available in one Scene Mode.
- All visible supported controls work and update the canonical document or clearly isolated editor/runtime state.
- Properties are visually organized with contextual disclosure, meaningful presets, thumbnails and direct canvas tools; no schema-generated administrative form.
- Scene and Object Timeline share infrastructure and canonical timing; no individual motion clips in main scene tracks.
- Character animation creation is distinct from pose artwork editing and scene assignment.
- Shared Action, Interaction, Data and Mapping systems are reused, not duplicated per activity.
- Editor preview and learner runtime share evaluation; authored state survives save/reload and is not corrupted by student input.
- Existing repository compatibility is verified and regressions are tested before marking implementation complete.

Approved decisions: two modes, left-only contextual navigation and inspector, spacious canvas, shared timeline area, visual-first controls, React/TypeScript, reusable components, mock services and persistence. Proposed details: exact contextual component names, shortcut bindings, interaction micro-layouts, activity template presentation, debugger entry and optional advanced controls. Reconcile those with the existing implementation and dedicated feature specifications before coding. This file is a UI specification, not a completed application or actual Figma design. No application code is changed by this document.
