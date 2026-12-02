# 13 — Vector Artwork Editor

**Product:** Canopy Studio  
**Audience:** Codex implementation agent, frontend engineers and UI/UX designers  
**Status:** Proposed technical feature specification; not an implementation or repository audit.  
**Dependencies:** 01–06, 08–09, 11–12. Read 03-DATA-MODELS.md and 04-STATE-AND-PERSISTENCE.md before implementing. Character pose sequencing is owned by 14-CHARACTER-POSE-ANIMATION.md.

## 1. Objective and scope

Provide an editable, Illustrator-inspired vector artwork environment inside the existing Design Mode. Creators should be able to draw a hen, change its wing, create an apple, build a garden background, import SVG artwork, and reuse the resulting assets in educational scenes. The editor must support direct drawing and precise editing without programming, scripting or Scratch-style blocks. A professional creative experience is more important than exposing every geometry parameter as a field.

The approved user requirements come from the Design Mode source specification (`Pasted markdown (2)(1).md`, especially sections 4–16, 17–18, 21–25) and the existing 08-DESIGN-MODE-UI.md. This document translates those requirements into geometry, command, rendering and acceptance contracts. Details such as numeric tolerances, Boolean behavior, import limits and rollout priorities are proposed engineering decisions; verify them against the repository and rendering spike rather than treating them as implemented features.

### Non-negotiable boundaries

- Exactly two Studio modes: Scene and Design. No separate Vector mode or permanent right inspector.
- Design edits reusable artwork in isolation, not a scene object's world transform, timeline, motion, audio or activity data.
- Character, Object and Background use the same editor and artwork model. Only character artwork has the pose strip.
- Reuse the design system, contextual property registry and command/history infrastructure. No separate long forms for each tool.
- Canonical geometry stays serializable, library-independent and editable. SVG elements, Paper.js objects, textures, pointer sessions and generated thumbnails are not project state.
- Never flatten an editable vector or convert live text into paths silently. Unsupported features must be reported.
- No fake toolbar functionality. Gate unsupported operations and describe what remains unavailable.

## 2. Approved workspace and interaction layout

```text
┌───────────────────────────────────────────────────────────────────────────┐
│ ← Hen Character / Idle        Scene | DESIGN        Undo Redo Apply & Return│
├──────┬──────────────────────┬─────────────────────────────────────────────┤
│ V    │ Layers | Properties  │ Contextual tool controls            Fit 100%│
│ A    │ Colors | Artboard    ├─────────────────────────────────────────────┤
│ P    │ (Poses if character) │                                             │
│ N B  │ ▾ Hen                │            ┌──────────────────┐             │
│ U L  │   ▾ Head             │            │                  │             │
│ T G  │     Comb             │            │  Editable art    │             │
│ I E  │     Eyes             │            │  + node handles  │             │
│ K    │   ▾ Body             │            │                  │             │
│ H Z  │     Wing             │            └──────────────────┘             │
│ Fill │     Tail             │                                             │
│Stroke│   ▾ Legs             ├─────────────────────────────────────────────┤
│      │                      │ Idle | Walk 01 | Walk 02 | Speak | + Pose    │
└──────┴──────────────────────┴─────────────────────────────────────────────┘
```

The bottom strip exists for character poses only. Objects and backgrounds reclaim the height for the artboard. Keep exactly one primary contextual left panel visible; switch among Layers, Properties, Document Colors, Artboard and Poses without clearing the current selection or draft. Use the resizable 320 px default panel and shared sizing constraints in 05/06/08. The drawing rail is a mode-specific tool rail, not another full inspector. Popovers may temporarily overlay the workspace. Never create a permanent right-side panel to fit more controls.

The artboard is visually distinct from the pasteboard. Transparent artwork uses a checkerboard within the artboard; checkerboards, guides, selection handles and onion skins are editor overlays and never part of export. A creator can draw outside the artboard, but the exported asset is clipped to its authored artboard bounds unless a future explicit export-region feature is supported.

Use dark surfaces and purple selection colors from 05. Compact section headers, swatches, numeric scrub fields, two-column dimensions and tool icons follow 09. Maintain accessible contrast and visible focus. Keep the document art colors independent from the Studio chrome.

## 3. Canonical data model and geometry ownership

Use the existing `ArtworkDocument`, `ArtworkNode`, `Geometry`, `PathSegment`, `Paint`, `Appearance`, `Stroke`, `TextStyle`, `Transform` and `CropRect` definitions in 03. Do not introduce a duplicate VectorDocument store. Artwork records have ordered roots and ordered group child IDs; the parent index is derived. A node belongs to one parent or the root list, never both. IDs are stable across rename, move, selection and ordinary editing.

An artwork node may contain a shape, text, image or group. Shape geometries include rectangle, ellipse, polygon, star, line and path. A rounded rectangle is the rectangle geometry with radius; triangle is a polygon with three points. Arrowheads belong to line geometry. A drawn cubic Bézier path uses M/L/C/Q/Z commands, each with an identified segment. A compound path contains multiple subpaths in the same geometry and a fill rule. Do not confuse a group of separate fills with a compound path containing holes.

| Persistent authored/draft content | Derived or session-only data |
|---|---|
| Artboard size, registration, roots and nodes | Viewport pan, zoom, active tool |
| Geometry, transform, paints, strokes and effects | Selection handles, path hover, hit-test cache |
| Text and typography, raster asset references | Font handles, decoded images, texture caches |
| Named document colors and mask relationships | Active gradient stop, hover and smart guides |
| Stable artwork and pose references | Pointer samples, transient drawing preview |

