# Canopy Studio — 20 Data, Variables, Lists, Conditions & Dynamic Display

**Status:** implementation specification, not implementation evidence. **Dependencies:** 01–19, especially 03 §13–15, 04, 09, 15 and 16. **Consumers:** 21 Mapping, 22 Interaction, 23–34 Activities, 35 Playback, 36 Export. Original requirements: `Pasted markdown (7).md` (Update 10), including scoring and fruit collection examples. This document reconciles its older right-properties and Video/Interactive references with the later approved Scene | Design layout. Features beyond the existing 03 schema are explicitly marked extensions; do not treat them as implemented.

## 1. Objective and non-negotiable constraints

Allow a teacher to create a lesson that remembers information and makes decisions without writing code or dragging programming blocks. A score can be shared by different activities, a life counter can limit attempts, a collection can track fruits, a timer can trigger a hint, and a progress display can update automatically. Use one shared data engine, not a score system per activity. Store definitions in the project and values in the runtime. No separate Data mode, Data timeline, permanent right panel or complex form. Use React, TypeScript, reusable controls, SCSS/BEM, mock services and real local persistence as specified previously. Do not implement arbitrary JavaScript expressions or evaluate imported code. Support accessible keyboard equivalents for every visual control. Design mode edits artwork, not runtime logic. The following architecture is an implementation contract; library versions and actual integration must be verified against the repository.

## 2. Architecture and ownership

```mermaid
flowchart TD
 A[Authored definitions] --> C[Compile and validate]
 B[Canonical actions and rules] --> C
 C --> D[Runtime session]
 E[Student input and activity engine] --> F[Event dispatcher]
 D --> F
 F --> G[Typed data reducer]
 G --> D
 D --> H[Read-only selectors and formatters]
 H --> I[Canvas displays and diagnostics]
 F --> J[Conditions and action groups]
 J --> G
```

| Concern | Authoritative owner | Never duplicate in |
|---|---|---|
| Initial variable/list/timer | Project definitions keyed by stable ID | Individual activity config |
| Current values | RuntimeSession | Authored project, canvas text |
| Automatic counts | Activity/session selectors | Manually incremented mirror variables |
| Rule and action | EventRule and Action record | Feedback state or Mapping node copies |
| Display | SceneObject dataDisplay binding and format | Independent score state |
| Clock | Playback scheduler | Each timer component's interval |
| Editor simulation | Isolated preview/test session | Student record or undo history |

Runtime definitions are immutable for a run. Commands change authored definitions transactionally; a changed project revision needs a newly compiled test session or explicit restart, not silent merging into student state. Undo restores authored edits only. Save operations must not subscribe to runtime updates. Data mutations return a structured result and queued events; event handling belongs to the shared dispatcher, not to React component effects. Mapping reads and writes canonical rules. A visual template is a creation preset, not a second model. Reuse 03 interfaces where possible; extensions below need migration and validation.

## 3. Data panel and visual-first interaction

Left navigation rail → Data opens the one 320 px contextual panel (resizable per 06). Top header Data with search, scope filter and plus menu. Tabs or compact segmented groups: Variables, Lists, Built-in, Timers, Displays. Show number of items, useful names and type badges, initial or live value with explicit mode label. Use thumbnails for displays, compact value previews for definitions, and no giant field grids. Selecting an item opens focused details in the same panel with Back to Data; canvas and timeline remain visible. Add actions from contextual plus menu, not a new navigation mode. Mapping expands in the existing workspace when complex branches are needed. Suggested layout:

```text
Data                                  +
[ Search data...                     ]
Variables | Lists | Built-in | Timers
PROJECT                              +
  123 Score                 0    ...
  123 Lives                 3    ...
  T/F Bonus unlocked       Off   ...
SCENE                                +
  123 Apple count           0    ...
[ Displays ]  Score | Counter | Stars
```

Value preview changes to a clearly labeled Test value when testing. Editing initial values is separate from resetting test values; do not silently switch meaning of a number input. Management menu: Edit, Rename, Add to Canvas, Duplicate, Find Usage, Reset Test Value (only in test), Delete. Search matches names/type/scope, filters combine, empty states offer creation. Show inherited project data alongside local data with owner badge. Preserve search and scroll on back navigation. If editing a scoped value from an incompatible scene, navigate to its owner or show read-only context. Use shared PropertySection, NumericScrubInput, ThumbnailPicker, CanvasPicker, ConditionBuilder, ActionCard and AddActionMenu from 09. Section headings 13–14 px, controls 28–32 px, spacing tokens from 05; no new color system. For mobile student display use the runtime responsive policy, not the desktop authoring layout.

## 4. Variables and creation presets

Three types only: Number (finite numeric value, decimals allowed), Text (Unicode string), Boolean (true/false). Number examples Score, Points, Stars, Lives, Counter, Progress. Text example Message, Boolean example Switch. Ready-made cards populate defaults: Score 0, Points 0, Stars 0, Lives 3, Counter 0, Progress 0, Message empty, Switch false, Custom chosen type. Scope selector Project / Scene / Activity with context owner. For Score use Project by default; Lives may be project or activity depending on lesson. A preset has no special runtime meaning. Create form is a small focused editor: name, type cards, initial value, scope chips, optional Limits under Advanced, Create. A live example previews the initial value. Number uses numeric scrubbing with exact entry; Text uses input or textarea; Boolean uses toggle with textual On/Off. Name trimmed, nonempty; propose unique names within same scope and data kind, case-insensitive comparison without affecting displayed spelling. Stable ID assigned only once when committed. Duplicate generates independent ID and copies authored defaults, never runtime value or existing actions. Changing type with references requires explicit compatibility review; reject if any reference cannot be migrated. Renaming is safe because references use IDs. Initial value changes affect next run, not active session. Numeric bounds optional, min <= max, initial within bounds; clamp valid arithmetic to configured range and report actual change. Reject non-finite inputs and overflow before clamping. Suggested limits for initial implementation: 256 Unicode code points for names, 16k for text value, numeric magnitude <= 1e12; these are configurable proposals not schema facts. Integer display formatting never rounds the underlying stored value. If a lesson requires integer-only numeric values, add explicit validation schema rather than infer from display.

