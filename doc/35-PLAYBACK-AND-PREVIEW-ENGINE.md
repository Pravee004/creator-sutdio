# Canopy Studio — Playback and Preview Engine

**Document:** `35-PLAYBACK-AND-PREVIEW-ENGINE.md`  
**Version:** 1.0  
**Status:** Proposed implementation specification; not an implementation report  
**Audience:** Codex and Studio developers

## 1. Purpose and architectural boundaries

Implement one deterministic lesson runtime for the Scene editor, Play Scene, Play Project, Test Interaction and published lesson player. A linear export renderer consumes the same compiler and visual evaluator, with its own offline clock and explicitly resolved lesson path. Do not implement an independent player for each activity. The runtime must handle a narrated video lesson, a question that pauses playback, a child's answer, a character's celebration, and a return to the remaining video without duplicating actions or scores.

Source baseline: 02 System Architecture, 03 Data Models, 15 Timeline System, 16 Shared Action Engine, 19 Audio and Narration, 21 Mapping and Events, 22 Interaction Engine and 34 Interactive Story. The dedicated activity documents 23–34 own specialized input and validation semantics. This document supplies their scheduling and presentation integration, not replacement activity implementations. Where exact tie ordering, clock precision, recovery or resource limits need a decision, this document proposes a policy to verify against the repository before adoption. No source code audit or implementation is claimed.

Non-negotiable: one authored project; one canonical clip timing model; immutable compiled revision; runtime-only learner state; no authored score mutation; no separate Interactive workspace; no permanent right sidebar. The runtime does not depend on React, the editor selection store or a graph layout. Design Mode is an artwork editing environment, not a lesson preview engine. Design draft changes enter playback only after Apply and a new compiled revision. Preserve the approved React, TypeScript, SCSS/BEM and local repository architecture.

## 2. Playback contexts and capabilities

| Context | Start | Input and data effects | Audio | Exit |
|---|---|---|---|---|
| Editor scrub | Arbitrary scene timestamp | None | Silent, explicit audition only | Remain editor |
| Action audition | Selected action and local time | None | Relevant explicit audition only | Restore authored view |
| Play Scene | Current scene at zero | Fresh session, real input | Scene and event audio | Stop at scene completion by default |
| Play Project | Project entry scene | Fresh session, real input | Scene and event audio | End or explicit stop |
| Test Interaction | Selected activity fixture/boundary | Fresh session, selected activity | Configured feedback, optional context audition | Restore selection |
| Published Player | Project entry or supported checkpoint | Real learner session | Scene and event audio | Ending or exit |
| Linear export | Explicit resolved path | No live learner input | Renderable scheduled/replay audio | Finite output |

Play Scene is proposed to stop at a navigation request and show the intended destination rather than silently entering another scene; offer Play Project to test the route. Do not silently ignore the request: validate it and retain diagnostic context. Existing repository behavior must be inspected before changing this policy. Starting a current scene does not invent prior scene outcomes. Project variables initialize from definitions unless a creator explicitly enters test overrides. Overrides belong to a fresh test session and are clearly labeled.

Scrubbing uses the compiler/evaluator but does not instantiate an active learner session. Auditioning a feedback state never awards score, opens a microphone, submits an answer or follows a story branch. The published player must not import editor-only tools, draft artwork state, history, Mapping authoring UI, or mock-only debug controls.

## 3. Workspace and preview controls

Scene Mode retains the approved rail, contextual left panel, central canvas and bottom timeline. Preview is an existing top-bar action, not a third workspace mode. Proposed compact Preview menu: Play Scene, Play Project, Test Selected Activity (enabled when valid). Use a small transport at the canvas or timeline header: Play/Pause, Stop, Restart, current scene time / authored scene duration, mute, fullscreen. Keep time labels tabular, controls keyboard reachable, tooltips descriptive. Do not create a long configuration form for playback.

```text
Scene | Design                          Preview ▾  Export
┌────────┬───────────────────┬──────────────────────────────┐
│ Rail   │ Contextual panel  │ Scene canvas / preview      │
│ Scenes │ Scenes/Properties│                              │
│ Layers │ Mapping/Debug    │     learner-facing content   │
│ ...    │                  │                              │
│        │                  ├──────────────────────────────┤
│        │                  │ Play Pause Stop  06:00 / 10s │
│        │                  │ V1  ██████████████████████   │
│        │                  │ I1            ◆ Question     │
│        │                  │ A1  ██████████████████████   │
└────────┴───────────────────┴──────────────────────────────┘
```

Waiting for activity is not ordinary user pause. Show a compact status such as “Waiting for answer · Scene 00:06.000” and keep learner controls available. Explicit Pause remains available and freezes feedback too. A spinner only indicates actual loading or asynchronous processing, not indefinite learner thinking. If a required action fails, show a visible recovery affordance rather than a permanent spinner. Fullscreen is optional capability; preserve focus and exit via supported browser controls. On exit return focus to Preview and restore editor selection/playhead without committing runtime transforms. In narrow desktop layouts collapse the contextual panel; never hide required student input to make space for diagnostics. Debug data stays in the left panel or a collapsible overlay, not a permanent right inspector.

