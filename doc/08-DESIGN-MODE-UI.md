# Canopy Studio — 08: Design Mode UI

**Status:** Implementation specification; approved workspace direction, proposed detailed controls and capability priorities.  
**Audience:** Codex, frontend developers, UI/UX designers and QA.  
**Dependencies:** `01-TECH-STACK.md`, `02-SYSTEM-ARCHITECTURE.md`, `03-DATA-MODELS.md`, `04-STATE-AND-PERSISTENCE.md`, `05-DESIGN-SYSTEM.md`, `06-STUDIO-WORKSPACE-UI.md`, `07-SCENE-MODE-UI.md`.  
**Related specifications:** `09-PROPERTY-PANEL-SYSTEM.md`, `12-ASSET-LIBRARY.md`, `13-VECTOR-ARTWORK-EDITOR.md`, `14-CHARACTER-POSE-ANIMATION.md` (planned).  
**Source:** Approved Stitch prompt and layout discussion, earlier Design Mode specification (`Pasted markdown (2)(1).md`), and preceding architecture documents. This document owns Design Mode presentation and workflows, not vector algorithms or independent data schemas.

## 1. Objective and non-negotiable boundaries

Design Mode is an isolated artwork editor inspired by the clarity of Figma, Illustrator, Affinity Designer and Scratch's costume editor. It is not a separate project, video editor or animation timeline. A teacher using existing assets can complete a lesson entirely in Scene Mode. A creator who needs to change the actual illustration opens Design Mode.

- Exactly two main modes: Scene and Design.
- Scene combines video, interactions, applied motion, audio, mapping and data.
- Design creates or edits character artwork, object illustrations, backgrounds and individual poses.
- Preserve the approved left-only workspace: drawing tool rail plus one contextual panel; no permanent right inspector.
- Keep the artboard dominant. Use compact controls, inline swatches, icon groups, visual previews and direct manipulation. Do not build a traditional long form for each tool.
- Do not add an Asset Library, Activity Library, scene timeline, audio tracks, variable editor or Mapping panel to Design Mode.
- Pose artwork belongs here; reusable pose-sequence creation and application remain in Scene Mode. No mandatory rigging, bones, animation duration or playback speed controls here.
- React + TypeScript, reusable components, SCSS/BEM, shared tokens, mock repositories and local persistence follow documents 01–06. Do not introduce a second framework or store.

## 2. Workspace layout

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ ‹ Artwork name · Draft        Scene | Design     Undo Redo  Apply & Return │
├───────┬──────────────────────┬───────────────────────────────────────────────┤
│ Tools │ Layers | Properties  │ Contextual toolbar                Fit 100%   │
│       │ Colors | Artboard ...├───────────────────────────────────────────────┤
│  V    │                      │                                               │
│  A    │ Current contextual   │              Isolated artboard                │
│  P    │ panel only           │                                               │
│  N    │                      │         Selected vector path                  │
│  B    │ Nested layers or     │         Nodes and curve handles               │
│  U    │ compact properties   │                                               │
│  T    │                      │                                               │
│  G    │                      ├───────────────────────────────────────────────┤
│  ...  │                      │ Artboard status / viewport controls           │
│ Fill  │                      ├───────────────────────────────────────────────┤
│ Stroke│                      │ Idle | Walk 01 | Walk 02 | Speak | + Pose      │
└───────┴──────────────────────┴───────────────────────────────────────────────┘
```

The bottom strip is visible only for character artwork. The left rail and contextual panel extend through the editing height; the pose strip occupies the main viewport width. Use the shell and panel host of document 06, not a duplicate shell.

| Region | Default / behaviour |
|---|---|
| Application bar | 52 px; shared mode switch and artwork actions |
| Design tool rail | 44–48 px; grouped tools, scroll if necessary |
| Left contextual panel | 320 px, adjustable 280–420 px; collapsible |
| Contextual toolbar | 40 px; tool-dependent commands, overflow menu |
| Artboard viewport | Flexible remaining width and height, independent pan/zoom |
| Viewport status | Compact zoom, dimensions and selection summary |
| Character pose strip | Content-dependent; 72 × 64 px thumbnails with labels, horizontal scrolling |

Use CSS Grid/Flexbox with `min-width: 0` and `min-height: 0` for flexible children; prevent whole-page scrolling. At 1024 px desktop width, collapse the panel or use an explicitly opened overlay when necessary; do not shrink every label to fit. Keep toolbar overflow discoverable. At 1920×1080 and 2560×1600 the artboard should remain visually dominant. Reopening a panel restores its previous width. Resizing must not alter artwork coordinates.

## 3. Visual language and density

Use document 05 tokens: workspace `#14141C`, panel `#1C1C26`, elevated `#242430`, input `#181820`, border `#343440`, accent `#8B7CF6`, selected `#B6A5FF`, text `#F2F2F5`, secondary `#9B9BAA`. Use Inter with fallback fonts supporting Tamil and other project languages. UI text 12–13 px, section titles 13–14 px, compact inputs 28–32 px, icon glyphs 16–20 px, 32 px hit areas, spacing 4/8/12/16/24/32 px. Use shared focus, disabled and error tokens. Artboard background is artwork-specific, not the editor theme.

