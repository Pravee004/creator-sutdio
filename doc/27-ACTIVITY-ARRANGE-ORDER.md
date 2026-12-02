# Canopy Studio — 27. Arrange in Order Activity

**Status:** Technical implementation specification, not implemented software. Primary source: `Pasted markdown (11).md`, *Arrange in Order — Activity-Specific Properties & Visual Editing Architecture*, sections 1–30. Dependencies: 03 Data Models, 04 Persistence, 05 Design System, 07 Scene Mode, 09 Property Panel, 11 Canvas, 15 Timeline, 16 Actions, 20 Data, 21 Mapping, 22 Interaction Engine, 25 Drag & Drop. Preserve the original visual authoring requirements and approved workspace. The concrete algorithms, numerical defaults and schema extensions below are proposed engineering choices; audit the repository before coding.

## 1. Objective and non-negotiable architecture

Allow a teacher to arrange existing scene objects into an intended sequence, set an initial arrangement, and let a learner reorder those objects. One activity type `arrangeOrder` implements all ordering scenarios. Academic correctness comes from explicitly authored accepted sequences, not from the visual appearance of objects or automatic sorting during playback. Use the shared interaction lifecycle, command system, event dispatcher, Action Engine, Data Engine and timeline compiler. Reuse drag input and coordinate conversion from 25; do not reuse its destination-pair grading model as the answer key. Arrange Order has an ordered permutation of a shared set of items, whereas Drag & Drop has object-to-target placements. No independent sequence timeline, scoring database, mode, script blocks, or permanent right-side inspector. Scene and Design are the only modes. React, TypeScript, SCSS/BEM, reusable components, mock adapters and real local persistence are required. Dynamic geometry rendering is the existing exception to the no-inline-application-CSS rule.

## 2. Ten source-defined templates

| Template | Correct example | Suggested initial arrangement |
|---|---|---|
| Ascending Order | 1, 2, 3, 4 | 3, 1, 4, 2 |
| Descending Order | 4, 3, 2, 1 | 2, 4, 1, 3 |
| Alphabetical Order | A, B, C, D | C, A, D, B |
| Sentence Formation | I, eat, apples | apples, I, eat |
| Story Sequence | Egg, Chick, Hen | Hen, Egg, Chick |
| Size Arrangement | Small, Medium, Large | Medium, Large, Small |
| Life Cycle | Egg, Caterpillar, Chrysalis, Butterfly | Butterfly, Caterpillar, Egg, Chrysalis |
| Process Sequence | Seed, Seedling, Tree | Tree, Seedling, Seed |
| Daily Routine | Wake up, Brush teeth, Go to school | School, Brush, Wake |
| Pattern Sequence | Red, Blue, Red, Blue | Blue, Blue, Red, Red |

Templates are initializers of canonical objects and activity configuration, never distinct validators. Use real editable objects, not hardcoded example screenshots. For repeated red circles each instance has an independent stable ID. Equivalence must be explicitly configured rather than inferred from pixels or identical labels. For sentence formation, accepted alternatives must use the same object IDs (capitalization is a presentation choice; no extra or missing word is implicitly accepted). The original example of alternate sentence wording must not be implemented as a sequence of different lengths without an explicit separate word-bank feature. Numeric and alphabetical presets are authoring assistants only: the teacher reviews and saves an actual order. Do not run automatic semantic inference on images, sizes or stories.

## 3. Workspace and creator workflow

```text
┌────────────────── Canopy Studio ─────── Scene | Design ────────────┐
│ Rail │ Arrange in Order           │ Canvas                         │
│      │ Items [1][2][3][4][5]      │ Arrange smallest to largest   │
│      │ Correct [1][2][3][4][5]    │ [3] [5] [1] [4] [2]           │
│      │ Edit sequence on canvas   │ #1  #2  #3  #4  #5             │
│      │ Initial [Random][Custom]  │ [Check Order]                  │
│      │ Layout [↔][↕][Custom]     │ [Test Interaction]             │
│      │ Insert | Swap             ├────────────────────────────────┤
│      │ Shuffle ✓ Snap ✓          │ Before | Reordering | Partial  │
│      │ Partial ✓ Lock correct ○  │ Correct | Incorrect | Completed│
│      │ Instant | On Submit      ├────────────────────────────────┤
│      │ Advanced ▸                │ V1 Numbers | I1 Order | A1 Voice│
└───────────────────────────────────────────────────────────────────┘
```

Use the existing left rail: Scenes, Layers, Assets, Activities, Data, Properties, Mapping. Default contextual panel 320px, range 280–420px; 52px rail. Main canvas and bottom timeline share remaining width; Interaction States strip appears only for selected activity. Design Mode edits artwork, never answer order. No extra right panel.

Creation steps: (1) choose Arrange in Order template or Create from Selection; (2) pick sortable objects on canvas or layer list; (3) enter Correct Sequence editing, arrange items and use Save Current Arrangement; (4) configure initial arrangement with Random, Custom or Reversed, and preview; (5) choose layout and reordering; (6) configure validation, completion and feedback; (7) Test Interaction in fresh isolated runtime. Save activity plus I-track clip as one undoable transaction. Cancel setup discards draft and does not create dangling objects. Correct Sequence editing must not unexpectedly overwrite base transforms; show temporary slot projection and commit sequence explicitly. If the teacher wants to permanently apply positions to the authored artwork, expose a distinct undoable Apply Layout command. Correct and initial arrangements are separately labeled views with separate drafts. Switching view must not save one as the other. Role overlay numbers, guides and answer-key hints are editor-only; learner position indicators are independently configured.

## 4. Visual-first properties

Follow 05/09: workspace #14141C, panel #1C1C26, elevated #242430, border #343440, accent #8B7CF6, selection #B6A5FF, primary text #F2F2F5, muted #9B9BAA; Inter; 12–13px labels, 13–14px section titles, 28–32px controls and 4/8/12/16 spacing. Target 1920×1080 and 2560×1600, minimum 1024 desktop. Reuse PropertySection, ThumbnailPicker, CanvasPicker, IconGroup, ActionCard, AddActionMenu, numeric scrubber and common timing controls. No long forms. Keep optional settings collapsed, show dependent controls only, and use visual arrangement previews.

