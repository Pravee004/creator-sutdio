# Canopy Studio — 16. Shared Action Engine

**Status:** implementation specification for Codex; not an assertion of implemented functionality.
**Dependencies:** 02 System Architecture, 03 Data Models, 04 State and Persistence, 05 Design System, 09 Property Panel System, 14 Character Pose Animation, 15 Timeline System. Read these before implementing. Feature documents 17–22 and 35 refine category-specific algorithms, input validation and playback. The following is an integration contract, not a replacement data model.

## 1. Objective and product rules

Create one typed, extensible engine that can evaluate scheduled effects and execute event-triggered actions. A teacher can make a hen walk while speaking, reveal an apple at three seconds, pause for an answer, increase a score, play a celebration and continue. This must work in a combined video and interactive scene, without requiring code or Scratch blocks. A creator should ordinarily work directly on the canvas and add an action from a small contextual menu. Advanced branching is optional. The same action authored in Properties appears in the relevant timeline or rule view; no copies in separate forms. All UI controls must be visual-first, compact and accessible, not generated long forms based on every field of a schema.

The action engine is neither a renderer nor a project store. It receives a validated snapshot, computes visual contributions, dispatches typed runtime effects and publishes diagnostics. The project command layer alone changes authored records. An activity engine owns student input and validation. Audio infrastructure owns decoding, playing, seeking and resource disposal. The action engine coordinates these via narrow ports. The editor, Test Interaction, published player and supported export share the pure core. The runtime must not import React, SCSS, browser inspector state or library-specific renderer objects.

Source alignment: original Update 04 merges Glide into Move and keeps effects inside object timelines; Update 05 uses eight contextual appearance actions; revised Update 06 keeps regular audio on A tracks; Update 10 defines shared data, conditions and dynamic displays. Earlier consolidated documents supersede proposed multiple inspector tabs with expandable sections in the single left panel. Do not introduce a third workspace mode or permanent right inspector. Pose artwork is edited in Design Mode; animation sequences are created in Scene Mode. No automatic skeletal rigging or arbitrary scripts are required.

## 2. Ownership and execution pipeline

```mermaid
flowchart TD
  UI[Properties / Timeline / Mapping / Interaction States] --> CMD[Validated authoring commands]
  CMD --> DOC[Canonical project document]
  DOC --> C[Compiler and reference validation]
  C --> S[Immutable compiled snapshot]
  S --> E[Scheduled visual evaluator]
  S --> Q[Event dispatcher and rule interpreter]
  Input[Student input / activity results / clocks] --> Q
  Q --> D[Runtime data and activity state]
  Q --> F[Runtime visual contributions]
  D --> E
  F --> E
  E --> R[Renderer snapshot]
  Q --> A[Audio port]
  Q --> N[Navigation scheduler]
```

Document 03 owns `Action`, `ActionBase`, `ActionSchedule`, `Target`, `LocalTiming`, category specs, `EventRule`, `ActionGroup`, `RuntimeSession` and IDs. Scene scheduled order determines tie-breaks; rule groups own event action order. Stable IDs are used for all references, never display names. Derived compiler indexes can be rebuilt at any time. `MappingLayout` positions are not behavior. Rule branches and groups are semantic records; graph connections are views and validated command inputs. Before/Correct/Incorrect/Hint/Completed are filters over canonical rules, not another array of actions. No saved active animation index, running audio handle, timer interval, promise, frame counter or runtime score inside the project document.

| Layer | Owns | Does not own |
|---|---|---|
| Registry | Types, validation, compatible target/schedule and semantics | Current execution |
| Project command service | Add/edit/reorder/delete actions and references | Student results |
| Compiler | Resolved targets, ranges, stable order, dependency indexes | New authored defaults on every play |
| Visual evaluator | Deterministic effective frame | Side effects, saved transforms |
| Dispatcher | Event identities, conditions, groups, lifecycle | Rendering |
| Activity engine | Input, attempts, validation, completion | Duplicated action settings |
| Runtime data engine | Typed live data and change events | Original initial values |
| Ports/adapters | Audio, rendering, navigation integration | Business rules |

## 3. Action catalog and target matrix

Use the discriminated unions in document 03 as authoritative. The following matrix is a capability guide. O = object-time, S = scene-time, E = event schedule. Enable combinations only when implemented and meaningful; ordinary visual object effects prefer O or E. Scene-time one-shot actions are allowed only through real playback boundary processing, not visual sampling. Dynamic target resolution is event-only. `none` is a valid target for data/audio/navigation specs that carry references in their own typed configuration.

| Category | Action | Target | Schedule baseline |
|---|---|---|---|
| Motion | Move | compatible visual object | O/E |
| Motion | Rotate | visual object | O/E |
| Motion | Bounce | visual object | O/E |
| Motion | Shake | visual object | O/E |
| Motion | Scale | visual object | O/E |
| Motion | Flip | visual object | O/E |
| Motion | Return to Position | visual object | O/E |
| Motion | Move Along Path | visual object | O/E |
| Appearance | Show / Hide | visual object | O/E |
| Appearance | Highlight | supported visual object | O/E |
| Appearance | Change Color | supported paint target | O/E |
| Appearance | Change Opacity | visual object | O/E |
| Appearance | Change Image | compatible artwork/image target | O/E |
| Appearance | Change Pose | character with owned pose | O/E |
| Appearance | Change Text | editable text target | O/E |
| Character | Play Animation | character with owned sequence | O/E |
| Audio | Play Sound / Play Voice | channel and audio asset | E |
| Audio | Stop Sound / Mute / Unmute / Change Volume | valid runtime channel | E |
| Activity | Select / Deselect / Enable Object / Disable Object | eligible activity object | E |
| Activity | Validate Answer / Submit / Reset / Retry / Show Hint | active activity | E |
| Data | Modify Variable / Reset Variable / Toggle Variable | visible scoped variable | E; explicit S instant if approved |
| Data | Modify List / Clear List / Reset List | visible scoped list | E; explicit S instant if approved |
| Data | Timer Control | visible scoped timer | E; explicit S instant if approved |
| Navigation | Go To Scene / Next Scene / Previous Scene / Resume Scene / Finish Lesson | scheduler | E; explicit S instant if approved |