Artwork is edited in an isolated DesignDraft. The project retains the previously committed artwork revision until Apply. Draft nodes and project nodes must not share mutable geometry objects. When editing an existing pose, open its artwork document; avoid overwriting the character's original or default-pose artwork unless it is explicitly the selected target. Cross-pose changes require a deliberate operation and validation. No skeletal rig is required.

### Schema gaps to resolve before enabling capabilities

The current Transform has position, size, angle, flips and registration anchor, but not arbitrary affine shear. Geometry has a single rectangle radius, not four independent corners. Stroke has no enabled flag, paint order beyond its list, dash offset or alignment field. Effects have no enabled flag. Gradient start/end alone do not describe arbitrary elliptical or transformed radial gradients. NodeBase has `maskNodeId` but no separate mask mode or shared-mask ownership metadata. Named document colors are value swatches, not linked tokens. Text has no path layout model. Do not invent these fields inside React state and expect them to survive reload/export. If the feature is necessary, propose a versioned model extension, validation, migration, commands and parity tests first. Otherwise disable it or offer an explicit compatible conversion. No live Boolean operands, non-destructive vector eraser masks, per-corner editing or advanced typographic features until their representation is approved.

## 4. Coordinate and matrix contract

Use logical artwork pixels as the editing unit. Maintain distinct client, viewport, artboard, parent, geometry-local and raster-source coordinate spaces. Reuse the geometry contract in 11. Device-pixel ratio is not an authored scale. Percentage inputs, if used, are presentation conversions, not additional stored transforms. Scene X/Y and artwork X/Y are different values and must never be synchronized implicitly.

For column vectors, define local transform as `T(position) × R(rotation) × S(signedScale) × T(-localAnchor)`. The scale derives from the node's authored size relative to its geometry's reference bounds; flipX/Y supply the signs. Use a single shared definition of reference bounds for a given node type, including groups and degenerate line paths. Registration is a normalized point converted using those bounds. Compose parent matrices from the root down. Convert screen coordinates back using the inverse viewport and world matrices. Use a common adapter for rendering, selection, snapping and exporting, not four independent calculations.

Example: at 200% zoom, a pointer movement of 20 CSS pixels corresponds to 10 logical pixels along the matching artboard axis before parent transforms. Under a rotated parent, convert the delta through the inverse parent linear transform. Translating a vector must not include the matrix's translation term. Rotation and flips preserve the chosen pivot. Zooming around the cursor changes only viewport pan and scale.

Handle zero width/height geometry (a straight horizontal or vertical line) without division by zero. Define a nonzero reference frame or explicit line endpoint transformation. Reject singular, nonfinite and unsupported transform results. Do not clamp every object inside its artboard. Store full floating-point geometry; rounding is for presentation and explicit export precision only. If reparenting produces shear not representable by the model, reject safely or offer an explicit geometry-baking operation for supported paths. Do not silently approximate or distort text, strokes or gradients.

Proposed adapters, with names subject to existing code:

```ts
interface ArtworkGeometryPort {
  getLocalBounds(nodeId: NodeId): Bounds;
  getWorldBounds(nodeId: NodeId): Bounds;
  getWorldMatrix(nodeId: NodeId): Matrix2D;
  clientToArtboard(point: Point): Point;
  artboardToLocal(nodeId: NodeId, point: Point): Point;
  hitTest(point: Point, options: ArtworkHitOptions): ArtworkHit[];
  toPath(nodeId: NodeId): GeometryResult;
}
```

These are adapter contracts, not new persisted models. `Bounds`, `Matrix2D`, hit options and result types should reuse the shared geometry definitions. Test matrix round trips, flips, deep nesting, nonuniform scales and viewport resizing. Never store browser-specific matrix objects in the document.

## 5. Tool registry and contextual toolbar

| Tool | Key candidate | Primary behavior | Contextual controls |
|---|---|---|---|
| Selection | V | Select and transform nodes/groups | Align, group, flip, rotation |
| Node Editing | A | Edit anchors and curve handles | Corner/smooth, join, split, delete |
| Pen | P | Draw straight or curved paths | Finish, close, fill, stroke |
| Pencil | N | Freehand centerline drawing | Smoothing, simplify |
| Brush | B | Expressive vector outlines | Size, opacity, color, smoothing |
| Shape | U | Drag parametric geometry | Shape picker, radius, sides |
| Line/Arrow | L | Draw and edit endpoints | Arrowheads, stroke width, caps |
| Text | T | Insert/edit live text | Font, size, weight, alignment |
| Gradient | G | Manipulate gradient handles | Linear/radial, stops, reverse |
| Eyedropper | I | Sample artwork paint or color | Sample mode, add swatch |
| Eraser | E | Remove supported vector region | Size, preview, cancel |
| Scissors | K | Split supported paths | Split point, finish |
| Hand | H | Pan viewport | Temporary Space pan |
| Zoom | Z | Zoom in/out or fit | Zoom and fit presets |

Fill/stroke swatches are persistent tool settings within the editing session; they are not a fifteenth drawing tool. Support swap colors and None where appropriate. A new shape uses the current tool paint defaults; changing defaults does not mutate existing nodes unless the control explicitly targets selection. A tool flyout provides related tools without widening the rail. Keyboard shortcuts are proposed, centrally registered, and suppressed during text/numeric/IME editing. Escape cancels a transient gesture before exiting a deeper selection. Tool switching cancels or explicitly finishes unfinished paths according to the gesture contract; no silent partial commits.

