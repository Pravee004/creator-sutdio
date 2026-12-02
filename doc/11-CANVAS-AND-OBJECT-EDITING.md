# Canopy Studio — 11. Canvas & Object Editing

**Status:** Implementation specification for Codex; approved workspace direction, proposed engineering details subject to repository validation.  
**Scope:** Shared viewport and direct manipulation infrastructure, with Scene Mode as the primary consumer.  
**Dependencies:** `01-TECH-STACK.md` through `10-PROJECT-SCENE-MANAGEMENT.md`.  
**Related future specifications:** 12 Asset Library, 13 Vector Artwork Editor, 14 Character Pose Animation, 15 Timeline System, 16 Shared Action Engine, 17 Motion Actions, 18 Appearance Actions, 22 Interaction Engine and 35 Playback and Preview Engine.

## 1. Objective and non-negotiable boundaries

Build a professional canvas editor that allows a teacher to compose a complete animated or interactive lesson without entering a complex form or writing code. The default experience is select, drag, resize, edit and arrange directly on the scene. Precision controls remain accessible in the left contextual Properties panel. The editor should feel like a creative application rather than a dashboard or a collection of form pages.

- Exactly two primary modes: Scene and Design. Scene includes video and interaction.
- Keep the approved left navigation rail and single resizable contextual panel. No permanent right inspector.
- Use one shared canvas interaction framework across scene composition and artwork editing, with distinct domain adapters. Do not confuse an artwork path with a scene instance.
- Scene Mode uses minimal editing tools: selection, direct selection, text, shape, line, crop, hand and zoom. Advanced Pen, Bézier node editing, Pathfinder and vector masks belong to Design Mode.
- Editing artwork does not change instance placement or timing unless the creator explicitly requests an applicable change. Animations and activities are configured in Scene Mode.
- All authored changes use the command/history architecture and normalized project document. Never mutate renderer objects as the source of truth.
- Use React, TypeScript, SCSS, BEM classes and reusable components. No inline application CSS; dynamic geometry belongs to renderer/SVG attributes or controlled rendering APIs, not arbitrary inline styling.
- Keep mock services functional with local persistence. Preserve existing working code and migrate only when necessary.

This document owns canvas interaction semantics. It does not redefine the data model, property panel design, timeline scheduler, vector geometry implementation, activity validation or asset storage contracts.

## 2. Workspace composition

The approved layout uses the shared shell from document 06. In Scene Mode the timeline sits below the canvas, not below the left navigation rail. Design Mode replaces the scene editing region with an isolated artwork artboard and, for characters only, a pose strip.

```text
┌───────────────────────────────────────────────────────────────────────────────┐
│ Canopy Studio / Project     Scene | Design      Undo Redo   Export   Preview │
├──────┬──────────────────┬─────────────────────────────────────────────────────┤
│Scene │ Properties       │ Selection  Text  Shapes  Line  Crop  Hand  Zoom    │
│Layer │ [Apple] Apple 01 │─────────────────────────────────────────────────────│
│Asset │ Position & Size  │                                                     │
│Act.  │ X 48%   Y 52%    │       ┌───────────────────────────────┐             │
│Data  │ W 128   H 128    │       │      Let's count the apples! │             │
│Props │ Rotation 0°      │       │   Hen   [Apple] Apple Basket  │             │
│Map   │ Appearance     ▾ │       └───────────────────────────────┘             │
│      │ Effects         + │                       Fit   75%   Guides           │
│      │ Motion          + ├─────────────────────────────────────────────────────┤
│      │ Appearance      + │ Scene Timeline / Object Timeline   V / I / A       │
└──────┴──────────────────┴─────────────────────────────────────────────────────┘
```

Use the dimensions, tokens, breakpoints and collapse behavior in 05 and 06. Canvas size is flexible; do not hardcode the mockup dimensions as actual artboard dimensions. The canvas remains usable when panels are collapsed or resized, with a predictable minimum usable viewport. Preserve zoom and a meaningful focal point when possible. No permanently visible form beside every object.

The viewport consists of a toolbar, an artboard surface, editor overlay layer, optional contextual floating toolbar, and viewport controls. Interaction States are visible only when relevant to an activity. The artwork pose strip is never a Scene Timeline.

## 3. Canvas architecture and ownership

```mermaid
flowchart TD
  P[Canonical project or artwork draft] --> S[Derived scene and selection selectors]
  S --> R[Renderer adapter]
  S --> I[Inspector and layers]
  S --> T[Timeline]
  E[Pointer and keyboard input] --> C[Tool and gesture controller]
  C --> G[Geometry and snapping services]
  G --> O[Transient overlay]
  O --> R
  O --> I
  C --> V[Validated command transaction]
  V --> P
  V --> H[History and autosave]
```

A renderer displays the derived authored/evaluated snapshot. It does not own selection, persistent transforms, layer order, score or action execution. The proposed PixiJS scene adapter and SVG/geometry adapter remain subject to the rendering spike in 01. Reuse coordinate and gesture services even if their rendering implementations differ. Do not introduce another independent scene graph through Moveable, Selecto or a drag-and-drop library. UI drag/drop libraries may manage asset list dragging; canvas interaction uses the actual renderer hit-test and coordinate contract. If a candidate library cannot support nested transforms or zoom accurately, use a controlled custom implementation rather than conflicting state.

