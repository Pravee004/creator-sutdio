# Canopy Studio — 25. Drag & Drop Activity

**Status:** implementation specification, not a claim of implemented functionality. Dependencies: 03 Data Models, 04 Persistence, 05 Design System, 07 Scene Mode, 09 Properties, 11 Canvas, 15 Timeline, 16 Actions, 20 Data, 21 Mapping, 22 Interaction Engine. Primary source: `Pasted markdown (9).md` (Drag & Drop Activity — Activity-Specific Properties & Visual Editing Architecture), sections 1–29. The original is the basis for the eight templates and creator controls. Engineering defaults and model extensions in this document are proposals. Audit the repository before changing contracts; migrate existing documents rather than replacing them.

## 1. Objective and non-negotiable architecture

Create educational placement exercises without blocks or complex mapping forms. One Drag & Drop handler supports collecting, sorting, matching, filling, arranging, quantity and creative placement. Reuse placement primitives in Puzzle, Counting and Arrange Order without forcing those activities into the dragDrop configuration. A template is a preset that initializes one canonical configuration, never a second persisted copy of the rules. Existing scene objects become draggable or target references; never duplicate them merely to assign a role.

Use the approved Scene | Design workspace, not the older right-hand inspector illustrated in the source. Scene Mode owns activity creation. The left rail opens Activities, Properties, Layers, Data or Mapping; one contextual left panel; central canvas; bottom Interaction States strip and Scene Timeline. Design Mode edits isolated artwork only. No new drag mode, right sidebar, separate audio timeline or independent mapping database. Child-facing input modifies runtime state, never the original transforms, layer order, assets or autosaved project.

React, TypeScript, SCSS/BEM, reusable components, mock services and IndexedDB persistence per earlier files. No inline application CSS; dynamic geometry in SVG/canvas/render transforms is the established exception. Use one typed activity registry, shared commands, semantic input, validation, event dispatch, feedback clock and playback barrier. Do not introduce DOM-specific collision algorithms that cannot run with the chosen scene renderer. A real working activity must survive save/reload and operate in both Test Interaction and final player.

## 2. Eight source scenarios

| Template | Mapping | Suggested completion | Example |
|---|---|---|---|
| Collect Objects | Many to one | All required objects | Apple, banana and grapes into basket |
| Sorting & Classification | Many to many | All required objects sorted | Fruits versus vegetables |
| Object Matching | Usually one to one | All matches placed | Dog to house, bird to nest, fish to water |
| Shape Matching | Shape to slot | All shapes placed | Triangle, circle, square |
| Fill Missing Answer | Correct object to blank | Correct placement | 2 + 3 = ?, options 4, 5, 6 |
| Arrange in Slots | Object to designated position | All slots correct | 3, 1, 2 into slots 1, 2, 3 |
| Quantity Placement | Many to one | Custom count | Three of five apples in basket |
| Free Placement | Permitted region, no grading | Done or condition | Decorate garden |

Template settings: Collect uses Auto Arrange, valid-target highlight for practice, correct-drop lock and On Drop. Sorting uses two or more targets with per-target capacity; each category can accept multiple objects. Matching uses Single capacity and Center snap. Shape Matching uses explicitly assigned placeholders, not automatic shape recognition; geometric matching can be a later specialized extension. Fill Missing Answer has a single required correct answer, distractors need no valid edge. Arrange in Slots uses deferred validation, rearrangement and unique position slots. Quantity uses custom required count, with capacity independently configured. Free Placement defaults to no academic grading, Drop Position or None, manual Done and no correct-answer reward. These defaults are editable proposals, not separate engines. A user may switch template before committing; switching an existing activity should preview destructive configuration changes and confirm, not silently discard assignments.

## 3. Workspace and visual authoring workflow

```text
┌──────────────────────── Canopy Studio ────────────── Scene | Design ──────┐
│ Rail │ Properties / Drag & Drop │ Canvas: Count the fruit                │
│      │ Draggables  [🍎][🍌][🍇] │  🍎 ─────────┐                        │
│      │ Targets      [🧺]        │  🍌 ─────────┼── 🧺                    │
│      │ Assign targets on canvas│  🍇 ─────────┘                        │
│      │ Capacity Limited · 3    │  🥕 distractor                         │
│      │ Snap [Center][Arrange]  │                                        │
│      │ Return wrong  ✓ Lock ✓  │  [Test Interaction]                   │
│      │ Required 3 / All        ├────────────────────────────────────────┤
│      │ + On Drag Action        │ Before | Dragging | Correct | Wrong    │
│      │ Advanced ▸              │ Hint | Completed                       │
│      │                         ├────────────────────────────────────────┤
│      │                         │ V1 Objects   I1 Drag & Drop   A1 Voice  │
└──────────────────────────────────────────────────────────────────────────┘
```

Select Drag & Drop in Activity Library. Step 1: pick draggable objects on the canvas (shift-click or accessible list). Step 2: select drop targets or draw a rectangular/circular region. Step 3: choose a source then click a target to toggle an accepted relation. Visible lines and role badges show assignments; the graph computes cardinality, no relationship-type selector. Next/Back preserve draft selections. Escape cancels the transient pick, restores selection and focus. Confirm Create commits activity, reference roles and I-track activation in one undoable transaction. No partially created activity when cancelled. Setup validation identifies unassigned required items versus intentionally unmapped distractors. Empty target list is invalid unless explicit free-area policy is supported. Use a draft for newly drawn targets; commit with activity or discard.

Floating toolbar for draggable: Draggable (toggle role), Assign Target, Action, More (constraints, custom hit area, reset role, remove from activity). For target: Target, Accept Objects, Drop Area, More. Selected-object inspector replaces activity summary with relevant overrides; breadcrumb returns to activity. Role badges are editor overlays, not artwork. Multi-select role assignment handles groups as one object, not both group and children simultaneously. Ordinary editor drag repositions authored objects; in Test Interaction pointer movement goes through runtime only. Editing is disabled or exits Test explicitly before committing authored changes. Mapping remains optional for conditional rules and cross-activity effects.