## 4. Canonical source and compiler

Use the ProjectDocument and stable IDs from 03. Resolve scene object/asset references, artwork revisions, poses, animation sequences, tracks, clip ranges, action schedules, activity definitions, data definitions, rules and bindings. The scene clip owns the scene lifetime and object-local action ranges remain local. Convert local to scene time exactly once. The canonical duration function in 15 determines scene end for both timeline and runtime. Do not derive duration from current playback elapsed time, feedback duration, audio buffer wall time or React component width. A blocking activity's positive backing range is not its answer timeout.

Compilation is a pure operation over an immutable validated revision plus explicit target capability manifest. Build sorted boundary indexes, per-object effect indexes, media manifest, draw ordering, reference index, activity ownership index, data scope index, trigger lookup and diagnostics. Use immutable snapshots or immutable references with revision guarantees; never read mutable draft state from a playing session. Compiled output is derived, not a second persisted editable document. Cache by project revision and compilation options; invalidate only when dependencies change; do not key by display name.

```ts
interface CompiledLesson {
  readonly projectId: ProjectId;
  readonly revision: number;
  readonly entrySceneId: SceneId;
  readonly scenes: ReadonlyMap<SceneId, CompiledScene>;
  readonly diagnostics: readonly Diagnostic[];
  readonly media: readonly ResolvedMediaReference[];
}
interface CompiledScene {
  readonly id: SceneId;
  readonly durationMs: Ms;
  readonly boundaries: readonly Boundary[];
  readonly visualIndex: VisualScheduleIndex;
  readonly audioIndex: AudioScheduleIndex;
  readonly activityIndex: ActivityScheduleIndex;
  readonly rules: RuleIndex;
}
```

Illustrative derived types; reuse existing equivalent types and avoid creating parallel canonical schemas. Compilation validates enabled executable records. Disabled invalid records may remain repairable but never execute. Missing mandatory asset, invalid branch destination, invalid activity reference and proven unbounded blocking loops are errors; optional cosmetic fallback may be a warning only if explicitly supported. Show actionable diagnostics with entity IDs and repair paths. Publish cannot succeed when required capability or enabled executable reference is invalid. Preview can use a valid isolated scene only if scope and diagnostics make that fact explicit.

## 5. Runtime ownership and public API

RuntimeSession follows 03: session id, project revision, generation, mode, status, scene id, sceneTimeMs, feedbackTimeMs, activities, variables, lists, timers, completedExecutionKeys, sceneHistory and seed. Internal ephemeral maps own execution handles, barriers, boundary cursors, active audio, renderer resources, asynchronous requests and cancellation signals. Do not serialize native media handles, timers, DOM objects or promises. Separate high-frequency rendering state from low-frequency UI snapshots. An external store/subscription adapter may expose selected derived values to React; it does not become a second state authority.

```ts
interface LessonRuntime {
  start(options: StartOptions): Promise<void>;
  pause(): void;
  resume(): void;
  stop(): void;
  restart(options?: StartOptions): Promise<void>;
  dispatch(input: SemanticLearnerInput): InputReceipt;
  subscribe(listener: RuntimeObserver): () => void;
  snapshot(): Readonly<RuntimeView>;
  dispose(): void;
}
interface ClockSource { nowMs(): number }
interface FrameDriver {
  request(callback: (nowMs: number) => void): FrameToken;
  cancel(token: FrameToken): void;
}
```

These are adapter-facing proposed interfaces. Editor sampling is a separate pure `evaluateSceneAt(compiledScene, timeMs)` call, not a runtime `seek` that replays live input. Runtime methods serialize through a coordinator. Stop and dispose are idempotent. Start validates before acquiring media; restart ends the previous session and allocates a fresh id, even if same revision/scene/seed. No implicit runtime patching when author edits. Either lock semantic editing while preview open or allow editing outside the frozen session with “Preview revision N — Restart with latest changes”. Never partially merge edits into running schedules.

## 6. Playback state machine

Use existing PlaybackStatus discriminants. `idle` means no active session resources; `loading` resolves snapshot/assets; `playing` advances scene and feedback; `waitingForActivity` freezes scene while feedback and learner input are permitted; `paused` freezes both; `transitioning` cancels previous scene and prepares next; `ended` is natural or explicitly authored lesson ending; `error` provides bounded recovery; `disposed` is terminal. Track pause-resume reason independently so resuming a paused waiting activity does not advance the scene prematurely.

