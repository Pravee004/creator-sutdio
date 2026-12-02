# 23 — Tap / Click Activity

Canopy Studio | Implementation specification for Codex | Depends on 01–22 | Status: proposed, not implemented

## 1. Objective and source reconciliation

Implement one Tap / Click activity family for educational lessons, using direct visual canvas editing, a reusable contextual inspector, shared Interaction States, shared action cards and the existing runtime. This is not eight activity engines or eight independent property forms. Source: `Pasted text (6).txt`, Canopy Studio — Tap / Click Controls & Properties, sections 1–15, checked against 03, 09, 15, 16, 20, 21 and 22. The original eight named scenarios are Select One, Select Multiple, Explore, Reveal, Trigger, Tap in Order, Tap All and Continue. Tap Count is a validation option or completion variant, not the eighth named scenario. Preserve all eight. Source's Tap in Order sample header says Correct Objects but detailed controls specify Correct Sequence; use the latter. Source's Text-to-Audio action is an authoring tool generating a reusable asset, not a synthesis request on each tap, per 19. Scoring is optional and disabled by default; author rewards through Data actions, not an independent score field. Engineering defaults and extensions below are proposals, not existing code findings.

## 2. Shared workspace and creator journey

Use Scene Mode only. Keep the 52 px left navigation rail, default 320 px resizable contextual panel, large lesson canvas, contextual toolbar and existing bottom Scene/Object Timeline. No right inspector, no separate Interactive mode. The Interaction States strip appears above the timeline when the activity is selected. Mapping opens the same rule representation in the expanded graph workspace. The Activities panel shows Tap / Click and its template gallery; template cards may illustrate a scenario but the final inspector must not have eight permanent scenario tabs. Template selection populates a real configuration; editing the selection and validation changes applicable controls. A creator may begin with existing objects, or a template that inserts actual editable objects and an I-track clip in one command. Cancel setup restores the prior state. For partially authored configurations, persist a clearly incomplete draft and block publishing until required roles are repaired.

Suggested journey: select Tap / Click; choose a template or use selected scene objects; assign interactive objects directly on the canvas; mark correct objects or sequence if applicable; set completion and activation; add optional On Tap actions; configure feedback via states; test; save. The creator must be able to complete a simple one-answer activity with only object selection and one correct marker; no mandatory scoring, audio, mapping or advanced settings. Selecting an activity clip or activity badge resolves the same activity ID. Selecting a role object shows its activity role with a way back to activity properties; ordinary object editing stays available without changing the role. Direct canvas manipulation edits authored geometry, whereas Test Interaction modifies runtime only.

## 3. Common inspector and visual assignment

```
Tap / Click                 ...
Activity 01 · I1
Interactive Objects         +
[Apple ✓] [Banana ×] [Grapes ×]
Selection     None | Single | Multiple
Validation    Correct Objects
Validate      Instant | On Submit
On Tap Actions              +
[Highlight · tapped object]
[Play Sound · tap sound]
Completion    Correct answer
[Test Interaction]
> Advanced Settings
```

Reuse ContextualInspector, PropertySection, ThumbnailPicker, CanvasPicker, IconGroup, ActionCard, AddActionMenu, TimingControl and ConditionBuilder from 09. A thumbnail identifies a scene instance (name and ID), not an asset. Show duplicate instances separately even if thumbnails match. Add opens canvas picking; click eligible objects, use keyboard-accessible list alternative, confirm selection atomically. Remove checks rule targets, correct IDs, sequence entries, reveal associations, submit/continue references and data binding dependencies. The quick toolbar shows Mark Correct, Mark Incorrect, Set Order, Assign Reveal Target only when relevant. Correct markers are author-only overlays and never visible to students. When removing a correct object, require explicit repair or mark draft invalid; never silently choose another. In single-select, selecting a new correct object can replace the previous correct role with clear confirmation or explicit radio semantics. Object labels and accessible names should distinguish identical fruit instances without exposing the answer key. No repeated permanent Correct/Incorrect Feedback form: those actions live in Interaction States.

