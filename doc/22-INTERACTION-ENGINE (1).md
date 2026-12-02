# Canopy Studio — 22: Shared Interaction Engine

**Status:** Implementation specification, not implemented code. **Audience:** Codex and Studio developers. **Dependencies:** 02–04, 05–09, 11–12, 15–21. **Consumers:** 23–34 activity specifications and 35 playback. Use React, TypeScript, SCSS/BEM, reusable components, mock repository adapters and genuine local persistence. Preserve the approved Scene | Design shell; all activity authoring belongs to Scene Mode. No permanent right inspector, programming blocks, third mode, or duplicated activity editor.

## 1. Objective and source reconciliation

Build a single engine for accepting learner input, applying type-specific response logic, validating answers, dispatching canonical events, coordinating feedback and managing completion. A new activity should add a typed configuration, reducer, validator, input adapter and contextual inspector registration, not a new playback engine. Video and interactions coexist in a scene. The timeline determines when an activity becomes available, but the learner determines when a blocking interaction completes. Never translate an authored two-second clip into an arbitrary two-second answer deadline.

Source requirements: original Tap/Click Controls & Properties; Multiple Choice, Drag & Drop, Match the Pairs, Arrange in Order, Fill in the Blanks, Counting, Drawing/Tracing and Voice Answer activity-specific visual editing documents; Update 10 Data; revised timeline and audio requirements. The common direct canvas editing pattern, interaction states, shared Add Action and dynamic properties are retained. Coloring, Puzzle and Interactive Story have a provisional model in 03 and must be refined in 31, 33 and 34. The source descriptions sometimes use separate feedback arrays, action-specific panels, or completion labels; implement these as projections of the canonical EventRule and Action records, per 03 and 21. Exact lifecycle and scheduling policies below are engineering proposals resolving gaps, not evidence of existing runtime implementation.

## 2. Supported activities and responsibility matrix

| Kind | Learner input | Specialized response | Typical completion |
|---|---|---|---|
| tapClick | Activate object | Selection, explored set, sequence, tap count | Correct answer, all explored or continue |
| multipleChoice | Activate option, submit | Stable option IDs and selected set | Correct or submitted |
| dragDrop | Pointer/keyboard pickup, place | Placement pairs and capacity | Required placements |
| matchPairs | Choose endpoints | Connections and degree constraints | Required correct pairs |
| arrangeOrder | Reorder item | Ordered object IDs | Correct sequence or submit |
| fillBlanks | Text input or word bank | Response by blank ID | All required blanks validated |
| counting | Tap, increment, input, collect | Count and counted IDs | Target quantity |
| drawingTracing | Stroke samples, erase | Strokes, coverage and accuracy | Guided threshold or manual free drawing |
| coloring | Choose color, fill region | Region colors | Required regions or continue |
| voiceAnswer | Record, stop, submit text fallback | Recognition state and transcript | Accepted answer or ungraded submission |
| puzzle | Place and rotate piece | Transform and locked placements | Required pieces correctly placed |
| interactiveStory | Activate choice | Choice history and eligible destination | Valid choice / explicit continuation |

True/False is a Multiple Choice template. Exploration, reveal, trigger, ordered tap and counting-by-tap can be Tap/Click templates, not extra engines. Preserve the eight Tap/Click scenarios in 23; do not assume every scenario needs answer validation. A dedicated Counting activity provides quantity-specific controls. Do not count both a Tap/Click reward and a Counting reward for the same gesture unless the creator explicitly configures both with unambiguous ownership. Arbitrary custom scripting and arbitrary plugin code are out of baseline.

## 3. Workspace and authoring journey

```
Application bar        Project | Scene / Design | Undo / Redo | Preview
Rail       Contextual panel      Canvas contextual tools
Scenes     Activity library      [ Lesson canvas / direct setup ]
Layers     or Properties         [ object roles and selection ]
Assets                           Interaction States (when selected)
Activities                       Scene / Object Timeline
Data
Properties
Mapping
```

The left rail opens Activities to browse visual activity templates. Cards show a short purpose, recognizable icon and small illustrative example. Selecting a template starts guided canvas setup, not a full-page form. Suggested sequence: select activity type; select or create scene objects; assign roles visually; configure answer/completion; choose timing; add feedback; test. The creator can skip optional feedback and advanced controls. Use the approved 320 px default contextual panel, 52 px navigation rail, resizable/collapsible panel and bottom timeline sizing from 05–06. Templates must instantiate real editable objects and typed configuration via one undoable transaction; no hardcoded example rendered as a fake activity. For existing objects offer Create from Selection. If a required role is missing, show the missing role and canvas-pick action. Cancel setup must not leave half-created clips, dangling rules or accidental objects. If a partial draft is intentionally persisted, it is clearly marked incomplete and cannot publish until repaired.

The contextual toolbar has role-specific controls (mark correct, assign draggable, assign target, set order, select region). Use keyboard-accessible equivalent lists in the same left panel, not a second permanent inspector. Picking mode temporarily highlights eligible canvas objects. Escape cancels the pick, restores previous selection and changes nothing. Selection role overlays never render in player/export. Dragging authored objects while in authoring mode edits their base transforms; dragging within Test Interaction modifies only runtime placements. Do not infer learner input from editor selection or clicking a preview-state card.

## 4. Reusable inspector and feedback UI

Use the shared ContextualInspector, PropertySection, PropertyRow, ThumbnailPicker, CanvasPicker, IconGroup, ActionCard, AddActionMenu and TimingControl from 09. Default sections: activity header with name and clip reference; question/object roles; activity-specific core configuration; validation when applicable; completion; activation; test command; collapsed advanced settings. Show only applicable controls. Example tap selection: thumbnail grid with check/cross markers; Single/Multiple segmented control; Instant/On Submit segmented control; selected highlight visual presets; completion selector; On Tap action cards. Do not show stroke tolerance, drag capacity or voice settings for unrelated activities. Avoid long dropdown chains and duplicate correct/incorrect feedback forms. Use compact numeric scrubbing, color swatches, selection badges, direct mapping lines and short explanatory tooltips.

Interaction States strip above the existing timeline appears only when an activity is selected. Before, Correct, Incorrect, Hint, Completed are common state cards. Partial, Submitted, Retry, Reset, Listening, Processing and other contextual states appear only where relevant. A state card is a filtered view of rules: Before = activityActivated; Correct/Incorrect/Partial/Ungraded = validationResult; Hint = hintRequested; Completed = activityCompleted. In a card show action count, thumbnail and existing rule summary, conditions, execution frequency. Add Action uses the shared picker; edit selected action in the same inspector. No independent state action arrays. Multiple rules for a state remain distinct; do not flatten conditions and lose ordering. A state can have no effects. Previewing it samples visual contributions in an isolated sandbox without score writes, real navigation, audio autoplay or microphone capture. Test Interaction performs real lifecycle transitions in a fresh isolated session. Mapping shows the same rule IDs and action IDs.