## 5. Scopes, lifecycle and reset

Canonical Scope and ResetPolicy from 03:

```ts
type Scope = {kind:'project'} | {kind:'scene';sceneId:SceneId} | {kind:'activity';activityId:ActivityId};
type ResetPolicy = 'session' | 'sceneEntry' | 'activityActivation' | 'manual';
```

Project values available in all scenes and activities; default session reset. Scene values accessible in owner scene and its activities; default sceneEntry reset on each entry, including re-entry. Activity values accessible during owner's activation and its event/feedback work; default activityActivation reset. Other combinations require explicit semantics and authoring validation: baseline allows manual preservation while in scope, and session reset for retaining local state across re-entry; do not permit a sceneEntry policy on a project variable without an explicit owner. Scope visibility is independent of retaining an inaccessible value in memory. Activity-level bindings outside owner context are invalid unless explicit supported context and display lifetime enforce it. Project variables cannot read arbitrary another scene's activity state. On scene exit cancel work bound to previous generation, then initialize next scene before sceneStarted rules. On activity activation initialize locals and capture activation ID before input admitted. Retry creates new attempt, preserves project score by default, and does not reset activation-local values unless reset configured. Explicit Reset Activity restores local data as specified in 22; clear old attempt-related feedback and reconcile reward eligibility without implicitly refunding points. Restart lesson creates fresh session including random seed policy and dedupe ledger; reset of a variable changes value only, not execution keys. Pause keeps values; hidden displays continue observing updates. Test starts from initial definitions, test overrides are isolated and must never be autosaved. A finished session may display summary until disposed; project reopen begins with authored initials, not latest child's score. Optional student progress persistence is separate consent/retention feature, not baseline editor storage.

## 6. Modify Variable — shared action editor

Add Action → Data → Modify Variable. One component with type-filtered operations. Card summary: `Score + 10 · Once per activation`; focused editor shows target chip, operation icons, value source toggle, operand and sample result. Fixed values use numeric presets 1, 5, 10, 20, 50 and exact input. Another variable and Built-in Data use typed searchable picker. Execution frequency belongs to owning rule, not an independent action field; when changing it show that all actions in the rule share the policy, or create a separate canonical rule explicitly. Default reward: oncePerActivation on correct validation. Do not hide that decision in scoring engine.

| Operation | Allowed target | Canonical representation / extension |
|---|---|---|
| Set | All | modifyVariable set |
| Increase / Decrease | Number | increase / decrease |
| Multiply / Divide | Number | multiply / divide |
| Reset | All | resetVariable, no operand |
| Toggle | Boolean | toggleVariable, no operand |
| Copy | All | set with compatible variable ValueRef; no new op |
| Random | Number | extension with min/max and integer/decimal policy |
| Append Text | Text | extension appendText with text operand |

Examples: score 20 + 10 = 30, lives 3 - 1 = 2, score 20 × 2 = 40, score 20 / 2 = 10, switch false → true. Reset restores authored initial, not always zero. Operand must be type-compatible; no implicit conversion of "10" to number. Reject zero divisor, non-finite result, unsupported operations and inaccessible scope. Number bounds clamp; if 95 + 10 with maximum 100, effective delta is +5, not +10. No change event when before equals after. A reset to same value is valid no-op. Text append concatenates exact Unicode text; reject above configured limit. Preview should show sample before/after, no real mutation. Runtime random uses session-seeded PRNG, not Math.random inside components; integer inclusive [min,max], fractional range [min,max) except equal bounds returns min. Specify stable PRNG algorithm and seed serialization during implementation; deterministic tests should pin it. Random extension should use explicit min/max ValueRefs validated once at execution; consume RNG only when action is admitted and operands valid, not while previewing or scrubbing. All operations use same engine, not distinct per-variable stores.

## 7. Lists and list actions

A list stores ordered values, not duplicate canvas objects. Update 10 asks for Number List, Text List and Object List. 03 supports number, text, boolean lists; retain boolean support, add Object List as explicit typed extension. UI primary types Number/Text/Object, Boolean can be available in compatible advanced picker. Stable item references for objects must be scoped to scene or activity (project-wide object collection would need a tagged sceneId/objectId pair and documented availability). Proposed extension `ObjectReference {sceneId:SceneId; objectId:ObjectId}`. Never use object names or serialized canvas objects as identity. For cross-scene collections, prefer text IDs/tokens or a typed asset-reference extension; do not pretend an object remains selectable after its scene exits. When a list contains removed references, show dependencies and require repair before authored deletion. Runtime object references to inactive scenes may be displayed only via supported read-only metadata; not resolved into live targets.

Create List: Name, type cards, scope chips, Allow duplicates, initial item rows with drag reorder, plus and remove. Use canvas picker for object references. Display a preview of items or empty state. Commit once after validation; duplicates forbidden means initial duplicates are rejected with repair, not silently discarded. Use typed equality: exact string, numeric equality, boolean equality, object tuple equality. No deep comparison of mutable artwork. Maintain list order. UI item positions are 1-based, convert once at command boundary to zero-based internal index. Insert at length + 1 in UI valid append; replace/remove requires existing item. Index invalid rejects with structured error, never silently clamps. Suggested list length max 1000, display visible max 100 until virtualization; configurable performance defaults.

| Action | Control | Runtime semantics |
|---|---|---|
| Add Item | source chip | append; reject duplicate or explicit no-op |
| Remove Item | item or position | first matching value, or removeAt index |
| Insert | position and value | insert before chosen index |
| Replace | position and value | preserve order, check duplicate excluding replaced item |
| Clear | list only | empty array |
| Reset | list only | copy initial array |
| Sort | ascending/descending | extension, stable typed comparator |
| Shuffle | list only | extension, seeded Fisher–Yates |

