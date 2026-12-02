# 33 — Puzzle Activity

Canopy Studio | Technical and UX implementation specification | React + TypeScript + SCSS/BEM

**Status:** proposed feature specification, not implemented. Basis: previously stated Puzzle controls (pieces, positions, rotation allowed, snap tolerance, reference image, shuffle, lock completed); `03-DATA-MODELS.md` §12 PuzzleConfig and ActivityRun; `22-INTERACTION-ENGINE.md` §15.11; shared placement primitives in 25, layout in 05–09, canvas in 11, artwork in 13, timeline in 15, actions in 16, data in 20 and mapping in 21. No dedicated original Puzzle specification is among the available pasted source files. Templates, geometry algorithms, defaults and extensions below are proposed. Audit existing repository contracts before implementation; do not replace functioning systems without migration.

## 1. Objective and boundaries

Teachers should create puzzle exercises visually without writing code, assigning coordinates manually or building rules for every piece. A child picks up an object, moves it toward its intended location, optionally rotates it, receives feedback, and completes the picture. Puzzle is one activity kind, not eight engines. Share pointer capture, coordinate transforms, hit testing, drag previews and placement primitives with Drag & Drop, but keep puzzle-specific grading and runtime state in the puzzle handler. A puzzle piece has an authored target transform rather than just an accepted target category.

The baseline supports manually authored pieces, one designated target per piece, translation, optional rotation, position and angular tolerance, seeded shuffle, snap, locking and all-required completion. A piece can be a raster image, vector artwork, shape, grouped illustration or scene object supported by the renderer. Automatic jigsaw cutting, irregular piece interlocking, tangram shape-equivalence solving, arbitrary alternate arrangements and neighbor-group snapping are advanced extensions, not capabilities implied by the baseline. Do not create buttons for unsupported functions that appear to work but do not.

Only Scene and Design top-level modes. Scene owns puzzle roles, positions, timing, data and feedback. Design edits reusable piece artwork in isolation. Student placement must never mutate source assets, authored object transforms, authoring undo history or project persistence. Preview and lesson player use identical runtime semantics. Use the existing left contextual panel, canvas and bottom timeline; no permanent right-side panel or puzzle-specific workspace.

## 2. Proposed template catalog

| Template | Example | Baseline setup | Additional capability if needed |
|---|---|---|---|
| Picture Puzzle | Reassemble a 2×2 hen picture | Four manually cropped pieces with targets | Grid slicing assistant |
| Jigsaw Puzzle | Assemble an illustration | Pre-cut irregular pieces and explicit targets | Shared-edge jigsaw generator |
| Shape Puzzle | Circle, triangle, square outlines | Assigned shape targets and silhouettes | Shape equivalence / interchangeable pieces |
| Tangram Puzzle | Build a house | Seven pieces with exact authored poses | Alternative valid solutions, reflection if explicitly supported |
| Missing Piece | Restore one missing apple segment | Existing static artwork plus required missing piece | Optional fixed starting pieces |
| Object Assembly | Flower petals, stem and leaf | Separate scene objects, authored target poses | Multi-piece groups |
| Rotation Puzzle | Rotate tiles to face upright | Position targets plus rotation tolerance | Rotation-only control preset |
| Map Puzzle | Assemble regions into a map | Authored region artwork and targets | Region labels and hints |

Templates seed a single config plus real scene instances and optional guide assets. A template is provenance, not another persisted grading system. A target guide is a visual aid, not a source of correctness separate from target geometry. Do not automatically recognize geographical or semantic relationships. Templates requiring unavailable generation or solution extensions must be clearly disabled or reduced to manual assignment, not advertised as fully automatic. For a tangram baseline, explain that only the teacher-authored solution is accepted; creative arrangements are not automatically classified.

## 3. Workspace layout and creation workflow

```text
┌────────────────────── Canopy Studio ───── Scene | Design ────────────────┐
│ Rail │ Properties / Puzzle    │ Contextual toolbar: Set Targets · Test   │
│      │ Pieces [01][02][03][04]│                                          │
│      │ Reference [thumbnail] │   ┌───────┬───────┐      [Piece 3]        │
│      │ Set Target Positions   │   │ ghost │ ghost │                      │
│      │ Rotation  [Off | On]   │   ├───────┼───────┤   [Piece 1] [Piece 4]│
│      │ Snap tolerance  16px   │   │ ghost │ ghost │                      │
│      │ Shuffle   ✓ Lock   ✓   │   └───────┴───────┘      [Piece 2]        │
│      │ Validation [On Drop]   │                                          │
│      │ Advanced ▸             ├──────────────────────────────────────────┤
│      │                        │ Before | Correct | Incorrect | Completed│
│      │                        ├──────────────────────────────────────────┤
│      │                        │ V1 Pieces     I1 Puzzle      A1 Narration │
└───────────────────────────────────────────────────────────────────────────┘
```

Use 52px left rail, contextual panel default 320px (resizable 280–420), canvas taking remaining width, bottom timeline default 25–30%. Approved palette: workspace #14141C, panel #1C1C26, elevated #242430, border #343440, accent #8B7CF6, selection #B6A5FF, text #F2F2F5, secondary #9B9BAA. Inter 12–13px controls and labels, 13–14px section headers; compact 28–32px controls. Follow 05 spacing and focus rules; verify 1024px desktop and larger viewports. These sizes are existing design direction, not pixel-perfect implementation claims.