Separate authored state, editor preferences, ephemeral gesture state, artwork drafts and runtime state per 04. Selection changes and panning are not authored history entries. Scene edits commit to project data; Design edits commit to the isolated draft until Apply & Return. Preview and export consume authored snapshots, never editor overlays.

## 4. Coordinate system and geometry contract

Use logical pixels for geometry; percentages are presentation/conversion conveniences. Follow `Transform`, `Point`, `Size` and `CropRect` in 03. Do not add redundant persistent X-percent or scale preset fields.

| Space | Meaning |
|---|---|
| Client | Pointer event CSS pixel coordinates relative to viewport window |
| Canvas viewport | CSS coordinates relative to the visible editor viewport |
| Scene/artboard | Logical project or artwork coordinates |
| Parent/group | Coordinates relative to a containing group |
| Object local | Geometry coordinates relative to the object registration/anchor |
| Source media | Image/video pixel coordinates or normalized source rectangle |
| Render device | Physical backing-store pixels; device pixel ratio is rendering detail |

Use invertible affine matrices and a documented transform order. For a local point `p`, `world = parentWorld × localTransform × p`, and `screen = viewportTransform × world` after accounting for element origin. Convert pointer coordinates using the inverse of the same matrix. Do not multiply device pixel ratio into stored positions. For drag deltas, transform vectors without translation; for nested objects, transform the world delta into parent-local space.

Example: a 1920 × 1080 scene displayed at 50% zoom: a 60 CSS px rightward drag moves a root object 120 logical px. Its displayed X percentage increases by 6.25 percentage points. A rotated parent requires the inverse parent linear transform before applying the delta. Viewport pan must never alter an authored X or Y.

For root instances, X% and Y% represent the canonical registration position relative to scene width and height. For nested instances, use clearly labeled parent-local units or an explicitly converted world coordinate display; never silently interpret group-local coordinates as scene percentages. Use artwork artboard dimensions for artwork coordinates. Keep full precision internally, round only for display. Reject non-finite values and singular transforms. Clamp only where a property requires it; off-artboard placement is allowed for scene composition.

Proposed adapter interface (illustrative; reconcile with existing renderer port and model types):

```ts
interface CanvasGeometryPort {
  clientToWorld(point: Point): Point;
  worldToClient(point: Point): Point;
  worldToParent(point: Point, objectId: ObjectId): Point;
  getWorldBounds(objectId: ObjectId): Bounds;
  getWorldCorners(objectId: ObjectId): readonly Point[];
  hitTest(point: Point, options: HitTestOptions): readonly ObjectId[];
}
```

Bounds and hit-test option types belong to the geometry adapter; reuse existing equivalents. Return stable IDs, not renderer nodes. Recompute caches when transforms, artwork revision, viewport or scene change. A matrix can contain shear after non-uniform scaling of rotated descendants; the current canonical Transform does not store shear. Reject nonrepresentable reparent/resize operations or offer a future explicit model extension; do not approximate silently.

## 5. Viewport navigation and artboard

- Fit: compute uniform scale from available viewport width/height minus consistent margins, center the artboard. Recalculate while Fit mode is active.
- Manual zoom: propose 10–800% range with accessible exact percentage entry and common presets; verify against rendering capabilities. Zoom around cursor or viewport center; retain the world point under the cursor.
- Pan: Hand tool or temporary Space-held pan. Pointer capture during drag. Pan updates viewport translation only.
- Zoom tool: click zoom in; modifier zoom out; drag a region to fit where supported.
- Focus canvas: collapse distracting panels using shared workspace commands; restore previous dimensions on exit.
- Grid and rulers: editor-only. Allow guides to be added, moved, hidden or removed; if persistent authored guide support is absent, store in project-scoped editor preferences instead of altering the scene schema.
- Outside-artboard content: display on pasteboard in edit mode with dimmed boundary; clip final lesson rendering to project artboard. Do not clamp objects to the visible area by default.
- Optional transparency checkerboard for transparent artwork; background color is actual authored content, checkerboard is not.

Wheel/trackpad behavior must distinguish normal scroll, zoom modifier and pan. Do not intercept browser zoom globally. Tooltips document shortcuts. Respect focus, dialogs, text input and IME composition. No accidental page scroll during an active captured gesture; preserve browser accessibility outside the viewport.

## 6. Scene tools and contextual toolbar

| Tool | Suggested shortcut | Interaction |
|---|---|---|
| Selection | V | Click, move, transform and marquee |
| Direct selection | A | Select nested scene elements, not vector anchors |
| Text | T | Click/drag to add editable text |
| Shape | U | Open visual palette and draw basic geometry |
| Line/Arrow | L | Drag endpoints and edit line geometry |
| Crop | C | Non-destructive supported media crop |
| Hand | H / temporary Space | Pan viewport |
| Zoom | Z | Zoom in/out or fit region |

Use one active tool registry and one tool controller. Each tool supplies its cursor, applicable contexts, pointer handlers, keyboard handling and cancellation semantics. Tool selection is editor state. Do not create persistent objects simply because a tool was selected.