Scene start and end rules cover common scene-level side effects without adding extra track types. Do not expose action types the runtime cannot execute. `Change Image` must not be used to silently replace a character's pose collection. `Change Color` must not imply pixel recoloring of arbitrary bitmaps. `Flip` is a discrete mirror change unless a separate supported visual transition is explicitly modeled. Generic activity actions route to specialized handlers; for example, Select is not meaningful for voice recording. A rule that targets the tapped object must be compatible with all possible resolved targets, or constrained by validated event context. Do not introduce untyped custom JS, network requests or arbitrary plugin execution.

## 4. Registry contract and modular implementation

Define pure registry entries and separate UI registry entries keyed by the canonical category/type pair. Each runtime definition declares supported target kinds and capabilities, schedule kinds, timing requirements, default configuration factory, structural and contextual validation, affected channels, execution strategy, completion semantics and optional dependency extraction. UI entry supplies human-readable title, icon, short summary, contextual controls and optional preview. Neither UI registration nor renderer library determines model validity. Unknown discriminants fail validation with a clear diagnostic. Imported action names are not executable function identifiers.

```ts
// Illustrative interface, adapt to existing types in 03 rather than redefining Action.
type ExecutionStrategy = 'sampleVisual' | 'dispatchEffect';
interface ActionDefinition<A extends Action> {
  strategy: ExecutionStrategy;
  supports(action: A, context: ValidationContext): boolean;
  validate(action: A, context: ValidationContext): Diagnostic[];
  defaults(context: AuthoringContext): A;
  references(action: A): EntityReference[];
}
interface VisualDefinition<A extends Action> extends ActionDefinition<A> {
  strategy: 'sampleVisual';
  sample(action: A, context: SampleContext): VisualContribution[];
}
interface EffectDefinition<A extends Action> extends ActionDefinition<A> {
  strategy: 'dispatchEffect';
  execute(action: A, context: ExecutionContext): ExecutionHandle;
}
interface ExecutionHandle {
  status: 'completed' | 'running' | 'failed' | 'skipped';
  completion?: Promise<ExecutionOutcome>;
  cancel(reason: CancelReason): void;
}
```

These are proposed application interfaces, not serialized fields. `VisualContribution`, `ExecutionContext`, `ValidationContext` and outcomes are internal types. In production use exhaustive maps constrained by discriminants and `satisfies`, typed factory helpers or exhaustive switches. Never use `any` to cast an incompatible action into a handler. Verify registry completeness with a test enumerating all supported canonical types. Async operations produce an explicit handle with cancellation and completion; immediate operations can return a completed handle. Runtime visual event actions also create bounded ephemeral handles, using the same sampler as scheduled visuals. Do not invoke the sampler imperatively as a substitute for scheduling.

## 5. Authoring UI and interaction design

Scene Mode uses the existing left rail and contextual panel. Selecting a character exposes common sections followed by Poses, Animations, Motion and Appearance Actions. Shape or text shows relevant design properties and compatible action sections. Audio clips show their own audio properties. Selecting an activity exposes setup and feedback; the Add Action picker can filter across categories. No additional permanent inspector. A plus adds, a chevron expands. The add menu is searchable, categorized and anchored to the active section. Each item has icon, name and a one-line explanation. Disable incompatible entries with reason or omit them from the default compatible list; never offer a dead control. Category sections are not primary workspace tabs.

```
Properties                             ...
[thumbnail] Apple 01
Position & Size                         >
Appearance                              >
Motion                                  +
  [move] Move          0.0–1.5s    ...
  [rotate] Rotate      1.5–2.0s    ...
Appearance Actions                      +
  [sparkles] Highlight 2.0–3.0s    ...
```

Opening a card replaces or expands its own details; do not expand all actions simultaneously. Provide back breadcrumb, compact summary, enabled toggle, duplicate, delete and timing affordance. Common controls: CanvasPicker for destinations and target selection, visual direction arrows, Angle presets, NumericScrubInput, SliderValue, easing curve tiles, thumbnail pose/asset picker, swatches, segmented presets, compact timing bar and keyframe controls. Advanced settings are collapsed; do not show inactive fields or all schema parameters. Provide exact numeric entry and keyboard alternatives to drag-only interactions. Visual preview is isolated and can be stopped. Playing an action preview must not play the whole lesson or award a score. In action context without suitable canvas target, explain how to select one. For event actions show trigger context, event-relative Delay and supported execution window, not a scene-local ruler that implies fixed time. For pure side effects show immediate or delay only, no meaningless easing. Reuse the shared property registry and tokens in 05/09, SCSS BEM and semantic buttons.

Activity feedback example:

```
Correct Answer                          +
  [database] Increase Score by 10       ...
  [character] Clap · Hen 01             ...
  [audio] Celebration                   ...
  [arrow] Resume scene                  ...
```