| Event | Preconditions | Transition |
|---|---|---|
| Start | Valid snapshot, not disposed | loading → playing or waiting |
| Blocking activation | Playing at exact boundary | waitingForActivity |
| Required barrier released | Matching activation and generation, no queued blocker | playing |
| User Pause | playing or waiting | paused |
| Resume | paused, media policy satisfied | previous derived running/waiting state |
| Accepted navigation | Valid destination, safe checkpoint | transitioning → loading/playing/waiting |
| Natural end | No barriers/reservation, end processed | next scene or ended |
| Stop | Any nondisposed state | idle after cancellation |
| Fatal failure | Active session | error after safe cleanup |
| Dispose | Any | disposed |

Activity validating/feedback states remain in ActivityRun and must not overwrite global status. Loading a new scene must not advance either clock while required assets unavailable. Pause during load is a proposed explicit pending-pause flag; never start playback against user intent when asynchronous load resolves. Global pause rejects new learner semantic input except allowed recovery/transport UI; cancel active pointer gestures safely. A paused voice recording follows 32 policy: stop/cancel capture explicitly, do not pretend an external recognizer can freeze seamlessly.

## 7. Two clocks and monotonic timing

Scene time is authored media time in integer milliseconds at sampling boundaries; feedback time is logical elapsed active session time including activity waits. Feedback time is monotonic across a session, not reset by scene change. Scene time resets on entry. Use injectable monotonic clock and high-precision accumulators; no increment-by-16 or setInterval frame counts. On real browser frames derive elapsed from monotonic source, update last reference even when blocked, and quantize only at semantic boundaries. Audio context clock is adapter synchronization aid, not authority for authored scene duration.

| Status | Scene clock | Feedback clock | Timeline audio | Event feedback |
|---|---|---|---|---|
| Playing | Advances | Advances | Plays | Plays |
| Waiting | Frozen | Advances | Pauses | Runs |
| Paused | Frozen | Frozen | Pauses | Pauses/cancels per capability |
| Loading / transitioning | Frozen | Frozen | Stopped or prepared | Old scope cancelled |
| Ended / idle | Frozen | Frozen | Stopped | Released |

Example: advance from scene 5,980 ms toward 6,030 ms, encounter blocker at 6,000; stop scene there, consume no residual scene advance while blocked. Feedback clock continues through the wait. Resume with fresh monotonic anchor, not pre-wait elapsed. Avoid accumulated drift from rounding each frame. Process feedback deadlines with chronological queue, not independent timers whose callbacks mutate runtime out of order. Timers use their declared scene or feedback clock. If a scene timer expires at a boundary it emits a typed event once; it does not imply wrong answer. Timeout for a blocking activity must use a suitable clock and explicitly authored policy.

Proposed hidden-tab policy: freeze both clocks and suspend/cancel media as appropriate on visibility loss, resume explicitly. Distinguish visibility interruption from user pause and disclose state. Do not count time while the browser is suspended toward learner answer deadlines. A long frame in a visible tab must still process crossed boundaries; avoid arbitrary elapsed clamp that silently skips authored events. If workload exceeds a bounded processing budget, yield between safe checkpoints, freeze advancement and report overload rather than jump past a barrier.

## 8. Boundary scheduler and deterministic tie ordering

Build ordered boundary records from canonical ranges, enabled activity activation/expiry, one-shot schedules and scene end. Half-open ranges `[start,end)`; instant actions represented by timestamp, not zero-length visual clips. On scene entry process time-zero exactly once. Each scene visit owns a generation and a processed-boundary ledger. Do not rely solely on previous time < boundary <= next time: same-time blocking queue needs persistent cursor. Rendering may skip frames but semantic boundaries cannot be skipped. Use stable ordering from track/order/id; no dependency on map iteration insertion or DOM position.

Proposed tie protocol, consistent with 16 and 22: at each boundary establish object lifetime and scheduled visual state; expire nonblocking windows ending there (end excluded); activate eligible I clips in stable track/clip order; dispatch supported one-shots; then natural scene end if no barrier or committed navigation reservation. SceneStarted emits once at real entry before activation events, with time-zero target state available. If a blocking activity is encountered, acquire its barrier before emitting activityActivated, queue additional same-time blockers, and hold remaining same-time work according to a stored boundary phase cursor. Do not process scene end until all required same-time phases settle. Reconcile exact one-shot order with existing player fixtures before migration. No effect should execute twice merely because clock remains equal to boundary timestamp.

```ts
// Illustrative coordinator logic; event and feedback deadlines also need ordering.
function advanceScene(targetMs: Ms) {
  while (hasPendingBoundaryAtOrBefore(targetMs)) {
    const boundary = peekBoundary();
    setSceneTime(boundary.timeMs);
    evaluateScheduledVisuals(boundary.timeMs);
    processBoundaryPhases(boundary);
    drainSynchronousEventQueue();
    if (applyAcceptedNavigation()) return;
    if (hasActiveBarrier()) return;
    markBoundaryFullyProcessedWhenAllPhasesDone(boundary);
  }
  if (!hasActiveBarrier()) setSceneTime(targetMs);
}
```