## 4. Visual-first property system

Use 320px default left panel, adjustable 280–420px, 52px rail; minimum 1024px desktop. Theme #14141C workspace, #1C1C26 panel, #242430 elevated, #343440 borders, #8B7CF6 accent, #B6A5FF active, #F2F2F5 primary text, #9B9BAA secondary. Inter labels 12–13px, headers 13–14px, controls 28–32px, 4/8/12/16 spacing. Thumbnail cards contain name, role and warning. No giant forms or permanent advanced controls. Keyboard-operable icon buttons need accessible names and focus indicators.

| Section | Primary controls | Context |
|---|---|---|
| Draggable Objects | Thumbnail chips, + canvas pick | Existing objects only |
| Drop Targets | Thumbnails / region preview, + | Show capacity and accepted count |
| Assign Targets | Canvas connection toggle | Focus selected source or target |
| Target Capacity | Single / Limited / Unlimited | Mixed indicator for multiple targets |
| Drop Behaviour | Snap presets, boundaries, return and lock | Only applicable controls |
| Required Placements | All / Custom / Per target | Visual required count and progress |
| On Drag Actions | Compact cards, + Add Action | Shared picker |
| Test Interaction | Launch isolated preview | Clear exit and reset |
| Advanced | Collapsed by default | Detection, appearance, validation, timing |

Use one reusable numeric field, swatch, segmented control, visual preset grid, object picker, mini preview, action list and disclosure section. Inherited values show an Inherit chip; override only selected property; reset override returns to current activity default. Mixed values never write defaults simply from opening a multi-selection. Changes to capacity or completion show inline feasibility warnings and prevent publish if impossible. Authoring drag handles show region outline, slots and anchors; no demand to type coordinates. Numeric alternatives and keyboard editing must be available. Snap cards: None, Center, Drop Position, Auto Arrange, Defined Slots. Boundary cards: Canvas, Custom, None. Return and Lock prominent toggles. Advanced rows expose technical options only if needed, with a natural-language summary.

## 5. Draggable roles and individual overrides

Source-supported roles: image, character, shape, text, number, group. Text/number may share the text object model; do not invent a separate asset type. Group moves atomically preserving child transforms. A reference belongs to current scene, is rendered and eligible at activation, and may be disabled by runtime action. Editor locks prevent authoring changes, not student interaction. Runtime eligibility derives from active lifetime, authored visibility, current enablement, interaction locks and ownership. Transparent hotspots are a deliberate role, not arbitrary invisible objects. Never infer a draggable from every child of a group.

Per object: existing ObjectId, enabled, valid targets, movement Free/Horizontal/Vertical, optional custom boundary, snap/return/lock overrides, optional custom hit region, object-specific rules. Inherit activity defaults. An object's valid targets are derived from target accepted IDs in the baseline model: do not store a second mutable list on each object. Target selection can filter its accepted draggables. Remove role is different from Delete Object; if removing a draggable invalidates requirements, offer explicit repair in the same transaction. Duplicating object does not implicitly enroll it; explicit duplicate-with-role command may remap IDs and review mappings.

## 6. Target types, region geometry and mapping

Existing Object: region follows evaluated object's logical bounds or explicit local hit shape. Custom Drop Area: rect/circle hotspot, optionally visible guide authored independently of hit overlay. Shape Placeholder: visible outline plus hit region. Position Slot: stable named target or stable child slot with one occupant. Source allows invisible sky area; support through explicit target region, not hiding an object and assuming hidden hit-testing. In baseline 03 every target has objectId; custom regions and independent slot identities require versioned extension. Do not ship a fake custom region control that creates invalid target IDs.

Target inspector: name, accepted object thumbnails, capacity, drop area edit, placement layout, valid-hover highlight. Optional All Eligible is a UI operation that fills canonical accepted IDs; if automatic future inclusion is required, add explicit selector semantics and migration. One-to-one, many-to-one, one-to-many and many-to-many follow from edges. A graded draggable with no accepted target is a distractor, exclude it from automatic required set. If an author explicitly marks it required, report impossible configuration. For free grading, distinguish technically permitted object/target relations from academic answers. All target mappings are authored data; never serialize visual connection line endpoints as correctness.

Coordinate contract: scene logical units, using inverse viewport transform for pointer position. Object region may be transformed by evaluated parent/target matrix; use inverse local matrix for point test, reject singular transforms. Rectangle/circle definitions normalized in target-local coordinates or explicit scene coordinates; choose tagged space, not ambiguous percentages. Region padding and tolerance use logical units or defined fraction, never raw device pixels. For arbitrary vector hit geometry, use renderer-independent geometry adapter with documented approximation; do not claim pixel-perfect overlap of transparent images. Region edit overlays are non-interactive in player unless explicit role. Target deletion/remapping checks all references and blocks or repairs dependent activities via common reference index.

## 7. Capacity and occupancy

Capacity Single = 1, Limited = positive integer, Unlimited = absence of authored cap. Unlimited still respects resource bounds and finite draggable count. Capacity counts all committed occupants (including provisional incorrect placements), not only correct ones. Required placements count distinct qualifying draggables. A basket can hold five while exercise requires three. Slots also enforce exclusive occupancy even if target capacity is unlimited. Show Capacity optional; Number, Progress or Slots display derives from occupancy. Full Target Appearance optional event feedback. Never maintain an independently editable occupancy counter.

