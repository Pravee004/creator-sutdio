# Canopy Studio — Interactive Story Activity

**Document:** 34-ACTIVITY-INTERACTIVE-STORY.md  
**Status:** Implementation specification; proposed refinement of the provisional story contract.  
**Dependencies:** 03 Data Models, 04 State and Persistence, 06 Workspace UI, 07 Scene Mode, 09 Property Panel, 10 Project and Scene Management, 15 Timeline, 16 Shared Action Engine, 20 Data, 21 Mapping, 22 Interaction Engine; coordinate with 35 Playback and 36 Export.

## 1. Objective and source boundary

Interactive Story lets a creator build an educational lesson in which a learner chooses what happens next. A choice is represented by a visible scene object and leads to another existing scene, optionally subject to a typed condition. The scene can contain ordinary video, narration, animations and other activities. The creator never needs to write scripts or connect programming blocks.

Established requirements are choice options, destination scene, branching conditions, required choices, saved progress, fallback scene and allowing previous choices. The provisional contracts in 03, 21 and 22 establish stable IDs, conditional eligibility, ungraded choices, scheduler-controlled navigation and explicit history policy. No separate detailed original Interactive Story document was found among the supplied activity sources. The templates, UI details, history behavior and extended policies in this document are proposed refinements, not additional confirmed user requirements. Inspect the actual repository before implementation; no application code has been audited or tested by this document.

### Non-negotiable architecture

- Exactly Scene and Design modes. Interactive Story lives in Scene mode, not a new editor mode.
- Reuse the scene list, timeline, canvas objects, property inspector, interaction states, condition builder and action registry.
- One canonical branch definition per choice. Mapping and story overview are projections, not duplicate executable graphs.
- Scene navigation is owned by the shared scheduler; a click never changes scene directly.
- Authored project, learner session, optional learner checkpoint and editor selection are separate state domains.
- An eligible story choice is normally ungraded. It does not automatically increment Score or emit correct-answer feedback.
- No fake controls, silent fallback to sequential navigation, arbitrary JavaScript conditions or unbounded automatic loops.

## 2. Proposed story templates

| Template | Educational example | Branch behavior |
|---|---|---|
| Choose Your Adventure | Hen chooses forest or farm | Two explicit destinations |
| Character Conversation | Ask a farmer about eggs or grain | Dialogue scenes return to a hub |
| Educational Decision | Choose how to help a thirsty plant | Consequence scenes; optional graded activity separately |
| Explore and Discover | Visit animal habitats | Hub with learner-controlled revisits |
| Conditional Story | Open a door only after collecting a key | Boolean condition on choice |
| Adaptive Lesson | Choose practice or challenge after a quiz | Number variable condition |
| Multiple Endings | Different decisions lead to different endings | Explicit scene endings |
| Collect and Unlock | Explore three places, then unlock celebration | Shared progress variables/list; conditional choice |

Templates instantiate normal scene objects, activities, data definitions and optional event rules with new IDs in one undoable transaction. Show a preview of created dependencies. Never overwrite existing variables with the same display name. A template is authoring assistance, not a different runtime engine. Multiple endings require an explicit terminal policy supported by the scheduler; do not mark a non-final scene as terminal by supplying an invalid destination ID.

## 3. Workspace and visual authoring

Retain the approved left navigation rail (Scenes, Layers, Assets, Activities, Data, Properties, Mapping), one resizable contextual left panel, canvas to the right, contextual toolbar and bottom timeline. No permanent right inspector. Use the existing dark tokens, Inter typography, 28–32px compact controls, 4/8/12/16px spacing, visual cards, swatches and progressive disclosure. Scene and Design switch remains at top. Design edits illustrations for choices but does not expose branching logic.

Creator flow:

1. Create or select a scene, e.g. Forest Entrance.
2. Add story activity from Activities. Choose a template or blank.
3. Add or select choice objects (text buttons, illustrated objects, characters or groups) on canvas.
4. Select each choice card in Properties, choose a destination using scene thumbnail picker.
5. Optionally add a condition using the shared visual condition builder.
6. Set activation and feedback using existing interaction state strip and timeline clip.
7. Open Mapping to inspect advanced side effects or Story Overview to inspect derived scene edges.
8. Test from current scene using isolated session, then test full lesson from beginning.

Canvas role-assignment mode highlights eligible local objects. Click to assign, Escape cancels, Enter confirms; list selection provides keyboard equivalent. Assignment is one command, never a persistent special tool mode. Show creator-only badges Choice 01, Choice 02 and destination label. Hide these overlays in learner preview. Choice badges follow stable object IDs and transforms. Scene thumbnails show destination name and broken-reference warnings, not row index. Canvas object names and accessible choice labels are independent where the schema supports it.

## 4. Contextual property inspector

Default sections, top to bottom:

