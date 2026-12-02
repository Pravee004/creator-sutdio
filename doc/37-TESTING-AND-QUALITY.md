# 37 — TESTING AND QUALITY

**Product:** Canopy Studio  
**Document:** 37 of 40 · Engineering specification  
**Status:** Proposed quality contract; not a report of completed implementation  
**Dependencies:** 01–36, especially 01, 03, 04, 15, 16, 20–22, 35 and 36.  
**Audience:** Codex, frontend engineers, runtime engineers and QA.

## 1. Objective and authority

Build a working, local-first lesson creation studio, not a collection of attractive but disconnected screens. Quality means a creator can author a lesson, save it, reopen it, preview it, test its activities and export supported outputs without changing its meaning. A student can experience the same authored behavior in the published player. The test architecture must prove those contracts and detect regressions across modules.

This document consolidates quality requirements from the preceding specifications. It does not replace individual feature acceptance matrices, modify canonical data models, or declare tests already passing. Where earlier documents specify an explicit policy, test that policy. Where they identify a proposed extension, enable its acceptance tests only after the extension has been approved and implemented; verify unsupported features are honestly unavailable in the meantime. Numerical budgets and release gates introduced below are proposed engineering defaults, subject to repository and device measurements.

Non-negotiable product invariants:

- Exactly Scene and Design modes. Scene combines video and interactive authoring. One contextual left panel, central canvas, bottom timeline, no permanent right inspector. Design isolates artwork; no scene timeline there.
- React, TypeScript, reusable components, SCSS/BEM. No inline application styling; renderer geometry and dynamic positioning follow the explicit exception in 01. No blanket `any` or disabled checks to disguise errors.
- Canonical authored state, editor session, isolated design draft, learner runtime and derived caches have different ownership. No duplicate project source of truth or fake data persistence.
- A single timing compiler, shared action registry, data engine, mapping rule system and interaction engine. Preview and published player use the same runtime semantics.
- Real, verifiable functionality. Mock providers are labeled and cannot satisfy actual codec, speech provider or publishing certification.

## 2. Quality strategy and test pyramid

| Layer | Tool candidate from 01 | What it proves | What it cannot prove alone |
|---|---|---|---|
| Static | TypeScript, ESLint, Stylelint, Prettier | Type and code conventions, known unsafe patterns | Runtime correctness |
| Pure unit | Vitest | Reducers, schema, geometry, deterministic scheduling | Real browser layout or media |
| Component | React Testing Library, user-event, jest-dom | Accessible semantics and controlled UI interaction | GPU rendering or native input fidelity |
| Integration | Vitest and real-browser adapter tests | Repository transactions, compiler, scheduler and adapters | Complete creator experience |
| End-to-end | Playwright | Real project editing, browser persistence, preview and player | All hardware or provider environments |
| Visual | Playwright screenshots, Storybook where installed | Stable layout and rendering fixtures | Semantic correctness |
| Capability | Real browser/device/provider smoke tests | Supported codecs, microphone, fonts, media and hosting | Unmeasured devices |
| Manual | Keyboard, touch, usability and exploratory checks | Interaction quality and real accessibility | Exhaustive deterministic coverage |

Keep most combinatorial scenarios in pure unit tests. Use integration tests to prove ownership boundaries. Reserve browser tests for meaningful workflows, native geometry, focus, real storage and playback. A screenshot is not a substitute for asserting actual saved state. A snapshot of a large JSON object is not a substitute for assertions about the fields that matter.

Test behavior rather than private implementation details: assert a correct placement, stored revision, event identity and barrier release, not the number of times a React component renders. Use focused mocks at external ports, not mocks of the engine whose correctness is being tested. Do not manufacture passing results from fixtures that bypass production commands or validation.

## 3. Test architecture and repository organization

Suggested structure; adapt to the existing repository rather than moving working code without reason.

```text
src/
  domain/                 # models, schemas, commands, validation
  engines/                # pure evaluation, actions, data, interaction
  runtime/                # compiler, scheduler, session, runtime ports
  adapters/               # storage, renderer, media, recognition, export
  features/               # authoring modules and shared components
  player/                 # published player entry point
  test/                   # shared deterministic factories and helpers
    factories/
    fixtures/
    fake-clock/
    assertions/
    ports/
tests/
  integration/
  e2e/
  visual/
  capability/
  security/
  performance/
  fixtures/
```

Keep small unit suites next to the tested modules if the existing project uses colocated tests. No test-only logic in production runtime except explicit injectable ports and diagnostics intended for testability. Browser-only fixtures and native adapters stay separate from jsdom suites. Production bundles must exclude test fixtures, fake recognition services, test answer controls, debug overlays and editor-only modules from published player entry points.

Provide typed factories with valid defaults, explicit overrides and stable IDs. Factory output must pass the same schema as a real project. Invalid fixtures must be named as invalid and constructed deliberately. Do not cast arbitrary objects to ProjectDocument to silence validation. Use minimal fixtures for each test and a few representative large fixtures for integration and stress testing.

## 4. Commands and CI contract

Use existing equivalent package scripts; proposed names follow 01. Confirm package manager and lockfile before changing setup.

```text
npm run typecheck
npm run lint
npm run lint:styles
npm run test
npm run test:integration
npm run build
npm run test:e2e
npm run test:visual
npm run test:capability
```

Commands above are intended interfaces, not claims that scripts exist. Add missing scripts using installed and approved tools. Use the repository's actual package manager. A build must exercise both authoring and player entry points, not only the development server. CI should start the built application or production-equivalent server for end-to-end runs. Use a fresh browser context per independent test, with explicit local persistence fixtures where necessary.