```ts
// Illustrative interaction contract; adapt to existing tool registry.
interface CanvasTool {
  id: string;
  canActivate(context: CanvasToolContext): boolean;
  activate(context: CanvasToolContext): void;
  pointerDown(event: CanvasPointer): void;
  pointerMove(event: CanvasPointer): void;
  pointerUp(event: CanvasPointer): void;
  cancel(): void;
  deactivate(): void;
}
```

Use capability-driven toolbar composition. One selected image exposes Crop, Replace, Flip and Edit Artwork only when valid. Multi-selection exposes Group, Align and Distribute. A selected character exposes Edit Artwork and applicable pose/animation access, not path editing. Hide unavailable actions or explain why disabled. Contextual toolbar should not obscure the selected object; position relative to selection bounds and flip/clamp within viewport using shared positioning logic. Toolbar moves outside the artboard where necessary. Provide equivalent keyboard/menu actions.

## 7. Selection and hit testing

Selection state is an ordered set of stable object IDs plus primary selection and optional group/picking context. Canonical records stay unchanged. Use renderer-independent selection semantics.

| Gesture | Result |
|---|---|
| Click visible eligible object | Replace selection with hit object |
| Click blank canvas | Clear selection; background selection is explicit |
| Shift-click | Toggle membership in selection |
| Drag blank canvas | Marquee select objects |
| Shift-marquee | Add to existing selection (proposed) |
| Double-click text | Enter text editing |
| Double-click group | Enter group context |
| Direct Selection tool | Select eligible nested elements |
| Escape | Cancel current gesture/picker, exit nested context, then clear selection |

Hit testing traverses effective stacking from front to back, using shape geometry, transforms, supported masks and visibility. Prefer actual filled/stroked geometry rather than only bounding boxes where feasible; use a documented screen-pixel tolerance for thin lines. Raster alpha-aware hit testing is optional; if unavailable use visible frame bounds consistently. Locked objects are not draggable; layer panel can select them for inspection/unlocking. Hidden objects are excluded from normal canvas hit testing. Ancestor and track locks/hide states are respected. Background does not have an independent visual clip or ordinary object selection handle.

Marquee uses normalized rectangle bounds so all drag directions work. Proposed default: select intersecting eligible root objects in current context; offer containment as advanced preference if useful. Do not select both a group and its child simultaneously for transform operations. Provide a selection cycling menu for overlapping objects, e.g. right-click Select Layer, rather than unpredictable hit-order changes.

Selection synchronizes with Layers and Properties, and the visual clip highlights when a root object is selected. Selecting a group child highlights its owning root clip without pretending it has its own clip. Timeline selection does not implicitly change playhead. When a selected object is absent at playhead, indicate Out of Range and provide Go to Clip; authoring may show a ghost representation at base state, but do not alter runtime visibility. Document the distinction between edit and evaluated playback states.

## 8. Gesture lifecycle and transaction rules

Use Pointer Events for mouse, pen and touch. Capture the active pointer, record starting coordinates, selection, base transforms and project/draft revision. A small movement threshold distinguishes click from drag. Compute each update from the starting snapshot, not by accumulating rounded deltas.

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Armed: pointer down
  Armed --> Idle: click / no drag
  Armed --> Dragging: movement threshold
  Dragging --> Dragging: compute geometry and snap preview
  Dragging --> Validating: pointer up
  Validating --> Idle: atomic commit or rejected with reason
  Armed --> Idle: cancel
  Dragging --> Idle: Escape / pointercancel / capture loss