A registry entry owns tool ID, label, icon, availability, contextual controls and controller factory. It does not own a second copy of geometry. Use a renderer-independent controller to consume pointer and keyboard events and emit preview operations or validated commands. React components subscribe to relevant selection and tool state only.

## 6. Selection, layers and hit testing

Click selects the topmost visible unlocked painted geometry. Shift toggles membership using the shared modifier conventions. Empty-space drag begins a marquee; document the default (proposed: fully enclosed bounds) and provide crossing selection as an optional modifier, not ambiguous behavior. Double-click a group or use the Layers tree to enter its scope; Escape returns one level. Node editing targets one supported path or selected path nodes. Select All operates on the current editing scope and respects locks. Avoid selecting the artboard merely because the pointer misses a node.

The renderer hit test must account for actual fills, stroke width, clipping, hidden ancestors, transforms and paint order. Selection handles and Bézier handles take precedence over document geometry. Provide a small CSS-pixel hit slop for thin paths and tiny handles; convert through the relevant matrices. Use a spatial index or bounds prefilter for large documents, followed by precise geometry tests. A bounding-box-only hit must not select a transparent hole by default. Layer-tree selection provides an alternative for empty paths or obscured objects. Locked objects may be inspected through the tree but are read-only until unlocked. Do not allow an unlocked descendant of a locked group to bypass its ancestor restriction.

Layers panel supports expand/collapse, rename, reorder, drag reparent, add group, duplicate, delete, hide and lock. Use stable ID keys. Reordering within one parent changes explicit child order. Reparenting preserves world geometry when representable, validates masks, and disallows cycles/self-parenting. All destructive operations check affected nodes and references first. A mask is represented visually as a mask relationship, not an unrelated hidden layer. Selection state must update after deletion, Boolean replacement and path split; it should never retain nonexistent IDs.

## 7. Gesture lifecycle and undo transactions

All drawing and editing follow Begin → Preview → Commit or Cancel. Capture the pointer on the correct interactive surface. Record the initial node data, base revision, selection, tool and coordinate transforms at gesture start. Pointer updates calculate previews against the initial state or bounded accumulated samples. Batch renderer updates using an animation frame; avoid one persisted write per pointer event. Pointer release validates the result, commits one draft command and creates one undo entry. Escape, lost capture, pointer cancellation, mode change and stale revision cancel safely. Clear temporary overlays in every terminal path.

A Pen path is a multi-click gesture with its own local unfinished state; finishing the path creates one node and one draft history entry. Do not autosave an unfinished pointer gesture as authored geometry. Draft checkpointing may retain committed draft commands according to 04, but project autosave starts only after Apply. Undo restores geometry, ordering, appearance and dependencies together. Redo restores the same IDs where valid. History should retain immutable blob references, not copied raster bytes. Continuous opacity, color, gradient and numeric scrubbing gestures each create one history entry on commit. A keyboard nudge may group repeated key events into one bounded gesture as specified in 04/11.

Use validated commands for geometry edits; suggested names: `CreateArtworkNode`, `UpdateArtworkTransform`, `EditPath`, `ConvertShapeToPath`, `ReorderArtworkNodes`, `GroupArtworkNodes`, `ApplyPathBoolean`, `SetArtworkPaint`, `CreateClipMask`, `ReleaseClipMask`, `SplitArtworkPath`, `SetArtworkText`, `ApplyArtworkDraft`. Map names to existing command conventions. No direct mutation of project maps from a UI handler.

## 8. Transform, alignment and grouping

Selection bounding box is oriented to local axes for a single node; multi-selection uses an explicitly documented common artboard-aligned frame. Show eight resize handles and a rotation affordance where supported. Handles remain usable at different zoom levels. Resize changes authored size or geometry according to node type; it must not also multiply the same transform twice. For text, distinguish resize of layout box from scaling glyphs; default box resize preserves font size where supported. Explicit scale-text operation is separate. For a line, edit endpoints or transform the line using its nondegenerate reference frame.

Maintain aspect ratio using the shared lock and modifier policy. Dragging a handle keeps the opposite handle fixed in the chosen coordinate space. Rotation is around registration/pivot; support optional angle snapping (proposed 15 degrees), and exact numeric editing. Crossing a resize handle may flip only through the defined flip behavior; keep positive size values and explicit flip flags. Refuse near-singular transformations. Show snapping guides for artboard center/edges, object bounds and selected anchor positions; choose a deterministic closest candidate and suppress oscillation using a small hysteresis. Proposed baseline snap tolerance: 6 CSS px, configurable and verified with 11. Temporary snap disable should be accessible.

Alignment works against selection bounds, artboard or an explicitly chosen key object. Do not move a locked object when aligning against it. Distribute requires at least three eligible nodes; define equal gaps versus equal centers and label the chosen operation. Grouping creates one group with child order maintained and equivalent world transforms. Ungroup validates resulting transforms, mask and group effects. If group opacity/filter/mask cannot be transferred without changing composition, block ungroup or offer explicit flattening with warning. Never duplicate group effects onto children without checking visual semantics. Group operations are atomic and undoable.

## 9. Parametric shape tools

Show a visual picker for Rectangle, Rounded Rectangle, Ellipse, Triangle, Polygon, Star, Line and Arrow. Drag from start to end to create a shape; modifier constrains equal dimensions, center-origin modifier is optional and must not conflict with pan. A click without meaningful drag may create a documented default shape size or cancel consistently; proposed default: cancel accidental micro-drag. Use a live outline preview and existing fill/stroke defaults. Commit one node on release. Do not create invisible zero-area shapes accidentally.