These rows represent a rule branch. In simple feedback setup, default templates create valid groups with explicit execution scope. Advanced Mapping may edit condition, group mode, wait policy and order. A rule edited in Mapping updates this list immediately by selector. Show once-per-activation or other reward scope in compact summary and explain repeated rewards. Show diagnostics adjacent to the card, not solely in a hidden debug console. Changes made to action fields use the same command as Object Timeline controls. Delete checks owning rule/group or scheduled references and removes them atomically. Duplicate event action clones its ID and settings into an explicit group; never run one record twice by accidental ownership sharing.

## 6. Canonical timing and compilation

All persisted time uses integer milliseconds (`Ms` in 03). TimeRange is half-open `[startMs,endMs)`. A range's duration is derived; no independently editable duration. Instant actions use `atMs`. Object time resolves through the root object's authoritative visual clip (group children inherit the root lifetime unless schema is extended). `sceneTime = rootClipStart + objectLocalTime`. Event schedule has `delayMs` and local timing. For an event emitted at feedback-clock time F, an instant fires at F + delay + atMs; a range starts F + delay + startMs and ends F + delay + endMs. For a sequential group the effective action origin is when that action is admitted (not original trigger time); document this interpretation as proposed so delays do not all expire while earlier actions run. In parallel groups all admitted actions use the same group origin. Use a named execution-origin field in ephemeral context, not a persisted extra timing value. Validate safe integer arithmetic and range bounds. Zero-length transitions are instant only. A clip with end <= start is invalid. The existing timeline duration function remains the sole scene-duration authority.

Example Apple `[3000,8000)` with Move local `[0,800)`, Rotate `[500,1200)`, Bounce `[1200,2000)`. Resolved times are 3000–3800, 3500–4200, 4200–5000. Moving clip to `[4000,9000)` moves resolved times by 1000 without editing local ranges. Shortening clip preserves out-of-range authored data and issues warning; evaluator gates execution to lifetime. For left trim follow 15's explicit origin-shift policy. No event visual effect resurrects a missing or inactive target, even if Show is configured. A scene-time action still respects target lifetime. Instant at exact end of an object's half-open lifetime cannot affect a visible frame; warn. At scene end, explicit terminal scene events are processed once under scheduler policy before navigation, not treated as a visible object frame.

Compiler stages: (1) validate schema/version and entity references, (2) collect enabled scheduled records in canonical scene order, (3) resolve roots and windows, (4) validate target capability and channels, (5) build sorted boundary index and per-object channel indexes, (6) resolve relative baseline dependencies using ordered prefix evaluation, (7) index enabled event rules by trigger, (8) validate groups, possible dynamic targets, scope and wait semantics, (9) derive diagnostics and immutable compiled artifact. Do not mutate input to repair errors. Editor may show partial preview for unsupported items with explicit errors; publishing must reject required unresolved references or unsupported required actions. Compile once per immutable revision, with memoized resource indexes; on edit during playback either restart with new snapshot or keep old preview clearly labeled until restart. Never mix old compiled ranges and new data.

## 7. Deterministic visual evaluation and contribution composition

Sample base design at scene time, then eligible scheduled effects, then eligible event overlays. Return effective snapshot rather than mutating the base object. Matrix order follows 11/13; primary transform and temporary offsets are distinct. For each primary channel, choose latest effective start among eligible active and held contributions; use later canonical `scheduledActionOrder` on equal start. A newer Restore contribution hides an older held contribution only while active. At its end, underlying eligible state is revealed. This is the proposal already described in 15; preserve compatible existing semantics or document migration if different. Event feedback contributes above scheduled effects, with later execution order on same channel; when it restores, reveal current scheduled sample rather than snapshot from an earlier scene time. Do not create new priority field in ActionBase. Rule priority determines admission order, not arbitrary z-index. Rendering order follows visual tracks/layers, independently of effects.

| Channel | Writers | Composition |
|---|---|---|
| Primary position | Move, Return to Position, Move Along Path | exclusive winner |
| Primary rotation | Rotate, optional path orientation | exclusive winner; conflict warning |
| Primary scale | Scale | exclusive per supported axis |
| Mirror | Flip | discrete axis state; do not accumulate negative scale |
| Temporary offset | Bounce, Shake, supported slide | additive bounded offset in agreed coordinate space |
| Temporary scale | Squash/stretch, pop, pulse | multiplicative around registration; no permanent deformation |
| Visibility | Show/Hide | discrete winner gated by lifetime |
| Opacity | Change Opacity and transition envelope | primary opacity times bounded transition factor |
| Paint | Change Color | exclusive per supported paint target |
| Artwork | Change Image | exclusive compatible asset reference |
| Pose | Change Pose, Play Animation, Move-linked gait | exclusive; explicit Play Animation preferred over linked gait when both active per 14 |
| Text | Change Text / supported dynamic binding | explicit conflict policy; do not overwrite live data |
| Highlight | Highlight | overlay separate from paint; latest compatible effect per overlay channel |

Base appearance and action contributions must not change the authored geometry or source asset. Suggested dynamic text precedence: binding provides underlying live text, temporary explicit Change Text overrides only within its effect window, restore reveals latest binding. Warn when a held Change Text hides a dynamic display; require creator acknowledgement or reject unsupported combination. Dynamic text never changes numeric variable. Temporary procedural actions default Restore. Primary Move/Rotate/Scale and deliberate appearance changes default Hold if feature spec permits; pose animation defaults Restore per 14. Highlight defaults Restore. Hold of a procedural oscillation should not retain a random offset; reject or explicitly define terminal neutral state. EndBehavior applies to contribution, not object lifetime. Held event effects are scene-run scoped and must be cleared on scene exit; activity-specific transient overlays may be cleared earlier on reset/retry. Make persistent changes through explicit data if they need cross-scene scope. Never save effective values into original artwork.