When full: Reject default; Replace explicit. Replacement returns previous object to origin (source policy); proposed deterministic choice is occupant of selected slot, otherwise oldest committed unlocked occupant with stable ID tie-break. Never evict locked objects. Validate new input and whole proposed transaction before eviction. Replacement that cannot satisfy capacity or technical restrictions leaves previous placements untouched. Moving within same target excludes moving object from occupancy calculation. Atomic update removes source's old membership and optional displaced membership then adds new membership, recalculates counts, updates placement transforms and emits committed events. One object cannot occupy two targets. Undo in editor refers to authored configuration; student removal is interaction, not editor history. Incorrect deferred placements may occupy slots pending Submit. Do not run correct reward on an unvalidated replacement.

Feasibility: run bipartite max-flow on unique draggables to eligible targets with target capacities; selected required object coverage and per-target minimum quotas need lower-bound flow or equivalent matching, not just sum capacities. For custom count, verify maximum feasible correct matching ≥ required count. For All Required, verify every required identity can be assigned. For Per Target, verify simultaneous minimums are satisfiable, including slot compatibility and shared draggables. Example: apple can only go to basket A, banana can go A or B, both capacities one; assigning banana to A greedily may fail despite feasible solution. A publish validator must not reject it incorrectly. If moving targets/lifetimes complicate proof, validate activation snapshot and warn that dynamic feasibility needs Test Interaction. Never silently solve the activity for learner.

## 8. Snap and placement presentation

| Mode | Result |
|---|---|
| None | Keep scene release position, no automatic target anchoring |
| Center | Place anchor at target center |
| Drop Position | Record target-relative release position |
| Auto Arrange | Arrange occupants horizontally, vertically or grid |
| Defined Slots | Place into explicit stable slot positions |

None and Drop Position can look identical on release; only Drop Position follows target relative placement. Proposed deterministic arrangement order is commit ordinal, stable ID tie-break; never random reflow on rerender. Auto Arrange computes available logical target bounds minus padding and spacing, chooses grid rows/cols deterministically, aligns anchors, honors original size or Fit Inside; warn if no fitting layout, do not crop silently. Center is recommended for Single targets; Auto Arrange for baskets. Slot assignment First Available or Specific; author slots on canvas. Slots have stable IDs, normalized local anchor coordinates, optional compatible objects and order. Snap Transition Instant/Smooth; alignment Center/Custom Anchor; Preserve Rotation toggle. Default preserves existing rotation and scale, except explicitly configured fit. Temporary snap translation/fit compose with authored transforms under runtime ownership, not Design changes. During blocking activity, scene time frozen but snap may animate on feedback clock. On nonblocking moving target, target-relative placement follows evaluated target; absolute None does not. Invalid target transform during snap cancels owned effect and restores safe position, produces diagnostic rather than corrupting state.

## 9. Drag boundaries, movement and presentation

Canvas default keeps full object within scene (proposed baseline); custom region can constrain full bounds or center; None means no activity restriction, still keep player recovery/viewport controls. For rotated objects calculate transformed bounds; if object exceeds region, avoid inverted clamp and report impossible full containment; offer center constraint or author resize. Movement Free, Horizontal, Vertical in scene axes by default; axis fixed to drag-start point. Use logical pointer offset from pickup so object does not jump to center. Preserve pointer capture outside canvas; cancel safely on lost capture, escape, blur or navigation. Do not disable page scrolling globally; scope touch-action to interactive surface only while appropriate.

Drag appearance Normal/Lift/Ghost, scale default suggested 110% for Lift, opacity, shadow, original placeholder, bring to front, optional sound, target highlight Valid/All/None. Use render overlay for temporary z-order and visual scale. Logical hit geometry should not change due to lift effect unless explicitly configured. Restore transient z-order, opacity, scale, cursor and highlight on every exit path. Dragging actions may start once on pickup and cancel on release; continuous pointer movement is not an event for awarding points. Valid-target highlighting can reveal correct answers; default Valid for practice, All or None for assessment. Expose a warning for grading leakage. Optional original placeholder must not itself capture interaction.

## 10. Detection, tolerance and candidate ordering

Detection Object Center (source recommended), Pointer Position, or Object Overlap. Strict/Normal/Flexible tolerance, overlap required percentage, region padding and overlapping-target selection Nearest Valid or Highest Priority. Engineering defaults proposed: padding 0/2/5% of shorter target dimension, bounded by scene dimensions; overlap threshold 80/50/25% of draggable geometry for Strict/Normal/Flexible. Treat thresholds as tunable product decisions and test with touch; source provides no numeric values. Use intersection area / draggable area, not target area. For degenerate or zero-area geometry, fail safely or use explicitly documented center fallback. Center/Pointer tests include boundary points consistently. Resolve candidates from geometry first, check technical eligibility separately, then ranking. In graded On Drop, Nearest Valid may prefer a correct candidate only within detected set; no snapping to undetected target. Deferred assessment must not use academic answer key to choose target; use visual priority/distance. Tie-break by stable target ID. Expose ambiguous overlapping regions in editor. Wrong target vs outside all targets vs full vs locked or disabled are different outcomes. Technical rejection does not increment academically incorrect counter by default.

## 11. Wrong drop, outside drop and runtime locking

Return on Wrong Drop default on, Smooth, Drag Start. Options Instant Return/Smooth Return/Stay; destination Drag Start/Original/Previous Valid Position; speed Slow/Normal/Fast. Proposed smooth return 450/250/120ms respectively, bounded and cancellable, reduced motion instant. These durations are interaction transition presets, not authored scene or motion duration fields. If previous valid destination no longer available, fall back to safe origin and remove invalid occupancy. Keep old placement logically until drag commit, then restore or remove depending on result; never count stale membership when Stay leaves object outside target. Outside policy Return/Stay independent of wrong academic drop. Full Reject returns to safe drag-start position; Replace uses atomic capacity policy. Feedback actions can shake/highlight/play voice; position motion conflict with active return must follow common exclusive channel ownership. Do not double-return via engine and action unless explicitly chosen.