Prefer thin dividers between sections, not a collection of bordered cards. One active tool has an accent state, one primary commit action has strong emphasis. Keep controls legible at OS scaling. Selection is indicated by outline and handles as well as color. Creator overlays must never render into exports.

## 4. Entry points and mode switching

| Scene selection | Design entry |
|---|---|
| Character | Isolate its asset and relevant pose; show character collection |
| Editable object | Isolate original vector artwork, not the full scene |
| Backdrop | Isolate background artwork; show scene aspect as reference |
| No selection | Show Create New Artwork chooser |
| Multiple unrelated objects | Explain scope; select a single supported artwork or create new |
| Raster image | Show supported raster placement, crop/mask and appearance tools; no fictitious vector nodes |
| Audio/activity/unsupported selection | Explain why artwork editing is unavailable and offer new artwork |

On entry stop scene preview, cancel pending scene gestures and retain valid scene ID, selection, playhead, viewport and panel preference. Create a draft using document 04, including the source revision. Existing source data stays unchanged until Apply. No duplicate project should be created by switching modes.

### 4.1 New artwork chooser

Use a small centered overlay on the workspace, not a third full-screen mode or asset library. Three selectable visual tiles:

| Tile | Subtitle | Initial artwork |
|---|---|---|
| Character | Create a character with poses | Transparent artboard, one default pose |
| Object | Draw a prop or illustration | Transparent artboard, no poses |
| Background | Create a scene backdrop | Artboard matching scene dimensions by default |

Offer Cancel and Create; selecting a tile may open the blank editor immediately if no other confirmation is needed. Name can be edited in the top bar. Suggested object/character default artboard 512×512, adjustable; background inherits scene dimensions. These are defaults, not fixed asset resolutions. Do not create persistent empty assets before commit. Initial blank character pose is a draft, not a published animation.

## 5. Top application bar and commit actions

Left: back affordance, editable artwork name, artwork type, draft status. Center: Scene / Design switch. Right: draft Undo/Redo, Artwork Settings, overflow menu (Import, Export Artwork, Save as New, Cancel/Discard where applicable), primary Apply & Return.

Draft status uses the persistence coordinator; distinguish unapplied changes from persistent recovery. A recovered draft is not a saved authored asset. Do not use video Preview/Export as the primary Design controls. Tooltips identify unavailable commands and keyboard shortcuts. The mode switch and back control must use the same dirty-draft guard. No silent discard on navigation, reload or panel changes.

## 6. Drawing tool rail