Relative actions capture the underlying compatible primary value at their start from deterministic prefix evaluation (exclude self and later competing actions, resolve same-time predecessors in canonical order). A Move by direction is computed from that baseline, not last rendered frame. `Rotate By` and `Scale By` use start baseline, not cumulative tick delta. Destination referencing another object baseline proposal samples target at action start, freezes point and applies offset; live following is separate feature requiring dependency semantics. Detect cyclic target dependencies, including mutual same-time moves; reject ambiguous cycles rather than infinite recursion. Resolve parent-local transforms using existing geometry engine and convert world-space destinations consistently. Return to Position target should use authored base placement, not a hidden mutable last position; 17 will finalize semantics. For event start capture from effective underlying runtime sample before admission; retain in ephemeral execution record to avoid recapturing every frame.

Example: base x=100, Move to 300 over 2s linear, at 1s x=200. Concurrent Rotate to 90 over same 2s gives 45 degrees at 1s. Bounce contributes temporary vertical displacement; it does not modify primary x. At 2s Move holds x=300, Rotate holds 90, Bounce restores zero offset. Scrubbing directly to 1s and playing from zero to 1s produce same scheduled visual sample. Sampling backward must not reduce or increase any score.

## 8. Easing, keyframes and boundary rules

Use one interpolation helper shared by mini timeline, Object Timeline and runtime. Easing uses normalized progress in [0,1] with existing Easing discriminant, exact endpoints, no overshoot unless explicitly supported. Motion 17 finalizes curves. For numeric keys interpolate between sorted key times using preceding segment easing; at exact key return its value. Discrete text/pose references step at key boundary; no string interpolation. Color interpolation uses an explicit agreed color space and alpha treatment, preserve parser validity. Do not interpolate asset IDs. Duplicate times within one channel require explicit Replace at Timestamp or rejection; duplicate IDs are always invalid. Validate channel type and supported action properties. Range end keys can be evaluated as terminal samples for Hold; active Restore removes contribution at endpoint. Outside a key sequence hold nearest endpoint within action range unless feature-specific policy says otherwise. No frame-count dependence; sample time derived from monotonic elapsed clock.

Current canonical channels include x, y, rotation, scaleX, scaleY, opacity, color, pose, text, progress. Bounce speed/height and Shake intensity/speed, flip keys, live Boolean or unsupported transitions require explicit schema extension, migration and tests before enabling. Do not represent a boolean as numeric rotation or an image asset as text key. Repeated pose entries intentionally allowed; use time-based index with 4/8/12 steps/sec proposed in 14. Preview rate and runtime rate must match. Keyframe values and action timing edit the same canonical record. Resizing effects preserves absolute local keys unless explicit retime command; warn when keys outside range. No hidden stretching. Disabled action contributes nothing; disabled scheduled effect must not appear as a held endpoint. Switching enabled state is an authored command, not student action.

## 9. Runtime clocks, scheduling and playback modes

Scene clock advances authored video time. Feedback clock is monotonic during active playback and blocking waits, but freezes on explicit user Pause. It is not wall-clock timestamp. Event delays, feedback ranges and configured timers resolve against feedback clock by default; normal timeline audio follows scene clock. Activity activation at a scene boundary can freeze scene clock while feedback continues. Clock implementation must handle missed frames, large elapsed intervals, visibility changes and pause/resume without integer rounding drift. Use a monotonic source injected for tests. Keep high precision accumulator internally; project sampling uses agreed conversion to integer ms. Do not advance via `setInterval` counters or assume 60 fps. Browser tab suspension policy: proposed pause playback and feedback while hidden, resume explicitly; avoid awarding timer rewards from hidden elapsed time unless separately approved.

At each real tick, process crossed boundaries in chronological order, including time-zero on scene entry, using stable canonical tie ordering. Stop at earliest blocking activation and discard residual scene advancement until resumed; feedback clock may continue. Multiple blocking activations at same scene time are queued in stable I-track/clip order with warning. Do not accidentally skip queued activation on resume because previous time equals next boundary. Nonblocking overlapping activities require compatible input ownership. At a same-time boundary proposed order: establish target lifetime and scheduled visual sample, process eligible activation events, then other scheduled one-shots, then scene end if not blocked. All tie cases require tests and reconciliation with current scheduler. Scene-start rules run once on real entry; terminal scene rules can request navigation but must not bypass active blocking completion without explicit supported control. An event emitted during processing is queued, not synchronously recursively dispatched. Navigation requests are applied at safe scheduler checkpoints.

| Mode | Visual sampling | Learner events | Data effects | Audio |
|---|---|---|---|---|
| Editor scrub | yes | no | no | silent or explicit monitor audition |
| Action audition | isolated | no | no | explicit relevant audition only |
| Play Scene / Preview | yes | configured runtime | isolated | scheduled and event |
| Test Interaction | yes | isolated real input | isolated | configured |
| Published lesson | yes | real input | session | configured |
| Linear video export | deterministic scheduled sample | no live input | only explicit approved replay/path policy | renderable timeline/replay audio |

