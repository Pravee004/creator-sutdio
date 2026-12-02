# 21 — Mapping & Events

**Project:** Canopy Studio  
**Status:** Implementation specification; not implementation evidence  
**Dependencies:** 02 System Architecture, 03 Data Models, 04 State and Persistence, 05 Design System, 06 Workspace UI, 07 Scene Mode, 09 Properties, 10 Scene Management, 15 Timeline, 16 Shared Action Engine, 20 Data Variables Conditions. Coordinate with 22 Interaction Engine and 35 Playback Engine.

## 1. Purpose and product boundaries

Mapping is a visual, no-code view of the relationships between semantic events, conditions, action groups and lesson progression. It is not a Scratch-style programming canvas with draggable code blocks. Teachers should be able to read a rule as a sentence: **When the student chooses the correct answer, increase Score by 10, highlight the apple, play the celebration and continue the lesson.** The same rule must be editable in the activity inspector and in Mapping, with neither surface owning a separate executable representation.

The approved workspace has exactly two modes, Scene and Design. Mapping belongs to Scene. Use the left navigation rail, one contextual left panel and a main graph surface that replaces the canvas when expanded. No permanent right sidebar. Keep video and interaction inside the same scene. Do not require Mapping for ordinary correct/incorrect feedback, simple conditions, or scheduled motion. Use Mapping for inspecting relationships, multiple triggers, conditional branches, data dependencies, advanced ordering and navigation. Design Mode contains no Mapping or student data.

Original requirements retained: visual connections rather than programming blocks, scene and object actions, visual condition controls, reusable variables and score actions, shared activity engine and timeline-based video timing. Documents 03, 16 and 20 are the canonical starting contracts. This document proposes a concrete projection and authoring workflow; it does not assert that these features already exist in the repository. Inspect the actual repository and preserve compatible working behavior before migration.

### Non-goals

- Arbitrary executable JavaScript, general-purpose graph programming, unrestricted loops or network requests authored by teachers.
- A second timeline, a second interaction engine, graph edges as a second source of truth, or an additional Studio mode.
- An always-on graph alongside a permanently reduced canvas; open expanded Mapping only when useful.
- Automatically running actions when selecting nodes, editing a rule, moving a node, scrubbing or viewing a feedback state.
- A cloud workflow service or external automation backend. Local functional mock repository and runtime are sufficient for the baseline.