Proposed pipeline: dependency install from lockfile; static checks; unit tests; integration tests; production builds; Chromium smoke; cross-browser critical workflows; visual and accessibility checks; capability checks in designated environments. Run fast checks before expensive suites. Upload failing traces, screenshots, structured diagnostic logs and test reports as CI artifacts, with learner data removed. Use timeout limits and explicit cleanup so a failed media test cannot hang the entire pipeline.

Pull request gate: impacted tests, all shared-core unit suites, typecheck, lint and production build. Main branch gate: full supported automated suites. Release gate: main gate plus capability and manual sign-off. A retry may help diagnose flaky tests but must not turn an unresolved deterministic failure into a pass. Report initial failure and retry outcome separately.

## 5. Deterministic fixtures and test ports

Canonical fixture family:

| Fixture | Required content |
|---|---|
| Empty Project | New project, no user assets, valid first scene |
| Number Workshop | Hen, fruit objects, motion, voice, blocking Tap/Click, score display |
| Activity Gallery | One minimal and one representative advanced configuration per supported activity |
| Story Adventure | Key collection, duck counting, conditionally unlocked destination, revisit |
| Vector Workshop | Nested groups, gradients, compound paths, holes, masks, Tamil text, character poses |
| Timeline Stress | Many objects, multiple V/I/A tracks, overlapping boundaries and long audio |
| Recovery Project | Known revisions, dirty draft, missing blob, old schema and conflict cases |
| Export Reference | Finite linear route, video/audio reference markers, interactive package dependencies |

Fixtures are authored content, not a separate application. Load through production repository/command APIs. Seed samples only when the repository has no appropriate project; do not overwrite user edits on reload. Make fixture IDs stable for diagnostics. Any randomization uses a known seed and defined algorithm; compare reproducibility and reachable arrangements, not a hard-coded random result from unspecified algorithms.

Inject a monotonic clock and explicit deadline scheduler. A fake clock can advance by large gaps or small increments without waiting real seconds. Provide fake renderer, audio and speech ports that record commands, support controlled asynchronous settlement, reject operations on request, and can deliver stale callbacks after cancellation. Real adapter tests separately verify platform behavior. No use of actual children's voices or private learner recordings in fixtures. Use synthetic audio, licensed sample media or adult consented test material only.

Example test pseudocode (illustrative, adapt to actual interfaces):

```ts
const session = createFixtureSession({ clock, audio, renderer });
session.start();
clock.advanceBy(9000);
expect(session.read().sceneTimeMs).toBe(6000);
expect(session.read().status).toBe('waitingForActivity');
session.submit({ objectId: appleId });
expect(session.readVariable(scoreId)).toBe(10);
clock.advanceBy(1500);
expect(session.read().sceneTimeMs).toBe(6000); // choose fixture feedback duration > 1500
// Finish explicitly awaited feedback and advance only remaining logical elapsed time.
```

Assert boundaries and state transitions using observable read APIs, not arbitrary sleeps. If production clock semantics differ from the fixture assumption, correct fixture and assertions according to 35, not the runtime to satisfy an invented example.

## 6. Data models, commands and persistence

Test every discriminated union in 03 against its runtime schema, including incompatible action target, malformed ranges, missing references, nonfinite numbers, invalid IDs, unsupported activity configurations and incompatible document versions. Unknown extensions must follow migration/compatibility policy; they cannot be executed as arbitrary JavaScript. Verify authored model round-trip preserves IDs, references, geometry, asset metadata, actions and rules. Distinguish repairable draft issues from corruption or unsupported publish paths.

Command tests: atomic multi-entity updates, validation before mutation, revision increments, immutable history patches, inverse operations, redo invalidation, reference repair, dependency checking and failed transactions leaving all entities unchanged. Group a drag, slider gesture or Apply Design into a logical undo step. Editor hover, selection, zoom and learner runtime must not generate authored history. Deleting an instance must not delete its shared asset. Duplicating a scene must remap owned references and preserve shared asset identities. Test failed delete with references and explicit repair transaction.

Storage tests must include actual IndexedDB in a browser, not only an in-memory mock. Validate project creation, project switch, blob lifecycle, asset replacement, transaction rollback, reload, backup restore, migration and quota failures. Ensure autosave uses one serial writer per project and does not label a newer revision saved when an older write resolves. Simulate revision 11 writing while revision 12 is authored; if 11 succeeds and 12 fails, 11 remains durable, 12 remains dirty, and retry saves 12 with the correct expected revision. Undo creates a new revision even if content matches an older snapshot.

Simulate two tabs and revision conflicts. Neither tab silently overwrites another. Verify explicit Reload, Save Copy or Keep Working Unsaved actions. A failed import cannot destroy current project. Test recovery of an unapplied artwork draft without silently applying it. Storage unavailable must show meaningful state and offer backup where feasible; no fake Saved locally. Test project close and switch while pending writes exist, stale async completions must not mutate another project's UI.

## 7. Design system and workspace quality

Approved layout is a strict product contract, not a cosmetic preference. Test Scene and Design mode switching, contextual panel expansion/collapse, rail selection, canvas sizing, timeline resizing, keyboard shortcuts, modal focus return, menus and compact visual controls. At 1920×1080 and 2560×1600, verify balanced canvas, no clipped toolbar, no permanent right panel. At minimum supported desktop width 1024, verify reachable controls and reasonable panel collapse; do not imply full mobile authoring support. Published player has independent responsive input requirements.

Use shared design tokens (05), typography, spacing, focus ring, disabled state, tooltips and consistent icons. Inspect for accidental hard-coded divergent component styles. Visual inspector uses swatches, sliders, segmented controls, contextual cards, presets and direct canvas assignment; numeric input alternatives are available. Do not turn every feature into a long settings form. Advanced options collapsed by default. Unsupported actions do not appear as active fake controls. Validation errors point to the relevant field/object/rule and provide repair guidance.