Common controls: interactive objects, Selection None/Single/Multiple, Validation None/Correct Objects/Correct Sequence/Tap Count, applicable submission, On Tap action cards, completion, Test Interaction, collapsed Advanced Settings. Where a template fixes a value, display a short summary instead of redundant controls. Switching purpose is an explicit conversion command, with warning for incompatible answer roles and rules. Preserve compatible configuration and references, do not automatically delete unrelated scene artwork. Visual controls use design tokens, compact 28–32 px rows, swatches, icon groups, thumb grids and direct canvas selection. No long schema-generated forms.

## 4. Canonical model and extensions

Import Activity, TapClickConfig, SelectionConfig, ObjectId, EventRule, ActionGroup and ActivityRun from 03. Existing baseline (reference, not a new competing type): `objectIds`, `selection`, `validation` (`none`, `correctObjects` with `match: any|all`, `sequence`, `tapCount` with requiredCount and unique), `purpose` (`select|explore|reveal|trigger|sequence|count`), optional `requiredObjectIds`. ActivityBase owns activation, submission, retries, completion and feedbackBarrier. Clip owns scene timing. The templateId may distinguish the eight creator templates without adding a new ActivityKind. Continue maps to purpose trigger with explicit first accepted tap completion and navigation rule; a manual completion button can also use the existing manual continuation policy. Tap All maps to count with required IDs and unique coverage, ungraded. Do not equate reaching a tap count with covering a required subset. Correct object set validation uses exact match for all, not just number or subset. `match:any` baseline Select One requires exactly one selected correct ID. All template examples are independent configurations of the same kind.

Proposed versioned extension, only after inspecting current schema and migrating fixtures:

```ts
interface TapBehaviorExtension {
  gesture: 'tap' | 'doubleTap' | 'longPress';
  repeat: 'oncePerObject' | 'everyTap' | 'toggle';
  duringPlayback: 'ignore' | 'restart' | 'switchObject' | 'repeatAfterFinish';
  disableAfterTap: boolean;
  showProgress: boolean;
  actionScope: 'shared' | 'individual';
  sequencePolicy?: {
    wrongTap: 'retryStep' | 'resetSequence';
    allowRepeatedObject: boolean;
    lockCompletedSteps: boolean;
    allowUndo: boolean;
    highlightCompleted: boolean;
  };
  revealRoles?: { triggerId: ObjectId; targetIds: ObjectId[] }[];
}
```

This illustrates additional authoring fields, not an instruction to persist all of them blindly. Keep repeat/eligibility separate from event rule execution frequency. Reveal roles may be derived from existing action targets if unambiguous; only persist explicit associations when needed for completion. Add checkmark selection style to canonical SelectionConfig only via migration; existing outline/fill/glow remain. A custom hit region needs typed geometry and coordinate-space support; do not accept arbitrary SVG/JS from activity config. Additional completion types first accepted tap, required actions settled, distinct required count, and persistent remain active need explicit shared CompletionPolicy or handler criterion extension; use existing allRequired where it is genuinely equivalent. No fake successful grading for Explore, Reveal, Trigger or Continue. Store only UI preferences in editor state and runtime response separately. Advanced policies unsupported by current schema must be gated, not silently ignored.

## 5. Select One — select the apple

Creator places Apple 01, Banana 01 and Grapes 01, adds them as roles, marks Apple correct. Selection single; validation correctObjects/any with exactly one configured correct object for this template. Default instant submission; optional manual with existing button or built-in accessible Submit. Completion correct; retry allowed. The learner taps banana: select banana, submit once, incorrect result, optional shake and retry narration. Retry clears selection according to common retry policy, leaves cumulative attempts. The learner taps apple: correct result, optional highlight and clap; reward +10 via rule oncePerActivation; after required feedback complete, release blocking barrier. A tap on background or an object outside role set is ignored; it is not an incorrect answer. Manual mode allows switching choices and deselect if enabled before submit. Instant mode locks input at accepted submission, so deselection cannot undo already committed validation. Selection color is purple by default, not correctness green until feedback. Correct/incorrect state cards reference rules rather than config arrays.

| Property | Visual control | Default |
|---|---|---|
| Interactive objects | Canvas picker + thumbnails | Creator selected |
| Correct object | Check marker | Exactly one |
| Selection | Segmented | Single |
| Validate when | Segmented | Instant |
| Selection style | Outline, Glow, Checkmark, Fill | Outline |
| Selection color | Swatch | Studio purple |
| Allow deselect | Toggle when applicable | Before submission |
| On Tap actions | Shared action cards | Optional |
| Completion | Correct or manual continue | Correct |