## 2. Workspace layout

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Canopy Studio / The Number Workshop       Scene | Design      Export Preview │
├──────┬───────────────────────┬───────────────────────────────────────────────┤
│Scenes│ Mapping               │ ‹ Back to Canvas   Scene 02   Fit  100%       │
│Layers│ [Search rules...]     │ + Event   + Condition   + Action   Test        │
│Assets│ Scene events          │                                               │
│Acts  │  Scene starts         │  [Correct Answer] → [Reward] → [Feedback]      │
│Data  │ Activity events       │                          ↓                    │
│Props │  Correct answer       │                     [Next scene]              │
│Map   │  Incorrect answer     │                                               │
│      │ Selected rule         │  [Score changed] → [Score ≥ 50?] ─ Yes ─ Trophy│
│      │  Name / Enabled       │                           └── No ─ Continue   │
│      │  Trigger / Conditions │                                               │
│      │  Actions / Execution  │                              [Minimap]        │
├──────┴───────────────────────┴───────────────────────────────────────────────┤
│ Timeline (same bottom workspace, optional collapsed height)                  │
└──────────────────────────────────────────────────────────────────────────────┘
```

The diagram is structural, not a requirement for a second inspector. The rail remains 52 px by previous default; contextual panel 320 px resizable 280–420 px; graph toolbar uses the same compact density and dark tokens as 05. The main editor area owns the graph viewport; timeline retains its same bottom region with independent collapse state. Preserve prior canvas zoom, pan, selection, playhead, panel width and scroll on entry and return. On narrower supported desktop widths (minimum target 1024 px), collapse the timeline or left panel explicitly, put secondary toolbar controls into overflow, never add a right panel. The graph should not change project artboard dimensions. Timeline is read-only during active Test if authored mutations are blocked by test-session policy; graph selection must never trigger a seek by itself.

### Left panel, collapsed Mapping mode and expanded Mapping

Clicking Mapping rail initially opens rule summaries without replacing the canvas. Group summaries by selected scene, activity, object and data trigger, with filters and a visible count. Each row: category icon, human-readable event, action count, enabled state, optional warning. Selecting opens the rule details in the same panel. `Open Mapping` expands the main surface and centers the selected rule. The left panel toggles between rule list and selected-node inspector; back navigation preserves search and scroll. On `Back to Canvas`, restore prior canvas selection if still valid; if deleted, choose nearest valid scene context and show no stale selection. Do not create an implicit new rule on opening Mapping.

The graph toolbar contains Add Event, Fit View, zoom, auto-layout, filter, Test and back. Add Condition and Add Action are enabled only when context supports a valid insertion. Undo and redo use global authored history, not a separate graph history. Keyboard-accessible list mode offers identical semantic operations. Minimap is optional when graph exceeds viewport; minimap and filters never change execution. Show an unsaved indicator only for actual authored changes or separately pending presentation metadata, consistent with 04.

## 3. Visual language and node system

Use dark surfaces #14141C, #1C1C26, #242430, border #343440, primary accent #8B7CF6, selection #B6A5FF, primary text #F2F2F5, secondary #9B9BAA. Use Inter and shared UI components; 12–13 px labels, 13–14 px node titles, 28–32 px controls. Suggested node widths 220–280 px, header height 32 px, padding 12 px, corner radius 8 px. Text must remain readable at default zoom. Selected nodes use accent border; category icons and labels remain present regardless of color. Correct and incorrect indicators use text and icon in addition to success/warning colors. Avoid red/green-only branches, large saturated cards, dense property forms and tiny unlabeled connection targets.

| Node | Card contents | Input/output ports |
|---|---|---|
| Event | Trigger label, target thumbnail, enabled/priority metadata | No input; one rule flow output |
| Condition | Readable sentence and ALL/ANY summary | One input, True and False outputs |
| Action group | Sequence/Parallel, wait policy, action count | One input and continuation output |
| Action | Icon, name, target, concise value/timing summary | Inside group, ordered or parallel member |
| Navigation action | Destination scene thumbnail and name | Action member; terminal behavior warning when applicable |
| Empty branch | Add Action affordance | Authoring placeholder, not persisted behavior |
| Missing reference | Original identifier or safe cached label, repair control | Disabled execution until repaired |

Action cards reuse document 09 components: ActionCard, AddActionMenu, CanvasPicker, ThumbnailPicker, NumericScrubInput, TimingControl and ConditionBuilder. Clicking a node exposes only its fields in the left panel, not a form inside every node. A rule card may expand to show its actions. A collapsed group preserves group order and displays badges such as `3 actions · Parallel · Wait for all`. Sequence shows numbered rows; parallel shows members sharing an origin but still lists deterministic admission order. An empty otherwise branch means do nothing, not a hidden next-scene action. Add nodes from contextual plus menu or accessible keyboard button. Do not show decorative ports that cannot produce a valid connection.

Connection lines use neutral color and clear arrowheads. True/False ports include textual labels. Dashed lines can indicate derived references or dependencies, never indistinguishable from execution edges. A scene destination card is a reference, not an executable event node. Cross-scene navigation opens the destination scene on request; do not recursively expand an entire project graph by default. Zoom maintains hit target size in screen space for connection handles where possible; keyboard connection alternative is always available.

## 4. Canonical rule model and projection

Use existing document 03 definitions exactly where supported. The following is a recap of the canonical rule structure, not a competing model. Existing IDs are branded according to the domain model.

```ts
interface ActionGroup {
  id: string;
  mode: 'sequence' | 'parallel';
  actionIds: ActionId[];
  wait: 'none' | 'all';
}
interface EventRule {
  id: RuleId;
  sceneId: SceneId;
  name: string;
  enabled: boolean;
  trigger: EventTrigger;
  condition?: Condition;
  then: ActionGroup[];
  otherwise: ActionGroup[];
  priority: number;
  execution: 'everyEvent' | 'oncePerAttempt' | 'oncePerActivation' | 'oncePerSession';
}
interface MappingLayout {
  sceneId: SceneId;
  positions: { nodeKey: string; x: number; y: number }[];
  viewport: { x: number; y: number; zoom: number };
}
```

A rule owns ordered groups for each branch; groups reference canonical Action records. One event action has one owning rule branch/group by baseline policy; duplicate to reuse independently. Do not attach an event-owned action to an object's scheduled timeline list. A scheduled action can be cloned to event context through an explicit command that validates timing and target. No executable React Flow graph, no serialized functions, DOM events or media handles. Stable IDs survive rename, reorder, reload and graph layout changes. Positions and viewport are presentation metadata, not execution order.

Project rule data is authoritative. Project-scoped variables do not imply project-global rules in the baseline: rules have a scene owner. A global rule facility would require an explicit scope and routing extension; do not silently execute the same rule in all scenes. Scene links are stable IDs, not indexes. Rule conditions reference stable IDs and typed operands. Display labels are derived selectors. Rename a variable or scene without rewriting its references. No copy of `onCorrectActions`, `mappingActions` or `feedbackActions` persisted next to canonical groups.

### View projection contract (illustrative UI types)

```ts
type MappingNodeKey = string;
type MappingBranch = 'then' | 'otherwise';
type MappingNodeRef =
  | { kind:'event'; ruleId:RuleId }
  | { kind:'condition'; ruleId:RuleId }
  | { kind:'group'; ruleId:RuleId; branch:MappingBranch; groupId:string }
  | { kind:'action'; ruleId:RuleId; branch:MappingBranch; groupId:string; actionId:ActionId }
  | { kind:'emptyBranch'; ruleId:RuleId; branch:MappingBranch };