| Tool | Suggested key | Purpose | Contextual controls |
|---|---|---|---|
| Selection | V | Select, transform groups/nodes | Alignment, group, rotate, flip |
| Node Editing | A | Edit vector anchors/handles | Node kind, join, split, delete |
| Pen | P | Straight and curved paths | Open/close, fill/stroke, cancel |
| Pencil | N | Freehand paths | Smoothing, simplify |
| Brush | B | Expressive strokes | Size, color, opacity, smoothing |
| Shape | U | Parametric shapes | Shape picker, corners, points |
| Line/Arrow | L | Lines and arrows | Caps, arrowheads, width |
| Text | T | Editable typography | Font, size, weight, alignment |
| Gradient | G | Direct gradient handles | Linear/radial, stops, direction |
| Eyedropper | I | Sample supported artwork color/style | Sample scope |
| Eraser | E | Supported editable geometry removal | Size, mode |
| Scissors | K | Split paths | Split point, cancel |
| Hand | H | Pan artboard | Temporary Space shortcut |
| Zoom | Z | Inspect details | Fit, zoom in/out |
| Fill/Stroke swatches | — | Active drawing paints | Swap, none, color popover |

Shortcuts are proposed and must be checked against the shared command registry. Group related tools into flyouts where needed, with active tool icon retained. Long-press is optional; always provide a keyboard-accessible chevron/menu. No shortcut triggers while typing in text or numeric controls. Escape cancels the active transient gesture first, then exits sub-selection if applicable. Unimplemented advanced tools must be hidden or clearly marked unavailable; do not present fake functionality.

## 7. Left contextual panel

The compact panel selector exposes Artwork Layers, Properties, Document Colors, Artboard and Poses (character only). Use tabs with overflow or a compact selector at narrow widths. Exactly one primary panel is visible; switching retains selection, zoom, draft and history. Do not create a permanent secondary inspector on the right. Popovers may overlay the viewport temporarily, anchored to the triggering control; dismiss safely and restore focus.

Suggested default: open Artwork Layers on existing artwork entry; Properties may be opened explicitly after selection. Selecting an object updates the inspector context without forcibly switching away from a panel the creator is using. A contextual Properties shortcut may open the inspector immediately. Preserve active panel per workspace; if Poses becomes invalid, fall back to Layers.

### Artwork Layers

Show a tree of editable nodes, not scene objects or timeline clips. Header: Layers, optional search, add group/menu. Rows show disclosure caret, type icon/thumbnail, editable name, visibility and lock. Selected row has subtle purple surface. Indent nested groups consistently; support drag ordering and reparenting with a drop indicator. Prevent cycles, self-parenting and invalid masks. Preserve world transform when reparenting if supported by the geometry command. Keyboard navigation, rename, duplicate, group, ungroup, delete, reorder and selection must use shared commands. Lock disables edit and direct selection according to the shared policy; hidden nodes are excluded from normal drawing/selection. Children inherit ancestor restrictions. Show a path breadcrumb for deep groups. No scene timing or activity metadata in the tree.

### Document Colors

Display swatches with names, usage where known, plus menu, edit and delete. Eyedropper can add a sampled color. Applying a swatch updates the chosen paint. Linked color tokens and reusable styles are advanced capabilities: current model stores named document colors; do not promise automatic linked updates until references and migration are defined in document 13/03. Show dependency warnings before deleting linked colors if implemented. Avoid duplicated color stores.

### Artboard

Show artwork name/type, width/height, orientation and applicable registration controls. Use compact paired numeric fields and size presets; direct artboard resize when supported. Character registration is a normalized common pose reference, not scene anchor or motion control. Show background/transparency controls only when applicable. Editing artboard size must not silently distort nodes or every pose; choose and preview the supported resize policy. Grid/guides/rulers and zoom are editor preferences unless explicitly authored as artwork metadata in a later model update.

## 8. Artboard and viewport interaction

Use a neutral dark workspace with a transparent checkerboard for transparent artwork; checkerboard is editor-only. Background illustrations may use a filled artboard. Pan and zoom independently from document geometry. Fit computes bounds from artboard and available viewport after panel resizing. Zoom about cursor or selection where appropriate. Provide fit artboard, fit selection, 100%, zoom +/- and a compact percentage control. Keep useful limits and avoid NaN/infinite transform values.