| Section | Visual control | Behavior |
|---|---|---|
| Story header | Icon, editable name, activity status | Select timeline clip, locate activity |
| Choice Options | Thumbnail cards, +, drag handles | Add existing object or create choice object |
| Selected Choice | Object chip, destination thumbnail | Edit only selected choice |
| Condition | Compact condition chip, + | Open shared condition popover |
| Activation | Pause & Wait / Continue Playing | Reuse ActivityBase |
| Completion | Choose and Continue, optional submit | Supported policies only |
| Fallback | Scene thumbnail or None | Explicit no-eligible-choice handling |
| Story Progress | Remember Choices toggle | Session-only baseline |
| Advanced | Collapsible | History, required count, unavailable choice appearance, optional checkpoint |

Mock layout:

```text
Interactive Story                       ...
Choice Options                         +
[forest icon] Explore Forest     > Forest
[farm icon]   Visit Farm         > Farm
------------------------------------------
Selected: Explore Forest
Destination [Forest thumbnail        v]
Condition   [Has Key is true          x] +
------------------------------------------
Activation  [Pause & Wait | Continue]
Fallback    [Choose scene            v]
Remember choices                    [on]
Advanced                            >
```

The creator does not fill a full table of all fields for every choice. Each card shows concise summary, selecting it reveals contextual controls. Reuse object pickers, scene picker, condition chip and action cards. Duplicate choice command requires distinct object assignment and new choice ID; do not create two indistinguishable active choices on one object. Remove choice does not delete the scene object or destination. If a choice object belongs to another activity, check overlapping input ownership and warn. Use accessible labels, focus order, visible validation errors and non-color-only status. At 1024px collapse panel as documented in 06; no body horizontal overflow.

## 5. Canonical data and proposed extensions

Baseline from 03:

```ts
interface InteractiveStoryConfig {
  choices: {
    id: string;
    objectId: ObjectId;
    destinationSceneId: SceneId;
    condition?: Condition;
  }[];
  fallbackSceneId?: SceneId;
  rememberChoices: boolean;
  allowPreviousChoices: boolean;
  requiredChoices?: number;
}
```

Use existing ActivityBase, stable ActivityId, SceneId, object references and timeline activity clip. Existing ActivityRun variant has `selectedChoiceIds: string[]`. Do not replace the project schema merely for the story feature. Choice array order defines authoring list and default keyboard order, not scene order. Validate uniqueness of IDs and source objects, membership in owning scene, destination existence and condition scope. A self-loop is legal if learner-controlled and clearly warned. Destination is a single explicit scene ID; choice routes cannot depend on display labels.

Baseline immediate branch accepts one choice and navigates. The provisional `requiredChoices` field is ambiguous when each choice has a destination. Treat undefined or 1 as supported. Reject values greater than 1 until an explicit multi-choice routing extension is implemented; never silently choose the last destination. Likewise `allowPreviousChoices` is defined below as eligibility of previously committed choices, not history rewind. These are proposed clarifications of ambiguous fields, to be reviewed before schema migration.

Proposed extensions (add only with versioned schema, validators, UI and player support):

```ts
interface StoryChoiceExtension {
  accessibleLabel?: string;
  unavailablePresentation?: 'hide' | 'disable';
  unavailableReason?: string;
}
type StoryRoutingExtension =
  | { mode: 'singleDestination' }
  | { mode: 'collectThenContinue'; requiredDistinct: number;
      continueObjectId: ObjectId; destinationSceneId: SceneId };
```

CollectThenContinue needs choice records without individual destination ownership, therefore requires a discriminated schema replacing the baseline choice shape for that mode, not merely appending fields to the existing interface. Conditional alternate destinations per choice, explicit End Lesson, return-to-hub shortcuts and durable checkpoint metadata also require explicit support. Do not expose these controls as operational until implemented.

## 6. Choice objects and eligibility

Choice objects are ordinary scene instances with authored artwork and timeline lifetime. They can be text, a button-like shape, group, image or character. An eligible choice must meet all conditions:

- Owning activity is active and accepts input in current scene generation.
- Object is visible in effective runtime state, enabled, inside its lifetime and not blocked by another input owner.
- Condition evaluates true using current committed Data Engine values.
- Destination exists in compiled snapshot and is allowed by scheduler.
- Previously accepted choice is permitted according to history policy.

Evaluate eligibility at activation and on relevant committed data/visibility/enable changes. Recheck on accepted tap; a stale UI must never bypass a condition. Use derived dependency subscriptions rather than polling every frame. Condition evaluation errors are diagnostic failures, not false answers. Baseline hide/disable policy proposed: disable unavailable choices with accessible explanation where safe; hide only through authored appearance or supported extension. Do not leak secret conditions or answer keys to learner UI. Editor lock does not disable learner input.

If an object is assigned as a choice and generic Tap/Click target at overlapping times, use shared ownership arbitration. No single input should commit two navigation requests. Allow ordinary objectTapped feedback only through existing semantic routing rules and explicit ownership. Keyboard Enter/Space and pointer click normalize to one semantic intent; dedupe synthetic clicks. Dragging an object in authoring never chooses a story branch.