Lock on Correct Drop makes correctly validated object non-draggable until reset or authorized unlock; separate from editor track/object lock. Deferred grading cannot lock on hover or provisional placement. Allow rearrangement only when unlocked; moving previously correct object out decreases current correct count when committed. Previously earned points remain under configured reward policy; no automatic refund or duplicate re-award. During pickup, occupancy is retained/reserved until release so cancel is reversible. Prevent simultaneous ownership of same object; proposed baseline one active drag per activity, serialize commits. Reset unlocks response-owned locks but not external authored disabled roles. Retry with preserve-correct keeps validated placements, discards wrong provisional placements if configured; full reset restores activation snapshot and clears response state, not score history.

## 12. Required placements and validation

All Objects: selected subset or all mapped eligible objects; count derived from set. Custom Count: distinct correct placements ≥ positive required count; to teach exactly three, set capacity 3 as well and complete at three, or add exact-count policy for deferred submission. Per Target: minimum quantity per target, evaluated simultaneously; optional required identities intersect requirements. Show progress using counter/bar/dynamic text; derive from response, clamp display only, not underlying correctness. For per-target progress use sum of min(correct occupancy, required quota) / sum quotas, plus any separate required identity condition. Free placement progress is permitted occupancy, not correct count; do not fabricate correct metrics.

Validation On Drop: technical check then academic mapping; correct commit, optionally lock; incorrect invokes configured return/stay. All Objects Placed: permit provisional technically valid placements, trigger one final grading when required readiness reached (based on placed IDs/occupancy, not correct answers). On Submit: allow provisional wrong answers, no correctness highlighting, score or lock before explicit submit. None: ungraded, still enforce technical constraints. Final grade checks exact required identities/target quotas and any authored extras policy; default reject academically incorrect extra placements in graded deferred response. Partial optional per shared policy, do not score automatically. A partial intermediate correct drop is a semantic placement outcome, not necessarily final activity result. On Drop attempts count each accepted academic grading checkpoint per 22; outside/full/cancel not attempts. Deferred attempts count each accepted Submit/automatic final validation once. Use shared submission gate and reject duplicate pending inputs. On Drop final completion checks current qualifying placements after commit; avoid emitting duplicate correct and score on final aggregate validation. Completion barrier waits required actions; input closes at completion even if scene remains paused. Manual continue requires accessible control. Retry exhaustion requires explicit author continuation/recovery; no deadlock.

## 13. Interaction States and reusable actions

Use the bottom integrated storyboard with Before, Dragging, Correct Drop, Wrong Drop, Hint and Completed. Select a card to show corresponding action rules in the left contextual inspector. The common state cards are projections of canonical event rules, not independent stored action arrays. Before: show instruction and play voice; Dragging: lift 110%, optional pickup sound, valid target glow; Correct Drop: highlight target, snap through placement engine, play sound, modify score; Wrong Drop: shake dropped object and retry voice; Hint: show matching category clue; Completed: clap character, display trophy, play completion narration. Snap and return are core placement policies, not duplicate author-defined Move actions. The source permits drag actions and feedback together or sequentially; use 16 action groups and waiting policies.

| Dynamic target | Resolution |
|---|---|
| Dragged Object | Owned pickup object in current drag context |
| Dropped Object | Object in immutable committed drop payload |
| Drop Target | Destination in drop event, absent on outside drop |
| Valid Targets | Eligible mapped targets of event object |
| Placed Objects | Snapshot of current accepted placements |
| Remaining Objects | Required objects not currently satisfied, or remaining candidate set for quantity |
| All Draggable Objects | Participating object references |
| Another Object | Explicit author-picked scene reference |

Use typed action targets and validate cardinality. A target may be a region with no render object, so appearance actions require a compatible associated render object or explicit overlay support. An action on nonexistent target must report invalid target, not silently select a random object. Resolve contextual target lists at dispatch and retain immutable IDs while waiting; revalidate lifetime/generation before execution. Event-specific payload names and collection selectors require explicit extensions if absent in 03/21. The source's Correct Drop and Wrong Drop labels map to typed semantic events, not a DOM `drop` event. Avoid emitting generic correct twice for one validated object and aggregate completion. A generic correct-answer event is reserved for the final grade if emitted; the placement-specific reward attaches only to the drop event. Use separate completion rule for final reward.

## 14. Scoring, built-in data and Mapping

Example source: correct fruit +10, wrong drop optionally Lives −1, add fruit reference to Collected Fruits list, completed Stars +1 and Activity Unlocked = true. Define Score Number project 0, Lives Number project 3, Stars Number project 0, Collected Fruits object list initially empty scoped appropriately. Object lists are a documented extension in 20, not a requirement to serialize arbitrary objects. A reward rule uses a once-per-object-per-activation key, proposed extension to execution-key policy of 16/21. Key includes session generation, activation, rule and draggable ID. Retrying, moving away and re-placing must not re-award by default. For a deferred batch of validated correct objects, emit per-object committed validation payloads only once for each newly validated item or execute one configured batch action; never both implicitly. Completion reward dedupes per activation independently. No hard-coded +10 in reducer. Do not auto-subtract points on removal; if author wants current placement score, bind a display to derived count or explicitly configure reconciled score rules. A cumulative collection list and current placed objects are distinct; author may intentionally keep historical collected list. Use derived current placement references for live basket, not historical rewards. Variable Changed events emitted only on actual change. Repeated feedback cancellation cannot undo committed data without an explicit compensation policy.

| Built-in read-only value | Meaning |
|---|---|
| Dragged Object | Current owned drag, null otherwise |
| Last Dropped Object | Latest committed release payload object |
| Last Drop Target | Latest destination, null outside |
| Correct Placements | Distinct currently validated correct objects |
| Incorrect Drop Count | Academically incorrect graded checkpoints (deferred batch count explicitly defined) |
| Placed Objects | Current technically accepted references, distinguish provisional and validated in diagnostics |
| Remaining Objects | Unmet required identities or eligible remaining candidates |
| Target Occupancy | Current count by stable target ID |
| Required Placements | Derived total/quota summary |
| Placement Progress | Derived completion ratio |
| Activity Completed | Shared lifecycle flag |