For duplicate-disallowed append, proposed outcome no-op with reason duplicate (not success reward signal); a separate condition guards associated rewards. Removing missing value no-op with diagnostic; out-of-range index error. Sort numbers numerically, text using defined locale/collation with deterministic tie-breaker, boolean false before true; object sorting requires explicit stable metadata comparator or disabled. Shuffle consumes seeded RNG only on valid admitted execution. Source picker supports fixed value, variable, current answer, compatible built-in data; Tapped Object and Selected Object require event-context reference extension. A missing event object produces unavailable operand, not empty string or first selected object. Store list items immutably, emit listChanged only if content/order differs. Lists are exposed as read-only snapshots. No direct mutation by display. Copying a definition clones initial items, preserving valid intended references. If a list is used as activity candidate source, compile its allowed target set and define live update policy in activity spec; do not silently change answer options mid-attempt.

## 8. Built-in data registry

Built-in data is read-only projection of canonical ActivityRun, scene scheduler and session aggregates. Do not make teachers manually count incorrect attempts. Keep descriptors with id, value type, valid context, display label, availability, getter and safe summary. 03 keys attempts, correctCount, incorrectCount, selectedCount, count, progress, accuracy, completed, lastAnswer, elapsedMs are baseline. Only applicable keys appear for selected activity. Additional keys and scene/project references are explicit extensions to ValueRef; they must not be implemented by overloading activityId with a magic string.

| Activity data | Meaning |
|---|---|
| Attempt Count | validated submissions, not every pointer event |
| Correct Attempts / Incorrect Attempts | graded outcomes only; partial/ungraded remain distinct |
| Tapped Object / Selected Objects | event target / current selected object IDs (extension) |
| Selected Count / Unique Tap Count | selection size / distinct accepted tap targets |
| Explored Count / Revealed Count | unique explored or revealed items |
| Sequence Progress | correctly completed sequence steps |
| Correct Placements / Matched Pairs | correct current accepted placements or pairs |
| Last Answer / Answer Correct | latest validated result; unavailable before first grading, ungraded not false |
| Activity Completed | lifecycle completion, not merely a correct tap |
| Elapsed Activity Time | configured runtime clock, milliseconds |

| Scene data | Project data |
|---|---|
| Current Scene / Scene Number | Total Scenes / Completed Scenes |
| Scene Time / Scene Duration | Total Activities / Completed Activities |
| Scene Playing | Correct Answer Count / Total Incorrect Attempts |
| Total Activities / Completed Activities | Lesson Progress / Lesson Elapsed Time |
| Scene Completed | Lesson Completed |

Use stable scene/activation identity. Scene Number is order at compile time, not ID. Completed Scenes counts distinct completed scene IDs in run, not navigation visits. Completed Activities counts distinct completed definitions for project progress unless lesson explicitly models repeated required activations. Correct Answer Count in source means successfully completed graded activities, not all correct attempts. Total Incorrect Attempts sums validated incorrect attempts across run, including archived activations; don't lose counts on retry. Lesson progress proposed completed required activities / total required activities for linear lessons, with explicit denominator for branching; if denominator zero show unavailable or configured completed-state value. Do not claim a learner failed because an optional branch was not visited. Track elapsed lesson time using monotonic session clock excluding explicit user pause by default; scene time excludes blocked wait. Avoid reading wall time in pure selectors. Missing/unavailable values show dash and structured reason; never silently convert to 0 or false. Built-in data inspector: name/type/scope read-only, current value when testing, Add to Canvas, Use in Condition, Use in Action. Value pickers show source hierarchy with scope and type. Privacy: do not expose raw child audio, transcripts or names in debug logs by default; last answer access must be relevant and typed. Read-only means no Set Variable targeting built-in counters; authorized activity actions may indirectly update activity state.

## 9. Conditions — simple cards and advanced Mapping

Use one Condition AST, not separate inline and graph engines. Simple card in contextual properties: `If [Score] [At least ≥] [50]` with compact typed operand chips. Show a sample result labeled Simulated; buttons + Action under If True and If False. Check When selects an actual event, e.g. correct validation, variableChanged, timerElapsed, sceneStarted. Execution policy uses EventRule. Complex AND/OR groups use + Condition, group toggles ALL/ANY, optional NOT and nested indentation. Mapping is a representation of same rule; no duplicate copies. Changing condition from graph updates card immediately through commands. A condition is evaluated when rule is admitted; not continuously evaluated every render. If needing check after a mutation, use variableChanged event or ordered explicit condition rule (extension if sequential conditional step desired). A rule guard at entry cannot see changes from its own later action group. Do not implement false-branch as automatic fallback after an action fails. Unknown or invalid operand results in structured error and neither branch unless explicit supported recovery rule. False is a valid Boolean result, not an error. Empty all/any invalid. Short-circuit children left to right; bound depth and node count (proposed 12 levels and 128 nodes). Type validation static and dynamic.

| Type | Operators and lowering |
|---|---|
| Number | eq, neq, gt, gte, lt, lte; Between lowers to all(gte,lte) inclusive |
| Text | eq, neq, contains; Empty lowers to eq empty literal; startsWith/endsWith extensions |
| Boolean | Is True / False lowers to eq true/false |
| List | Contains Item via contains; Does Not Contain via not; empty via length eq 0; item count via length comparison |
| Timer | Running/Paused via running (stopped distinction extension); Time Reached via elapsed/remaining compare; Time Ended via explicit terminal state or timerElapsed trigger |