## 7. Destination and scene management

Destination picker uses stable SceneId. List current project scenes with thumbnail, title, order and optional search. Current scene is allowed with loop warning. New scene shortcut creates a scene and assigns the branch atomically. Reordering scenes changes default next-scene behavior but never explicit branch destination. Renaming scenes updates derived labels. Deleting destination must show incoming choice references, fallback references and Mapping action references; allow cancel, remap, or remove affected choice in one transaction. Never silently redirect to scene index zero.

Duplicating a scene uses existing remapper: local objects, activity IDs, choice IDs and owned rules become new IDs; external destinations remain shared unless user explicitly clones the target subgraph. A self-reference in duplicated scene should follow the documented internal scene remap. Duplicate project remaps all internal references. Undo restores entire reference transaction. Missing destinations from imported legacy data produce repair diagnostics. Preview cannot claim a missing branch works. Explicit terminal scene behavior follows 10/35; a branch may target the final scene and end naturally there, or use a future explicit terminal action if supported.

## 8. Conditions and branch examples

Use shared `Condition` and `ValueRef` types (compare, all, any, not). Never serialize condition as a string of executable code. Display friendly chips, e.g. `Score ≥ 50` or `Has Key is true`. Scope must be resolvable in current activity/scene. Project variables are appropriate for progress across scenes. Activity-scoped built-ins refer only to legal current context; do not depend on disposed activity runs in other scenes.

Example Forest Entrance:

| Choice | Destination | Condition |
|---|---|---|
| Explore Forest | Forest | None |
| Open Treasure Door | Treasure Room | HasKey = true |
| Return Home | Farm | None |

HasKey is a project Boolean initialized false. Forest scene has an ordinary Tap/Click activity with correct or ungraded key collection; shared Data Action sets HasKey true. On returning to Forest Entrance, door becomes eligible. Score can be independent Number variable. A `variableChanged` event can drive reveal feedback, but eligibility itself derives from current data and does not require a second rule to maintain a duplicated Boolean.

Example adaptive learning: after quiz completion, set project Score using Data Actions. Story choice Challenge is eligible if Score >= 50, Practice is always eligible. Do not automatically award points for choosing Challenge. If an automatic route based on score is desired, use ordinary shared Mapping conditions and navigation, not an invented hidden choice.

Conditions are bounded by shared 20/21 limits. Run feasibility lint for obvious impossible comparisons or unavailable scope; do not claim arbitrary dynamic conditions are statically decidable. Show conditional reachability as possible rather than guaranteed.

## 9. Required choices and completion

Default `submission.mode = instant`, `completion.kind = submitted`, blocking activation and afterBlockingActions feedback barrier. A valid learner choice emits an ungraded result and completes the activity. Manual submission can be supported by keeping one selected choice, showing a Continue button, and rechecking eligibility before commit. Merely selecting a card in manual mode does not award points, record committed history or navigate.

Required choice count >1 is deferred as explained in section 5. To build a hub requiring exploration today, create separate branches to locations and project variables/list recording visited locations, return to hub, gate Exit by progress condition. Example: FarmVisited, ForestVisited and PondVisited Boolean variables; Exit eligible when all true. This satisfies multiple required visits without a conflicting multi-destination activity. Choice selection does not automatically set arbitrary variables; explicit actions perform authored data changes. For pure story, a condition completion policy may delay branch admission only if semantics are explicitly supported; avoid a blocking deadlock when condition can no longer change. Validate unsupported combinations in compiler.

## 10. Runtime state machine and atomic commit

Reuse common lifecycle inactive → active → validating → feedback → completed (or cancelled). Story-specific phases are derived UI, not a second lifecycle owner. A valid branch is ungraded. Technical failure is not incorrect. Runtime may maintain a session-owned navigation intent and choice visit record; these are proposed internal state structures rather than new authored records.

Suggested intent:

```ts
interface PendingStoryBranch {
  sessionId: string;
  generation: number;
  activationId: string;
  attemptId: string;
  choiceId: string;
  destinationSceneId: SceneId;
  commitId: string;
}
```

Input acceptance is atomic with respect to current generation and activation. Resolve choice, verify condition and eligibility, reserve one commit key, freeze destination, store committed response, update built-ins and emit shared events. On failure leave prior response unchanged and show actionable explanation. On duplicate tap ignore. Do not create a second navigation request. Use existing event ordering contract from 21/22: accepted input, answerSubmitted, validationResult ungraded, activityCompleted when completion criterion is met, then settle required feedback. Store branch intent before dispatch so observers see consistent committed state. Do not recursively dispatch from reducers.

Navigation is admitted only after required feedback or explicit manual continuation. While waiting, disable further branch selection. Feedback clock continues if scene clock blocked. Destination is frozen at valid commit; subsequent data changes do not retroactively change a committed choice. If project edited during preview, immutable compiled snapshot remains authoritative. If destination cannot load, retain recoverable pending intent and do not repeat rewards on retry. Cancel pending intent on session disposal, restart, seek that invalidates activation or competing accepted navigation. No partial transition of scene state before destination preparation succeeds.