A production implementation cannot simply advance feedback clock by a whole frame before processing earlier scene boundaries: derive logical deadlines from both clock domains, process in chronological wall-elapsed order, and apply blocking changes to remaining elapsed segments. In a tie, apply documented stable phase ordering. Use a bounded event/action budget, causal limits from 16 and 21, and explicit recovery for overload. Defer reentrant dispatch; do not allow adapter callback to recursively call advanceScene. Navigation applies once at safe checkpoint.

## 9. Activity activation, concurrency and completion barriers

Integrate all 12 activity handlers via 22. The scheduler owns activation/expiry and barrier tokens; the Interaction Engine owns response, submission, validation, retry, reset and completion. A blocking activity starts at I-clip start and freezes scene until its own barrier is released. Clip end is not its timeout. Nonblocking activity accepts input in half-open range, expires unresolved at end, cancels attempt work and emits no fabricated correctness or completion. Baseline late voice/validation response after expiry is discarded. Story navigation committed before expiry is a specific reservation exception in 34, not permission for arbitrary late validation.

Barrier token includes session/generation/activity/activation identity, policy and settled/released status. One activity cannot release another token. Completion commit closes input; it is not equivalent to playback resume. `immediate` releases after synchronous completion boundary; `afterBlockingActions` waits for explicitly awaited bounded groups; `manualContinue` waits for required feedback then accessible learner continuation. Unrelated ambient sounds must not block completion. Incorrect feedback settlement does not complete an unresolved activity. Retry creates new attempt, preserves activation and barrier, cancels attempt-scoped work; reset policy follows 22 and does not silently reset score.

Simultaneous blocking activities use stable queue order, one active blocker at a time, with creator warning. At same timestamp release current token then activate next queued blocker without a one-frame scene advance. Conflicting controls across nonblocking activities are invalid or deterministically assigned by documented ownership; do not dispatch both. During blocking wait, suspend concurrent nonblocking input by default, retain valid state, recompute eligibility on resume. Event effects already started may continue only in their declared feedback scope and without exclusive-channel conflicts. Clear queue on accepted navigation. Scene end waits on blockers and accepted story reservation; no automatic timeout success.

## 10. Shared visual evaluation and rendering

Use 14–18 for pose sequences, motion, appearance, interpolation and action channel composition. Evaluate scene base state, lifetime, track visibility policy, scheduled contributions and active event overlays via one evaluator. Scheduled transformations use scene clock, event motion/appearance use feedback clock unless explicit supported binding. Preserve Hold semantics without retaining infinite execution handles. Bounce and Shake temporary offsets restore naturally; visibility is independent of input enable. Renderer consumes resolved visual state, not authored object mutation. Stable track/layer draw order matches canvas and export. Selection guides, creator-only answer marks, Mapping ports and reference overlays never leak to learner unless authored as visible content.

Renderer adapter accepts logical scene geometry; resize computes view transform and device-pixel ratio without changing authored geometry. Input hit-testing uses same transform and actual current visible/eligible objects. During drag or drawing, ephemeral learner overlay owns current gesture and committed result; do not write to Scene Object properties. Character animation uses existing pose asset and assigned effect range, not a second animation duration. Render sampled frame even when scene time frozen if feedback state changes. Canvas GPU/DOM/SVG adapters may differ technically but must satisfy fidelity fixtures. If missing renderer capability affects authored meaning, show diagnostic rather than quietly substitute a blank or approximate exercise.

## 11. Audio synchronization and media scheduling

Use 19 shared audio infrastructure. Timeline audio clip source position = sourceInMs + (sceneTimeMs - clipStartMs), within supported trimmed range. Gain, fades, automation and track routing evaluated from canonical clip data. Pause timeline audio when scene blocked; resume at scene-derived offset, not where wall time would put it. User pause freezes both timeline and event media where possible. Event-triggered audio follows feedback clock and may continue during blocking wait. Await finite playback only when rule group requests it. Looping sound needs finite stop/range or nonblocking policy. Playback handle settlement follows actual adapter outcome, not guessed duration. Unsupported decoding, autoplay denied and device failure produce visible capability/recovery status.

Prepare media before start where needed; lazy-load future scenes with bounded cache, abort stale requests. Browser autoplay constraints require intentional user gesture or supported muted start; never assume programmatic playback succeeded. Keep master preview mute separate from authored audio track mute. Editor monitor solo/mute must not silently change published mix. Audio resynchronization uses scene/feedback time as authority, with adapter-specific drift correction threshold verified through measurements. Do not restart clips on every rendering frame. Schedule at boundary or seek/recovery, reschedule only when needed. Stop/cancel all old-generation audio nodes on transition. Revoke temporary object URLs after last consumer; reuse decoded assets with refcounts and bounded memory.

Narration and character pose synchronization use common logical origin when authored together. Microphone activity may duck/pause other audio according to 32; avoid capturing own instruction audio. Do not silently resume recording after background interruption. Media resources belong to runtime session, not editor autosave.