Test mode switches with dirty drafts, selected objects, scene timeline and preview sessions. Design mode Apply & Return commits once, Cancel preserves previous authored artwork. Character pose strip only for character designs, no unrelated audio, activities or data panels. Switching contextual panels must not silently discard a valid edit or apply an unfinished one. Use accessible selectors by role and name; stable test IDs only for geometry-heavy controls lacking a suitable semantic target.

## 8. Canvas, assets and vector editor quality

Geometry tests: coordinate conversion at multiple zoom levels, device pixel ratios, viewports and nested transforms; hit testing on paths, groups and masks; rotated and mirrored bounds; drag offset, snap guides and selection handles; shape edit versus object transform; grouping and ungrouping preserving world transform. Test pointer capture, cancel and lost capture, escaping a gesture, undo after commit and no commit for canceled pointer moves. Editor lock and hide are not implicitly learner enable/visibility flags.

Asset library: safe SVG import, raster asset import, decode failures, duplicate file names, ID stability, dependency checks, blob ownership, references across scenes and library deletion. Imported SVG must not execute script, external references or malicious event handlers. Raster images must not be advertised as automatically editable vector geometry. Test real font loading, fallback warning, multilingual shaping (including Tamil) and export fidelity. Where a renderer lacks a feature, use the documented supported fallback or diagnostic, not silent loss.

Design editor: Pen, Node Edit, Brush, Shape, Text, Gradient, Eyedropper, Eraser, Select and other supported tools tested for creation, selection, editing, undo and persistence. Pathfinder uses explicit destructive draft replacement, not hidden live Boolean behavior. Verify subtraction operand order, empty result warning, grouping, holes and fill rule. Test mask owner and sibling ordering. Isolated artwork draft must not mutate shared assets before Apply. Test shared asset update and detached copy with correct ID remapping. Pose artboard changes follow the agreed all-poses or blocked policy. Character animation tests verify registration consistency, repeated poses, playback speed, looping and duration driven by timeline, not an inspector duration duplicate.

## 9. Timeline and deterministic visual actions

The canonical clip range determines lifetime; object effect ranges are local. Test integer millisecond bounds, half-open [start,end), exact instant events and one duration calculation used by timeline, preview and player. Moving a clip preserves local effects; shortening retains out-of-range authored effects with warning, extending does not stretch effects. Explicit retime only if supported. Test multiple tracks, layering order, lock, mute and visibility semantics. A track visibility editor preference must not inadvertently change authored output. Test scene backdrop ownership, audio clips and object timeline breadcrumb navigation.

Motion registry tests cover Move (including eased Glide behavior), Rotate, Bounce, Shake, Scale, Flip, Return to Position and Move Along Path. Verify initial/final state, easing endpoints, zero/invalid durations, overlapping actions, priority, temporary offsets and held final states. Bounce/Shake must restore temporary offsets; pose motion must not corrupt geometry. Test rotation keyframes and wrap according to 17. Appearance registry tests cover Show, Hide, Highlight, Change Color, Change Opacity, Change Image, Change Pose and Change Text. Verify target eligibility, visibility, held state, temporary highlight expiry and asset immutability. Keyframe interpolation and conflict policies must be documented and tested before enabling advanced controls.

Pure visual evaluation must produce identical results for the same snapshot and time irrespective of previous scrub position, render cadence or direction of seeking. Test directly sampling 6 seconds vs advancing from 0 to 6 seconds; compare relevant transforms, opacity, visibility, layer order and pose IDs. Visual sampling must not award points, start a microphone or navigate. In interaction runtime, distinguish scheduled visual base from event overlays. Canceling a scene generation removes its obsolete overlays and handles.

## 10. Audio, narration and resource lifecycle

Test audio source in/out trimming, clip duration, gain, fades, volume keys and mute. Resizing changes selected segment, not implicit speed. Scene audio follows scene clock; event audio and narration can continue under feedback clock during blocking interactions. Global pause freezes applicable clocks and media. Seek reconstructs scheduled audio offset only when actual playback resumes. Verify no overlapping obsolete audio after restart, scene change or disposal. Test unsupported decoder, missing blob, autoplay restrictions and explicit user gesture recovery.

Use fake audio port tests for ordering and handle ownership, real browser tests for decode and playback start, and exported media checks for audio duration and synchronization. A play promise resolving does not prove audible output; inspect decoded audio or manually verify representative device playback. Never play audible test media unexpectedly during unrelated automated runs. TTS generation is capability-dependent; generated narration saved as asset, not regenerated each playback. Voice recognition and recording use separate adapters. Cancel and release audio nodes, object URLs, media tracks, workers and event listeners on all success, failure and cancellation paths.

## 11. Data, conditions, Mapping and action dispatch

Test numeric, text and boolean values, list item types, timers, scopes, reset policies, strict comparisons, clamping where specified and division by zero errors. No implicit type coercion. Dynamic displays read canonical runtime values; no independent mutable score counter. Scope resets must occur at documented boundaries and not on unrelated UI refreshes. Verify variableChanged only emits when value actually changes. Conditions use typed ValueRefs, bounded nesting and explicit all/any/not semantics. Invalid scope or unsupported operand combinations produce diagnostics.

Mapping nodes and edges are derived from authored rules; moving a node changes layout metadata only. Properties, Interaction States and Mapping edit the same rule IDs. Test condition removal with false branch repair, duplicate rule ownership, deletion of unreferenced actions and disabled rule behavior. Verify event queue order, priority, stable tie-break, sequence/parallel group admission and bounded wait handles. Failure stops dependent work without undoing already committed score. No recursive event dispatch. Test causal limits, action budgets and no unbounded loops.