## 11. Navigation arbitration and feedback

Use the same navigation port as Go to Scene, Next Scene and Previous Scene actions. A story branch is a semantic request generated by the activity, not an additional authored Go to Scene action. Mapping may add sound, pose change, narration, data operations and other feedback. Do not generate an invisible duplicate navigation action for the branch.

Proposed arbitration refinement for 35: once an activity commits a branch, reserve the navigation slot for that activation until required feedback settles. If another explicit navigation action is triggered by feedback, treat it as a competing request; report compiler warning and reject the conflicting request rather than silently overriding the selected destination. Outside an active branch reservation, use shared deterministic priority and stable ID tie-break rules from 16/21. A natural scene-end default must not override a reserved branch. If a separate higher-level stop/restart command occurs, cancellation takes precedence. This reservation policy is a proposed refinement, not an existing scheduler guarantee; reconcile before implementation.

Required feedback group uses shared `wait: all` and finite action handles. Non-awaited sounds do not block the transition; cancel or explicitly hand off according to shared audio policy. A failed required action surfaces recoverable feedback error, with retry or skip according to product policy, not another branch commit. Endless bounce or looping sound cannot constitute a finite barrier. A timeout must be diagnosed, not reported as completed animation. If manual continuation is configured, show a clearly labeled accessible button after feedback eligibility; avoid a second navigation choice disguised as Continue.

On successful transition: suspend outgoing inputs, stop old generation resources and scoped timers, perform source transition if implemented, initialize destination scene runtime according to reset policies, increment scene generation and visit identity, emit sceneStarted once. Do not emit natural sceneEnded merely because a learner jumped early. Preserve project-scoped variables. Scene and activity reset policy follows 20, not choice history. Editor playhead and selected scene do not change due to student navigation unless explicitly following preview in a non-authored UI view.

## 12. Timeline and blocking behavior

Story activity uses an I-track clip in existing scene timeline. Scene duration derives from canonical duration function; do not create a parallel Story Timeline. At blocking activity start boundary, scene clock pauses exactly once, scene-timed visual and audio evaluation pauses, and feedback clock can advance event-triggered motion and audio. Choice objects must be available at that boundary. Compiler flags hidden or out-of-range objects that cannot become available through supported event feedback while blocked. No requirement to extend the timeline by a student's waiting duration.

Nonblocking story permits video to continue while choices are available. Clip end closes uncommitted choices. If no branch was accepted, normal scene flow continues unless authored fallback semantics specifically apply at that boundary. If a branch was committed before clip expiry, preserve reservation through its finite feedback barrier; hold natural scene-end navigation until reservation settles. This proposed scheduling detail requires 35 tests. Cancellation on explicit scene exit remains valid. Prevent simultaneous blocking activities with conflicting choice ownership; reject ambiguous activation configurations at compile time or apply documented existing arbitration, never let two independent activities freeze the same clock indefinitely.

Preview seeking reconstructs authored visual state, not hypothetical choices. Seeking past an uncommitted story activity must not select a random branch or increment visit counts. In editor scrub mode show choice overlay according to seek reconstruction policy; Test Interaction starts fresh runtime at intended activation. Full playback with branching follows selected path, not global linear timestamp. Exported linear video needs an explicit resolved path (36); never silently flatten choices or claim video supports live branch selection.

## 13. Fallback and dead-end recovery

Fallback is an explicit destination used when an active story cannot offer any eligible choices. Distinguish these reasons:

| Reason | Baseline response |
|---|---|
| All conditions false | Wait for activation feedback to settle; evaluate again; offer fallback if still none |
| All previously committed choices forbidden | Offer configured fallback |
| Choice objects not yet visible during finite activation feedback | Wait until feedback settles |
| Broken destination or malformed condition | Authoring/compile error; runtime recoverable diagnostic |
| Destination resource load failed | Retry loading or exit preview safely |
| No choice and no fallback | Accessible blocked-state explanation and safe exit; no silent navigation |

Proposed default fallback presentation is an explicit Continue button with configured destination, not automatic jump on every transient eligibility change. This avoids skipping a scene while a condition or object is about to become available. Automatic fallback is an optional advanced policy requiring schema support, deterministic trigger point, cycle guard and explicit creator setting. No fabricated selectedChoiceId for fallback; record a distinct navigation reason in session trace. Do not count fallback as a required choice or give score automatically. If an eligible choice becomes available while fallback is displayed but not committed, refresh UI and withdraw fallback. Commit fallback through same navigation arbitration; if committed, do not reroute retroactively.

A missing fallback scene is a broken authored reference; never interpret as sequential next. A fallback self-loop warns, and automatic self-loop is blocked by transition guard. If there are no possible eligible choices statically, publish readiness must fail unless supported explicit fallback provides a valid recovery route.