Separate screen, viewport, artboard and node-local coordinates via the geometry adapter. Account for CSS pixels, device pixel ratio, nested transforms and zoom. Pointer capture supports dragging outside the initial hit area. Overlay handles remain usable at different zoom levels. Rulers use artboard units, not scene percentages. Smart guides, snap to grid/objects and alignment guides are optional toggles with visible feedback; avoid exporting them. When a tool manipulates geometry, show a temporary preview and commit a single command at completion; cancel restores baseline.

Selection overlay: thin accent outline, resize handles, rotate affordance, bounding box dimensions on demand. Multi-selection uses aggregate bounds and applicable shared properties. Node editing overlay: anchor squares, Bézier handles, selected node emphasis, segment hover. Text editing uses real text input/IME behaviour, not a custom keyboard that breaks Tamil composition. If a node is hidden/locked or an asset is missing, show clear feedback instead of editing an invisible target.

## 9. Contextual toolbar and floating controls

The top contextual toolbar changes with tool and selection. Keep common commands in consistent positions; rare commands go into overflow. Avoid displaying every command at once.

| Context | Primary toolbar items |
|---|---|
| No selection | Active drawing tool, paint swatches, zoom, grid |
| Single shape | Transform, duplicate, convert to path, arrange |
| Multiple nodes | Group, align, distribute, Pathfinder where valid |
| Path nodes | Corner/smooth, join/split, delete, close path |
| Pen gesture | Finish, close, cancel, paint preview |
| Text | Font, size, weight, alignment, text-to-path where supported |
| Gradient | Type, reverse, add/remove stop, reset |
| Raster | Crop, fit/fill, replace, mask where supported |
| Artboard | Size, fit, guides, transparency preview |

Floating selection toolbar is optional for frequent actions; anchor near selected bounds but avoid obscuring nodes. Clamp to viewport; hide during drag or text composition. It must not duplicate persistent state or create another inspector.

## 10. Visual-first property inspector

This section describes Design-specific composition; document 09 owns shared controls. Use one reusable property host with capability-driven sections. Header: selected node name/type, thumbnail/icon, selection count and options. Sections have descriptive headings and subtle dividers. Section plus means add, chevron means expand; do not conflate the two. Each section has an accessible action name.

```text
Wing · Vector path                         …
────────────────────────────────────────────
Transform                                  ⌄
 X 128       Y 86        [lock ratio]
 W  96       H 74        [flip icons]
 Rotation  0°            [reset]
────────────────────────────────────────────
Appearance                                 ⌄
 Opacity  ━━━━━━━━━●    100%
────────────────────────────────────────────
Fill                                       +
 [amber] C99252         100%      eye  −
Stroke                                     +
 [brown] A57543         2 px      options
Effects                                    +
────────────────────────────────────────────
Pathfinder    [unite][subtract][intersect][exclude]
```

Numeric values support direct editing and scrubbing with accessible keyboard alternatives. Show unit labels. Multi-selection mixed values render as a distinct mixed state, not zero. Enter commits valid values; Escape cancels; blur follows shared input rules. Invalid values retain last valid authored state with inline explanation. Reset is a command, not mutation of cached rendering data.

| Selection | Visible sections |
|---|---|
| No node / artboard | Artboard, registration if character, viewport settings |
| Shape/path | Transform, appearance, fill, stroke, effects, geometry-specific options |
| Multiple compatible shapes | Common transform/appearance, alignment, Pathfinder |
| Group | Transform, group opacity, applicable masks/effects; no misleading single path controls |
| Text | Transform, typography, supported fill/stroke/effects |
| Raster | Transform, crop/fit, opacity, supported masks/effects |
| Gradient stop | Color, opacity, stop position, remove if allowed |
| Selected pose | Pose identity/options via pose context, not animation timing |

Never display a scene Motion or Appearance Actions section here. Base artwork appearance effects are different from timed scene actions. Do not add unused properties just because the schema contains them.

## 11. Selection, transforms and geometry tools

Selection supports click, marquee, modifier multi-select, group drill-in and keyboard nudging. Bounding boxes and transform fields stay synchronized. Maintain aspect ratio with lock, not duplicate width values. Rotate/flip around a documented local pivot; support undo. Align and distribute use explicitly selected reference bounds; distribution requires enough objects. Equal size is an optional command with clear aspect-ratio behaviour. Do not silently flatten transforms when editing nodes.