| Section | Control | Behaviour |
|---|---|---|
| Sortable Items | Thumbnail chips, + pick | Existing object references; remove role only |
| Correct Sequence | Reorder thumbnails / Edit on Canvas | Numbered positions; save explicitly |
| Initial Arrangement | Random / Custom / Reversed | Try Shuffle, custom editor |
| Arrangement | Horizontal / Vertical / Custom cards | Direction, spacing, alignment when relevant |
| Reorder Method | Insert / Swap visual cards | Animated example or static comparison |
| Shuffle Items | Toggle | Advanced timing and avoid-correct |
| Snap Position | Toggle | Advanced method and tolerance |
| Partial Correctness | Toggle | Feedback style, count, lock |
| Validation | Instant / On Submit | Submit object picker if manual |
| Completion | Compact select | Default full correct sequence |
| Feedback | State strip and + Action | Shared canonical rules |
| Advanced | Collapsible | Fixed items, equivalence, alternatives, retry, timers |

Use one contextual inspector for item/slot/activity selection, with breadcrumb back to the activity. Show number of assigned items, fixed count and configuration warnings. The selected item's floating toolbar contains Sortable, Set Position, Fixed, Action, More; toolbar must have keyboard equivalents. A group is one item and retains its children layout. Selecting group and descendant as separate sortable items is invalid unless explicitly ungrouped. Do not silently delete an object when removing it from activity. All role edits are commands; transient selection and expanded sections are session state.

## 5. Sortable items and answer sequences

Supported objects: numbers, words, images, shapes, characters, groups. Stable scene ObjectId is identity; text/name/asset ID is not. Item properties: object reference, sortable enabled, correct position (derived from primary answer), initial position (derived from initial order), fixed position, drag handle (whole object or dedicated handle), contextual actions. Fixed items remain in `itemIds` and count toward validation. An item removed from sortable membership is no longer in permutation; removal must update every accepted sequence, initial order and slot references in one transaction or require explicit repair. Differentiate fixed items from globally locked authored objects and runtime validated locks. Fixed means immovable from activation; lock correct position applies only after validation. Do not use global scene editor lock as learner eligibility.

Manual primary sequence is mandatory and must be a permutation of item IDs. Supported presets: Manual, Ascending, Descending, Alphabetical A–Z, Alphabetical Z–A. Numeric presets use explicit finite authored numeric metadata, not parse arbitrary names; ties keep stable creator order unless equivalence explicitly enabled. Alphabetical presets use explicit text sort keys and locale, with deterministic tie-breaker and reviewed preview. Store resulting IDs, not a comparator that reruns on the student device. Unsupported item types disable the preset with explanation. Optional accepted sequences are distinct permutations of the same IDs; duplicates after equivalence normalization can be collapsed with a warning. Alternative sequences preserve fixed positions. Equivalence groups are disjoint ID sets selected by the creator, usually identical-value objects. Do not infer equivalence from shared asset; two cards can have identical art but different meaning. Fixed IDs remain identity-specific even within equivalent groups. If a fixed item occupies a required position, only accepted answers compatible with that position are eligible. Prefer validate all accepted sequences at authoring time and reject incompatible sequences rather than silently discard them at runtime.

## 6. Arrangement and slot model

Horizontal, Vertical, Custom. Direction options left-to-right, right-to-left, top-to-bottom, bottom-to-top appropriate to layout. Item spacing logical pixels, equal size toggle, alignment Start/Center/End, position indicators Numbers/Letters/None, movement direction Automatic/Free. Custom slots drawn or assigned on canvas with explicit semantic order: do not infer order from arbitrary screen coordinates. Support life-cycle diagrams or winding paths with clear position markers. Horizontal/vertical derive stable slot positions from layout settings and authored bounds; fit and alignment should preserve intrinsic aspect ratio unless the teacher explicitly changes artwork. Equal Item Size changes layout presentation, not library geometry. Custom slots may refer to existing scene objects or explicit logical positions (schema extension); never use an invisible second source of slot ordering. Slot decorations are not necessarily sortable items. A unique logical slot is required per item for baseline full-permutation tasks; reject duplicate slot IDs or mismatched counts. Every slot has an anchor, hit region and ordinal; slot IDs may remain stable across layout edits. Project coordinates independent of device zoom and CSS pixels. Compute world matrices using shared canvas geometry, including groups and responsive viewport conversion. Use current runtime positions from slot projection, not mutated authored object transforms. If snap disabled, preserve a logical slot and optionally bounded visual offset; no free-floating unordered items. A layout edit changes visual placement only and cannot silently change academic correctness.

## 7. Insert, Swap and input methods

Insert shifts intervening movable items; Swap exchanges two occupied positions. Source recommends Insert for horizontal/vertical, Swap for custom fixed slots. Input methods Drag, Tap two items, Direction arrows; accessible alternatives are always available unless a legitimate interaction-specific reason prevents them. Propose default Both drag and tap plus keyboard reorder, Smooth transition, allow undo optional. Each committed reorder is one atomic permutation update. A hover, pointer move, no-op drop, cancelled drag and invalid drop are not successful reorders. Do not count them as attempts. Use the shared pointer capture and coordinate adapters; isolate authoring input from learner input. On pickup capture item ID, source logical slot, activation token and response revision. On release resolve destination and validate membership, active phase, revision, lock and bounds. Ignore stale callbacks. No DOM-index answer keys. Keyboard: Tab focus items, Space/Enter pick, arrows choose logical slot, Enter commit, Escape cancel; announce item and destination. Tap-to-reorder selects source then destination; tapping source again cancels. Provide clear on-screen move controls where drag precision is difficult. Do not hijack normal scrolling until drag threshold passed. Support touch and pointercancel; handle lost capture, window blur, navigation and activity reset. One active reorder per activity baseline; reject competing second touch safely.

