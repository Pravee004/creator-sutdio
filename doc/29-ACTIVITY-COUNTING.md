# Canopy Studio — 29: Counting Activity

**Status:** Implementation specification, not implemented code. **Dependencies:** 03, 04, 05, 07, 09, 11, 15, 16, 18, 19, 20, 21, 22, 23–28. **Source:** `Pasted markdown (13).md`, Counting Activity — Activity-Specific Properties & Visual Editing Architecture, sections 1–28. Preserve its eight templates, five principal method controls, weighted objects, target sources, displays and feedback. The earlier source's right-side inspector is superseded by the approved left-side workspace. New schemas, numeric bounds, algorithm choices, scheduling and tests below are proposed engineering decisions; inspect the actual repository before migration. The source itself describes several features as proposed extensions. Do not claim that they are already supported.

## 1. Objective and non-negotiable architecture

Build a quantity-focused educational activity for children. A creator chooses objects, a counting method and a target, then positions a counter on the canvas. The engine handles the internal quantity without requiring a manually configured variable increment on every apple. A score is independent: a child can count five apples and receive 50 points through explicitly authored reward rules. Tap All checks coverage; Counting additionally checks weighted numerical contribution, range and target. There are still only Scene and Design modes. Use one left contextual inspector, direct canvas assignment, shared Add Action, bottom Interaction States strip and existing Scene Timeline I track. Do not introduce a permanent right sidebar, separate counting timeline, programming blocks or five independent activity implementations.

## 2. Templates

| Source scenario | Prompt | Method | Suggested default |
|---|---|---|---|
| Tap to Count | Count five apples | tapUnique | automatic, one unit per object, unique IDs |
| Selective Counting | Count only apples | selectiveTap | eligible objects plus explicit distractor roles |
| Increment Counter | How many animals? | increment | +/- buttons, submit |
| Enter Quantity | How many stars? | input | integer field, submit |
| Select Quantity | How many flowers? | selectQuantity | numeric options, instant or submit |
| Collect Quantity | Put three apples in basket | collect | accepted occupancy, exact custom target |
| Count Repeated Events | Count bouncing ball | repeatedEvent | manual tally of observed events, submit |
| Skip Counting | Count in twos | tapUnique or increment | weighted groups or step 2, explicit target |

Templates initialize the same activity union. They are not separate engines. Changing a template after authoring previews differences, preserves compatible IDs and requires confirmation before dropping incompatible roles. Repeated Events is an educational learner tally, not an automatic answer inferred from animation frames. Skip Counting with three groups worth two has target six; do not multiply an object value of two by step two. An optional advanced automatic event tally must be explicitly selected and distinguished from learner assessment. Preserve original source distinction between Tap Objects, Increment, Number Input, Select Number and Collect in main method selector; Selective and Skip are configurations of those, and repeated events is a contextual method extension.

## 3. Creator workflow and workspace

The source's three setup steps are Select Countable Objects, Set Target Count and Add Counter Display. Expand into seven lightweight authoring operations: select objects, choose method, set target, configure counting behaviour, add display, configure feedback/data, test. Do not force a modal wizard for every edit. Template setup may offer an optional three-step guided flow and then reopen the same inspector. Canvas retains question, character, assets and learner controls. Rail Activities opens a library of templates; Properties displays selected activity or selected role. Mapping shows only advanced conditional flows. Timeline contains one activity clip, plus visual/audio clips as normal.

```text
Scene | Design                                      Preview Export
Rail    Left contextual panel       Canvas
        Counting · I1               Hen: Count the apples!
        Countable [apple x5]         apple   apple   apple
        Method [Tap Objects]         apple   apple
        Target [Auto] 5              Apples counted [0 / 5]
        Duplicate prevention [on]    (creator-only +1 role badges)
        Counter [Current / Target]
        Advanced >                  Before | Count | Duplicate | Completed
                                    V1 objects / I1 Counting / A1 voice
```

Use #14141C workspace, #1C1C26 panel, #242430 elevated cards, #343440 borders, #8B7CF6 accents, #B6A5FF selection, #F2F2F5 text, #9B9BAA secondary labels. 320px default left panel, 280–420 resizing, 52px rail, 12–13px labels, 28–32px editor inputs, clear visible focus. Student controls are larger than editor controls, sized to the displayed lesson and accessible via keyboard. Canvas role guides never leak to player. Floating toolbar offers Countable, Count Value, Action, More. Multi-selection applies role assignment in one undoable command; explicit role removal does not delete artwork. Common properties use visual chips, swatches, thumbnail strips, compact number inputs and progressive disclosure; advanced settings collapsed. Do not duplicate the approved design inspector for a counter object's typography or transforms.

## 4. Dynamic inspector