Use exact comparisons, case-sensitive text by default, no implicit type coercion. Number comparisons finite; optional approximate equality needs explicit tolerance extension, never silently alter eq. `contains` on string requires string right; on list requires item type match. Unknown value yields error even under NOT, not true. List comparisons by length, not relational array coercion. `ALL` example Score >=50 AND Lives >0 unlocks bonus; `ANY` Attempts >=3 OR countdown ended shows hint. Conditions can be used on scene branches, activity availability and action rule guards subject to same evaluator. Keep trigger distinct from condition: reaching threshold does not run anything unless a matching event occurs. Threshold crossings: variableChanged gives old/new; if creator selects "crosses threshold" provide typed event-context operands extension or lower to old < threshold AND new >= threshold; a once-per-session rule with >= only runs first matching event, not repeated crossing semantics. Default variableChanged trigger does not fire merely at initialization; use sceneStarted/activityActivated to check initial values. Timer warning threshold may be visual formatting only or explicit supported event, not a hidden action in render.

## 10. Data binding and dynamic display architecture

Data Library → Displays has draggable visual templates: Dynamic Text, Score Card, Counter, Stars, Lives, Timer, Progress Bar, Circular Progress, List Display, Switch Indicator, Number Badge, Reward Popup. Drag creates compatible `SceneObject.kind='dataDisplay'` on visual track, with a stable object ID and a binding to a chosen existing variable/list/built-in/timer. If no source selected, guide creator to pick or explicitly create one in same transaction; incomplete draft cannot publish. No hidden variable creation. Existing common sections Position & Size, Typography, Fill, Stroke, Appearance, Effects, Motion, Appearance Actions remain. Add only contextual Data Binding section with source chip, prefix/suffix, format, template-specific style. Data is not a permanent form. Number badge can use text template preset. Circular progress, switch and reward popup require explicit format/runtime extensions; don't overload existing kind ambiguously. Hide display via existing appearance engine; values keep changing. Display is read-only by default. A button plus/minus on counter is an interactive control wired to the same Data action and event rules, with explicit target and admission; never mutate through React setState. A display can be an interactive target only when eligible and hit test policy allows it. Correct answer indicators not exposed to students accidentally. Multiple displays bind same value and derive independently styled output, no additional score stores.

Canonical baseline from 03 `binding: ValueRef; format: DisplayFormat; style: TextStyle; appearance: Omit<Appearance,'opacity'>`. Extend DisplayFormat as discriminated union or versioned variant after repository audit. Do not retain redundant editable fields `score`, `currentValue` or `progress` on object. Number formatting: locale-aware display, integer/decimal/percentage with explicit scaling policy, prefix and suffix treated as text, no HTML injection. For percentages from raw fraction define multiply by 100, for raw percent no multiply, for progress display derive ratio from min/max; do not confuse. Format decimals 0–6 proposed, cap length. Use `Intl.NumberFormat` with project locale where available and test expected Tamil/English rendering; stable semantic numeric values unaffected. Boolean labels configurable. Unavailable source displays placeholder and editor warning; publish blocked if binding invalid. Render from latest value, not from last animation frame. Update effects Instant, Count Up, Pop and Fade are presentation only; use deterministic feedback/scene clock, reduced motion alternative, cancel/rebase on new update, don't delay conditions or score mutations. Count Up animates from displayed previous value to actual new value and snaps exact final; source never changes per tween. Test preview may scrub simulated value without modifying runtime state. Timeline visibility controls display lifetime, not variable lifetime.

## 11. Individual display properties

| Template | Contextual controls | Semantic rules |
|---|---|---|
| Dynamic Text | source, prefix, suffix, number/text/boolean format, typography | render escaped text; no expression string evaluation |
| Score Card | number source, icon asset, label, horizontal/vertical layout, label visibility, update effect | no independent score; trophy icon optional |
| Counter | number or built-in count, icon, number-only/icon × number, optional plus/minus, step | plus/minus require mutable number binding and explicit actions |
| Stars / Lives | number source, max fixed or compatible variable, filled/empty icon, horizontal/vertical/grid, spacing, show value | visual icon count clamp floor(value) to 0..max; value itself unchanged; cap icon render count |
| Progress Bar | current, min/max, orientation, fill/track, thickness, radius, percentage, update | ratio clamp((value-min)/(max-min),0,1); invalid range unavailable |
| Circular Progress | shared progress data, ring thickness, start angle | extension variant; same ratio, no separate progress engine |
| Timer Display | timer/elapsed binding, Seconds/MM:SS/HH:MM:SS, label, warning threshold and appearance, icon | display only, no start/reset side effects |
| List Display | list, orientation/grid columns, item template text/icon/image/thumbnail, size/spacing, item index/name visibility, visible limit, empty message | preserves order; no list mutation; show truncation indicator |
| Switch Indicator | boolean source, true/false text/icon/image, transition | read-only indicator unless explicit interactive control |
| Number Badge | number binding, formatting and style | reuse dynamic text preset |
| Reward Popup | actual committed delta, anchor tapped object/score display/custom, floating/pop/fade, color/size/lifetime | transient feedback presentation, never awards again |

For reward popup capture mutation result's actual numeric delta and causal event anchor; no popup for no-op by default. Position relative to target's evaluated bounds at event time, with fallback anchor when target missing. Temporary runtime overlay uses feedback clock, not an independently authored variable; optional persistent scene template only configures style. If bound value negative, sign formatting correct; don't show +0 after clamping. Multiple changes in sequence may show individual deltas or explicitly aggregate group result, never infer intended amount from label. Warning for small screen clipping and large text; use existing layout bounding box and text wrapping. Accessibility: progress value and max in appropriate semantics, textual labels for hearts/stars, timer announcement only on meaningful thresholds to avoid screen reader spam. Icon-only display must have accessible name. Avoid rapidly blinking indicators; reduced motion disables decorative animation, not feedback meaning.

## 12. Timer controllers and clock policy