Proposed fixed/locked insertion semantics: build ordered list of unlocked slot indices; insert by source and destination rank within that list, leaving fixed and validated locked slots unchanged. This permits moving across an immovable slot without shifting its occupant. Swap requires both endpoints movable. Highlight only valid destinations; no silent nearest substitution for locked destination. This is an explicit engineering choice requiring creator-facing tooltip. If future design instead treats locked positions as segment barriers, introduce separate policy and feasibility checks; do not mix algorithms. Snap animation is presentation after commit, not a delayed mutation. Allow undo only if configured and active; store bounded runtime response history (not editor history). An undo that changes locked positions is rejected unless policy explicitly unlocks them; reward receipts are never undone automatically. Retry/reset clear obsolete history. In assessment mode undo never reveals unvalidated correctness.

## 8. Initial arrangement and shuffle

Initial modes Random, Custom, Reversed; Shuffle Items toggle and timing Activity Start / Retry. Preserve fixed positions always, correct sequence always unchanged, avoid already-correct start on by default. Custom initial order is separately stored permutation. When shuffle disabled, use authored custom arrangement if present, otherwise explicit derived authored slot order; avoid ambiguity by showing exact effective order. Reversed reverses only movable positions. Random uses seeded Fisher–Yates on movable IDs, deterministic for a session activation/attempt seed. Try Shuffle is editor-only preview using separate seed and cannot alter authored answer or student runtime. On retry shuffle only when configured; resolve conflict with Keep Current/Keep Correct explicitly: Keep Current means no shuffle; Keep Correct shuffles only unlocked positions if selected; Reset uses initial order or new shuffle. Never move fixed items. Prevent accidentally correct start with bounded retries, then deterministic search for a single movable transposition invalidating all accepted answers; if no such candidate found, report limitation rather than claim impossibility (multiple alternatives may require broader search). Validate feasibility for small cases by enumerating equivalence-normalized permutations with budget; distinguish proved impossible from search limit. If every reachable arrangement is accepted, warn; teacher may allow deliberate correct start and submit, choose different items or disable shuffle. Do not award score automatically from shuffle. Proposed correct-start policy: manual submission remains available; for instant mode require explicit Check/Continue if already solved at activation, or block publishing until meaningful task configured. No hidden reward triggered by editor preview.

## 9. Snap and drag presentation

Source snap options Automatic, Nearest Slot, Valid Slot Only; alignment Center/Custom anchor; transition Instant/Smooth; tolerance Strict/Normal/Flexible; invalid release restores prior placement; preview Highlight/Insertion line/Placeholder. Snap is geometric, not academic correctness. Auto derives slot from insertion boundary or hit region; Nearest chooses nearest eligible anchor within configured tolerance; Valid Slot Only requires hit region. Deterministic ties break by ordinal then stable slot ID. Proposed tolerances relative to slot size (strict 0.15, normal 0.35, flexible 0.60 of minimum dimension beyond bounds) with finite clamped values; calibrate UX before production. Do not accept far-away arbitrary drop. Visual snap disabled still commits logical slot and keeps optional visual offset bounded; reset restores slot center. Drag appearance Normal/Lift/Ghost; insertion line, target highlight and placeholder are overlays. Source examples use scale 110% and movement sound; shared action rules may add these effects, but core feedback never depends on optional effects. Drag overlay must not hide focus or steal hit targets. Smooth reorder animation uses derived transforms from previous to committed order, respects reduced-motion preference, cancels superseded transitions and never changes the answer. Handle resize, zoom, orientation and scroll during drag by recomputing geometry or cancelling safely. Fixed and locked positions display different lock reasons. No color-only correctness indicator; add icon/text or accessible description.

## 10. Validation, partial correctness and alternatives

Use the shared validator result (`correct`, `incorrect`, `partial`, `ungraded`) and submission lifecycle. Instant validates after a committed meaningful reorder, not on pointer movement or animation frames. On Submit validates the current order only after explicit submit; no correct-position marks, score, lock or correctness-derived accessibility labels before submission. Student can inspect logical ordinal indicators without seeing the answer key. For an exact answer, compare the current normalized identity at each position against a single accepted sequence. For alternatives, evaluate each accepted sequence independently; never merge per-position matches across alternatives to claim a correct result. Select an exact match first; otherwise choose highest matched count, tie-break by primary then authored alternative order. When fixed IDs or validated locks exist, consider only answers compatible with them. Validate item set before comparison; malformed response is a recoverable runtime error, not an incorrect student answer. Show correct/incorrect item sets from the same chosen candidate. Equivalent IDs use a canonical group token, except fixed identities remain exact. A correctly ordered array may differ in literal IDs where equivalence is explicitly allowed. Count = number of matching positions; percentage = count / total * 100, displayed with chosen rounding but threshold checked using unrounded count. Include fixed positions in denominator and make that clear; no automatic rewards for fixed answers. Empty list is invalid authoring. If partial feedback disabled, incomplete result is incorrect, although internal metrics may remain available under explicit assessment policy. Partial correctness does not award points by itself.

Source offers advanced relative-order grading. Proposed optional extension: compute longest common subsequence of normalized learner and each accepted sequence; divide LCS length by N for a separate relative-order score. Do not label this metric Correct Position Count. Exact positional matches and relative metric must be separately identified, with different feedback. Correct still requires full equivalence-normalized sequence match; a threshold may complete partially. Relative feedback should default to count-only, no lock based on LCS. Explain ambiguous alignments and repeated equivalent items; use stable deterministic tie-break if reconstructing LCS. For normal children’s tasks prefer Exact Position and omit advanced control until implemented. Do not introduce quadratic evaluation in pointermove; validation only on commit or submit. Limit max item count and alternatives based on performance profiling, not fixed undocumented magic numbers.

## 11. Lock correct positions and validation controls