Node Editing selects supported anchors and handles, with corner/smooth options, join endpoints, split and delete. Show only valid operations. Pen click creates straight anchors, drag creates curve handles, close path by selecting first anchor, finish open path using explicit action. Pencil uses visible smoothing and simplification presets. Brush shows size/color/opacity controls and stroke preview. Geometry algorithms and tolerances are document 13 responsibilities; UI must not persist Paper.js objects or raw SVG DOM as canonical state.

## 12. Shape creation and Pathfinder

Shape picker uses recognizable icons with names: rectangle, rounded rectangle, ellipse, triangle, polygon, star, line and arrow. Drag on artboard to create; modifier constrains proportions when supported. Show corner radius, polygon sides or star inner ratio only for compatible geometry. Use visual presets and compact numeric scrub fields rather than a form. Converting to path is an explicit undoable command; after conversion hide unsupported parametric controls.

Pathfinder displays Unite, Subtract, Intersect and Exclude as four icon controls with tooltips. Enable only for supported selected geometries. Subtract must communicate front/back ordering; preview if available. Preserve original state through undo; document 13 specifies whether operations are destructive or live. Do not advertise live Boolean groups until supported by canonical model. If an operation fails or yields empty geometry, provide feedback and do not corrupt the draft. Compound paths preserve fill rules and holes. Text/raster conversion is explicit and may be unsupported.

## 13. Fill, gradient, stroke and effects

Fill section: compact paint rows with swatch, color value, opacity, visibility and remove. Plus opens solid/linear/radial choices where supported. Reorder multiple fills only if renderer and export support consistent composition. Color popover contains saturation/value, hue, hex, opacity and document swatches; keep popover focused and dismissible. Color changes preview immediately and commit one history entry per gesture.

Gradient editing: direct on-artboard handles, color stop strip, stop swatches and position; select stop by clicking, add/remove/reverse with accessible controls. Only linear/radial are currently in document 03. Angle and center controls are derived from canonical geometry; no competing gradient angle field. Do not silently discard imported unsupported gradients.

Stroke: swatch, width, options popover for cap, join and dash. Use visual cap/join icons. Stroke alignment, independent per-side borders and complex profiles are advanced proposals requiring model/renderer support. Effects: plus menu for supported shadow, blur, glow and outline. Edit effect parameters in a compact popover; hide advanced numeric fields until needed. Preview is accurate and undoable. Distinguish unsupported effect from disabled effect. No scene-time animation controls.

## 14. Text and raster artwork

Typography: font family search, size, weight, bold/italic/underline, alignment, line height and letter spacing. Use font preview when available; fallback when fonts missing. Text remains editable by default; double-click to edit, preserve IME and multiline input. Advanced text-on-path, text outlines and complex typography require document 13/model support. Convert text to path only by explicit command with warning about loss of editability and supported shaping fidelity.

Raster import supports PNG/JPG/WebP for ordinary artwork and supported pose formats SVG/PNG/WebP. Show image dimensions, replace, crop and fit/fill controls; crop is non-destructive. A PNG does not contain independently editable wing/eye/body paths. Do not simulate editable nodes on raster art; offer manual vector drawing or future supported tracing. Keep original blob references, not duplicated base64 data in node state.

## 15. Masks, Eyedropper, Eraser and Scissors

Clipping mask workflow: select supported mask and target, choose Create Mask, show mask relationship in Layers, allow edit contents/mask and release. Validate no cycles or invalid ownership. Mask render and export must match. Eyedropper samples within supported artwork using correct coordinates and color space; do not imply system-wide screen sampling. Eraser applies only to supported editable geometry or explicit raster mask tools; preview affected region, commit on release, cancel safely. Scissors splits a valid path at selected location and updates layer tree; report unsupported groups/raster. Advanced algorithms and fidelity tests live in document 13.

## 16. Character artwork and pose panel