interface MappingProjection {
  nodes: readonly MappingNodeView[];
  edges: readonly MappingEdgeView[];
  diagnostics: readonly Diagnostic[];
}
```

Derive node keys from collision-safe tuples of identity and kind. Do not use array index or display name. `MappingNodeView`, `MappingEdgeView`, `Diagnostic` are UI projections/adapters, not new persisted semantics. Build edges from trigger → condition (when present) → first group for selected branch → subsequent group. Each group renders member actions and order. Parallel group expansion is a visual projection, not a general graph fork/join program. Layout metadata can survive reordering if stable keys still resolve; prune orphan positions on explicit cleanup or load repair. If condition absent, only then branch is executable. Do not allow otherwise groups to become silently unreachable; removing a condition with existing false branch requires explicit decision to delete or move groups. Keep projection deterministic for fixture testing.

## 5. Event catalog and semantic triggers

Use these exact discriminants from document 03. UI-friendly labels can differ; stored IDs and types must not.

| UI event | Canonical trigger | Required context | Semantics |
|---|---|---|---|
| Scene starts | sceneStarted | scene owner | Once at actual scene entry, not every render |
| Scene ends | sceneEnded | scene owner | At natural completion boundary after eligible blocking work |
| Object tapped | objectTapped | objectId | One accepted semantic tap, not raw down/up |
| Activity starts | activityActivated | activityId | New activation, not retry |
| Answer submitted | answerSubmitted | activityId | Accepted submit operation |
| Correct answer | validationResult correct | activityId | One accepted correct validation result |
| Incorrect answer | validationResult incorrect | activityId | One accepted incorrect result |
| Partially correct | validationResult partial | activityId | Supported graded partial result |
| Ungraded result | validationResult ungraded | activityId | Non-graded completion/result when emitted by activity |
| Activity completed | activityCompleted | activityId | Committed completion, not every correct tap |
| Hint requested | hintRequested | activityId | Accepted hint request |
| Activity reset | activityReset | activityId | Canonical reset lifecycle event |
| Activity retried | activityRetried | activityId | New attempt within activation |
| Activity input | activityInput | activityId + event | tap, drop, connect, stroke, count, listening, processing |
| Timer elapsed | timerElapsed | timerId | Terminal threshold reached once per timer run |
| Variable changed | variableChanged | variableId | Effective committed value changed |

Scene lifecycle and input events must be emitted by runtime orchestration/interaction commands, not UI component mount handlers. Activity-input trigger is not a guarantee of correctness: selecting the wrong object can be accepted input. Use validationResult or an explicitly supported accepted-correct event when granting points. Do not run both a generic objectTapped reward and a correct-answer reward for the same interaction unless teacher deliberately configures both and understands the consequence. Provide overlap diagnostic for rules affecting same score source. Object input routing belongs to 22; hidden, disabled, locked-for-runtime or out-of-lifetime objects are not eligible. Editor lock alone does not imply learner input disabled.

### Candidate extensions, not baseline triggers

List changed, threshold crossed, drag started, drag cancelled, matched pair accepted, counting target reached, drawing completed, voice timeout, object hover, keyboard shortcut, explicit broadcast/receive and named custom events require typed registry entries, event payload definitions, validation, persistence migration and tests. Do not fake a trigger by aliasing it to unrelated `activityInput`. Avoid exposing unavailable options. A true threshold crossing needs old/new typed operands; simply testing Score ≥ 50 after any change is a level condition, not crossing detection. Use variableChanged + oncePerSession for one-time bonus as supported now. Timer warning at remaining 5 seconds is distinct from timerElapsed; requires typed threshold event or another supported evaluated boundary. Do not implement polling rules on every frame. Advanced scheduled marker events need explicit model support; scheduled visual actions already belong in Object Timeline.

## 6. Create, edit and organize rules

The simple flow is available from left Properties: select activity, open Interaction States, choose Correct, press plus and pick Increase Variable. If no matching canonical rule exists, create one with trigger `validationResult correct`, then one group and action. Select default oncePerActivation for a one-time completion reward only when correct result means completion; specialized multi-item activities need per-accepted-item policy. Do not silently merge distinct existing rules with different execution policies. Offer a rule selector or create a new rule explicitly when ambiguous. Confirm action configuration with valid typed fields. Incomplete configuration can remain a UI draft; commit only valid action plus owning group transaction. Existing disabled invalid authored content may remain repairable as imported data, but must not execute.

Advanced flow: Mapping → Add Event → choose event category → select scene object/activity/variable/timer by visual picker → choose optional condition → add actions. Name suggested from trigger, editable inline; names need not be unique identifiers. Enter creates or confirms; Escape cancels draft. Dragging node moves presentation only. Reorder groups or actions with handles or Move Up/Down menu; each completed reorder one undo entry. Duplicate rule clones owned action IDs and group IDs; original and duplicate independent. Warn duplicate rules may award score twice. Default duplicated rule disabled until creator reviews, proposed safety policy; do not consume original execution identity. Disable toggles authored `enabled` and excludes from compilation/admission. Editing disabled rules is allowed. Delete rule previews owned action count and usage; removes owned actions only if unreferenced, never removes asset/data definitions or scheduled actions. Delete group with members needs explicit confirmation or move members. Undo restores exactly the prior record IDs, branch order, references and enabled state.

Rule filter options: All, Scene, Selected Object, Selected Activity, Data/Timer, Disabled, Issues. Filters are UI-only. Search by rule name, event, target and human-readable action label; never change rule membership. Sorting list by label is presentation only; priority control is explicit execution change. Show priority in advanced details, not graph position. A list view must disclose `everyEvent`, `oncePerAttempt`, `oncePerActivation`, `oncePerSession` in readable language.

## 7. Conditions and branch editing

Reuse document 20 `Condition` and `ValueRef`; do not invent a condition graph language. One optional guard per rule, represented as a nested ALL/ANY/NOT expression. UI uses compact sentence controls: `[Score] [is at least] [50]`, plus Add condition and group buttons. Operand selection filters compatible data types and scopes. Numeric operators require finite numbers, string contains requires compatible text or list operand, Boolean comparisons only supported equality operations. Exact equality by default; no implicit string-to-number conversion. Empty groups invalid. NOT of an invalid operand remains an error. Short-circuit left to right, proposed existing limits depth 12 and 128 nodes (20). Show current values only in Test, never change authored initial values during test. Preview conditions using sample inputs with clear simulation label.

True branch and False branch each contain ordered action groups. When condition is absent, only then is available. True/False indicates guard result at rule admission; it does not change if the rule later modifies a variable. Example: `On Correct → if Score ≥ 50 → increase Score by 10` checks pre-increment score. If the intention is to unlock a trophy after reaching 50, use another rule triggered by Score changed. Do not automatically evaluate conditions between action groups in the baseline. Nested sequential branching and merging arbitrary graph paths are extensions; support through new typed semantic step model and migration only after product review. False branch does not represent execution failure. Invalid condition yields diagnostic and neither branch; do not treat missing values as false. A valid false evaluation can consume a once-per-session admission key under document 16 semantics; for threshold rewards, use everyEvent plus explicit one-time gate or a guard that is only admitted on qualifying crossing extension. See worked example below.

## 8. Action groups, ordering and execution controls

Use shared action picker from 16, context-compatible categories only. Motion and appearance configure target and object-local or event-relative timing using 17/18. Event relative timing must follow shared action schedule type from 03/16, not store separate graph duration. Character animation chooses existing sequence; no new pose duration field. Audio feedback uses event actions; regular narration remains A-track clips. Data uses typed operations in 20. Activity commands route through 22, not direct runtime mutation. Navigation is a controlled request to scheduler.

Groups are ordered; within each group choose Sequence or Parallel and Wait for all or Continue immediately. A sequence admits next member after previous settles; parallel admits all in listed order at same logical origin. Wait all delays next group until settled. Continue immediately allows next group to start while current group's own chain runs. Sequential group with wait none does not turn members parallel. Synchronous data mutations are committed in deterministic order even inside parallel group. Warn if parallel actions write the same variable or exclusive visual channel. Example: increase score then multiply score; order matters. Do not use Promise.all to race reducer commits.

A waited group must have bounded asynchronous work. Looping animation or sound cannot be waited on forever; use a finite action window, stop policy or wait none. Navigation after wait none may cancel unfinished feedback; show warning. A group failure stops remaining dependent sequence members and later dependent waited groups by 16 policy; independent parallel siblings may settle. No automatic rollback of prior committed score or media. Required feedback failure releases barrier via safe recovery; teacher-visible diagnostics, learner-friendly retry feedback or allowed Continue. Retry feedback alone must not re-run score actions. Cancellation settles once, never triggers success continuation.

## 9. Connections and semantic command validation

Mapping is a restricted projection, not a generic DAG executor. Connection gestures are translated into commands only when they express a supported rule mutation. Support event → its condition or first group, condition branch → its groups, group → next group in same branch, action insertion into group. Do not connect one event into another event, arbitrary cross-rule edges, same group to itself, multiple incoming edges to one group, condition to its own ancestor, or navigation destination back into a rule as if it were a control-flow edge. A cross-rule relationship is represented by actual emitted events, not by a line that invokes another rule. Display derived dependency edges optionally with distinct visual style.

Graph editor can offer `Add action here` on valid connector insertion, `Move group to True/False`, and `Reorder group`. Validate scope, action ownership, schedule, target compatibility, condition completeness, branch and group membership, and active editor mode before committing. Preview invalid link with neutral/danger line and explain reason; releasing invalid edge makes no mutation. If moving a group between branches, confirm changed semantics when group has navigation or reward action. A removed edge cannot leave orphan executable actions; choose remove group, move group or cancel. Deleting a visual dependency edge is not allowed; edit underlying rule/variable/target. Use explicit keyboard list commands as alternative to drag. No implicit execution order from x/y position.

Suggested application commands (names adaptable):

```ts
createEventRule(input)
updateEventTrigger(ruleId, trigger)
setRuleCondition(ruleId, conditionOrUndefined, falseBranchPolicy)
setRuleEnabled(ruleId, enabled)
setRuleExecution(ruleId, execution)
setRulePriority(ruleId, priority)
insertActionGroup(ruleId, branch, index, groupDraft)
moveActionGroup(ruleId, groupId, targetBranch, targetIndex)
addEventAction(ruleId, groupId, actionDraft, index)
moveEventAction(actionId, destinationGroupId, index)
removeEventAction(actionId)
duplicateEventRule(ruleId)
deleteEventRule(ruleId, repairPolicy)
updateMappingPositions(sceneId, positions)
```

All semantic commands use centralized validation and history; no direct React Flow `setNodes` writes into authored rule state. Presentation positions use UI metadata repository, no runtime compile invalidation. Undo/redo for node layout optional separate presentation history; authored undo must not be consumed by panning and zooming. If layout autosave is supported, coalesce completed node drag and viewport writes, and keep project revision semantics consistent with 04. Derived projection rebuilt after semantic commit. Selection follows stable rule/group/action IDs. Command failures return actionable structured diagnostics and leave prior project intact.

## 10. Event envelope and dispatcher

The runtime receives a typed, ephemeral event envelope. Reuse existing runtime IDs and event registry. Example conceptual envelope (not persisted schema):

```ts
interface RuntimeEvent<TPayload> {
  id: string;
  sessionId: string;
  generation: number;
  sceneId: SceneId;
  sceneTimeMs: Ms;
  feedbackTimeMs: Ms;
  payload: TPayload;
  activityId?: ActivityId;
  activationId?: string;
  attemptId?: string;
  objectId?: ObjectId;
  parentEventId?: string;
  rootEventId: string;
  depth: number;
}
```

Define payload as a discriminated union keyed by semantic trigger kind; old/new typed values for variableChanged; validation result and accepted attempt identity for validationResult; timer run identity for timerElapsed. No raw DOM events, unbounded transcript or recording payload, arbitrary callbacks or sensitive media URL. The input adapter assigns identity on accepted semantic event. Do not derive event ID from wall-clock timestamp or object label. Two legitimate taps are separate IDs; duplicate delivery of one accepted tap is same ID. Events must include scene generation and correct activation/attempt context before admission. Stale generation is dropped before dedupe; async callbacks check cancellation token and context before emitting.

Dispatch flow:

1. Accept semantic event from approved producer; validate schema, session and generation.
2. Queue event with causal root; never recursively call dispatch from an action handler.
3. Retrieve enabled compiled rules indexed by scene, trigger kind and target qualifiers; sort larger priority first then stable RuleId lexical order as specified in 16.
4. Reserve execution key atomically; check trigger scope and duplicate delivery.
5. Evaluate guard once against committed data at admission. True selects then, false selects otherwise; invalid selects neither and records error.
6. Admit groups with shared scheduler, respecting mode/wait policy and clock selection; emit newly produced semantic events after current group boundary.
7. Record outcome, wait handles and diagnostics. Navigation requests coordinate with lifecycle owner, not direct route mutation.
8. Drain queued events in stable breadth-first order, yielding between bounded batches. Cancel stale work on transitions and runtime disposal.

Synchronous changes made by earlier admitted rules are visible to later admissions in defined order. Asynchronous future completion is not a reliable ordering mechanism; if dependency required, use sequence/wait or new semantic event. Conditions are not continuously evaluated by render. No action runner should depend on React state closure or render count. Use immutable compiled snapshot of authored revision, pure handlers and adapter ports. Runtime snapshot separate from project state and UI session.

## 11. Execution frequency and duplicate protection

| UI frequency | Canonical value | Identity scope |
|---|---|---|
| Every event | everyEvent | Session, generation, rule, event ID |
| Once per attempt | oncePerAttempt | Session, activation, attempt, rule |
| Once per activity | oncePerActivation | Session, activation, rule |
| Once per lesson | oncePerSession | Session, rule |

Reserve key before admission to prevent reentry. Matching rule consumes its key even if condition false or execution later fails (16 default); a nonmatching trigger does not consume key. Make this explicit in advanced frequency tooltip. Do not market oncePerSession as "first time condition becomes true" under this contract. For a conditional once-only trophy, use everyEvent with guard Score ≥ 50 AND Bonus Unlocked = false, then set Bonus Unlocked true before feedback. On false branch no mutation. This is compatible with 20's threshold goals while avoiding early key consumption. Another future option is explicit `onceWhenTrue` policy requiring new schema and tests; do not silently change existing oncePerSession semantics.

Retry changes attempt ID but retains activation; scene revisit creates new generation and activation, lesson restart creates new session. Once-per-activation rewards cannot re-award on retry. Project score retained on retry unless explicit authored reset. Once-per-session persists through scene visits and attempts. Do not release session keys during active session. Keep per-attempt entries until stale callbacks cannot arrive, then prune by lifecycle. Use collision-safe tuple serialization. Dedupe scope is runtime session only; durable learner progress across browsers requires separate storage/transaction protocol. For collection activities use unique accepted object/pair identities and correct event semantics; a per-activation key alone would suppress later legitimate item rewards. Guard and update atomically in serialized reducer order; never infer unique identity from displayed fruit label.

## 12. Activity lifecycle and Interaction States integration

Interaction States strip: Before, Correct, Incorrect, Hint, Completed and contextual states from specialized activity. These are views and presets for canonical rules, not a second state-machine engine. Before maps to activityActivated; Correct/Incorrect to validationResult; Hint to hintRequested; Completed to activityCompleted. Add Partial, Reset, Retry or other supported events only as appropriate. If the activity has multiple rules for one state, display each rule separately with execution frequency and conditions, do not flatten or duplicate. A state preview applies isolated visual sampling and does not submit answers, run score reducers or navigate. Test Interaction creates real isolated session and accepted student inputs.

Blocking activity pauses scene clock at activation boundary; feedback clock progresses while waiting. Event actions run on appropriate bounded feedback/session context per 16, scheduled scene audio pauses by default per 19. Resume only after required feedback barrier and completion policy. Nonblocking activity allows scene time to continue, cancels or completes at authored boundary according to 22. Activity completion event must have a single lifecycle owner; correct validation may not imply completion (multi-select or multi-step). Define event ordering with 22: accepted input, submission where applicable, validation result, committed completion when criteria met, feedback settlement/resume. Do not double-emit events from both UI and engine. For instantaneous auto-validation, still go through same accepted submission/validation gate. Reset/Retry invokes canonical activity command; not direct mutation of selectedIds or counters. Hint display must not re-request hint inside hintRequested recursively. Disable Object changes input eligibility, not visual appearance; Hide changes visual availability and may make object ineligible according to 18/22. Rule actions must resolve active activity context uniquely; document 03 target limitation for arbitrary explicit object plus explicit activity may require typed extension. No hidden target strings.

## 13. Navigation, scene branching and project relationships

Scene transitions use navigation actions and scheduler ports from 10/16/35. Show scene thumbnails and names in destination picker; store stable IDs. Next/Previous resolve canonical scene order at execution, explicit Go to Scene retains destination after reorder. Interactive Story choices use activity engine branch rules and navigation semantics; do not create competing story graph. End-of-scene automatic next is a default navigation policy, not duplicate authored action. Explicit navigation request wins over default automatic continuation under scheduler arbitration; multiple simultaneous explicit destinations produce deterministic documented priority and a warning (16/35 alignment required). Do not start two scene transitions. Navigation requests carry current generation and source rule/action identity; stale requests rejected. On transition cancel old scene actions, activity handles, timers scoped to old scene, audio and async callbacks; initialize next scene scope and emit sceneStarted exactly once after ready. Project variables remain; scene/activity data reset according to definitions. SceneEnded emitted once on natural completion; explicit jump is not necessarily natural end; use separate scene exit trigger only if added deliberately.

Scene cycles can be intentional, such as retry lesson, choose alternate story route. Detect potential cycles but distinguish user-driven branches from automatic loops. Add session-level guard for repeated automatic navigation without input/time progress; proposed maximum 32 consecutive automatic transitions, verify with 35. If exceeded, stop auto chain and expose safe recovery. Do not ban all cycles; do not permit automatic infinite loops. Graph overview can show derived scene links and incoming references. Deleting scene with incoming Go to Scene or story destination requires repair or explicit removal; preserve target IDs across duplicate and remap internal references using 10. Missing destination must block publish or disabled rule as validation policy; never navigate to arbitrary next scene as hidden fallback.

## 14. Worked example — Correct answer reward and conditional trophy

Project: The Number Workshop. Scene 02 contains Apple, Banana, Grapes, Hen and feedback text. Data: project Score (number, initial 0, min 0); project Bonus Unlocked (Boolean, initial false). Dynamic Score Card binds Score ID. Tap/Click activity selects one fruit, instant validation, blocking. On correct, reward +10 once per activation; incorrect shows retry feedback, no score. A separate rule reacts to Score changes and checks threshold. This example uses canonical supported model and no arbitrary code in creator UI.

```text
Rule A: When Correct Answer (once per activity)
  Group 1: Sequence / Wait none
    Increase Score by 10
  Group 2: Parallel / Wait all
    Highlight Apple (finite window)
    Play Animation Clap (finite window)
    Play Sound Celebration (finite audio)