Creator flow: Activities → Puzzle template or Create from Selection → select/create pieces → arrange pieces into solved composition → capture target positions → optionally add reference artwork/guide → arrange starting positions or enable shuffle → choose rotation and snapping → configure validation/completion → add feedback with shared Add Action → Test Interaction → save. Use a guided canvas setup with clear step labels, not a long wizard or modal form. Creation/role assignment and associated clip initialization commit atomically through commands; cancellation leaves no orphan scene objects or action rules. If intentionally saved incomplete, clearly indicate invalid state and prevent publication until repaired.

Target editing is a temporary authoring substate, not another top-level mode. Show ghost outlines and numbered badges with visible distinction from initial piece positions. Toolbar actions: Capture Current as Target, Edit Target, Set Initial Layout, Preview Solution, Test Interaction. Escape exits pick mode without changes. Provide equivalent keyboard-accessible piece list and numeric position/rotation edits. Moving a target updates only target geometry; moving a scene object in normal authoring edits its initial pose. Preview Solution is a visual-only audition, not a valid student completion or reward. Returning to authoring restores the initial view.

## 4. Visual-first properties inspector

Reuse ContextualInspector, PropertySection, PropertyRow, ThumbnailPicker, CanvasPicker, SegmentedControl, IconGroup, ActionCard and AddActionMenu. No duplicated generic form wrappers for each template. Show relevant settings only.

| Section | Control | Behavior |
|---|---|---|
| Header | Puzzle icon, name, I-track context | Rename through shared command |
| Pieces | Thumbnail grid, add from canvas, remove | Select piece to edit target; stable identity |
| Target Positions | Set on Canvas / Capture Current | Visual ghost geometry, no mandatory numeric form |
| Reference Image | Thumbnail, replace, remove | Optional visual support, never an implicit answer key |
| Rotation | Off / On segmented | Reveal rotation tolerance and student rotate controls when enabled |
| Snap Tolerance | Strict / Normal / Easy preset and custom | Show distance corridor around selected target |
| Shuffle | Toggle | Use runtime starting permutation, not destructive authoring movement |
| Lock Completed | Toggle | Prevent moving validated pieces |
| Validation | On Drop / On Submit | Shared submission configuration |
| Completion | All required / shared policy | Default all required correct |
| Activation | Pause & Wait / Continue Playing | Shared lifecycle |
| Advanced | Collapsible | Optional guide style, rotation step, return behavior, retry, accessibility |

Numeric rows use unit suffixes and stepper or scrub where supported. Presets use diagrams and short labels; selection uses both icon and visible text. Show a preview with selected piece, target anchor and acceptance radius. Keep advanced settings collapsed; do not hide a validation blocker inside a collapsed section. A missing target displays a warning on that piece and a Set Target action. All authoring edits dispatch shared commands, never mutate local state as a substitute for saving. Thumbnail display, target count and solution preview are derived selectors. Do not store them as separate editable copies.

## 5. Piece assignment and target geometry

Select existing scene instances with direct canvas pick or multiselect. An instance may have multiple internal artwork paths but is one logical piece; use group as piece only if grouping supported by canvas. Assigning a role references the object ID. Reusing an asset in two independent puzzle pieces requires two scene instances with distinct IDs. Remove role does not delete object or asset. Deleting a referenced object must surface dependencies and either cancel or repair atomically, including rules and optional slot links. Duplicate activity remaps piece, slot, question and rule IDs to cloned instances when explicitly cloning objects; do not inadvertently share movable instances between simultaneously active activities.

Each baseline piece has one target position and target rotation. Capture its solved transform in scene logical coordinates, using the same object registration anchor/pivot as the renderer. Use the canonical Point convention of 03/11; if points are normalized, convert through scene dimensions before evaluating Euclidean distance. Do not compare percentage axes directly on a non-square artboard. Never measure tolerance in CSS screen pixels or device pixels. Store tolerance in documented logical scene units; label as logical px when the renderer uses those units. All scaling/zoom/letterboxing transforms are inverted at input. Changing canvas dimensions requires explicit migration or confirmation of geometry policy consistent with 11. Do not silently reinterpret stored coordinates.

Optional slotObjectId identifies an authored guide object, not a separate editable transform authority. Baseline targetPosition/targetRotationDeg remain authoritative. A slot guide can be moved only via a command that explicitly synchronizes target geometry, or can be decorative and show out-of-sync warning. If guide geometry differs from target, compiler diagnoses mismatch; runtime must not choose whichever source was last rendered. For a group piece, compute registration pivot using canonical transform hierarchy, not bounding-box center unless that is the actual pivot. Rotation must be about the same pivot as target capture. Scaling and flipping are authored properties, not learner controls in baseline; targets assume fixed scale and flip. A piece whose target requires a different scale than its initial pose is invalid unless an explicit extension supports it.

Unique target occupancy: baseline one piece owns one target, and a target slot ID cannot be owned by multiple pieces. Adjacent or partially overlapping target silhouettes can be intentional (flower petals); do not reject every AABB overlap. Reject identical exclusive target slots or impossible target configurations, but warn rather than automatically change intended artistic overlap. Layer ordering for assembled picture is authored and preserved. Do not use collision with neighboring pieces as an unrequested grading rule.

## 6. Reference image and solution guides

Reference image is optional AssetId, distinct from actual pieces. Use library preview or on-canvas image; validate asset existence and load state. Source artwork can be raster or vector; reference image may be displayed as a small solved thumbnail, faint backdrop or outline, depending on authored objects and supported metadata. Do not silently reveal reference in assessment. Baseline supports separate authored reference object, visibility and opacity managed via shared appearance actions; advanced reference layout metadata requires versioned extension. Show/hide reference hint through existing Hint event and Show/Hide/Change Opacity. No duplicate reference image blob or per-student asset mutation.