## 5. Canonical authored model and references

Retain document 03 discriminated unions, IDs and field names. ActivityBase owns id, sceneId, name, enabled, templateId, questionObjectIds, activation, submission, retries, completion and feedbackBarrier. Each Activity kind owns its config only. CompletionPolicy variants correct, submitted, allRequired, manual (optional continueObjectId), condition. SelectionConfig owns mode none/single/multiple, limit, requiredCount, allowDeselect and highlight. The authored I-track clip is the single source of activation timing. All event rules reference the same activity ID, with typed EventTrigger and ordered ActionGroup records. No editable copies of score, attempts, event timing or action arrays in the config. A score is a project/scene/activity variable, not a separate magic field.

One I clip per activity; a blocking activity has a positive backing range for marker representation per 15, but the end is not a deadline. A nonblocking activity has an explicit window. Question and role objects are references to scene instances, not copied assets. An object may be reused across activities with disjoint windows. Validate role-specific compatibility and temporal lifetime including feedback objects at frozen scene time. Disabled activities remain authored but do not activate. Deleting an activity checks inbound rules, data bindings, timers and navigation dependencies. Removing an object checks all role references including correct options, connection endpoints and continuation buttons. Never silently remap to the next array index. Duplicate uses fresh activity, clip, owned rule/action IDs and remaps internal references; shared library asset IDs are retained. Cross-scene copies require mapping of scene-local objects and variables. Use atomic commands and undo/redo from 04.

## 6. Runtime ownership and registry contracts

Use ActivityRun and RuntimeSession in 03: activityId, activationId, attemptId, status, attempts, lastResult and enabledObjectIds plus kind-specific response. Runtime state is not authored project state. Pending gestures, microphone streams, Promise handles, abort controllers and renderer overlays are ephemeral resources keyed by generation/activation. An immutable compiled activity definition and reference indices are read-only during a session. If the author edits the lesson during preview, show that preview uses a snapshot; restart to apply new revision. Avoid React component-local score/attempt state as authoritative learner data.

The following is proposed adapter interface pseudocode; import existing branded IDs, Activity, ActivityRun and Ms from domain, and align with actual registry contracts before coding. No duplicate union definitions in application modules.

```ts
type Kind = Activity['kind'];
type ConfigOf<K extends Kind> = Extract<Activity, { kind: K }>;
type RunOf<K extends Kind> = Extract<ActivityRun, { kind: K }>;
type Grade = 'correct' | 'incorrect' | 'partial' | 'ungraded';
interface ValidationResult {
  grade: Grade;
  requiredSatisfied: boolean;
  details: readonly { roleId: string; result: Grade }[];
  reasonCode?: string;
}
interface InputContext {
  sessionId: string;
  generation: number;
  sceneVisitId: string;
  activationId: string;
  attemptId: string;
  eventId: string;
  sceneTimeMs: Ms;
  feedbackTimeMs: Ms;
}
interface ActivityHandler<K extends Kind, Input> {
  kind: K;
  validateConfig(config: ConfigOf<K>, refs: ReferenceIndex): Diagnostic[];
  initialize(config: ConfigOf<K>, seed: number, base: ActivityRunBase): RunOf<K>;
  accept(run: RunOf<K>, config: ConfigOf<K>, input: Input, ctx: InputContext): InputDecision;
  reduce(run: RunOf<K>, config: ConfigOf<K>, input: Input): RunOf<K>;
  ready(run: RunOf<K>, config: ConfigOf<K>): boolean;
  validate(run: RunOf<K>, config: ConfigOf<K>): ValidationResult;
  reset(run: RunOf<K>, config: ConfigOf<K>, policy: ResetPolicy): RunOf<K>;
}
```

Registry runtime modules have no React dependencies; UI registry separately maps kind to inspector, role overlay, input affordance and thumbnail generator. Use exhaustive dispatch with discriminant narrowing; do not cast arbitrary unknown payloads to ActivityRun. InputDecision, Diagnostic, ReferenceIndex and ResetPolicy are illustrative contracts to integrate with 02–04. Voice asynchronous recognition produces a typed resolved input through a capability port; validator consumes a committed transcript or assessment result rather than directly opening a microphone. Handler reducers and validators are pure, deterministic and return structured diagnostics for invalid configuration. Generic lifecycle owns submission, attempts, statuses, event emission, completion and barriers; handlers do not emit duplicate Correct or Completed events or write score. Renderer adapters read derived overlays and response state. A coordinator alone performs side effects through scheduler, data and action ports.

## 7. Activity lifecycle and transition rules

```
inactive -> active -> validating -> feedback -> completed
               ^                     |
               |---- retry ----------|
any live state -> cancelled (exit / expiry / disposal)
```

Canonical statuses from 03 are inactive, active, validating, feedback, completed, cancelled. Retrying is a transition, not a new persisted status. Ready, listening, processing, failed and finished are Voice Answer subphases. Pending gesture, waiting for feedback, manual continuation, retry availability and failure reason can be derived or held in typed ephemeral lifecycle metadata. If persistent runtime snapshots require new fields, add versioned schema support; do not put arbitrary flags on authored configuration.

| From | Command or boundary | Guard | Result |
|---|---|---|---|
| inactive | Activate | Valid enabled activity, eligible I track | active; new activation/attempt identity |
| active | AcceptInput | Matching generation, ownership, enabled object | updated response, input event |
| active | Submit | Ready, valid submission policy, not already in flight | validating; attempt counted |
| validating | ResolveValidation | Matching attempt and request token | feedback; commit result |
| feedback | Retry | Retry allowed, budget remaining, no pending completion | active; new attempt identity |
| active/feedback | Reset | Explicit allowed scope | cleared response per reset policy |
| active/feedback | Complete | Completion criteria met | completed once; input closes |
| completed | Continue | Required barrier settled, manual control allowed | release matching scheduler barrier |
| any live | Cancel | Exit, expiry or disposal | cancelled; cancel resources |

Activation initializes response from config and deterministic seed, enables eligible roles, establishes barrier if blocking and emits activityActivated exactly once. Inactive is not a learner-visible error. For successful validation, completion may be committed before feedback actions finish; status completed then means input is closed, not necessarily scene can resume. Keep feedback settlement and barrier state separate. For an incorrect response with retry available, remain in feedback until retry is requested or configured automatic retry after bounded feedback; do not assume auto retry from instant validation. For multi-step activities, feedback may occur between valid placements without completing; return to active after configured intermediate feedback. Explicitly prohibit new submission while validating or terminal feedback is locked. Unbounded feedback cannot indefinitely block a lesson without creator warning and cancellation/continue policy.

## 8. Input normalization, eligibility and ownership