Character artwork is a reusable asset with a common artboard and registration point. Individual parts are editable nodes/groups only when source artwork supports it. A typical Hen contains Head, Comb, Eyes, Beak, Body, Wing, Tail and Legs. Creators may rename, reorder, group, recolor and edit parts. Do not require a fixed anatomy schema for every character.

The bottom pose strip shows thumbnail, pose name, selected border, default-pose indicator and options. Add Pose opens three options: Create Blank Pose, Duplicate Current Pose, Upload Pose. Support supported SVG/PNG/WebP import; use the same uploader/service as Scene Mode pose uploads. Pose selection changes the active draft artwork, not the scene timeline or authored default. Multiple pose drafts must retain independent changes during switching; use the existing draft coordinator and extend its contract explicitly if necessary. Never silently discard the previous pose draft.

| Pose operation | Expected behaviour |
|---|---|
| Create blank | New draft artwork using common registration/artboard |
| Duplicate | New independent pose and node identities, shared immutable media refs where valid |
| Upload | Validate file, normalize placement explicitly, thumbnail and editable capability |
| Rename | Update label, retain stable identity |
| Replace | Preserve pose reference only with explicit replacement semantics and dependency check |
| Set as default | Update character default in draft, not current scene override silently |
| Reorder | Change collection order, not saved animation sequences |
| Delete | Check default, animations, overrides and Change Pose actions; block or repair |
| Compare | Optional reference overlay/onion skin, not exported |

Reference overlay shows another pose faintly behind the active pose, with opacity slider (suggested 30%) and selector. Overlay is non-interactive and never exported. Warn if registration/artboard differs; align intentionally rather than silently stretching artwork. Keep artwork movement inside the artboard intact. Pose strip supports horizontal scrolling, keyboard selection and contextual menu. Hide for object/background and reclaim the height.

No animation sequence strip, speed, duration, repeat count, keyframes, Walk/Run preset playback or motion paths in this workspace. Scene Mode creates animations from these saved poses using document 14.

## 17. Object and background workflows

Object: select New Object, draw shapes/paths, group related elements, name asset, Apply & Return. Existing object opens isolated artwork; editing its artwork must preserve the originating scene instance position, size, rotation and compatible actions. Scene instance transform is separate from node geometry. Background: initialize artboard from scene dimensions, draw sky/ground/objects as layers, use safe crop/fit policy, Apply to backdrop or save asset explicitly. Background remains scene-level; no timeline track created. Object/background editor uses same toolbar and inspector without poses. Do not create separate applications or layouts for each artwork type.

## 18. Import, export and artwork safety

Import via contextual command, file picker or supported drop onto viewport. Validate MIME/signature, size, dimensions, complexity and sanitized SVG content before parsing/rendering. Reject or safely handle scripts, event handlers, external references, foreignObject and unsupported constructs according to security policy. Preserve editable supported geometry; report unsupported features and offer a supported raster fallback or cancel. Never silently flatten editable artwork. Show import progress/cancel and errors without leaving broken assets. Use project repository/media storage and draft staging, not direct local JSON mutations.

Artwork export is separate from lesson export: SVG for supported vector artwork, PNG for rendered artwork with transparent background when applicable, optional editable artwork package via document 36. Provide preview, dimensions and format; exclude selection, grids, guides, reference overlays and editor chrome. Do not export unsupported formats under a misleading extension. Handle font and effect fidelity explicitly. Export current draft versus saved artwork must be clearly labeled. Export must not imply Apply or mark authored data saved.

## 19. Apply & Return, shared assets and recovery

Follow document 04 for draft commands, revision checks and persistence. Existing artwork may be referenced by many scenes; if shared, show a concise scope choice with affected instance count where known:

- **Update shared artwork:** modify the reusable asset and all linked usages after validating dependent references.
- **Only this instance:** create independent artwork/asset and relink the originating scene object; leave others unchanged. Character copy must remap poses and compatible animation references safely or report unresolved dependencies.
- **Save as new:** create independent library asset, without implicit scene insertion.