Suggested guide presets (extension if not already supported): None, Ghost Picture, Silhouettes, Outline, Numbered Slots. Guides derive from target pose plus piece geometry, not a second independent set of correctness coordinates. Guide hit areas must not intercept learner drag unless explicitly participating in a tap-to-place interface. In authored picture, preserve noninteractive background and decorative elements. Hide target identifiers and answer guides when configured for assessment; keyboard descriptions must not leak target answer by giving source and slot same hidden solution name unless the teacher intended a guided exercise.

Automatic cropping and cutting belong to §14. Existing pre-cut assets and manually drawn pieces work without any image slicing capability. If imported image is missing or undecodable, show actionable error; never replace with an unrelated placeholder and report a valid puzzle.

## 7. Initial placement and shuffle

Initial transforms come from existing scene objects as placed by creator; capture target positions first, then arrange initial pieces outside or around board. Baseline shuffle is a deterministic permutation of valid authored starting pose slots. Proposed default: permute starting positions only, retain each piece's authored rotation unless rotation shuffle extension is enabled. With fixed rotation disabled, validate that initial angle is within target tolerance for each piece; otherwise learner cannot solve. If rotation allowed, initial angles may differ; random rotation is explicit opt-in extension, not implied by shuffle.

Seed derived from session seed, scene generation, activity ID and activation index using existing seeded RNG. Same compiled project and seed yield same initial layout in preview and player. Do not use Math.random at render. Preserve distinct slots and ensure each assigned piece fits the available start region (including geometry after rotation). For unequal sizes, simple permutation may be infeasible: filter assignments by fit, solve bounded matching or use authored layout and warn; never loop forever. Start area may be manually designated via optional extension; baseline uses authored starting positions, which must be reachable within the canvas. Prevent initially solved shuffle when feasible: bounded deterministic swaps or permutation attempts; if every allowed assignment is solved (e.g. one piece or equivalent poses), use author-specified unsolved starting pose or report configuration warning. Do not artificially misalign a fixed piece without permission.

Retry uses same initial permutation by default for familiarity; reshuffle on retry requires explicit option and new deterministic retry seed. Reset restores initial runtime layout, not target solution and not original library transforms. Preserve score/attempt budget under shared reset semantics. Store initial snapshot only as ephemeral activity-run metadata or deterministic derivation; no editable copy of initial transform in PuzzleConfig baseline. Runtime shuffle never modifies project objects or persists into authoring undo history.

## 8. Rotation controls and angular comparison

Allow Rotation Off: no student rotation controls; target and initial angle must be compatible. On: learner can rotate via selected-piece toolbar, accessible rotate left/right buttons, keyboard shortcuts and optional gesture if supported. Proposed step 90° for square-picture templates; 45° or 15° for tangram; continuous custom rotation optional. Step metadata is an extension; baseline UI may provide continuous accessible numeric rotation or a supported fixed step with authoring validation of reachable target. Do not require a two-finger gesture or mouse wheel as the only method. A child can rotate without dragging; rotating commits semantic input and may trigger placement evaluation only on explicit place/drop or configured submit, not on every intermediate motion.

Normalize angles in degrees to [0,360). Angular distance is min(abs(a-b), 360-abs(a-b)) for normalized angles. 359° and 1° differ by 2°, not 358°. Accept if distance <= rotationToleranceDeg. Proposed baseline tolerance 10° inclusive, domain [0,180]; zero means exact modulo full turn. Reject NaN/infinite angles and invalid thresholds. Floating comparisons use small documented epsilon only to handle numerical error, not hidden extra difficulty relaxation. Position and rotation must both pass. On a successful snap set exact target pose, avoiding accumulated transform drift. When rotation is disabled, still check actual pose rather than skipping impossible mismatch. A 180° symmetric rectangle may visually match two orientations but baseline accepts only authored target rotation. Symmetry and alternative target angles require explicit equivalence metadata, not automatic visual inference.

## 9. Snap, drop, validation and feedback policies

Separate geometric acceptance, visual magnetism and academic grading. Baseline snapDistance is acceptance radius; snap visually on correct release. Proposed presets Strict 8, Normal 16, Easy 32 logical units; custom nonnegative bounded number. These are starting values for 1280×720-style lesson canvases, adjustable per project and not universal accessibility standards. Use reference-relative sizing only with explicitly versioned unit semantics. Show acceptance corridor in authoring and optionally guided runtime. Position distance = hypot(dx,dy) in logical scene coordinates; angular distance per §8. A candidate is correct only for its own authored target and eligible piece. Proximity to another piece's target does not validate. A ghost preview during drag is transient and never awards score, changes completion or dispatches a committed answer.

On Drop / instant: on pointer release, evaluate both distances, bounds, eligibility and occupancy. Correct release commits exact target transform and optionally locks. Incorrect release can return to last committed pose (proposed practice default) or remain at released pose (assessment extension), and emits incorrect feedback according to configured rules. Returning visually must not generate another placement command. Distinguish out-of-canvas or cancelled gesture (not graded) from deliberate eligible wrong placement. In assessment, avoid showing target acceptance while dragging unless explicitly enabled.

On Submit / manual: allow provisional placement and rotation at permitted coordinates, without revealing correctness or locking before submission. Do not snap to correct-only target pose during provisional edits because this leaks answer. Optional neutral grid/slot snapping independent of correctness requires explicit extension. At submission, compute immutable snapshot of all placements, compare target geometry, aggregate result and apply correct snap/lock only after validation if configured. Default all required pieces must be correct. Partial result only when explicit supported grading policy enables it; otherwise incorrect. An absent piece pose is invalid or unplaced, not silently correct. Exact target state by coincidence can count at submit, but creator receives warning if initially solved; practice should not auto-reward an initially solved layout on activation.