| Shape | Relevant controls |
|---|---|
| Rectangle / rounded rectangle | Width, height, uniform radius |
| Ellipse | Width, height; circle constraint |
| Triangle / polygon | Vertex count and rotation if supported, editable points |
| Star | Point count and inner ratio |
| Line / arrow | Endpoints, stroke width, arrow start/end |

The polygon model stores actual points; vertex count is derived from a regular polygon when applicable. Do not store an independent side count that disagrees with edited points. A regenerate-regular-polygon operation is explicit and warns when replacing custom points. Star point count must be an integer >= 3 and inner ratio within a validated nondegenerate range. Rectangle radius is constrained to half the smaller dimension. Use shape-specific compact controls and visual icons, not a full property form. Convert to Path is explicit, preserves visual appearance to documented tolerance and allows node editing. After conversion hide parametric controls; undo restores the original geometry and ID. Do not create duplicate overlapping source shapes during conversion.

## 10. Pen and Bézier path construction

Pen click creates an anchor with a straight segment; click-drag creates a tangent pair for a curve. Display a rubber-band preview to the current cursor, and the incoming/outgoing handles of the active anchor. Click the first anchor to close a valid subpath; show a close indicator. Finish an open path via Enter or explicit Finish. Escape cancels unfinished geometry. Backspace removes the last uncommitted anchor. Provide keyboard-accessible finish and cancel controls. Do not let a path with insufficient distinct points commit invalid geometry.

Canonical paths use absolute local coordinates and ordered M/L/C/Q/Z commands. An M starts a subpath; L/C/Q requires a current point; Z closes to the most recent M. For an open path, SVG-style fill may visually close the contour but stroke stays open; explicitly reflect that behavior or default new open drawing to stroke-only. Support multiple subpaths, preserve fill rules and avoid implicit closing commands. Stable segment IDs support selection and undo; distinguish an anchor endpoint from control handles by a derived handle key. Closure shares the logical starting anchor rather than introducing a divergent duplicate point. Importer normalizes shorthand and relative commands. Arc conversion uses documented tolerance; no uncontrolled approximation.

Cubic curve evaluation: `B(t) = (1−t)^3 P0 + 3(1−t)^2 t P1 + 3(1−t)t^2 P2 + t^3 P3`, where P0 and P3 are endpoints and P1/P2 controls. For splitting, use de Casteljau subdivision at parameter t, producing two exact cubics with matching junction. For quadratic conversion to cubic, derive exact equivalent controls. Curve hit testing and nearest point should use the geometry adapter with bounded numerical error; do not use a fixed tiny number of straight segments as the canonical geometry. Preview tessellation may be adaptive, based on zoom, without changing persisted path data.

## 11. Node editing and path operations

When a shape is selected and Node Editing activated, allow explicit Convert to Path if necessary. Show anchors as compact squares, selected anchors purple, curve handles as circles with thin tangent lines. Clicking a segment selects it; double-click or Add Node inserts an anchor at the nearest curve parameter. Dragging an anchor moves adjacent attached handles by the same local delta. Dragging a control handle changes the relevant segment. Smooth maintains collinear opposite directions; symmetric additionally matches lengths when supported. Corner handles may move independently. Since 03 does not store node-kind constraints, baseline corner/smooth are editing operations on geometry, not persistent mode flags. If durable smooth/symmetric constraints are desired, extend schema first.

Join requires two compatible open endpoints; reverse path direction when necessary while preserving cubic controls and path orientation. Join across nodes only after compatible style, transform and dependency checks. If styles differ, show explicit result-style choice or disable the baseline operation. Joining the two ends of one path closes it. Split opens a closed contour or divides an open contour into two paths, with exact subdivision where required. Preserve remaining geometry and original appearance where possible. Deleting an anchor must specify reconnection policy: baseline reconnect with a straight segment or require an explicit simplify operation, show preview, never claim exact original curve. If too few anchors remain, prompt before deleting the path or cancel.

Keep node selections keyed by segment/handle identity. Inserting a segment preserves existing unaffected IDs; new IDs are deterministic within command replay. Reversing a subpath remaps control associations correctly. Validate path grammar and finite coordinates on every commit. Test closing, holes, mixed L/Q/C commands, split at t near endpoints, undo, nested transforms and flipped artwork.

## 12. Pencil and Brush

Pencil captures pointer samples in artwork coordinates and creates an editable centerline. Expose smoothing through visual presets (Off, Low, Medium, High) and a compact optional slider. Simplify using an approved algorithm with bounded deviation in logical units; preserve endpoints and intentional corners. Convert fitted curves to canonical path commands. Avoid extreme point counts from high-frequency input. Sampling and smoothing policy should not change based solely on display refresh rate. If pressure is unavailable, use a stable default. Preview should closely match committed geometry.

Brush captures pointer samples with pressure where supported and uses a stroke outline generator candidate such as perfect-freehand. Baseline output is an editable closed filled vector path, not bitmap paint. Brush size, opacity, color and smoothing are visual controls. Distinguish Pencil's centerline/stroke semantics from Brush's expanded outline. A generated outline does not automatically support editing original brush pressure afterward; explain that limitation. If future editable pressure strokes are needed, add a canonical brush geometry variant and migrations. Do not store raw pointer events, timestamps or device details in the project. Cancel removes the entire preview. Limit samples and worker computation; simplify carefully without destroying small features. Test mouse, pen, touch input where supported, sharp turns, fast drags and single-point strokes.

## 13. Pathfinder and compound geometry