## 12. Event dispatch, data and action execution

Follow 16 and 21 event envelope and stable rule priority, then lexical rule ID. Accepted semantic event has unique event ID, session/generation, scene time/feedback time, causal root/depth and activity/attempt identities if relevant. Deduplicate before rule admission. Reserve execution keys before guard evaluation; false guard or later failure consumes admitted key. OncePerAttempt, oncePerActivation and oncePerSession are distinct scopes; no accidental score award on restart of feedback. Retry uses new attempt identity, scene revisit new generation and activation, session restart new session. Condition evaluation uses typed operands; invalid references diagnostic, not silently false.

ActionGroup sequence/parallel and wait none/all retain exact 16 semantics. A nonwaited sequence still preserves internal order; waited groups block subsequent dependent groups until settlement. Data changes synchronous in defined order; asynchronous callback completion must not arbitrarily reorder logical writes. Event queue breadth-first with causal bounds; same-value variable set does not emit change. Never execute arbitrary user JavaScript. Score is a normal variable; renderer reads bound value, not duplicated counter. Activity validation emits events once, not from rendering callbacks. When feedback fails after score committed, report failure and offer supported retry feedback without re-awarding score. No automatic rollback of prior committed media/data effects.

## 13. Navigation, story branches and scene history

Use shared navigation controller for default next scene, authored Go to Scene and Interactive Story choice. Resolve stable destination ID in current compiled snapshot. Accept one request at safe checkpoint; explicit valid navigation wins over default natural next-scene flow. Multiple explicit requests use canonical dispatch priority/admission order and report conflict, not last promise wins. Transition cancels old generation resources, gestures, activities, pending feedback and queue, increments generation, initializes scene-scoped data, resets scene clock, preloads required assets, then runs real entry events. Project-scope data remains according to reset policy. Natural sceneEnded emits once; explicit early jump is not automatically natural end.

Story reservation exception: a nonblocking story choice committed before expiry can retain its finite feedback/navigation reservation until settlement (34). Close further choices, do not cancel accepted reservation merely because clip expires, hold natural scene-end navigation; explicit accepted scene exit cancels old reservation. If required feedback fails, use bounded recovery; do not route randomly or award another reward. Choice condition rechecked at commit; no hidden automatic choice when seeking. Fallback only when authored policy applies. Scene revisit is allowed intentional behavior; protect automatic no-input cycles with bounded transition budget (proposed 32 consecutive automatic transitions, reset on accepted meaningful learner input). Do not prohibit all cycles, since exploration loops are valid. Keep bounded history for diagnostics, separate from canonical scene order. Durable learner checkpoint is optional extension in 34, not baseline project persistence.

## 14. Scrubbing, seeking and time navigation

Editor scrub: clamp timestamp to canonical scene duration, resolve scheduled visual state directly, no lifecycle, rules, score, navigation, microphone, recording or event audio. Sample time exactly at object/clip boundaries using half-open semantics. Define terminal display at scene duration as terminal sample according to 15; do not extend object lifetime for input. While scrubbing, show creator-only activity overlays if selected, not live student controls. Action audition evaluates selected effect against isolated base sample and discards on close. Feedback state audition may render visual actions in explicit bounded sandbox but never run data/branch actions.

Live player seek baseline: disallow arbitrary seek when interactive effects/branches exist; offer Restart Scene or Restart Lesson with clear reset semantics. Restart Lesson resets entire session. Restart Scene as a creator test operation creates fresh session initialized from definitions/test overrides; do not imply it preserves unknown earlier results. Published restart-scene preserving project variables requires explicit checkpoint policy and is not baseline. For pure linear scenes/lessons without event-dependent state, a supported seek may rebase clock and audio from compiler after cancelling obsolete handles. Compiler must prove seek-safe or restrict. Never replay all historical input events to catch up unless deterministic replay extension explicitly implemented. No repeated score/sceneStarted on static seek. Timeline scrub during active preview should stop or switch to separate authored sampling with clear UI, not mutate running player behind scenes.

## 15. Preview and Test Interaction workflow

Play Scene and Play Project start from zero of selected/entry scene. Validate snapshot, show revision, initialize isolated runtime and restore editor UI on stop. Preview uses actual runtime input routing, not creator selection. Test Interaction can enter selected activity at activation boundary using a deterministic fixture: sample authored scene at boundary, initialize data, prepare role geometry, activate exactly one selected handler. No earlier sceneStarted actions unless explicitly chosen context simulation, no previous score guessed; warn if required dependency absent. Offer full scene preview when prior actions are needed. Feedback tests may use a mock response only through clearly labeled test injection that goes through actual validator/dispatcher and never appears as real learner response.