Built-in values are selectors, not user-writable variables. For On Submit, show neutral placed count until submission; never leak answer correctness via live visible score or valid-target indicator. Proposed incorrect count for deferred grade = number of academically wrong placed objects in that submission; absent required objects are missing, not wrong drops. Attempts still count one accepted submission. Distinguish technical rejection diagnostics from graded failure. Mapping example: On Correct Drop → Increase Score 10 → If Correct Placements >= 3 and reward not yet granted → Show Trophy. Prefer Completed event for completion reward rather than repeating threshold evaluation; use Boolean guard if cross-activity unlocking. Condition evaluation sees committed placements and data transactions in documented event queue order; do not rely on render effects. Scene branching uses existing navigation command and cancels drag/snap/feedback safely. Event recursion limits and cancellation policies from 21 apply.

## 15. Timeline, clocks and activity ownership

Example: visual clips fruit, basket and hen visible at 5s; I1 Drag & Drop activates at 5s; A1 instruction ends at 5s or runs as separately authored feedback. Blocking activation freezes scene clock, default timeline audio pause, feedback clock advances for child-triggered effects. Child may spend arbitrary time placing objects; authored scene duration unchanged. Nonblocking activity follows its configured activation window; if referenced object disappears, cancel drag and remove or suspend placement with explicit diagnostic policy. Proposed baseline validate that all required targets and draggables remain available for blocking activation at exact boundary, and that nonblocking windows are covered by lifetimes. A target can move in nonblocking mode only if transform remains valid; child-owned transforms have temporary runtime precedence over authored position channels while dragging/placed, release when activity ends according to presentation policy. Do not let simultaneous Move override held pointer position. On completion default retain final placement presentation until scene leaves or explicit reset, without modifying authored transforms; if later authored motion exists, document how runtime placement ownership releases at activity end (proposed preserve final position as runtime base and explicitly rebase compatible subsequent motion, otherwise warn and require Return to Position action). Review with 16 before enabling ambiguous handoff. Scrub reconstructs scheduled visuals only, not invented student placements or scores. A Test starts fresh isolated activation, Exit discards all temporary placement state, action resources and data changes. Navigation increments generation; stale pointer releases and snap completions ignored.

## 16. Canonical contracts, baseline and proposed migration

03 baseline `DragDropConfig` has `draggableIds`, targets with `objectId`, optional capacity and `acceptedObjectIds`, `snap: none|center|slot`, optional `bounds: ObjectId`, `returnOnWrong`, `lockOnCorrect`, `requiredPlacements: number`, `grading: mapped|free`. Baseline runtime stores `placements: Pair[]` with source and target object IDs. Keep common activation, submission, retries, completion and feedbackBarrier in ActivityBase. The following proposed extension replaces only drag-specific configuration in a versioned migration; names are illustrative and must align actual repository. No duplicate editable `requiredPlacements` if richer requirements exist, no separate submission policy competing with ActivityBase. Derive common submission for On Drop/All Placed (instant), On Submit (manual) and None (manual Done or configured completion); use one normalized projection/command to prevent contradictory settings. Keep canonical rules in event graph.

```ts
type DropTargetId = Id<'dropTarget'>;
type SlotId = Id<'dropSlot'>;
type Region = { shape: 'rect'; x: number; y: number; width: number; height: number }
  | { shape: 'circle'; center: Point; radius: number };
type TargetGeometry =
  | { kind: 'object'; objectId: ObjectId; localRegion?: Region }
  | { kind: 'region'; region: Region; visualObjectId?: ObjectId };
type Capacity = { kind: 'unlimited' } | { kind: 'limited'; max: number };
type Snap = { kind: 'none' | 'center' | 'dropPosition' }
  | { kind: 'arrange'; layout: 'horizontal' | 'vertical' | 'grid'; spacing: number; fit: boolean }
  | { kind: 'slots'; assignment: 'firstAvailable' | 'specific' };
type Boundary = { kind: 'canvas' | 'none' }
  | { kind: 'custom'; geometry: TargetGeometry };
interface DropSlot { id: SlotId; anchor: Point; acceptedObjectIds?: ObjectId[] }
interface DropTargetV2 {
  id: DropTargetId; name: string; geometry: TargetGeometry;
  acceptedObjectIds: ObjectId[]; capacity: Capacity;
  whenFull: 'reject' | 'replace'; priority: number;
  slots?: DropSlot[]; snapOverride?: Snap;
}
interface PlacementPolicy {
  snap: Snap; transition: 'instant' | 'smooth'; preserveRotation: boolean;
  boundary: Boundary; containment: 'full' | 'center'; axis: 'free' | 'horizontal' | 'vertical';
  detection: 'center' | 'pointer' | 'overlap'; tolerance: 'strict' | 'normal' | 'flexible';
  overlapFraction?: number; padding?: number; candidateOrder: 'nearestValid' | 'priority';
  wrong: { mode: 'return' | 'stay'; destination: 'dragStart' | 'origin' | 'previousValid';
    transition: 'instant' | 'smooth'; speed: 'slow' | 'normal' | 'fast' };
  outside: 'return' | 'stay'; lockOnCorrect: boolean;
}
type Requirement = { kind: 'all'; objectIds: ObjectId[] }
  | { kind: 'count'; count: number }
  | { kind: 'perTarget'; quotas: { targetId: DropTargetId; minimum: number }[] };
interface DragDropConfigV2 {
  draggableIds: ObjectId[]; targets: DropTargetV2[];
  grading: 'mapped' | 'free'; checkpoint: 'onDrop' | 'onSubmit' | 'allPlaced' | 'none';
  requirements: Requirement; policy: PlacementPolicy;
  overrides: Partial<Record<ObjectId, Partial<PlacementPolicy>>>;
  dragAppearance: { style: 'normal' | 'lift' | 'ghost'; scale: number; opacity: number;
    shadow: boolean; placeholder: boolean; bringToFront: boolean; highlight: 'valid' | 'all' | 'none' };
  shuffleInitial: boolean; showProgress: boolean;
}
interface PlacementRecord {
  draggableId: ObjectId; targetId: DropTargetId; slotId?: SlotId;
  anchor: { space: 'scene' | 'targetLocal'; point: Point };
  grade: 'provisional' | 'correct' | 'incorrect' | 'ungraded';
  ordinal: number; locked: boolean;
}
interface DragSession {
  pointerId: number | 'keyboard'; draggableId: ObjectId; activationId: string;
  generation: number; start: Point; offset: Point; preview: Point;
  priorPlacement?: PlacementRecord;
}
interface DragDropResponse {
  placements: Record<string, PlacementRecord>; positions: Record<string, Point>;
  drag?: DragSession; incorrectDropCount: number; lastDrop?: DropResult;
}
type DropResult = { kind: 'committed'; placement: PlacementRecord; displacedId?: ObjectId }
  | { kind: 'rejected'; reason: 'outside' | 'full' | 'locked' | 'wrong' | 'disabled' | 'invalidGeometry';
      draggableId: ObjectId; targetId?: DropTargetId }
  | { kind: 'cancelled'; draggableId: ObjectId };
```

