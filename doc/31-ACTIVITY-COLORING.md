# 31 — Coloring Activity

Canopy Studio | Technical and UX implementation specification | React + TypeScript + SCSS/BEM

Status: proposed detailed feature specification, not implemented or repository-verified. Basis: the user's previously stated Coloring requirements (regions, available colors, expected colors, free mode, fill tolerance, undo/reset, completion rules), the provisional ColoringConfig and ActivityRun in `03-DATA-MODELS.md` §12 and runtime models, `09-PROPERTY-PANEL-SYSTEM.md` activity controls, and `22-INTERACTION-ENGINE.md` §15.9. Also integrate 05–07, 11–13, 15–16, 18, 20–21 and 30. The available original pasted files contain dedicated specifications for other activities, but no dedicated Coloring source; the Design source mentions Coloring as a downstream use of artwork. The eight templates, detailed geometry policies, color metric, defaults, extensions and acceptance tests below are proposals, not quotations from an original Coloring document. Preserve approved UI and canonical architecture. No application code has been modified or tested.

## 1. Objective and boundaries

Allow teachers to create interactive coloring lessons directly on a scene canvas. A child picks a color and fills a clearly defined region of an illustration. The educator can accept any color, prescribe one or more colors per region, or teach color associations with numbers, letters, shapes and patterns. The engine tracks region completion, evaluates an explicit answer key when present, produces feedback, and resumes the lesson. Creative expression is not graded as incorrect in free mode. One `coloring` activity kind serves all templates. Specialized validation is registered with the existing Interaction Engine; no second score store, timeline, asset editor or event system.

The baseline is region-based bucket fill, not freehand brush painting. Free coloring means choosing any allowed color for authored regions; Free Drawing in document 30 handles arbitrary learner strokes. Do not introduce an unbounded painting engine, flood-fill segmentation, AI image analysis, or an extra Coloring workspace as a requirement. Raster coloring is possible only when explicit region geometry or verified masks exist. A JPG or PNG is not automatically an editable collection of closed shapes. Source artwork is immutable during student play.

Scene | Design remains the only top-level mode switch. Design edits reusable artwork. Scene Mode assigns regions, palette, answer keys, timing and feedback. The central canvas is the primary authoring surface; a single resizable left contextual panel displays selection-specific controls. The bottom Interaction States strip and existing V/I/A Scene Timeline remain unchanged. No permanent right-side inspector, programming blocks or complex forms.

## 2. Proposed template catalog

| Template | Example | Mode | Authoring seed |
|---|---|---|---|
| Free Coloring | Butterfly with any palette colors | Free | All regions fillable, Finish button |
| Guided Coloring | Red apple, green leaf | Graded | Per-region accepted colors |
| Color by Number | 1 = yellow, 2 = blue | Graded | Number labels and palette legend |
| Color by Shape | All circles blue | Graded | Region groups by authored shape category |
| Color by Letter | A = red, B = green | Graded | Letter labels and palette legend |
| Selective Coloring | Color only fruits | Graded | Required fruit regions and untouched distractors |
| Pattern Coloring | Red, blue, red, blue | Graded | Ordered region labels and answer key |
| Complete Picture | Finish remaining flower petals | Free or graded | Prefilled fixed regions plus editable blanks |

Templates seed one canonical activity configuration and reusable scene objects. Template IDs are provenance, not separate validators or runtime modes. By-number and by-letter labels are visual guides, not inferred from pixels or OCR. Shape groups and selective eligibility are teacher-authored; do not claim automatic semantic recognition. Pattern templates resolve expected colors into explicit per-region answer keys; changing a label does not silently update grading. Complete Picture prefilled regions require the explicit initial/fixed state extension in §9. Templates that rely on extension fields cannot be offered as working production templates until those fields and validators exist. Baseline deliverable supports Free and Guided first, then simple number/letter/shape variants using the existing region answer key and separate authored label objects.

## 3. Creator workflow and workspace

1. Create or select the coloring illustration in Scene Mode. It can be a scene shape, a collection of separate objects or a reusable vector asset with independently fillable shapes. Use Design Mode to create properly closed shapes, retain outlines and organize layers.
2. Open Activities > Coloring; choose Free or Guided template. One atomic command creates activity and I-track clip, with optional prompt/palette/Finish affordances. Never create orphaned activity clips.
3. Enter region assignment mode. Click a scene shape or use the artwork-part picker to choose a closed fillable node inside a vector instance. Highlight selected geometry, show numbered region badges and list region thumbnails in the left panel. Batch add compatible selected shapes. Escape cancels temporary picker without altering project.
4. Add palette colors using swatches, document colors or accessible named presets. Reorder by drag handle or keyboard; preview student palette. In Guided mode, choose a region and click one or more accepted swatches. Use apply-to-selected or group assignment to avoid repetitive forms.
5. Configure Fill Tolerance only if needed. Exact palette match is baseline. Enable named tolerance preset only when corresponding validator is implemented. Preview result on canvas using a temporary editor overlay, never actual learner state or authored fill edits.
6. Configure required regions, completion, undo/reset, optional retry and correct-fill locking. Free mode hides all correctness settings. Choose whether students can recolor and whether answers are checked automatically or on Submit. Show a concise summary of the active configuration.
7. Add feedback using Interaction States and shared Add Action picker. Create score variable in Data if desired; configure reward once per activity activation on successful completion, or explicit per-region policy if implemented. Add read-only progress binding to a scene text/display object.
8. Set the I-track activation and blocking/nonblocking behavior. Required coloring targets and palette controls must exist and be eligible at activation. Test Interaction uses isolated runtime. Apply authoring changes via commands, autosave, reload and Preview using shared player.

Workspace schematic (concept, not additional mode):

```text
┌────────────────── Canopy Studio ─────────────── Scene | Design ───── Preview ┐
│Rail│ Coloring / Properties   │  Canvas: select artwork regions                │
│    │ Regions         + Pick  │                    ┌─────────────┐             │
│    │ [Leaf] [Apple] [Stem]   │                    │ Illustration│             │
│    │ Palette           +     │                    │ numbered    │             │
│    │ ● ● ● ● ●              │                    │ fill zones  │             │
│    │ Expected colors         │                    └─────────────┘             │
│    │ [red] [green]            │  Contextual region picker / zoom / fit          │
│    │ Completion ▾           ├─────────────────────────────────────────────────┤
│    │ Advanced ▸             │ Before | Filling | Correct | Hint | Completed  │
│    │                        │ V1 illustration ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│    │                        │ I1 Coloring     ━━━━━━━                        │
│    │                        │ A1 narration ━━━━━━━                           │
└────┴────────────────────────┴─────────────────────────────────────────────────┘
```

Follow 05–09 tokens: workspace #14141C, panel #1C1C26, elevated #242430, borders #343440, accent #8B7CF6, selection #B6A5FF, primary #F2F2F5, secondary #9B9BAA. Inter, 12–13px labels, 13–14px section headings, compact 28–32px inputs, 16–20px icons, 4/8/12/16px spacing. Left panel default 320px, resizable/collapsible per 06; central canvas takes remaining space. Student palette must use larger touch targets and artwork-relative positioning, not the dense creator inspector sizing. Test at 1024 desktop and 1920/2560 workspace widths; responsive student player separately.