Define semantic inputs rather than handling DOM events in validators: objectTap(objectId), optionToggle(optionId), pickup/drop(draggableId,targetId,position), connect(sourceId,targetId), removeConnection(pair), reorder(itemId,destination), textChanged(blankId,value), wordPlaced, countIncrement/decrement, strokeCommitted(samples), eraseStroke, regionFill(regionId,color), voiceTranscript(result), puzzlePlacement, storyChoice, submit, requestHint, retry, reset and continue. These names are proposed internal vocabulary; baseline external EventTrigger kinds remain those in 03/21. Additional semantic event names need explicit registry extensions. Distinguish pointer movement preview from a committed semantic input. A pointer down must not immediately award points if drag is subsequently cancelled. Ignore pointercancel, lost capture and out-of-bounds release except as defined by handler. Keyboard and assistive activation must produce the same accepted commands as pointer/touch; prevent duplicate pointer/click and keyboard-generated click handling. Event IDs dedupe actual duplicate delivery, not intentionally separate gestures.

Input pipeline: convert screen coordinates via viewport inverse and object/group transforms; hit-test rendered eligible scene objects; resolve active interaction owner; validate event identity and state; reduce response; emit semantic event once; evaluate submission readiness and configured validation policy. Only actual visible eligible objects within active lifetime receive input. Hidden, off-lifetime, masked-out or runtime-disabled targets are ineligible. Opacity zero eligibility must use the explicit policy from 18; authoring handles are never hit targets in player. Editor lock/hide is separate from runtime eligibility; track disable policy per 15. Disable Object changes input state only, Hide changes visibility; do not make one implicitly modify the other's authored state. Input owner is activity/role, not asset ID. If concurrent nonblocking activities claim the same gesture, reject incompatible authored setup or require explicit owner; never deliver to both by accident. Baseline blocking activity owns the active learner interaction surface; nonblocking input is suspended while blocking unless approved independent ownership and capability. Submit/Continue buttons belong to the correct active activation, not global click callbacks.

For drag and drawing, capture pointer until gesture end, render transient preview in runtime overlay, release on cancellation or scene change. Convert to local coordinates using stable transform snapshot or documented rebase when transform changes; freeze targets during a blocking scene. Use normalized logical positions for touch and keyboard fallback. Do not require precise mouse gestures from children; expose large hit areas, clear labels, focus and accessible alternatives. Validate actual geometry and object role, not only CSS DOM order or nearest index. Reject stale asynchronous recognition, delayed drop callback or button event after scene exit, reset, new attempt or preview disposal. All input must pass coordinator guard before applying state.

## 9. Selection and response state

Single selection replaces previous selection atomically; multiple toggles membership if allowDeselect, respects limit and requiredCount; none records eligible tap/explore events without fabricating selected state. Use stable IDs and distinct sets internally; preserve order only where semantic (sequence, ordered responses). Correct object IDs and option IDs remain authoring data; do not expose answer markers to learner view. A selected visual style is derived from response and configured highlight, not a permanent fill mutation. Selection limit prevents new selection; it does not mean answer is correct. Required count determines readiness, not correctness. For multiple selection instant grading, wait until required count or explicit complete criterion before evaluating full answer; if cardinality is ambiguous require manual submission. A required set can compare equality or allowed any policy as configured; extra wrong selections cannot count as exact success. Selection none with grading requires a meaningful event-based validator (e.g. sequence or tap count).

Response normalization is kind-specific. MCQ shuffle permutes option IDs, not accepted answers. Drag records canonical object/target placement, replacement rules must check capacity and lock; Match uses directed source/target IDs with degree constraints, remove only when allowed. Arrange order uses item IDs, not visual x sort after render. Text editing stores raw learner response separately from normalized comparison, handles IME composition and Unicode. Counting prevents duplicate object count when configured and derives counts consistently with counted IDs; repeated count events use distinct event identities. Drawing stores strokes in drawing-area coordinates, with bounded sample counts and normalized tolerance. Coloring stores region IDs and selected palette values, not pixel screenshots. Voice stores transcript and phase only as required; no raw child audio by default. Puzzle stores runtime placements/rotation independently of authored target geometry. Interactive Story tracks chosen IDs and valid branch targets. Every reset policy is kind-aware; do not clear entire scene or overwrite library artwork.

## 10. Submission and validation contract

Instant and manual submission share one gate. Manual Submit is enabled only when ready, active and not already submitted/validating. Instant validation calls the same gate at a defined semantic checkpoint: tap for single answer, complete selection for multi, placement/connection if configured, completed arrangement, explicit text commit (not every keystroke), count target/checkpoint, completed stroke or manual finish, fill region/required set, recognized transcript or accepted fallback, piece placement and story choice. Distinguish incremental feedback from final submission. Baseline attempts count accepted grading submissions, not every pointer movement, invalid input or hint. If a specialized activity requires per-placement attempts, document and configure its validation checkpoint; expose total attempts and correct/incorrect counts with consistent semantics. Ungraded activities may submit without evaluation; never mark them wrong merely because no answer key exists.

Validators return correct, incorrect, partial or ungraded plus requiredSatisfied and per-role details. Partial is not a score percentage unless a feature defines a metric; no automatic partial rewards. Correct means configured grading criteria satisfied for that checkpoint, not automatically all activity requirements satisfied. Free activities use ungraded and explicit manual/all-required completion. Missing answer key for a graded activity is configuration error; fail authoring validation rather than mark all answers incorrect. Numeric answers compare finite parsed values and tolerance, never implicit coercion of empty input to zero. Text comparison uses documented normalization (case, whitespace, Unicode); preserve raw text for current session only as necessary. Recognition confidence is not pronunciation accuracy. Guided drawing coverage is not artistic quality; free drawing remains ungraded. Validators must not directly play sound, call navigation, mutate score, or advance scene. Errors return structured reason codes; internal exceptions do not count as wrong student answers.

Suggested submission transaction: acquire single-flight token; commit accepted answer snapshot and increment attempts once; set validating; enqueue answerSubmitted; evaluate snapshot; commit result if token still live; enqueue validationResult; evaluate completion; commit completion and enqueue activityCompleted at most once. For synchronous validation, buffer notifications until response/result state coherent. Event dispatcher must see deterministic snapshots and event payloads; do not let submission callbacks reenter validation mid-transaction. For asynchronous grading, answerSubmitted can dispatch while waiting; stale responses rejected. If a submitted rule resets/navigates, cancellation invalidates pending result. Validation error releases in-flight lock, offers retry/fallback without grading penalty; define whether failed provider attempts count separately, proposed no graded attempt for infrastructure failure (track submissions separately if needed with explicit schema). ValidationResult details and submission snapshots are ephemeral typed diagnostic payloads unless persisted schema explicitly added.

## 11. Completion policies and feedback barriers