Present four icon buttons with miniature overlapping-shape previews and names: Unite, Subtract, Intersect, Exclude. Enable only when at least two eligible, unlocked, closed filled shapes can be represented in a common coordinate space. Baseline operations are destructive geometric replacements within the draft, recoverable through undo. No live Boolean groups are promised. Paper.js is a candidate for the pure geometry adapter; confirm its actual results in the repository's rendering spike before relying on it. Never persist its internal objects.

| Operation | Result |
|---|---|
| Unite | Area covered by any selected operand |
| Subtract | Back/base operand minus front operands |
| Intersect | Common overlap of all selected operands |
| Exclude | Odd-parity covered area, preserving holes |

Use explicit stack order from the Layers tree, not click order. For Subtract show which shape is base and which shapes cut it. Baseline restrict operands to the same parent to avoid ambiguous stacking and transform semantics. Convert supported primitive shapes to paths in memory; evaluate world/parent geometry in a common space. Preserve curves where possible and preserve compound-path topology. Decide and document fill-rule handling; verify holes and winding with render/export tests. Baseline result adopts the base/back operand appearance for all operations; preview this before commit. Strokes are not part of the Boolean region unless the user explicitly outlines them through a supported operation. Text, raster, open paths, masked groups and unsupported effects are ineligible rather than silently flattened. For filled objects with strokes, warn that result stroke follows the resulting boundary, not original strokes.

Place result at the base operand's original stacking position with a stable new ID; retain original IDs in undo history. Validate any dependent references before replacement. If result is empty, show the outcome and ask explicitly before removing operands, otherwise leave them untouched. If library errors or invalid/self-intersecting output cannot be resolved faithfully, reject and keep original geometry. Use bounded worker tasks for expensive operations and verify base revision on return. Test overlap, disjoint shapes, containment, coincident edges, tangency, nested holes, self-intersections, tiny slivers and flipped operands. A visual preview does not guarantee a valid geometric result.

## 14. Fill, document colors and gradient editing

The inspector Fill section shows paint swatch, color/gradient preview, opacity, visibility and remove. Plus opens Solid, Linear Gradient and Radial Gradient. Reorder fills only when the shared renderer can reproduce the same paint stack in SVG and runtime. Use enabled fills in the canonical ordered array; distinguish node opacity from per-paint opacity. No fill means no enabled fills, not a white fill. Transparent color with alpha zero remains a defined paint if needed. Color values and opacity validate separately; use the shared color picker and swatches.

Document Colors are named swatches with stable IDs. Add from selection or eyedropper, rename, edit and remove. Applying a swatch copies its value into the paint under the current schema. Editing a swatch does not retroactively recolor artwork unless linked tokens are implemented through an approved extension. Show names and accessible hex values. Shared styles may be proposed later, not simulated via duplicated hidden fields.

Gradient tool displays on-artboard endpoints and a gradient strip in a compact popover. For linear gradient, start/end define the direction and length in a documented node-local coordinate system; the stop offsets are normalized 0–1 along that line. Proposed convention: logical node-local coordinates, converted to SVG user-space coordinates on export; verify existing representation before adoption. Radial baseline interprets start as center and end as radius endpoint, supports circular radial gradients only unless schema extension supports more. Reject or normalize zero-length vectors with explicit default. At least two valid stops, stable IDs, sorted offsets, deterministic equal-offset ordering for hard stops. Add stop at clicked offset by interpolating neighboring colors using the agreed color interpolation policy; remove only when at least two remain. Reverse swaps stop offsets (`1−offset`) and order while preserving endpoints. Direct handle moves and stop drags preview live and commit one command. Angle/center/radius controls are derived from endpoints. Do not store independent angle, radius and endpoints. Imported transformed/elliptical or focal radial gradients require explicit compatibility review rather than silently changing their shape.

## 15. Stroke and appearance effects

Stroke row includes swatch, width and compact menu for cap, join and dash. Cap/join use recognizable icons, dash presets show actual line previews. Width is nonnegative and finite; choose a documented max for UI scrubbing but validate sensible resource bounds. Dashes are finite nonnegative lengths, not all zero; normalize odd-length sequences according to the renderer contract. Keep line cap, join and arrowheads consistent in canvas and export. Stroke alignment beyond centered is not baseline; miter limit/dash offset/custom profiles require support in schema and rendering before exposure. The current Stroke type has no enabled flag or separate overall opacity; use Paint opacity and removal or approved schema extension for hide/show. Do not silently change width to zero as an irreversible proxy for disabled stroke.

Effects use the existing Shadow, Blur, Glow and Outline definitions. Add via plus menu, display a short row and compact popover for relevant parameters. Shadow offset uses paired fields or a visual direction control; blur/radius and opacity use sliders with exact values. Effects list order must have documented render semantics. Group opacity applies to the composited group, not independently to each child, to avoid overlap darkening errors. Outline effect is distinct from geometric stroke or Convert Stroke to Path. Do not present enable toggles for effects until an enabled field or consistent command policy exists. Render filters in Design and Scene with parity tests; if a renderer cannot support the effect, use validated raster fallback retaining original editable artwork or block the feature. Expensive blur/glow must obey preview resource limits and clipping rules. Unsupported filter import is never silently ignored.

## 16. Text editing and image nodes

Text tool click creates point text or drag creates a text box according to the supported layout model. Double-click enters a text editing overlay, with caret and selection aligned to transformed artwork. Use native IME-capable editing, preserve Tamil/Unicode, multiline text, grapheme clusters and bidirectional layout. Do not apply global editor shortcuts while editing. Commit on explicit finish/blur policy, Escape restores previous text. Keep the string and `TextStyle` canonical; do not persist DOM markup as text. Font family, size, weight, italic, underline, line height, letter spacing and alignment use compact shared typography controls. Validate direction and language. Show missing font warnings with fallback preview. Export must use available/licensed fonts and consistent shaping; an outline library alone is insufficient for Tamil. Convert to Path is explicit and only available with verified shaping and font-outline capability. Text-on-path, rich mixed-style spans and advanced paragraph layout need model extensions; do not promise them as baseline.