Debug panel in left context: active scene/revision, scene and feedback clocks, state, barrier owner, activation/attempt IDs, selected variable values, rule admissions, pending handles, diagnostics. Ring buffer proposed 500 entries with dropped count. Clicking trace focuses corresponding authoring object/rule only, never reruns event. Clear trace does not reset score. Test overrides editable before restart, not during execution unless explicit debug command with trace. Voice transcript/audio excluded from logs by default. Preview screenshots may contain learner data; no automatic storage/export. Stop closes all native resources and restores selection if still valid, otherwise safe fallback. Test UI should expose stale revision indication when authored data changes.

## 16. Published player and export integration

Player entry point receives validated package and assets, instantiates same runtime registry and compiler or verified compatible compiled representation. Include capability checks and understandable error screens. No authoring dependencies, project editor commands, mock success paths or hidden answer guide overlays. Learner controls respect activity lock, accessibility, mute, pause, restart and explicit navigation. Published interactive lesson can follow branches and wait arbitrarily for learner input; a video file cannot. Do not claim export preserves interaction in MP4. Document 36 owns file packaging, formats and publishing. Linear rendering must specify path, answer/feedback inclusion, duration resolution, and offline audio mixing. Refuse unresolved interactive branch rather than simulate correct answers silently. Offline renderer uses fixed sample timestamps and shared evaluator; no requestAnimationFrame dependence for output cadence. Deterministic replay optional, requires input recording consent/retention and versioned schema; not an implicit baseline.

## 17. Resource lifecycle, asynchronous work and errors

Every async operation carries session and generation; activity work adds activation/attempt when relevant. Verify token on delivery before updating runtime or enqueueing event. AbortController or capability-specific cancellation when available; stale callback guard required even when adapter claims cancellation. Voice, audio, decode, worker rendering, timers and navigation preload cannot update a disposed session. Resource registry tracks owner, release function, terminal state; release idempotent. Cleanup order: reject new input, invalidate generation/session, cancel scheduling and gestures, settle handles, stop audio/mic, abort requests, detach listeners, release textures/URLs, clear overlays and subscriptions. Cleanup exceptions collected as diagnostics without skipping remaining resources.

Recoverable examples: autoplay denied → user gesture; missing optional decorative media → documented fallback; recognition unavailable → allowed text fallback; feedback failed → retry feedback/continue if supported; no eligible story choice → authored fallback or recovery; required asset absent → stop with repair information; invalid scene destination → do not transition. Never mark activity correct because infrastructure failed. No infinite retry loops. Bounded waits use explicit timeout/cancellation diagnostics, not invented lesson duration. Preview error includes source IDs and repair hint; student error avoids implementation detail and sensitive payloads. No private raw voice content in logs. Stop/restart must remain available even after error.

## 18. Accessibility and input coordination

Canvas presentation is not sufficient for accessibility. Use semantic accessible controls for choices, submit, continue, retry, audio and transport. Preserve keyboard tab order, visible focus, meaningful labels and screen-reader announcements for important feedback without announcing every frame. Pointer capture and coordinate conversion follow 22 and each activity. Touch targets should be child-friendly; accessible alternatives for drag, match, arrange, puzzle and text/voice where educational objective permits. Do not claim an alternative is equivalent to a pronunciation or tracing assessment when it is not. Reduced-motion preference may reduce decorative feedback but must preserve semantic completion and required instructions; document authored motion exceptions. Color is not the sole correctness indicator. Pause/stop must be keyboard accessible, avoid trapping focus in fullscreen, restore focus on exit. Student input events only accepted while runtime status and activity ownership permit. Native focus/IME/voice capability handling stays in appropriate activity adapter.

## 19. Performance, observability and implementation structure

Separate scheduling from drawing; update only dirty channels and active objects where possible. Use indexed boundaries and effect intervals; avoid scanning all project scenes per frame. Cache compiled immutable resources by revision; preload current scene and limited likely next assets. Proposed 60fps desktop target is a measurement goal, not a guarantee; frame skipping must never skip logical events. Instrument compile time, frame cost, queue size, active handles, audio drift and resource counts with bounded debug sampling. Avoid React state update per animation tick; subscribe transport time at lower UI rate and render directly from runtime adapter. Workers may compile/evaluate pure geometry when measured beneficial, but do not introduce untested concurrency semantics. Batch input and rendering without delaying accepted validation indefinitely.

```text
src/engines/playback/
  compiler.ts             # derived snapshot + indexes
  clocks.ts               # monotonic scene/feedback domains
  scheduler.ts            # ordered boundary phases
  coordinator.ts          # serialized runtime commands
  barriers.ts             # ownership and settlement
  navigation.ts           # one accepted scene transition
  visualEvaluator.ts      # shared scheduled sampling + overlays
  resourceRegistry.ts     # scoped cleanup
  diagnostics.ts          # bounded safe traces
  contracts.ts            # adapter-facing types
src/features/preview/     # React transport, overlay, debug panel
src/player/               # learner entry point + runtime adapters
src/engines/audio/        # existing shared audio adapter
src/engines/interaction/  # existing shared lifecycle + 12 handlers
```