| Section | Control | Visibility |
|---|---|---|
| Countable Objects | thumbnails, +, select on canvas | all methods, optional reference objects for manual count |
| Count Method | visual presets | all |
| Target Count | Auto / Custom / Variable | all graded methods |
| Initial Count | compact numeric row | increment/repeated, advanced others |
| Minimum / Maximum | compact range fields | count/input bounds, option filtering |
| Prevent Duplicate | toggle | object tap and collect (collect intrinsically unique occupancy) |
| Allow Uncount | toggle | tap/collect; contextual decrement or edit in other methods |
| Counted Appearance | visual cards | object-based methods |
| Count Step | 1/2/5/10/custom | increment and repeated tally |
| Counter Buttons | choose built-in / canvas | increment/repeated |
| Keyboard | numeric/native/custom | number input |
| Number Options | thumbnails / editable values | select quantity |
| Drop Target | canvas picker | collect |
| Counter Display | format, source, canvas reference | optional for assessment |
| Validation | automatic / submit | method-specific allowed modes |
| Completion | summary of predicate and policy | all |
| Add Action | shared picker | contextual event/role |
| Advanced | collapsed | constraints, order, retry, timer, shuffle, narration |

Show resolved target as derived preview, not another independently editable field. Inherited settings show a small reset-to-inherit affordance. Only the selected object's overrides expand. Role cards mark required/optional, enabled, contribution and missing references. Toggle countable role without modifying artwork visibility. A disabled object cannot be counted; a required disabled object is a configuration error. When a method does not use duplicate prevention, hide the control instead of silently applying it. Show configuration warnings inline and a publish blocker summary. Test Mode explicitly labels simulated variable values and runtime-only counter updates.

## 5. Canonical data model and migration

Existing 03 contract `CountingConfig` has `countableIds`, `method: tapUnique|selectiveTap|increment|input|selectQuantity|collect|repeatedEvent`, `targetCount`, `step`, `min`, optional `max`, `preventDuplicates`, optional `counterObjectId`, `destinationObjectId`, `decrementAllowed`. Existing `ActivityRun` counting branch contains `count` and `countedIds`. Preserve those semantics for legacy projects. Source extensions need typed migrations; do not create a competing persisted model in UI. The following interfaces are a proposed replacement/extension to the existing domain union, not additional editable copies. Existing `ActivityBase` owns submission, retries, activation, completion and feedbackBarrier.

```ts
type Quantity = number; // nonnegative safe integer in baseline
interface CountRole {
  objectId: ObjectId; value: Quantity; required: boolean; enabled: boolean;
  appearanceOverride?: CountAppearance;
  duplicateOverride?: 'inherit'|'ignore'|'feedback'|'repeat';
}
type CountTarget =
  | {kind:'automatic'}
  | {kind:'custom';value:Quantity}
  | {kind:'variable';variableId:VariableId;update:'activation'|'live'};
type CountPredicate =
  | {kind:'exact'} | {kind:'atLeast'}
  | {kind:'range';upper:Quantity};
interface CountAppearance {
  kind:'number'|'checkmark'|'glow'|'color'|'dim'|'hide'|'none'|'custom';
  color?:string; opacity?:number;
}
interface CountOption { id:string; value:Quantity; objectId:ObjectId }
interface CountingExtension {
  roles: CountRole[]; distractorIds:ObjectId[];
  target:CountTarget; predicate:CountPredicate;
  initial:Quantity; min:Quantity; max?:Quantity;
  step:Quantity; decrementStep:Quantity;
  duplicateBehaviour:'ignore'|'feedback'|'uncount';
  allowUncount:boolean; countOrder?:ObjectId[];
  requiredPolicy:'allRequired'|'quantityOnly';
  appearance:CountAppearance;
  showTarget:boolean; shuffle:boolean;
  incrementObjectId?:ObjectId; decrementObjectId?:ObjectId;
  inputObjectId?:ObjectId; options?:CountOption[];
  destinationObjectId?:ObjectId;
}
```

Migrate old countableIds to unit roles, preserve targetCount as custom (do not infer automatic from matching number), copy step, range and duplicate settings. Map decrementAllowed to method-specific decrement/uncount only if existing semantics are known; otherwise preserve old behavior and warn. Choose one canonical field for object roles and target after migration. Counter display references existing dynamic-display entity or object binding; no independent count property. Keep source's object action links in EventRule, not another actions array. Version schemas atomically with backup; migrations preserve scene and object IDs, authored event rules, variable references and timeline clips. Numeric bounds proposed: nonnegative safe integers with practical quantity ceiling 1,000,000 for baseline, role values positive integers, steps positive integers. Fractional quantity source wording is broader; fractional counts are deferred unless explicitly designed with decimal arithmetic. No NaN, Infinity, negative or unsafe arithmetic. Do not silently round persisted values. Runtime validation and compiler share range checks.

## 6. Countable objects and role assignment

Images, characters, shapes, numbers, text and groups can be countable. Five instances sharing one apple asset count independently by instance ID. A group counts as one role by default, value can be two or more. Prevent simultaneously assigning a group and its descendants as countable unless explicit advanced semantics exist; otherwise ambiguous double tally. Set Count Value +1/+2/+5/custom from floating toolbar. Automatic target sums eligible contributions, not thumbnail count. Default required true, enabled true, count value one, inherited appearance and duplicate prevention. Source allows custom positive value, propose integer restriction for baseline. Assign distractors explicitly from canvas; background taps, unrelated objects and navigation controls do not generate incorrect count feedback by default. The active activity owns the accepted input gesture; avoid double-processing a Tap/Click rule for the same hit unless explicitly configured. Effective eligibility checks authored role, runtime enabled/visible state, lifetime, current activity phase, scene and activation identity. Authoring must warn when required role is hidden or outside reachable lifetime. Editor hide/lock is not a runtime visibility change.