For newly created artwork, proposed default is **Save to Library** with an explicit **Add to current scene** choice (or **Set as backdrop** for background). This resolves document 06's pending default; confirm during implementation if existing product conventions differ. Do not silently insert or replace backdrop. Preserve originating scene/object IDs and timeline/action settings where compatible. Show repair flow if a removed node/pose is referenced by an activity or animation. Do not commit partially valid changes.

Commit sequence: finish/cancel active gesture; validate draft geometry, IDs, references, pose registration and source revision; resolve scope; dispatch one authored transaction; invalidate dependent renderer caches; schedule revision-aware persistence; return to originating scene and restore valid selection/playhead. UI must distinguish successful in-memory apply from durable save. On failure retain draft and actionable error. Dirty navigation offers Apply, Discard, Continue Editing; clean draft closes immediately. Recovery restores unapplied draft as draft. Local storage quota errors must not destroy current work. Undo within Design is draft-local; after Apply, Scene undo reverses the complete authored transaction. Draft history must not leak into student runtime.

## 20. Component architecture and implementation rules

Suggested components, adapt names to repository conventions:

```text
DesignWorkspace
  SharedApplicationBar / DesignHeaderActions
  DesignToolRail
  ContextualPanelHost
    ArtworkPanelSelector
    ArtworkLayerTree
    ArtworkInspector (shared PropertySection registry)
    DocumentColorPanel
    ArtboardPanel
    PoseCollectionPanel
  ArtworkViewport
    DesignContextualToolbar
    ArtworkRendererAdapter
    SelectionOverlay / NodeOverlay / GradientOverlay
    ViewportStatusBar
  CharacterPoseStrip (conditional)
  NewArtworkChooser / ApplyScopeDialog / DirtyDraftGuard
```

Use existing command registry, draft coordinator, geometry adapter, asset service and shared inspector controls. State selectors read canonical draft data; render caches and transient gesture overlays are derived. Do not create a second pose collection for the strip, a second layer tree store, or direct mutation paths through components. Keep artwork geometry separate from scene instance coordinates and runtime. Use shared typed commands, stable IDs, validation and one undo per gesture. Do not persist browser DOM or library objects. Paper.js/SVG are candidate adapters, not alternative canonical models. Test renderer fidelity with the Scene renderer before enabling advanced features.

Example SCSS structure (adapt to existing tokens; no inline application CSS):

```scss
.design-workspace {
  display: grid;
  grid-template-columns: var(--design-tool-rail-width) var(--workspace-panel-width) minmax(0, 1fr);
  min-width: 0;
  min-height: 0;
  background: var(--color-workspace);
  &__panel { min-width: 0; min-height: 0; overflow: auto; }
  &__main { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
  &__viewport { flex: 1; min-height: 0; overflow: hidden; }
  &__poses { flex: 0 0 auto; overflow-x: auto; }
  &--panel-collapsed { grid-template-columns: var(--design-tool-rail-width) 0 minmax(0, 1fr); }
}
```

Token names are illustrative; reuse actual document 05/repository names. Dynamic geometry/viewport dimensions use approved renderer attributes or controlled CSS custom properties, not arbitrary inline visual styling. Use accessible component primitives and existing resizable panel library rather than recreating widgets.

## 21. Accessibility, empty states and performance

Every icon button has accessible label and tooltip; keyboard access to tools, layers, pose tiles, menus and controls. Visible focus, reasonable hit targets, contrast and reduced-motion support. Color is not the sole indicator of selection or errors. Provide accessible numeric alternatives to pointer-only geometry editing. Escape and focus restoration follow shared overlay rules. Screen-reader status announces selection and meaningful commits, not every pointer move. Support Unicode/Tamil names and text, long labels with tooltip, and RTL text where supported. Do not trap focus in canvas except active modal or explicit editing gesture.

Empty artboard: concise instruction to choose a tool or import; no dashboard cards. Empty layers: show drawing hint. Missing media: placeholder with repair command. Unsupported tool: honest availability state. Import/commit failures: retain current draft and offer retry/cancel. Large artwork: cache thumbnails and geometry, virtualize long layer/pose lists where useful, update only affected nodes, release object URLs/resources, use workers for heavy compatible operations. Keep selection handles responsive; do not autosave every pointer move. Measure on representative scenes and artboards; avoid claiming performance targets without tests.