Paths illustrative: inspect existing repository and integrate rather than create duplicate engines. Use React/TypeScript, SCSS BEM classes, reusable controls and existing design tokens. Keep dynamic geometry styles limited to actual runtime positioning; no inline application styling. Mock repository data must exercise real runtime, not fake progress. Unit tests inject fake clock, deterministic seed, fake media and controlled asynchronous resolutions. Integration tests run real scheduler, action and data engine together. Browser tests use actual rendering and capability-gated media fixtures. No installation of speculative packages without proof of need.

## 20. End-to-end fixture — The Number Workshop

Create a ten-second scene with hen, apple, banana, grapes, question and Score display. V clips keep objects eligible at 6,000 ms, A1 narration spans timeline, I1 Tap/Click blocking at 6,000 ms. Score starts at 0 in project scope. Correct rule increases Score by 10 oncePerActivation; bounded parallel Highlight Apple (1,000 ms), Hen Clap (1,500 ms), celebration sound (finite actual duration) wait all. Incorrect rule shakes object and shows Try Again; retry permitted. Completion afterBlockingActions.

| Logical event | Scene time | Feedback time (illustrative) | Result |
|---|---:|---:|---|
| Scene start | 0 | 0 | Narration starts |
| Activity activated | 6000 | 6000 | Scene/audio freeze |
| Wrong tap after 12s | 6000 | 18000 | Incorrect; Score 0 |
| Retry after feedback | 6000 | 18500 | New attempt |
| Correct tap | 6000 | 19000 | Score 10, input closed |
| Required feedback settles | 6000 | 20500 | Release barrier if all handles settled |
| Scene continues | 7000 | 21500 | Audio resumes at canonical offset |
| Natural end | 10000 | 24500 | End once |

Times assume celebration completes within 1.5s and no manual pause. Actual feedback settlement uses handles, not hardcoded estimate. A duplicate correct tap during feedback cannot award another 10. If Pause occurs during clap, both clocks freeze; resume continues feedback while scene stays at 6s. If user stops during audio load, late callback cannot start sound. Scrubbing to 8s shows scheduled visuals only, no score increment. Restart initializes Score 0 and repeats real entry once. Save/reload preserves authored configuration, not test score.

## 21. Acceptance and regression matrix

These are proposed required tests, not executed results. Use fake clock for deterministic scheduler assertions, then integration/browser tests for adapter parity.