```

During drag, update the transient overlay and inspector with derived values. Do not commit project revisions or autosave each pointer move. On release validate affected objects, current revision, locks and geometry; commit one semantic command. A no-op gesture creates no history entry. Escape restores the exact starting state. Handle `pointercancel`, lost capture, tool changes, route unmount and blur. If the same entity changed since gesture start, revalidate/rebase safely or cancel with explanation. Never apply stale deltas to a new selection.

While learner preview is running, authoring input must be disabled or stop preview explicitly before editing. Test Interaction uses isolated runtime state, and its drag behavior is not authored geometry editing. Capture modes are mutually exclusive: selection, crop, text, activity role picker, motion path/destination picker and artwork node editing cannot compete for the same event.

## 9. Move, resize, rotate and flip

### Move

Drag selected objects as a unit. Convert pointer delta to each object's parent-local space. Apply a common world translation so mixed nested selections move together. Shift may constrain to the dominant axis; document modifiers in tooltips. Arrow keys nudge by 1 logical px, Shift+arrow by 10 px (proposed defaults); optionally configure preferences. A held nudge sequence may be coalesced into one history entry. Numeric X/Y fields use the same move command as drag.

### Resize

Show a thin purple oriented bounding box, eight handles for resizable shapes and an optional rotation handle. Handle hit targets stay usable at any zoom; actual geometry scales. Fix the opposite edge/corner in world space by default. Aspect lock controls uniform scaling; a temporary modifier can toggle the lock during the gesture. Alt/Option-centered resize is a proposed shortcut. Prevent zero/negative dimensions; use explicit Flip rather than accidental negative size unless a documented crossing behavior is supported. Minimum size is a geometry validity limit, not an arbitrary visual restriction.

Handle positions derive from transformed local bounds. For rotated objects, solve the drag in local axes; do not resize using screen-aligned bounding boxes alone. For multi-selection, scale about the shared reference box and transform member positions accordingly. Preserve child-relative geometry when resizing a group, subject to representable transforms. If non-uniform scaling would introduce shear that the model cannot represent, offer uniform scaling or reject with a clear reason. Do not bake or flatten vectors merely to make resize work.

Text resizing requires explicit semantics: baseline frame resize changes layout/wrapping while font size remains unchanged. Font size adjustment is separate. Optional proportional text scaling may be added only when schema and renderer support it. Image resize changes frame; source crop remains normalized. Lines use endpoint handles rather than a rectangular minimum width/height restriction. Avoid changing motion timing or clip lifetime on geometric resize.

### Rotate and flip

Rotation uses the canonical registration point or selection center for multi-selection. Compute angle difference from initial pointer vector, avoiding wrap discontinuities. Show angle tooltip; Shift snaps to 15° increments as a proposed default. Numeric angle presets (0°, 45°, 90°, 180°) and Reset Rotation remain available. Store normalized degrees according to the existing model; do not conflate base orientation with a timed Rotate action. Flip H/V toggles canonical flags and preserves registration/visual intent. Group flips must preserve a representable transform hierarchy.

### Size presets

XS/S/M/L/XL are editing conveniences, not a second scale state. Proposed baseline: map longest displayed local frame dimension to 10/15/25/40/60% of the shorter scene dimension, preserving aspect ratio; Custom retains exact dimensions. This mapping is not approved yet and must be verified with the user and existing inspector before implementation. A manual resize shows Custom unless it matches a preset within documented tolerance. No preset changes underlying asset artwork or duration.

## 10. Smart guides and snapping

Use one snapping service for canvas manipulation, separate from timeline time snapping. The service receives proposed bounds/points, eligible targets, viewport scale, axis constraints and user preferences. It returns corrected geometry plus visual guide metadata, without mutating data.

Targets: artboard edges/center, object bounds/centers, authored editor guides, optional grid, and alignment/equal spacing candidates. Exclude selected objects, hidden objects and descendants being moved. Locked visible objects may act as reference targets. Proposed threshold 6 CSS px converted to world units by zoom; use stable target priority and small hysteresis to avoid jitter. Compare candidates in screen distance for predictable interaction. Respect axis constraints and aspect lock; avoid applying independent X/Y snaps that violate resize constraints. Holding a documented modifier temporarily disables snapping.

Show thin accent guide lines, edge/center indicators and optional distance labels while active. Remove them when gesture ends. Equal spacing guides are derived from neighboring eligible objects; avoid noisy guide floods. Use a spatial index or cached candidate bounds for large scenes. No snapping to editor overlays or invisible runtime markers unless explicitly configured. If a target disappears during drag, drop the candidate cleanly.

## 11. Text creation and typography

Click Text tool then click canvas to create point text or drag a frame for wrapped text. Focus a text editing surface that uses the same authored content model. Double-click existing text to edit in place. Select All within text should not select scene objects. Escape cancels pending edits; Enter commits only where context defines single-line editing, otherwise inserts newline; use a clear commit command for multiline. Handle IME composition and Tamil input without prematurely committing composition events. Preserve Unicode and grapheme sequences, not ASCII-only validation.

Provide compact contextual font family picker with search and preview, font size, weight, italic, underline, alignment, line height, letter spacing and fill. Background, outline and shadow use shared supported appearance controls. Respect the `TextStyle` contract in 03; only show controls the model and renderer can actually persist. Use explicit font fallback when unavailable and report missing export fonts. Do not rasterize text for editing. If renderer requires texture caching, invalidate when content/style/font changes. Test Tamil shaping, mixed-script content, long text and wrapping in both preview and export.

For `dataDisplay` objects, show binding indicator and sample value; edit formatting through Data controls. Do not replace a binding with static text on double click. Provide explicit conversion only if approved. Text background/outline effects must not duplicate authored opacity or store separate per-mode styles. Rich-text spans are not assumed in current model; baseline whole-object styling, future rich text requires schema extension.

## 12. Basic shapes and line editing

Shape palette uses icons rather than a long select form: Rectangle, Rounded Rectangle, Ellipse, Triangle, Polygon, Star, Line and Arrow. Click to select tool; drag a frame to create; Shift constrains square/circle where meaningful. Alt-centered creation is optional. Click without drag may use a default preset size or show a visual creation hint; validate before commit.

Map to existing Geometry union: rounded rectangle uses rectangle radius; triangle is polygon points; ellipse uses frame; star uses points and inner ratio; line/arrow use endpoint geometry and arrow flags. No separate geometry type is needed for each palette icon. Keep positive dimensions for frame-based shapes and valid finite points. Clamp rectangle radius to half of the smaller frame dimension. Polygon/star side counts and inner ratio must be bounded to valid ranges; proposed UI presets 3–12 sides/points, advanced controls only where geometry supports them. Shape creation produces one root instance and one visual clip in a valid visual track, in one transaction. Default timing follows the scene/timeline insertion policy, not a hardcoded duplicate duration.

Use compact fill and stroke swatches, corner radius scrubbing and contextual shape-specific handles. A Line tool creates from/to coordinates; shift constrains angle. Endpoint editing updates geometry without creating duplicate objects. Convert to Path, Boolean geometry, advanced gradient handles and node editing are Design Mode operations (document 13). Do not pretend an imported PNG has editable vector paths.

## 13. Image editing and media frames

Image object references an asset ID and non-destructive `CropRect` in normalized source coordinates. Crop is an isolated gesture/edit session with dimmed outside region, frame border, handles, source position, Apply and Cancel. Crop edits a selected instance by default, never modifies original bytes. Normalize rectangle to valid source bounds: x/y >= 0, width/height > 0, x+width <= 1, y+height <= 1, with appropriate numeric tolerance. Derive source-pixel coordinates from decoded intrinsic dimensions and account for image orientation. Preserve source aspect when requested. Avoid repeated sampling of previously cropped pixels.

Fit = contain entire cropped source within frame; Fill = cover frame with centered or explicitly supported alignment; Stretch = independent dimensions only where existing object model supports it. Define crop-before-fit consistently. Show frame padding or overflow clipping as appropriate. Flip/rotate are base transforms; opacity uses common instance opacity. Simple mask/appearance controls appear only if canonical schema and renderer support them; image mask extension cannot be silently stored in transient DOM state. Advanced clipping masks belong to artwork editing.

Replace opens visual asset picker with previews, not filename-only dropdown. Preserve existing instance ID, transform, visual clip and compatible actions. Validate kind, dimensions and references. If old crop does not make sense on replacement source, explain reset or preserve normalized crop with preview and explicit acceptance. Choose shared asset replacement separately from instance replacement; never overwrite shared source unintentionally. For video, use supported frame editing and source trims per timeline spec; current model does not define video crop, so do not claim support until explicit extension. Show decode errors and actionable replacement path.

## 14. Grouping, nested selection and ungrouping

Groups retain child IDs and local transforms, not flattened bitmaps. A group can be one interactive/animation target. Use explicit Edit Group mode with breadcrumb and Escape to exit. Nested element selection is accessible with Direct Selection tool or layer tree. Parent and child selection cannot cause double transformation. Group moves/rotates apply via parent transform; children keep relative geometry.

The canonical model in 03 permits independent visual clips only for root objects. Grouped children inherit root lifetime. Grouping is therefore not merely a UI operation: validate selected roots, common scene, compatible lifetimes, action timing/reference semantics and stacking order. Do not group incompatible tracks, timing or intervening stacking if visual/runtime behavior cannot be preserved. A safe baseline supports contiguous siblings with identical lifetime and representable transforms, and no incompatible scheduled child effects. If unsupported, show reason and possible explicit repair, e.g. align clip ranges first; do not silently retime. For groups containing child-targeted activities, preserve child IDs and verify that the runtime supports nested targets.

Group transaction: derive group bounds, choose registration, create group ID, compute each child's local transform via inverse group matrix, update hierarchy, remove redundant root clips and create a compatible single group clip. Retain any valid child actions and references; remap only when necessary and validated. Preserve effective z-order. The final state must have no cycles, no duplicate parent, no orphan and exactly one visual clip for each root. Undo restores the original objects, clips and order atomically.

Ungroup: compute children world transforms and representable new parent-local transforms, restore children as siblings, create root clips if required with inherited lifetime, retain child identities. Group-targeted actions or activities cannot be automatically reassigned without changing semantics. Block with a reference report and offer supported explicit repair before ungrouping. Nested groups follow the same rules. Shear or unsupported mask relationships must not be approximated silently.

## 15. Alignment, distribution and equal sizing

Show a compact icon group when multiple compatible objects are selected. Provide tooltips, keyboard-accessible menu alternatives and a reference selector only when needed.

| Command | Definition |
|---|---|
| Align left/center/right | Align world bounds edge or midpoint on X axis |
| Align top/middle/bottom | Align world bounds edge or midpoint on Y axis |
| Distribute horizontal/vertical | Equal gap between ordered object bounds (minimum three) |
| Equal width/height/size | Use key object dimensions, respecting aspect constraints |

Reference: selection bounds by default; explicit artboard or key object where supported. Key object is primary selection with visible indicator. For distribution, keep outer objects fixed, compute gap = (outer span − sum of widths or heights)/(count − 1). If negative gap would force overlap, explain and allow explicit overlap policy rather than silently moving endpoints. Sort by axis position with stable tie-break. Use world bounds for alignment, convert resulting translations to parent-local coordinates. Equal sizing uses actual local frame dimensions, not rotated world bounds; explain incompatibility if objects use different geometry semantics. All operations are one atomic command. Reject locked/incompatible items instead of silently skipping. Do not mutate original asset dimensions or apply timed motions.

Example: three apples at x=100, 250 and 500 with widths 50 each, all selected. Outer span = 450; total width = 150; gap = 150. New left edges: 100, 300, 500. Vertical positions remain unchanged. Undo restores original placement.

## 16. Layers, visibility, locking and stacking

Layers panel is a projection of scene composition and timeline ordering. Do not persist a second layer-order array. Follow 03: first visual track in top-to-bottom order is highest; later clip in same track `clipOrder` draws above earlier overlapping clips; group children use `childIds` order consistent with renderer. Background is below all scene visual objects. Verify actual existing ordering before migration.

Bring Forward/Send Backward and Bring to Front/Send to Back act within current sibling/track scope by default. Cross-track moves use explicit layer/track commands and validate track compatibility, lifetime and overlap. Never change clip start/end merely to alter stacking. For groups, reorder child IDs without touching independent root clips. Layer drag cannot create cycles or reparent silently when ambiguous; use insertion indicators and explicit group drop target. Show track association when needed without reintroducing permanent Layer Order or Group property fields.

Editor hide/lock are distinct from runtime `initiallyVisible`, runtime object enablement and track enabled. Editor hide excludes normal editing display/hit testing, not exported content. Editor lock prevents manipulation, not learner tapping. Inherited group/track restrictions apply. Runtime Show/Hide is an appearance action or initial visibility setting, not the editor eye icon. Provide tooltip labels that distinguish these semantics. Reconcile selection when hidden, deleted or no longer in current scene. Layers can reveal selected object, inspect lock state and unlock where permitted.

## 17. Duplicate, copy, paste, delete and artwork editing

Duplicate creates independent instance IDs and copied supported scene-specific configuration while reusing asset IDs. Duplicate group recursively remaps descendants. Use centralized clone service from 10 for reference graph handling, not separate JSON stringify-based copies. Decide whether associated actions are copied with the object, validate references and preserve local timing. External references to original objects remain original unless the operation explicitly copies and remaps the relevant graph. Do not automatically add a duplicate as a correct answer in an activity. Activity copy is a deliberate separate workflow. Position offset is a proposed 16 logical px for duplicate/paste; ensure it is visible in current workspace or explain off-artboard placement.

Clipboard payload should be versioned, typed and validated. Support same-project paste first; cross-project paste imports/remaps required assets and references atomically when supported. Clipboard read/write requires browser capability and permission; provide internal clipboard fallback and explain limitations. Text editing clipboard events stay within text field. Do not trust arbitrary imported JSON or SVG. Do not create unresolved asset references when paste fails. No copied ID may collide with existing ID.

Deletion checks inbound action, activity, Mapping, group, motion-destination, data and other references. Present compact dependency summary with affected names and supported resolution choices. Never silently delete shared assets or all associated activities. Removing scene instance removes owned clip and safely removable owned actions; external references must be repaired or operation rejected. Use undoable transaction with media pins. Deleting a child from group validates group integrity; empty-group cleanup must be explicit and safe.

Edit Artwork routes selected eligible asset into Design Mode isolated draft. If no object selected, create Character/Object/Background. Shared artwork update versus independent copy requires explicit choice when multiple instances are affected. Keep instance ID, transform and timing where possible. Do not assume text/shape conversion or raster-to-vector tracing is implemented; use supported conversion path or explain unavailable operation. Preserve scene selection and viewport upon return.

## 18. Asset placement, timeline and runtime synchronization

Drag asset from left Assets panel or click Add. Preview a ghost at cursor and indicate valid drop. Convert coordinates through viewport adapter, choose valid visual track and default lifetime using existing scene/timeline policy. Create object and clip in one command. Use asset intrinsic dimensions or documented fit policy, never viewport pixel dimensions. Preserve aspect ratio. If dropping outside valid target, cancel rather than create an invisible accidental object. Support keyboard add at artboard center or selected insertion position. Background selection uses scene background command; audio uses A track, activity uses I track; do not create a visual clip for these by mistake.

Visual clip controls existence; object transform controls geometry. Dragging a canvas object must not move its clip time. Moving clip in timeline must not change base transform or object-local motion timing. Resizing timeline clip is not geometric resize. Group child inherits parent lifetime. Root clip timing is authoritative and no duplicate duration field is maintained.

Editor base geometry and evaluated pose at playhead are distinct. Proposed baseline: normal authoring manipulates base state with clearly labeled overlay; motion destination picking uses explicit authored/evaluated target reference policy from 17. Do not convert a preview position into base X/Y automatically. If editing animated property at playhead is intended as keyframe edit, enter explicit keyframe authoring context and use shared action commands. Seeking does not award scores or alter base transforms. Preview, final lesson player and export use shared runtime; editor handles, guides, selection labels and correctness markers are excluded. Actual runtime highlights are authored actions or activity state, not editor overlays.

## 19. Contextual canvas picking for actions and activities

Use a reusable CanvasPicker controller with a clear instruction banner, role label, eligible object highlighting, selected count and Done/Cancel. Examples: select correct apple, assign drag target, choose Move destination, choose counting objects. Picker uses stable IDs, not names or indexes. Selection for role assignment is distinct from normal editor selection; cancel restores previous selection and tool. Incompatible targets are clearly indicated with reason. Provide accessible list alternative with thumbnails and object names. Use selection overlay only, not authored changes until valid confirmation.

For direct spatial destination picking, display a point marker and world coordinate preview, convert to canonical reference dimensions, preserve parent-space semantics and commit into action configuration rather than moving the object. For path editing of a motion trajectory, use shared geometry tools with explicit motion context; do not open advanced artwork editor solely to configure Move Along Path. Detailed path representation belongs to 17.

Activity runtime manipulation is separate: a child's drag/drop position, drawing stroke or selected answer is session state. Never save it to authored scene. Role guides, correct answers and hidden hints must not appear in learner preview unless configured as feedback. Tests must verify that editing input and learner input cannot both handle the same pointer event.

## 20. Visual-first property and accessibility standards

Follow document 09's stable sections and shared components. A property panel is not a generated form for every schema field. Show only relevant controls; use sliders with exact numeric entry, paired scrub fields, visual swatches, thumbnail asset selection and contextual icon groups. Advanced details collapse. The plus icon adds; chevron expands. No permanent Anchor, Used As, Group or Layer Order fields. Group and layer operations belong in the canvas toolbar or Layers.

```text
[Apple thumbnail] Apple 01              ···
Position & Size                         ▾
  X  48%       Y  52%
  W  128       H  128        [lock]
  Rotate 0°  [reset]  [flip H] [flip V]