Do not pretend a static seek can recreate unknown student choices. Interactive seek during live player requires explicit policy (baseline restrict while active or restart checkpoint with clear UI); scrubbing never replays event side effects. If a deterministic replay feature is later implemented, record typed inputs and seeds separately with consent and retention rules, not arbitrary raw child information. Export of branching lessons requires an explicit selected replay/linear path policy in 36; do not silently simulate correct answers. Every preview/test uses fresh isolated session; authored project remains unchanged.

## 10. Event envelope, rule matching and deduplication

Use document 03 `EventTrigger` discriminants: sceneStarted/sceneEnded, objectTapped, activityActivated, answerSubmitted, activityCompleted, hintRequested, activityReset, activityRetried, validationResult, activityInput, timerElapsed, variableChanged. Specialized events are added only via typed registry and schema migration. Runtime envelope is ephemeral: event ID, session ID, generation, scene ID, scene/feedback time, trigger payload, optional activity/activation/attempt IDs, optional object ID, causal parent ID, root event ID, depth. Input source creates ID at accepted semantic event; a raw pointer down and up must not each award points. Activity engine emits one validation event per accepted attempt result. Replayed delivery of same event ID must not execute again. Same object tap from a genuinely new accepted event remains distinct. Do not use wall time alone as dedupe key.

Match enabled rules by scene, trigger kind and target qualifiers; stable sort priority (proposed larger number first), then RuleId lexicographic. Snapshot condition operands when rule is admitted; evaluate branch once. Later admitted rules may see synchronous committed changes of earlier rules, not nondeterministic completion timing. For truly parallel data writes use defined group order, not promise resolution order. Evaluate conditions with typed data engine; true selects then, false selects otherwise; missing/invalid operand yields diagnostic and no branch execution, not false by accident. No implicit string-to-number coercion. Rules lacking condition use then. Empty invalid condition groups rejected in authoring. `execution` scope prevents repeated admission:

| Scope | Key components |
|---|---|
| everyEvent | session, generation/scene run, rule, event ID |
| oncePerAttempt | session, activation, attempt, rule |
| oncePerActivation | session, activation, rule |
| oncePerSession | session, rule |

Scope keys must use collision-safe tuple encoding, not concatenated display names. Reserve execution key atomically before admission to prevent reentrant duplicates. Proposed semantics: mark admitted even when condition is false or later fails (otherwise branch may be meaningful); a rule skipped due to nonmatching trigger isn't consumed. On failure do not automatically retry reward; explicit retry/reset policy can create new attempt identity, not reuse key. Track execution outcome separately from admission. OncePerAttempt only valid for events carrying attempt; oncePerActivation requires activation. On retry, same activation with new attempt; oncePerActivation reward remains consumed. On scene revisit, new activation and scene generation, oncePerSession remains consumed. Release obsolete per-attempt keys only after no stale work can arrive; reject old generation/activation before dedupe checks. Bound keys for long sessions; never remove session-scope keys while active. Do not promise cross-browser durable exactly-once behavior; persistence of learner progress would need a separate transactional protocol.

## 11. Rule groups, waiting and cancellation

Canonical `ActionGroup` has mode sequence/parallel and wait none/all. Ordered groups admitted in rule order. Proposed exact execution semantics: sequence admits each action after previous action completes (or reaches immediate result); parallel admits all in explicit order without awaiting between, at same logical origin. `wait:all` blocks admission of the next group until this group is settled. `wait:none` starts this group's own execution chain and allows next group immediately; sequence still retains internal ordering. The activity feedback barrier waits only for groups designated all when `afterBlockingActions`; manualContinue requires explicit continuation. Immediate completion does not wait for asynchronous feedback. Warn when none plus later navigation would cancel pending effects. A group must never wait indefinitely on looping audio, an unbounded animation or a missing adapter completion. Range-bound visual effects settle when range expires even if Hold persists. Instant audio defaults to actual finite media completion when waited; looping audio requires explicit finite stop/range or nonblocking group. An explicit bounded window must not invent a duplicate duration field; use existing range and delay. For normal timeline audio no rule handle exists. Timeout is runtime safety policy not creator duration; diagnostic on timeout, cancellation and configured recovery; never silently mark correct due to timeout.

`ExecutionHandle` lifecycle: pending admission/delay, running, completed, skipped, failed or cancelled. Ephemeral tracker retains source rule/action, execution ID, target, start/end, clock and generation, optional activation/attempt, cancellation token, outcome. Cancel delayed and running work on scene exit, project change, preview close, runtime dispose, incompatible target loss, and activity reset/retry when attempt-scoped. Guard every async callback by current generation and relevant scope. Pause does not cancel; freeze clocks and suspend audio. Retry clears attempt-specific effects/selection as configured, not project score automatically. Completion preserves required feedback until barrier settles, then disposes temporary activity overlays according to feature policy. Cancel is idempotent, settle exactly once, release all resources and remove blocking handle from barrier. Explicit navigation always coordinates cancellation; no delayed Go To Scene from old scene may affect new scene.

Failure default proposal: a failed action stops subsequent actions in its own sequence and reports group failure; independent parallel siblings may settle, but no automatic rollback of already committed score/audio. Avoid starting next dependent group after failed waited group. Nonblocking failure reports diagnostic. Required activity feedback failure must show accessible recovery (retry feedback or continue if allowed), not hang forever. Retry feedback must not re-run data reward unless explicitly designed. Domain mutations are atomic individually; multi-action groups are not database transactions. If atomic multiple data writes required, extend contract deliberately rather than implying rollback of media or navigation. Runtime errors in published learner UI are concise and safe; creator debug panel shows details.

## 12. Category execution contracts