## 7. Target resolution and feasibility

Automatic calculates sum of required enabled roles if there are required roles, otherwise sum of eligible roles. This distinction is a proposed clarification of the source's automatic sum; UI shows exactly which roles contribute. For quantity-only subsets choose custom target. Do not allow automatic target for an empty reference set unless explicitly meaningful zero exercise; show warning and require explicit confirmation. Custom allows collection of three out of five. Variable target uses a numeric variable ID from visible scope; resolve at activation and freeze through retries by default, so the answer does not unexpectedly change. Source offers live binding advanced; implement only after explicit runtime policy: evaluate on committed variable change, validate new target, do not automatically replay reward or reopen completed activity, reject impossible changes with diagnostic and retain last valid target. Live target change is not a count event. If initial target is invalid, do not silently choose zero; prevent activation and use shared runtime error handling.

Target predicate exact, at least or inclusive range; range target is lower bound, upper stored separately. Minimum/maximum constrain permitted response, target defines expected answer. Validate initial, target, bounds, step, required role totals, controls, option set and destination feasibility before publish. For unique weighted roles and exact target, check reachable subset sums (required roles included when all-required policy). Example values 2,2,2 cannot reach five; max six alone is insufficient. Use bounded bitset DP for reasonable target size; cap work and return unknown warning rather than falsely rejecting a valid configuration. For at least, ensure reachable total within max; for range find reachable intersection. Ordered counting checks permitted prefix sums and required roles. Repeatable increments can overshoot exact targets; with increment/decrement step differences and boundaries, bounded BFS on integer states or equivalent verified algorithm; gcd alone is not sufficient with bounds and start. Options must include an accepted value for graded activity, with distinct IDs and values. Collection combines accepted relations, physical capacity and quantity weights; count slots separately from units. For variable targets, authoring cannot prove all runtime values; display validation caveat and evaluate resolved value at activation. No silent clamping of academically expected target.

## 8. Method: Tap Objects / Selective Counting

Default source method. Child taps a valid apple, counted contribution commits once, visual number/checkmark appears, counter updates, On Count feedback and optional score rule execute. Any order or required sequence; required sequence stores stable object IDs, not screen order. Wrong sequence tap yields configured incorrect feedback without advancing. Unique count uses one active record per role. Duplicate behaviour Ignore default, Feedback optional, Uncount if enabled. If uncounting and duplicate prevention both enabled, tap existing role removes its recorded contribution. Repeated taps with duplicate prevention disabled create independent operation records up to maximum. Counted appearance must not inadvertently disable recount or make uncounting impossible; Hide conflicts with tap-again uncount, provide Undo or disallow that combination. In selective counting, distractor is invalid and no numerical addition happens. On Submit may defer distractor feedback for assessment, but invalid roles still cannot inflate count; if assessment needs freely selected response set, use a specialized provisional selection policy rather than marking invalid choices visibly. Number label reflects counting order by committed contribution record; weighted groups may display cumulative total instead (explicit display mode). Do not label cumulative total as ordinal. After uncount, recompute labels deterministically from remaining active records, not DOM order. A role locked after count can still be visually highlighted; lock and uncount options are mutually exclusive unless a separate accessible undo path exists.

## 9. Method: Increment Counter / Repeated Events / Skip Counting

Use plus/minus controls, keyboard accessible and optionally existing canvas objects. Initial default zero; increments 1/2/5/10/custom; decrement same or custom. Bounds disable operations that would exceed max or go below min; do not silently take a partial step. Step change is authored, not learner-controlled unless explicit exercise. Each committed press carries unique event identity; duplicate dispatch ignored even when repeated counting allowed. Do not implement uncontrolled long-press repeat or count frame ticks. If long-press supported later, rate-limit, stop on release/cancel/blur and preserve event IDs. Repeated event exercise: ball bounces three times, child presses + once per observed bounce; use scene clock to play reference sequence, not feedback clock; nonblocking may allow count during motion, with explicit submission availability before clip end. For blocking activity, authored demonstration must finish before activation or run as bounded feedback-clock action; do not pause the only animation the child must observe. Advanced automatic event-counting explicitly binds semantic event (one bounce-cycle event if supported), never reads frame polling. Count narration optional via asset-based sound/voice; no live TTS provider assumed. Skip counting by two on increment uses step two; skip counting by groups uses per-role value two. A single operation cannot apply both multipliers. Target six yields 0→2→4→6. For repeated events, target is expected number of observed events; do not reveal the target in assessment display.

## 10. Method: Number Input

Reuse Fill in the Blanks input parser/keyboard/accessibility components (28), not a nested independent activity or its scoring lifecycle. Input field built-in or existing canvas object, integer input, placeholder, max characters auto/custom, min/max, numeric/native/custom keyboard. Maintain raw text separately from parsed committed numeric response. Blank is not zero. Incomplete or composing input is not a submission. Preserve Tamil/localized input using 28's explicit Unicode numeric normalization policy, not arbitrary coercion. Reject malformed integer, decimal, exponent, negative or out-of-range if baseline integer policy; no parseInt partial strings (e.g. 5abc). Allow zero when valid. Commit only on semantic submit/Done; wrong valid number increments shared attempt counter once. Invalid format shows input error without graded attempt by proposed policy. Distinguish current draft from last validated value; editing clears obsolete outcome, not reward ledger. Optional live display may show parsed draft only with no target hint. If display hidden, learner still sees typed field. Custom keyboard must support clear/backspace/submit, focus management and native alternative. Do not count each keystroke as On Count or award score per digit.