Image nodes reference `ImageAsset` records and normalized source crops. Import PNG/JPEG/WebP through 12. Crop overlay shows original bounds, retained region and reset; no destructive pixel edits. Preserve original bytes and use source-oriented coordinates after agreed orientation normalization. Replace image checks crop compatibility and aspect behavior. Fit/fill must derive from a documented frame rule or explicit crop/transform operations; no hidden unpersisted state. A raster hen has no separately editable eyes or wings. Offer manual vector drawing or future explicit tracing, not fake path selection. Raster erasing and pixel painting are outside baseline vector editing; clipping masks can provide non-destructive visual crops.

## 17. Clipping masks, Eyedropper, Eraser and Scissors

### Clipping mask

Select an eligible closed shape and content node/group under the same parent. Use the front/top shape as mask by default, with an explicit visual preview. Baseline uses geometric clipping, not luminance/alpha masking. Propose `maskNodeId` on the content owner, with the mask node retained as a sibling and excluded from ordinary standalone drawing by a derived reverse-reference index. Enforce one owner per mask, no self-reference, no cycles through hierarchy or mask links, compatible parent spaces, and no mask that is an ancestor of its content. Confirm this ownership policy with 03 and existing renderer; if not representable consistently, implement schema migration before enabling masks. A mask contributes its filled geometric region, not stroke or filters. Editing the mask through Layers reveals its editable geometry; editing content preserves clipping. Release clears the relationship and restores mask as an ordinary visible node according to original flags. Reorder/reparent/delete operations must validate or repair mask dependencies atomically. Export uses unique local clipPath IDs and matching transform space. Test nested groups, holes, rotated masks, release, duplication and undo.

### Eyedropper

Use I to sample artwork color, not arbitrary desktop pixels. Provide two clearly differentiated modes when implemented: sample a supported node's paint (including gradient reference copied as a value), or sample the composited color at a point in the safe artwork render target. Default baseline can be paint sampling, with explicit fallback for unsupported effects/raster colors. Exclude guides, handles and checkerboards. Color sampling must use consistent coordinates and color space; show a magnified preview if available. Clicking applies to the chosen fill/stroke or tool default, one undoable change. Escape cancels. Cross-origin or unreadable media must produce an error, not black as a fabricated result.

### Eraser

Baseline vector eraser removes filled geometry by subtracting a swept closed brush outline from eligible selected paths. Show a size cursor and live preview; compute bounded union of sampled sweep segments, then Boolean difference. Do not erase locked or unrelated nodes. Open strokes require explicit outline conversion or are unavailable. Raster alpha erasing and non-destructive erase masks are not baseline. A fully erased shape triggers the documented deletion/dependency policy. On geometry failure, keep the original node. One gesture produces one undo entry; cancel restores originals. Keep output compound paths and holes valid. Test thin parts, repeated passes, disjoint results and transformed selections.

### Scissors

Click an eligible path segment to split at nearest parameter using exact subdivision for supported curves. Open path becomes two open paths; closed path becomes one open path with coincident endpoints at the cut. For filled shapes warn that the visual fill may remain implicitly closed until geometry is edited; show result preview. Preserve appearance, node placement and stack order; validate dependent references. No scissors on bitmap content. Use explicit close/join operations to recover paths, and one undo to restore exact source. See section 11 for split identities and transform rules.

## 18. Artboard, registration and pose editing integration

Artboard panel shows name, width, height, orientation, transparency where applicable and registration for character artwork. Proposed baseline resize policy: change artboard bounds without scaling nodes; offer scale-content only as explicit supported command with preview. Changing dimensions may clip content; warn with affected bounds. For pose artwork, common artboard dimensions and normalized registration must remain consistent across the character. A pose-specific resize that breaks this contract is blocked or offered as an explicit all-poses transaction, not applied silently. Registration is the stable point used by Scene rendering to keep a character from jumping when poses change. It is not a scene motion setting.

Pose strip supports choosing, creating, duplicating and uploading poses. When switching pose with uncommitted geometry gesture, finish or cancel according to tool policy. Preserve draft changes per pose or require a clear commit/discard decision; the baseline single-artwork DesignDraft in 03 cannot implicitly hold multiple mutable artwork documents. Use a validated draft bundle extension only if multi-pose editing is required. Onion skin is a read-only reference overlay with adjustable visibility/opacity, never exported or included in hit tests. No animation duration, speed, keyframes or timeline inside Design Mode. Scene Mode creates reusable pose animation sequences; document 14 defines those semantics.

## 19. Safe SVG and raster import/export

Follow the Asset Library limits and staging rules in 12. SVG input is untrusted XML. Validate bytes, parse without scripts or network requests, sanitize with an explicit supported element/attribute policy and a sanitizer as defense in depth. Reject scripts, event attributes, foreignObject, unsafe URLs, external styles/references and external entities. Local references must be bounded and remapped; detect cycles. Limit file size, nesting, node counts, path commands, gradients, masks, filters and embedded decoded pixels. Suggested initial limits beyond 12: 10,000 artwork nodes, 100,000 path segments per import and depth 64, configurable after profiling. These are proposed guardrails, not measured capacities. Do not use untrusted SVG markup with innerHTML or mount it in the live document.