Types rely on 03 branded IDs and Point. Runtime positions need one owner: placement anchor determines placed position; `positions` only owns unplaced/resting positions, drag preview owns active pointer position. No duplicative mutable transform for placed objects. Placement locks represent validated response ownership; derive from grade/policy when no explicit runtime unlock capability. DragSession is ephemeral, never serialized to authored project. Use nested merge semantics for overrides, not shallow partial replacement of incomplete wrong policy. Extend types for source-supported custom anchors, target-specific hit regions, explicit enabled roles, per-object snap/return overrides, display settings, exact-count and timers as needed; do not render inactive options. Schema migration assigns deterministic new target IDs from activity + legacy target identity, remaps references; capacity undefined → unlimited; legacy slot maps to explicit slots only if supported existing geometry is recoverable, otherwise warning and repair rather than inventing slot positions. Legacy numeric requiredPlacements becomes count, existing mapping preserved. Legacy bounds object becomes custom geometry reference. Preserve unknown legacy data in migration recovery/diagnostics, not silently drop. Validate finite positive geometry, duplicate IDs, scene scope, valid enum discriminants, no cyclic group roles, occupancy feasible, checkpoint/grading consistency and condition references. Runtime records are regenerated on fresh session; do not migrate ephemeral pointer state into authoring.

## 17. Runtime algorithm and adapter boundaries

Use pure geometry functions, a placement transaction reducer and shared semantic input dispatcher. Pointer adapter does capture and coordinate conversion; it may request transient preview updates at animation frame cadence. No per-pointer React root render of entire studio. Renderer consumes derived position/appearance; domain cannot call DOM API. `beginDrag` checks active generation, visible or explicitly interactive role, enabled and unlocked, ownership; records previous committed pose and pointer offset. `moveDrag` applies axis constraint, clamp and candidate hover selection only. `releaseDrag` rechecks generation and eligibility; resolves geometry candidate(s), technical restrictions and slot choice. A transaction calculates old membership, replacement, next anchor and grade; validates whole next state, commits atomically, or applies rejection policy. `cancelDrag` restores prior placement/position and clears temporary state; no score/attempt. Use a single release commit path for pointer, touch and keyboard; suppress synthetic click after touch drag. For accessibility tap-to-place, first tap picks up, second chooses target; keyboard Space pickup, Tab/arrow target choice, Enter place, Escape cancel. Use same candidate/technical checks, but explicit target selection may bypass pointer geometry by resolving a valid logical drop anchor. Do not reveal correctness in accessible target names during assessment.

```text
receive semantic drop intent
  if stale generation / closed activity / invalid ownership: ignore or cancel
  resolve target using selected anchor or hit geometry
  if none: apply outside policy, settle and dispatch technical result
  if disabled / full without eligible eviction / occupied locked slot: reject
  if checkpoint == onDrop and mapping invalid: academic wrong feedback + return/stay
  else compute next occupancy and placement, provisional/correct/ungraded
  commit one state transaction; clear drag overlay; schedule snap presentation
  emit drop/placement event with immutable payload after commit
  if correct: execute configured placement reward once; lock if configured
  if deferred readiness or Submit: grade current committed response through shared gate
  evaluate completion against current committed response and policy
  if completed: close input, emit Completed once, settle required feedback, release barrier
```

If a wrong drop starts from correct placement, return to prior placement preserves occupancy; Stay removes it. If new valid target is full and Replace succeeds, displaced object goes to origin and loses occupancy. A return to Original differs from Drag Start when moved before; reconcile membership with actual destination, never restore a pair without matching placement. Snap animation begins from release preview; logical commit occurs once, visual settlement barrier optional. Feedback cancellation must not leave stale visual overlay. When target disappears between pickup and release, revalidate and return safely. During active drag, authoring selection/undo not accessible in player. Limit pointer samples and event logs; candidate spatial index may optimize many targets but deterministic results must match brute force. For 100-object classroom exercises, memoize geometry at evaluated frame and avoid scanning artwork node trees on every pointer event; benchmark target devices rather than promise performance. Test with transformed/letterboxed canvas, DPR 1–3, resize and browser zoom.

## 18. Worked creator examples

### A. Collect fruits with distractor