## 11. Method: Select Quantity

Reuse MCQ option components and selection mechanics (24), one choice with stable option ID and integer value. Generate nearby distractors in authoring only, deterministic seed if requested, ensure nonnegative range, unique values and correct target present. Store generated choices explicitly or deterministic rule resolved once; never reshuffle while selecting. Variable target may need generated options at activation; validate feasibility, resolve option set once and retain through retry unless explicit shuffle policy. Keep stable option IDs, correct comparison by numeric value (not visual index). Show highlight/checkmark selection, shuffle optional, instant or On Submit. No multiple-choice answer-key duplication; numeric predicate is sole correctness source. For at least/range multiple options can be correct; authoring should show every accepted option and ensure question wording matches. If an exercise expects one exact answer, require exact predicate. Distractor values outside range may be intentionally valid choices? Proposed baseline filters to allowed response range; warn if teacher tries to include out-of-range option and allow explicit extension only with clear grading policy. No hidden separate MCQ reward event. Counter display optional and target hidden in assessment.

## 12. Method: Collect Quantity

Reuse Drag & Drop placement transaction, hit testing, capacity, accepted targets, snap and accessible tap-to-place from 25. Count current accepted occupancy, not historical drops. Source example five available apples, basket capacity three, collect exactly three. If one accepted apple removed, its recorded contribution subtracts; if repositioned inside same destination, quantity unchanged. Role value two consumes one physical slot but adds two quantity units. Use capacity and numeric max separately. Atomic placement transaction: check role eligibility, target, occupancy/slot and resulting count range; commit placement plus quantity projection together or reject both. Wrong target, rejected drop, cancelled drag and return animation do not increment. Provisional assessment drops can remain visually placed without being accepted contribution until validation; avoid revealing correct occupancy in deferred mode. Define separate observed occupancy and validated contribution where needed; display policy explicitly chooses learner-facing observed quantity or accepted quantity. Baseline practice uses accepted occupancy. Do not count the same instance in two destinations; source baseline has one destinationObjectId, multi-target extension later needs ownership and move semantics. Removal uses existing drag transaction or accessible Remove button. Correct locking and removal cannot conflict. If drop animation is asynchronous, logical commit happens once at accepted drop, then shared feedback barrier waits for required visual settlement. Reset restores placements and count records without changing authored geometry.

## 13. Runtime quantity state and atomic operations

Use the shared ActivityRun lifecycle and immutable compiled lesson snapshot. The existing count and countedIds fields are useful selector projections; they are not independent mutable values. Extend the counting branch with a method-specific response. Proposed internal records:

```ts
interface Contribution {
  id:string; objectId:ObjectId; units:Quantity; eventId:string;
}
type CountResponse =
  | {kind:'objects'; contributions:Contribution[]}
  | {kind:'tally'; value:Quantity}
  | {kind:'input'; raw:string; committed?:Quantity}
  | {kind:'option'; selectedId?:string}
  | {kind:'collection'; placements:Pair[]; contributions:Contribution[]};
interface CountRunExtension {
  resolvedTarget:Quantity;
  response:CountResponse;
  duplicateAttempts:number;
  incorrectAttempts:number;
  lastCountedObjectId?:ObjectId;
  lastCountValue?:Quantity;
}
```

Collection contributions are derived from accepted placements and frozen role values, not independently editable. The engine may cache `count` and `countedIds` but must update them atomically or derive them via selectors. Objects and collection sum active records plus initial count. Tally owns value; input exposes undefined until valid commit; option resolves value from selected option ID. For uncount, remove exact record and subtract recorded units, not current asset or variable configuration. If a role may count repeatedly, remove most recent active contribution for that role (proposed default). Counted IDs are unique active role IDs even if repeated records exist. Separate total operations, unique objects and units. Use immutable state updates through shared runtime command reducer, not React component state as authoritative runtime. Keep selection transient (gesture capture, hover) separately. Each semantic operation has session, scene activation, activity activation, attempt and event identity; reject stale or duplicate operation. Validate all arithmetic before commit; rejected operations do not mutate any count ledger. Derive new count and display in same reducer transaction. Emit events after commit. Do not invoke actions while the reducer is computing. A reducer must be replayable without side effects; effects execute through dispatcher. Use event queue ordering from 21 and shared input eligibility from 22. Do not emit count event on rendering, initial hydration, scrubbing, changing display or variable mirror. Explicit reset is a lifecycle event, not a series of uncounts. Runtime state is isolated from editor autosave.