Timer Controller owns time; Timer Display reads time. Data → Timers → Create Timer: name, Count Up / Countdown visual cards, initial seconds numeric control, scope chips, Start When (scene start, activity start, action), Pause Behaviour (follow scene or continue during blocked activity), optional limit and On Time End action cards. Store milliseconds integer, convert UI seconds once; derive display seconds with ceil remaining (so 0 not shown early), floor elapsed; HH:MM:SS hours may exceed 24. No setInterval in each display. Use scheduler deltas from appropriate clock, not Date.now; test fake monotonic clock. 03 TimerDefinition direction, initialMs, clock, endMs, reset supports baseline. Start When lowers into canonical event rules with timerControl start; On Time End lowers to timerElapsed rule. No duplicate action arrays in timer definition. `clock:'scene'` follows authored scene playback; `clock:'feedback'` follows active feedback/session clock during blocked interaction per 15–16. Confirm exact scheduler semantics; if a timer needs across-scene continuous lesson time, explicit session clock extension rather than abuse feedback clock. Both clocks pause on explicit global pause by default. Timer scope initialization follows definition. No timers run after session disposed or obsolete generation. Project timers may survive scene transitions only if clock and lifecycle support; otherwise pause/re-anchor explicitly. Background tab policy follows 35; do not silently lose or double count elapsed time.

Canonical TimerRun currently running and elapsedMs; add explicit phase (`idle`, `running`, `paused`, `stopped`, `ended`), start/cycle identity and adjusted limit or elapsed offset where advanced actions require it. Define `elapsedMs` as accumulated time since current timer cycle, `remaining = max(0, initialMs - elapsedMs)` for countdown; count-up display = initialMs + elapsedMs and optional endMs absolute threshold. Countdown endMs baseline either absent or validated compatible zero endpoint; extension if nonzero terminal time required. Proposed `start` begins a fresh cycle from initial state, `resume` continues paused/stopped state only when not ended (choose stopped resume semantics explicitly; recommended stopped requires start/reset), `pause` freezes running, `stop` freezes and marks stopped, `reset` restores initial and idle, `addTime/reduceTime` extensions adjust countdown remaining or count-up display value with documented semantics. For countdown add 5 seconds increases remaining by 5000, not elapsed. Reduce can reach zero and enqueue expiry once. For count-up, add/reduce changes displayed accumulated time; define limit comparison and clamp at initial lower bound if applicable. Never allow negative remaining. Reject invalid adjustment and overflow. Start while already running is no-op by default to avoid duplicated activation events, explicit restart uses reset then start. Countdown zero initial fires end once on start, not on creation. When elapsed crosses limit, commit exact terminal state then queue timerElapsed with cycle identity; repeated ticks at endpoint do not refire. Start new cycle resets end-event eligibility, not unrelated score reward ledger. Cancellation on navigation prevents old callbacks from expiring in next scene. End actions use shared rules; avoid recursive reset/start loops using cycle and dispatcher budgets. Unbounded count-up does not emit timerElapsed. Timer update selectors can refresh per frame or second depending display, but threshold events must process correctly even across large frame delta. Do not write every tick into authored persistence or history.

## 13. Execution integration, deduplication and rewards

Use EventRule execution policy from 03 and dispatcher semantics from 16. A valid input becomes a normalized event with session, scene generation, activity activation, attempt and unique event identity where applicable. Validate before admission; a duplicate input event must not cause two mutations. For a correct-answer reward set rule execution oncePerActivation by default; if a lesson permits multiple correct answers within one activation (fruit collection), use oncePerAttempt only when accepted unique collection events have distinct attempt identity, or explicitly use an event/object dedupe key extension. Never use oncePerActivation for every fruit if teacher expects four rewards. Deduplication scope must be visible in rule summary. A completion reward and per-item reward are distinct rules; avoid accidentally configuring both for the same outcome. Resetting a score must not clear execution keys; retry must not automatically earn another completion reward. Explicit new activation policy can permit fresh reward when designed. Use stable keys derived from rule and execution identity, not timestamps or object names. Maintain ledger with bounded cleanup coordinated with activity lifecycle; do not discard a key while stale callbacks can still be admitted.

Data action execution is synchronous pure reduction, separate from asynchronous audio/animation wait. Commit mutation before emitting variableChanged/listChanged; queue events after current action group boundary according to 16 dispatcher ordering, never recursively call rules. Event payload includes previous value, next value, actual delta where numeric, source action/rule and causal identity (typed extension where required). Ordered group actions see preceding committed values. Parallel group with conflicting writes to same data ID: deterministic ordered commit within group as proposed in 16, warn about overlapping mutations; do not use Promise.all races. Conditions in independently admitted rules evaluate at documented admission order. If action fails, do not run its success-dependent reward visual; report error and follow group failure policy from 16. Atomic multi-action data batch is an extension if required: validate all operands and commit one transaction, not rollback after already triggered external audio. Use event queue cycle depth and admission budget from 16. A variableChanged rule that sets same value produces no event; a toggle loop is bounded and reported. Threshold rule oncePerSession prevents repeated trophy awards if score remains above threshold. Check timer/list extension event availability before exposing triggers. Navigation requests cancel old-generation work before data initialization of next scene. Never award points when merely selecting an authored Correct storyboard state, seeking the timeline, refreshing a React view or mounting display.

## 14. Complete workflow — Tap / Click scoring

Teacher objective: Hen asks "Select the apple". Show apple, banana, grapes. A correct answer earns ten points; wrong answer gives retry feedback. No coding by creator.