Fixed positions are immutable from start; validated correct positions are runtime locks, not authored transforms. Lock Correct Positions default off; enable for practice if partial correctness enabled. In manual assessment it only applies after validated submission and subsequent retry. With multiple accepted sequences, proposed safe policy is to lock positions matching a chosen candidate only if at least one compatible complete answer remains reachable; alternatively restrict to positions shared by all eligible candidates. Baseline exact single sequence safely locks each exact match. When using equivalence, a lock protects actual item ID at slot, not just value. Never create a lock from an unvalidated hover. Validate possible completion using current fixed/locked state and allowed reorder semantics. Keep Correct retry retains locks; Keep Current retains order and explicit lock policy; Reset removes validated locks and restores fixed locks only. Expose locks and reason in accessible labels, show remaining movable count, allow teacher to configure alternative feedback when no movable incorrect item exists.

Submission modes use ActivityBase.submission instant/manual. Manual button Built-in or Existing canvas object, label Check Order/Submit/Custom, enabled Always during active activity or All Items Placed (for baseline all slots occupied this is equivalent; do not add redundant setting without empty-slot extension). Disable during validation/feedback and after completion; Hide After Completion optional visual action, not a second logical flag. Button actions via shared appearance/audio rules. Submit object must not also be reorderable; conflicts diagnosed. Instant mode default for simple practice; manual for assessment. An attempt is a committed validation transaction, per 22, not a drag movement; Reorder Count increments once per successful permutation change. Distinct event IDs, activity activation ID and response revision prevent double submission. Repeated unchanged submission after retry should be blocked or explicitly counted according to shared retry policy; never award duplicate points. Feedback styles Highlight / Icons / Count Only, show correct count and percentage independently. If style is Count Only, suppress per-item correctness hints in visuals and accessible descriptions. Disabled partial feedback cannot silently activate lock correct.

## 12. Canonical TypeScript contracts and migration

The existing 03 baseline is:

```ts
interface ArrangeOrderConfig {
  itemIds: ObjectId[];
  correctOrder: ObjectId[];
  slotIds?: ObjectId[];
  orientation: 'horizontal' | 'vertical';
  shuffle: boolean;
  snap: boolean;
  partialCorrectness: boolean;
}
```

Do not replace existing persisted model with an unrelated feature-specific schema. The following is a proposed extension, requiring versioned migration and validation. Names may be adapted to repository conventions after audit. Use existing branded IDs and ranges, not raw index keys for references.

```ts
type OrderLayout =
  | { kind: 'horizontal' | 'vertical'; reverse: boolean; spacing: number;
      equalSize: boolean; alignment: 'start' | 'center' | 'end' }
  | { kind: 'custom'; slots: OrderSlot[] };
type OrderSlot = { id: string; anchor: Point; hitSize: Size; objectId?: ObjectId };
type OrderRole = { objectId: ObjectId; fixedSlotId?: string;
  handle: 'whole' | 'handle'; numericValue?: number; sortText?: string };
type InitialOrder = { kind: 'random' } | { kind: 'reversed' }
  | { kind: 'custom'; ids: ObjectId[] };
interface ArrangeOrderExtensions {
  alternativeOrders: ObjectId[][];
  equivalentGroups: ObjectId[][];
  roles: OrderRole[];
  layout: OrderLayout;
  initial: InitialOrder;
  reorder: 'insert' | 'swap';
  input: 'drag' | 'tap' | 'both';
  positionIndicators: 'numbers' | 'letters' | 'none';
  movement: 'automatic' | 'free';
  allowUndo: boolean;
  shuffleOnRetry: boolean;
  avoidCorrectStart: boolean;
  snapMethod: 'auto' | 'nearest' | 'validSlot';
  snapTolerance: 'strict' | 'normal' | 'flexible';
  transition: 'instant' | 'smooth';
  dragAppearance: 'normal' | 'lift' | 'ghost';
  partialMethod: 'exactPosition' | 'relativeOrder';
  feedbackStyle: 'highlight' | 'icons' | 'countOnly';
  showCorrectCount: boolean;
  showCorrectPercentage: boolean;
  lockCorrect: boolean;
  retryArrangement: 'keepCurrent' | 'keepCorrect' | 'reset';
}
interface OrderResponse {
  kind: 'arrangeOrder';
  currentOrder: ObjectId[];
  initialOrder: ObjectId[];
  lockedSlots: Record<string, ObjectId>;
  revision: number;
  reorderCount: number;
  lastValidation?: OrderValidation;
}
interface OrderValidation {
  candidateIndex: number;
  exact: boolean;
  correctIds: ObjectId[];
  incorrectIds: ObjectId[];
  correctPositionCount: number;
  total: number;
  relativeCount?: number;
  responseRevision: number;
}
```

These are conceptual types, not ready-to-import repo code. `itemIds` remains membership source, `roles` references membership and cannot redefine it. `layout` replaces orientation and custom-slot metadata only via explicit migration; do not keep writable duplicate orientation. `initial` supersedes effective shuffle selection once migration is agreed; old shuffle flag maps to random/custom and derived view. Existing optional slot IDs need preserved references and derived stable logical slots; migration must not invent positions if existing layout cannot be recovered. `snap` and `partialCorrectness` remain baseline enable flags with dependent extensions. Fixed slot ID must resolve; generated slot identity stable across reload/reorder. `currentOrder` is canonical student response; item positions derived from slots. `lockedSlots` stores lock constraints, not a second answer sequence. Activation, attempts, completion and barrier remain common session fields, not copied into OrderResponse. Proposed completion threshold uses explicit new CompletionPolicy variant `{kind:'requiredCorrectness', metric:'exactPosition'|'relativeOrder', minimumCount:number}` or compatible typed condition against built-in count; do not store both. Advanced equivalent groups, relative grading and custom slots need tests and migration before enabling UI. Existing data without these fields retains baseline exact semantics.

## 13. Pure engine algorithms and invariants

All reducers are pure, immutable, deterministic, independently tested. Use shared validation and error types; do not call audio, DOM or global store from reducer. Example algorithm, simplified from proposed policy:

```ts
function reorder<T>(order: readonly T[], from: number, to: number,
  locked: ReadonlySet<number>, method: 'insert' | 'swap'): T[] | null {
  const n = order.length;
  if (!Number.isInteger(from) || !Number.isInteger(to) ||
      from < 0 || to < 0 || from >= n || to >= n || from === to ||
      locked.has(from) || locked.has(to)) return null;
  const result = [...order];
  if (method === 'swap') {
    [result[from], result[to]] = [result[to], result[from]];
  } else {
    const movable = order.map((_, i) => i).filter(i => !locked.has(i));
    const values = movable.map(i => order[i]);
    const [item] = values.splice(movable.indexOf(from), 1);
    values.splice(movable.indexOf(to), 0, item);
    movable.forEach((slot, i) => { result[slot] = values[i]; });
  }
  return result;
}
```

Production adapter first checks stable source ID and revision, derives `from` from current order, and validates target slot ID before calling. Array indexes are ephemeral derived positions. Invariants: permutation length and multiset unchanged, every locked slot unchanged, no mutation to input array, one successful commit increments revision and reorder count once. For full validation normalize groups via a prebuilt lookup; compare all eligible candidates in O(N × K) with K accepted sequences. Candidate tie-break stable. For feasibility, because Insert and Swap allow arbitrary permutation of unlocked positions, a full answer is reachable if its fixed/locked identities match and remaining item multiset is compatible under equivalence. If input policy or custom constraints restrict transitions, reevaluate reachability using appropriate algorithm; no blanket guarantee. Use seeded shuffle and deterministic tests for ties, alternatives, duplicates, boundaries. Reject unsafe model instead of looping indefinitely. Avoid repeated array rebuilding during hover; compute slot preview only. Large layout may require virtualization for editor thumbnail list, never omit active learner items needed to solve task. Keep runtime geometry cache separate from persisted response.

## 14. Shared events, Interaction States and action targets

Source states: Before, Reordering, Partial, Correct, Incorrect, Hint, Completed. Show Partial only when enabled, Hint only when configured. Before projects activityActivated; graded states filter validationResult; Completed projects activityCompleted; Hint projects hintRequested. Reordering requires a typed extension (e.g. reorderStarted and reorderCommitted); use separate semantic events, not a continuously dispatched pointerMove event. Proposed `order.reorderCommitted` payload: activity ID, activation ID, attempt ID, event ID, moved item ID, from slot, to slot, shifted item IDs, current order revision. `order.reorderCancelled` optional visual cleanup event, no grading. Validate payload against activity membership. State preview uses isolated visual snapshot; never increment real variables, navigate or trigger microphone/audio autoplay merely by clicking storyboard card. Actual Test Interaction uses fresh runtime and event dispatcher. No separate arrays of actions on order or item records. Item actions use filtered canonical rules with object IDs.

Dynamic targets from source: Moving Item, Moved Item, Destination Position, Shifted Items, Correct Items, Incorrect Items, Unlocked Items, All Sortable Items, Another Object. Registry validates target compatibility and source event availability. Snapshot stable item IDs at event dispatch; do not reevaluate target after a later reorder unless rule explicitly references live data. Destination Position may be slot visual overlay, not an actual ObjectId; only object-target actions can address an existing slot decoration, otherwise implement dedicated slot-feedback adapter. Missing target yields authoring diagnostic rather than arbitrary fallback. Moving Item scale and drag lift are temporary additive offsets, not persistent transforms; cancel on pointer release/reset/navigation. On Reorder: optional scale 110%, movement sound, slot highlight. Partial: highlight correct items, shake incorrect, show count, optional voice. Correct: clap character, show reward, play sound, modify score. Incorrect: gentle feedback, hint, reset or retry. Completed: required actions settle then release barrier. Sequence/parallel execution from 16. Do not replay event effects during seeking or after stale async callbacks. Avoid attaching identical reward in Correct and Completed unless explicitly distinct intention.

## 15. Data and scoring integration

Use existing project variables and activity-derived built-ins. Source requires Current Sequence, Total Sortable Items, Correct Position Count, Incorrect Position Count, Correct Items, Incorrect Items, Reorder Count, Attempt Count, Sequence Correct, Sequence Progress, Activity Completed. Existing shared attempt/completed fields stay canonical. Sequence and item collections are read-only snapshots with stable IDs; display labels are derived. These specialized built-ins require typed registry additions in 20. For manual assessment, correctness values before validation are unavailable (not false or zero); after editing, previous validation result is stale and should be labeled/hidden unless teacher explicitly wants last-submission metrics. ReorderCount independent of attempts; initial shuffle and reset do not count. Progress binds to exact-position percentage or explicitly selected relative metric; avoid duplicate writable progress variable. Display actual live result only according to grading visibility settings. Score Card is ordinary dynamic display and may be shown anywhere on canvas.

Example: project Score=30. Correct full sequence rule increases Score by 20, once per activity activation → 50. Reward receipt uses canonical rule ID, activation ID and configured frequency. For partial points, five positions, three correct, two points each = six. Assessment award once at final submission, including partial only if teacher intentionally chooses that policy. Practice use an activity-local `OrderPoints` Set to computed result rather than increment every reorder; project score receives final award once. Never reward repeatedly by moving an item away and back, repeated submit, undo, shuffle, retry or seeking. If dynamic multiply operands are not supported by 20, add validated typed derived expression or explicit points mapping; no arbitrary JavaScript evaluation. Do not treat fixed given answers as earned points unless creator explicitly chooses denominator/reward policy. Score reset default preserve project value; explicit Reset Variable action needed for other policy. Project score, activity reward receipts and student response are session state, not autosaved authoring project.

## 16. Retry, reset, completion and failure paths