Scene: apple, banana, grapes, carrot, basket and hen. Pick four draggables, basket target; connect three fruits only. Capacity Limited 3, Auto Arrange Horizontal, On Drop, return Smooth Drag Start, lock correct, All Objects required mapped subset. At 5s pause. Before plays instruction. Drop carrot inside basket → wrong, no placement, shake and voice; drop apple → correct, commit occupancy 1/3, score +10. Banana and grapes complete 3/3, score 30, Completed triggers clap and +1 star. Student cannot drag locked fruit; restart Test yields score 0 and original positions. Carrot never contributes capacity after immediate wrong return.

### B. Sort fruits and vegetables as assessment

Four objects, two baskets, each capacity 2. Two accepted fruits to fruit basket; two vegetables to vegetable basket. On Submit, all objects can be technically placed anywhere, neutral highlights only, lock after grade. Apple in vegetable basket is provisionally accepted and occupies space, score remains unchanged. Submit validates full assignment, reports wrong objects and retry; retain correct placements if configured. A successful subsequent submission emits one reward for each newly validated correct object, not for previously rewarded identity. Completion after all required identities correctly placed and required feedback. Target map remains invisible during student preview.

### C. Exactly three apples

Five independent apple instances referencing same asset, distinct ObjectIds. Basket capacity 3, required custom 3, valid map all five, arrange grid. First three distinct drops complete; two remain outside. Duplicating one apple's artwork is not same as creating a new identity; use explicit instance creation. Re-dragging apple cannot increment quantity. For a practice variant where capacity 5 and requirement 3, completion occurs as soon as three validated placements; if exact number must be checked on submit, require explicit exact-count extension or constrain capacity 3. Do not interpret greater-than-or-equal as exact without explaining.

### D. Arrange numbers and shape slots

Numbers 3,1,2 mapped to stable slot targets 1,2,3. Each capacity 1, Defined Slots or Center, All Objects Placed validation. Incorrect order is provisional until all slots filled; require rearrangement or explicit Replace so learner can correct occupied slots. One final submit increments attempt once. Shape matching uses triangle, circle, square object IDs mapped to corresponding visual outline, not automated recognition. A target can be an invisible logical region; define region in schema extension rather than fake transparent clickable image.

### E. Free garden

Flower/tree draggables and garden custom region, unlimited capacity, Drop Position, no grading, rearrange allowed, no lock, manual Done. Technical constraints still apply, free placement emits ungraded event, no automatic score or incorrect feedback. Child can reposition decorative objects until Done. Keyboard target selection and arrow nudge support fine placement. Retain final runtime composition until scene transition; never save learner arrangement as project artwork. If capturing a learner artifact is desired, separate consented feature, not default.

## 19. Advanced settings and accessibility

Retain source options collapsed by default: Free/Horizontal/Vertical; Canvas/Custom/None; Normal/Lift/Ghost; bring front; Center/Pointer/Overlap; Strict/Normal/Flexible; Valid/All/None highlight; Instant/Smooth snap; outside Return/Stay; Full Reject/Replace; On Drop/Submit/All Placed/None validation; retry unlimited/custom; shuffle initial off; rearrangement conditional; timer off/controller; pause/continue; wait feedback on; tap-to-place and keyboard enabled. Provide keyboard focus ring, target labels, live polite status for pickup/drop/result and progress, no information encoded only by red/green. Use at least 44 CSS px learner control target where possible (proposed touch baseline); canvas objects can use expanded explicit hit area without overlap ambiguity. Reduced-motion disables lift/return animation or shortens presentation without changing logical results. No rapid flashing feedback. Provide non-audio instruction or captions. Shuffle uses seeded deterministic permutation of initial slots/positions, not mapping IDs, avoid overlapping placements; no shuffle if authored spatial meaning would break unless explicit. Timer controller from 20 uses feedback/session clock for blocking activity, expiry event can show hint or complete via authored policy, never implicitly penalize. No attempt limit should trap student; explicit continue/failure path. No personal student telemetry or recordings needed for Drag & Drop.

## 20. Implementation plan and component architecture

Suggested feature folder `features/activities/dragDrop/` with `DragDropInspector`, `DragDropSetup`, `DraggableInspector`, `DropTargetInspector`, `TargetMappingOverlay`, `SnapPresetPicker`, `CapacityControl`, `PlacementRequirementEditor`, `DragDropAdvanced`, `DragDropTestView` and BEM `.drag-drop-inspector__section`, `.target-mapping__edge--selected`, `.placement-preview__slot--occupied`. Reuse shared `ActivityInspectorShell`, `ObjectThumbnailPicker`, `ActionList`, `InteractionStates`, `TimelineActivation`, `DataBinding`, `FeedbackPreview`. Rendering adapter `DragOverlay` draws runtime ghost/highlights, not persistent scene nodes. Pure `engines/interaction/placement/` modules: geometry, boundaries, candidate ranking, occupancy, snap layout, feasibility, placement reducer; drag-specific registry handler imports these. `application/commands` includes createActivity, assignDraggableRole, assignDropTarget, toggleAcceptedRelation, updateCapacity, updatePlacementPolicy, setRequirements, addSlot, removeSlot, updateRegion, setOverride, removeRole, duplicateActivity. Use central reference validation and one history transaction per completed canvas gesture; pointer movement drafts remain outside undo until commit. Save project, reopen and check role IDs, geometry, mappings, capacities, actions, activation, display binding and preferences. Mock fixtures include four examples above; use generated geometric artwork or owned assets, not personal child data. No backend changes assumed. Versioned schema migration and import/export roundtrip should preserve stable references. Implement tests before wiring advanced controls; unavailable capabilities hidden or disabled with reason, no fake success.

## 21. Acceptance and regression tests