States: Before, Correct, Incorrect, Hint, Completed. Optional On Tap is a trigger view, not another state engine. Correct result should not automatically add score unless a creator explicitly configures a reward. Hint may reveal correct object through authored feedback; editor answer overlays alone are never learner hints.

## 6. Select Multiple — select all fruits

Example objects Apple, Carrot, Grapes, Potato, Banana, Broccoli; correct set Apple, Grapes, Banana. Multiple selection, allow deselect, neutral highlight, count display optional. Required selection count derives from number of correct IDs unless explicitly overridden for a supported rubric; baseline exact set requires compatible limit and required count. Unlimited or custom maximum; reject max below correct set size. Manual submission default recommended for teaching; automatic submission only when readiness criterion met, then compare actual IDs. Do not automatically accept three arbitrary items. No validation on every interim selection unless a distinct supported per-item grading feature exists. Partial correctness optional: report structured details, no full reward unless exact set matches. Retry clear all by default; keep correct selections is extension with explicit response restoration and no repeated per-item rewards. Correctness feedback must not appear before submission unless deliberately authored as instructional feedback; correct selection outline itself remains neutral.

| Property | Options |
|---|---|
| Correct objects | Multiple check markers |
| Required selections | Auto / custom compatible count |
| Maximum selections | Unlimited / custom |
| Allow deselect | On / off |
| Show selection count | On / off |
| Appearance | Outline / Glow / Checkmark / Fill |
| Validation | Exact correct object set |
| Submission | Automatic / Manual |
| Submit button | Existing object / built-in |
| Partial correctness | Optional rubric |
| Retry | Clear all / Keep correct |

Set comparison is order independent, unlike sequence. For `[apple, grapes, banana]` accept; `[apple, grapes, carrot]` incorrect or partial by rubric; `[apple, grapes]` not ready for automatic submission; `[apple, grapes, banana, carrot]` incorrect if allowed. Duplicate IDs never inflate size. States Before, Selected, Correct, Incorrect, Hint, Completed. Selected is an authoring preview of response state or activityInput event filtered by role, not a second response engine.

## 7. Explore — discover the animals

Place Elephant, Lion, Bird, text bubble and optional voice assets. Selection none, validation none. Configure per-object On Tap rule: elephant shows fact text and plays explanation; lion shows lion fact and roar; bird shows bird fact and flying pose animation. Shared actions can be added once for every accepted tap, using typed tapped-object context where supported. Individual action rules use stable object IDs plus owning activity context. No correct or incorrect grading; emit accepted tap and exploration progress, then ungraded completion when configured criterion met. Default completion all unique required animals explored; alternatives required distinct count or manual Continue. Repeated exploration may be allowed without increasing unique progress. When narration plays, Ignore is safe default; Restart cancels owned audio/animation and starts the new attempt; Switch to new object replaces previous information; Repeat after finish permits another accepted tap when previous action settles. Explicitly hide prior bubble with action or reuse one text object; no undocumented auto-hide of authored objects. If completion requires exploration playback to finish, track settlement per object and release only after required feedback. An audio failure needs accessible text fallback and explicit diagnostic; do not pretend voice played.

Inspector: interactive object thumbnails; shared/individual action scope; selected animal's action cards; Allow repeated exploration; During Playback; Show Explored Indicator; optional hide previous information; completion. Exploring state preview chooses an animal and visualizes its outcome without executing score, audio autoplay or navigation. Before, Exploring, Completed are contextual states; hints optional, no mandatory wrong feedback. Example progress after Elephant, Elephant, Bird = 2/3, not 3/3. Lion finishes coverage when accepted and configured barrier settled.

## 8. Reveal — tap egg to reveal chick