Rule B: When Incorrect Answer (every accepted event)
  Group 1: Parallel / Wait all
    Shake selected object (finite window)
    Change Text to Try again!
    Play Voice Try again (finite audio)

Rule C: When Score Changes (every event)
  Condition: ALL [Score ≥ 50] [Bonus Unlocked = false]
  True → Sequence / Wait all
    Set Bonus Unlocked true
    Show Trophy
  False → no actions
```

Rule C may execute when Score is 10, 20, 30, 40 and do nothing without consuming future qualifying admissions. At 50, it sets Bonus Unlocked before feedback, so further changes do not grant another trophy. If score later drops and rises, still no duplicate. This is intentionally not oncePerSession with guard because 16 consumes admission keys even on false. Show trophy must reference existing scene object in the rule owner scene; if threshold must be checked across multiple scenes, add scene-owned rules with shared Boolean guard and appropriate local trophy instances, or explicitly extend global-rule model. Do not reference a missing object from another scene. If trophy should be shown on next scene rather than current, use project Bonus Unlocked and sceneStarted condition on that scene.

### Expected trace

| Step | Event | Score | Bonus | Outcome |
|---|---|---:|---|---|
| Start test | sceneStarted | 40 (test fixture) | false | Ready |
| Tap Banana | incorrect validation | 40 | false | Retry feedback |
| Tap Apple | correct validation | 50 | false initially | Award once |
| Queued change | variableChanged | 50 | true | Show trophy |
| Duplicate delivery | same event ID | 50 | true | Skip |
| Retry same activation | activityRetried | 50 | true | No automatic award reset |
| Restart lesson | new session | 0 | false | Authored initial restored |

The test fixture starts at 40 to exercise threshold; production project starts at 0. A test override is separate from authored initial and explicitly labeled. Repeated correct after completion ignored by activity engine; dedupe is second defense. Test both paths: from 0 to 10 should not show trophy; from 40 to 50 should. Ensure action group ordering and emitted variableChanged event happen after mutation, not before. Feedback completion waits only on bounded required handles. No score changes from opening Correct state or scrubbing.

### Typed rule illustration

```ts
const rewardRule = {
  id: rewardRuleId, sceneId, name: 'Reward correct apple', enabled: true,
  trigger: { kind: 'validationResult', activityId, result: 'correct' },
  then: [
    { id: 'reward', mode: 'sequence', actionIds: [awardActionId], wait: 'none' },
    { id: 'feedback', mode: 'parallel', actionIds: [highlightId, clapId, soundId], wait: 'all' }
  ],
  otherwise: [], priority: 0, execution: 'oncePerActivation'
} satisfies EventRule;
const bonusRule = {
  id: bonusRuleId, sceneId, name: 'Unlock trophy', enabled: true,
  trigger: { kind: 'variableChanged', variableId: scoreId },
  condition: { kind: 'all', children: [
    { kind: 'compare', left: { kind: 'variable', variableId: scoreId }, op: 'gte', right: { kind: 'literal', value: 50 } },
    { kind: 'compare', left: { kind: 'variable', variableId: bonusId }, op: 'eq', right: { kind: 'literal', value: false } }
  ] },
  then: [{ id: 'unlock', mode: 'sequence', actionIds: [setBonusId, showTrophyId], wait: 'all' }],
  otherwise: [], priority: 0, execution: 'everyEvent'
} satisfies EventRule;
```

IDs above are illustrative declared fixture IDs, not literal display labels or a standalone compilable program. Referenced Action records must be created using 03 action wrapper and event schedule, with corresponding owner and typed DataActionSpec. Do not paste code into creator interface.

## 15. Worked example — Narration, exploration and branching

Scene 01: teacher narration clip A1, Hen Speak pose sequence on Object Timeline synchronized to narration. No mapping Play Voice action for normal audio. Scene starts rule may show a welcome label or initialize a scene timer if required; scene timeline automatically starts through scheduler, not a manually authored Scene Started → Play Scene rule. At 4 seconds a blocking Explore/Tap activity activates. Child taps animal objects; accepted unique interactions display explanation and play finite animal sound. Correctness may be ungraded; do not invent correct validation event for exploration. Use supported objectTapped or activityInput tap with activity eligibility and unique accepted state, depending on 22/23. Each animal explanation updates text and highlights relevant object. Completion when all required animals explored comes from activity engine, not duplicated manual counter if built-in explored progress already exists. Completed rule shows Continue prompt; scene navigation happens only via explicit supported completion policy or button event. Scene 02 route depends on project score: On Scene Ended, if Score ≥ 50 Go to Challenge; otherwise Go to Practice. Destinations picked by scene thumbnail. Both branches explicit; default next suppressed when accepted explicit transition. If a destination deleted, show dependency warning and block invalid navigation. Do not auto-award points on exploration unless creator configured it.

## 16. Test Mode, debugger and diagnostics

Test button opens isolated runtime snapshot with revision label and clear Start/Restart/Stop. Existing authored project unchanged. Option to start full lesson or current scene according to 35; current-scene test initializes project data from initial definitions or explicit test overrides, not guessed previous scene results. Show active scene, scene clock, feedback clock, current activation/attempt, live variable values, event log and active handles. Toggle node emphasis for admitted/running/completed/skipped/failed/cancelled state; condition True/False result displayed as runtime overlay, never saved into authored layout. Do not use permanent red/green fill or animated flashing. Clicking a log entry focuses corresponding node, not re-executes it. Clear log does not reset score. Restart creates fresh session and clears runtime overlay. Stop cancels work and restores authored editor selection. If editing during test not supported, disable semantic commands and explain; otherwise use frozen snapshot and explicit Restart with latest edits, never patch live session unpredictably.

Example trace columns: relative time, event ID shortened for display, rule name, branch, status, action summary and reason. Expand structured safe details, root causal identity, activation/attempt, group wait and cancellation. Avoid child voice transcript, recordings, personal data, signed URLs or full sensitive payload in logs by default. Ring buffer proposed 500 entries; show dropped count, keep bounded memory. No log persistence into project or export. Export diagnostic report only explicit creator action, sanitize fields. Support filter by scene, rule, event category, errors and skipped. Test condition preview is distinct from real student test. Step through queue only in explicit deterministic debug harness with fake clock; browser playback should not pretend to pause external media independently without adapter support.

### Validation severity and repair

| Issue | Severity proposal | Repair |
|---|---|---|
| Missing action/target/variable/scene | Error | Replace compatible reference or delete rule/action |
| Wrong trigger scope or invalid condition | Error | Edit trigger or typed operands |
| Invalid group ownership or schedule | Error | Move/clone action into compatible context |
| Empty rule | Draft warning or error before publish | Add action or disable/remove |
| Unbounded waited loop | Error | Finite range or wait none |
| Duplicate score rules | Warning | Review execution frequency and intent |
| Parallel writes/exclusive channel conflict | Warning | Reorder or use separate groups |
| Navigation conflicts | Warning/error by arbitration policy | Choose one intended destination |
| Potential causal cycle | Warning or error for proven unconditional loop | Add guard, remove cycle or use bounded activity policy |
| Stale event / duplicate delivery | Debug | No authored repair usually needed |
| Runtime adapter failure | Runtime error | Retry feedback/continue when allowed |

Use structured codes, severity, ruleId, actionId, sceneId, target/reference and repair message. Fatal enabled-rule compile errors block publish; disabled invalid rules may remain repairable but must not execute. Distinguish warning from proven unsupported capability. Show issues next to rule and global project validation summary. Do not silently skip invalid action and report successful lesson. On import, preserve unknown records in recovery/quarantine as defined in 04; migration must not invent semantics.

## 17. Cycles, limits and cancellation

Detect obvious dependencies by analyzing triggers and action writes/emissions. Example variableChanged Score → increase Score by 1 → variableChanged Score creates feedback loop. Warn or reject unconditional direct cycle; conditional bounded loop may be valid but requires clear guard and runtime budgets. Same value write emits no variableChanged. HintRequested → Show Hint must use display-only behavior or avoid re-emitting request. Retry action triggered by activityRetried may recursively retry; warn. Do not support arbitrary Repeat Forever in Mapping; timeline repeating procedural motion and pose loops are bounded by authored lifetime or event stop policy.

Use existing 16 proposed limits: max causal depth 32, max 256 action admissions per root event, 1024 events per drain batch, bounded queue and finite wait timeout. Queue batch size is yield threshold, not permission to run unbounded causal chain. On budget exceeded, cancel affected causal chain, settle handles, record issue and release feedback barrier with safe recovery. Independent later student event should still be eligible where runtime state remains valid. Do not swallow errors or freeze UI. Navigation loop guard across generations complements causal limits. Reject untrusted imported nonfinite numbers, unknown discriminants, invalid references, oversized text/graph/condition, unsafe media or scripts. Proposed graph authoring limits should be configurable after measurement; no arbitrary external requests from authored actions.

Cancellation: scene navigation, activity retry/reset, project switch, preview stop and dispose cancel relevant generations or attempts. All timers, queued actions, media handles, subscriptions and callbacks released. Pause freezes clocks and pauses media, not cancel. Generation checks on every asynchronous completion. Cancelled handle cannot schedule delayed scene navigation, submit again or award points. Already committed data does not roll back implicitly. Runtime uses one cancellation registry and scheduler from 16, not graph-specific setTimeout chains.

## 18. Persistence, references and migration

Persist canonical rules/actions with authored project via revision-aware autosave and IndexedDB repository (04). Store graph layout separately as presentation metadata per scene; no runtime state or graph engine node objects saved. Save semantic changes atomically with owned action inserts/deletes. Preserve IDs across reload. Load validates schema and references, compiles new derived index. UI positions fallback to deterministic layout if missing/invalid, without changing rule order. Duplicate scene clones scene-owned rules, groups and actions and remaps scene-local object/activity/data IDs; project data IDs remain shared; explicit external destination retained unless creator requests remapping. Delete object/asset/variable/timer/activity/scene uses centralized reference graph, includes conditions, trigger qualifiers and action specs; preview usage locations and repair. Undo/redo restores records and references, not past runtime execution. Editing initial values does not mutate running snapshot. Copy/paste rules across scenes requires explicit target mapping; unresolved refs remain draft or disabled with repair, never silently bind by same name. Import/export includes canonical semantic records and optional layout, not student session. Existing repository may already have behavior records; inspect and adapt/migrate, preserve legacy IDs and working effects, never create parallel competing event tables. Keep migration backup and fixture parity tests.

## 19. Component and engine architecture

React + TypeScript, SCSS/BEM, reusable shared components, no inline application styling. Dynamic graph positioning/geometry styles are limited runtime layout exception per 01. React Flow is candidate graph rendering adapter; domain models must remain library independent. Reuse existing package if compatible; verify versions in actual repository, do not pin speculative versions. Graph library state may hold transient drag/selection, but all executable changes route through validated application commands. Pure projection and dispatch testable without browser. No runtime import of React Flow, inspector registry or editor store.

```text
src/workspaces/scene/MappingWorkspace.tsx
src/components/mapping/MappingPanel.tsx
src/components/mapping/MappingToolbar.tsx
src/components/mapping/RuleList.tsx
src/components/mapping/RuleInspector.tsx
src/components/mapping/EventNode.tsx
src/components/mapping/ConditionNode.tsx
src/components/mapping/ActionGroupNode.tsx
src/components/mapping/MappingEdge.tsx
src/components/mapping/MappingDiagnostics.tsx
src/components/mapping/MappingTestLog.tsx
src/components/mapping/mapping.scss
src/application/selectors/mappingProjection.ts
src/application/commands/rules.ts
src/domain/schemas/events.ts
src/domain/references/ruleReferences.ts
src/registries/events/definitions.ts
src/registries/events/inspectorRegistry.ts
src/engines/events/compileRules.ts
src/engines/events/dispatch.ts
src/engines/events/executionKeys.ts
src/engines/events/executeGroups.ts
src/engines/events/cycleDiagnostics.ts
src/runtime/scheduler/ (existing shared scheduler)
src/tests/unit/mapping/
src/tests/integration/events/
src/tests/e2e/mapping.spec.ts
```

Names illustrative; reuse 16 dispatcher and 20 evaluator instead of duplicating. Registry pure event definitions describe payload validator, matching qualifiers, required identity context, scope and capability. UI registry supplies label, icon, target picker and helper copy; never imported by runtime. `MappingProjection` selector memoize by semantic revision, scene and layout metadata. Keep runtime overlays in separate subscription keyed by rule/action ID. Avoid updating entire graph at frame rate. Compile index by scene/trigger/target; event dispatch must not scan unrelated project scenes every input. Conditions short-circuit, data references indexed. Graph rendering can virtualize offscreen nodes when useful; preserve keyboard list access. Auto-layout deterministic and user-initiated, not on each edit. Use stable callbacks, cleanup listeners and avoid worker overhead for small graphs; profile large fixtures.

## 20. Accessibility and UI quality

All critical operations keyboard accessible: open Mapping, add event, choose target, add condition, reorder group/action, disable/delete, repair invalid reference, Test/Stop. Provide rule list alternative with same capabilities; do not require dragging edge handles. Use accessible names including event, target and branch, visible focus, tooltip not sole label. Respect reduced motion; no flashing node animations. Color contrast according to 05; True/False and status always textual. Keyboard shortcuts scoped to Mapping when focus not in input; global Undo/Redo and Escape consistent with 06. Delete key confirms semantic deletion where required; Delete in text input edits text only. Screen reader announces rule change and Test result concisely, not every frame. Support Tamil and Unicode labels, wrap long names and show full accessible text, do not truncate stable identity. Numeric controls allow exact entry, visual presets and clear invalid states. Graph zoom controls use explicit percentage and Fit. Popovers close on Escape and restore focus; no trapped focus. Maintain premium spacing, single contextual inspector and progressive disclosure. Empty state includes example sentence and Add Event; no decorative unconnected blocks. Loading and failure states should be real, not mock success.

## 21. Acceptance tests and implementation phases

### Pure domain and dispatcher tests

| Test | Expected result |
|---|---|
| Projection of rule with condition | Stable event, condition, branch and group identities; deterministic edges |
| Move node position | No semantic revision or execution order change |
| Rename variable | Rule resolves same ID and updated label |
| Invalid cross-rule connection | No mutation, structured reason |
| Remove condition with false groups | Requires explicit branch repair decision |
| Duplicate rule | Fresh rule/group/action IDs, independent editing, disabled by proposed default |
| Delete rule | Owned actions removed only if unreferenced; scheduled actions untouched |
| Priority tie | Stable ID order |
| Duplicate event delivery | One admission per key |
| Once per activation + retry | New attempt, no duplicate reward |
| Once per session with false guard | Admission consumed per 16; documented UI |
| Threshold reward with Boolean guard | At 10–40 no reward; at 50 once; later no duplicate |
| Parallel writes | Deterministic ordered reducer commits |
| Sequence wait none | Internal order maintained, next group may begin |
| Loop with wait all | Validation failure unless bounded |
| Condition invalid operand | Neither branch executes; diagnostic |
| Unchanged variable | No variableChanged event |
| Causal loop | Bounded cancellation and recoverable diagnostic |
| Old generation callback | No side effect or navigation |
| Scene reorder | Explicit destination remains stable |
| Scene clone | Correct local ID remap, shared project refs retained |

### Browser and integration acceptance

Create project with real local persistence. Add two scenes, Score and Bonus Unlocked, three fruit objects and a Tap/Click activity. Add correct reward from Properties; open Mapping and confirm exact same rule/action IDs and summaries. Add guard/branch in Mapping; return to Properties and verify no duplicate. Move node and reload; layout restored without changing execution. Test wrong and correct choices, verify score, feedback, duplicate protection and clock pause/resume. Restart test and verify authored initial unchanged. Disable rule, test again, verify no reward. Undo and redo semantic change, reload and verify persistence. Delete referenced variable and verify repair workflow. Test conditional trophy fixture from 40, confirm true branch only once; test from 0 false branch. Test navigation cancels delayed old-scene action. Test keyboard-only rule creation and connection alternative. Test at 1024 and 1920 desktop widths, no permanent right panel, no clipped controls. Verify actual audio adapter completion with finite test sound; mocks clearly labeled. Verify preview and published runtime use identical dispatcher semantics. Test linear export does not trigger score or branch without explicit selected replay policy. Include accessibility checks, imported invalid schema and resource cleanup tests.

### Delivery order for Codex

1. Inspect existing behavior/event schema and tests; record compatible contracts and migration gaps. Establish fixture and backup.
2. Implement canonical rule commands, validation, dependency index and pure projection; test before graph UI.
3. Implement shared event registry, dispatcher and execution keys using 16, not a parallel engine; integrate data reducer and scheduler.
4. Build compact Mapping panel and simple activity feedback rule editing; verify shared IDs and undo/autosave.
5. Build expanded graph, node/edge projection, semantic connection commands, layout persistence and accessible list alternative.
6. Integrate conditions, branches, sequence/parallel groups and navigation; test clock/barrier/cancellation.
7. Integrate Test and diagnostics, all supported activity event adapters, performance and security checks.
8. Verify migration and browser end-to-end workflows, report actual files changed, tests executed and unresolved capabilities.

Do not claim a phase complete because a static mockup displays nodes. Working editor controls, canonical persistence, actual execution and tests must agree. Maintain existing working timeline, preview and artwork editor behavior. Advanced trigger extensions must be gated until model, validation, dispatcher, UI and tests all exist.

## 22. Decision register and cross-document clarification

Approved requirements: two modes only, left contextual panel, no permanent right inspector, video and interactive combined, no programming blocks, visual-first controls, shared canonical actions and rules, scene/object timeline ownership, runtime isolation. Inherited contracts: EventRule/ActionGroup/MappingLayout from 03, execution semantics and limits from 16, typed data and conditions from 20. Proposed defaults in this document: node size, layout placement, duplicate rule disabled, metadata coalescing, debug ring buffer size, automatic-navigation guard, component naming and phase order. Validate them against actual repository. No source code audit has been performed in producing this document.

Important clarification: 20 describes a once-per-session threshold reward, but 16 explicitly consumes a matching rule admission even when the guard is false. For baseline, use everyEvent with a Boolean one-time guard as section 14 demonstrates, not a silent semantics change. If the product wants first-true execution, add a new explicit policy and migrate/test it. Do not modify earlier documents implicitly; record this compatibility clarification in master specification and tests. Advanced event types (listChanged, threshold crossed, broadcast, marker event), project-global rules, arbitrary nested branching and mixed target addressing require explicit extensions. The baseline graph is a structured rule projection, not a general-purpose graph interpreter. Actual event support must be checked against 22 and individual activity specifications as they are implemented.

## 23. Definition of done

A creator can build a real rule from Properties, see and edit it in Mapping, save and reload, test accepted input, observe correct data and feedback, branch to the intended scene, and undo authored changes without duplicated actions or stale runtime state. Mapping layout moves do not change execution. All supported actions are real and unsupported capabilities are clearly unavailable. No permanent right sidebar, third mode or complex form-heavy UI. No fake test success, no hidden score updates, no unbounded execution. The same compiled rules run in editor preview and lesson player. Repository audit, migration evidence, unit/integration/browser tests and explicit unresolved issue report are required before marking implementation complete.