## 22. Figma/Stitch handoff and implementation order

Produce consistent reference frames for: character editing with Layers active; same character with Properties active and selected wing; vector path editing with Pen/Node contextual toolbar; gradient popover; multiple shapes/Pathfinder; blank artwork chooser; new object artboard; background editing without pose strip; dirty draft and shared-scope dialog; narrow desktop collapsed panel. Use document 05 components, tokens, Auto Layout and named variants. The reference is visual guidance, not a separate Figma artifact or proof of functional implementation.

Recommended implementation order:

1. Reuse shell, left panel host and entry/return draft lifecycle.
2. Implement artboard viewport, layer tree, selection and transforms with shared commands.
3. Implement shape, text, fill/stroke and basic editable SVG import.
4. Implement Pen/Node editing and geometry validation through document 13.
5. Implement character pose strip, creation/duplication/upload and common registration.
6. Integrate Apply scope, dependency checks, renderer invalidation and persistence.
7. Add Pencil/Brush, gradients, Pathfinder, masks, Eraser/Scissors and advanced effects progressively after fidelity tests.
8. Verify artwork export, accessibility, layout, performance and Scene integration.

No phase is complete merely because a screenshot looks correct. Keep unavailable capabilities explicitly gated.

## 23. Acceptance criteria and Codex handoff

| Test | Expected result |
|---|---|
| Scene → selected character → Design | Isolated artwork, character poses, no scene timeline |
| Scene → no selection → Design | Three creation choices; cancel leaves no ghost asset |
| Object/background artwork | Same workspace; no pose strip; viewport expands |
| Switch left tabs | Selection and draft preserved; no permanent right panel |
| Resize/collapse panel | Viewport adapts, artwork geometry unchanged |
| Select nested path | Correct layer and properties, usable anchor/handle overlay |
| Transform/paint drag | Canvas and inspector synchronize; one undo entry |
| Invalid Pathfinder or mask | Clear feedback, no corrupt draft |
| Import SVG | Supported paths editable; unsupported constructs reported |
| Import PNG | Raster controls only; no fake body-part editing |
| Tamil text entry | IME input preserved, no global shortcut interference |
| Create/duplicate/upload pose | Correct common registration, stable refs and independent edits |
| Reorder pose list | Existing animation sequence unchanged |
| Delete referenced pose | Block or explicit valid repair; no broken reference |
| Switch pose with edits | No silent loss; draft state correctly restored |
| Update shared asset | All intended linked scenes update; instance transforms preserved |
| Update only this instance | Other asset usages unaffected; dependent refs validated/remapped |
| Dirty navigation | Apply/Discard/Continue; failed apply retains draft |
| Reload recovered draft | Unapplied status preserved; authored asset unchanged |
| Apply then undo | Single Scene history transaction reversed correctly |
| Export artwork | No editor overlays; supported output matches preview |
| Preview after returning | No stale textures, leaked audio or runtime state |
| 1024/1920/2560 px desktop | Usable panels, toolbar overflow, no whole-page horizontal scrolling |

Before coding, Codex must inspect current repository, read dependencies and compare existing capabilities. Reuse working implementation. Report conflicts with approved layout or canonical contracts rather than inventing parallel systems. Keep UI tests, geometry unit tests, persistence integration and Playwright workflows. Run typecheck, lint and relevant tests; report failures and unsupported features honestly.

**Decision boundary:** approved requirements are two modes, left-only panels, spacious premium design, visual-first controls and pose-based character artwork. Suggested shortcuts, 512×512 default artwork size, default Layers panel, new-artwork Save to Library default, advanced tool priorities and component names are proposed refinements. Detailed geometry algorithms, schema extensions for advanced features, and complete character pose transaction contracts belong to documents 13/14 and must be coordinated with documents 03/04. This is a documentation deliverable; no application or actual Figma file has been created or tested.