| ID | Test | Expected result |
|---|---|---|
| DD-01 | Existing object setup | No duplicate scene instances |
| DD-02 | Cancel setup | No activity, role or clip committed |
| DD-03 | Toggle mapping edge | One canonical accepted reference changes |
| DD-04 | One-to-many mapping | Either valid target accepted |
| DD-05 | Unmapped distractor | Not in automatic required set |
| DD-06 | Required unmapped object | Publish validation error |
| DD-07 | Group pickup | Children preserve relative transforms |
| DD-08 | Target region transform | Inverse transform hit detection correct |
| DD-09 | Letterbox/zoom | Pointer maps to same logical position |
| DD-10 | Horizontal constraint | Y preserved from pickup |
| DD-11 | Full containment | Rotated bounds clamped correctly |
| DD-12 | Oversize object | Safe warning, no inverted clamp |
| DD-13 | Pointer capture loss | Restore prior placement, no reward |
| DD-14 | Touch synthetic click | One semantic release only |
| DD-15 | Two pointers same object | Second ownership rejected |
| DD-16 | Single capacity | Second occupant rejected |
| DD-17 | Limited capacity | Exactly configured maximum |
| DD-18 | Unlimited capacity | No authored limit, bounded resources |
| DD-19 | Replace unlocked occupant | Atomic eviction and new placement |
| DD-20 | Replace locked occupant | Reject, original retained |
| DD-21 | Move within same target | No self-count capacity rejection |
| DD-22 | Center snap | Target anchor alignment |
| DD-23 | None vs Drop Position | Only latter follows target |
| DD-24 | Auto Arrange | Stable order and spacing across rerender |
| DD-25 | Slot occupied | Reject or explicit valid replacement |
| DD-26 | Overlap detection | Uses draggable area fraction |
| DD-27 | Overlapping candidates | Stable ranking and tie-break |
| DD-28 | Deferred assessment | No answer-key candidate preference |
| DD-29 | Wrong drop return | Restores prior position/membership |
| DD-30 | Wrong drop Stay | No false correct placement |
| DD-31 | Outside drop | Not academically incorrect by default |
| DD-32 | Full target rejection | No grading attempt by default |
| DD-33 | Correct lock | Student pickup rejected, editor lock independent |
| DD-34 | Unlock and move away | Current correct count decreases |
| DD-35 | Re-place rewarded object | No duplicate score |
| DD-36 | On Submit wrong placement | Provisional occupancy without score or lock |
| DD-37 | Submit duplicate event | One attempt and grade |
| DD-38 | All Placed readiness | Based on neutral occupancy, not answer key |
| DD-39 | Free placement | Ungraded completion, no false error |
| DD-40 | Quantity 3 of 5 | Three unique placements complete |
| DD-41 | Per-target quotas | Simultaneous requirements enforced |
| DD-42 | Feasibility matching | Alternative valid assignment found |
| DD-43 | Impossible capacity | Publish blocked with repair guidance |
| DD-44 | Retry preserve correct | Retains configured valid placements |
| DD-45 | Reset | Restores runtime positions, no score refund |
| DD-46 | Blocking activation | Scene pauses, feedback continues |
| DD-47 | Feedback barrier | Resume once after required settlement |
| DD-48 | Navigation during drag | Cancel and ignore late pointer events |
| DD-49 | Scrub | No placements, score or submission fabricated |
| DD-50 | Test exit | Authored snapshot unchanged |
| DD-51 | Keyboard pickup/place | Same result as pointer |
| DD-52 | Reduced motion | Logical result unchanged |
| DD-53 | Undo mapping | Restore previous edge and feasibility |
| DD-54 | Save/reload | IDs, targets, rules and capacity preserved |
| DD-55 | Delete referenced target | Explicit repair or block |
| DD-56 | Legacy migration | Preserve existing accepted relations |
| DD-57 | Scene and player parity | Same seeded response and events |
| DD-58 | Missing geometry during release | Safe cancellation, no corrupt occupancy |
| DD-59 | Deferred batch reward | One reward per eligible object only |
| DD-60 | Multiple target quotas impossible | Correct feasibility diagnostic |

Use unit tests for geometry, matching, reducer and invariant/property-based sequences; React Testing Library for accessible inspector controls; Playwright for setup, drag/touch/keyboard, test exit, save/reload, timeline blocking and preview/player parity. Use fake clocks for snap and feedback; no arbitrary sleeps. Test renderer adapter independently with real pointer events. Include cancellation while waiting for feedback and stale project revision tests. Every test should assert no authored mutation during runtime interaction.

## 22. Delivery stages and unresolved decisions

Stage 1: audit baseline schema/handler, preserve existing behavior, implement one-to-one/many-to-one mapped object targets, capacity, center snap, on-drop, return/lock, accessible pickup/place, activation, test parity. Stage 2: visual setup/mapping and reusable inspector, save/reload/history/reference checks, all required/count completion, feedback rules and score. Stage 3: deferred and ungraded grading, per-target requirements, feasibility matching, replacement, auto arrangement and slot geometry after migration. Stage 4: custom regions, advanced boundaries/detection/appearance, dynamic targets, timer and per-object reward selectors, nonblocking transform ownership. Stage 5: acceptance suite and integration with Counting/Puzzle/Arrange Order. Do not claim later stages complete until tests pass. Source supports all listed controls; staging denotes engineering availability, not deletion of requirements.

Open engineering choices: numeric tolerance and transition defaults, target priority tie-break, full-target replacement choice, exact quantity in deferred mode, per-object reward dedupe extension, stable slot/region IDs, derived progress for multiple quotas, end-of-activity transform ownership and nonblocking lifetime handling. The proposed defaults above must be reviewed against actual repository and creator testing. The original source used a right inspector; approved left-side workspace supersedes that layout only. No repository or live runtime has been audited, modified or tested by creation of this Markdown document.

**Next specification:** `26-ACTIVITY-MATCH-PAIRS.md`.