Normalize viewBox, units, preserveAspectRatio and supported transforms; convert basic SVG shapes and path commands to canonical geometry while preserving styling and group structure. Resolve supported inherited presentation attributes before canonicalization. CSS features, symbols/use, patterns, markers, complex filters, text paths, animation and unsupported transforms must receive explicit diagnostics unless tested support is added. Expand local use references only with depth and total expansion budget. Handle absolute/relative/shorthand commands, arcs and compound paths carefully. Do not silently drop unsupported content. Allow user to cancel, import only a reviewed supported subset with warning if appropriate, or explicitly use a safe raster fallback when available. Original quarantined bytes are not used as executable preview or normal export. Raster images retain immutable blob references; import staging and Apply must ensure no dangling resources.

Export SVG from canonical document via a serializer with escaped text/attributes, unique IDs, controlled paint and clip definitions, artboard viewBox and supported transforms. Export PNG by deterministic rendering of the same artwork at chosen scale; use transparent background when applicable. No editor overlays or onion skin. SVG optimization is optional on an export copy, not destructive optimization of source. For unsupported text/font embedding, mask or effect combinations, surface diagnostics before export. Test generated SVG by reparsing safely, comparing geometry and rendering. Confirm successful output exists before reporting export completion. Never claim full arbitrary SVG compatibility.

## 20. Renderer, geometry adapter and performance

Prefer SVG-oriented Design rendering with a library-independent geometry adapter; Paper.js is a candidate for path/Boolean operations, perfect-freehand for brush outlines, DOMPurify for sanitization defense, as established in 01. Scene renderer may use PixiJS after fidelity testing. Do not implement separate authoritative representations for each renderer. Build a pure `ArtworkDocument -> render description` compiler shared across previews, thumbnails and export as far as practical. SVG DOM is a projection; transient pointer previews may update renderer state through a bounded adapter without committing the document. Render selected geometry using stable IDs and dirty revision caches. A raster fallback is a derived texture, not replacement for editable artwork. Cache by artwork revision, dimensions, font/resource revisions and renderer settings. Revoke object URLs and release decoded resources when no longer pinned.

Separate content, viewport and overlays; only content renders in export. Use spatial index for hit testing and lazily compute exact bounds. Memoize geometry conversion and parent matrices. Recompute descendants when parent changes. Heavy Boolean/import operations can use workers if supported; pass serializable geometry, not DOM nodes. Include task ID, base revision and cancellation token; ignore stale responses. Use bounded memory and task queues. Avoid parsing all poses on every pointer move or rendering hidden panels. Establish performance budgets by measuring representative 100/1,000-node documents on target desktop hardware; proposed target interactive 60 fps where feasible, with graceful reduced-detail preview under load. Do not claim measured results without benchmarks.

## 21. Shared UI components and implementation structure

Reuse the shell, registry and inspector in 05–09. Suggested structure (adapt to actual repository):

```text
src/features/artwork/
  components/ArtworkLayersPanel.tsx
  components/ArtworkInspector.tsx
  components/ArtboardPanel.tsx
  components/PathfinderControl.tsx
  components/GradientEditor.tsx
  components/DocumentColorsPanel.tsx
  tools/selectionController.ts
  tools/nodeController.ts
  tools/penController.ts
  tools/freehandController.ts
  tools/shapeController.ts
  tools/gradientController.ts
  tools/eraserController.ts
  commands/
  selectors/
src/engines/geometry/
  matrices.ts
  paths.ts
  bounds.ts
  snapping.ts
  booleanPort.ts
src/adapters/geometry/
  paperGeometryAdapter.ts
src/adapters/rendering/
  svgArtworkRenderer.ts
src/adapters/media/
  svgImport.ts
  artworkExport.ts
src/workspaces/design/
  DesignWorkspace.tsx
  DesignWorkspace.scss
```

Use React + TypeScript, SCSS and BEM, no inline CSS for application styling. SVG geometry attributes and isolated renderer transforms are authored/runtime data, not application style exceptions beyond 01. Shared `PropertySection`, `NumericScrubInput`, `ColorPicker`, `VisualPresetPicker`, `IconGroup`, `SliderValue`, `ContextualInspector` and `CanvasPicker` should be reused. Add `GradientStopStrip`, `PathNodeOverlay`, `PathfinderPreview` and `MaskLayerIndicator` as reusable feature components. The pure geometry module must not import React, Zustand, DOM or renderer-specific classes. Use dependency injection or existing adapter ports. Keep test fixtures in mock services; do not hardcode a hen-only workflow into production logic.

## 22. Commands, validation and Apply & Return

Before command commit validate draft revision, node existence, lock/visibility rules, parent ownership, path grammar, finite geometry, supported transforms, paint ranges, mask relationships and resource references. Return typed errors with user-readable explanations. Atomic operations either apply all geometry/style/tree changes or none. Use shared history and dependency tooling. For duplicate group, allocate fresh IDs for all descendants and remap internal mask links; immutable image assets remain referenced. For delete, detect mask owner/target and choose explicit release/delete behavior; never leave dangling links.

Apply & Return validates the complete draft against its base artwork and project revision. If shared asset is used by several scenes, show usage count and choice: update shared artwork or create a detached copy for selected instance when appropriate. Update preserves compatible scene position, timing, action IDs and pose/animation links. Detach creates a new asset and artwork IDs, remaps internal references and changes only intended scene instance(s). A character detach requires a consistent character/pose/animation reference remap, not just swapping one artwork ID. New artwork creates asset records in the appropriate role and may add to scene only on explicit creator action. Stage new resources atomically per 04/12. Apply is one project-level undo entry. Cancel/Discard never changes the committed project. Recovery and stale-revision conflicts must follow 04, not last-write-wins. Do not automatically close editor on failed save or validation. After success restore previous Scene selection, viewport and relevant panel.