Source retry controls: allowed toggle, unlimited/custom attempt limit, Keep Current/Keep Correct/Reset, Shuffle on Retry, preserve score/explicit reset, optional replay instructions; when attempts exhausted show answer/explanation/complete/navigate. Default keep current, retry allowed, unlimited. Use shared lifecycle and barrier; no direct mutation of flags by inspector or action UI. Retry cancels outstanding drag and feedback, obtains new attempt ID, restores configured selection, clears stale validation and reopens input after required feedback. Keep Correct retains validated locks and fixes rest; Reset restores activation initial arrangement and fixed constraints, then optional shuffle per explicit policy. Reset activity restores response and reorder count according to shared reset scope, clears temporary positions and local history; attempts/reward receipts follow 22, not silently wiped to farm rewards. Full lesson restart creates fresh session. If attempts exhausted and completion demands correct answer, teacher must choose deterministic failure path; never leave blocking scene indefinitely. Show answer can be explicit reveal state with no auto reward. Explanation remains optional, allow accessible Continue. Navigation only via canonical actions after barrier policy, and old callbacks cannot resume previous scene.

Completion modes: Full Correct Sequence (default), Answer Submitted, Required Correctness (count/accuracy threshold), Continue Button, Custom Condition. In threshold mode use validated unrounded metric, do not emit Correct event for partial completion. Answer Submitted may complete incorrect or partial; no automatic success reward. Continue button available according to teacher's policy; if intended after validation, enforce explicit eligibility. Conditions use shared Data Engine read-only built-ins with event evaluation and bounded cycle protection. Wait for Feedback default on, after completion Resume Scene unless explicit navigation. Completion emitted once per activation, not once per item. A partial result can either leave activity active or enter feedback and retry, depending on configuration; never confuse partial metric with final completion. Timeout uses shared timer controller, explicit outcome rule, not derived from clip length.

## 17. Timeline, rendering and runtime ownership

The existing I-track activity clip owns activation window. Scene has normal V and A tracks; sortable items remain existing visual instances. Example numbers appear at 3s, activity activates at 5s, scene pauses at 5s, student rearranges for arbitrary wall-clock time, submits, feedback settles, then scene resumes at 5s. No fixed response duration implied by authored clip. Feedback animation uses feedback clock; timeline audio pauses by default per 19; event audio can run while blocked. Nonblocking activity remains eligible during declared window and must cancel safely at window exit. Check that sortable items and required submit controls are visible/live at activation; authored motion driving same position channel conflicts with learner arrangement. Proposed policy: activity placement override owns primary position while active; temporary motion overlays still compose; diagnose scheduled translation during active window, require explicit designer choice. Do not alter authored motion clips, base artwork, shared assets or project state. At completion choose explicit presentation policy (hold runtime arrangement until scene end, or restore authored positions at handoff); proposed default hold until next scene or configured reset, with warning if later timeline motion depends on authored starting transform. Implement through shared channel resolver, not permanent geometry writes. Seeking reconstructs authored visuals only, never simulates arbitrary learner moves or awards; interactive test checkpoint restoration is separate. On scene change, reset, preview exit or generation change dispose input listeners, animation and runtime order. Export interactive runtime uses same engine; linear video requires declared representative path or explicit omission policy, not fabricated student responses.

## 18. Persistence, editing commands and diagnostics

Commands: CreateArrangeOrderActivity, SetSortableItems, SetCorrectOrder, AddAlternativeOrder, RemoveAlternativeOrder, SetEquivalentGroup, SetInitialOrder, SetLayout, AssignCustomSlot, SetFixedPosition, SetReorderMethod, SetSnapOptions, SetValidationOptions, SetRetryPolicy, AddEventRule and DeleteActivity. All commands use the shared history and repository; no standalone order database. Transaction validates references and writes one project revision. Pointer hover and Test state never create undo entries. In editor reorder of answer thumbnail strip is a draft until committed; authored change is a single history entry. Undo and redo restore exact IDs and slot mappings; revision race handling and autosave follow 04. Reload preserves authored answer, initial arrangement, configuration, clip and rules; it starts new preview session unless explicit student-session persistence exists. Duplicate activity must remap selected object references if cloning scene objects, create fresh activity and rule IDs, preserve canonical memberships and preserve shared assets. Delete role or scene object checks every accepted answer, slot, equivalent group, fixed assignment and event target. Show reference locations and repair options. Never silently change expected sequence after deleting an object. Warn when membership changes require updating answer and initial permutation. Incomplete drafts may be saved only if explicitly marked invalid and blocked from publishing. Do not automatically infer missing answers by sorting object names.

Diagnostics severity: Error for missing item/slot, duplicate IDs, nonpermutation answer, incompatible fixed constraint, illegal overlap of group and descendant, unsatisfied required threshold, invalid submit object, no resolvable failure path for blocking activity; Warning for already-correct start, all-equivalent items, layout overlap, hidden required object, unimplemented advanced extension, scheduled position conflict, partial score duplication; Info for unnecessary manual submit enable condition or a disabled optional setting. A warning must link to exact property or canvas selection. Impossible tasks block publish; uncertain feasibility remains a diagnostic rather than a false claim of proof. Save incomplete draft with recoverable issues. Validate at authoring command, compiler and runtime boundary; runtime must not crash on old corrupted data. Import/migration tests preserve stable IDs; use versioned schema migrations, report unsupported extension and never silently drop authored data.

## 19. Component and implementation architecture

Suggested file placement consistent with 02 and 22; adapt actual names only after repository audit.

```text
src/features/activities/arrange-order/
  ArrangeOrderInspector.tsx
  SortableItemPicker.tsx
  SequenceEditor.tsx
  InitialOrderPreview.tsx
  ArrangementPresetCards.tsx
  ReorderMethodCards.tsx
  OrderItemInspector.tsx
  OrderSlotInspector.tsx
  PartialCorrectnessControls.tsx
  ArrangeOrderInspector.scss
  authoringCommands.ts
  editorSelectors.ts
src/engines/interaction/arrange-order/
  config.ts
  validateConfig.ts
  reducer.ts
  reorder.ts
  shuffle.ts
  validateOrder.ts
  feasibility.ts
  runtimeSelectors.ts
  events.ts
src/adapters/rendering/interaction/
  OrderSlotOverlay.tsx
  OrderInputAdapter.ts
  OrderPresentation.ts
src/registries/
  activityRuntimeRegistry.ts
  activityInspectorRegistry.ts
```