Completion is a one-way transition per activation, never an event emitted on every correct frame or every selected object. `correct` requires a correct final validation and all required conditions; `submitted` accepts a valid final submission, including ungraded work; `allRequired` evaluates the handler's requiredSatisfied criterion; `manual` waits for explicit Continue from the eligible control; `condition` evaluates a typed data expression through 20. Conditions can be re-evaluated after committed relevant data changes, not continuously in animation frames. A manual continue cannot silently bypass mandatory correctness unless the authored completion policy explicitly allows it. Distinguish a completion condition from an event rule condition. The engine owns terminal completion; event rules can request completion only via a validated shared lifecycle command. If the current action union cannot express Complete Activity, add an explicit extension instead of inventing a runtime action string.

Feedback barriers are separate from grading. `immediate` releases the activity's scheduler barrier once completion is committed and the event dispatcher has processed the synchronous completion boundary; asynchronous nonblocking feedback can continue only while valid in its declared scope. `afterBlockingActions` waits for explicitly awaited bounded groups initiated by result/completion rules, including dependent sequential groups; it must not wait on unrelated background media. `manualContinue` displays a configured accessible continuation affordance after required feedback settles. If no eligible continue object exists, report a configuration problem and use an accessible recovery mechanism rather than freezing the player. On retry, incorrect feedback can have its own bounded waiting group; completion barrier does not release just because feedback finishes. A scene that reaches its end while a blocking activity is unresolved stays in waiting state. Do not mark it completed at a timeout unless a specifically authored timeout/failure policy has that semantics.

Feedback states can apply Show, Hide, Highlight, Change Pose, Change Text, Move, Bounce, Shake, Play Animation, Play Sound/Voice and Data actions through 16–21. UI should show applied actions, not a permanent duplicate feedback form. Example: Correct card → Highlight selected object + Increase Score + Clap Hen + Play Sound; Incorrect card → Shake target + Show Hint Text; Completed card → Show Continue. Run event-relative visual effects on feedback/session clock while scene is frozen. Use same action priority and composition policies as timeline. Retry clears only scope-owned temporary visual contributions and restores configured runtime response, not unrelated project data or editor base attributes. A later action overwriting an appearance contribution must have a deterministic priority/order. Do not resurrect an out-of-lifetime object to show feedback. A feedback target must be active at frozen scene time, including any parent group constraints. If author intends a later reward object, its authored lifetime must cover activation or use supported explicit eligibility semantics. The engine must report this during validation.

## 12. Retry, Reset, Hint and exhausted attempts

`retries.allowed`, optional `maximumAttempts` and `resetSelection` from 03 define baseline policy. Proposed maximumAttempts counts total accepted graded submissions within activation, not additional retries: 3 means initial attempt plus up to two further submissions. Display clear creator labels. Missing maximum = no fixed authored cap, but still bound resource use and allow exit. With resetSelection true, clear selected responses per handler; false preserves editable response except invalid in-flight gestures and transient feedback. For partial drag or matching, lock-correct behavior may preserve accepted placements; define handler reset semantics and show a summary so creator can predict it. Retry increments attempt identity, not the attempts counter until a new valid submission occurs. Clear lastResult only when starting a new attempt; diagnostic history can retain previous result separately. Retry emits activityRetried once after commit. If configured automatic retry is added, it must be explicit, use bounded feedback settlement and same command. No hidden retry timer. `reset` within an activation clears response to initial state, stops owned transient effects and invalidates pending callbacks. Default does not refund scores, restore project variables, regrant once-per-activation rewards, or reset the attempt budget. Reset starts a fresh attempt identity when permitted but not a fresh activation identity. A completed activation cannot be reopened by ordinary reset; restart the scene/session or explicitly author a new activation under navigation policy. If a product requires replay of an activity in place, implement explicit Reopen policy with reward semantics. Do not treat reset as a way to evade maximum attempts.

Hint requests are accepted only in eligible active/feedback states, emit hintRequested once per accepted request and may display a visual hint or play narration. Hints are not submissions. A hint rule should use Show/Play Voice, not recursively invoke Show Hint to generate another hintRequested. If Show Hint is used in a rule, distinguish display from request per 16/21; reject recursive configuration when not representable. Optional hint count, limits, after-attempt trigger and delay are proposed extensions, not baseline fields. Exhausted attempts must not silently award success. Show an actionable learner outcome (retry unavailable, continue ungraded if authored, return or end lesson if configured). For mandatory graded blocking activities with finite attempts, validate an explicit recovery route or safe quit/restart control. Never strand a child in a hidden disabled state. Any forced completion or failure navigation must be semantically distinct from correct completion; extend outcome contract if necessary. Keep feedback accessible in text or visual form in addition to color/audio.

## 13. Event ordering, identity and data integration

Use existing EventTrigger and EventRule types, EventEnvelope and dispatcher from 21. Activity events carry stable session, scene visit/generation, activation, attempt and event identities. No raw DOM events or media bytes in event payloads. Canonical ordering for successful accepted submission: activityInput if applicable, answerSubmitted, validationResult, activityCompleted (if final criteria satisfied). For non-submitting exploration, emit accepted input, then completion only if criterion satisfied; no fabricated validationResult. On activation emit activityActivated; reset/retry emit corresponding event after response state commit. Avoid duplicate event emission by UI, activity handler and scheduler. Typed event queue executes in priority order with stable tie-break, dispatches rules after state commits, and queues derived variableChanged rather than reentering reducers. Completion dependent on changed data is evaluated at a defined event boundary after required synchronous writes; if a rule triggers navigation, cancel obsolete continuation. Conditions should use committed runtime values and stable result snapshots; do not assume an asynchronous action group has finished unless awaited. Prevent cycles via depth/action/event limits from 16/21. Reject reentrant Submit or Complete requests on an already committed activation.

Example authored rules:

| Trigger | Condition | Actions | Frequency |
|---|---|---|---|
| validationResult correct | optional final answer criterion | Increase Score +10, Highlight, Clap | oncePerActivation |
| validationResult incorrect | Lives > 0 | Decrease Lives by 1, Shake | oncePerAttempt |
| variableChanged Score | Score >= 50 AND not BonusUnlocked | Set BonusUnlocked true, Show Trophy | everyEvent with guard |
| activityCompleted | none | Show Continue or Go to Scene | oncePerActivation |

For multi-step activities, put whole-activity rewards on activityCompleted with an explicit success condition if completion is not always graded correct. Put per-item rewards on a typed accepted-item event with dedupe identity keyed by item and activation if such semantics are intentionally supported; this is an extension to baseline rule frequency. Do not use everyEvent Correct for a repeatable tap if one-time rewards intended. Existing rule execution `oncePerAttempt`, `oncePerActivation`, `oncePerSession`, `everyEvent` remain canonical; `oncePerActivity` UI label means current activation, not lifetime of authored ID. A fresh scene visit can create new activation and earn again unless session-level policy selected. Score writes are typed data actions (20), not fields in activity state. Built-in Attempts, Correct Count, Incorrect Count, Activity Completed and response metrics read runtime state. If counters beyond ActivityRun are necessary, maintain explicit runtime extension or derived event history with bounded retention; no separate mutable score. Dynamic text displays bind to variables or read-only built-ins. Apply numeric bounds policy in Data Engine, not custom reducer in activity. Duplicate rewards must be blocked before action executes, including repeated network-like delivery and repeated keyboard activation. Test mode uses separate runtime values; undo/redo is authoring only, not student scoring history.