| ID | Case | Expected |
|---|---|---|
| PB-01 | Compiler: Same revision compiled twice | Equivalent schedule and ordering |
| PB-02 | Compiler: Invalid enabled reference | Diagnostic blocks applicable playback |
| PB-03 | Compiler: Disabled invalid rule | Never executes; remains repairable |
| PB-04 | Compiler: Clip moved | Local effect ranges preserved |
| PB-05 | Compiler: Clip shortened | Out-of-range action handled per 15 |
| PB-06 | Compiler: Duration computed | Timeline and runtime agree |
| PB-07 | Compiler: Asset revision edited | Running snapshot unchanged |
| PB-08 | Compiler: Design draft not applied | Preview uses committed artwork |
| PB-09 | Clock: Time zero activation | Processed once |
| PB-10 | Clock: Large tick crosses blocker | Stops exactly at activation |
| PB-11 | Clock: Fractional frame increments | No cumulative integer rounding drift |
| PB-12 | Clock: Long learner wait | Scene time unchanged |
| PB-13 | Clock: Pause during wait | Both clocks freeze |
| PB-14 | Clock: Resume waiting | Only feedback advances |
| PB-15 | Clock: Hidden tab | No hidden elapsed reward |
| PB-16 | Clock: Timer same timestamp | Stable event order |
| PB-17 | Clock: Frame skipped | Crossed boundaries still processed |
| PB-18 | Clock: Multiple blockers at same time | Queued without scene advance |
| PB-19 | Interaction: Nonblocking expiry | Cancels unresolved input |
| PB-20 | Interaction: Input exactly at clip end | Rejected |
| PB-21 | Interaction: Blocking clip end | Not answer timeout |
| PB-22 | Interaction: Retry | New attempt same activation |
| PB-23 | Interaction: Correct result not completion | Barrier remains as configured |
| PB-24 | Interaction: Manual continue | Requires valid learner control |
| PB-25 | Interaction: Wait none | Does not block completion |
| PB-26 | Interaction: Wait all | Waits finite required handles |
| PB-27 | Interaction: Unbounded waited loop | Rejected or explicit recovery |
| PB-28 | Interaction: Duplicate submission | Single validation/reward |
| PB-29 | Interaction: Conflicting role ownership | Diagnostic or deterministic assignment |
| PB-30 | Interaction: Wrong token release | No effect |
| PB-31 | Interaction: Global pause input | Rejected safely |
| PB-32 | Interaction: Voice callback after reset | Discarded |
| PB-33 | Visual and audio: Half-open lifetime | Correct edge visibility |
| PB-34 | Visual and audio: Scene frozen feedback motion | Event animation progresses |
| PB-35 | Visual and audio: Temporary shake settles | Offset restored |
| PB-36 | Visual and audio: Pose sequence at same sample | Preview/player agree |
| PB-37 | Visual and audio: Audio trim | Canonical source offset |
| PB-38 | Visual and audio: Pause/resume audio | No wall-time jump |
| PB-39 | Visual and audio: Feedback audio while waiting | Plays in feedback scope |
| PB-40 | Visual and audio: Master preview mute | Authored mix unchanged |
| PB-41 | Visual and audio: Autoplay denied | Accessible recovery |
| PB-42 | Visual and audio: Late decode after stop | No media starts |
| PB-43 | Visual and audio: Renderer resize | Authored geometry unchanged |
| PB-44 | Visual and audio: Creator guides | Never leak to player |
| PB-45 | Navigation: Natural scene end | Emitted once |
| PB-46 | Navigation: Explicit early jump | No fabricated natural end |
| PB-47 | Navigation: Two explicit requests | One canonical winner |
| PB-48 | Navigation: Explicit vs default | Explicit wins |
| PB-49 | Navigation: Story committed before expiry | Reservation survives finite feedback |
| PB-50 | Navigation: Uncommitted story expiry | No random branch |
| PB-51 | Navigation: Scene revisit | New generation; project data retained |
| PB-52 | Navigation: Old navigation callback | Discarded |
| PB-53 | Navigation: Automatic cycle | Bounded recovery |
| PB-54 | Navigation: Intentional learner revisit | Allowed |
| PB-55 | Preview and cleanup: Editor scrub past activity | No score or event effects |
| PB-56 | Preview and cleanup: Feedback audition | No microphone or navigation |
| PB-57 | Preview and cleanup: Test selected activity | Fresh isolated data |
| PB-58 | Preview and cleanup: Play Project | Follows real choice |
| PB-59 | Preview and cleanup: Stop during loading | Resources cancelled |
| PB-60 | Preview and cleanup: Dispose twice | Safe idempotent cleanup |
| PB-61 | Preview and cleanup: Restart | Fresh session and execution ledger |
| PB-62 | Preview and cleanup: Author edit during preview | Frozen revision or editing lock |
| PB-63 | Preview and cleanup: Clear debug trace | Score unchanged |
| PB-64 | Preview and cleanup: Voice diagnostics | No transcript/raw recording |
| PB-65 | Preview and cleanup: Published bundle | No editor-only dependency |
| PB-66 | Preview and cleanup: Unresolved video export | Explicit path required |
| PB-67 | Preview and cleanup: Accessibility keyboard | Transport and supported input reachable |
| PB-68 | Preview and cleanup: Resource repeated sessions | No growth beyond cache policy |

Total: 68 proposed acceptance/regression cases.

## 22. Implementation phases and definition of done

Phase 1: audit current player, behavior records, compiler, duration helpers, audio and preview controls; create characterization tests for working behavior. Document actual source paths, known gaps and migration plan. Phase 2: pure compiler/indexes and visual sampler; compare timeline duration and existing player at boundaries; ensure scrub has no side effects. Phase 3: injectable clocks, scheduler and transport; test time-zero, skipped frames, pause and same-time queues. Phase 4: activity barrier and event/data integration; run Number Workshop fixture including retries and duplicate score protection. Phase 5: media adapters, async resource ownership and navigation; test story reservation and cleanup. Phase 6: real preview/test UI and isolated published entry point; verify visual parity and accessibility. Phase 7: export adapter contract, performance and regression suite. At each phase run actual repository typecheck/tests and report results; do not claim a phase complete merely because mock UI renders.

Definition of done: one canonical duration and shared evaluator; deterministic chronological boundaries; all enabled supported activities run via shared lifecycle; pause/wait distinction verified; audio resumes at correct offsets; no side effects in editor scrub; old callbacks cannot mutate new session; score rewards deduplicated; scene branches and barriers tested; authoring data unchanged; preview/player fidelity demonstrated; supported export paths explicitly resolved. Unsupported capabilities clearly labeled and not advertised as implemented.

Decision register: proposed details include Play Scene navigation boundary behavior, exact same-time phase cursor ordering, hidden-tab explicit resume, automatic transition budget, debug ring capacity, live seek eligibility proof, resource limits and renderer/audio drift thresholds. Verify with current implementation and reconcile using characterization tests, not speculative replacement. Nonblocking story reservation is an explicit 34 extension requiring integration tests. Durable learner checkpoints, arbitrary interactive replay, background recording, universal pronunciation support and arbitrary offline branch export are not baseline. The application repository was not inspected or modified while drafting this specification; test cases are requirements, not reported passing tests.

**Next:** `36-EXPORT-AND-PUBLISHING.md`.