## 14. Remember choices, previous choices and history

These controls need precise semantics. Proposed baseline:

- Remember Choices stores committed `(activityId, choiceId)` in current learner session across scene visits. It is not durable disk persistence and does not change project data.
- Allow Previous Choices controls whether an already committed choice can be selected when the activity is revisited. If false, previously committed choices become unavailable. Requires Remember Choices; disabling remember forces revisit eligibility or validation error for inconsistent config.
- Current activation response is stored regardless of remember setting; it is cleared on a new activation. A committed choice cannot be selected twice within one activation.
- History records only committed choices, not hover, focus or rejected clicks. A branch accepted but destination load failed remains the same committed record; retry does not create another record.
- Revisit by explicit branch is a new scene visit and activation. Previous-choice permission does not rewind variables, effects, score or previous scene state.
- Previous Scene action resolves ordered project scene list according to 10/16, not actual story path history. Do not rename it Back in the story UI.

A separate learner Back / Undo Story feature is deferred. If added, define whether it revisits prior scene freshly or restores a snapshot, whether committed rewards roll back, and what happens to timers, async media and external effects. Full rollback of arbitrary side effects is not promised. Prefer explicit Return to Hub choice for baseline. A navigation trace can retain bounded recent entries for diagnostics; it is not a replacement for canonical remembered-choice membership. Never prune membership while silently allowing previously prohibited choices.

## 15. Optional saved learner progress

Saved progress is an explicit learner persistence feature distinct from project autosave. Baseline is in-memory session progress. Durable resume needs approval of storage scope, identity, retention, checkpoint policy and export compatibility. If implemented, use a separate repository and versioned record keyed by lesson/package ID, published revision and anonymous local learner profile if supported. Do not put learner data in project JSON, Asset Library or editor history.

Suggested checkpoint shape (proposal):

```ts
interface StoryCheckpoint {
  schemaVersion: number;
  lessonId: string;
  lessonRevision: string;
  checkpointSceneId: SceneId;
  rememberedChoices: { activityId: ActivityId; choiceId: string }[];
  projectDataSnapshot: unknown; // replace with validated serializable Data Engine contract
  rewardLedgerSnapshot: unknown; // replace with validated shared ledger contract
  updatedAt: string;
}
```

Capture only after successful navigation at a documented safe boundary, before destination activation or after initialization with explicit resume marker. Choose one consistent boundary; do not save partially completed feedback. Restore validated project variables/lists and reward ledger atomically, create fresh runtime generation, enter checkpoint scene using defined entry/reset semantics. Do not replay previous choices or pending audio. Scene-scoped transient state normally reconstructs fresh. Do not serialize DOM, worker, media, timers or function references. A mid-activity exact resume extension is separate.

If revision differs, reject resume by default with Start New Lesson option; migration requires explicit compatibility map for scene, activity, choice and data IDs. Do not guess nearest scene by name. If storage unavailable, show progress is session-only. Provide clear resume, restart and delete-progress actions. Local device storage is not multi-device sync. Keep learner data minimal, define retention and consent appropriate to deployment; do not assume child privacy compliance. No identity collection needed for baseline. Never save raw voice recordings or transcripts as part of generic story checkpoint unless separately authorized and designed.

## 16. Mapping and derived story overview

Reuse existing Mapping rail and expanded canvas view. Optional Story Overview is a derived scene-level view, not third editor mode. Nodes are scenes; edges are choice destinations and fallback, with condition labels. Distinguish explicit story edges, explicit Go to Scene actions and implicit default order. Edge keys derive from owning activity and choice IDs; node layout metadata is editor-only. Clicking edge selects canonical choice; adding edge invokes same Add Choice / destination command, never writes duplicate executable graph. Removing edge invokes Remove Choice or Clear Fallback with confirmation as appropriate.

Example:

```text
[Forest Entrance] -- Explore Forest --> [Forest]
       |                                    |
       | <--------- Return -----------------+
       +-- Open Door [HasKey] --> [Treasure Room]
       +-- Visit Farm ----------> [Farm]
       +-- fallback ------------> [Help Scene]
```

Use distinct line styles for fallback and conditional edges; accessible text legend. Scene node thumbnail, activity count, incoming/outgoing count, terminal marker only when supported. Provide fit, zoom, keyboard navigation and accessible scene/edge list. Existing React Flow candidate can serve view; it must not execute navigation. Do not add mandatory mapping step for simple choices. Layout positions may persist in existing mapping metadata only if schema supports distinct scene graph keys; otherwise keep session-only or extend versioned metadata. Never treat dragged node position as scene sequence or condition priority.

Diagnostics: unreachable scenes under conservative graph approximation, missing destinations, no outgoing choices, self-loop, strongly connected components with no possible exit, fallback loops and duplicate source assignments. Dynamic Mapping actions and conditions may invalidate static conclusions; label possible issues accurately. Learner-controlled cycles are valid exploration. Automatic transition chain cap follows 21 proposed 32 consecutive automatic transitions, reset after genuine learner input, with configurable engine safety policy only after testing. No total learner-choice cap solely because story revisits are intentional. Bound diagnostics and resources independently.