## 14. Timeline, clocks and overlapping activities

Compiler builds activation/expiry boundaries from enabled I-track clips using 15, stable track order and ID tie-break. At real scene entry, process time-zero boundaries once; a skipped rendering frame crossing activation stops scene clock exactly at earliest blocking boundary. Record processed boundary identity per scene visit. Blocking acquires barrier before dispatching activityActivated. Nonblocking stays active within `[start,end)` and does not pause scene; if unresolved at end, cancel with reason expired, cancel owned feedback and do not silently emit Correct or Completed. A submission accepted strictly before expiry may finish only if explicitly supported by a bounded grace policy; baseline cancel at expiry and discard stale response. A blocking backing clip end has no expiry semantics. Authored timeout is an explicit timer separate from I range, with clock domain suitable for waiting. Scene-time timers freeze during blocking; feedback/session-time timers may run subject to global pause. Timer expiry is a typed event, not implicit wrong answer. Global pause freezes applicable playback/feedback clocks, media and learner input unless a specific accessibility UI operation is allowed; resume from monotonic reference, not elapsed interval counts. On background tab return avoid jumping over pending checkpoint or treating hidden time as learner time unless explicit policy.

Simultaneous blocking activations: proposed stable I track/clip order queue, one active blocking activity at a time, warn creator about same-time overlaps. Process next queued activation at frozen boundary only after current barrier released; no one-frame advance between them. If navigation is accepted, clear old queue and cancel resources. Nonblocking activities can overlap if ownership and roles disjoint; warn or reject shared controls. At blocking activation, suspend concurrent nonblocking input by default; scene window does not advance while frozen; on resume eligibility recomputed from scene time and state. Existing nonblocking feedback policy must be deterministic; propose freeze scene-clock contributions while allow bounded previously started event effects only when not conflicting. Keep barrier tokens tied to activation and generation; one activity cannot release another's barrier. Scene-end processing occurs after boundary events and barriers settle; no repeated sceneEnded. Explicit branching request wins over default sequential navigation in canonical order per 21. Event action Go to Scene should be sequenced after desired feedback if creator wants it visible; immediate navigation cancels old scene effects. Do not store player state in Timeline React component.

Preview modes: editor scrub samples scheduled visuals only; activity marker/Before visual sandbox may be displayed without running rules. Play Scene/Preview Lesson uses actual scheduler and learner interaction. Test Interaction starts isolated activity session at defined activation checkpoint with initial project/scene data (or clearly specified supplied test values), not fabricated prior answers. Show test label and reset control. Seeking during actual interactive test must either restart from explicit checkpoint or use a supported replay snapshot; never reconstruct past scores solely from time. Export linear video cannot reproduce unknown child choices; use explicitly authored linear fallback or chosen test path per 35–36. Interactive export uses same runtime contracts. No fake completion by simply playing through I clips.

## 15. Specialized handler requirements and examples

This section gives common integration boundaries, not a replacement for each activity-specific document. Use source scenario terminology in 23–34. For each handler, implement config validation, initialization, accepted inputs, response reducer, readiness, validator, reset, accessibility and presentation projections. Keep custom UI and learner response metrics local to the handler. Do not fork generic dispatch and lifecycle.

### 15.1 Tap / Click (23)

Use one dynamic panel for all source scenarios. Correct object thumbnails and wrong objects derive from configured roles; select on canvas, mark correct, choose Single/Multiple/None, choose validation, On Tap actions and completion. Select One validates one correct object; Select Multiple waits for required set; Explore uses explored IDs and all-required/manual completion; Reveal uses event appearance actions with required reveal tracking; Trigger uses shared actions without automatic grading; Tap in Order compares stable sequence; repeated/unique count scenario uses tapCount policy; other source scenario variants are templates to preserve in 23. Do not collapse eight source scenarios into only six or invent missing labels without consulting original source. On Tap actions may run for valid input even without grading. Selection and feedback styles are distinct. Correct selections must not leak answer keys. If select none, tap history can still drive sequence/count/explore. Prevent repeated reward on a repeated tap using rule policy and unique IDs.

### 15.2 Multiple Choice (24)

Question object(s) and answer option objects are existing scene instances. Stable option IDs bind to correctOptionIds, never array positions. Shuffle only during initialization with seeded order; preserve order across retry unless explicit reshuffle policy. Visual answer layout horizontal/vertical/grid/custom via authoring tools; layout is not grading. Single, multiple, instant and on-submit; selection limit and required count distinct from correct set. True/False uses two options. Ungraded survey returns ungraded. Submit object is explicit role or generated accessible control. Answer appearance and feedback rules use shared system. Student cannot select options before activation or after completion. Selected option may play audio via accepted input event, not hidden side effect in validator.

### 15.3 Drag & Drop (25)

Draggable and target thumbnail roles, accepted object mapping lines on canvas, capacity and required placements visual controls, snap/bounds, return on wrong, lock on correct. During drag update ghost overlay, commit only on release at valid target. Check target hit geometry, capacity, accepted mapping, locks and ownership. Invalid drop restores prior committed position or configured return target; no fabricated successful pair. Free drag returns ungraded and uses explicit completion. Accepted placement pair includes draggable and target stable IDs; replacement removes old pair atomically if permitted. Snap is visual presentation derived from placement, not permanent scene transform. Keyboard pickup, target cycle, place and cancel are required alternatives. Multiple children cannot use same pointer ownership; support touch with capture. Detailed slot placement and multiple occupancy need deterministic ordering and explicit schema if not represented.

### 15.4 Match Pairs (26)

Select source and target roles, create correct mappings via direct visual connections. Runtime connections are separate overlay with configured style/color, not authored drawing objects. Enforce allowed multiple source/target links, duplicates, lock correct and remove connection. A removed incorrect pair does not rewind score unless explicitly configured data action; avoid repeated correct-pair reward exploitation. Validate exact required pair set or configured partial criterion. Shuffle positions/ordering while preserving endpoint identity. Keyboard choose endpoint then destination; expose connection removal and text summary. Distinguish correct-answer overlay from authored mapping guides.

### 15.5 Arrange Order (27)