Author three visible eggs and three hidden chicks. For each egg use canvas picker to assign corresponding chick; action cards Hide Egg (Fade Out), Show Chick (Pop In), optional Play Sound Egg Pop. Selection none, validation none; groups Together or Sequential. Initial hidden state is authored base visibility or explicit Before event, not guessed from name. Reveal target must exist at activation time even if hidden; its lifetime covers the frozen scene checkpoint and required feedback. A hidden target cannot receive taps until it is eligible under runtime visibility policy. Trigger behavior Keep, Hide or Change Image. Reveal actions Show, Change Image, Change Text, Change Pose; transitions reuse 18. Do not mutate the library asset. Repeat once, every tap or toggle reveal only where trigger remains accessible and reverse action is explicitly configured. Toggle on a hidden trigger is invalid without another reachable control. One-time reveal completion counts distinct required reveal groups whose required actions succeeded or resolved by explicitly configured fallback. Failed required actions do not silently mark revealed. Show progress 0/3. Reset returns owned visual overrides and response to baseline without rewriting authored visibility. If unrelated rules also change a target, remove only the activation-owned contribution per 16/22; never restore global snapshot over unrelated changes.

Inspector uses a compact visual Egg → Chick assignment row, thumbnail target picker, action cards, group mode and repeat, completion. Before, On Tap, Revealed, Completed states reference existing rule/handler outcomes. The Revealed preview is a visual sample of the selected egg, not another appearance action list. For each tap the action engine owns cancellation and feedback timing. If all eggs are tapped but the final reveal has not settled, keep the barrier until its required group settles. If a reveal is purely instant, settle in the same dispatch cycle. Required action-settlement and toggle policy require versioned extensions if not present.

## 9. Trigger — make the hen dance

Author Hen 01 and Apple 01. Tap hen, Play Animation Happy Dance, Bounce Hen, Play Sound Happy Music, Highlight Apple. All use existing typed action handlers, with event-relative ranges and group execution Together/Sequential, not scheduled object timeline edits. No selection or grading. Targets include tapped object, another scene object or supported explicit multiple targets; validate capability and lifetime. Repeat Once or Every Tap; during playback Ignore, Restart, Repeat after finish. Ignore while playing recommended to avoid overlapping audio and repeated motion; Restart must cancel only the previous owned group, not all scene audio. If several objects have independent groups, track owner per activation/object and expose explicit concurrency policy. Default completion required actions finished; alternatives first accepted tap, manual continue, remain active (nonblocking or explicitly reachable exit for blocking). A looping dance or looping sound must be bounded or nonblocking if the group waits; reject impossible completion. Group settlement does not mean correct answer. Before, Action Playing, Completed states; no fake Correct/Incorrect feedback. Keep event timing controls in action configuration; no extra duration field for pose animation asset.

## 10. Tap in Order — numbers 1 to 5

Place numbers in arbitrary positions 3,1,5,2,4. Creator chooses Set Order on Canvas and clicks 1,2,3,4,5. Display numbered author-only badges and reorderable thumbnail strip. Expected sequence is ordered stable ObjectId array; independent of spatial positions, visual layer order or display label. Clear, undo and reorder the sequence in one transactional edit; cancel restores original. Selection none; validation sequence; step validation immediate or On Submit. Immediate compares next expected ID only. Wrong tap policy retry current step (default) or reset sequence. Keep completed step indicators, optional lock after tap, progress, optional Undo before final submission. Repeated expected object IDs require explicit allowRepeatedObject and must not be locked after first occurrence if needed later. Student pressing an already locked object is ignored, not an error. For sequence [1,2,3,4,5], accepted 1 then wrong 3 retains cursor at 2 under retryStep. Correct 2 progresses. ResetSequence clears accepted prefix, not cumulative reward ledger. Manual mode records a sequence response and checks exact equality on submit; do not leak expected next item through auto-correct marking. Step progress/feedback can be authored via typed step outcome events if implemented; do not emit whole-answer Correct five times. Whole correct result occurs once when entire expected sequence validated. Incorrect-step feedback is distinct from submitted incorrect answer and should not consume a global attempt unless documented rubric explicitly says so. If baseline lacks step events, use generic accepted tap plus handler progress overlay until versioned extension is supported. States Before, Correct Step, Wrong Step, Hint, Completed. Undo removes last accepted step before final completion; does not automatically reverse awarded score. Avoid per-step scores by default.

## 11. Tap All — light up all stars