## 17. Feedback states, data and scoring

Reuse shared Interaction States strip and EventRule records. Baseline state cards:

| UI state | Canonical event |
|---|---|
| Before | activityActivated |
| Choice accepted | answerSubmitted and/or validationResult ungraded |
| Completed | activityCompleted |
| Hint | hintRequested |
| Retry | activityRetried, only before committed navigation where supported |

Unavailable choice click can show local non-graded explanation; do not emit incorrect validation. Per-choice feedback currently lacks choice-specific trigger qualifier in 03. To target a particular branch, either use existing eligible objectTapped rule where it is explicitly safe before branch commit, or extend canonical event envelope with `choiceId` and trigger/value support, e.g. `storyChoiceCommitted` and `storyFallbackCommitted`. Prefer the latter for rewards and committed-only effects. Do not use an ordinary objectTapped event to award points for a disabled or rejected choice. Specialized events are proposals and must be added to shared registry, validation, Mapping UI and runtime tests before exposure. No new story-local action arrays.

Creator example: completing Forest key activity adds 10 to Score once per activation or once per session depending teaching policy; sets HasKey true. Returning to entrance enables Treasure choice. On choosing Treasure, play narration and animate door through finite shared actions, then navigate. For a once-ever branch reward across revisits, use a project Boolean `TreasureRewarded` and everyEvent guard `false`, then set true before incrementing, or an explicit per-choice ledger extension. The shared oncePerSession execution key is consumed on first matching event even if condition false; do not use it as first-true threshold. Score never derives automatically from number of selected branches. Ungraded exploration may award participation points only through explicit Data Actions.

Data displays can bind project Score, HasKey text, visited-location list length and other supported references. Do not pretend `choiceCount`, `lastChoiceId`, `visitedScenes` or `branchCount` are existing BuiltInKeys; propose them only with typed extensions. Baseline `lastAnswer` may expose accepted choice label/value according to shared typed value semantics if implemented, but use stable choice identity for logic, not display text. Keep raw navigation trace separate from authored list data. Resetting activity selection must not reset project reward variables unless an explicit Data Action or scope policy does so.

## 18. Implementation architecture and commands

Use React + TypeScript, SCSS with BEM, reusable existing components, mock backend fixtures and real local project persistence. No inline application CSS except existing documented dynamic geometry exceptions. Domain and runtime stay independent of React.

Suggested module structure (adapt to actual repository):

```text
src/features/activities/interactive-story/
  model/story-config.ts
  model/story-validation.ts
  runtime/story-handler.ts
  runtime/story-eligibility.ts
  runtime/story-history.ts
  ui/StoryProperties.tsx
  ui/StoryChoiceCard.tsx
  ui/StoryDestinationPicker.tsx
  ui/StoryChoiceOverlay.tsx
  ui/interactive-story.scss
  tests/story-handler.test.ts
src/features/mapping/story-overview/
  StoryOverview.tsx
  deriveStoryGraph.ts
  story-overview.scss
```

Shared registries own activity template metadata, pure runtime handlers and UI descriptors; do not import React into compiler or player domain. Reuse scene thumbnail picker, condition builder, activity clip, input dispatcher, action engine and scheduler. Suggested command intents: AddStoryChoice, AssignStoryChoiceObject, SetStoryDestination, SetStoryCondition, ReorderStoryChoices, RemoveStoryChoice, SetStoryFallback, UpdateStoryHistoryPolicy. Each validates references, creates one undoable authored transaction and autosaves committed revision. Editing text uses existing coalescing rules. Runtime choice selection is never an authored command. Story preview and lesson player use same compiled snapshot and handlers.

Reducer interface follows existing registry conventions: initialize(config, context), deriveEligibility(state, data, scene), acceptIntent(state, intent, context), validateSelection(snapshot), cancel(reason). Runtime returns semantic effects for dispatcher; navigation adapter executes effects only with current generation token. Avoid new global Zustand store holding a second project graph. Subscribe to only changed choice eligibility and presentation; memoize graph projections by authored revision, not playhead frame. Tests should verify disposal of subscriptions and absence of stale render closures.

## 19. Full lesson example — The Hen's Adventure

Create scenes:

| Scene | Content | Route |
|---|---|---|
| 1. Farm Entrance | Hen introduces lesson; two choice buttons | Forest or Pond |
| 2. Forest | Tap key hidden among leaves | Return to entrance |
| 3. Pond | Count three ducks | Return to entrance |
| 4. Treasure Door | Door animation and celebration | Final scene |
| 5. Help | Explain what to do next | Return to entrance |
| 6. Ending | Summary and farewell | Natural end |