Motion handlers produce primary or temporary visual contributions only. They do not mutate instance transforms, track positions, action timing or library artwork. Use geometry conversion for normalized percent and scene coordinates, registration and grouping. Move-linked animation uses same pose sampler, derived contribution rather than extra authored action. Path orientation competes on rotation channel. Show motion destination preview without automatically changing original position. Appearance handlers produce visibility, opacity, paint, artwork, pose, text or highlight overlay contributions. Show/Hide transitions need compatible renderer support; do not pretend Fade if unsupported. Highlight is separate from selected editor outline. Change Pose requires owned pose. Character animation plays reusable sequence at configured rate for assigned range, normally loops; no duration in definition. Audio actions use channel registry and media adapter. For playSound/playVoice validate actual audio asset, gain, channel, loop and window. StopSound stops designated channel handles; mute/unmute affects channel state, not authored clip settings. ChangeVolume changes runtime gain, clamp/reject policy per 19. Define interaction channels separately from timeline track IDs unless deliberate mapping; do not globally mute unrelated audio by default. Scene exit clears scene-owned channels. Browser autoplay restrictions require user gesture handling and actionable error.

Activity actions call shared interaction commands (not write `selectedIds` directly); validate active status, target eligibility and activation identity. Resolve object target from event context, and active activity from event context or unique compatible explicit target. Document 03 `Target` cannot encode both arbitrary object and arbitrary activity IDs simultaneously: when ambiguous, refuse and require explicit rule context or approved schema extension; do not add ad hoc hidden properties. Select/Deselect obey selection limits and disabled states. ValidateAnswer/Submit call same submission gate as UI; distinguish evaluation from final submission using 22, avoid duplicate validation events. Reset and Retry call canonical lifecycle operations and do not grant scores. Enable/Disable Object controls activity input eligibility, not visual visibility. Show Hint emits accepted hint event only once per request and follows attempt policy. A hint action in hintRequested rule must not cause recursive self-emission; distinguish showing feedback from requesting a hint in handler context. If current spec cannot represent that distinction, reject cycle or extend with typed action semantics.

Data actions call typed reducer with scope resolution and checked operands. ModifyVariable supports set/increase/decrease/multiply/divide, reset/toggle; number bounds proposed clamp, reject nonfinite, divide-by-zero and type mismatch. Lists support append/removeValue/insert/replace/removeAt/clear/reset with duplicate and index validation. TimerControl start/pause/resume/stop/reset uses configured clock and typed timer state. Only effective changes emit variableChanged; no repeated event for setting same value. Conditions and dynamic displays read same runtime data. Scores are ordinary number variables, not duplicate score property per activity. Read-only built-ins derive from activity state. Navigation is scheduler request, not route push from handler. Go To Scene validates target exists, Next uses scene order, Previous uses approved history policy, Resume releases a valid barrier only, Finish ends session. Multiple competing navigation requests: proposed first accepted request in canonical dispatch order wins; later requests skipped with diagnostic. Explicit branching takes precedence over default sequential navigation when accepted; no handler directly mutates current scene ID.

## 13. Real lesson example: count the apples

Project variable Score initial 0, project scope, session reset. Scene 02 duration 10s. Hen and basket lifetime [0,10000), Apple [3000,8000). Hen speaks with A1 narration until 5.5s; normal audio clip only. Apple Move local [0,800), Rotate [500,1200), Bounce [1200,2000). I1 Tap/Click begins at 6000ms blocking. Three eligible object IDs; apple correct. Dynamic text displays Score via variable binding. Creator uses Activities tab to mark correct target on canvas, sets instant validation and adds Correct actions in inspector. No coding. Correct rule has oncePerActivation; group 1 sequence/all Increase Score by 10; group 2 parallel/all Clap Hen [0,1500) Restore and finite Celebration sound; barrier afterBlockingActions, scheduler automatically resumes after completion and no extra Resume action needed. If manual continuation desired, configure manualContinue and separate accepted input rule for Resume. Incorrect rule oncePerAttempt: temporary Shake on eventObject, Hint text and optional sound; retry remains available. Do not automatically penalize lives unless explicitly authored.

| Step | Scene time | Feedback clock (example) | Result |
|---|---:|---:|---|
| Scene entry | 0 | 0 | Score=0, narration starts |
| Apple appears | 3000 | 3000 | scheduled motion begins |
| Activity activates | 6000 | 6000 | scene freezes |
| Child taps after 12s wait | 6000 | 18000 | accepted correct validation |
| Reward | 6000 | 18000 | Score=10, dynamic display updates |
| Celebration | 6000 | 18000–19500 | Clap and bounded sound |
| Barrier settles | 6000 | 19500 or later | resume authored scene |
| End | 10000 | 23500 or later | navigation; Score remains 10 in project-scope run |

Assume sound <=1500ms and no other delay for exact example. Duplicate delivery of correct event does not re-admit reward. Multiple taps after completion rejected by activity engine. Scrub to 6500ms in editor: render scheduled scene; no Score increment, no celebration. Replay fresh Test Interaction starts Score=0. Save/reopen authoring: actions, rules and initial score persist; learner Score=10 does not become new initial value. If Apple clip is shortened to end before activation, compiler warns missing eligible target and blocks publish for required activity. If Hen deleted, dependency index reports Clap target and narration/other affected references as applicable; repair must be explicit. If sound fails, show error and follow bounded recovery without awarding points again.

## 14. Authoring commands, references and persistence