Place five star objects with default outline. Required Objects All or Custom subset; baseline selection none, no graded answer. Track unique accepted required IDs. On Tap Change Color to gold and Play Sound; optionally disable tapped star; show progress counter, bar or existing bound text. Default prevent duplicate counting on. Completion all required IDs visited, not merely five arbitrary taps. All required objects are valid; optional non-required objects are ignored for coverage, not incorrect unless creator explicitly changes activity to graded validation. If repeated visual feedback allowed, progress remains unchanged on repeats. Example tap star1, star1, star2 → 2/5. If a custom required tap count is desired, choose Tap Count variant with unique or repeated policy; count criterion and all-required coverage must be named differently. Repeated count may accept same object N times only by explicit author choice and must not be combined with disable-after-tap if the count becomes impossible. Dedicated Counting activity (29) covers quantity-specific teaching; do not award two rewards for one shared input. States Before, In Progress, Completed. Reset clears unique history and removes activation-owned gold overlays, without restoring a different activity's modifications. A dynamic display binds to progress derived from the handler, not a second independent counter unless a creator intentionally authors a variable.

## 12. Continue — navigate safely

Place an existing arrow/button or built-in accessible Continue control. Selection none; no graded validation. On Tap optional button press Scale and click audio. Enable when activity starts, narration finishes or condition met. Use event and condition registry; narration-finished trigger may need typed extension (do not infer from waveform rendering). Completion first accepted tap and required actions finished. Navigation choices Resume, Next, Previous, Specific Scene, Finish Lesson. Use visual scene thumbnail picker for explicit destination and stable scene ID. Default prevent repeated tap on; reserve continuation token immediately on accepted tap, then execute bounded actions and exactly one scheduler navigation request. If Wait for Actions off, immediate navigation cancels remaining scene-owned effects as normal. Never allow rapid taps to skip scenes. Do not emit Correct for navigation. Condition can enable runtime input independent of authored visibility. If condition never becomes true, provide reachable fallback or publish diagnostic for blocking lesson. Navigation failure releases or restores interaction only according to explicit recoverable policy; never navigate to unintended next scene. States Before, Pressed, Completed. Continue as an activity template is distinct from a generic activity's manual continuation button; avoid creating two navigation rules for the same control. If used as manual completion of an existing activity, route the input to that activation rather than a concurrent blocking Tap/Click.

## 13. Property applicability and advanced settings

| Control | One | Multi | Explore | Reveal | Trigger | Order | All | Continue |
|---|---|---|---|---|---|---|---|---|
| Role objects | yes | yes | yes | yes | yes | yes | yes | yes |
| Correct markers | yes | yes | — | — | — | — | — | — |
| Selection / deselect | yes | yes | — | — | — | — | — | — |
| Manual submit | optional | yes | — | — | — | optional | — | — |
| Object actions | optional | optional | yes | yes | yes | optional | optional | optional |
| Sequence picker | — | — | — | — | — | yes | — | — |
| Unique progress | — | optional | yes | yes | optional | yes | yes | — |
| Repeat policy | optional | optional | yes | yes | yes | optional | yes | — |
| Completion | yes | yes | yes | yes | yes | yes | yes | yes |
| Test | yes | yes | yes | yes | yes | yes | yes | yes |

Advanced settings collapsed by default. Show applicable only: Gesture Tap / Double Tap / Long Press (Tap default, alternatives extension and accessible single-action equivalent); hit area object bounds / custom region (default bounds, renderer eligibility still applies); scene playback pause/continue (blocking default for required task); time limit off or explicit timer; attempts unlimited for practice or finite with recovery path; repeat policy allow/ignore/restart; wait for required actions on; disable after completion on; reset activity available where allowed; scoring disabled / custom points shortcut that creates a typed Data rule; background audio continue/reduce/pause per 19 with pause default for blocking timeline audio; selection style swatches. Scoring shortcut must show actual variable and rule, not create hidden independent points. No separate timer or audio engine. Show advanced capability unavailable if not supported, with reason; no pretend toggles.

## 14. Runtime reducer, validation and eligibility

Use registry contract from 22. Handler does not own score, event dispatch, scheduler, or persistence. Proposed pure helper pseudocode using canonical branded IDs:

```ts
const exactSet = (selected: readonly ObjectId[], expected: readonly ObjectId[]) => {
  const s = new Set(selected), e = new Set(expected);
  return s.size === e.size && [...s].every(id => e.has(id));
};
const exactSequence = (actual: readonly ObjectId[], expected: readonly ObjectId[]) =>
  actual.length === expected.length && actual.every((id, i) => id === expected[i]);
const coversRequired = (seen: readonly ObjectId[], required: readonly ObjectId[]) => {
  const s = new Set(seen);
  return required.length > 0 && required.every(id => s.has(id));
};
```