Project variables: HasKey false, PondComplete false, Score 0. Entrance choices: Forest (always), Pond (always), Treasure Door (HasKey AND PondComplete). Remember Choices on; Allow Previous Choices on to allow revisits. If creator disables previous choices, verify that failed or skipped destination activities cannot make required route impossible; use explicit recovery route. Fallback Help only if no eligible choices. Scene 2 key activity sets HasKey and reward once according to configured guard. Scene 3 Counting requires three ducks, sets PondComplete true and optional reward. Each return uses a visible story choice to entrance or shared navigation action after feedback. Scene 4 only accessible by configured choice in ordinary flow; compiler cannot enforce security authorization from UI condition alone, and debug jump intentionally may bypass route. Scene 6 natural end because last in canonical order and no override.

Timeline at entrance: 0–4s introduction, choice objects appear at 4s, blocking activity begins 4s, scene clock pauses. Learner chooses Forest at wall time 12s; branch feedback 1.2s runs on feedback clock, then scheduler transitions to scene 2. Returning initializes entrance anew and preserves project data. No duplicate score on revisiting collected key when reward guard true. After completing pond, door becomes eligible. Full preview shows actual chosen path and branch trace; authoring timeline remains local to selected scene.

Creator workflow acceptance: create all scenes, add choices visually, map destination thumbnails, set two conditions with shared chips, test wrong/unavailable choice, complete both prerequisites, return, unlock door, reach ending, save/reload authored project, repeat from fresh session. No code editor or duplicate scene graph required.

## 20. Validation, persistence and accessibility

Authoring validation: at least one choice for ordinary story; unique choice IDs and choice object IDs; existing local objects and destination scenes; valid condition types and scope; fallback exists if supplied; supported requiredChoices and completion combination; history flags consistent; blocking activation reachable; available input at activation; finite feedback barrier; no competing navigation actions on same branch without explicit resolution. Distinguish blocking errors from warnings such as intentional loop. Use dependency index for scene/object deletion. Validate after import, migration, undo and redo. Compiler checks immutable snapshot before playback or export. Do not silently repair ambiguous data.

Project persistence stores canonical activity and condition references through 04 repository; no transient eligibility, current selection or learner progress in authored JSON. Mock data must survive reload using actual local repository, not hard-coded re-seeding. Migrations preserve stable IDs and report missing destinations. Backup/import roundtrip should preserve branch semantics even if scene order changes. Learner session storage optional as section 15; no saved progress claim until repository tested.

Accessibility: meaningful choice names, focus indicators, keyboard tab/Enter/Space, large touch targets, screen reader announcement of available/unavailable state, no color-only lock indication, accessible fallback and retry. Focus moves to destination heading after transition; preserve orientation for learner. Do not disclose hidden branches by focus order. Avoid autoplay narration overlapping choice feedback; support captions and muted mode. Reduced motion respects settings without bypassing required logical action completion. Child-friendly error messages do not expose internal IDs. English/Tamil labels render and wrap without truncating meaningful options. Test mobile touch and desktop authoring at target viewport sizes.

## 21. Acceptance and regression tests

These are implementation acceptance criteria, not executed test results. Use Vitest for pure conditions, history and arbitration; integration tests for registry/dispatcher/repository; Playwright for authoring and learner flows. Use deterministic mock clock and fixtures. Test actual domain effects, not just visual screenshots.