Keep runtime registry pure and independent of React; separate UI registration. Register a single arrangeOrder handler: initialize from compiled config and seed, reduce typed pickup/reorder/undo/submit inputs, validate response, derive progress, reset/cancel, enumerate references. Shared interaction engine controls activation, attempt IDs, rule dispatch, completion and feedback barriers. Adapter supplies geometry, focus, keyboard/pointer capture and presentation; no grading inside components. Use shared stores/selectors, stable IDs and memoized derived geometry. Existing dnd-kit may help editor thumbnail list, but avoid depending on DOM drag semantics for scene-rendered canvas objects. Reuse coordinate adapters from 11/25. BEM names e.g. `.arrange-order-inspector__sequence`, `.arrange-order-inspector__item--fixed`, `.order-slot-overlay__indicator--active`, `.order-slot-overlay__item--correct`. SCSS styles use design tokens, logical spacing and visible focus. Use renderer transforms or SVG attributes for dynamic geometry, not inline application styling. No separate library duplicate for same control. Storybook fixtures: default horizontal, vertical, custom slots, fixed items, alternative sequence, equivalent pattern, manual assessment, partial feedback, invalid config and reduced motion. Mock repository returns typed fixture data; actual user edits persist locally. Never fake saved state or represent UI-only demo as completed runtime.

Accessibility and responsiveness: desktop authoring minimum 1024; learner canvas adapts to viewport without shrinking interaction targets excessively. Provide accessible semantic controls representing every active item and destination, label e.g. 'Apple, position 3 of 5, movable'; do not leak correct answer before validation. For keyboard pickup announce 'Picked Apple; choose destination'; commit announces moved item and new position; invalid drop announces reason; count-only feedback does not announce per-item answers. Support mouse, touch, keyboard and tap-to-reorder. Use text/icons in addition to color. Avoid rapid flashing and excessive sound; reduced motion disables visual travel while preserving logical ordering. Audio instructions have text alternative. Focus stays on moved item across reorder by stable ID; after completion focus Continue or completion summary. No child-facing debugging logs or teacher answer keys. Test Tamil text and other Unicode input as display content without relying on glyph width as sort metadata.

## 20. Worked scenarios and fixture contracts

**Practice — ascending numbers:** items n1..n5, correct order [n1,n2,n3,n4,n5], initial [n3,n5,n1,n4,n2], horizontal, Insert, snap on, instant, partial enabled, no lock, full correct completion. Move n1 from third to first → [n1,n3,n5,n4,n2]; count 2 (positions 1 and 4); moving n2 to second → [n1,n2,n3,n5,n4]; count 3; move n4 to fourth → fully correct. Correct event adds 20 to Score once and plays celebration. No score at partial unless configured. On each commit update current order and reorder count; validation and event dispatch use same response revision. After required feedback, continue timeline.

**Assessment — daily routine:** three image cards, vertical, explicit authored initial order, On Submit, partial metrics internal until submission, no lock, one attempt, Answer Submitted completion. Learner changes order repeatedly with no grading cues. Submit takes immutable snapshot and returns correct or incorrect. Completion occurs regardless of result; configured explanation and navigation run once. Teacher may award partial at final submission using validated metric. Score does not depend on drag path.

**Fixed clues:** [1,4,3,2,5], fixed first and last, custom slots, Swap. Student cannot move 1 or 5 or swap another item into those slots. Correct [1,2,3,4,5] reachable by swapping middle positions. If using Insert with internal fixed clue at position 3, move across it by reordering unlocked slots only. Verify that fixed slot occupant remains same after every transition, including undo, shuffle and reset.

**Pattern:** redA, blueA, redB, blueB. Two explicit equivalence groups [redA,redB], [blueA,blueB]. Expected red-blue-red-blue, accepts [redB,blueA,redA,blueB]. All object IDs still appear exactly once. A response red-red-blue-blue is partial, not exact. If redA is fixed first, redB cannot replace it. Shuffle avoids every accepted normalized arrangement where possible.

**Sentence alternatives:** same five token IDs `I`, `like`, `apples`, `today`, punctuation token if required. Primary 'I like apples today' and alternative 'Today I like apples' are equivalent academic alternatives only if same underlying IDs (four words in this example; optional punctuation must be handled consistently). Capitalization may depend on slot presentation if explicitly configured; never change source text or IDs automatically. Example corrected from source's illustrative capitalization difference. Test that a hybrid arrangement matching different candidates at different positions is not accepted. Teacher reviews both sequences in editor.

## 21. Implementation stages and acceptance tests

Stage A: audit repository and actual activity contracts; map existing models, event types, command APIs and renderer coordinates; record migration plan. Stage B: pure permutation, exact validation and baseline config tests. Stage C: authoring template, direct canvas assignment, correct and initial sequence editor, compact inspector, real persistence and undo. Stage D: shared runtime input, slot layout, Insert/Swap, snap, keyboard and touch. Stage E: feedback states, grading, score, completion and timeline integration. Stage F: advanced equivalence/alternatives, fixed positions, custom slots, lock and retry with explicit migrations; gated relative grading. Stage G: integrated browser regression, preview/player parity and export readiness. At each stage run existing project tests and type checking; don't mark complete merely because a screen renders. Stage advanced controls only after handler and schema implemented.