```ts
// Illustrative pseudocode; use repository's real command/result contracts.
function applyObjectCount(run, role, operation) {
  if (!isCurrentAndEligible(run, role, operation)) return reject('ineligible');
  if (alreadyDelivered(operation.id)) return noChange('duplicateDelivery');
  const records = activeRecordsFor(run, role.objectId);
  if (records.length && shouldUncount(run, role)) return removeContribution(run, records.at(-1));
  if (records.length && preventsDuplicates(run, role)) return duplicateOutcome(run, role);
  if (!matchesRequiredOrder(run, role)) return incorrectOutcome(run, role);
  const proposed = currentQuantity(run) + role.value;
  if (!inBounds(proposed, run)) return reject('range');
  return commitContributionAndQueueEvents(run, role, operation, proposed);
}
```

`alreadyDelivered` must use bounded per-activation event tracking or shared dispatcher identity, not compare timestamps. Duplicate delivery is different from a legitimate second tap on an already counted object. Only the latter increments duplicateAttempts when configured, and only it can trigger duplicate feedback. Input, option and placement commands share the same validation outcome type but retain their method-specific evidence. Tests should assert final runtime values and event sequence, not just visual output.

## 14. Counted appearance and visual feedback

Retain source presets Number, Checkmark, Glow, Change Color, Dim, Hide and Custom Action. Number is especially useful for young learners; default numbered ordinal label on successful tap. Use reusable runtime overlay and existing appearance channels, never edit original artwork or asset. Number/checkmark positioned at object anchor/bounds with accessible text equivalent; collision management and transform following. Glow and dim use temporary or state-bound contributions; when uncounting, remove only the counting overlay, not unrelated scheduled effects. Hide counted objects only if pedagogically appropriate, since hiding removes visual evidence and may prevent tap-again uncount. If authored actions explicitly hide an object, preserve contribution until explicit uncount/reset; visibility alone is not removal. Resolve appearance priorities with 16/18, maintain feedback reset scopes. On Count may play a sound, bounce object, animate counter, speak the number or show a number label. Avoid loud repetitive feedback; use shared audio cancellation and bounded feedback. Count narration supports only available lesson language assets/provider capabilities, no claim of automatic generation or spoken assessment. For deferred assessment avoid leaking correct role mappings, correct-item count or target through checkmarks, green colors or hints until validation. Neutral selected indicators are appropriate if the method supports provisional state.

## 15. Counter display and Data bindings

Reuse 20 Dynamic Display library. Counter is a styled scene object bound to activity built-in selectors or a separately chosen variable; default current count. Adding display creates one object and binding via undoable command. Multiple displays can bind to same source. Do not create an implicit mutable score or counter variable for each display. Source formats: Current Count, Current / Target, Remaining Count, Percentage, Progress Bar and Object Tokens. Proposed projection rules: remaining = max(0, target-current) for exact/at-least; for range show units to lower bound or label within range; progress denominator is target/lower bound; cap visual bar to [0,1] while preserving actual numeric value; zero target is handled explicitly (100% only when target predicate satisfied, otherwise not applicable). Exact overshoot shows count and invalid result, not falsely successful because bar is full. Weighted count produces one token per unit only up to bounded rendering budget; use aggregated groups or overflow text when large. Never allocate a million DOM nodes. Number transitions and scale pulse use presentation animation only; semantic value changes immediately. Reduced motion disables cosmetic transitions; screen readers receive concise polite status announcements on committed changes, not every frame. Label, prefix, suffix, icon, visibility Always/During/After and styles use common design properties. `showTarget:false` suppresses fraction denominator, remaining, percentage/progress and other derived target-revealing formats in student preview/player, including accessible labels. Creator sees explicit warning and can choose current-only. An assessment's answer options may show candidate values but not identify target in metadata visible to student UI. A client-side lesson is not a secure high-stakes examination system; do not promise hidden answer keys are inaccessible to technical inspection.

Source built-in data: Current Count, Target Count, Minimum Count, Maximum Count, Remaining Count, Counted Object Count, Counted Objects, Uncounted Objects, Last Counted Object, Last Count Value, Duplicate Attempt Count, Incorrect Attempt Count, Counting Progress, Target Reached, Activity Completed. Add to typed data selector registry, read-only. Undefined max/last object/invalid input represented as unavailable, not fake zero. For input and select methods Counted Objects is empty/not applicable. Counted Object Count measures unique role IDs, not units: three groups of two produce count six, object count three. Uncounted set = eligible roles minus active counted IDs; do not include distractors. Target Reached distinguishes numerical predicate and required-role checks, and should not imply completed until lifecycle criteria and validation pass. For deferred grading, expose raw predicate to creator test diagnostics but don't dispatch public success events before submit. Built-in Count values remain canonical runtime projections; optional Copy/Set Variable action mirrors result intentionally. If the mirror changes later, it does not mutate counting response unless separately configured variable target live binding. Ensure no circular variable updates; 21 event cycle guard applies.

## 16. Validation, completion and attempt policy