| ID | Case | Expected result |
|---|---|---|
| ST01 | Add story to scene | Canonical activity and I clip created atomically |
| ST02 | Add existing object as choice | Stable local reference stored |
| ST03 | Add duplicate source object | Rejected with explanation |
| ST04 | Choose destination thumbnail | Stable SceneId stored |
| ST05 | Rename destination | Label updates; route unchanged |
| ST06 | Reorder scenes | Explicit choice route unchanged |
| ST07 | Delete destination | Incoming references shown; no silent redirect |
| ST08 | Remap deleted destination | One undoable transaction |
| ST09 | Undo remap | Exact original references restored |
| ST10 | Duplicate scene | Choice and local object IDs remapped |
| ST11 | Duplicate self-loop | Internal destination follows remap policy |
| ST12 | Duplicate project | All internal references resolve in new project |
| ST13 | Save/reload | Choices, conditions and fallback preserved |
| ST14 | Condition true | Choice enabled if otherwise eligible |
| ST15 | Condition false | Choice unavailable |
| ST16 | Variable changes | Eligibility refreshes from committed data |
| ST17 | Condition scope invalid | Compiler reports error |
| ST18 | Stale UI click after condition false | Rejected without reward or route |
| ST19 | Hidden choice object | Cannot activate |
| ST20 | Out-of-lifetime object | Cannot activate |
| ST21 | Editor lock | Does not disable learner choice |
| ST22 | Keyboard activation | Same semantic input as tap |
| ST23 | Synthetic duplicate click | One commit only |
| ST24 | Two rapid different choices | First accepted commit owns branch |
| ST25 | Manual selection | No history or navigation until submit |
| ST26 | Manual submit rechecks eligibility | Stale selection rejected |
| ST27 | Valid choice | Ungraded validation result |
| ST28 | Invalid input | No incorrect-answer event |
| ST29 | RequiredChoices greater than one | Unsupported baseline configuration flagged |
| ST30 | Blocking activation | Scene clock pauses at boundary |
| ST31 | Feedback animation during wait | Feedback clock advances independently |
| ST32 | Waited action completes | Branch admitted once |
| ST33 | Manual feedback continue | No transition until explicit continue |
| ST34 | Failed feedback | Recoverable state; no reward replay |
| ST35 | Infinite waited effect | Compiler error or bounded failure |
| ST36 | Competing navigation | Deterministic reservation policy and diagnostic |
| ST37 | Natural end during pending branch | Reserved branch takes precedence |
| ST38 | Restart during feedback | Pending intent cancelled |
| ST39 | Stale load callback | Cannot transition new generation |
| ST40 | Destination load failure | Retry same intent; no duplicate commit |
| ST41 | Successful destination | sceneStarted once |
| ST42 | Explicit early jump | No fabricated natural sceneEnded |
| ST43 | Nonblocking window expires | Uncommitted input closes |
| ST44 | All choices false | Explicit fallback offered after activation settles |
| ST45 | Choice becomes available before fallback commit | Fallback offer refreshed |
| ST46 | Fallback commit | No fake choice ID or automatic reward |
| ST47 | Missing fallback | Recoverable dead-end error |
| ST48 | Intentional learner loop | Allowed with warning |
| ST49 | Automatic transition cycle | Guard interrupts bounded chain |
| ST50 | Remember on, previous allowed | Revisit permits choice |
| ST51 | Remember on, previous forbidden | Committed choice unavailable on revisit |
| ST52 | Remember off | No cross-visit eligibility history |
| ST53 | Inconsistent history flags | Validation or explicit supported normalization |
| ST54 | Failed branch load retry | One remembered-choice record |
| ST55 | Project data across visits | Preserved according to reset policy |
| ST56 | Reward guard across revisit | No duplicate reward |
| ST57 | Seek past choice | No invented branch or reward |
| ST58 | Test restart | Fresh runtime; authored project unchanged |
| ST59 | Graph edge edit | Same canonical choice updated |
| ST60 | Graph node drag | Layout metadata only |
| ST61 | Conditional graph lint | Possible reachability clearly labeled |
| ST62 | End lesson scene | Correct natural terminal behavior |
| ST63 | Tamil choice label | Renders and accessible name preserved |
| ST64 | Reduced motion | Logical feedback barrier still settles |
| ST65 | Preview/player parity | Same accepted path and data state |
| ST66 | Optional checkpoint revision mismatch | Resume rejected safely |
| ST67 | Optional checkpoint restore | Validated data and reward ledger restored atomically |
| ST68 | Optional storage failure | Session-only message; no false saved status |
| ST69 | Linear export unresolved branch | Explicit path selection required |
| ST70 | Complete Hen Adventure fixture | Unlock, revisit, feedback and ending work end to end |

Optional tests ST66–68 apply only when durable progress is implemented. Add dedicated tests for collect-then-continue, explicit endings, automatic fallback or alternate destinations if those extensions are approved. Run typecheck, lint, unit/integration and browser tests; record actual commands and outcomes in implementation PR. Do not mark this specification as implementation pass.

## 22. Implementation sequence and definition of done

Phase A — inventory actual repository and reconcile 03/16/21/22 names, schema and scheduler semantics. Identify compatibility issues and migration needs. Confirm requiredChoices and previous-choice semantics with product owner. Phase B — implement baseline choice config, commands, validators and visual inspector. Phase C — shared activity handler, eligibility subscriptions, input dedupe and ungraded commit. Phase D — scheduler reservation, finite feedback, explicit fallback and revisit history. Phase E — derived overview, dependency repair, persistence and full lesson fixture. Phase F — accessibility, playback parity, diagnostics, export coordination and regression tests. Phase G — optional durable checkpoint, collect-then-continue, advanced endings and automatic routes only after contracts approved and tested.

Baseline done when creator can create branches without code, assign destinations and conditions visually, preview actual learner choices, revisit scenes according to explicit history policy, recover when no eligible branch exists, retain correct scoped data, save/reload authored project and reach an ending through shared runtime. All relevant tests must pass. Advanced controls remain hidden or explicitly unavailable until backed by real capability. No new permanent sidebar, story mode, duplicate action engine or second source of truth.

Open decisions: exact history meaning and revisit policy; whether durable learner progress is part of first release; checkpoint boundary and retention; multi-choice routing extension; branch reservation priority coordination with 35; fallback presentation; explicit terminal scene schema; event qualifiers for choice-specific rewards; derived graph metadata; final limits and performance budgets. These are proposed engineering decisions, not confirmed source requirements. Actual repository and provider capabilities have not been inspected. Implement with existing patterns rather than rewriting unrelated modules.