Appearance                              ▾
  Opacity  ━━━━━●━━  100%
Image                                   ▾
  [thumbnail]  Replace   Crop
  Fit | Fill | Stretch
Effects                                 +
Motion                                  +
Appearance Actions                      +
```

Multi-selection shows only compatible shared fields. Mixed values display a dash/Mixed indicator rather than first selected value. Editing an absolute value sets it for compatible selection; relative scrub behavior must be explicit. Numeric entry supports units, validation and keyboard increments; incomplete input stays in local buffer. Apply one atomic multi-edit and one undo entry. Do not overwrite unrelated properties. Selection context and inspector remain synchronized without opening multiple sidebars.

All icon-only controls have accessible names, tooltips and visible focus. Keyboard-only users can select via Layers, use exact transforms, change order, crop via numeric source bounds when supported, and invoke commands through contextual menu. Provide accessible feedback for snap/selection/invalid operations without excessive live announcements. Do not rely on color alone for correct/incorrect or lock. Keep focus on relevant control after commit. Support high contrast, reduced UI motion and readable text according to design system. Canvas is not the only interaction surface for authoring.

## 21. Component structure and service integration

Suggested paths; adapt existing project organization, do not duplicate components:

```text
src/components/canvas/
  CanvasViewport.tsx
  CanvasToolbar.tsx
  CanvasOverlay.tsx
  SelectionBounds.tsx
  TransformHandles.tsx
  SmartGuideOverlay.tsx
  MarqueeOverlay.tsx
  CanvasContextMenu.tsx
  CanvasPicker.tsx
  CropOverlay.tsx
  InlineTextEditor.tsx
  ViewportControls.tsx
  canvas.scss