Sortable items and correct order use IDs. Preview expected sequence in authoring only. Runtime initialization can shuffle deterministically; avoid returning identical order if configured shuffle requires challenge, with bounded fallback when all permutations equivalent. Reorder by pointer drag, keyboard Move Left/Right/Up/Down or explicit item position. Commit permutation with no missing or duplicated items. Orientation/layout separate from correctness. Snap to slots if configured. Partial correctness can compute position matches only if source policy supports; do not treat percentage as points automatically. Retry respects preserve/reset policy. Completion after correct sequence or explicit submit.

### 15.6 Fill Blanks (28)

Each blank owns stable ID, object, accepted answers, input type, placeholder and limits. Visual canvas editing of text fields and word bank; not a spreadsheet-like form. Allow typing, wordBank and dragWord according to config. Keep raw input for display; normalize only comparison. Use IME composition-safe commit, Unicode segmentation where needed, accessible labels and no autocorrect assumptions. Case sensitivity and whitespace policy explicit; Tamil and other scripts must not lose combining marks. Numeric accepted answer with tolerance; reject nonfinite and ambiguous parse. Word bank assignment follows token identity, capacity and reuse policy (extension if needed). Instant validates committed response when ready, not incomplete keystrokes; on-submit validates all required blanks. Partial reports individual statuses. Reset clears responses per policy, not text design or answer key.

### 15.7 Counting (29)

Countable objects chosen visually. Methods tapUnique, selectiveTap, increment, input, selectQuantity, collect, repeatedEvent use same count state and eligibility gates. Define count min/max/step and duplicate counting behavior. Counted object appearance via response projection or explicit action, not mutation to artwork. Counter display binds built-in count or typed variable (choose one authoritative value; variable update event if deliberately mirrored). Validate target count and unique countable IDs, decrement when allowed. Uncount removes ID and adjusts value atomically. Collection uses accepted destinations and ownership. Count repeated events with identity, not frame polling. Never count a rejected drag or repeated delivery twice.

### 15.8 Drawing / Tracing (30)

Draw region and reference path in canvas; stroke order, start/end, brush, tolerance and coverage controls. Store finite sampled local points, pressure optional, timestamps monotonic relative gesture. Resample for metric calculation independent of display zoom and pointer frequency. Guided validation uses explicit stroke matching, coverage, accuracy and optional direction/order; do not award correctness solely for number of strokes or proximity at one point. Free drawing ungraded, manual finish. Eraser and undo affect runtime strokes only, separate from authoring history. Bound point count and processing cost; worker may compute metrics with request token. Render reference guide separately from learner strokes. Provide alternative accessible exercise where precise drawing cannot be performed; no claim of equivalent grading without defined alternative criteria.

### 15.9 Coloring (31, provisional)

Choose regions and palette with thumbnails; expected colors per region for graded mode, free coloring ungraded. Region identity may reference artwork node; validate asset edits preserve or repair mapping. Fill updates runtime regionColors; never rewrite source SVG. Tolerance must specify color space/metric before use; exact palette identity is baseline safe comparison. Respect undo/reset flags and required region count. Provide accessible region list and color names, not color-only task instructions. Arbitrary flood fill on raster image requires separate geometry/segmentation support; do not claim it works from vector region model alone.

### 15.10 Voice Answer (32)

Use voice control object, expected answer list, language, recording limit, recognition timeout, retry and playback policy, optional text fallback. See section 16 for resource handling. Phase ready/listening/processing/failed/finished is specialized state, not replacement for generic lifecycle. Explicit record/stop consent, capability detection, visible microphone indicator and cancellation. Transcript validation is text matching per configured normalization; pronunciation assessment requires actual assessment adapter with documented score meaning, not browser recognition confidence. Ungraded speech submission is valid where configured. Never penalize inability to access microphone as incorrect. Provide text fallback where appropriate and clarify if it changes pedagogical criterion. Do not store child recordings by default.

### 15.11 Puzzle (33, provisional)

Pieces and target positions/rotation reference stable scene instances. Shuffle initialization seeded, snap distance in documented coordinate space, rotation tolerance normalized angular difference, optional lockCompleted. Piece placement commits after release; target slot ownership must be unique or explicit multi-occupancy. Validate all required pieces with position and rotation criteria; render snap preview without mutating authored targets. Keyboard choose/move/rotate/place alternative. Puzzle image slicing generation and irregular interlocking geometry require explicit artwork support; baseline manually assigned pieces and targets.

### 15.12 Interactive Story (34, provisional)

Choice objects map to destinationSceneId and optional typed condition. Determine eligibility from committed data before selection, recheck at accepted click. Valid choice is usually ungraded, not inherently correct/wrong. Record choice history according to config; navigate via scheduler after required feedback and completion, not directly inside click handler. Fallback scene handles no eligible choices only when authored; report invalid branch references. Backtracking/history and save progress require explicit product policy, not implicit project autosave. Cycles in authored story may be intentional; bound automatic transitions per 21 without disallowing deliberate learner-controlled loops. Distinguish current session progress from authored lesson.

## 16. Voice, media, asynchronous processing and learner privacy

Create capability ports for microphone capture, recognition, optional pronunciation assessment and temporary audio playback. Browser-specific availability is detected at runtime; no assumption all languages or browsers work offline. Mock adapter provides deterministic fixture transcripts for development, clearly labeled Test Mock, never presented as real recognition. Creator narration recording (19) and student voice answer are different workflows and storage policies. Request microphone only after explicit learner gesture, show listening state and stop control, stop all media tracks on stop/cancel/timeout/scene exit/disposal, release object URLs and listeners. If permission denied, no device, unsupported language, network failure or timeout, show safe actionable state and fallback when configured. Do not automatically retry permissions or upload recordings without disclosure. Send only necessary data to configured provider, subject to appropriate consent and retention controls, particularly for children. Default raw child audio is ephemeral, not persisted in project, debug logs, exports or telemetry. Temporary playback if allowed uses session-owned resources, released on retry/reset/exit; provider storage policies must be separately verified. Transcript is personal learner data; minimize retention and redact default diagnostics. No claim of child privacy compliance from code structure alone; deployment needs jurisdiction-specific review. No real provider selected or verified by this document.

Asynchronous operations use tokens `(sessionId, generation, sceneVisitId, activationId, attemptId, requestId)`. Check token on resolution before mutation. Cancel with AbortController or adapter-specific disposal; if backend cannot abort, ignore stale result and release resources. For worker geometry validation and speech, capture immutable answer snapshot. Timeout ends pending state without fabricated result. Avoid unbounded queued Promise tasks. Use capability errors distinct from wrong answers. A validation request must not retain old audio handle after a new recording starts. When global pause occurs during recording, propose stop/cancel recording with visible retry instead of assuming microphone pause works; verify adapter support. Do not record background or other tabs silently. Restrict file upload/recording size and duration via explicit product settings. Do not introduce voice cloning or automatic identity inference.

## 17. Runtime presentation and accessibility