## 4. Visual-first dynamic inspector

The inspector uses the same contextual sections, swatch picker, collapsible cards and reusable controls as Appearance and Design. Only show applicable controls. Avoid an exhaustive form of every region × color combination. Each region row displays thumbnail, label, required indicator, accepted swatches in graded mode and a diagnostic icon if invalid. Clicking a row selects its geometry on canvas and opens a small detail card. Plus opens canvas pick or Add Region; overflow offers rename, remove, duplicate assignment where valid, show in artwork. Multi-select shows shared fields with mixed-value state; bulk changes are explicit undoable commands. Keyboard users can select region from list, assign swatches and reorder without dragging.

| Section | Controls | Visibility |
|---|---|---|
| Mode | Free / Guided visual segmented control | Always |
| Regions | Pick from canvas, thumbnails, required state | Always |
| Palette | Swatches, add, remove, reorder, preview | Always |
| Accepted Colors | Click one or more swatches, apply to selected regions | Guided only |
| Fill Tolerance | Exact, optional Similar, Custom | Guided, supported metric only |
| Coloring Tools | Undo, Reset, optional Clear and Recolor | Always, supported flags only |
| Completion | All required, custom count, Finish/Submit, condition | Contextual |
| Student Palette | Placement, preview, color labels | Advanced if schema support exists |
| Feedback | Interaction States strip and Add Action | Shared |
| Advanced | Per-region policy, lock, retry, timers, initial fills | Supported extensions only |

Use a swatch chip with visible check icon for selection; a green border alone is not sufficient. Provide actual color name and hex in tooltip or accessible name. Region answer-key guides are editor-only. A toggle between Setup and Student Preview within panel is a view/session distinction, not third mode. Preview can display selected colors and simulated progress, with conspicuous Test indicator. Changing a correct answer in authoring is not a student input. Do not show expected color hints in graded student mode unless the teacher explicitly authors them. On mode switch from Guided to Free, confirm if grading-dependent rules become incompatible; preserve valid stored answer key as dormant configuration only if schema defines it, and do not dispatch Correct from free mode. If converting in reverse, require valid answers before Preview.

## 5. Region assignment and geometry

A RegionId is stable across display order, object rename and palette shuffle. A region identifies an object instance and optionally an artwork node inside that instance, not a raw screen rectangle or asset name. Multiple copies of the same asset can each be colored independently. The same artworkNodeId on different object IDs is valid; two regions referencing the same effective fill channel within one instance are not. Validate duplicate assignments, deleted nodes, inaccessible objects and ambiguous target geometry. Reject a group region unless it is a single explicitly defined fillable geometry; a group of disjoint shapes must either be separate regions or use a documented multi-part extension. Do not color all children of a group silently.

Baseline region sources: scene rectangle, ellipse, closed polygon/star or closed path with a valid fill rule; a compatible vector shape node in an artwork instance. Resolve path commands M/L/C/Q/Z, compound subpaths and fill rule through the shared geometry adapter from 13. A shape must be non-degenerate with finite bounds and invertible transforms. Open paths, line-only artwork, text, gradient-only/multiple fill stack nodes, images without masks and unsupported blend/mask cases require conversion or explicit supported extension. Baseline override is a single solid fill on one eligible shape, with stroke and other visual attributes preserved. A transparent placeholder fill can be made visible by an authored overlay configuration, not by modifying the source node. If a node has multiple fills or no enabled fill, show repair options in Design or implement precise fill-slot ID extension first.

Resolve local hit coordinates using inverse world transform: device point → canvas logical point → object-local point → artwork-node local point. Account for device pixel ratio, camera zoom, parent matrices, registration, flip, rotation and scale. Never calculate region hit from screenshot pixel color or CSS bounding rectangle alone. Use renderer-consistent point-in-fill and clipping/mask constraints. Holes in compound paths are not fillable unless a separate region exists behind them and is eligible. A thick outline does not become an extra fillable region. When multiple eligible regions overlap, choose visually topmost according to resolved layer/track order; do not use array insertion order. If a non-region opaque foreground blocks the region, respect shared hit/occlusion policy. A hidden, expired, disabled or non-interactive region cannot accept fill. Do not confuse editor-only track visibility or lock with authored student eligibility. When only one visible region is reachable via an accessible list, still check runtime eligibility before accepting it.

Canvas editing aids: hovering highlights region silhouette without changing fill; selected region shows label and subtle outline; show numbered badges and region list names; direct selection supports nested shapes using same artwork-part navigation as Design. Provide isolate view of instance for authoring selection if needed, but do not mutate artwork from activity panel. Geometry comes from current resolved object/asset revision. Design Apply must check references: stable node ID retained means geometry can update; node deleted/merged/split requires explicit mapping repair. Never silently map by nearest shape or same layer name. Shared asset edits can affect several activities; report all dependent uses. If creator wants independent region artwork, use existing detach/copy semantics, remapping new node IDs within transaction. Region ID should remain stable when explicitly replacing its target; deletion removes references only with confirmation and repair.

Raster extension: author closed vector overlay shapes in scene aligned to image, or create bounded immutable alpha masks with stable asset/blob IDs and explicit transform/crop. Fill overlay must clip to mask, preserve original outline layer and not leak into neighbors. Raster mask generation/flood fill is a separate proposed tool requiring seed selection, connectivity (4/8), edge threshold, alpha treatment, preview and correction; masks are authored immutable geometry, not recomputed against every learner frame. No arbitrary flood-fill support in baseline. Imported raster can be shown as reference even when not fillable. Do not claim the renderer performs reliable segmentation or region extraction from ordinary photos.

## 6. Palette and expected colors