Deduplication is critical: reserve execution key before evaluating condition (16). A false guard consumes that key under one-time frequency. Test this explicitly. Use everyEvent plus `Score >= 50 AND BonusUnlocked == false`, then Set BonusUnlocked true before showing trophy; do not use oncePerSession with a guard that might initially be false. Same event ID is dropped; same activation with new attempt uses new attempt ID; scene revisit uses new generation and activation; session restart clears session ledger. Test duplicate input, duplicate callback, repeated submit and concurrent actions. One-time reward must not reappear from feedback retry, visual scrub, navigation replay or learner undo.

## 12. Shared interaction engine quality

Run a common contract suite against every enabled activity registry entry. Verify inactive → active → validating → feedback → completed or cancelled, with permitted retry/reset transitions. Some ungraded activities do not require validation; do not force a fictional correct answer. Correctness and completion are independent. Input is eligible only when activity, object lifetime, visibility and enabled state allow it. The editor's lock state does not automatically disable the learner control. Input normalization must make pointer, touch and keyboard activation converge on the same semantic command.

Validate accepted input ordering, submission, result and completion events against 22. State commits before dispatch. A repeated event or late asynchronous callback must not create another attempt or reward. A rejected structural input (invalid role, hidden object, stale generation) is not necessarily a wrong answer. Increment attempts according to the accepted submission/validation policy defined for each activity. Keep activation and attempt identity separate. Reset and retry follow explicit response and variable reset policies; neither changes the authored project or silently resets score.

Test required feedback groups with success, incorrect response, hint, partial outcome and ungraded completion. A barrier releases only according to its own policy and identity. Nonblocking activities cancel at window expiry unless a specific documented exception applies. Shared controls across concurrent activities must be rejected or assigned deterministically. Verify global pause suspends input and both clocks; blocking activity wait freezes scene time only. All 12 handlers must support cancellation, resource cleanup, isolated test sessions and accessible input alternatives as applicable.

## 13. Activity-specific regression matrix

This matrix identifies representative high-risk tests. Retain the detailed acceptance tests from documents 23–34 as the authoritative feature-level suite. Extensions below are tested only when enabled; otherwise their controls and capabilities must remain explicitly unavailable.

| Activity / document | Core positive tests | Negative and edge cases |
|---|---|---|
| Tap/Click · 23 | Select one/multiple, explore, reveal, trigger, order, tap all, continue | Duplicate tap, wrong sequence, hidden object, reveal feedback cancellation, no grade for exploration |
| Multiple Choice · 24 | Stable option IDs, exact set validation, text/image/audio content, poll | Shuffle never changes answer key, extra wrong option, empty submission, poll does not award correctness points |
| Drag & Drop · 25 | Valid pair, target capacity, snap, return, lock, deferred submission | Occupied target, invalid role, outside area, cancel drag, move previously placed object, no double occupancy |
| Match Pairs · 26 | Connect, remove, correct line geometry, stable identities, on-submit checking | Duplicate edge, reversed roles, capacity exceeded, incorrect line, locked pair removal, impossible requirements |
| Arrange Order · 27 | Insert, swap, shuffle, correct sequence, partial positions | Missing/duplicated item, fixed position moved, invalid slot, retry, equivalent items/alternative sequences if enabled |
| Fill Blanks · 28 | Accepted alternatives, Tamil input, word bank, numeric answers | IME composition not submitted early, invalid number, empty required field, token reused against policy, no score duplication |
| Counting · 29 | Unique object count, increment, numerical response, counter binding | Duplicate tap, overshoot, unreachable target, zero target, weighted counts if enabled, uncount reward policy |
| Drawing/Tracing · 30 | Brush, reference path, coverage, accuracy, stroke rules, undo | Scribble outside, thick brush does not improve accuracy, repeated path does not inflate coverage, cancelled stroke, empty input |
| Coloring · 31 | Region selection, fill, expected palette color, undo, free finish | Non-region tap, hole in geometry, wrong color, locked fill, unsupported raster fill, no invented grade in free mode |
| Voice Answer · 32 | Explicit microphone start, final transcript, accepted response, text fallback | Permission denied, silence, timeout, late result, unsupported locale, no fake pronunciation score |
| Puzzle · 33 | Piece assignment, position and rotation, snapping, completion | Wrong slot, angle wrap, occupied slot, canceled drag, unreachable angle step, duplicate reward |
| Interactive Story · 34 | Choice eligibility, navigation, data retained on revisit, fallback | Disabled choice, missing scene, duplicate navigation, automatic loop, stale callback, committed choice awaiting feedback |

### 13.1 Shared authored-to-student round trip

For each activity, create through the Activity Library, assign canvas roles using contextual controls, set required properties, add one feedback action and save. Reload. Confirm canonical config is unchanged and references resolve. Start Test Interaction, provide valid and invalid input, verify results, retry where allowed and complete. Start Play Scene from the same revision, verify equivalent result. Include one relevant export package smoke test for every supported activity. The source of the test answer must be the fixture's expected answer, not an automatic click on an answer highlighted as correct by creator UI.

Use parameterized engine tests to exercise method variants without duplicating all UI steps. Each distinct authoring control needs a component or browser test. Each activity needs at least one complete student workflow in a real browser. Voice additionally needs adapter-specific capability tests; drawing needs real pointer/touch geometry tests; keyboard alternatives must be genuinely usable and not merely present in markup.

## 14. Playback and preview parity