## 23. Worked examples and acceptance scenarios

### Example A — Create an apple object

Choose Design with no scene object selected, select Object. Draw an ellipse or Pen contour, adjust nodes to create a heart-like top and rounded bottom. Add a stem using Pen and leaf using closed path. Apply red solid fill or a simple linear gradient, brown stroke/stem, green leaf. Group the parts, name Apple, save to library. Return to Scene and add Apple twice. Both reference one asset; their scene positions and motion timings are independent. Editing the shared apple in Design changes artwork in both instances only after Apply. Detaching one preserves the other. Undo restores the previous committed artwork.

### Example B — Edit a hen wing and pose

Open Hen asset from a selected scene instance. Select the Wing node through Layers, choose Node Editing and adjust two cubic handles. Recolor its fill via document swatch. Duplicate Idle pose to Walk 01 using approved pose workflow, then move leg artwork in the new pose. Registration/artboard stays consistent. Apply, return to Scene, create pose sequence in Scene Mode. The Scene timeline is untouched by wing editing. Verify pose switching does not move the hen's anchor. If the original hen is a PNG, do not claim wing is a path: the node is a raster image and must be redrawn or imported as vector to edit its parts.

### Example C — Build a garden backdrop

Create Background artwork with artboard matching desired scene ratio. Draw sky rectangle, hills using Pen, trees with ellipse/polygon, group related nodes, align and duplicate trees. Apply gradient sky. Use clipping mask on an illustration if supported, keeping mask editable. Save background asset and apply as scene-level backdrop, not a V track clip. Design Mode has no pose strip for this asset. Export artwork PNG/SVG without selection overlays. Test Scene background fit/fill according to 10/12.

### Example D — Boolean hole and export fidelity

Draw a large circle and smaller overlapping circle, select both, choose Subtract. Preview base/cutter order; commit compound path with hole. Apply gradient and place in scene. Click inside hole should not select filled geometry via ordinary hit test. Export SVG/PNG and compare the hole and paint to Design/Scene render. Undo in Design restores original operand IDs and layers. Redo produces equivalent geometry. Invalid or empty result is handled without silent deletion.

## 24. Testing, rollout and definition of done

Implement in dependency order, not as a single massive editor rewrite. Phase A: repository audit and geometry/render spike; matrix tests, shape/path rendering, SVG import safety, Tamil text parity. Phase B: artboard viewport, layers, selection, commands, undo, draft Apply. Phase C: shape, Pen, Node Editing and exact splits; Pencil/Brush. Phase D: paints, strokes, gradients, basic text and raster import. Phase E: Pathfinder, clipping masks, supported eraser/scissors, effects, export and fidelity checks. Phase F: character pose integration, recovery, accessibility and performance. Gate any feature whose required model or renderer support is missing. Each phase must pass regression tests before reporting completion.

| Test | Required result |
|---|---|
| Matrix round trip with nested rotation/flip | Point returns within documented tolerance |
| Reparent with unsupported shear | Clear rejection or explicit verified bake |
| Create rectangle, star and line | Editable stable nodes and correct controls |
| Pen close/open/escape | Valid geometry or no committed node |
| Cubic split at interior t | Equivalent curve within numerical tolerance |
| Anchor/handle edits | Correct adjacent curve behavior and undo |
| Brush cancel and pressure fallback | No partial node; consistent outline |
| Boolean holes and disjoint inputs | Correct topology; no silent loss |
| Gradient stop reorder and reverse | Stable IDs, correct visual result |
| Mask create/release/duplicate | Valid references and render parity |
| SVG script/external reference/cycle | No execution or network; explicit rejection |
| Unsupported SVG feature | Honest diagnostic and explicit alternative |
| Tamil text editing/export | Correct shaping or actionable capability warning |
| Raster crop and replace | Original bytes unchanged |
| Apply shared asset / detach | Correct usage scope and compatible scene references |
| Cancel / reload / recovery | Committed project unchanged; draft policy honored |
| Undo/redo after group and Boolean | Original hierarchy, IDs and geometry restored |
| Keyboard-only controls | Operable tool selection, numeric editing, menus and focus |
| Export artwork | Valid file, no editor overlay, correct transparency |
| Scene runtime render | Matches supported Design artwork; fallback retains source |

Use unit tests for pure matrices, paths, geometry conversion, bounds, command validation and dependency remapping; integration tests for adapter operations and importer/serializer; component tests for contextual controls and keyboard/IME; browser tests for drag, draw, undo, pose switching, Apply and persistence. Use visual snapshots on a controlled renderer/font environment, with tolerances for raster antialiasing and exact topology checks separately. Test high zoom, 1024 px workspace, hidden/locked ancestors, large documents and stale worker jobs. Do not substitute screenshots for geometry correctness tests. Record actual commands run, results and unresolved failures in implementation notes.

### Final Codex handoff

Read the previous specifications and inspect the existing React/TypeScript repository before introducing new dependencies or models. Preserve working behavior and migrate incrementally. The approved layout and visual-first inspector are mandatory; geometry library choice, tolerance thresholds, shortcut bindings, SVG subset, mask ownership policy and advanced features are proposed and need verification. The current schema limitations are explicitly identified in section 3. Do not mark an unavailable feature complete just because its toolbar icon exists. Report implemented capabilities, tests, migrations and remaining blockers. This specification does not assert that any of the editor tools have already been implemented or tested.