Baseline palette is ordered `string[]` of canonical opaque sRGB hexadecimal colors. Normalize accepted syntax (#RGB and #RRGGBB if supported by common color parser) to uppercase #RRGGBB on authoring commit. Reject malformed values, gradients, CSS names without explicit normalization, arbitrary CSS expressions, NaN, and alpha in grading baseline. Color pickers may accept RGB UI but convert before save. Deduplicate canonical colors while retaining order; no two indistinguishable palette entries unless a future semantic-token model explicitly distinguishes them. Palette order affects display only, never correctness. A learner fill references an allowed canonical color value; palette ID migration is optional extension for named swatches and immutable identity. Names are presentation metadata, not proof of equality. Use explicit color names (Red, Blue, custom teacher label) and readable swatch borders for dark/light hues. White and black remain valid colors; unfilled is absence of a runtime value, not white, transparent or empty string.

Creator workflow: Add Color opens existing color picker/popover with document colors and custom value. Click swatch to assign accepted color to selected region; toggle to remove accepted color only through explicit answer editing; display accepted color chips and remove affordances. Multiple accepted colors mean OR: red or orange is accepted. A grouped selection can assign common accepted sets to several regions atomically. Color by Number and Letter show corresponding labels and legend; derive label mapping from explicit authored data if extension supported, otherwise use ordinary canvas labels and per-region key. Avoid maintaining two independently editable answer maps. If legend changed, prompt explicit update of affected answers. Palette deletion checks whether any graded required region loses all reachable accepted colors. Show dependent regions, offer Replace Color (atomic update to palette/key), Remove only if still valid, or Cancel. If a swatch is edited to a new value, treat as replace with dependency migration; not a silent grading change. Sorting palette or shuffling on activation must not change keys or answer identity.

Expected colors are `expectedColors` on each region. Free mode does not require expected colors and does not use them for evaluation. Guided mode requires at least one valid reachable answer for every required positive region. Optional graded regions may have expected colors if their mistakes count toward completion under an explicit policy; otherwise they are free extras and do not emit incorrect grading. Selective Coloring needs an explicit forbidden/leave-blank role extension: a region that must remain blank cannot be represented by expectedColors:[] alone, because that could also mean unconfigured graded region. Distractor can simply be noninteractive for baseline selective exercise, but that does not test whether student can avoid it. True selective grading requires editable distractor with `mustRemainUnfilled` role; validate on Submit so learner can correct errors before final check. Never label a nonfillable distractor as incorrect tap unless authored shared feedback supports that event.

## 7. Fill tolerance and comparison

Exact canonical color equality is baseline and recommended for fixed palette lessons. `fillTolerance` in 03 was provisional and does not define a metric. This specification proposes `0` = exact, positive finite value = Euclidean distance in 8-bit sRGB channel space only after explicit versioned semantic migration. This is a simple deterministic engineering metric, not perceptual color difference. It compares selected color values before renderer opacity, shading, masks and feedback effects. No screenshot sampling. Optional later perceptual Lab/Delta E implementation needs separate metric identifier, tests and migration; do not silently reuse old tolerance numbers.

For candidate RGB (r,g,b) and accepted RGB (R,G,B), compute d² = (r−R)² + (g−G)² + (b−B)². Accept if any expected color satisfies d² ≤ tolerance², inclusive. Tolerance in RGB channel-distance units, not percent, pixels or brush radius. Maximum possible distance ≈441.67. Proposed UI presets Exact=0, Similar=15, Relaxed=30; Custom range 0–60 for first release to avoid accidental broad matches. These are not approved defaults from an original document. Reject unsupported positive tolerance rather than pretending exact match is tolerant; warn if tolerance makes multiple distinct teaching categories indistinguishable. For example #FF0000 and #F00000 differ by 15; Similar accepts the latter. #00FF00 differs from #FF0000 by ≈360.62 and fails. Compare one candidate to all accepted colors and return deterministic result; no nearest-label inference. Use squared distance to avoid unnecessary square roots. UI preview can show nearby accepted swatches and warnings before publication.

`fillTolerance` must not be conflated with raster mask boundary tolerance or pointer hit slop. Region hit slop, if introduced, uses geometric units, a separate field and renderer-consistent selection. It must not bridge adjacent regions or fill holes unexpectedly. Keep masks and color tolerance separate. Exact palette match is appropriate for Color by Number, Shape, Letter and simple guided lessons. Free mode hides tolerance and returns ungraded outcomes. If the allowed palette contains no color satisfying a required expected set, configuration is impossible and Preview/Publish must block that activity with actionable diagnostic.

## 8. Coloring tools, student input and palette UX

The student sees an illustration, concise instructions, a palette, a selected-color indicator and only the enabled tools. Default action is select swatch then tap a region. A fill is committed on pointer release when the same eligible region is hit and movement remains within the shared tap threshold. Touch scrolling and camera gestures must not fill regions. Use pointer capture only for supported gestures. Never depend on hover for essential learner controls. Mouse, touch and pen all invoke the same semantic FillRegion command. Keyboard: Tab reaches palette, region list, Undo/Reset/Finish; arrow keys navigate swatches where appropriate; Enter/Space selects a swatch or fills a focused region. The accessible list includes region label, current color and completion status when allowed. Expose a clearly visible selected-color outline and textual label. Do not rely on red/green alone. Provide large touch targets, non-flashing feedback and text alternatives to instructional audio.

Palette placement is a presentation setting, not an independent activity. Baseline uses an automatically positioned student palette within the lesson player/activity overlay, respecting safe areas and avoiding artwork occlusion. Proposed custom palette supports authored scene controls bound to palette entries, orientation horizontal/vertical/grid, swatch size, labels and optional floating position. These require explicit schema support. A custom palette control references an existing palette value or future swatch ID; never stores unrelated duplicated color state. If authored palette disappears at activation, block publication or provide accessible fallback per capability policy. The student palette must not display expected region assignments. Color labels and number legends may intentionally disclose information in guided teaching templates, but only if authored.

Recoloring baseline: a valid unlocked region may receive a different allowed color. Filling it with its existing canonical color is a semantic no-op: no attempt, reward, undo entry or duplicate event. Changing selected palette color does not fill anything, count as an answer or increment attempts. No selected color: prompt to choose a color, do not silently assign a default that the learner did not select; optional default selection can be explicitly authored. A fill commits one atomic update to regionColors and history; validation only at configured checkpoint. Prevent double-fill caused by touch and synthesized click, duplicate keyboard activation or repeated event delivery. Fill rejected for disabled/hidden/expired/locked region does not alter response or history. Optional paint-by-drag across regions must be a separate supported gesture with explicit semantics; do not accidentally treat pointermove as repeated fill.

Tools:

| Tool | Behavior | Availability |
|---|---|---|
| Color Bucket | Apply selected color to eligible region | Baseline |
| Undo | Reverse last committed fill/clear in runtime history | undoAllowed |
| Reset | Clear response to authored initial state, confirm when nonempty | resetAllowed |
| Finish / Submit | Submit current region map through shared lifecycle gate | Manual policy |
| Clear Region | Remove current override and restore initial visual | Extension, explicit permission |
| Redo | Replay last undone fill if no subsequent new edit | Extension |
| Eyedropper | Select an existing allowed palette value | Extension; no arbitrary pixel extraction |
| Brush | Freehand painting | Not baseline; use 30 or future combined activity |

Undo is learner response history, not project undo. Undo does not reverse a previously dispatched Score action, rewind the scene or unplay audio. Correct-lock policy may prevent undo of a validated locked fill; UI should disable with explanation rather than silently undo another operation. If free mode uses undo after coloring all regions but before explicit Finish, the progress decreases. Completed activation cannot be reopened by undo or reset. Restart test creates fresh session and clears score ledger. A new fill after undo invalidates redo stack if supported. Maintain bounded runtime history; if history limit reached, discard oldest entries with UI explanation. Reset restores initial regions and clears undo history by default; reset does not refund scores or restore unrelated runtime variables. No hidden Reset confirmation dialog after activity already completed.

## 9. Canonical schema and explicit extension plan

The previous data model defines this provisional baseline:

```ts
interface ColoringConfig {
  regions: {
    id: RegionId;
    objectId: ObjectId;
    artworkNodeId?: NodeId;
    expectedColors: string[];
  }[];
  palette: string[];
  mode: 'free' | 'graded';
  fillTolerance: number;
  undoAllowed: boolean;
  resetAllowed: boolean;
  requiredRegions?: number;
}
```

Activity discriminator is `kind: 'coloring'`. Common name, sceneId, activation, submission, retries, completion and feedbackBarrier remain in ActivityBase, not duplicated in ColoringConfig. Activation time comes from the I-track clip. Existing ActivityRun union has `regionColors: Record<string,string>`; use sparse region entries, keyed by stable RegionId. Authored source fill is not evidence that a learner has filled a region. Do not serialize learner choices into the project. RequiredRegions baseline is a count; absence defaults to all positive regions for all-required guided configuration. Distinguish a required count from total region count and correct count. A free activity can be completed manually even when some regions are empty if configured; no grade penalty.

Proposed extension, to be integrated only via versioned schema and migration (illustrative TS, not a second parallel persisted model):

```ts
type ColoringRegionRole =
  | { kind: 'required'; expectedColors: string[] }
  | { kind: 'optional'; expectedColors: string[]; evaluateIfFilled: boolean }
  | { kind: 'mustRemainUnfilled' }
  | { kind: 'fixed'; color: string };
interface ColoringRegionExtension {
  label: string;
  guideLabel?: string;
  role: ColoringRegionRole;
  initialColor?: string;
  fillSlotId?: string;
  regionMaskAssetId?: AssetId;
}
interface ColoringExtensions {
  toleranceMetric: 'exact' | 'srgbEuclidean';
  recolorAllowed: boolean;
  clearRegionAllowed: boolean;
  redoAllowed: boolean;
  lockCorrect: boolean;
  checkpoint: 'requiredSet' | 'eachFill';
  paletteLayout?: {
    orientation: 'horizontal' | 'vertical' | 'grid';
    showLabels: boolean;
    swatchSize: number;
  };
  initialFillCountsAsCompleted: boolean;
}
interface ColoringRuntimeExtension {
  selectedColor?: string;
  lockedRegionIds: RegionId[];
  undoStack: ColoringHistoryEntry[];
  redoStack: ColoringHistoryEntry[];
}
interface ColoringHistoryEntry {
  regionId: RegionId;
  before?: string;
  after?: string;
  inputEventId: string;
}
```

Canonical integration must replace, not duplicate, the existing expectedColors field if discriminated role becomes authoritative. During migration convert existing region answer key into required role, preserve palette order and IDs. `requiredRegions` count remains explicit if previously configured; do not reinterpret count as arbitrary first-N required IDs. Existing `fillTolerance` positive values have ambiguous semantics: mark needs review, preserve raw legacy value and choose metric only after repository/source confirmation. Existing zero maps safely to exact. Unknown extension properties must not be silently dropped during load/save. If repository already stores custom region metadata, inspect and reconcile, do not overwrite. Selected color/history are runtime state only; if implementation keeps them in local UI state, ensure authoritative fill command receives and validates explicit selected value, and resets it consistently when session changes. A lock set derives from validated results or one explicit runtime owner, not from both style overlays and activity store independently.

Stable IDs and references: use `Id<'region'>` already in 03, existing ObjectId/NodeId/AssetId; no raw SVG element selectors, indexes or color names as primary region identity. Region mask asset references require repository support for its kind or typed image mask metadata. Validate positive integer count, finite nonnegative tolerance, valid palette and regions, unique target channels, allowed source geometry, required completion feasibility, accessible controls and active lifetimes. Enforce via schema validation plus semantic ReferenceIndex; Zod structural validation alone cannot check cross-entity references. Integrate with migrations, diagnostics and export capability checks.

## 10. Pure runtime registry and input contracts

Use ActivityHandler from 22 with `kind='coloring'`; pure functions initialize, accept, reduce, ready, validate and reset. Geometry hit-testing resolves a RegionId through shared canvas/renderer input adapter before handler; handler rechecks eligibility against committed runtime context. Do not pass DOM nodes or GPU handles into persisted responses. No React dependencies in registry handler. Use shared session generation, activationId, attemptId and eventId to reject stale commands. Proposed specialized input union:

```ts
type ColoringInput =
  | { kind: 'selectColor'; color: string }
  | { kind: 'fillRegion'; regionId: RegionId; color: string }
  | { kind: 'clearRegion'; regionId: RegionId }
  | { kind: 'undoFill' }
  | { kind: 'redoFill' };
```

Submit, Reset, Retry, Hint and Continue remain common lifecycle commands; do not duplicate them in specialized handler. `clearRegion` and `redoFill` gated until extension support. `selectColor` can remain presentation state if handler contract does not persist it; must validate palette membership either way. `accept` returns rejection reason (inactive, stale, invalidColor, missingRegion, ineligibleRegion, locked, noChange, toolDisabled, historyEmpty) without score effects. Only committed fill/clear/undo triggers response change. `reduce` copies immutable response map; absence restores unfilled/initial semantics. If a change is accepted, return one history entry; undo applies inverse within current activation, not recursively adding normal fill event. No renderer calls, audio or event bus dispatch inside pure reducer.

`ready` for manual grading is explicit: default all required positive regions have a nonempty learner fill (or initial fill if policy permits), and input is active. Incorrect colors can be submitted; do not require correctness to enable Check Answer. If requiredRegions is a count, readiness checks count of attempted eligible positive regions, not correct colors. In selective grading, forbidden regions may be filled; allow submission so learner can receive incorrect feedback. Optional deliberate early submission policy can be added with extension; show missing region feedback rather than grading unattempted by default. Free mode manual Finish may accept zero fills only if author explicitly allows empty submission; default at least one fill or configured requirement. For automatic grading, run checkpoint at committed region fill once required set ready, or every fill only with explicit checkpoint extension. Do not submit on color selection, pointer hover, render frames, history replay or scrubbing. Undo/clear invalidates stale final result and readiness; if an automatic checkpoint is intended on undo, define it explicitly and avoid rewarding a reverted action.

Example pure exact comparator (illustrative, integrate common color parser):

```ts
function isAcceptedColor(
  color: string,
  accepted: readonly string[],
  tolerance: number,
  metric: 'exact' | 'srgbEuclidean',
): boolean {
  // Inputs already validated canonical uppercase #RRGGBB.
  if (metric === 'exact' || tolerance === 0) return accepted.includes(color);
  const rgb = (s: string) => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  const a = rgb(color);
  return accepted.some(value => {
    const b = rgb(value);
    return a.reduce((d, n, i) => d + (n - b[i]) ** 2, 0) <= tolerance ** 2;
  });
}
```

Validate tolerance and all input values before calling function; invalid configuration must surface as diagnostic, not a student wrong answer. Use same comparator in creator preview, runtime and feasibility validation. For exact baseline ignore no colors: expected list cannot be empty for graded required regions. Do not evaluate rendered pixel colors; appearance effects do not affect correctness. For white original fill and learner chooses white, regionColors must store explicit white; visual difference may be absent but progress changes. Mark with non-color completion icon when useful.

## 11. Validation and completion semantics

Define per-region evaluation: unfilled, correct, incorrect, ungraded, or fixed/excluded presentation. Shared ValidationResult grade remains correct/incorrect/partial/ungraded. Do not add arbitrary grade strings to generic engine. Map per-region state to shared details or explicit extension with reason codes. Baseline graded evaluation compares each learner-filled required region against its accepted colors. Required satisfaction depends on configured requiredRegions and positive role rules. Default all required positive regions must be correctly filled and no evaluated filled region may be wrong. When requiredRegions < number of eligible positive regions, any required number of correct regions may suffice, provided no evaluated incorrect fills remain (proposed strict default). For example target 3 of 5, correct 3, wrong 1, empty 1 is not a correct final answer; creator must explicitly choose ignore-extra-errors extension if desired. Avoid selecting first three entries by array order. Optional region extension distinguishes required and bonus targets; if explicit required role and custom count coexist, validate intended subset policy rather than silently dropping mandatory roles.

Free mode: no accepted-color evaluation, grade ungraded, requiredSatisfied based on explicit completion policy and filled count. Correct/Incorrect feedback states hidden by default. All-required may complete when enough permitted regions filled, but no artificial correct validation event. Finish may be explicit, even if all regions already filled; this allows creativity/recoloring. Fixed regions are excluded from student task count unless initialFillCountsAsCompleted explicitly supported; they cannot be edited. Required regions with initial color must have unambiguous requirement: count initial or require learner action, not both. Leave-blank distractor satisfied when absent learner override; if prefilled background exists, define initial state separately. A forbidden filled region fails even if selected color is white or identical to original. Clear restores absence and resolves violation.

| Outcome | Guided | Free |
|---|---|---|
| Correct | Final required criterion satisfied, no evaluated mistakes | Never |
| Partial | Some required answers correct but not final satisfaction, when partial feedback supported | Never as a grading result |
| Incorrect | Evaluated submission fails without partial policy/result | Never for creative choice |
| Ungraded | Only explicitly ungraded submission mode | Valid finish/required-set completion |
| Config error | Missing key, invalid palette, impossible count | Missing region/palette or impossible completion |

A partial result is not an automatic score. Distinguish progress (`filled / required`) from correctness (`correct / required`); show only the chosen metric to student and avoid revealing answers unintentionally in assessment mode. On Submit, feedback can highlight incorrect regions and allow retry. With automatic required-set checkpoint, the last eligible fill triggers one submission after commit; a wrong result returns through shared feedback/retry policy, not immediate hard lock. Each-fill checkpoint, if supported, validates per-region without necessarily completing activity. Specify whether each-fill result counts as a grading attempt; proposed default incremental region feedback is not a final attempt, and only final submission increments generic attempts. If source engine cannot represent incremental validation separate from final grade, gate each-fill extension instead of emitting duplicate generic Correct events. Correct lock after validated region is distinct from authored fixed region and from editor layer lock. Lock only when policy permits; do not lock wrong answers. In manual mode do not lock before evaluation, as this leaks correct answers. If retry keeps correct, retain locked correct fills and clear incorrect/optional choices as authored; retry identity changes but activation remains. Never add points again merely because retained correct region reappears in a later submission.

Common completion policies from 03: correct = successful final graded validation; submitted = accepted final submission, including ungraded; allRequired = handler's requiredSatisfied; manual = explicit eligible Finish/Continue; condition = typed expression on committed data. A manual completion policy must state whether correctness is mandatory. For mandatory graded activity, do not permit a Continue button that bypasses required correctness unless explicitly configured recovery outcome. A timeout or exhausted attempt is not correct completion. Use shared failure/retry/navigation mechanisms with safe exit. FeedbackBarrier immediate, afterBlockingActions or manualContinue remains separate from completion criterion. Completion emits once per activation, even if fill event, validation and condition all request completion simultaneously. No ordinary Undo/Reset after completed. Scene resume waits only for appropriate bounded feedback groups, not looped background sound.

## 12. Runtime rendering and appearance composition

Render region color overrides through existing shared renderer adapter. Treat response state as an immutable contribution layer keyed by scene instance, node and fill slot, with owner activationId. Source ArtworkDocument and asset bytes are untouched. Render strokes, clipping, masks, local opacity, object transform and pose using existing evaluator. For single solid fill, replace color but preserve fill opacity and stack semantics. Do not convert entire SVG to one raster tint. A color change on one petal must not recolor other petals or its outline. If base fill opacity is zero, author must deliberately configure visible fill geometry; otherwise validation may mark a visually invisible result correct. Check that eligible region has visible presentation and no impossible overlay priority. Existing appearance Change Color action may also target same channel: follow 16/18 shared deterministic composition, with proposed activity response as committed runtime base contribution and transient feedback overlay on top. Warn if a scheduled/event color override masks a learner-selected region. Prefer Highlight or outline feedback to overwriting selected fill. Actual correctness always reads regionColors, not final rendered color. Remove transient feedback contributions at retry or cancellation per owner; never erase unrelated motion/appearance actions.

When object changes pose/image or an artwork variant swaps nodes, region references may become invalid during active interaction. Baseline restricts graded coloring to stable artwork geometry throughout activation; validate timeline and event actions that swap relevant artwork. If support for dynamic region geometry is added, define stable logical region mapping across poses or versions and explicit hit/validation policy. Missing node at runtime is configuration failure, not incorrect answer. Object motion during nonblocking coloring updates world transforms; hit test uses current evaluated state. A blocking activity freezes scene clock, but feedback effects may still move/scale illustration using feedback clock; hit-test gating respects status and current transform. No recoloring while validating or after completion unless explicit reactivation. Export player uses same projection and geometry, not a CSS mock of authoring canvas.

## 13. Interaction States, events and shared actions

Default contextual cards: Before, Filling, Correct, Incorrect, Hint, Completed. Partial and Reset/Retry appear when relevant. Filling is a view of accepted-input events, not a new lifecycle status. Free mode shows Before, Filling, Hint and Completed; Correct/Incorrect hidden unless activity has explicit graded criterion. All cards are filtered canonical EventRules. Use existing ActivityInput with typed fill/undo/clear subtype if supported; if the event union lacks region identity or payload, add versioned extension. Do not invent event strings that silently fail. Suggested specialized payload contains regionId, previousColor, color, operation, filledCount, correctCount (only when evaluation has occurred), activation/attempt/event identity. No raw DOM pointer event or screenshot in event. Proposed region-level event names such as Region Filled, Region Correct, Region Incorrect, Fill Undone are UI labels for typed extension, not presumed existing triggers.

| State / trigger | Example actions | Frequency |
|---|---|---|
| Activity Activated | Show palette, play instructions | Once per activation |
| Accepted fill input | Play soft fill sound, update highlight | Every accepted changed fill |
| Validation Result: correct final | Increase Score 10, Play Clap | Once per activation |
| Validation Result: incorrect | Highlight incorrect region, Play Voice | Once per attempt |
| Hint Requested | Show numbered guide or legend, play hint voice | Every accepted hint |
| Activity Completed | Show trophy or Continue | Once per activation |
| Activity Retried | Clear temporary incorrect highlight | Per accepted retry |

Use shared Add Action categories. A region-specific action target is not automatically supported by all actions: object-level motion affects entire object, not node. Highlight selected region may need explicit region target or overlay affordance. Change Pose applies to character feedback object, not arbitrary vector region. Expose only compatible targets; do not substitute whole object silently when creator selected a nested region. Completion actions can play narration/animation while blocking scene remains frozen. Event dispatcher receives committed response snapshot; sequence: accepted activityInput, answerSubmitted when checkpoint ready, validationResult, completion if criterion satisfied. Input event after state commit; duplicate input does not emit fill action. In manual assessment, accepted fill input must not emit correctness before Submit. Keep data updates and derived variableChanged ordered as 20/21. Avoid recursive event rules (e.g., regionFilled triggers same FillRegion repeatedly); no arbitrary JS or direct store mutation in Mapping. If a future Set Region Color action is added, define whether it is teacher demonstration or learner response; demo fills should not automatically earn learner credit. Baseline creator uses Show/Highlight/Change Color for demonstration, separate from learner response map.

## 14. Data, scoring and dynamic displays

Use project/scene/activity-scoped variables per 20. Runtime regionColors is authoritative response; do not store a separate editable current count in config. Derived read-only metrics: Total Regions, Eligible Regions, Filled Regions, Remaining Regions, Correct Regions (only evaluated snapshot or clearly named live test metric), Incorrect Regions, Completion Progress, Attempts, Activity Completed. Extend built-in registry explicitly if these selectors are absent. During assessment, do not reveal Correct Regions in student display unless teacher opted in. `filledCount` counts distinct eligible region IDs with committed learner fill, not number of taps. Recoloring keeps count constant. Undo decreases count only if it removes a previously unfilled region's first fill. Fixed prefilled regions excluded by default. Progress denominator is required count, not palette count; for target subset clamp display to 100%, report actual counts separately. Zero denominator requires clear semantics: free manual activity may display no progress, not divide by zero. Graded activity must have meaningful positive requirement.

Example setup: Project Score initial 0; activity guided apple with Body, Leaf and Stem regions, palette Red, Green, Brown, Blue; accepted Body Red, Leaf Green, Stem Brown. Submission mode manual, completion correct, feedback barrier afterBlockingActions. On final correct validation oncePerActivation -> Increase Score by 10; Play Animation Hen Clap; Play Voice "Great coloring!". On incorrect validation -> Show message "Check the colors" and highlight incorrect regions via supported overlay. Dynamic Text `Colored: {FilledRegions}/3` binds read-only activity metric. Score Card binds Score variable. Do not manually increment progress with each fill: derived metric already tracks count. A correct body recolored several times cannot inflate score. Retrying preserves reward ledger, no automatic refund. If educator requests per-region points, extension reward identity includes session/activation/regionId and rule; use once-per-region dedupe before write. Recolor wrong then back to correct cannot award again unless explicit reversible scoring ledger, which is out of baseline. For free coloring completion reward, use Activity Completed without pretending correct grade. Do not give negative points automatically for artistic color choices.

## 15. Timeline, playback and lifecycle

Create one interactive I-track clip for activity activation. Visual artwork remains on V tracks, narration/music A tracks. Individual region fills and swatches are runtime responses, not authored timeline clips. Activation comes from I clip, not duplicated start/end fields. Default blocking activity pauses scene at activation time; all regions and controls must be available at frozen scene time. Student interaction and required feedback use feedback/session clock as specified in 15/16/22. On correct/valid completion release barrier and continue scene from same authored time; time spent coloring does not extend authored duration. Nonblocking activity can accept fills while scene runs, but each region's actual lifetime must cover intended interaction. At end of nonblocking window follow shared incomplete policy; do not mark uncolored region correct or silently continue blocking requirement. Validate overlapping exclusive input ownership across coloring, drag, tap and drawing. If multiple activities overlap, use deterministic shared priority and explicit ownership; avoid one pointer fill also triggering Tap / Click or drawing ink. A palette control belongs to active coloring session, not arbitrary object click rule unless intentionally routed.

Preview modes: editor setup shows authored base artwork and guides; scrub reconstructs scheduled visual state only, no student scoring; Test Interaction opens fresh isolated activation with controlled seed, can show debug metrics; Play Scene uses same compiled runtime as player; export interactive package includes geometry, palette and shared engine. Linear video cannot include arbitrary student input; use explicit authored demonstration/default branch per 36 or block incompatible export. Seeking across coloring activation never auto-completes or rewards. Restart scene creates new visit/activation according to shared policy. Navigation cancels pending feedback and input, clears response projection when owning session ends, and disposes masks/cache handles. No stale pointer callback or async mask decode may commit after generation changes. Incomplete asset decode at activation should surface loading/recovery, not count as wrong attempt. Pause/Resume during interaction follows generic lifecycle; do not build separate clock.

## 16. Authoring commands, persistence and reference safety

AddColoringActivity, AssignColoringRegion, RemoveColoringRegion, SetRegionExpectedColors, ReplacePaletteColor, ReorderPalette, UpdateColoringSettings and SetRegionRequirement are proposed command names. Integrate actual command bus naming after repository audit. Use atomic validation and history transaction; canvas role picker drafts do not save every hover. Multi-select region assignment one undo step. Deleting last required palette color fails or prompts repair transaction. Removing region updates dependent counts, rule targets and display bindings or blocks with repair UI; do not silently lower requirement. Deleting object/asset/node checks ReferenceIndex, lists affected activities and offers explicit replacement/remove activity/Cancel. Duplication remaps region IDs and object references, preserves shared artwork references, creates independent event rule IDs and I-track clip. Duplication of activity without scene objects can retain references if same scene and valid ownership; across scenes requires mapped targets or unresolved draft diagnostic. Do not reuse student runtime state. Design Apply to shared artwork invalidates derived geometry by revision and validates dependent regions. Undo restores references and values atomically. Autosave only authored model; history and preview session stores separate. Save/load handles schema migration, unknown extension fields and missing assets with diagnostics. Do not persist object URLs, renderer objects or derived masks in JSON unless mask asset is explicit persistent blob.

Export project archive includes canonical region IDs, palette, expected colors and referenced artwork/masks; learner response data excluded by default. Interactive export validates all capabilities before packaging. Answer key needed for offline client validation is not secret from technically capable users; do not advertise high-stakes exam security. Child responses remain session-local by default; no raw recordings, personal data or telemetry added by Coloring. If progress persistence is product requirement, use explicit learner data store with consent, schema and retention policy, not project file. Runtime redo/history bounded and cleared on disposal. Tests compare authored project hash before and after full activity, except intentional authoring operations.

## 17. Accessibility, localization and learner safety

Color names and labels are mandatory accessible affordances, not optional hidden hints for non-color tasks. Some color-identification lessons inherently assess recognizing a hue; providing named answers changes assessment construct. Offer author-defined alternative exercise or accessible mode and disclose difference rather than claim equivalent assessment. For number/letter tasks, use numbered/lettered swatches and regions, with text labels, focus rings and non-color status icons. Ensure Tamil and other scripts display with shared font handling and Unicode. Long labels wrap without clipping controls. Provide keyboard region navigation in explicit author order, not spatial guess only. Touch targets suggested minimum 44 logical CSS px in player when possible; allow zoom/pan without filling. Reduced-motion preference disables pulse/blink-heavy feedback; avoid flashing or punitive sound. Feedback text remains gentle, e.g. "Try another color" rather than shame. No automatic correctness judgments in free mode. Avoid red/green-only result differentiation; use icon plus text, shape or outline. Screen reader announces selected color and committed fill; avoid repeated announcements on pointermove. Live region feedback at semantic commits only. Palette contrast applies to borders/labels, not restriction on creative colors. Test white on white, black on dark, similar hues, grayscale display, screen magnification and keyboard-only.

## 18. Performance and resource boundaries

Use shared renderer geometry caches keyed by artwork revision and transform; cache region local bounds and flattened path data, invalidate only affected revisions. Spatial index/broad phase bounding boxes followed by exact point-in-fill narrow phase. Never use broad bounds as final hit. Batch render contributions and update changed regions only. Avoid serializing full project on every pointermove; one fill command per accepted action. Baseline proposed resource limits pending performance profiling: up to 250 regions per activity, 64 palette entries, 200 history entries, 10k flattened segments per region with total geometry budget. Validate before preview, provide clear limit message, no silent truncation of art. Virtualize long region lists where useful. Mask extension cap decoded pixels and texture memory based on renderer capability, reject decompression bombs and unsupported image dimensions; worker for expensive mask creation with cancellation and revision token. Do not scan full raster per frame or allocate a canvas per region per fill. Reuse existing textures and path geometry, dispose GPU handles and URLs. Runtime validation O(regions × accepted colors) bounded by palette and region limits; cache normalized color vectors and allowed matching matrix if profiling warrants. Deterministic comparison independent of hardware rendering. For slow device, keep input responsive, show loading/processing state without awarding wrong answers or skipping required region. No network dependency for baseline coloring. Use existing storage and worker ports, no service added just for color fills.

## 19. Implementation structure and phase gates

Integrate within established feature and engine directories; names below are proposed, not verified repo paths.

```text
src/features/activities/coloring/
  authoring/ColoringInspector.tsx
  authoring/RegionPicker.tsx
  authoring/RegionCard.tsx
  authoring/PaletteEditor.tsx
  authoring/ColoringTemplatePicker.tsx
  authoring/coloring.commands.ts
  runtime/ColoringPalette.tsx
  runtime/ColoringTools.tsx
  runtime/AccessibleRegionList.tsx
  runtime/coloring.projection.ts
  coloring.ui-registry.ts
  coloring.scss
src/engines/interaction/coloring/
  coloring.handler.ts
  coloring.validation.ts
  coloring.color-match.ts
  coloring.history.ts
  coloring.selectors.ts
  coloring.geometry-contract.ts
  coloring.diagnostics.ts
```

Use React + TypeScript, shared Zustand stores and command/selectors per 02–04, SCSS/BEM, reuse existing SwatchPicker, InspectorSection, ObjectPicker, ActionCard and shared player controls. No inline application CSS; renderer-computed dynamic geometry allowed by 01. Example BEM: `coloring-inspector__region-list`, `coloring-region-card--selected`, `coloring-palette__swatch--active`, `coloring-palette__swatch--disabled`, `coloring-player__status`. Pure handler tests via Vitest, component tests via RTL, integration/keyboard and browser flow via Playwright, accessibility checks via axe plus manual tests. Use mock repository only through existing adapter; actual local persistence must work, no fake save. Fixtures: apple body/leaf/stem, butterfly with compound paths, geometric shape worksheet, number-coded flower, two instances same artwork, missing node repair, optional raster overlay. Do not claim fixture demos are production capability.

Phase 1: inspect repository, reconcile model, document migration and feature flags. Phase 2: implement canonical region/palette validation, exact matching and pure handler tests. Phase 3: region picking/hit test + authoring commands and compact inspector. Phase 4: student palette, response projection, undo/reset and accessible region list. Phase 5: shared lifecycle, grading/feedback/score/timeline and save/reload. Phase 6: templates, visual polish, capability diagnostics, supported extensions separately. Phase 7: integration/regression/export parity, performance profiling and documentation. Each phase gate requires passing tests and actual UI/preview verification; do not declare complete because a static screen exists. Advanced mask generation, custom palette metadata, per-region reward and positive tolerance ship only after their own model and tests. Baseline publish can be approved with extensions disabled and clearly labeled unsupported.

## 20. End-to-end acceptance examples

A. Guided apple: author three separate shapes or vector node references. Red, green, brown palette plus blue distractor. Select red, tap body; progress 1/3. Select green, tap leaf; progress 2/3. Select blue, tap stem; progress 3/3. Submit -> partial or incorrect depending policy, no score. Retry keep correct if enabled, select brown, tap stem, Submit -> correct, Score +10 once, clap and voice, scene resumes after feedback. Reload project and repeat in fresh Test session: original artwork unchanged, score initial 0. Rename body node or reorder palette does not change key. Delete leaf node: authoring diagnostic and repair, not silent wrong result.

B. Free butterfly: choose any color for five regions, recolor wing, undo last fill, progress updates only by distinct colored region count. Finish ungraded; completion reward optional. No incorrect event. Reset before Finish restores initial artwork view, keeps unrelated project score. Once completed, reset disabled; Restart Test creates fresh activation. Keyboard and touch produce same region map.

C. Color by Number: palette labels 1 yellow, 2 blue, 3 green. Assign expected colors to region IDs; label guide is not the grading key. Shuffle palette presentation if supported; answers remain stable. Similar colors not accepted in exact mode. Optional tolerance extension tested at boundary. If palette excludes required green, Preview blocked with specific missing answer message.

D. Selective extension: fruit and nonfruit regions all fillable, explicit mustRemainUnfilled distractors. Child colors fruit and car; Submit -> incorrect because car has override even if color matches original. Clear car using supported Clear Region tool; Submit -> correct. If Clear disabled and wrong distractor unrecoverable, config validator requires reset/retry route. This scenario must not be listed as working until role extension implemented.

## 21. Acceptance and regression test matrix

| ID | Test | Expected |
|---|---|---|
| COL-01 | Config: Empty palette | Block graded/free fill activity with diagnostic |
| COL-02 | Config: Duplicate normalized swatches | Deduplicate without changing order |
| COL-03 | Config: Invalid hex | Reject before save |
| COL-04 | Config: Alpha in baseline | Reject or require explicit conversion |
| COL-05 | Config: Missing expected color | Graded required region invalid |
| COL-06 | Config: Multiple accepted colors | Any reachable accepted color passes |
| COL-07 | Config: Palette lacks reachable answer | Block publication |
| COL-08 | Config: Negative tolerance | Reject |
| COL-09 | Config: Positive tolerance without metric support | Flag migration/review |
| COL-10 | Config: Required count exceeds eligible regions | Block impossible activity |
| COL-11 | Geometry: Closed rectangle | Fill interior |
| COL-12 | Geometry: Rotated ellipse | Correct local hit |
| COL-13 | Geometry: Flipped object | Correct inverse transform |
| COL-14 | Geometry: Nested transform | Select correct node |
| COL-15 | Geometry: Compound path hole | Hole not filled |
| COL-16 | Geometry: Two instances same node ID | Independent fills |
| COL-17 | Geometry: Duplicate target channel | Reject assignment |
| COL-18 | Geometry: Overlapping eligible regions | Topmost visible target wins |
| COL-19 | Geometry: Hidden region | Reject fill |
| COL-20 | Geometry: Expired region | Reject fill |
| COL-21 | Geometry: Open path | Unsupported diagnostic |
| COL-22 | Geometry: Raster without mask | Reference only, no automatic fill |
| COL-23 | Palette: Choose color | No count/attempt change |
| COL-24 | Palette: White on white | Explicit fill counted |
| COL-25 | Palette: Color name renamed | Grading unchanged |
| COL-26 | Palette: Palette reorder | Grading unchanged |
| COL-27 | Palette: Remove used color | Repair or block |
| COL-28 | Palette: Exact mismatch | Incorrect |
| COL-29 | Palette: Tolerance boundary 15 | Accept distance exactly 15 when enabled |
| COL-30 | Palette: Tolerance beyond boundary | Reject distance greater than threshold |
| COL-31 | Input: Pointer tap | One fill |
| COL-32 | Input: Pointer drag outside | No accidental fill |
| COL-33 | Input: Touch synthesized click | Deduplicate |
| COL-34 | Input: Keyboard fill | Same response as pointer |
| COL-35 | Input: No selected color | Prompt selection |
| COL-36 | Input: Same color twice | No-op |
| COL-37 | Input: Recolor | Count unchanged |
| COL-38 | Input: Locked region | Reject |
| COL-39 | Input: Disabled region | Reject |
| COL-40 | Input: Stale activation | Ignore input |
| COL-41 | History: Undo first fill | Restore absence |
| COL-42 | History: Undo recolor | Restore prior color |
| COL-43 | History: Undo disabled | No history mutation |
| COL-44 | History: Reset enabled | Restore initial map |
| COL-45 | History: Reset disabled | Reject command |
| COL-46 | History: Undo after completion | Reject |
| COL-47 | History: History limit | Bounded oldest eviction |
| COL-48 | History: Redo after new fill extension | Invalidate redo |
| COL-49 | Validation: Manual incomplete readiness | Submit disabled by default |
| COL-50 | Validation: Manual all attempted wrong | Allow submit and incorrect result |
| COL-51 | Validation: All correct | Complete once |
| COL-52 | Validation: Partial correct | Partial when policy enabled |
| COL-53 | Validation: Free arbitrary color | Ungraded |
| COL-54 | Validation: Free Finish empty default | Require valid response |
| COL-55 | Validation: Custom required count | Correct subset with no evaluated mistakes passes |
| COL-56 | Validation: Wrong extra positive region | Strict default fails |
| COL-57 | Validation: Forbidden white fill extension | Incorrect despite visual equality |
| COL-58 | Validation: Fixed region extension | No learner edit |
| COL-59 | Validation: Automatic final fill | One submission |
| COL-60 | Validation: Color selection no validation | No attempt increment |
| COL-61 | Integration: Correct event reward | Award once per activation |
| COL-62 | Integration: Retry keep correct | No duplicate reward |
| COL-63 | Integration: Reset score unchanged | No implicit refund |
| COL-64 | Integration: Blocking activity | Scene clock freezes |
| COL-65 | Integration: Required feedback | Resume after barrier |
| COL-66 | Integration: Scrub across activation | No student reward |
| COL-67 | Integration: Concurrent Tap activity | No dual input consumption |
| COL-68 | Integration: Navigate mid-feedback | Cancel owned work |
| COL-69 | Integration: Late callback | Ignore stale generation |
| COL-70 | Integration: Dynamic progress | Derived from map |
| COL-71 | Integration: Shared asset edit | Invalidate cache and validate refs |
| COL-72 | Integration: Save and reload | Canonical config preserved |
| COL-73 | Integration: Student response | Authored project unchanged |
| COL-74 | Integration: Player parity | Same grading in preview and player |
| COL-75 | Accessibility: Named palette | Accessible swatch label |
| COL-76 | Accessibility: Keyboard-only path | Complete supported activity |
| COL-77 | Accessibility: Color-only status | Add icon/text |
| COL-78 | Accessibility: Reduced motion | No flashing feedback |
| COL-79 | Accessibility: Tamil labels | Correct rendering and focus |
| COL-80 | Accessibility: 1024 authoring viewport | No permanent right inspector |
| COL-81 | Accessibility: Large region list | Usable bounded/virtualized list |
| COL-82 | Accessibility: Missing mask asset extension | Recoverable diagnostic |

Total: 82 proposed acceptance and regression cases. Extension-specific cases are gated until implemented. Tests have not been executed.

## 22. Decision register and definition of done

Established requirements: region selection, available colors, expected colors, free mode, fill tolerance, undo/reset and completion; shared left-only visual-first workspace, one activity engine, event rules, data variables and timeline. Prior provisional model verified from 03 and 22. Proposed decisions: eight template names, exact sRGB baseline, positive tolerance metric/presets, single-fill vector geometry restriction, default required-set checkpoint, strict extra-error policy, palette naming/layout, no-op same-color behavior, history bounds, accessible finish and region list, selective/fixed roles, mask extensions and per-region rewards. Confirm against existing repository before coding. Do not claim original source defines these details. Resolve differences with explicit migration and decision log; never overwrite existing behavior without tests. No separate dedicated Coloring source was present among the available supplied files.

Definition of done: creator can add a Coloring activity, pick eligible regions on canvas, configure palette and accepted answers with compact controls, test a graded and free example, set completion and timeline activation, save/reload and undo authoring changes. Learner can choose swatch, fill regions through mouse/touch/keyboard, recolor, undo/reset when allowed, submit, receive accessible feedback, earn configured score once and continue. Preview and exported interactive player produce same validation and timing. All source artwork stays unchanged. Required invalid configurations produce actionable diagnostics. Unsupported extensions are hidden or explicitly unavailable, not mock-functional. Baseline tests pass and extension tests pass when enabled; actual repository verification and implementation remain future tasks for Codex, not completed by this Markdown document.