Manual submit should remain available when meaningful rather than force every piece to pass before enabling. If configuration requires placement of every piece before submit, use actual committed placement tracking extension; do not infer touched state from position difference. No new state arrays duplicated in authoring.

Lock Completed refers to a validated correct piece, not a hovered target or a piece with matching x only. Locked pieces cannot be moved, rotated, displaced or selected for pickup by learner commands; keyboard and pointer share gating. Reset/retry may unlock according to policy. If lock is disabled and a validated piece moves away, recompute current correctness/progress; do not award points repeatedly on return. Once activity completed, input stops regardless of piece lock. A manual finish step can keep editing only if completion is not yet committed. Correct visual markers must reflect current placement, not historic reward ledger.

## 10. Canonical model and versioned extensions

Keep the exact baseline PuzzleConfig from 03:

```ts
interface PuzzleConfig {
  pieces: { objectId: ObjectId; targetPosition: Point;
    targetRotationDeg: number; slotObjectId?: ObjectId }[];
  referenceAssetId?: AssetId;
  allowRotation: boolean;
  snapDistance: number;
  rotationToleranceDeg: number;
  shuffle: boolean;
  lockCompleted: boolean;
}
```

ActivityBase supplies scene ownership, name, enabled, question objects, activation, submission, retries, completion and feedbackBarrier. The I clip supplies timing. Runtime ActivityRun puzzle variant supplies placements with objectId, position, rotationDeg, locked; ActivityRunBase supplies IDs, status and attempts. Do not introduce `puzzleScore`, duplicate duration, or `onCorrect` action arrays. Existing base object transform remains initial pose. Compile config into immutable lookup tables by ID, not indexes dependent on shuffle. Resolve and validate all asset, slot and piece references at compilation. A piece array is authoritative for required membership in baseline; all pieces are required.

Proposed optional versioned extension contract (not existing fields):

```ts
interface PuzzleAdvancedConfig {
  rotationStepDeg?: number;
  initialRotationShuffle?: boolean;
  reshuffleOnRetry?: boolean;
  wrongDrop?: 'return' | 'keep';
  guide?: { mode: 'none' | 'ghost' | 'outline' | 'numbered'; opacity: number };
  requiredPieceIds?: ObjectId[];
  fixedPieceIds?: ObjectId[];
  interchangeableGroups?: ObjectId[][];
  alternateSolutions?: { id: string; targets: {
    objectId: ObjectId; position: Point; rotationDeg: number
  }[] }[];
  partialGrading?: boolean;
  retryPlacement?: 'all' | 'keepCorrect' | 'keepAll';
}
```

Treat these names as proposals requiring schema registry update, migration, validation, editor/runtime/export parity and tests. Do not serialize unknown fields until adopted. Alternate solutions are whole arrangements, not independent per-piece OR predicates: all accepted placements must correspond to one solution. For interchangeable groups use bijective matching between eligible pieces and target slots with position and rotation criteria; do not let two pieces satisfy one slot. Fix chosen matching using deterministic tie-break, avoid changing locked assignments without explicit reset. If partial locking can preclude all full solutions, disable or constrain locks to assignments with a feasible extension. Fixed pieces are pre-placed and immutable at activation, not equivalent to locked after validation. They contribute to board completion only as configured and do not automatically earn points. Optional pieces require explicit grading semantics; do not confuse distractors with required assembly parts.

Runtime additions if extensions adopted: initial pose snapshot or seed, committed interaction ledger, validated piece IDs or derived correctness cache keyed by placement revision, chosen assignment for interchangeable groups, and scoped reward keys. Keep transient pointer position, ghost highlight, active drag ID and rotation preview in interaction session state, not authored model or canonical persisted project. Student progress storage is separate opt-in capability, not autosave. Validation results are derived from exact current snapshot; caches invalidated after moves, rotations, undo and retry.

## 11. Input and placement engine

Proposed internal semantic commands: pickup(pieceId), previewMove(pointerId, scenePoint), previewRotate(angle), commitPlacement(pieceId, position, rotation), cancelGesture, rotatePiece(pieceId, delta), submit, hint, retry, reset, continue. These are internal commands, not new public EventTrigger values. Adapter resolves scene hit using renderer-aware geometry and scene transform. On pickup verify activity active, piece owned by activity, object alive/visible/enabled, not locked and no conflicting pointer capture. Preserve grab offset relative to anchor so object does not jump under pointer. Use temporary overlay or render-order promotion while dragging; restore authored layer order on release. Pointer movement never invokes a score action. Pointer capture ensures release outside original bounds is handled; lost capture cancels preview and restores last committed pose. Ignore duplicate pointer/click generated semantic inputs. Touch scroll/zoom gestures must be separated from dragging; never hijack all browser gestures globally.

Baseline supports one in-flight piece gesture per activity; additional pointers ignored or used only by explicitly supported rotation adapter. Keyboard alternative: focus/select piece, arrow keys move in logical steps, rotate buttons/shortcuts, confirm placement, Escape cancels. Tap alternative: choose piece then tap board point or configured slot; apply same geometry/validation, no automatic correct target selection. Accessible slot list optional with neutral identifiers; screen reader announces selected piece, rotation, position and accepted result without leaking hidden answer keys. Do not require fine motor control as the only access path.

Pure evaluation sketch:

```ts
const normalize = (a: number) => ((a % 360) + 360) % 360;
function angleDistance(a: number, b: number): number {
  const d = Math.abs(normalize(a) - normalize(b));
  return Math.min(d, 360 - d);
}
function evaluatePose(actual: LogicalPose, target: LogicalPose,
  distance: number, tolerance: number) {
  // Inputs already validated and converted to logical scene units.
  const positionError = Math.hypot(actual.x-target.x, actual.y-target.y);
  const angleError = angleDistance(actual.rotationDeg, target.rotationDeg);
  return { positionError, angleError,
    correct: positionError <= distance && angleError <= tolerance };
}
```

LogicalPose is an internal compiled helper, not a replacement persisted Point type. Validate finite values, bounds and eligibility before evaluation. Commit pure reducer transaction, publish coherent state snapshot, then dispatch events; never derive correctness from animation end or DOM positions. Snap animation interpolates presentation from release pose to already committed target; a cancelled animation cannot undo committed correctness. If feedback needs the animation to finish, use bounded awaited action handles. Drag preview is not the same as a scheduled Motion Action. Runtime pose override belongs to interaction layer; define channel ownership so scheduled motion cannot fight learner movement. Proposed default: reject overlapping position/rotation timeline actions on active puzzle pieces unless explicit compatible policy; allow temporary feedback offsets such as shake without altering logical placement. Restore authored/render baseline according to scheduler and scene lifetime after interaction ends, with explicit result retention during remainder of scene if supported by runtime overrides. Do not visually reset an assembled picture unexpectedly on completion.

## 12. Completion, retries and lifecycle

Use 22 lifecycle inactive → active → validating → feedback → active/completed or cancelled. Activation builds initial runtime placements from compiled snapshot, acquires input ownership and pauses scene when blocking. Emit activityActivated exactly once per activation. No validation result or reward merely from constructing initial poses. On accepted release, emit existing activityInput event drop with typed details if supported; on accepted submission emit answerSubmitted then validationResult. In instant mode each eligible graded release is a submission under shared attempt semantics; wrong releases consume attempts only when actually validated. In manual mode all provisional edits are ungraded until submit. Intermediate successful placement can emit a correct validation result without completing activity; use allRequired completion policy, not default `correct` on first piece. For manual validation evaluate all pieces as one answer. All required means current valid assignments, not count of historical successes. Partial is optional explicit grading; do not equate partial with completion.

Completion options: baseline allRequired; correct only for whole-board submission; submitted for intentionally ungraded response if supported and clearly labelled; manual Continue after meaningful completion criterion; condition using Data Engine. Free assembly is not an automatically graded baseline variant. If condition can complete before board solved, show creator summary. Do not double emit activityCompleted when final drop and a condition both become true. Engine lifecycle is single owner of completion. Completion commit disables input; feedback barrier releases only after configured required waited actions or explicit Continue. Incorrect feedback returns to active if attempt budget remains and retry policy permits. Attempt exhaustion requires shared explicit recovery or terminal path; no permanent deadlock. Infrastructure failure is not a wrong answer. Hint does not consume attempt unless explicit supported policy.

Retry creates new attempt identity while preserving activation ID and reward ledger. Default restore all poses when resetSelection true, otherwise retain current poses per shared config; advanced keep-correct option requires explicit extension. Reset restores activity-local initial arrangement, clears transient previews and relevant response state, but does not clear project score, global variables or consumed reward keys. Cancel feedback handles tied to prior attempt. On scene navigation, disposal, seek or generation change discard pending input and stale callbacks. Never replay historical input or reward on seek. Test Interaction restart creates a fresh session; do not carry learner placements to authoring. Blocking activity uses feedback clock while scene clock pauses; nonblocking continues within clip lifetime and cancels at expiry if incomplete. Pieces must remain available while blocking activity active even though scene clock frozen. No auto-complete based solely on clip end.

## 13. Interaction States, Data and Mapping

Contextual strip above timeline: Before, Correct, Incorrect, Hint, Completed baseline; Picking Up, Dragging, Piece Placed, Rotating, Partial, Retry are optional projections only if registered event exists. Before maps activityActivated, Correct/Incorrect/Partial to validationResult, Hint to hintRequested, Completed to activityCompleted. Existing activityInput drop event can support drop actions but per-piece correctness/identity conditions need explicit typed payload/target extension if not already available. Do not invent public `pieceSnapped` or `pieceRotated` trigger strings without registry changes. Dragging continuous visuals belong to renderer, not a rule firing on every pointer move. State cards and Mapping edit identical EventRule/Action IDs. Audition feedback visually without writes, navigation or actual submissions.

Example: hen picture four pieces, allRequired completion, instant validation, lock completed. Before: play instruction voice, show reference for practice. Correct drop: play gentle sound and optional highlight on validated piece if typed target exists. Incorrect: show short hint text or shake temporary offset. Completed: increase project Score by 10 using Data Action oncePerActivation, play celebration, show completed picture. No automatic score simply because correctCount increased. Per-piece rewards (e.g. +5 for each piece) require an explicit ledger keyed by session, activation, activity, piece and reward rule, with atomic reservation and stable piece identity; oncePerActivation alone would reward only first piece; oncePerAttempt alone may reward same piece again after retry. Keep earned rewards distinct from current solved count. If reward removed on undo is desired, define explicit compensation policy rather than silent score subtraction. Baseline safest scoring is one completion reward.