src/features/canvas/
  toolRegistry.ts
  selectionSelectors.ts
  gestureController.ts
  canvasCommands.ts
  placementService.ts
src/engines/geometry/
  coordinateAdapter.ts
  bounds.ts
  hitTest.ts
  snapping.ts
  transforms.ts
```

Use existing command result and diagnostic contracts. Avoid introducing another `SceneObject` interface. Suggested commands: createObject, updateObjectTransform, updateObjectAppearance, updateText, updateGeometry, updateCrop, replaceObjectAsset, groupObjects, ungroupObjects, alignObjects, distributeObjects, reorderObjects, duplicateObjects, deleteObjects and placeAsset. Commands validate context and locks, build updates, validate references, commit atomically, record history and schedule autosave per 04. No network or persistence logic in pointer handlers. Scene and artwork adapters use appropriate project/draft commands; shared selection geometry does not imply identical domain ownership.

Use BEM e.g. `.canvas-viewport`, `.canvas-viewport__toolbar`, `.canvas-viewport__overlay`, `.selection-bounds__handle`, `.selection-bounds__handle--active`, `.canvas-tool--selected`. Reuse design tokens from 05. DOM/SVG geometry attributes and renderer transforms are dynamic rendering data; do not use them as an excuse for inline application styling. Use accessible HTML for toolbar/popovers; render object geometry through approved renderer. Clean up listeners, pointer capture, observers, textures and object URLs on scene switch/unmount.

## 22. Performance, error handling and mock examples

Use requestAnimationFrame to coalesce gesture drawing, not to store history or simulate a second playback clock. Subscribe to narrow selectors, cache bounds by revision/transform, avoid reconstructing every object on hover. Large scene hit tests can use spatial indexing after profiling. Virtualize long layer and asset lists. Renderer resources have explicit lifetimes; asset decode failure shows clear placeholder with accessible explanation and repair action. Do not silently drop unsupported geometry, masks or font rendering.

Use deterministic mock fixtures: `The Number Workshop` with a hen, five apples, basket, text, grouped answer card, hidden/locked object, and at least one scheduled motion. Include a Tamil text sample, rotated nested group, two overlapping objects, image with non-square source, thin arrow and off-artboard object. Persist created/edited objects via mock repository + IndexedDB. Mock sample objects must not be rebuilt on reload and overwrite user edits.

Real workflow: add a hen, place five apples, duplicate an apple four times, multi-select apples, align middle, distribute horizontal, group a separate answer card from shape and text, add activity referencing individual apples, save and reload, preview. The hen and apples retain stable references; authoring group/align actions do not trigger student score. If grouping apples would break activity behavior or timing, show the dependency reason instead of proceeding.

## 23. Implementation sequence

1. Audit repository and existing renderer/geometry/selection commands; identify conflicts and migration impact. Confirm transform order and coordinate adapter with tests.
2. Shared viewport, tool registry, selection, hit testing and overlays. Prove zoom/pan accuracy at varied device pixel ratios.
3. Move, resize, rotate, flip and precision inspector integration with one gesture transaction.
4. Text, shapes, lines and asset placement with canonical object/clip creation.
5. Smart guides, snapping, alignment, distribution and layer operations.
6. Group/ungroup and duplicate/delete reference handling; initially enable only lossless supported cases.
7. Image crop/replace, clipboard, accessible alternatives and Design Mode entry integration.
8. CanvasPicker for activities and motion; preview/runtime isolation and persistence.
9. Profile realistic scenes and verify all acceptance criteria. Preserve existing features throughout.

Do not implement all advanced tools at once. Each phase should compile, run tests and produce working end-to-end behavior. Unsupported functions should be omitted or clearly marked unavailable rather than displayed as working controls.

## 24. Acceptance criteria and test matrix

| Test | Expected result |
|---|---|
| Drag 60 CSS px at 50% zoom | Root moves 120 logical px |
| Drag nested child under rotated parent | Correct world movement, parent-local transform updated |
| Cancel drag / capture loss | Original state restored; no revision/history change |
| Drag 100 pointer updates | One committed history entry |
| Resize rotated shape with locked ratio | Ratio and opposite anchor preserved |
| Unsupported shear on reparent | Atomic rejection; no visual approximation |
| Rotate/flip and reload | Exact valid canonical transform restored |
| Select overlapping shapes | Top eligible object selected according to layer order |
| Locked/hidden group or track | Editing constraints inherited; runtime flags unchanged |
| Marquee multiple objects | Correct eligible selection; no duplicate descendants |
| Align/distribute | Correct world positions and one undoable operation |
| Group compatible roots | Visual placement/order preserved; one root clip |
| Group different lifetimes | Rejected or explicit supported repair; no silent retiming |
| Ungroup referenced group | Dependency report; no orphaned actions |
| Crop image then cancel | Original source and crop unchanged |
| Replace image | Instance ID, compatible actions and timing preserved |
| Text Tamil IME | Composition not interrupted; correct rendering in preview |
| Add asset | One instance and one compatible clip, saved atomically |
| Delete referenced apple | Explicit reference repair or rejection |
| Move object on canvas | Timeline range unchanged |
| Move timeline clip | Base transform and local action timing unchanged |
| Pick correct answer | ID reference saved, artwork not mutated |
| Test learner drag | Runtime-only state; authored document unchanged |
| Preview/export | No editor guides, handles or answer markers |
| Switch Scene/Design | No lost work; correct selection/draft handling |
| Save and reopen | Identical authored geometry and references |
| Keyboard-only editing | All baseline operations accessible via controls/menu |
| 1024 px workspace | Panels collapse, canvas and tools remain usable |

Use Vitest for coordinate math, bounds, geometry validation, snap solver, transform invariants and clone/reference operations. Use React Testing Library for toolbar states, focus, mixed values, text IME and cancel behavior. Use Playwright for actual pointer gestures at different zoom, group operations, drag/drop placement, undo/redo, save/reload and learner preview. Test both candidate renderer adapters where applicable. Include regression cases for stale selections, duplicate IDs, disabled tracks and out-of-range objects. Run typecheck, lint and relevant tests; report failures rather than claiming completion.

## 25. Final Codex instructions and open decisions

Read existing code and docs 01–10 before implementation. Use the canonical data models, state ownership, commands, visual tokens and layout. Reuse existing components and engines. Do not create separate video and interactive canvases or a separate inspector for each feature. Keep scene canvas and artwork editor distinct in domain responsibilities but shared in gesture/geometry infrastructure. Do not use form-heavy controls for operations that can be direct or visual.

Proposed defaults requiring verification: transform matrix convention and existing renderer compatibility; exact shortcuts and modifiers; snap tolerance, zoom range, nudge steps and size presets; text frame resize behavior; marquee intersection policy; cross-track layer reorder behavior; unsupported shear handling and group timing constraints; clipboard format and cross-project paste; video crop and simple masks (schema-dependent). These are not claims about implemented functionality. If existing contracts differ, report the conflict and update the relevant owning specification before changing schema or behavior. Do not silently implement features not supported by the canonical model.

Source alignment: this specification consolidates the approved user requirements for Scene Mode editing tools, grouping, alignment, image editing and common properties; documents 02 (geometry/renderer), 03 (Transform, Geometry, SceneObject, clips and grouping), 04 (gesture transactions), 05–06 (visual system/workspace), 07 (Scene tools), 08 (Design boundaries), 09 (inspector) and 10 (scene lifecycle/reference remapping). Older references are supporting material, not competing sources of truth. `13-VECTOR-ARTWORK-EDITOR.md` owns advanced vector editing details; `15-TIMELINE-SYSTEM.md` owns timing and track editing; individual activity specs own validation logic.

**Definition of done:** A creator can compose and edit a complete scene using direct canvas tools, with synchronized layers, properties and timeline; all edits are validated, undoable, persistent and correctly reflected in the shared lesson runtime, without duplicating engines or introducing complex forms.