Retain source Automatic/On Submit. Map Automatic to shared instant submission at a semantic checkpoint, not each render. Tap/Collect practice: validate when quantity predicate and required roles satisfied, otherwise continue active; wrong role may produce incorrect feedback without full submission. Increment/repeated and number input default manual; quantity choice instant/manual. For graded deferred mode, no correct-answer event or reward before submit; validly entered but wrong response produces incorrect result. Partial feedback optional and must not reveal target unless configured. Completion conditions Exact, At Least, Within Range, All Required Objects, Answer Submitted and Custom Condition. Numeric predicate belongs to Counting config; shared CompletionPolicy consumes outcome (correct, allRequired, submitted, manual, condition). Do not maintain duplicate completion timers or conflicting flags. For all-required, required IDs must be covered and numerical predicate satisfied when grading required; source explicitly warns correct numerical count alone is insufficient. Example: three units from optional apples does not satisfy three designated required objects. For at-least or range, auto completion triggers at first valid committed state; choose manual submission if child should continue adjusting within range. For zero target with automatic completion, require explicit creator opt-in to immediate completion on activation; avoid accidentally bypassing question. Wrong quantity submit increments attempt count once; successful submit increments once. Count operations and duplicate attempts are separate metrics, not automatically graded attempts. Source allows attempt limits, propose use shared retries.maximumAttempts and do not consume limit for ordinary valid count or ignored duplicate. Incorrect role feedback may be tracked separately; configurable counted attempt policy must be explicit and consistent with 22. On final failed attempt use shared exhaustion branch and safe continuation policy, never silently mark correct. Submit button disabled on invalid format or missing response; zero is valid if explicit. If completion policy is answer submitted, outcome can still be incorrect/ungraded; do not award correctness points. Ungraded free counting supported only through explicit template/config extension. Complete only once per activation, cancel accepted inputs during validation and completion feedback. Maintain status transition inactive→active→validating→feedback→completed/retry; release blocker after shared barrier. No repeated auto-validation loop from display or score changes.

## 17. Interaction States, events and actions

Source states Before, On Count, Duplicate, Uncount, Incorrect, Target Reached, Hint and Completed. For number assessment show Before, Submitted, Correct, Incorrect, Hint and Completed. Duplicate/Uncount only applicable when meaningful. Selected state opens shared Add Action with scoped dynamic targets; state cards reference canonical rules. Existing 03 EventTrigger supports `activityInput` event `count`, `validationResult`, activation/submission/completion/hint/retry/reset. Define explicit extensions for duplicateCount, uncount, incorrectCount, targetReached, quantityChanged, with typed payload and optional role filtering, or add discriminated subtypes to activityInput without a second dispatcher. Preserve baseline `count` meaning committed positive counting operation, not all taps. Do not dispatch both legacy and extension events for same semantic rule unless migration declares compatibility. Proposed commit order: quantity state commit, semantic count/uncount, derived quantity-changed notification if supported, validation result when checkpoint reached, then completion event once. Target Reached is validated crossing/first valid checkpoint, not repeated every frame; if uncount before completion later crosses again, reward scope still controls duplicate prevention. Shared action group `wait:all` only for bounded feedback. Dynamic targets Current Object, Counted Objects, Uncounted Objects, Duplicate Object, Incorrect Object, Counter Display, Collection Target, All Countable Objects and Another Object. Resolve from event snapshot and stable IDs at execution; missing targets yield diagnostic, no arbitrary fallback. Counter action changes appearance, not numeric state. Number-only operations may have no Current Object; hide incompatible action target options. Before may play instruction voice, On Count bounce and sound, Duplicate optional gentle cue, Uncount remove overlay, Incorrect hint, Target Reached celebration, Completed navigation/resume. Use event action timing independent of scene clock when blocking. Data actions execute via 16, variable conditions through 20 and Mapping through 21. Never store raw callbacks or JS expressions.

## 18. Scoring, reset and retry

Example: five apples, automatic target five, each count contributes one, Score project variable initially zero. Creator adds `Increase Score by 10` to On Count, explicitly chooses once per object per activation reward semantics. After three unique apples, count three and score 30. On completion copy current count into numerical variable `ApplesCollected` if desired; no separate count variable required. Grouped objects may earn per object or per unit; explicit choice and preview, no implicit multiplication. A role can be uncounted and recounted without awarding another reward by default. Source requires repeated reward protection. Earlier EventRule scopes everyEvent, oncePerAttempt, oncePerActivation, oncePerSession are insufficient for one reward per unique object within activation; propose typed reward key extension `(ruleId, activationId, objectId)` plus optional attempt/session scope and unit policy. Do not implement by changing shared oncePerActivation to mean per object globally. Ledger is separate from active contribution records; uncount does not remove reward history. In a practice lesson score remains earned when uncounted; if teacher wants reversible scoring, explicit reversible transaction or derived score policy extension with compensation, not generic decrement for every uncount. Manual tally scoring default on correct validation, not every increment. Collection reward once per accepted role, not every drop or movement. Assessment reward on valid submission/completion. Repeated event activity rewards on correct answer, or explicitly bounded per-semantic-event policy. Score reset belongs to authored Data Action or fresh session, not automatic activity retry. Reset restores initial response, counted appearance, placement, control availability and attempt-specific feedback; retain project score and activation reward ledger unless explicit policy. Retry may keep counted objects or clear response, depending on activity policy; default clear wrong manual answers, preserve correct practice only if configured. Same frozen target through retry. Restart activity with new activation may permit reward again only if authored scope allows. Test restart fresh isolated session restores authored variables and counts, without saving changes to project. Scene navigation cancels stale callbacks, timers, drag sessions, audio and feedback; project-scope variables persist according to 20. No hidden reset of score on scene change.

## 19. Timeline, Mapping, audio and accessibility