Reject duplicate authored role IDs, empty required sets, invalid counts, stale refs, or impossible configurations before runtime. Existing TapClick response contains selectedIds, tapHistory, exploredIds. Keep accepted tap history bounded; for count use aggregate acceptedCount extension rather than retaining unbounded history; preserve exact sequence response within authored length; unique coverage can derive from set or stable array. Additional revealedIds, pending group tokens, accepted step prefix and in-flight tap owner require explicit runtime extension, not authored flags. Status and attempts belong to ActivityRunBase; step substate is handler response. Initialize response at activation with no selections and enabled eligible role IDs. A new attempt resets response according to retry policy; reset clears relevant response and visual contributions but does not erase committed project score/attempt ledger. New activation gets new identity; session reward can remain oncePerSession.

Input normalizes pointerup/click, touch and keyboard into one semantic tap with event identity; no raw DOM events in authored records. Convert screen point through inverse viewport/object transforms and renderer hit test. Accept only active role, current generation, active activation, visible and enabled instance inside clip lifetime and supported hit area. Respect input ownership if overlapping activities. Reject duplicate delivery by event ID; intentionally distinct taps are subject to repeat policy. Do not award on pointerdown then again on click. Drag, pointercancel, selection handles and authoring click cannot trigger learner events. Keyboard Enter/Space activates eligible focus target once; preserve focus after reveal or disable by moving to next logical target. For alternative gestures, avoid double-tap ambiguity and ensure accessible alternative, otherwise leave disabled. An accepted tap emits activityInput once and optional objectTapped semantic event per shared dispatcher ownership; do not attach identical reward to both. For graded instant selection, reduce first, emit input, decide readiness, submit once, validate, emit result, test completion. For ungraded activities no fabricated answerSubmitted/Correct unless explicitly manual ungraded submission. Completion and feedback barrier belong to common lifecycle. No synchronous reentrant event dispatch from reducer.

## 15. Actions, Mapping and timing

Shared action picker: Motion Move/Rotate/Bounce/Shake/Scale/Flip/Return to Position/Move Along Path; Appearance Show/Hide/Highlight/Change Color/Change Opacity/Change Image/Change Pose/Change Text; Character Play Animation; Audio Play Sound/Voice, Stop Sound, Mute, Unmute, Change Volume; Activity Select/Deselect/Submit/Validate/Reset/Retry/Show Hint/Enable/Disable; Data typed variable/list/timer actions; Navigation Resume/Next/Previous/Go to Scene/Finish Lesson. Text-to-Audio opens authoring generation workflow then selects stored asset. Cards edit/preview/duplicate/disable/delete/reorder via canonical commands, group mode Together (parallel) or Sequential. Event actions carry bounded event-relative timing; no new independent scene clips. Use typed context target resolver for tapped object/selected objects if implemented; otherwise explicit object IDs. Validate missing or hidden targets and multiple target capabilities. Group completion waits only for bounded required operations; cancel old group tokens on retry/reset/scene exit. A rule configured in Properties is the same ID shown in Mapping; dragging graph node does not change semantics. Interaction States are projections of triggers and filters, not action copies. The baseline EventTrigger objectTapped lacks activity ID; activity-specific object filtering requires contextual event payload/condition or typed extension before claiming safe isolated per-object rules. Do not globally bind a tap action that fires outside its owning activity.

Scene timeline I clip is activation source. Blocking at 6s freezes scene clock exactly there; feedback clock can progress bounded bounce/sound. Nonblocking active range [start,end) expires and cancels pending inputs; no implied success. Backing clip length is not a child response deadline. Author time limit via Timer Controller with correct clock. Default timeline narration pauses during blocking; event voice uses feedback clock. Resume after required feedback and completion, or manual continue where configured. Scene navigation cancels old queue and input ownership. Scrubbing reconstructs scheduled visuals without actual taps, score, navigation or microphone. Test Interaction creates isolated snapshot at activation, not full player mutation; Preview runs scheduler. Linear export needs chosen fallback path; interactive export uses common engine.