Use project dispatcher from 04. Suggested commands `addAction`, `updateActionSpec`, `setActionTiming`, `setActionEnabled`, `setEndBehavior`, `setActionTarget`, `setKeyframe`, `removeKeyframe`, `reorderScheduledAction`, `addRuleAction`, `moveRuleAction`, `duplicateAction`, `deleteAction`. Validate entity existence, lock, ownership, revision, target compatibility and schedule before atomic commit. When changing action type, create compatible defaults and preserve only intentionally shared properties; warn if old keys would be removed. Never silently convert all fields via object spread. Reorder scheduled action affects same-time tie order and must show conflict diagnostics if relevant. Move rule action across groups changes semantics; show wait/group summary and update ownership atomically. A disabled rule leaves its actions authored and editable but not executable. Deleting a rule removes only owned unreferenced event actions. Do not leave a scheduled record referenced by event rule. One owning rule branch per event action proposed in 03; explicit cloning for reuse. Duplication of object remaps owned scheduled actions and compatible internal refs, leaves unrelated external activity rules unchanged unless explicit command. Duplicating scene remaps internal rules and action IDs, scopes and navigation references per 10. Shared assets remain shared. Reference index includes target, owner, destination object, asset/pose/animation, variable/list/timer, activity, condition and scene. Delete shows usage locations and repair options. Undo/redo restores exact records and order, not runtime effects. Drag gestures update transient overlay and commit once. Autosave only authored revisions. No per-frame save or runtime state copied back.

## 15. Runtime port boundaries and resource management

Proposed narrow ports: `AudioPort` play/stop/pause/resume/setGain by handle/channel; `ActivityPort` dispatch accepted commands and returns typed outcome/events; `DataPort` evaluate reference and apply typed reducer; `NavigationPort` request transition/resume/finish; `RenderPort` receives evaluated frame; `ClockPort` monotonic source for deterministic tests. Avoid circular import of engines: action interpreter depends on ports, orchestration binds adapters. Audio/video decode resources, GPU textures and promises stay outside serialized runtime state. Cancel via per-generation and per-activation registries; dispose in reverse ownership order, guard old callbacks. On preview close unsubscribe pointer/audio/timer listeners, abort pending decode where possible, release object URLs and handles, clear queue. If adapter cannot abort decode, ignore result and release resource when it eventually settles. Avoid creating DOM nodes or audio context per frame. No hidden browser background session after disposal. For child voice input, activity capability port handles permission and transcript, not arbitrary audio action; raw recordings not retained by default. No student personal data in diagnostic fixtures.

## 16. Diagnostics, cycle limits and safety

Static diagnostics: unknown action, wrong schedule, missing reference, incompatible target, invalid range, unsupported keyframe, overlap on exclusive channel, out-of-lifetime target, impossible feedback barrier, scope error, invalid condition, rule ownership mismatch, duplicate IDs, navigation conflict, potential event cycle. Runtime diagnostics: stale event, unsupported dynamic target, invalid operands, duplicate admission (debug), cancelled generation, audio decode/autoplay failure, timeout, action budget exceeded. Structure includes code, severity, sceneId, optional actionId/ruleId/targetId, safe message and repair hint. Fatal compile error prevents publish; warnings are visible and actionable. Debug panel optional inside existing left contextual workspace or overlay, no permanent right panel. Show timeline cursor, feedback clock, active handles, recent event/rule results, live variables and reason skipped. Limit debug ring buffer and exclude child transcripts/recordings by default. Do not log signed URLs or sensitive media data.

Cycle defense: queue events breadth-first with deterministic admission, use causal root and depth, do not recursively call dispatch from handler. No change event if value unchanged. Detect simple static cycles (variableChanged modifies same variable; hintRequested triggers hint request; scene navigation loops) and warn, while legitimate bounded loops may be allowed. Proposed runtime limits: maximum 32 causal levels, 256 action admissions per root event, 1024 events per drain batch, bounded queue and feedback wait timeout chosen in integration. These are configurable engineering defaults, not user requirements. Yield to event loop between batches without losing stable order. If budget exceeded cancel affected chain, issue diagnostic, release barrier with safe recovery; do not silently continue infinite loop or freeze UI. Limits must distinguish independent later user events from same causal root; do not block normal long lessons. Navigation cycles across scene generations require session-level transition guard (e.g. max consecutive automatic transitions without input/time progress); coordinate 35. Validate untrusted imported action payload, numeric limits, path complexity, string lengths and reference ownership. No eval, arbitrary functions or external URL execution from lesson data.

## 17. Suggested implementation files

```text
src/domain/models/actions.ts              # canonical types from 03
src/domain/schemas/actions.ts             # structural validation
src/domain/references/actionReferences.ts
src/registries/actions/definitions.ts     # pure definitions
src/registries/actions/inspectorRegistry.ts # authoring-only UI metadata
src/engines/actions/compileActions.ts
src/engines/actions/sampleContributions.ts
src/engines/actions/composeChannels.ts
src/engines/actions/resolveTargets.ts
src/engines/actions/interpolation.ts
src/engines/actions/handlers/{motion,appearance,character,audio,activity,data,navigation}/
src/engines/events/dispatch.ts
src/engines/events/executeGroups.ts
src/engines/events/executionKeys.ts
src/runtime/scheduler/{clocks,boundaries,cancellation}.ts
src/application/commands/actions.ts
src/application/selectors/actions.ts
src/components/properties/{ActionCard,AddActionMenu,ActionInspector,TimingControl}/
src/ports/{audio,activity,data,navigation}.ts
src/tests/{unit,integration,e2e}/
```