Read-only activity values: progress and completed from shared built-ins. Define proposed puzzle progress as correctly positioned required pieces / total required, only expose correctness during practice or after submission; manual assessment may show placed count without revealing answer. correctCount shared semantics must be documented (number of validated correct answers vs current correct pieces); if mismatch use specialized `solvedPieces`, `totalPieces`, `placedPieces`, `remainingPieces` built-ins through explicit registry extension rather than silently reinterpret. Dynamic text/progress binds selectors, not separate counters. Render "3 / 4 pieces" with supported data binding, score from project variable. `lastAnswer` only if typed schema supports puzzle response summary; never stuff complex JSON into scalar. Mapping can combine supported built-ins with conditions, use existing actions and priority/dedupe. On completion reward rule oncePerActivation; if threshold check uses everyEvent plus Boolean guard per 21, set guard before dependent feedback. No direct state mutation through arbitrary scripting.

## 14. Optional picture slicing and jigsaw generation

Baseline manual pieces must ship before automatic cutting. Proposed grid slicing assistant: choose image asset, rows/columns (e.g. 2×2, 3×3, 4×4), preview board and crop, generate non-overlapping tile masks in source coordinates with exact shared edges. Create separate editable piece assets or reusable image + crop descriptor only if asset schema/renderers support it. Preserve original image. For nondivisible pixel dimensions use integer boundary floor(i*width/cols) with final edge exact; avoid gaps, duplicates and off-by-one. Store crop transform and registration pivot consistently. For SVG use clipping or normalized sub-artwork preserving fills, gradients and masks; if unsupported, offer explicit rasterized copy with fidelity warning. Never claim raster segmentation automatically detects objects.

Advanced jigsaw generator: use deterministic seeded internal edge profile per neighboring tile pair, reverse same curve for neighbor, flat outer border, validate closed path and non-self-intersection. Use normalized tab depth relative to cell size, constrain boundary curvature and corners; reject degenerate small cells. Each piece renders original source through mask at correct offset. Keep transparent margins out of hit test; use mask/polygon hit testing or documented approximation. Export uses same crop/mask renderer and does not produce seams by rounding each piece independently. Test actual image fidelity at multiple zooms. Neighbor cluster assembly (connecting pieces away from board) requires group ownership, relative transforms, adjacency graph and rotation constraints; do not implement as automatic target snap. It is explicitly outside baseline. Generated asset creation is atomic undoable transaction: write all blobs and metadata with project revision or recover safely on failure; cancel leaves no unreferenced blobs. Respect asset size limits, memory budget and worker cancellation. Proposed initial grid cap 8×8, maximum 64 pieces; validate against real performance before raising. This is a suggested authoring limit, not an existing product entitlement.

## 15. Compiler validation and recovery

Compile before Test Interaction or publish. Hard errors: empty pieces, duplicate object IDs, missing object/asset/slot, cross-scene ownership, nonfinite coordinates or angles, invalid tolerance, unreachable required target, incompatible rotation when rotation disabled, duplicate exclusive slot, unavailable required geometry/render capability, invalid completion reference, missing manual submit control, conflicting required input ownership, unsupported extension. Use existing diagnostic codes and paths with activity ID and affected object ID. Show fix actions in inspector and select affected piece. Warnings: initially solved layout, extremely broad tolerance relative to spacing, overlapping guide and piece, insufficient shuffle area, guide misalignment, identical-looking pieces with unique identities, answer-revealing guide in assessment, excessively small touch target, conflicting optional visual effects. Distinguish warnings from blockers; never silently alter answer keys.

Feasibility check for fixed-step rotation: permitted angles modulo full turn must include at least one value within angular tolerance of target; with integer degree steps derive finite cycle via gcd(360,step). For noninteger steps require finite discrete precision or continuous rotation, not unbounded search. For baseline unique target, confirm each piece can reach required pose inside allowed geometry; when interchangeable groups are supported use bipartite matching feasibility. For alternative solutions, at least one entire solution must be feasible. Bounds checks operate on transformed geometry, not anchor alone; intentionally clipped artwork can be allowed only through explicit authoring rule. If target data is corrupt during runtime, stop activity with safe recovery and show teacher-facing diagnostic in test mode; do not classify child answer as incorrect.

## 16. Rendering and accessibility

Render piece geometry using the same scene renderer and artwork resolver as normal objects. During activity, apply runtime position and rotation override on appropriate local/world transform channel; retain immutable asset, fill, scale, opacity and authored z-order except temporary drag promotion. Guides are editor overlays or explicit runtime visual aids, not invisible hit-test traps. Transparent margins should not cause false pickup when accurate shape hit testing is available. Selection outline and focus ring use accessible contrast; do not communicate correctness by color alone. Include checkmark, text or sound alternatives. Use reduced-motion settings for snap and shake feedback. Audio feedback is optional; visible status always available. Student controls are larger than editor controls (proposed minimum 44 logical screen-independent CSS px target where layout permits), responsive to viewport; do not confuse CSS hit-target sizing with scene snap tolerance. Offer keyboard and tap-to-place alternatives. Provide readable instruction, piece names, current selection and orientation; announce completion once via live region. Avoid announcement on every pointer move.

Keep reference image and control placement from obscuring target board. Rotation buttons appear only for selected eligible piece and allowRotation. Provide cancel action. On touch, do not require hover; show selected piece visibly and a neutral target preview. On narrow player viewport scale scene and keep controls reachable without changing answer geometry. Support zoom/pan through existing player capability if available. RTL layout may mirror controls but must never mirror authored puzzle target coordinates automatically. Tamil/English labels follow localization pipeline; text labels are not geometric identity. Do not automatically record children's movement trails beyond temporary gesture state needed for interaction. Debug output uses IDs and coarse errors, not unnecessary personal information.

## 17. Persistence, commands and dependencies