The playback runtime is tested once through its core APIs and across every host. Play Scene, Play Project, Test Interaction and published player must share the engine, not copies of scheduling logic. Compare equivalent compiled snapshots, initial data, seed, commands and logical clock traces. Do not require parity between intentionally different initial contexts, such as isolated Test Interaction with explicit test values versus full project progression.

Clock and scheduler cases:

- Time zero emits sceneStarted and eligible activation exactly once. A frame crossing a blocking boundary stops at the exact timestamp, not at frame arrival.
- A 9s time advance with first blocker at 6s must never process later scene boundaries before barrier release. Feedback elapsed may continue during the blocked segment according to 35.
- Same-time blockers are queued in deterministic order. Releasing one activates the next without a one-frame scene advance. One activity cannot release another's barrier.
- Expire nonblocking windows at the exclusive end; discard late validation. Preserve the explicitly accepted story navigation reservation exception from 34/35.
- Global pause, hidden-tab policy and resume do not accidentally count suspended time or skip activities. Test clock deadlines on both domains and tie ordering.
- Natural scene end happens once after required boundary phases and barriers. Explicit accepted navigation wins over default sequential routing. Clear previous generation work when entering another scene.
- Visual scrub reconstructs scheduled state without side effects; live seeking uses documented checkpoint/restart restrictions. No inferred previous scores or answers from a timestamp.
- Cancel pending media, voice, worker and feedback handles on restart, scene change, stop or disposal. Late results cannot affect the new session.

Use a deterministic event trace with logical timestamps, scene ID, generation, activity ID, activation ID, attempt ID, rule ID and bounded diagnostic fields. Compare semantic events, state and resource handle counts; omit raw learner responses and media. Browser rendering can skip a frame without skipping an event. Verify fixed-step and irregular-step runs reach the same semantic checkpoint with the same input timing. Where visual interpolation involves floating-point values, compare using justified numeric tolerance, not exact JSON string equality.

## 15. Export and publishing quality

Apply the output contracts in 36. Every export freezes an immutable revision and pins required asset bytes. Editing/deleting assets in the current project cannot mutate the running job. Test cancellation at prepare, render, encode and finalize; late callbacks are ignored and temporary resources released. Verify actual file signature, manifest or decoded output before reporting success. Download handed off is not evidence the user saved the file to disk.

| Output | Required verification |
|---|---|
| Editable project archive | Parse manifest, validate digests, reopen in clean browser context, compare normalized project and asset references |
| Interactive package | Extract safely, serve over compatible static hosting, run player without editor, exercise all enabled activities and story route |
| Video MP4/WebM | Check container and codecs, decode output, dimensions, duration, frame timestamps, audio alignment and representative frames |
| SVG | Parse safely, verify viewBox, geometry, masks, gradients and text policy; no executable markup |
| PNG | Decode actual pixels, verify dimensions, alpha/matte behavior, no selection guides |

Preflight tests include missing asset bytes, unsupported schema, unavailable codec, unresolved interactive route, nonfinite render plan, unsupported voice capability and invalid references. Do not silently substitute WebM for requested MP4. Unsupported options must be disabled or clearly labeled with a supported alternative. Linear video cannot preserve interactive choices; explicit presentation or supported scripted demonstration plan must resolve the route and waits. Validate finite output duration, frame boundaries and offline audio mix against the resolved plan. Published package uses the same runtime and excludes authoring modules, creator overlays and learner test data. Test relative asset paths under nested static hosting and offline operation only when claimed supported. Do not claim a public URL exists without actual deployment confirmation.

## 16. Accessibility, localization and child-friendly usability

Proposed target: WCAG 2.2 AA for supported user workflows, with manual assessment; automated scans cannot establish conformance. Treat canvas-only interactions as incomplete until meaningful accessible alternatives exist. Creator and learner experiences need separate checks.

- Keyboard: logical focus order, visible focus, Escape cancellation, Enter/Space activation, arrow-key movement where appropriate, modal focus trap and return. No keyboard trap in canvas or timeline. Shortcuts must not hijack text input or IME.
- Labels: icon-only buttons have accessible names; sliders expose current value, min/max and keyboard operation. Error messages are associated with fields. Announcements describe results without relying on sound or color alone.
- Student: alternatives for drag, match, reorder and puzzle via select-and-place/connect/move; alternative text response for voice where authored. Provide suitable accessible fallback for fine-motor tracing when lesson objective permits; do not claim a different task measures handwriting skill.
- Touch: adequate target sizes, no hover-only essential actions, pointer capture cancellation, scrolling outside intended drawing area. Proposed learner target size 44×44 CSS pixels where layout permits. Avoid accidental double activation.
- Visual: meaningful contrast, text zoom, reduced-motion preference for editor chrome and authored optional feedback; do not silently change assessment semantics. Test color-blind-friendly correctness indicators and numbered/color-named swatches.
- Language: Tamil and English labels, long text, Unicode grapheme handling where configured, IME composition, numeric locale policies and font fallback. Test actual Tamil rendering, not only a string assertion. Voice language availability is capability-dependent.

Run automated accessibility checks on key authoring screens and student activity fixtures. Manually navigate without a mouse, with screen reader on selected supported browser/device, and with touch. Record unresolved limitations and accommodations. No blanket claim of full accessibility merely because automated checks return zero violations.

## 17. Visual regression and browser compatibility

Use stable reference screenshots for workspace at 1920×1080, 2560×1600 and minimum 1024 width; chosen representative heights and zoom levels must be recorded. Capture Scene mode, Design mode, collapsed left panel, object timeline, Mapping, activity inspector, preview and export. Include empty, loading, selected, error and overflow states. Golden images must be reviewed by a human before acceptance; do not update every baseline to hide a layout regression.