Player presents lesson artwork with interactive role affordances: focus ring, hover/pressed state, selection, drag ghost, connection line, slot highlight, text field, brush cursor, microphone status, hint/feedback and continue control. These are runtime projections, not editor overlays. Keep authoring correct markers and mapping lines hidden. Use text/icon as well as color for correctness. Provide meaningful accessible names for objects and controls; if an illustration is an answer, label should reflect intended task without revealing answer key beyond educational design. Ensure large touch targets, keyboard focus order based on authored/semantic layout, visible focus, screen-reader status announcement for validation and score changes without excessive repeated messages. Offer reduced-motion alternative to Shake/Bounce/flash feedback; avoid rapid flashing and rely on non-motion cues. Audio instructions require visual/text alternative where possible. Test Tamil and English, zoom, keyboard and touch. Canvas-rendered interaction needs accessible DOM semantics synchronized with runtime, not inaccessible GPU-only click targets. Do not create duplicate focusable controls causing repeated submission. Focus restored to activity on retry; after completion focus Continue or next meaningful content. Do not trap focus except proper modal. User can pause/exit lesson safely. The product target is usable child-facing interaction, not merely visually attractive authoring.

## 18. Authoring commands, validation and persistence

Suggested commands: CreateActivityFromTemplate, AttachExistingObjects, UpdateActivityConfig, AssignActivityRole, SetCorrectAnswer, SetSubmissionPolicy, SetCompletionPolicy, SetActivationPolicy, UpdateActivityClipRange, AddFeedbackRule, AddActionToRule, DuplicateActivity, RemoveActivity, RepairActivityReferences. These names are proposals; integrate existing command bus. Each command validates references and performs one undo transaction. Drag role assignment and reordering are grouped gestures; typing fields commit at sensible boundaries. Validate on edit with draft diagnostics and strict pre-preview/publish checks. Check type discrimination, required roles, nonempty graded answer keys, unique IDs, target existence and compatibility, supported action/condition references, completion reachability, submit/continue availability, selection limits, target capacities, valid thresholds, active object windows, overlapping ownership, voice capabilities, feedback boundedness and attempt recovery. A warning may allow authoring but block publication where runtime cannot be safe or meaningful. Unsupported schema extensions must be flagged rather than dropped on save. Use centralized reference index and atomic migrations. Store only authored configuration, clips, rules and asset references in project repository; runtime responses isolated from editor autosave. If optionally saving learner progress in future, use separate consent-governed repository keyed by learner/session/version, not project document; migration and resume policy needed. Export authoring project may contain answer keys; published client-side interactive package cannot guarantee secrecy against technical inspection. If high-stakes grading requires secure answer keys, server-side grading is separate architecture outside this local mock baseline. Do not claim local client is tamper-proof.

## 19. Example: complete activity setup and execution

Scenario: The Number Workshop, Scene 02, Count the apples. 10-second authored scene. Hen and three fruit objects active throughout the waiting point; text question `Tap the apple!`, score display bound to project variable Score initial 0. Activity template Tap / Click Select One on I1 starts at 6000 ms, blocking, instant validation, correctObjectIds=[Apple01], selection single, completion correct, retry allowed, maximumAttempts unset, feedbackBarrier afterBlockingActions. The clip has positive marker backing range per 15, not a response duration. Author selects Apple, Banana, Grapes on canvas, marks Apple correct, chooses outline highlight. No separate correct-feedback form. In Interaction States Correct card, add Highlight Apple (1000 ms), Play Animation Hen Clap (1500 ms), Play Sound Celebration (actual asset length or bounded window) and Increase Score by 10 oncePerActivation. Set action groups so data reward is immediate and feedback effects run in parallel with bounded wait; use ordered groups, not guessed parallel graph edge. Incorrect card: Shake tapped object for 400 ms, Change Text to Try again, bounded retry feedback; retry command reactivates after feedback if authored or learner chooses retry. Before card sets question visible via supported action if needed. Completion rule may show Continue only if manual barrier configured, otherwise no duplicate resume action.

Execution trace: scene starts, narration on A1, scene clock reaches 6000; activityActivated event commits, scene clock freezes and timeline audio pauses. Learner waits 12 seconds. Tap Banana accepted → selection state Banana → activityInput tap → answerSubmitted attempt 1 → validationResult incorrect → feedback actions → retry permitted. Score remains 0. Retry clears response and temporary feedback, new attempt identity. Tap Apple accepted → answerSubmitted attempt 2 → validationResult correct → completion criterion true → activityCompleted once; Correct rule executes score +10, feedback starts; score display updates via binding. Repeated tap during feedback or after completion rejected. After all required feedback groups settle, release barrier once; resume scene at 6000 and play remaining timeline audio from appropriate offset. Authored duration remains 10000 ms, real elapsed longer. If learner navigates during feedback, cancel old scene resources; if preview is stopped, no score written to authored project. Restart Test Interaction resets isolated score to initial; save/reopen project keeps configuration, not student's answer. Scrub past 6000 in editor samples visuals without triggering any grading or points.

Variation: Explore four fruits with no grading, completion allRequired. Record unique explored IDs, play voice on first tap if rule configured, show each label using appearance action, complete when all required IDs explored. No incorrect results. Variation: nonblocking optional tap prompt at 2000–5000 ms, learner ignores it; at 5000 cancel unresolved activity, no reward, scene continues. Variation: Correct answer unlocks bonus when score reaches 50; variableChanged rule checks Boolean guard, sets it true and shows trophy exactly once per intended session. Never create separate duplicated score counters in each example.

## 20. Implementation structure and phase gates

```
src/domain/models/activity.ts                 # existing canonical union
src/domain/schemas/activity.ts                # validation and migrations
src/registries/activityRuntimeRegistry.ts     # exhaustive typed handlers
src/registries/activityUIRegistry.ts          # inspector and presentation definitions
src/engines/interaction/lifecycle.ts          # statuses and commands
src/engines/interaction/inputRouter.ts        # ownership and normalized inputs
src/engines/interaction/submission.ts         # single-flight validation
src/engines/interaction/completion.ts         # completion and barrier requests
src/engines/interaction/response/             # kind-specific pure handlers
src/engines/interaction/eligibility.ts        # roles and active lifetime
src/runtime/session/interactionCoordinator.ts # event/action/scheduler orchestration
src/ports/voice.ts                            # capability contract
src/adapters/media/voice/                     # browser/mock/provider adapters
src/features/activities/                      # template catalog and commands
src/components/properties/                    # shared controls
src/components/canvas/activityOverlays/       # authoring/runtime separated
src/components/timeline/InteractionStates/    # rule projection
src/workspaces/scene/                         # existing shell integration
```