| ID | Acceptance / regression expectation |
|---|---|
| AO01 | All ten templates instantiate same arrangeOrder handler. |
| AO02 | Existing scene objects assigned by stable ID, not name. |
| AO03 | Group moves as one unit; overlapping group/child role rejected. |
| AO04 | Cancel setup leaves no activity, clip or dangling rules. |
| AO05 | Save Correct Sequence never overwrites initial order. |
| AO06 | Editing initial order never changes answer key. |
| AO07 | Numeric preset disabled for unsupported values. |
| AO08 | Alphabetical preset stores reviewed stable IDs. |
| AO09 | Duplicate membership and nonpermutation answer rejected. |
| AO10 | Every alternative contains same IDs exactly once. |
| AO11 | Equivalent groups disjoint; repeated visuals not auto-equivalent. |
| AO12 | Fixed assignments compatible with every accepted sequence. |
| AO13 | Custom slots explicit order independent of coordinates. |
| AO14 | Horizontal/vertical direction change affects layout only. |
| AO15 | Equal-size layout preserves source artwork. |
| AO16 | Insert shifts intervening unlocked slots correctly. |
| AO17 | Swap affects only two occupied positions. |
| AO18 | Internal fixed slot preserved when inserting across it. |
| AO19 | Locked endpoint rejects reorder. |
| AO20 | Same-slot release does not increment count. |
| AO21 | Invalid drop restores prior slot and no grading. |
| AO22 | Pointercancel and lost capture clear drag overlay. |
| AO23 | Keyboard and tap reorder equivalent to pointer. |
| AO24 | Stale revision/token cannot commit an old drag. |
| AO25 | Snap disabled still maintains logical order. |
| AO26 | Slot ties resolve deterministically. |
| AO27 | Zoom and viewport changes preserve hit geometry. |
| AO28 | Shuffle preserves item multiset and fixed positions. |
| AO29 | Seeded shuffle reproducible. |
| AO30 | Avoid-correct considers all accepted normalized sequences. |
| AO31 | All-fixed/all-equivalent task warns without infinite shuffle. |
| AO32 | Try Shuffle does not modify authored or runtime data. |
| AO33 | Instant validation only after committed reorder. |
| AO34 | Manual mode leaks no correctness before submit. |
| AO35 | Three exact positions out of five reports 60%. |
| AO36 | Alternative candidates evaluated independently. |
| AO37 | Equivalent identity permutations accepted when configured. |
| AO38 | Fixed identity remains exact under equivalence. |
| AO39 | Count-only feedback hides per-item hints. |
| AO40 | Partial disabled maps incomplete response to incorrect. |
| AO41 | Correct-position lock only after validation. |
| AO42 | Locks preserve at least one reachable answer. |
| AO43 | Undo never changes fixed or locked positions. |
| AO44 | Undo and re-reorder cannot farm points. |
| AO45 | Duplicate submit and pointer double input deduplicated. |
| AO46 | Full correct reward executes once per activation. |
| AO47 | Partial correctness has no implicit score mutation. |
| AO48 | Final partial award uses validated snapshot. |
| AO49 | Keep Current retry retains arrangement. |
| AO50 | Keep Correct preserves appropriate locks. |
| AO51 | Reset restores initial arrangement and fixed constraints. |
| AO52 | Retry shuffle obeys configured policy. |
| AO53 | Exhausted attempts has deterministic completion/continue path. |
| AO54 | Partial threshold completion does not emit false Correct event. |
| AO55 | Blocking activity pauses at I-clip activation. |
| AO56 | Feedback settles before required scene resumption. |
| AO57 | Nonblocking expiry cancels active reorder. |
| AO58 | Seek never submits or scores. |
| AO59 | Runtime layout never mutates authored transforms. |
| AO60 | Scene navigation cancels stale effects and input. |
| AO61 | Save/reload preserves answers, slots and rules. |
| AO62 | Editor undo/redo restores authored configuration. |
| AO63 | Object deletion diagnoses and repairs references atomically. |
| AO64 | Preview/player execute identical typed reducer/validator. |
| AO65 | Keyboard focus follows stable item identity. |
| AO66 | Reduced motion preserves functional ordering. |
| AO67 | Unsupported advanced config gated before publishing. |
| AO68 | Migration preserves baseline exact-order behaviour. |

Use Vitest for pure reducers and validation, property-based permutation tests where available, React Testing Library for visual controls, Playwright for full authoring/reload/preview/learner flows and accessibility checks. Add fixtures from section 20 and run previous activities to prevent regressions in shared drag or interaction engine. Test invalid and malformed inputs, limits, missing assets, cancelled feedback and project revision races. Performance acceptance: no grading on pointermove, no synchronous large geometry rebuild per pixel, no listener leakage across repeated previews, stable focus and responsive controls at minimum workspace width. Measure real repository performance before choosing hard limits.

## 22. Definition of done and source reconciliation

Deliver one integrated activity implementation, not an isolated demo. Creator can select actual objects, define correct and initial sequences, choose arrangement, insert/swap, snap, shuffle, validation, completion and feedback; save/reload, undo/redo and run Test Interaction. Learner can solve task using drag, tap or keyboard, with consistent feedback, retry, score and lesson continuation. All ten templates share handler. No persistent right panel or complex form-heavy configuration. Advanced features only visible when supported. Test runtime isolation and previous activity regressions. Record implementation status and tests actually run, not merely planned.

Source preserved: ten templates, three-step visual authoring, six sortable object types, manual/preset sequences, alternatives/equivalent items, layouts, insert/swap, shuffle/snap, reordering appearance, partial correctness versus scoring, locking, Instant/On Submit, seven storyboard states, dynamic action targets, built-ins, retries, five completion policies, timeline and mapping integration. Proposed engineering choices: movable-subsequence insertion across fixed slots, deterministic candidate selection, seed/tie handling, shuffle search budget, threshold precision, slot tolerance, event naming, fixed identity under equivalence, optional relative metric, held runtime placement after completion. Schema gaps: 03 baseline does not contain custom slot geometry, alternative orders, equivalence groups, fixed roles, detailed input/reorder settings, runtime locks, specialized data and events or advanced threshold completion; use explicit migrations/gating. The source's alternate sentence example is clarified to require the same item membership. The actual application repository was not inspected, modified or tested; the specification is a plan for Codex, not evidence of implementation.