Freeze fixture, clock, font readiness, viewport and animations for screenshots. Avoid depending on platform-specific emoji appearance for pixel-exact comparisons. For artwork, use known deterministic vector shapes and reference renders. Compare geometry separately from pixel output; allow justified anti-aliasing tolerance. Inspect Tamil text shaping, gradients, transparency, masks and pose alignment in real browser. Capture browser console errors and network failures rather than ignoring them globally.

Proposed browser matrix: Chromium primary development and automated suite; Firefox and WebKit critical creator/player paths; actual Safari and mobile device smoke checks where supported. Playwright WebKit is not proof of every Safari version or iOS device behavior. Determine supported browser versions and codec/recognition capability matrix before release. Do not advertise full mobile authoring if only responsive learner player is tested. Record browser, OS, viewport, input device, GPU/renderer, media capabilities and build ID in evidence.

## 18. Performance, stability and security

### 18.1 Proposed measurable budgets

These are initial targets, not measured results or promises for every device. Establish a reference desktop environment and a representative lower-powered learner device. Record hardware, OS, browser, build mode, fixture and sample count. Benchmark production builds with cold and warm runs separately.

| Metric | Initial target / methodology |
|---|---|
| First usable editor | <= 3s for local warm-load Number Workshop on reference desktop |
| Pointer feedback | p95 <= 50ms from input to next visible response on reference fixture |
| Canvas interaction | Aim for 60 FPS on reference fixture; investigate sustained below 30 FPS |
| Timeline seek | p95 <= 100ms for normal preloaded fixture; separate cold asset decode |
| Blocking activation | Exact logical boundary; no tolerated semantic skip |
| Save | No main-thread blocking proportional to media size; report durable write duration separately |
| Memory | No unbounded growth over 20 open/preview/restart/close cycles; compare after cleanup and GC where observable |
| Export | Bounded queues and cancellation; report throughput, peak memory and output size per profile |

Build stress fixtures with increasing object counts (proposed 100/500/1000), action counts, tracks, scene counts and audio sizes. These are test loads, not guaranteed supported project limits. Measure p50/p95, dropped frames, long tasks, worker queues and resource counts. Use virtualization and memoization where measurements justify them; avoid premature optimization that breaks determinism. Slow hardware should degrade rendering quality or report resource limitations, not silently skip validation or score events. Export must enforce explicit resource ceilings and cancellation.

### 18.2 Security and privacy

Validate all untrusted project JSON, archive entries, SVG, fonts and media before use. Reject archive traversal, duplicate normalized paths, malformed manifests, oversized expansion, bad digests and unsupported executable content. Never execute imported rule text as code. Treat imported strings as text; verify no markup injection through project names, labels, transcript or dynamic displays. Restrict external network requests to explicitly supported providers. Do not include provider secrets in frontend bundles or exported lesson packages.

Verify microphone starts only with intentional input and permission. Denial, silence and unsupported provider are not automatic incorrect answers. Release tracks on stop, cancel, retry, navigation and disposal. Raw child recordings and transcripts are not authored assets or default persistent debug logs. If optional learner checkpoint persistence is enabled, use explicit data schema, scope, retention and deletion policies; do not include media by default. Test no unintended upload from local mock workflow. Inspect generated packages, logs and CI artifacts for leaked learner data and credentials.

## 19. End-to-end golden workflows

### E2E-A — Creator authors and plays Number Workshop

1. Create project and scene. Import hen artwork and three fruit objects, add backdrop.
2. Open Design for hen; edit pose, Apply & Return, verify shared asset policy and undo/redo.
3. Add motion and appearance actions, position objects on V tracks, add narration on A track.
4. Add Tap/Click on I1 at 6000ms, assign apple as correct, blocking activation, feedback and explicit Score +10 action.
5. Bind score display to project variable. Use Mapping to inspect the exact same rule. Save, reload and verify IDs, clip times, actions, initial score and pose.
6. Scrub before and after fruit appearance; no runtime score change. Play Scene from start; scene pauses exactly at 6000ms.
7. Tap wrong fruit, verify wrong feedback and retry. Tap apple, verify score 10 once, clap/narration while scene time frozen, barrier release and scene continuation.
8. Restart preview; score resets to initial. Reopen project; authored content remains intact. Export interactive package, serve and repeat the equivalent learner workflow.

### E2E-B — Story Adventure

Create forest, pond and treasure scenes. Project variables represent HasKey and PondComplete. Treasure available only after both are true. Collect key once, revisit forest, confirm reward is not duplicated. Count ducks, return, unlock treasure, navigate once after required feedback. Restart creates a fresh session. Test a missing destination in an invalid fixture, fallback behavior and automatic cycle limit. If durable checkpoint extension is enabled, restore compatible checkpoint and reject incompatible revision explicitly. No stale scene work mutates next scene.

### E2E-C — Persistence and recovery

Start revision 11 save, author revision 12 while pending, fail 12, verify durable revision and error. Retry successfully. Open another tab and attempt conflicting save; verify explicit conflict flow. Create dirty artwork draft, close/reopen with supported recovery; apply only after user decision. Export complete archive, restore as independent project, verify asset bytes and behavior. Attempt corrupted import; existing project remains untouched.

### E2E-D — Linear export

Create finite video-only scene with motion, pose and trimmed narration; export supported codec at configured dimensions and FPS. Decode output and compare representative frames/audio timing with deterministic plan. Repeat with interactive scene: unresolved path must block export; explicitly supported presentation/scripted plan produces finite output with no fabricated learner results. Cancel an export mid-job; no success state, no leaked worker, and next export works.