## 16. Scoring and data — complete example

Creator opens Data, creates Number variable Score initial 0 scope Project, adds score display via binding. In Correct state of Select One adds Modify Variable: Increase Score by 10, execution oncePerActivation. Incorrect state optionally decreases Lives by 1 oncePerAttempt; define Lives initial 3 and bounds separately, with recovery condition. Completed state may Show Trophy and Resume Scene. Score rule is separate from tap highlight rule. A correct tap results in one score transaction; repeat click, duplicate browser event, replay of same event identity, or ordinary reset cannot add another 10 for same activation. New scene visit may earn again if intended; choose oncePerSession to prohibit. For Explore/Reveal/Tap All optional reward on activityCompleted, not Correct; if completion can occur without meeting goal, guard required criterion. Per-object reward requires explicit once-per-object activation ledger extension, not everyEvent on repeated taps. Display binds to Score read-only; author Test Mode score never persisted in project. Data changes emit variableChanged only for actual new value. If threshold bonus, guard BonusUnlocked false and set true before visual reward. Do not add score in both Correct and Completed unless intended and shown clearly. Attempt count increments on accepted submission, not each exploratory tap. Logs show event, rule ID, activation, reward decision and result; no child personal data by default.

## 17. Authoring commands and persistence

Proposed commands: createTapActivityFromSelection, applyTapTemplate, updateTapSelection, assignInteractiveObjects, markCorrectObject, setExpectedSequence, assignRevealRoles, updateTapPolicy, setCompletion, addEventAction, removeRoleObject, duplicateActivity, deleteActivity. Names are illustrative; integrate with 04. Commands validate entire patch, commit one revision and undo history transaction. Template instantiation creates real objects, rules/actions and compatible clip; fixture seeding only if absent. Duplicating remaps owned activity/clip/rule/action IDs and role references where scene objects cloned; asset IDs remain shared. If duplicate reuses same objects and overlap occurs, validate input ownership. Cross-scene paste maps required objects and local variables explicitly. Deleting activity removes only owned records and checks inbound references; deleting object checks all activities, actions, data bindings and navigation. Never silently drop correct answers on reload. Save authored config and stable rule IDs in IndexedDB; runtime response, selected student answer, pending animation/audio handles and scores are never project autosave. Undo and redo preserve consistent roles and timeline. Preview snapshot uses saved or current immutable revision, with stale indicator when edit occurs. No fake server success; mock repository implements real persisted commands.

## 18. UI components, implementation phases and diagnostics

Use React + TypeScript, SCSS/BEM, no inline application CSS except dynamic geometry as approved. Proposed modules: `features/activities/tap-click/{TapClickInspector,TapRolePicker,TapTemplateGallery,SequencePicker,RevealRoleRow,TapProgressPreview}.tsx`; `engines/interaction/handlers/tapClick.ts`; `registries/activityUiRegistry.ts`; shared input normalization and selectors in existing application layer. Keep reducer and validator independent of React. Use common canvas overlays and timeline components. Separate semantic commands from presentation: inspector emits command, selectors derive current role thumbnails, renderer reads immutable runtime response. Do not store correctness in CSS class as source of truth. Ensure no hardcoded sample score in real player. Provide validation diagnostics with clickable role repair: missing correct object, duplicate role, invalid count, missing sequence entry, unreachable reveal target, looping blocking effect, repeated navigation, conflicting control ownership, incompatible target, missing asset or invalid scope. Publish blocks critical invalid configs; author can save draft. Accessibility: focus order follows logical role order, labels readable, feedback not color-only, touch target sizes appropriate for children, no rapid flashing, respect reduced motion, preserve textual instruction for audio, Tamil/Unicode text and IME support. Test with keyboard and touch, not just mouse. No learner microphone required for Tap/Click.

Phase A audit repo, compare original source and canonical types, add migrations and fixture tests. Phase B implement pure baseline Select One, Multi, Explore and Tap All; common lifecycle integration. Phase C implement Reveal, Trigger and Continue with shared action settlement, navigation reservation and per-object rule ownership. Phase D sequence, contextual step events and advanced policies after schema support. Phase E visual authoring, Interaction States and Mapping parity, test and save/reload. Phase F regression, accessibility, playback/export parity. Each phase compile/typecheck and run focused unit/integration/browser tests; do not mark complete from static mockups alone. Preserve working existing behavior records with migration rather than rewriting everything.