One I clip owns activation window; scene objects have ordinary V clips and narration A clips. Default blocking pauses scene clock at activation, allows student input and feedback clock. Authored scene duration does not grow with student wait. For count-observation tasks use nonblocking reference motion or bounded event-driven demo, ensure all necessary objects/controls available at activation. Blocking activity's object lifetime evaluated at paused scene time, not elapsed real time. If user moves I clip after an object expires, compiler flags unreachable role. Completion waits for configured feedback barrier and then resumes or navigates; cancelled feedback must settle barrier via shared cancellation contract. Preview and player use identical compiler, input/validation reducer and action registry. Scrubbing reconstructs authored visuals, never counts taps or gives rewards. Test Interaction creates fresh runtime with chosen activity context and explicit test variable overrides, not mutating authoring state. Mapping examples: target reached AND Score >= 50 → Show Trophy; timer elapsed → hint or retry; variable RequiredCount controls next activation target; On Count → play spoken number asset if available. Avoid event cycles between score and live target. Basic counting requires no Mapping nodes. Audio feedback uses event audio path, scheduled instruction voice normal timeline. Ensure target-hidden assessment does not accidentally speak target number via automatic count narration. Keyboard: Tab to countable controls, Enter/Space count; plus/minus accessible labels; drag alternative for collection, numeric input native keyboard and localized names. Focus after lock/hidden object moves to next eligible item or submit; no focus trap. Use visual plus non-color status cues, clear error message, reduced motion, manageable tap targets. Avoid rapidly flashing reward visuals. Child responses stored only as needed; no microphone or personal data required for counting. Runtime display labels support Tamil and English and safe text rendering.

## 20. Implementation architecture, persistence and rollout

Use existing React + TypeScript + SCSS BEM, shared selectors, Zustand session state per 04, repository contracts and mock backend with real local persistence. Pure engine independent of React and rendering adapter. Suggested module names, adapt to actual repo rather than recreate parallel architecture:

```text
features/activities/counting/
  authoring/CountingProperties.tsx
  authoring/CountRolePicker.tsx
  authoring/CountTargetControl.tsx
  authoring/CountMethodPicker.tsx
  authoring/CounterBindingControl.tsx
  authoring/CountingProperties.scss
  runtime/CountingActivityView.tsx
  runtime/CountedOverlay.tsx
engines/interaction/handlers/counting/
  compile.ts
  reducer.ts
  validate.ts
  selectors.ts
  feasibility.ts
  events.ts
  counting.test.ts
registries/activityDefinitions.ts
```

Register kind counting once in authoring and runtime registries; reuse MCQ choice, numeric input, drag placement, role picker, Data Binding and Action cards. CSS example `counting-properties__method-card--selected`, `counting-activity__item--counted`; no inline app styling except established dynamic canvas geometry exception. Editor commands create role, remove role, edit value, choose target source, change method, add counter, assign control, update constraints, configure appearance, and update canonical EventRule. Every command validates references, records inverse/undo or transaction snapshot, increments revision and autosaves through existing repository. Removing countable role updates automatic target derivation; custom target unchanged with warning if impossible. Deleting scene object checks role/control/display/placement refs, shows impact and explicit repair choices, never silently remove required count. Duplicating activity remaps references according to scene duplication rules; variable references retain scope only if valid; no runtime state duplicated. Import validates schemas; migration preserves legacy values and reports unsupported features. Save only authored definitions, assets, bindings and layout; runtime responses/reward ledger excluded. Preview/Test state isolated. Blob storage irrelevant except existing audio/image assets; reuse existing library. Rollout: (1) inspect current code and map canonical contracts; (2) unit quantity/target/feasibility; (3) tap and selective with counter; (4) increment, input, select; (5) collection and repeated-event exercise; (6) weighted groups, advanced variable targets, specialized feedback and rewards; (7) end-to-end persistence, runtime, accessibility and publish diagnostics. Feature-gate extensions until model, compiler, UI and tests all exist. Never expose inert controls as working. Use fixtures: five identical apple instances, mixed fruits, three groups of two, exact three-of-five basket, variable target four, zero-answer question, repeated ball, Tamil number input, target-hidden assessment. No actual application code is included in this document; pseudocode contracts must be verified against repository.

## 21. Acceptance and regression tests

The following are proposed tests to implement, not executed results. Verify runtime state, event counts, authored project immutability and visual behavior.