1. Scene Mode → Data → Variables → + → Score preset. Name Score, Number, initial 0, Project scope, minimum 0. Save definition.
2. Data → Displays → Score Card. Drag to top-right of lesson canvas. Pick Score source, trophy icon, label Score, suffix pts. Existing visual track clip covers scene lifetime.
3. Create Tap / Click activity from Activities panel. Pick three scene objects on canvas. Mark Apple correct, single selection, instant validation. Put activity on I1 with blocking policy. Assign its lifetime via timeline.
4. Select activity and Correct Interaction State. Add Action → Data → Modify Variable. Target Score, Increase, fixed 10. Rule trigger correct validation, oncePerActivation. Show preview 0 → 10; no actual change while authoring.
5. Add Highlight Apple, Change Text "Excellent!", Play Animation Clap, Play Sound Celebration as compatible actions. Set bounded feedback duration or wait policy via shared engine. Ensure navigation/resume after required feedback; do not depend on looping animation finishing by itself.
6. Incorrect state: Change Text "Try again", Shake selected object, optional retry voice; do not add score. Enable retry with activity lifecycle policy, not custom variable reset.
7. Preview Test: initial Score 0. Tap Banana → incorrect, attempts 1, score 0. Tap Apple → correct, attempts 2, score 10. Score Card automatically updates; completion feedback runs. Repeated Apple tap ignored by completed activity and dedupe. Advance scene → project Score remains 10. Restart lesson → 0. Exit Test → authored initial still 0.

Example authored rules (illustrative IDs, adapt existing Action wrapper from 03):

```ts
const scoreDefinition = { id: scoreId, name:'Score', valueType:'number', initial:0,
  min:0, scope:{kind:'project'}, reset:'session' } satisfies VariableDefinition;
const awardSpec: DataActionSpec = {type:'modifyVariable', variableId:scoreId,
  op:'increase', value:{kind:'literal',value:10}};
const correctRule: EventRule = {id:correctRuleId, sceneId, name:'Reward correct apple', enabled:true,
  trigger:{kind:'validationResult',activityId,result:'correct'},
  then:[{id:'reward',mode:'sequence',actionIds:[awardActionId],wait:'none'},
    {id:'feedback',mode:'parallel',actionIds:[highlightActionId,clapActionId,soundActionId],wait:'all'}],
  otherwise:[], priority:0, execution:'oncePerActivation'};
```

The awardActionId references the actual canonical action containing awardSpec. Do not persist this rule and an onCorrectActions duplicate. Score display references scoreId, not "Score" string. If teacher renames to Points, all actions still resolve. Find Usage lists rule and display. If deleting Score, require replacement compatible number source or explicit deletion of dependent actions/displays; default reject.

## 15. Complete workflow — Fruit Collection Game

Original Update 10 example: collect four fruits, +10 each, start Lives 3, incorrect tap decreases one life, collected items display updates, trophy at four, retry screen at zero lives. Use one activity (collection/explore variant with validated targets as specified in 23) with unique accepted objects. Define project Score 0, scene or activity Lives 3 with min 0 (teacher chooses scope), Collected Fruits empty list with duplicates disallowed. Use Object List extension if available; baseline use unique stable text tokens assigned to fruit objects via explicit authored mapping rules, not display names. Progress bound to list length with max 4. Render Score Card, Lives hearts (max 3), List Display and Progress Bar. Initial shows 0 points, three hearts, empty basket, 0%.

Correct unique fruit event: guard not already collected (or rely on canonical activity accepted-unique event); append fruit, then increase score by 10, highlight. If append no-op because duplicate, no reward. Admission must prevent two concurrent events passing same guard before commit; dispatcher serializes. On listChanged (extension) or activity progress/completion event check length ==4, trigger trophy and completion once. Incorrect validated attempt: decrease Lives by 1, play retry voice. On variableChanged Lives ==0, disable/complete failure path as supported by activity spec, show retry screen; do not mark correct completion. If Lives reset and retry permitted, explicit action decides whether collected list resets and whether score is preserved; source default preserves project score. To avoid farming rewards across retries, teacher should either preserve collected IDs or use per-session reward ledger by fruit, or explicitly reset score with transparent rules. Do not invent silent refunds. Branch condition uses event after mutation, not pre-mutation value.

| Event | Score | Lives | Collected | Progress |
|---|---:|---:|---|---:|
| Initial | 0 | 3 | empty | 0% |
| Apple accepted | 10 | 3 | Apple | 25% |
| Apple tapped again | 10 | 3 | Apple | 25% |
| Wrong object | 10 | 2 | Apple | 25% |
| Banana accepted | 20 | 2 | Apple, Banana | 50% |
| Grapes accepted | 30 | 2 | Apple, Banana, Grapes | 75% |
| Orange accepted | 40 | 2 | all four | 100% |

Check all displays derive from values, never manually update progress in each rule. At 100% trophy appears exactly once. If Lives reaches zero first, no additional input admitted until retry path reactivates. Branch outcome and scoring policy should be visible in Mapping and Test diagnostics. Fixture is synthetic and does not contain actual child data.

## 16. Canonical contracts and proposed extensions

Reuse exact baseline types from 03, especially VariableDefinition, ListDefinition, TimerDefinition, ValueRef, Condition, DataActionSpec, RuntimeSession, TimerRun, EventRule, ActionGroup. Do not redefine duplicate model modules. Introduce pure typed helper ports at engine boundary; example (names proposed):

```ts
type DataFailure = 'missing-reference' | 'out-of-scope' | 'unavailable' |
  'type-mismatch' | 'invalid-number' | 'division-by-zero' | 'invalid-index' |
  'limit-exceeded' | 'unsupported-operation';
type DataResult<T> = {ok:true;value:T} | {ok:false;code:DataFailure;message:string};
interface MutationOutcome {
  changed:boolean;
  dataId:VariableId | ListId | TimerId;
  previous:unknown; next:unknown; numericDelta?:number;
  reason?:'same-value'|'duplicate-item'|'missing-item';
}
// Internal outcomes use typed values in implementation; unknown here marks union boundary.
interface DataEnginePort {
  read(ref:ValueRef, context:ReadContext):DataResult<ResolvedDataValue>;
  compare(condition:Condition, context:ReadContext):DataResult<boolean>;
  reduce(spec:DataActionSpec, context:MutationContext):DataResult<MutationOutcome>;
}
```