## 19. Acceptance and regression tests

| ID | Given / action | Expected |
|---|---|---|
| T01 | Add Tap/Click from selected objects | Real activity and one I clip, undoable |
| T02 | Cancel canvas role pick | No mutation |
| T03 | Two instances share asset | Independent role IDs |
| T04 | Remove correct object | Explicit repair required |
| T05 | Single wrong then retry then correct | Two submissions, one success reward |
| T06 | Single manual change choice | No grade until submit |
| T07 | Multi same count wrong IDs | Not correct |
| T08 | Multi correct IDs different order | Correct |
| T09 | Multi selection max incompatible | Publish diagnostic |
| T10 | Multi duplicate tap toggles selection | No duplicate IDs |
| T11 | Explore same animal twice | Unique progress unchanged on second |
| T12 | Explore all animals | Ungraded completion, no Correct |
| T13 | Explore switch narration | Old owned sound cancelled |
| T14 | Reveal hidden chick | Visible after authored transition |
| T15 | Reveal final action pending | Barrier remains |
| T16 | Reveal target missing | Diagnostic, no fake success |
| T17 | Reveal toggle trigger hidden | Invalid unless reachable alternative |
| T18 | Trigger simultaneous motion/audio | Compatible effects settle correctly |
| T19 | Trigger repeated tap while busy | Ignore/restart according to policy |
| T20 | Trigger waits on unbounded loop | Invalid config |
| T21 | Sequence 1 then 3 | Retry current step or reset as authored |
| T22 | Sequence completed prefix | Whole Correct once at end |
| T23 | Repeated sequence ID with lock | Reject impossible configuration |
| T24 | Tap All repeated star | Counts once |
| T25 | Tap All custom subset | Only required coverage completes |
| T26 | Tap Count repeated allowed | Count increments for distinct accepted gestures |
| T27 | Continue rapid repeated tap | One navigation only |
| T28 | Continue condition false | Input disabled, accessible fallback |
| T29 | Pointer + synthetic click | One accepted semantic event |
| T30 | Keyboard activation | Same behavior as tap |
| T31 | Hidden/expired object | No accepted input |
| T32 | Overlapping activities claim same target | Reject or explicit owner |
| T33 | Score repeated event delivery | Reward ledger prevents duplicate |
| T34 | Reset after reward | No second reward in activation |
| T35 | Scrub across I clip | No scoring or navigation |
| T36 | Blocking at 6s | Exact scene freeze, feedback can run |
| T37 | Nonblocking expiry | Cancellation, no fabricated completion |
| T38 | Save and reopen | Same roles, rules, timing, no learner response |
| T39 | Edit rule in Mapping | Same configuration in state card |
| T40 | Export student view | No correct-answer author overlays |
| T41 | Preview stale revision | Restart offered; no live mutation |
| T42 | Undo template creation | All owned records removed atomically |
| T43 | Reduced motion / keyboard | Feedback still understandable |
| T44 | Test Interaction + reload project | Authored Score initial value unchanged |

## 20. Decision register and definition of done

Source requirements retained: eight named scenarios, dynamic inspector, direct canvas assignment, exact set/sequence validation, ungraded exploration/reveal/trigger/all/continue, reusable action groups, progress, repeat control, advanced settings and separate state strip. Engineering proposals: manual default for Select Multiple, repeat ignore while feedback, exact required coverage, event settlement identity, default blocking, scope-safe object filtering, gesture normalization, focus restoration, sequence step events, navigation reservation and runtime cancellation. Explicit extensions: additional completion criteria, repeat policies, reveal association/settlement, step events, checkmark style, custom hit area, narration completion trigger, per-object reward ledger, bounded aggregate count and advanced retry options. Reconcile actual repository before implementation; this document does not establish that those features already exist. Baseline unsupported controls must be gated or not shown. Done means all eight templates share one handler, authoring uses real data and commands, compatible actions and scoring run through common engines, student state isolated, no duplicate awards/navigation, exact grading and unique progress tested, playback and preview parity verified, accessible controls and persisted configuration work. Next: `24-ACTIVITY-MULTIPLE-CHOICE.md`.