| ID | Test | Expected |
|---|---|---|
| C01 | Add five instances of same apple asset | Five stable distinct count roles |
| C02 | Tap one apple | Count +1, one active record |
| C03 | Same apple tapped again unique mode | Count unchanged |
| C04 | Duplicate delivery of same operation | No second mutation or feedback |
| C05 | Legitimate second tap with repeat allowed | New record until max |
| C06 | Duplicate feedback enabled | One duplicate event, no reward |
| C07 | Tap distractor | No contribution, configured feedback |
| C08 | Tap unrelated background | No count or incorrect event |
| C09 | Tap inactive/disabled/hidden role | Rejected by eligibility |
| C10 | Wrong required sequence | No advancement |
| C11 | Correct required sequence | Stable ordered evidence |
| C12 | Uncount a role valued two | Subtract two |
| C13 | Recount after uncount | Count restored, reward not duplicated |
| C14 | Uncount repeated role | Remove latest record by policy |
| C15 | Hide plus tap-again uncount | Warning or accessible Undo |
| C16 | Group and child both assigned | Conflict detected |
| C17 | Three groups valued two | Auto target six, object count three |
| C18 | Add eligible required role | Auto target recomputed |
| C19 | Remove role custom target | Target remains, feasibility warning |
| C20 | Variable target resolved on activation | Snapshot stable through retry |
| C21 | Variable target wrong type | Activation blocked with diagnostic |
| C22 | Variable target changes mid-activity | Frozen baseline unaffected |
| C23 | Advanced live target invalid | Reject change per policy |
| C24 | Exact target five, only weighted twos | Unreachable detected |
| C25 | Capacity three, required four physical items | Publish blocker |
| C26 | Slot capacity vs weighted units | Both checked independently |
| C27 | Increment at max | No overflow |
| C28 | Decrement at min | No underflow |
| C29 | Step would cross bound | Operation rejected, no partial step |
| C30 | Increment step two to six | 0→2→4→6 |
| C31 | Group value two and step two | No double multiplication |
| C32 | Blank number input | Not zero, no submission |
| C33 | Explicit zero answer | Correct if target zero |
| C34 | Numeric string 5abc | Invalid format |
| C35 | Negative or decimal in integer baseline | Rejected |
| C36 | Unicode localized digits allowed | Parsed per configured policy |
| C37 | IME composition ongoing | No automatic submit |
| C38 | Out-of-range integer | Input error, no score |
| C39 | Number choice shuffle | Correct value unchanged |
| C40 | No correct option in graded config | Publish blocker |
| C41 | Variable-generated options | Resolved once, target included |
| C42 | Choice selected then changed before submit | No early reward |
| C43 | Valid drop into basket | Occupancy and count committed atomically |
| C44 | Wrong drop | No count increment |
| C45 | Cancel drag | No mutation |
| C46 | Remove apple from basket | Count decreases by recorded weight |
| C47 | Reposition in same basket | Count unchanged |
| C48 | Drop same ID twice | No duplicate occupancy |
| C49 | Provisional wrong placement | Deferred feedback, no accepted contribution |
| C50 | Exact overshoot | Not correct despite full progress bar |
| C51 | At least target reached | Correct at valid checkpoint |
| C52 | Range endpoints | Inclusive match |
| C53 | Count correct but required role missing | Incomplete |
| C54 | On Submit count equals target before submit | No success event yet |
| C55 | Invalid format vs wrong valid number | Distinct feedback and attempt policy |
| C56 | Target-reached event replay | No duplicate completion |
| C57 | Per-object score and recount | Once per role per activation |
| C58 | Reset response | Initial count restored, score retained by default |
| C59 | Fresh test restart | Initial authored variables, no stale ledger |
| C60 | Counter bound to activity | Same value across displays |
| C61 | Counter bound to separate variable | Does not overwrite count |
| C62 | Zero target progress | No divide-by-zero |
| C63 | Hidden target assessment | No derived target leak in UI/accessibility |
| C64 | Very large count token display | Bounded rendering |
| C65 | Uncount overlay cleanup | Unrelated appearance effects preserved |
| C66 | Blocking activity waits | Scene clock frozen, feedback executes |
| C67 | Repeated ball demonstration | Observable events not paused prematurely |
| C68 | Nonblocking window expires | Cancel/complete per shared policy |
| C69 | Seek across activity | No reward or count input |
| C70 | Navigate during feedback | Stale work cancelled |
| C71 | Keyboard count and collection | Same semantic commands as pointer |
| C72 | Reduced motion | Accessible static feedback |
| C73 | Save and reload | Roles, target, bindings and rules preserved |
| C74 | Undo role assignment | Canonical definition restored |
| C75 | Delete referenced required object | Impact warning and repair |
| C76 | Duplicate scene/activity | Remap authored IDs, no response copy |
| C77 | Legacy migration | Unit roles, original target custom |
| C78 | Runtime editing while preview active | Immutable compiled snapshot unaffected |
| C79 | Feedback action updates variable | No infinite cycle; shared limits apply |
| C80 | Preview and exported runtime same fixture | Equivalent validation and event outcomes |

## 22. Final definition of done

The creator can select countable scene instances, choose any of the five principal method controls and eight educational templates, set automatic/custom/variable target, configure compatible counting rules, place and style a dynamic counter and test the lesson without blocks or a lengthy form. Runtime must distinguish units, objects, operations, attempts and score; maintain stable IDs; support required-role validation, duplicate prevention, uncount, weighted groups, and current accepted occupancy for collection. All method-specific inputs reuse existing engine primitives and share lifecycle, feedback, scoring and events. Preview/player/export must use the same compiled definitions and count reducer. Persist authored state only. Verify baseline and explicit extensions independently before exposing features. Preserve original source requirements; unresolved policies (fractional quantities, advanced live targets, provisional collection, event-specific rewards, custom keyboards, automatic semantic event tally) are engineering decisions to confirm against the implementation, not claims of existing support. No codebase audit or execution was performed for this specification. Next document: 30-ACTIVITY-DRAWING-TRACING.md.