ReadContext carries immutable compiled definitions, session snapshot, scene and activity/event identity, read-only clock samples; MutationContext adds admitted action identity and deterministic random state. Reducer implementation should return next state/patch plus events, with orchestrator committing atomically; port sketch is illustrative, not replacement for repository signatures. `ResolvedDataValue` is typed scalar/list or tagged unavailable result, not arbitrary JS object. Use discriminated schemas and exhaustive checks. Validate authored and imported definitions statically and runtime operands dynamically. No `eval`, `Function`, callbacks in persisted data or raw object interpolation. IDs use branded types from 03, no string magic.

| Requested feature not fully represented by 03 | Proposed schema work |
|---|---|
| Object Lists | tagged ObjectRef(sceneId,objectId), list item discriminant and runtime union |
| Event object/value sources | typed event-context ValueRef, old/new and delta |
| Scene and project built-in data | explicit scope-aware built-in reference variants and registry |
| Extra activity built-ins | expand keys and per-activity return types; unavailable state |
| Random / Append Text | modifyVariable variants with typed operands and seeded random |
| Sort / Shuffle | list action variants, ordering and deterministic seed |
| Text startsWith/endsWith | extend Condition operator enum and type validation |
| Timer Add/Reduce, stopped/ended | typed timer adjustment actions and phase/cycle state |
| listChanged and threshold crossing | EventTrigger additions and payload validation |
| Dynamic max/min, icons, style variants | discriminated DisplayFormat extensions and asset references |
| Circular, switch and reward displays | explicit format or transient feedback descriptor |
| Project elapsed clock | session clock extension with pause/navigation semantics |

Before exposing advanced controls, implement schema validators, migrations, runtime behavior, authoring commands, reference scanning, undo and tests. Unsupported advanced options show clearly unavailable or are hidden; no fake controls. Keep original requested features on roadmap. Maintain backward-compatible migration of older projects; reject unknown future features safely rather than silently drop. Scope changes are dependency-sensitive. A display format extension must not alter existing authored value or action semantics.

## 17. Implementation modules, commands and persistence

Follow 02 folder structure; adapt names to actual repository rather than wholesale replace. Suggested `domain/models/data.ts`, `domain/schemas/data.ts`, `engines/data/{readValue,reduceVariable,reduceList,timerReducer,scopeLifecycle}.ts`, `engines/conditions/evaluateCondition.ts`, `registries/builtInData.ts`, `features/data/{DataPanel,VariableEditor,ListEditor,TimerEditor,DataBindingSection,ModifyVariableEditor,ConditionBuilder,DisplayTemplatePicker}.tsx`, `components/ui/` shared primitives, `runtime/session/` orchestration, `runtime/evaluator/` display formatting, `application/commands/dataCommands.ts`, `application/selectors/dataSelectors.ts`. Keep React UI definitions separate from pure runtime registries. No dependency from pure engine to Zustand, React, DOM, storage or UI registry. Data store selectors subscribe by ID; timer updates batch by scheduler. Debug panel bounded ring buffer. Use SCSS BEM e.g. `.data-panel__item--selected`, `.variable-editor__value-preview`, `.condition-builder__operand`, `.data-display--score`; no inline app CSS except documented dynamic geometry exception. Use shared design tokens, no ad hoc colors. Use accessible labels and keyboard controls for chip menus, list reorder and numeric scrubbing. Mock services supply actual fixture definitions, not hardcoded values in components; mock repository operations use persistent IndexedDB per 04. Seed only when empty. No fake save/score/generation success.

Authored commands: create/update/duplicate/delete variable/list/timer, set scope and reset policy, change initial values, add/reorder/remove list initial item, add bound display, replace binding, configure display format, create/update rule condition, add/replace data action. Every command validates references and commits once. Compound operations (create variable + display, replace reference + delete) are one undo transaction. Slider gestures transient until commit. Runtime commands: dispatch validated data mutation through action engine, advance timers, initialize scope, reset test value in isolated session. No direct runtime mutation via editor store. Save stable IDs and all authored definitions/actions/bindings; current score and clock not autosaved. Reopen restore initials. Import/export preserve ID references, remap on duplication. Scene duplicate remaps scene and activity scoped definitions plus internal actions/displays/conditions, preserves shared project variables. Project duplicate remaps internal IDs and retains intended asset semantics per 10. Build reverse reference index scanning nested conditions, operands, display min/max refs, timer rules and object list values. Find Usage navigates exact location. Default reject unsafe deletion; explicit replace with compatible source, remove dependent elements, or cancel. Never use name-based lookup for repair. Schema migration reports unsupported fields. Save revision protection, error recovery and undo history policies from 04 apply.

## 18. Timeline, testing and diagnostics UI

No data track. Score card, counter and progress are ordinary visual object clips. Activity is I track, scheduled narration A track. Data actions live inside rules, not independent motion clips. Timeline marker event actions if supported must use shared dispatcher; mere seeking never executes. Test Mode is existing preview/test workflow, not third editor mode. Show Data panel live initial/current columns or context-labeled value. Test reset control edits temporary session only, emits test-only event or suppresses normal rules explicitly; proposed default silent test override for inspecting conditions, separate button "Run change event" if needed. Do not make diagnostic override award score by accident. Show condition evaluation trace and recent action results: before/after, skipped due to dedupe, unavailable reference, divide by zero, timer phase and elapsed. Do not log raw transcripts or sensitive student data. Limit history length, allow clearing view without modifying execution ledger. Editor state selection and scroll survive testing where possible. Preview Correct/Incorrect state simulates visual result with test snapshot and no real reward mutation. Player and Test use same reducers, guards, event ordering, timers and rendering bindings. Export interactive package uses same runtime; linear video export must explicitly choose simulated path or refuse unsupported interactive behavior (36).