## 20. Cross-cutting acceptance and regression register

The following additional checks complement, rather than replace, earlier feature matrices. Each test must record status, evidence and build. All are planned requirements, not executed results.

| ID | Area | Test | Expected result |
|---|---|---|---|
| QA-001 | Static | Strict typecheck and lint | No hidden errors or blanket suppression |
| QA-002 | Build | Editor and player production entry | Both compile; player excludes editor dependencies |
| QA-003 | Layout | Scene mode at target viewport | Left rail/panel and bottom timeline; no right sidebar |
| QA-004 | Layout | Design mode with character | Isolated artboard and pose strip; no scene timeline |
| QA-005 | Layout | 1024px desktop | Essential controls reachable |
| QA-006 | UI | Advanced property sections | Collapsed by default, contextual only |
| QA-007 | UI | Keyboard numeric alternative | Same command as visual slider |
| QA-008 | UI | Unsupported capability | No enabled fake functionality |
| QA-009 | Model | Malformed discriminated union | Rejected with diagnostic |
| QA-010 | Model | Dangling object reference | Repair or block according to policy |
| QA-011 | Model | Round-trip document | Canonical IDs and relationships retained |
| QA-012 | Commands | Failed grouped command | No partial authored mutation |
| QA-013 | Commands | Undo/redo drag | One logical transaction |
| QA-014 | Commands | Editor-only selection | No authored revision |
| QA-015 | Assets | Delete referenced asset | Dependency warning; no silent broken refs |
| QA-016 | Assets | Duplicate scene | Remapped local references, shared asset IDs retained |
| QA-017 | Design | Cancel dirty draft | Original asset unchanged |
| QA-018 | Design | Apply dirty draft | Single undoable commit |
| QA-019 | Design | Shared versus detached copy | Explicit ownership and remap |
| QA-020 | Storage | Save revision race | Only confirmed revision labeled saved |
| QA-021 | Storage | Quota failure | Dirty data retained; recovery offered |
| QA-022 | Storage | Two-tab conflict | No silent overwrite |
| QA-023 | Storage | Old schema migration | Validated before atomic save |
| QA-024 | Storage | Failed import | Existing project unchanged |
| QA-025 | Storage | Reload after edits | Actual persisted revision restored |
| QA-026 | Canvas | Zoom and nested transform | Correct hit test and pointer mapping |
| QA-027 | Canvas | Lost pointer capture | Transient gesture cancelled safely |
| QA-028 | Canvas | Editor lock | No implicit learner disable |
| QA-029 | Vector | Malicious SVG | No executable content |
| QA-030 | Vector | Pathfinder subtraction | Correct operand order and undo |
| QA-031 | Vector | Tamil text | Real glyph shaping verified |
| QA-032 | Pose | Loop and pose registration | No unintended position drift |
| QA-033 | Timeline | Move clip | Local action timing preserved |
| QA-034 | Timeline | Shorten clip | Out-of-range effects retained with warning |
| QA-035 | Timeline | Extend clip | No implicit effect stretching |
| QA-036 | Timeline | Exact end boundary | Half-open lifetime respected |
| QA-037 | Motion | Bounce and Shake end | Temporary offset restored |
| QA-038 | Appearance | Highlight expiry | Base appearance restored |
| QA-039 | Audio | Trim and seek | Source offset correct |
| QA-040 | Audio | Blocked question | Timeline audio paused; feedback permitted |
| QA-041 | Audio | Stop and restart | No stale audio handles |
| QA-042 | Data | Same value assignment | No duplicate variableChanged |
| QA-043 | Data | Division by zero | Typed error, no invalid number |
| QA-044 | Rules | Guard false on one-time rule | Execution key consumed as documented |
| QA-045 | Rules | Threshold crossed after earlier false | everyEvent guarded unlock executes once |
| QA-046 | Rules | Sequence failure | Dependent work stopped, committed writes retained |
| QA-047 | Rules | Recursive event chain | Bounded diagnostic and safe recovery |
| QA-048 | Mapping | Move graph node | Layout metadata only |
| QA-049 | Interaction | Accepted input and submit order | Canonical semantic event sequence |
| QA-050 | Interaction | Double submission | One validation and reward |
| QA-051 | Interaction | Wrong answer then retry | New attempt; same activation |
| QA-052 | Interaction | Free exploration | No fabricated correctness |
| QA-053 | Interaction | Expired nonblocking activity | Cancelled; stale callback rejected |
| QA-054 | Interaction | Independent test session | No authored state changes |
| QA-055 | Playback | Large clock step | Stops at earliest blocker |
| QA-056 | Playback | Two blockers at same time | Stable queue without time advance |
| QA-057 | Playback | Global pause | Both clocks and input frozen |
| QA-058 | Playback | Scrub repeatedly | No score or navigation side effects |
| QA-059 | Playback | Scene transition | Old generation handles cancelled |
| QA-060 | Playback | Preview and player parity | Equivalent logical trace for equivalent inputs |
| QA-061 | Story | Accepted choice then expiry | Only documented reservation survives |
| QA-062 | Story | Automatic navigation cycle | Guard terminates safely |
| QA-063 | Voice | Permission denied | Capability error, not wrong answer |
| QA-064 | Voice | Late result after retry | Ignored by attempt identity |
| QA-065 | Voice | Unsupported pronunciation | No fabricated assessment score |
| QA-066 | Privacy | Restart/close voice activity | Tracks and temporary data released |
| QA-067 | Accessibility | Keyboard-only creator journey | Essential controls reachable and operable |
| QA-068 | Accessibility | Student select-and-place alternative | Same semantic result as drag |
| QA-069 | Accessibility | Correct/incorrect feedback | Not conveyed only by color |
| QA-070 | Localization | IME composition | No premature submission |
| QA-071 | Visual | Artwork across renderer contexts | Reference parity within reviewed tolerance |
| QA-072 | Performance | Repeated session lifecycle | No unbounded handle or memory growth |
| QA-073 | Performance | Stress fixture | No skipped semantic boundaries |
| QA-074 | Export | Frozen revision during edit | Output uses captured assets and data |
| QA-075 | Export | Unsupported codec | Explicit error or user-selected alternative |
| QA-076 | Export | Unresolved interactive path | Video export blocked |
| QA-077 | Export | Actual video decode | Valid dimensions, timestamps and audio |
| QA-078 | Export | Archive restore | Validated data and asset digests |
| QA-079 | Export | Interactive nested host path | Assets and player resolve |
| QA-080 | Security | Archive traversal/expansion | Rejected before unsafe extraction |
| QA-081 | Security | Injected dynamic text | Rendered as text, not code |
| QA-082 | Privacy | Published package and logs | No learner recordings or secrets |
| QA-083 | Recovery | Cancel export then retry | Resources released; new job works |
| QA-084 | Release | Mock-only capability | Cannot certify real feature |
| QA-085 | Release | Known failing critical test | Release blocked or capability explicitly disabled |