Use authored project repository and command history from 04. Proposed commands: createPuzzleFromSelection, assignPuzzlePieces, removePuzzlePieceRole, capturePuzzleTargets, updatePuzzleTarget, setPuzzleReference, updatePuzzleConfig, duplicatePuzzle, deletePuzzle. Names adapt to actual command registry; each validates ownership and affected references, groups multi-object operations into one undoable transaction, updates revision/autosave. Dragging target ghosts commits one undo item on release, not one per pointer move. Cancel target edits restores previous snapshot. Undo/redo must restore target poses, guide synchronization and associated rules consistently. Delete activity removes I clip and owned unreferenced actions/rules only; never delete shared assets by default. Deleting guide object can remove optional slot reference with explicit repair; deleting required piece must remove or replace its role and revalidate completion. Asset delete consults referenceAssetId and piece artwork dependencies. Shared asset edits may change piece shape/pivot; detect incompatible registration changes and prompt recapture targets, rather than silently shifting solution. Import/export archives preserve stable IDs and target geometry, validate schema versions and missing blobs. Do not persist student poses to project autosave; optional resume progress stores separate session snapshot with project revision and validation of IDs on restore, explicitly out of baseline.

## 18. Component and module architecture

Adapt actual repository structure; proposed boundaries:

```text
features/activities/puzzle/
  authoring/PuzzleInspector.tsx
  authoring/PuzzlePiecePicker.tsx
  authoring/PuzzleTargetEditor.tsx
  authoring/PuzzleGuidePreview.tsx
  authoring/PuzzleInspector.scss
  runtime/puzzleDefinition.ts
  runtime/puzzleReducer.ts
  runtime/puzzleGeometry.ts
  runtime/puzzleValidator.ts
  runtime/puzzleShuffle.ts
  runtime/puzzleInputAdapter.ts
  runtime/PuzzleControls.tsx
  runtime/PuzzleControls.scss
  tests/puzzleGeometry.test.ts
  tests/puzzleReducer.test.ts
  tests/puzzleIntegration.test.ts
```

Pure runtime definition/reducer/validator must not import React or DOM. Renderer adapter transforms pointer input and visual overlays. Shared registry owns lifecycle and command dispatch. Reuse placement geometry utilities with Drag & Drop only where semantics truly match (coordinate conversion, pointer capture, spatial lookup); do not copy activity-specific target capacity or scoring rules. Reuse shared assets, timeline, feedback, event, data, conditions and repository services. React subscribes narrowly through selectors; pointer preview may use renderer imperative updates or transient state to avoid whole-project rerender. SCSS/BEM example `.puzzle-inspector__piece-card--selected`, `.puzzle-controls__rotate-button`; no inline application CSS, except dynamic render geometry through established renderer mechanism. Use typed IDs and Zod/schema validation per stack; no `any` workaround. Mock services must implement real CRUD and persistence, not static screenshots. Test fixtures are seeded only when project absent. Do not introduce new backend dependency for basic puzzle activity.

## 19. Real lesson fixture and event sequence

Fixture: scene "Build the hen" with four separate square picture tiles, board target anchors (logical px) (380,200), (580,200), (380,400), (580,400), starting positions (900,130), (1100,130), (900,350), (1100,350) on 1280×720 board. Actual tile dimensions and anchor convention must make these coordinates feasible; suggested centered 180×180 tiles with deliberate gutters for practice. Reference thumbnail authored separately. Each tile target rotation 0°, initial rotations 90°, 0°, 270°, 180°. Rotation allowed, suggested 90° step extension, snapDistance 16, rotationToleranceDeg 10, shuffle true, lockCompleted true, allRequired, instant, blocking. Activity I clip starts at 6s; narration before it. Score project variable starts 0. Completion rule oncePerActivation increases Score by 10 and plays celebration; feedback barrier afterBlockingActions. No per-piece rewards needed in baseline.

Sequence: scene reaches 6s → pause scene clock → activityActivated → show guide/instruction → child selects tile 1 and rotates to 0° → drops 8 logical units from target → accepted input/drop and submission → correct validation → snap and lock tile → progress 1/4 → return active after feedback. Tile 2 dropped into tile 3 target → incorrect validation → return tile to last committed pose → retry according to policy. Complete remaining tiles → final correct result → completion committed exactly once → score +10 via rule → celebration settles → release barrier → resume scene. Seek backward to 5s in editor preview reconstructs authored visuals, not repeat score. Restart Test Interaction resets score only because it creates fresh isolated session. Save/reload preserves authored targets and config but not student placement.

Alternate fixture: assessment puzzle with manual submit, no reference guide, provisional pose edits and no correctness markers before checking. Child positions all pieces, presses Check Picture; validator compares snapshot. If three of four correct and partial policy supported, display 3/4 after submit; otherwise whole-board incorrect. Retry retains or restores placements as configured. Do not lock secretly correct pieces before first submission. Rotation-only fixture: objects initially at target positions but rotated; completion requires angle as well as position. If rotation disabled, compiler identifies unsolvable config before publish.

## 20. Implementation phases and quality gates