## 19. Test matrix and release acceptance

Use existing test framework; proposed Vitest pure unit, RTL component interaction, Playwright browser workflow. Fake clock and seeded RNG, no reliance on actual delays or random UI values. Tests must exercise real commands and persisted authored fixtures, not just snapshots. Representative tests:

| Test | Expected |
|---|---|
| Set/increase/decrease/multiply/divide number | exact result, finite validation |
| Division by zero / wrong operand type | structured error, no mutation/event |
| Clamp 95 + 10 max100 | 100, actual delta5 |
| Text/Boolean incompatible arithmetic | action hidden and runtime reject imported invalid |
| Copy variable with same type | value copied, stable independent IDs |
| Reset initial nonzero | restores configured initial |
| List duplicate append | no change, no extra reward |
| Insert index length+1 UI | append valid after conversion |
| Remove invalid index | error, unchanged |
| Sort/shuffle extension | stable comparator / seeded reproducibility |
| Condition ALL/ANY/NOT | short-circuit, invalid empty group rejected |
| Between inclusive bounds | true at both endpoints |
| Unavailable value under NOT | error not true |
| Rename Score | all references unchanged |
| Delete referenced variable | dependency dialog, no loss |
| Scene duplicate | local references remapped, project score shared |
| Project score across scene changes | retained until restart |
| Retry activity | project score preserved, no duplicate completion reward |
| Correct tap duplicate delivery | exactly one reward |
| Four unique fruits | four rewards, 100% progress |
| Wrong tap at Lives1 | zero, failure path once |
| Timer pause/resume | correct accumulated elapsed |
| Countdown ends across large tick | expiry exactly once |
| Countdown adjustment extension | correct remaining and expiry semantics |
| Blocking activity | scene timer pauses, configured feedback timer continues |
| Explicit global pause | both configured clocks pause |
| Old timer callback after navigation | ignored |
| Hidden score display | source changes; shown value current |
| Two displays bound to same variable | identical numeric value, independent style |
| Progress invalid max<=min | unavailable, diagnostic |
| Reward popup | actual delta only; no second mutation |
| Seek timeline | no score/attempt/navigation effects |
| Exit Test and reload | authored initial preserved |
| Save failure | visible error, retry without data loss |
| Keyboard-only authoring | create, bind, condition, reorder usable |
| Tamil and Unicode text | correct display, no unsafe HTML |
| Event cycle | bounded and diagnostic, UI responsive |

Acceptance walkthrough: create blank project, add three fruit objects, create Score, bind Score Card, author correct rule, test wrong then right, verify +10 once, change scene, restart, save/reopen and repeat. Add second bound display and verify both. Run typecheck, lint, unit/integration and browser tests, report exact commands/results. Do not claim completion based on static screenshot. Performance benchmark representative project (e.g. 200 definitions, 100 displays) and timer updates, adjust limits only with evidence. Avoid global rerenders on unrelated changes; cache formatted display data by relevant revisions, not stale values. Test accessible focus, reduced motion, visible labels, and no authoring overlays in exported lesson.

## 20. Implementation phases and Codex handoff

Original Update 10 recommends early complete scoring before advanced games. Preserve sequence while building persistence and tests incrementally, not postponing safety until last phase.

1. Audit actual data models, behavior records, stores, preview/player, activity engine and mock repository. Identify migration needs and current score implementation. Record conflicts before editing.
2. Variable library: Number/Text/Boolean, scopes, initial values, CRUD, validation, history and persistence.
3. Modify Variable actions and shared dispatcher; baseline set/increase/decrease/reset/toggle then multiply/divide. Pure reducer tests.
4. Dynamic Text, Score Card, Counter and Data Binding; real canvas clips and runtime selector updates.
5. Built-in activity data and Tap/Click scoring integration; complete example, dedupe and runtime isolation tests.
6. Simple conditions, true/false action cards, shared event rules; threshold checks and cycle safeguards.
7. Lists and baseline actions; typed Object List extension only after schema migration.
8. Stars/Lives/Progress/List displays, typed template extensions, reward popup and presentation effects.
9. Timer controllers, clock integration, expiry rules, pause/reset, adjustment extensions.
10. Advanced operations, ALL/ANY/NOT, additional built-in refs, Mapping integration and end-to-end tests. Validate all import/export paths, performance, accessibility and recovery before release.

Each phase must preserve existing working editor/playback behavior and pass tests. Do not implement advanced UI before runtime capability exists. Use one shared system across all 12 activities. Dependencies on 21 Mapping, 22 Interaction and 35 Playback must be coordinated; where a required trigger or activity mode is not supported yet, keep feature explicitly unavailable until implemented. Report files changed, actual test evidence, unresolved issues and migration results to creator.

## 21. Source alignment and open engineering decisions

Source: original Update 10 `Pasted markdown (7).md` inspected for variables, presets, list actions, built-in data, conditions, displays, timers, scoring workflow, fruit collection example, management, timeline and lifecycle. Prior 03, 09 and 16 inspected for canonical contracts, visual controls and execution policy. Older source references to right Properties and separate Video/Interactive workspace are superseded by approved left-only Scene | Design layout. Source says five functional areas but enumerates six; retain all six plus timer controllers. Retain requested Object Lists and advanced operations as explicitly identified extensions, rather than silently remove them or claim already supported. Original source does not prescribe exact numeric limits, clock anchoring, list no-op policy, random algorithm, text equality, scope/reset compatibility matrix, threshold semantics, reward idempotency keys or advanced display formatting representation; proposed defaults above need repository verification. In particular project timers across scenes, object reference lifetime, activity retry reward policy, built-in branch progress and parallel data writes require implementation review. No actual repository code has been audited or modified; no tests have been run. This file is a detailed specification, not proof of functioning Studio.