Names are illustrative; inspect actual architecture and reuse working services. Keep BEM classes and SCSS separate. Runtime bundle imports no inspector registry or editor React state. Do not add another Zustand store for action settings. Pure algorithms test without DOM; integration binds real browser adapters or explicit deterministic mock adapters. Mock backend supports authored persistence but must not fake runtime correctness. Existing behavior records may already be source of truth; introduce adapter/migration rather than parallel collection. Preserve legacy IDs and supported semantics, verify historical timing conventions and old Glide easing. Keep backup, log incompatible records, require explicit repair rather than guessing. Test old and new fixture playback parity before replacing existing engine.

## 18. Implementation phases and acceptance tests

Phase A audit existing behavior records, scheduling, player, motion/appearance implementations, activity rules, score and persistence. Map each existing field to canonical ownership and report conflicts. Phase B pure registries, validators, reference index and compile timing. Phase C deterministic contribution evaluator, relative baselines, hold/restore and keyframes. Phase D event dispatcher, typed conditions, dedupe, group sequencing, waits, cancellation and data/activity/navigation ports. Phase E audio and character integration, two clocks and preview parity. Phase F reusable inspector, rule feedback and Mapping views with command synchronization. Phase G migration, resource cleanup, performance and accessibility. Do not claim phase complete from UI screenshot or mock playback. Run typecheck, existing tests, targeted new unit/integration tests and browser flows per phase. Provide actual test commands and results in implementation report.

| Test | Expected result |
|---|---|
| Registry exhaustiveness | all supported discriminants have validation and handler; unknown rejected |
| Target eligibility | incompatible Change Pose on image rejected; dynamic event target checked |
| Timing relocation | moving clip shifts scene times, local keys unchanged |
| Half-open boundaries | at start active; at end hold or restore as specified; lifetime wins |
| Concurrent channels | Move + Rotate + Bounce + pose combine without drift |
| Exclusive overlap | later start wins, equal start canonical order, restore reveals underlying |
| Relative start | direct seek and forward sample produce same baseline |
| Group transforms | child local geometry remains consistent when parent moves |
| Key interpolation | exact key, endpoints, duplicate time and type validation |
| Character conflict | explicit animation vs linked gait follows 14; no duplicate authored action |
| Disabled action | no active or held contribution |
| Event timing | delay + local time resolves to correct feedback clock |
| Missed frame | crossed boundaries processed once and stop at earliest blocking activity |
| Pause | both configured clocks freeze on explicit pause; feedback runs during blocking wait |
| Duplicate input | accepted event repeated does not re-award score |
| Retry | oncePerAttempt can run new attempt; oncePerActivation cannot repeat reward |
| Rule conditions | typed operand, branch once, invalid operand diagnostic |
| Group sequence | later action starts after previous settled; correct local delay |
| Parallel wait | all bounded handles settle; looping unbounded wait rejected |
| Group failure | no accidental rollback/reward replay; recovery exposed |
| Navigation | stale delayed callback cannot affect next scene |
| Cycle guard | self-emitting rule terminates with diagnostic |
| Activity command | invalid target or completed activity rejects Select/Submit |
| Dynamic display | live score updates once; hidden display still derives current value |
| Seek | no data reward, navigation, mic or one-shot sound |
| Audio separation | A-track audio plays without Play Sound; event channels independent |
| Delete reference | dependency report and explicit repair; undo exact restoration |
| Reload | action/rule records persist; runtime state resets |
| UI synchronization | inspector, mapping and timeline edit same IDs and values |
| Visual-first UI | keyboard accessible compact controls, no permanent right panel |
| Disposal | no pending handles/listeners after preview close |
| Export parity | equivalent scheduled samples match player; unsupported live path flagged |

Unit tests use injected fake monotonic clock, seeded fixture and pure sampler. Property-based tests where practical verify no NaN/Infinity, stable output under reordered map insertion, time conversion and bounded loops. Integration tests use actual compiler plus adapters, including failure and cancellation paths. Browser flow: create project, add character and apple, add Move and Rotate, adjust timing in inspector and timeline, create Tap/Click correct rule, add score and Clap/sound, preview blocking scene, tap correct twice, verify score once and continuation, undo authored change, save/reopen, retest. Inspect at 1024 and 1920 width. Assert no history entries from runtime ticks. Measure real baseline performance before setting optimization thresholds; cache compiled indexes and limit rendering invalidation to changed objects. No unsupported feature presented as working.

## 19. Decisions and open integration work

Approved direction: one shared action system; Scene/Design modes; visual-first left panel; object-local scheduled motion/appearance/pose timing; Move includes easing; ordinary audio on timeline; event audio through activity/rules; typed data and conditions; shared preview/player semantics; no arbitrary code. Proposed refinements in this document: event group admission origin, priority direction, exact wait semantics, event admission dedupe behavior, held event scope, temporary overlay composition, dynamic text precedence, destination snapshot policy, same-time boundary order, hidden-tab pause, failure recovery, cycle budgets and navigation arbitration. Verify with existing repository and subsequent feature documents. Current model lacks some advanced channel discriminants and explicit compound target context; implement typed extensions only after agreement and migration. Feature-specific defaults and algorithms are defined in 17 Motion, 18 Appearance, 19 Audio, 20 Data, 21 Mapping, 22 Interaction and 35 Playback, with this engine as common contract. No application source code or actual runtime has been audited, modified or tested in creating this Markdown specification. Source documents 02,03,14,15 and supplied Update 04/05/06/10 excerpts were inspected to align terminology and preserve prior decisions; remaining proposals are explicit. Codex must inspect actual repository, resolve differences, and report implementation/test evidence rather than assume this document proves functionality.