Phase A audit existing models, canonical timing, scene coordinate/pivot convention, activity registry, renderer input handling and persistence. Write characterization tests for existing placement behavior. Map baseline PuzzleConfig fields to actual code; explicitly migrate differences. Phase B implement pure geometry, seeded initial layout, reducer, validation and lifecycle integration; fixtures for position and rotation boundaries. Phase C wire scene renderer and accessible input, snap presentation and cancellation; use actual Test Interaction and Player. Phase D authoring piece selector, target capture/edit, reference picker, visual inspector and command history; verify save/reload and dependency checks. Phase E shared feedback, score, mapping and playback barrier integration; test duplicate input and scene navigation. Phase F optional advanced features only after baseline passes, each with versioned schema, capability and export checks. Phase G performance, accessibility, localization and full regression tests. Do not claim a feature complete from UI screenshots or mocked visual feedback. Each phase must pass typecheck, relevant unit/integration/e2e tests, and record known unsupported extensions. Use Vitest/RTL/Playwright and existing test infrastructure as appropriate; exact tools/versions subject to repo audit.

## 21. Acceptance and regression tests

The following 60 cases are required test specifications, not executed results. Extension cases apply only if feature adopted; otherwise verify UI clearly disables unsupported capability.

| ID | Scenario | Expected |
|---|---|---|
| P01 | Add Puzzle from library | Creates typed activity and one I clip |
| P02 | Create from selection | References existing distinct IDs |
| P03 | Cancel setup | No orphan objects, clips or rules |
| P04 | Duplicate role | Reject duplicate piece ID |
| P05 | Capture solved layout | Exact current target pose recorded |
| P06 | Move initial pose | Target unchanged |
| P07 | Edit target ghost | Initial pose unchanged |
| P08 | Escape target editing | No authored mutation |
| P09 | Preview Solution | No reward or submission |
| P10 | Undo target capture | Previous geometry restored |
| P11 | Redo target capture | Correct new geometry restored |
| P12 | Save/reload | Stable target geometry and settings |
| P13 | Remove role | Object and asset retained |
| P14 | Delete referenced object | Dependency repair or cancel |
| P15 | Missing reference asset | Explicit diagnostic |
| P16 | Duplicate activity with objects | Correct ID remapping |
| P17 | Drop at exact pose | Correct and exact snap |
| P18 | Distance exactly tolerance | Accepted inclusive |
| P19 | Distance just outside | Incorrect |
| P20 | Angle 359 vs 1 | Error 2 degrees |
| P21 | Angle just beyond threshold | Incorrect even if position correct |
| P22 | Position wrong, angle right | Incorrect |
| P23 | Drop at another target | Incorrect |
| P24 | Rotation disabled, unreachable | Compiler error |
| P25 | Nonfinite geometry | Rejected |
| P26 | Non-square scene coordinate conversion | Logical distance correct |
| P27 | Zoomed viewport | Same acceptance result |
| P28 | Nested pivot | Correct registration |
| P29 | Pointer pickup offset | No jump |
| P30 | Pointercancel | No submission, no score |
| P31 | Duplicate click delivery | One committed input |
| P32 | Lock correct piece | Cannot move or rotate |
| P33 | Unlocked correct piece moved | Current progress decreases |
| P34 | Repeated successful drop | No duplicate reward |
| P35 | Seeded shuffle | Same seed same layout |
| P36 | Infeasible shuffle | Bounded fallback/diagnostic |
| P37 | Initially solved layout | Warning, no auto reward |
| P38 | Manual provisional placement | No correctness reveal |
| P39 | Manual submit | Snapshot aggregate validation |
| P40 | Correct first piece | Activity remains active |
| P41 | Final required piece | One completion event |
| P42 | Feedback wait | Scene resumes after barrier |
| P43 | Reset | Initial poses restored, score preserved |
| P44 | Retry | New attempt identity, same activation |
| P45 | Attempt exhaustion | Explicit recovery, no deadlock |
| P46 | Nonblocking expiry | Incomplete activity cancelled |
| P47 | Navigate during feedback | Stale callbacks ignored |
| P48 | Seek | No historical reward or navigation |
| P49 | Fresh test session | No previous student pose leakage |
| P50 | Keyboard move/rotate/place | Same validator as pointer |
| P51 | Tap-to-place | Same validator as drag |
| P52 | Screen reader | Named controls and result announcement |
| P53 | Reduced motion | Completion unaffected |
| P54 | Missing required target | Publish blocked |
| P55 | Conflicting position action | Compiler diagnoses ownership |
| P56 | Alternative solutions extension | No mix-and-match invalid solution |
| P57 | Interchangeable slots extension | Unique matching and feasible locks |
| P58 | Grid slicing extension | No missing or duplicate pixels |
| P59 | Jigsaw generator extension | Shared edges and closed masks |
| P60 | Preview/player parity | Same seed, inputs and events yield same result |

## 22. Definition of done and open decisions

Baseline done means a teacher can create a puzzle from existing artwork, capture target transforms visually, set reference, rotation, tolerance, shuffle and lock controls, configure completion and feedback, save/reload, and run the identical activity in Test Interaction and player. Children can move and rotate pieces using accessible input, receive correct geometry-based validation, complete the board, receive one configured reward and resume playback. No project state mutation from learner input, no fake generation controls, no duplicated timing or rule stores. Verify actual repo, tests and exported lesson compatibility before marking implemented.

Established requirements are the shared workspace and seven puzzle controls (pieces, target positions, rotation, snap tolerance, reference image, shuffle, lock completed), plus prior shared architecture. Eight templates, numeric tolerance presets, seeded permutation strategy, rotation step, wrong-drop behavior, guide presets, fixed/optional pieces, alternate solutions, interchangeable pieces, slicing and jigsaw generator are proposed. Per-piece events, specialized progress keys, per-piece reward ledger, custom retry and advanced geometry need explicit schema/runtime extensions. Exact renderer transform conventions, performance limits, asset mask support, export compatibility and feedback retention policy need repository verification. No dedicated original Puzzle source was available; no application code was audited, modified or tested during creation of this specification.