Paths are suggested, adapt to actual repository layout. Avoid parallel stores for activity and scene data; use Zustand selectors for editor/session projection and immutable engine commands; high-frequency gestures use transient state and commit semantic inputs. SCSS/BEM class examples `activity-inspector__role-grid`, `activity-inspector__role-card--correct`, `interaction-states__card--selected`, `lesson-activity__choice--selected`, `lesson-activity__choice--disabled`. No inline static CSS; dynamic geometry/renderer values are allowed under 01. Reuse design tokens and primitives. UI components do not own event dispatch logic. Virtualize large lists where measured necessary, cache hit geometry and references by revision, avoid rebuilding entire scene for each pointer move, bound event log and stroke samples. Use immutable state updates and derived selectors. Do not optimize away validation or deterministic ordering.

Phase 1: audit existing models, behavior records, timeline, action dispatcher, player and original activity sources; map exact existing fields and identify migrations; create fixture tests before changes. Phase 2: pure lifecycle and typed registry with Tap/Click and MCQ baseline, submission/validation tests. Phase 3: scheduler activation/barrier and shared rule/data integration; real preview/test session, correct/incorrect/retry/score regression. Phase 4: shared activity library, visual roles, inspector and Interaction States; real commands, undo and save/reload. Phase 5: drag/match/arrange/fill/count handlers and keyboard/touch input. Phase 6: drawing/color/puzzle and story handler after dedicated specs; voice capability adapter and privacy controls after 32. Phase 7: integration and accessibility, playback/export parity, migration and robustness tests; record unsupported features. Each phase must compile/typecheck and run relevant tests; do not report implementation done just because mock UI renders. Preserve existing working functionality and avoid destructive refactor without migration.

## 21. Acceptance and regression tests

| ID | Test | Expected outcome |
|---|---|---|
| IE-01 | Activate at scene time zero | One activation event, no missed boundary |
| IE-02 | Skip frames across blocking activation | Freeze exactly at start; no later scene event processed |
| IE-03 | Wait 30 seconds | Authored scene time unchanged; configured feedback/session clock policy applies |
| IE-04 | Two same-time blocking clips | Stable queued order; only one owns input; warning visible |
| IE-05 | Nonblocking expires unresolved | Cancel, no correct/completed reward |
| IE-06 | Tap object outside lifetime or hidden/disabled | Rejected input; no attempts or score changes |
| IE-07 | Pointer and click duplicate delivery | One accepted semantic action |
| IE-08 | Multiple selection below required count | No premature full grading |
| IE-09 | Manual submit twice rapidly | One in-flight submission and result |
| IE-10 | Wrong, retry, correct | Attempt count two; new attempt ID; one completion |
| IE-11 | Correct tap repeated | One score reward per configured frequency |
| IE-12 | Reset after reward | No implicit refund or re-award; same activation |
| IE-13 | Finite attempts exhausted | Explicit recovery/continue/exit; no false correct result |
| IE-14 | Explore all without grading | Completion once; no invented incorrect result |
| IE-15 | Partial result | Correct semantic grade; no automatic points |
| IE-16 | Feedback group waiting | Resume only when required bounded groups settle |
| IE-17 | Looping unbounded feedback | Validation warning/error, no silent infinite barrier |
| IE-18 | Navigate during asynchronous validation | Stale resolution discarded, resources disposed |
| IE-19 | Hint rule re-requests hint | Cycle prevented with diagnostic |
| IE-20 | Shuffle MCQ | Correct IDs stable across deterministic seeded order |
| IE-21 | Drag over full target | No invalid placement, restore prior position |
| IE-22 | Match remove locked correct connection | Rejected, no state corruption |
| IE-23 | Arrange reorder | Valid permutation, keyboard parity |
| IE-24 | Tamil IME composition | No premature validation or broken grapheme input |
| IE-25 | Empty numeric text | Not converted silently to zero |
| IE-26 | Count same unique object repeatedly | Count increments once |
| IE-27 | Guided stroke at different zoom | Equivalent logical metric within tolerance |
| IE-28 | Free drawing/coloring | Ungraded completion, no false failure |
| IE-29 | Microphone denied | Actionable failure/fallback, no incorrect grade |
| IE-30 | Late voice response after retry | Ignored, recording resources stopped |
| IE-31 | Story target removed | Authoring reference validation blocks broken branch |
| IE-32 | Scrub over interaction | No real grading, data writes, navigation or mic |
| IE-33 | Test Interaction then close | Authored project unchanged |
| IE-34 | Duplicate/delete activity | References remapped or explicitly repaired atomically |
| IE-35 | Save/reopen | Config, roles, rules and timing preserved; learner state absent |
| IE-36 | Preview vs interactive player | Same accepted event trace for same seed and inputs |
| IE-37 | Keyboard/touch and reduced motion | Equivalent semantic response, accessible feedback |
| IE-38 | Switch properties/Mapping | Same rule edits and undo history |
| IE-39 | Global pause and resume | No uncontrolled input/media or elapsed clock jump |
| IE-40 | Malformed imported config | Structured diagnostic, no runtime crash or silent fallback |

Test pure reducers and validators with Vitest, repository/command and runtime integration with fixtures, React Testing Library for inspector controls, Playwright for real browser workflows and accessible interaction. Use fake monotonic clock and deterministic random seed in tests, real media fixtures where applicable, mocked voice only labeled. Verify compiled runtime state and event logs, not screenshots alone. Test all 12 handlers independently and together in multi-scene lessons. Include negative tests for invalid IDs, disabled targets, unsupported capability, stale callbacks, cancellation, duplicate events and malformed project data. Record test commands and actual results in implementation phase; this specification has not executed application tests.

## 22. Decision register and definition of done

Proposed decisions requiring repository verification: maximumAttempts counts submissions; reset preserves reward ledger and attempt budget; retry new identity but counts on next accepted submission; completion committed separately from feedback settlement; default nonblocking expiry cancels; simultaneous blocking queue stable ordering; blocking input owns learner surface; nonblocking input suspended during blocking; text instant grading on commit; infrastructure failure not graded wrong; feedback waits only bounded owned groups; no raw child audio by default; fresh Test Interaction with explicit test values; no runtime progress in project autosave. Confirm with source-specific documents and actual model. Explicit schema extensions may be needed for specialized input events, per-item reward identities, automatic retry, exhausted-attempt outcome, hint limits, richer response metrics, explicit Complete Activity action, arbitrary target + activity pairs, persisted progress and advanced coloring/puzzle/story configurations. Do not silently add fields to runtime JSON or claim unsupported features implemented. Exact voice/browser compatibility and production consent/retention need separate verification. Actual repository has not been audited, modified or tested during document creation.

Definition of done: all supported activity kinds registered and type-safe; same lifecycle and event/data/action engines used; authored configuration and runtime state isolated; direct canvas role assignment and visual-first contextual controls work; feedback and completion consistent in timeline/preview/player; retries and duplicate reward prevention verified; real capability errors handled; dependency-safe save/load and undo; accessible learner input; no fake controls or false support claims; tests pass and unresolved extensions documented. Next document 23-ACTIVITY-TAP-CLICK.md specifies the first full activity family using this engine.