Total cross-cutting cases: 85. Individual activity and subsystem matrices remain mandatory for enabled features.

## 21. Release gates, defect severity and evidence

Proposed severity definitions:

| Severity | Examples | Gate |
|---|---|---|
| P0 Critical | Data loss, unsafe imported execution, learner privacy leak, unusable application | Block release immediately |
| P1 High | Wrong grading, duplicate reward, broken save, incorrect timeline pause, invalid output, inaccessible essential control | Block affected capability/release |
| P2 Medium | Recoverable workflow issue, visible layout regression, nonessential control failure | Fix or documented approved mitigation before release |
| P3 Low | Minor cosmetic or copy issue without semantic effect | Track and prioritize |

No P0/P1 open for a claimed supported workflow. A capability can be excluded only by explicitly disabling it and documenting limits, not by hiding a failing test. Feature-level definition of done: authoring control implemented, command validated, persistence round-trip passes, undo/redo applicable, runtime behavior correct, diagnostics actionable, relevant accessibility checked, unit/integration/browser tests pass, documentation updated. Do not mark advanced controls complete when only visual placeholders exist.

Coverage proposal: track branch coverage of pure engines; initial target 85% branch coverage for core scheduler, data, rules, validators and commands, 80% line coverage overall for eligible logic. Exclude generated types and justified platform glue only with documented rationale. Coverage is a signal, not proof; a missed critical branch fails the gate regardless of average percentage. Favor explicit invariant tests and regression reproduction. No arbitrary test-count target substitutes for functionality.

Every quality report records: build/commit, environment, exact commands, result counts (passed, failed, skipped, blocked), failed IDs and reason, screenshots/traces/output verification where relevant, untested capabilities, known limitations and next actions. Keep reports distinct from specification. A skipped suite is not passed. A manual check must be labeled manual, with steps and outcome. A proposed test is not executed evidence.

Example evidence record:

```yaml
feature: blocking-activity-preview
specification: 35-PLAYBACK-AND-PREVIEW-ENGINE.md
cases: [QA-055, QA-056, QA-060]
commit: pending
status: not-run
commands: []
evidence: []
limitations: [repository-not-audited]
```

The example is intentionally not-run. Replace with actual results after implementation.

## 22. Codex implementation protocol and definition of done

Before coding, inspect existing source tree, package scripts, lockfile, compiler, renderer, storage adapters and tests. Preserve working features; add characterization tests before refactoring existing behavior. Reconcile actual contracts with 03, 15, 16, 22 and 35. Report mismatches rather than changing the specification silently. Confirm capability dependencies and supported browser versions. No unverified dependency version pinning is required by this document.

Implementation sequence: establish static checks and deterministic factories; test schema and command ownership; add persistence and recovery tests; cover renderer/timeline/action evaluation; verify data and mapping dispatch; add common interaction contract suite; implement all activity-specific tests alongside features; verify playback integration and actual player parity; verify outputs; run accessibility, security, stress and release gates. Follow 38 for detailed implementation phasing once available. Every bug fix adds a regression test when practical. Do not postpone all tests until the end of the project.

Final checklist:

- [ ] All claimed supported features map to acceptance IDs and evidence.
- [ ] Strict typecheck, lint and production builds pass.
- [ ] Shared engine unit tests and browser integration suites pass.
- [ ] All 12 enabled activity workflows verified in real browser; provider-dependent features separately certified or disabled.
- [ ] Save/reload, undo/redo, recovery, import and revision conflict tests pass.
- [ ] Preview and published player share runtime and equivalent behavior.
- [ ] Actual export outputs are decoded/reopened/served as applicable.
- [ ] Keyboard, touch, localization and accessibility checks recorded.
- [ ] Performance measured on named reference devices; unsupported loads documented.
- [ ] Security and privacy tests pass; no leaked learner media or credentials.
- [ ] No critical unresolved defects in supported workflows.
- [ ] Mock capability limitations explicitly disclosed.
- [ ] Test evidence, commands, skipped cases and remaining limitations delivered.

Decision register: test architecture and tools are based on 01; state ownership, timing, event and activity contracts follow preceding documents. Coverage thresholds, performance budgets, browser matrix, severity gates and fixture sizes are proposed defaults introduced here. No actual repository, test execution, browser certification, performance measurements or release sign-off are included in this specification. Codex must report real results before claiming completion.
