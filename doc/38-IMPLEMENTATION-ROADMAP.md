# 38 — Canopy Studio Implementation Roadmap

**Audience:** Codex, engineers, product/design reviewers and QA.  
**Status:** Implementation plan; not an implementation status report.  
**Dependencies:** 01–37; the future master specification (00) and repository-level AGENTS.md must reconcile and index this plan.  
**Delivery model:** Incremental, dependency-driven vertical slices, with real local persistence and real runtime behavior.

## 1. Objective and authority

Build a coherent, local-first creator Studio for educational video and interactive lessons. A creator should be able to create or import artwork, compose scenes, edit the timeline, animate characters, add narration, configure an activity, reward a correct response, branch into another scene, preview the lesson and export a usable artifact. A student should experience the authored lesson without access to authoring controls or mutation of project definitions.

This roadmap expands the stages 0–10 already defined in section 22 of 02-SYSTEM-ARCHITECTURE.md. It does not replace feature-specific requirements. The phases and work-package IDs below are proposed planning units, not claims that work has started or completed. The earlier user-reported timeline/compiler/mock integration work must be verified during Phase 0; do not assume it is missing or correct without inspecting the repository. No source code repository was audited for this document.

The original approved direction remains mandatory: React + TypeScript; SCSS with BEM; reusable accessible components; mock backend/sample data with functional local persistence; exactly Scene and Design modes; video and interaction combined in Scene; a single left contextual panel, central canvas/artboard and contextual bottom timeline/pose strip. No permanent right inspector, no separate Interactive mode, no Scratch-style scripting blocks. The inspector must be visual-first, with compact controls, selectable cards, direct canvas roles and optional advanced sections instead of long generic forms. Static styling belongs in SCSS; dynamic geometry/rendering values may be passed through typed renderer parameters or the limited dynamic layout mechanisms described in 01.

The roadmap is not permission to install every library suggested in 01. Inspect existing package versions and capabilities, preserve working choices, and introduce dependencies only when a verified gap requires them. Existing compatible project models, behavior records, persistence adapters and renderers should be reused; migration must be deliberate, backed up and tested.

## 2. Delivery stages and dependency graph

| Phase | Outcome | Primary specifications | Prerequisite |
|---|---|---|---|
| 0 | Repository audit and baseline | 01, 02, 03, 37 | Repository access |
| 1 | Canonical domain, transactions, persistence | 03, 04, 10 | 0 |
| 2 | Approved UI workspace and controls | 05–09 | 0, 1 contracts |
| 3 | Scene composition and asset pipeline | 10–12 | 1, 2 |
| 4 | Timeline, compiler and basic preview | 15, 35 | 3 |
| 5 | Vector editor, isolated drafts and poses | 08, 13, 14 | 3, 4 integration contracts |
| 6 | Shared actions, motion, appearance and audio | 14, 16–19, 35 | 4, 5 |
| 7 | Data, rules and first activity vertical slice | 20–23, 35 | 6 |
| 8 | Remaining activities and Mapping | 21–22, 24–34 | 7 |
| 9 | Player, actual exports and distribution | 35–36 | 7, 8 for complete capability set |
| 10 | Hardening and release verification | 37 and all relevant docs | 1–9 |

```mermaid
flowchart TD
  P0[0 Audit] --> P1[1 Domain and persistence]
  P1 --> P2[2 Workspace and controls]
  P2 --> P3[3 Canvas and assets]
  P3 --> P4[4 Timeline and compiler]
  P4 --> P5[5 Artwork and poses]
  P5 --> P6[6 Actions and audio]
  P6 --> P7[7 First interactive lesson]
  P7 --> P8[8 Remaining activities and Mapping]
  P8 --> P9[9 Player and export]
  P9 --> P10[10 Release gates]
```

This is the integration sequence, not a prohibition on parallel preparatory work. Pure tests, shared interfaces, capability experiments and isolated components can be developed in parallel if ownership and contracts are already stable. A phase may be reported partially complete, but dependent features must not assume unverified contracts. For example, build a project-archive prototype after persistence is stable without waiting for a video encoder; do not certify interactive export before the required activity runtime is integrated.

The critical path is canonical ownership → editor commands → scene rendering → timeline compiler → action evaluation → interaction lifecycle → shared runtime → export verification. A change in an upstream contract must trigger relevant downstream tests. The roadmap uses phases 0–10 globally; local phase numbers in individual specifications describe work within those phases and must not be confused with this global numbering.

## 3. Execution rules for Codex

Work in bounded, functional increments. For every work package, read the relevant feature specification, the canonical model and architecture sections, existing repository instructions and the tests around the affected area. Identify actual paths before editing. Search for existing implementations first. Avoid unnecessary parallel engines, duplicate stores, copied property components and broad rewrites.

A normal task follows this sequence:

1. Inspect current implementation, tests and dependencies; record the baseline and observed discrepancies.
2. Define the smallest coherent slice, the affected IDs/contracts, dependencies, acceptance cases and migration requirements.
3. Establish characterization tests for existing behavior that must remain stable. Add new failing tests for the intended behavior when practical.
4. Implement pure domain/engine logic first where possible, then the command boundary, adapter and UI wiring. Maintain the real mock/local path.
5. Validate references, persistence, undo/redo, invalid input and lifecycle cleanup. Add diagnostic states rather than silently swallowing errors.
6. Run the repository's actual typecheck, lint, targeted tests and relevant production build. Exercise real browser workflows where a UI or platform capability is affected.
7. Inspect output and regression evidence, fix failures within scope, document remaining limitations and report the actual status.

A working control must execute its command and show actual state. A button that logs a message, fabricated progress, an encoder that returns a renamed text file, or a voice provider that always answers correctly is not implementation. A mock provider is acceptable for deterministic tests when explicitly labeled, and must exercise the same contract as a real provider. No mock success may be presented as production capability.

Use commit-sized changes where the environment permits. Do not discard existing uncommitted work. Do not run destructive resets or delete user projects to make tests pass. Avoid rewriting unrelated UI. If a migration is required, preserve source bytes, write a tested conversion and report unsupported or ambiguous records. When a specification conflict affects behavior, record the precise sections and proposed resolution; continue independent work without inventing a hidden compatibility rule.

## 4. Phase 0 — Repository audit and baseline

**Goal:** Determine what already works and what actually needs implementation. Do not start by scaffolding a new application over an existing one.

| Work package | Tasks | Evidence |
|---|---|---|
| P0.1 | Inventory repository, instructions, routes, build tools, package scripts, lockfile and dependencies | Actual file/path inventory |
| P0.2 | Map authored state, editor state, draft state, runtime state and media stores | Ownership diagram with actual symbols |
| P0.3 | Inspect current scene/timeline compiler, behavior records, visibility, duration helpers and player scheduler | Timing/ownership comparison |
| P0.4 | Inspect mock services, fixtures, persisted schema versions, migration and save/reload path | Storage compatibility report |
| P0.5 | Inspect existing tests, run baseline checks and record failures without hiding them | Commands and actual results |
| P0.6 | Check renderer, audio, SVG, font, speech and media capability gaps | Supported/unsupported/unknown matrix |
| P0.7 | Establish reuse and migration plan and prioritize smallest missing slice | Approved or documented decision list |

Specifically verify previously reported functionality: dynamic multitrack timeline, compiler integration, preview visibility reconstruction, objects appearing at 3 seconds, authored length surviving reload, 1024px workspace, and existing unresolved behavior around scene start, deletion references, highlights, appear transitions and chained preview timing. These are historical reports, not current verified facts. Reproduce them against actual code and fixtures. A passing prior screenshot does not certify current behavior.

Capture baseline known failures without blaming later changes. When the repository is unavailable, mark audit blocked and do not manufacture paths, installed packages or test output. Read-only audit is not a migration authorization. Establish a test fixture project independently of user-authored production data.

**Exit gate G0:** exact repository inventory, actual baseline test report, source-of-truth map, conflict register, migration plan and implementation priorities. Existing work is classified verified working, verified defective, partial, not started, unsupported or unknown; never infer completion from file presence.

## 5. Phase 1 — Canonical domain and functional persistence

**Goal:** A creator can create, edit, save, reopen and undo a project through real commands. Implement 03 and 04 as the foundation; keep feature-specific extensions explicit.

| Work package | Scope |
|---|---|
| P1.1 | Canonical model and runtime schemas, stable IDs, reference indexes and invariant validation |
| P1.2 | Project/scene CRUD and command transactions with selectors |
| P1.3 | Undo/redo, coalesced gestures, atomic compound edits and cancellation |
| P1.4 | Repository ports, deterministic memory adapter and IndexedDB adapter |
| P1.5 | Revision-aware autosave queue, dirty/saving/saved/error states and retry |
| P1.6 | Asset blob staging, immutable references, dependency checks and resource retention |
| P1.7 | Recovery snapshots, concurrency checks, migrations and safe import staging contracts |
| P1.8 | Design draft isolation, runtime session isolation and fixture seeding once |

Use existing model/store shapes where compatible. Maintain a single authored project and mutation boundary. Derived duration, indexes, selection highlights and runtime state are not duplicate authored fields. Keep media bytes out of JSON model fields and store them through resource adapters. Editor preferences are separate from project content. The memory test adapter must simulate real revision errors, not just always resolve promises. The functional local repository is required even with no backend account.

Implement core create/open/rename/duplicate/delete commands with dependency-aware validation. Prevent save races: a late save for revision N cannot mark a newer revision N+1 clean. Stage resources and commit references atomically. Handle quota errors, old schema versions, interrupted writes and missing assets. Keep a recoverable backup before migration. Do not replace saved projects with demo fixtures on each reload.

If a later feature's schema is not settled, reserve its explicit typed contract or validate representative fixtures without faking the complete editor. A model placeholder does not certify that feature. Add migrations in sequence, not one destructive reset after all activities are developed.

**Exit gate G1:** create project, create/rename scene, edit property, undo/redo, persist and reload with stable IDs; fixture not reseeded; save race and failed write tests pass; runtime changes cannot mutate authored state; history and dependency checks verified. Relevant 03/04/10 and 37 tests executed with actual evidence.

## 6. Phase 2 — Design system and approved workspace

**Goal:** Implement the actual Studio shell and reusable visual-first controls, not disconnected design mockups.

| Work package | Scope |
|---|---|
| P2.1 | SCSS tokens, typography, spacing, focus styles, icon and color primitives |
| P2.2 | Toolbar, segmented controls, swatches, sliders, visual preset cards, popovers and dialogs |
| P2.3 | Scene / Design mode switch and left navigation rail |
| P2.4 | Resizable/collapsible contextual left panel, canvas and bottom area |
| P2.5 | Shared property registry, contextual inspector and action popover shell |
| P2.6 | Responsive workspace, accessible keyboard navigation and empty/error states |

Use the approved dark design direction: workspace #14141C, panel #1C1C26, elevated #242430, border #343440, accent #8B7CF6, selection #B6A5FF, text #F2F2F5 and secondary #9B9BAA. Follow 05 for complete tokens and semantic mappings. Use the approved layout from 06–09: left navigation Scenes, Layers, Assets, Activities, Data, Properties, Mapping; single contextual panel; large scene canvas; contextual toolbar; bottom timeline; Interaction States strip only when needed. Design mode isolates selected artwork or opens a new artwork flow. No permanent right sidebar.

Build the common primitives before specialized inspectors. For example, segmented easing, color swatches and object cards should be shared; each activity registry supplies its own applicable sections and state rather than creating another full form framework. Controls should be usable with pointer and keyboard. Provide compact numeric alternatives to sliders and direct manipulation. Hide unavailable advanced options or explain why unavailable, rather than showing inert controls.

Integrate actual Phase 1 commands in the first panels: project and scene names, selection, add/delete and undo. Avoid completing all screens in mock-only state before connecting the domain. Use visual checks at 1024, 1920 and 2560 desktop widths, with provisional sizing from 05/06 rather than hardcoding a screenshot. Desktop-first does not remove accessibility requirements.

**Exit gate G2:** Scene and Design switch correctly, selection/context panels respond, resize/collapse works, no permanent right inspector or third mode, real commands update state and persist, keyboard/focus behavior tested, no clipped essential controls at supported desktop sizes.

## 7. Phase 3 — Canvas, scene composition and assets

**Goal:** A creator builds an actual scene from reusable assets, with precise editing and preserved artwork fidelity.

| Work package | Scope |
|---|---|
| P3.1 | Renderer feasibility spike: vector fidelity, transforms, masks, text including Tamil |
| P3.2 | Scene canvas, coordinate transforms, hit testing, viewport pan/zoom and selection |
| P3.3 | Move/resize/rotate/flip, multi-select, grouping and layer order |
| P3.4 | Scene CRUD, backdrop, reorder, duplicate and reference repair |
| P3.5 | Asset library, safe import, previews, reuse and dependency-aware deletion |
| P3.6 | Object property editing through the shared inspector |
| P3.7 | Geometry, gesture history, persistence and render parity tests |

Choose renderer only after the spike. The PixiJS scene candidate and SVG/Paper.js design candidates are inherited from 01; no requirement to add all libraries if the current renderer already meets requirements. Validate gradients, masks, nested transforms, paths, text shaping and transparency. Use explicit supported raster fallback where necessary and preserve original source artwork. Never interpret uploaded SVG scripts or remote executable content. Keep canonical artwork and object geometry independent of renderer-specific objects.

Implement normalized or canonical coordinate conventions defined by 03/11. Ensure direct manipulation and numeric controls agree. Selection overlays, editor guides, hidden/locked tracks and handles must not appear in student rendering. Distinguish editor lock from authored learner input disable; do not conflate hidden layer editing affordance with runtime visibility. Use one stable object ID per instance and independent instance transforms. Reuse shared asset references without accidentally mutating every instance.

Golden browser slice: create scene, import or select a hen and three fruits, add background, position objects, group/ungroup where supported, duplicate one fruit and reorder layers, save, reload, undo/redo. Verify actual rendered pixels/geometry, not only store values. Delete a referenced object only through explicit repair/confirmation rules. Check pointer cancellation and transformed hit areas.

**Exit gate G3:** real canvas composition and asset reuse; valid transforms and selection; save/reload fidelity; import safety; dependency-safe deletion; known renderer limitations recorded; artwork editing and timeline can consume the same models.

## 8. Phase 4 — Timeline, compiler and basic preview

**Goal:** Create one authoritative authored time model and a deterministic visual preview.

| Work package | Scope |
|---|---|
| P4.1 | Characterize existing duration helpers, behavior scheduling and old track records |
| P4.2 | Canonical integer-millisecond ranges and pure shared duration/compiler |
| P4.3 | Dynamic V/I/A track UI, headers and object lifetime clips |
| P4.4 | Clip move/resize, playhead, snapping and zoom, command/undo integration |
| P4.5 | Object-local timeline, breadcrumbs, mini timeline and local effect slots |
| P4.6 | Pure visual reconstruction and basic transport using shared evaluator |
| P4.7 | Migration, boundary, duration and visibility regression tests |

Follow 15: scene timeline contains object lifetime clips, interaction clips and audio clips; backdrop is scene-level. Motion effects do not become independent scene-level clips. Object timeline displays local action/effect timing within the selected object lifetime. Moving an object clip preserves its local timing; shortening warns about out-of-range effects without silent deletion; extending does not automatically stretch effects. Define zero-duration instant events separately from half-open duration intervals. Use the same duration calculation for timeline ruler, preview and player. Track visibility/lock editing controls have explicit policies distinct from playback visibility.

Audit legacy behavior records and current compiler before migration. Convert legacy scene-level motion to local time only with a verified owner and start offset. Preserve ambiguous records and backup; report invalid ranges. Merge legacy Glide into Move with verified easing, not a guessed curve. Keep existing working timeline features instead of rewriting simply to fit new UI.

Integrate the shared renderer with a pure evaluator. Seeking must reconstruct visibility and transforms from the authored snapshot without triggering learner rewards, navigation, microphone or unrelated side effects. Use fake clocks in unit tests and actual preview frames in browser tests. Build baseline scheduler boundaries now; full activity barriers, event execution and audio integration mature in 6/7/8. Do not call the entire playback engine complete in Phase 4.

**Exit gate G4:** apples appear at authored 3 seconds; preview, scrub and ruler agree on lifetime and duration; clip edits survive reload; local timeline behavior verified; boundary tests pass; legacy migration validated; working transport and baseline pure preview, with deferred action/activity/media capabilities clearly identified.

## 9. Phase 5 — Design Mode, vector artwork and character poses

**Goal:** Create and edit reusable artwork independently of scene behavior, with explicit Apply and Cancel.

| Work package | Scope |
|---|---|
| P5.1 | Isolated Design draft and asset/instance selection entry flow |
| P5.2 | Artwork canvas, layers, selection and vector shape/text tools |
| P5.3 | Path/node/pen/brush editing, fill, stroke, gradient and geometry tools |
| P5.4 | Grouping, supported masks and destructive Pathfinder operations with draft undo |
| P5.5 | Safe SVG import and fidelity/round-trip fixtures |
| P5.6 | Character poses, stable registration anchor and pose sequence creation |
| P5.7 | Apply shared asset or detach copy, dependency remapping, Cancel and recovery |

Implement 08/13/14. The design workspace has its own artboard, advanced artwork tools, Layers/Properties/Colors/Artboard/Poses contextual sections and bottom pose strip for characters. It must not display scene timeline, activity Mapping, audio tracks or scene data editor. No asset-list duplication in the artwork editing workspace; selected asset context and explicit create-new entry are enough. A character's poses are reusable artwork states, not independent scene instances. A pose sequence references stable pose IDs and has no duplicate editable duration field; timeline assignment controls time.

Keep draft changes isolated until Apply. Shared-asset Apply updates intended shared references; detach copy creates new asset IDs and remaps only the selected scope. Warn about affected uses and missing references. Cancel leaves committed project unchanged; one Apply transaction is undoable. If switching between dirty pose drafts is not supported, ask for explicit commit/discard rather than silently losing changes. Artboard resize across poses must preserve registration or require explicit all-poses operation.

Implement tools as incremental usable packages: basic geometry and text first, path editing and styling next, more advanced vector operations only when renderer/import compatibility is demonstrated. Do not mark all Illustrator-like features complete from icon presence. Preserve masks, gradients and text when supported; diagnose unsupported SVG. Rigging/skeletal animation remains an explicit later capability, not implied by pose animation.

**Exit gate G5:** create a character with at least two poses, edit artwork in isolation, Cancel without mutation, Apply as a single undoable command, reuse asset in two scenes, verify shared versus detached behavior, pose registration and save/reload. All enabled tools execute real operations; unsupported operations are not advertised.

## 10. Phase 6 — Shared actions, motion, appearance, animation and audio

**Goal:** A real authored scene plays scheduled effects, poses and narration deterministically, and the same action definitions can later execute in response to activity events.

| Work package | Scope | Primary spec |
|---|---|---|
| P6.1 | Typed action registry, target resolution, parameter validation and action editor | 16 |
| P6.2 | Move, Rotate, Bounce, Shake, Scale, Flip, Return to Position and Move Along Path | 17 |
| P6.3 | Show, Hide, Highlight, Change Color, Opacity, Image, Pose and Text | 18 |
| P6.4 | Character animation from pose sequences and local timing | 14, 15 |
| P6.5 | Audio assets, timeline clips, trims, volume, fades, waveform and playback adapters | 19 |
| P6.6 | Deterministic visual sampling, overlap policies, held results and temporary offsets | 16–18 |
| P6.7 | Scene and feedback clock integration; event action execution primitives | 16, 19, 35 |

Implement scheduled effects using one action definition/registry, one timeline compiler and a pure evaluator. Move supports linear and eased interpolation; Glide is not a second competing movement engine. Keep base position separate from temporary bounce/shake offsets. Rotate direction, angle and interpolation must follow the authored contract. Return to Position requires an explicit reference defined by the action model. Path motion consumes canonical path geometry. Keyframes and advanced variants require schema support and may be gated separately. Do not mutate the authored object while evaluating an animation frame.

Appearance actions update runtime visual state. Show/Hide and other persistent changes retain their intended final values; Highlight is temporary unless an explicit supported policy says otherwise. Changing a pose does not duplicate or edit the asset. Respect action ordering, target lifetime and overlap/hold semantics. Render the same state at the same scene timestamp in scrub, preview and offline render for scheduled visual effects.

Audio uses A tracks and source trims. The clip lifetime does not imply playback-rate stretching. Timeline audio and event audio have distinct scheduling contexts but reuse the audio adapter. Implement Play Sound, Stop Sound, Play Voice, Mute, Unmute and Change Volume according to 19. Generated narration is an asset created through an explicit capability, not generated again while playing a lesson. Waveforms and decoded media are derived caches. Audio playback must be verified with actual media; a progressing waveform is not proof of audible synchronized playback.

The shared action dispatcher must support finite action handles, cancellation and deterministic ordered commits. Event integration in Phase 7 must reuse it. A scene-generation change cancels stale asynchronous work. The scene clock freezes for activity barriers; feedback clock can continue running. Explicit global Pause freezes both. Do not advance clocks based on frame count or on completion callbacks alone.

**Exit gate G6:** hen moves, rotates, changes pose and speaks; apples appear at intended boundaries; scheduled effects can be scrubbed both directions; local timing remains correct after moving clips; narration starts at correct source offset; audio pause/resume and resource disposal pass; event-capable action execution is unit-tested without duplicating scheduled definitions. Remaining unsupported action variants are identified by registry/capability diagnostics.

## 11. Phase 7 — First complete interactive lesson

**Goal:** Deliver a working, persisted Tap/Click lesson from authoring to student response, scoring, feedback and scene continuation. This is the first integration milestone proving the product is more than an animation editor.

| Work package | Scope |
|---|---|
| P7.1 | Number/Text/Boolean variables, typed lists, timers, bindings and scoped reset policies |
| P7.2 | Conditions, typed operands, deterministic data mutations and dynamic displays |
| P7.3 | Canonical event rules, action groups, admission keys, priority and cancellation |
| P7.4 | Shared activity registry, normalized input, validation lifecycle and completion barriers |
| P7.5 | Tap/Click baseline scenarios, visual role assignment and contextual properties |
| P7.6 | Interaction States projection, shared Add Action and compact rule editing |
| P7.7 | Isolated Test Interaction and Play Scene/Project integration |
| P7.8 | Golden lesson, save/reload, reward and timeline regression tests |

Implement pure data commands and condition evaluation before the rule graph. Use the exact canonical rule and action contracts from 03/16/20/21. A Number Score variable is independent of built-in correct count; award points only through explicit Data Actions. Dynamic displays bind to the actual variable, not a second display-only score. Typed operands are checked; no arbitrary JavaScript expressions, implicit coercion or hidden mutation. Lists and timers have explicit reset and clock scopes.

The event dispatcher must deduplicate events and reserve execution keys before evaluating guards, as defined in 16. Retry creates a new attempt within the same activation; scene revisit creates a new generation and activation. Once-per-session admission is consumed even if the guard is false. For a threshold bonus, use everyEvent with `Score >= 50 AND BonusUnlocked = false` and set the flag true before showing the reward. Do not implement an incompatible first-true interpretation without a new explicit policy. Include the false-guard regression test from 21.

Activity lifecycle ownership belongs to the shared Interaction Engine: inactive, active, validating, feedback, completed, cancelled. The scheduler owns time and barriers, not grading. The activity handler owns specialized response reduction and validation, not global score or navigation. Accept one semantic input through eligibility and pointer/keyboard routing; suppress stale or duplicate submissions. Correct/incorrect/partial/ungraded outcomes are distinct from completion. Retry/reset are commands with explicit scope, not uncontrolled direct store writes. Preserve the selected activity's state contract and distinguish authoring selections from learner selections.

### Reference vertical slice — The Number Workshop

1. Create a project with two scenes. Add a hen, three fruit objects, instruction text, a trophy and a Score display bound to a project Number variable initialized to zero.
2. At 0 seconds, the hen starts an authored introduction. At 3 seconds, fruits become visible. At 6 seconds, a blocking Tap/Click activity becomes active. The prompt asks the learner to tap the apple.
3. Assign the apple as correct and the other fruits as incorrect via direct canvas role selection. Use the same contextual property controls as later activities.
4. Configure Before, Correct, Incorrect, Hint and Completed states as projections of canonical rules. On incorrect response, play an encouraging voice clip and allow retry. On correct response, increase Score by 10, highlight the apple and play a finite clap animation or sound. Use a once-per-activation reward rule when one reward is intended for the complete activation.
5. Start Play Project. Observe the scene clock stop at 6 seconds, while feedback time continues. Tap a wrong fruit, retry, then tap the apple. Observe actual response and score state. Deliver required feedback, release the barrier and continue the scene. An intentional continuation can navigate to the second scene.
6. Deliver duplicate taps and duplicate validation callbacks; verify Score remains 10. Restart preview and verify Score begins at zero. Edit authored properties, undo and redo, save and reload. Verify the same behavior and stable rule/action IDs.
7. Scrub across 6 seconds in the editor; verify visual reconstruction does not increment score or navigate. Switch to Design and back; verify the project and authored scene remain valid.

The fixture uses actual local assets or explicitly identified deterministic fixtures, not prerecorded UI animation. The normal feedback clock may keep progressing while the learner thinks; the authored scene duration does not expand because a learner spent time answering. Test failures, retries, unavailable audio and cancellation as well as the happy path.

**Exit gate G7:** the entire vertical slice passes through real UI, actual commands, persistence, compiler, event/data dispatcher, shared runtime and feedback. The score display shows the actual variable; no duplicate reward; clock pauses/resumes at the exact activation boundary; old generation callbacks are ignored; test sessions never overwrite authored state. This gate must pass before scaling activity implementations.

## 12. Phase 8 — Remaining activities and visual Mapping

**Goal:** Extend the shared engine to all twelve activities while keeping exactly one lifecycle, rule dispatcher, authoring property system and runtime. Tap/Click was the first activity in Phase 7; implement the other eleven as kind-specific handlers, not separate applications.

| Work package | Activity | Source | Core proof |
|---|---|---|---|
| P8.1 | Multiple Choice | 24 | Stable IDs, exact-set validation after shuffle, ungraded poll |
| P8.2 | Drag & Drop | 25 | Correct placement, capacities, snap, provisional/validated distinction |
| P8.3 | Match Pairs | 26 | Correct connections, removal, locking and shared relationships |
| P8.4 | Arrange Order | 27 | Stable sequence, insert/swap, fixed position and lock semantics where supported |
| P8.5 | Fill Blanks | 28 | Accepted answers, Unicode/IME, numeric validation and word bank |
| P8.6 | Counting | 29 | Unique object contributions, target count, counter binding |
| P8.7 | Drawing/Tracing | 30 | Reference geometry, independent coverage and accuracy |
| P8.8 | Coloring | 31 | Region assignment, palette, runtime-only fill overrides |
| P8.9 | Voice Answer | 32 | Permission, recognition adapter, cancellation and text fallback |
| P8.10 | Puzzle | 33 | Stable piece identities, position and angular tolerances |
| P8.11 | Interactive Story | 34 | Conditional choices, destination IDs, navigation reservation |
| P8.12 | Visual Mapping | 21 | Canonical rule projection, command-based edits and layout persistence |
| P8.13 | Cross-activity integration | 22, 35, 37 | Shared lifecycle, barriers, data, accessibility and parity |

Each activity work package includes authored configuration/schema validation, a runtime response reducer/validator, an inspector registration, canvas role assignment and learner overlay, semantic input, interaction-state projection, save/reload and undo, plus unit/component/browser tests. The common lifecycle remains in 22; do not add an activity-specific score store or independent timeline. Use the same feedback action editor and canonical rule IDs across activities. Where an advanced property lacks a model field or runtime contract, implement a compatible extension with migration and tests or disable the control explicitly.

### Suggested implementation batches

**Batch A — Selection and text:** Multiple Choice, Fill Blanks and Counting build on selection, validation, text/number input and data integration. Make word-bank state and accepted-answer normalization reusable where appropriate. No duplicate count increments when the same learner input is delivered twice.

**Batch B — Spatial interaction:** Drag & Drop, Match Pairs and Arrange Order share pointer capture, semantic input, keyboard alternatives, role assignment, transformed hit geometry and cancellation. A common gesture foundation does not imply identical grading: placement capacities, pair requirements and sequence comparison remain separate typed handlers. Build puzzle after the placement/rotation primitives are verified.

**Batch C — Artwork interaction:** Drawing/Tracing and Coloring depend on Design geometry, scene rendering and runtime overlays. Tracing metrics compare actual centerlines independent of brush width; coverage and accuracy are separate. Coloring modifies region fills only in runtime state. Raster flood fill, advanced masks and automatic jigsaw generation require explicit capability proof and should not block vector-region and manually authored puzzle baselines.

**Batch D — Provider and routing:** Voice Answer requires intentional microphone activation, provider capability checks, timeout, cancellation and fallback; never turn microphone permission errors into wrong answers. Recognition confidence is not pronunciation accuracy. Pronunciation assessment needs a separate supported provider; mocks do not certify it. Interactive Story reuses existing scene IDs, conditions, data and scheduler navigation. Preserve explicit choice routing, bounded automatic transitions, and correct handling of committed choices whose feedback is still pending. Session remembered choices are distinct from optional durable learner checkpoints.

### Mapping implementation

The compact Mapping panel and full graph use the same authored rules as Interaction States. Expanded graph may occupy the main canvas; it is not a third mode. Node positions and viewport are metadata. Semantic connections edit canonical triggers, conditions and ordered action groups via commands. Moving nodes does not change behavior. No arbitrary graph interpreter or duplicate activity feedback representation. Offer an accessible list/structured editing alternative to graph gestures. Ensure deleting or duplicating rules handles owned action references correctly. Debug trace is read-only and must not store raw children's voice or text unnecessarily.

Build graph projection and command tests early, but certify the full Mapping surface only after canonical rule/data integration is stable. A graph can be visually correct while execution is wrong; verify exact rule/action IDs across Properties, Mapping, persistence and runtime.

**Exit gate G8:** all twelve enabled baseline activity workflows verified in browser, each with valid authoring, actual learner input, validation/completion, feedback, score where configured, persistence, retry/reset and appropriate playback integration. Mapping and Properties edit identical canonical rules. Provider-dependent or proposed advanced functionality is explicitly supported with evidence or disabled with diagnostics; no inert advanced controls count as completion.

## 13. Phase 9 — Published player, export and distribution

**Goal:** Deliver usable artifacts, not only an Export dialog. Reuse the same runtime and deterministic evaluation contracts as Studio Preview.

| Work package | Scope |
|---|---|
| P9.1 | Complete shared scheduler, transport, scene navigation and resource lifecycle per 35 |
| P9.2 | Separate production player entry, no authoring UI, runtime parity fixtures |
| P9.3 | Export coordinator, immutable revision snapshot, dependency resolution and preflight |
| P9.4 | Editable project archive, validated import, migrations and atomic restore |
| P9.5 | SVG/PNG artwork export and fidelity tests |
| P9.6 | Interactive HTML/ZIP packaging, static-host smoke tests and capability declarations |
| P9.7 | Linear video frame plan, audio mix, supported encoder/muxer and output verification |
| P9.8 | Explicit interactive video resolution, bounded scripted demonstration where supported |
| P9.9 | Export progress, cancel, failure recovery, delivery documentation and privacy checks |

Follow 36 delivery phases A–G within this global phase. Editable project backup and artwork export can be developed earlier as independent slices after their dependencies are stable. A project archive preserves authored assets and definitions; it excludes learner responses and raw voice recordings by default. The proposed `.canopy` format and manifest require schema/version verification. Import validates paths, sizes, types, references and integrity before committing; malformed or incompatible archives do not partially overwrite the project.

Interactive packages contain the shared production runtime, compiled project data and necessary assets, and run on a compatible static host. Validate by serving the actual package in a clean environment. Do not assume opening an arbitrary file URL works. No public hosting URL is created unless a real configured deployment succeeds. Voice capability and offline limitations must be declared. Cloud publishing, LMS interoperability, identity management and durable learner progress are not implied by a ZIP export.

Video export is linear: MP4/WebM cannot carry interactive buttons or branching. Require an explicitly resolved path: presentation-only with deliberate omissions/destinations, or an authored finite demonstration with specified responses and waiting durations. Reject unresolved interactive branches and unbounded loops. Use a deterministic frame plan, canonical scene sampling and corresponding audio mix. Verify supported codecs and containers with a real capability probe. An unsupported MP4 encoder cannot be replaced by a WebM blob renamed `.mp4`. Decode and inspect actual video duration, frames and audio; verify image dimensions/transparency for artwork; reopen editable archives and execute interactive packages.

Progress reflects actual export stages. Cancellation releases pinned revisions, workers, frames, buffers and media resources; incomplete artifacts are not offered as successful files. Export must not mutate project definitions or learner session state. Preserve current editor revision even if the creator continues editing during export.

**Exit gate G9:** verified editable project round-trip, real SVG/PNG outputs, hosted interactive package parity, actual supported video output with validated path, audio and frame synchronization, honest capability reporting, cancellation and resource cleanup. Unsupported output formats are gated, not falsely advertised. All supported artifacts meet 36 and 37 checks.

## 14. Phase 10 — Hardening and release quality

**Goal:** Certify only the product capabilities actually delivered and verified. Quality work starts in Phase 0 and continues at each gate; this phase integrates cross-cutting hardening rather than postponing testing until the end.

| Work package | Scope |
|---|---|
| P10.1 | Cross-module regression suites and production build |
| P10.2 | Accessibility: keyboard, focus, touch, screen reader alternatives and reduced motion |
| P10.3 | Localization: Tamil, Unicode, IME, fonts and responsive text |
| P10.4 | Performance: named reference devices, large fixture, frame and input timing |
| P10.5 | Resource stress: scene changes, repeated preview, media and worker disposal |
| P10.6 | Security: unsafe SVG, archive paths, resource caps and sensitive learner data |
| P10.7 | Compatibility and real output validation on declared browser/device matrix |
| P10.8 | Defect triage, documentation and release evidence |

Follow 37 severity policy: P0 critical (data loss, executable import, privacy leak, unusable app) blocks release; P1 high (wrong grading, duplicate rewards, broken save, invalid export, essential accessibility failure) blocks the affected capability/release. P2 requires a fix or explicitly accepted mitigation; P3 tracked. A failed critical invariant cannot be excused by a high coverage percentage. Proposed performance and coverage budgets are targets, not measurements. Record actual hardware, browser versions, fixture size and measurement methodology before reporting results.

Measure canvas responsiveness, timeline seek, warm load, interaction feedback and memory across repeated lifecycle cycles. Optimize measured bottlenecks with selectors, derived caches, workers or virtualization without sacrificing deterministic execution or validation. Confirm that renderer overlays, selection outlines, debug logs and private learner responses are not exported into unintended outputs. Verify safe import and storage recovery in negative tests.

**Exit gate G10:** required release suites pass; supported capability matrix and actual evidence recorded; no unresolved P0/P1 for claimed workflows; actual artifacts verified; accessibility and compatibility checks recorded; limitations and approved mitigations disclosed. Only then mark release ready. A roadmap document itself cannot establish this gate.

## 15. Milestones and delivery slices

The milestones below are proposed review points. They are not calendar estimates or guaranteed delivery dates. Estimate effort only after the Phase 0 audit exposes actual missing features, migration risk, test infrastructure and provider compatibility. Do not assign completion percentages based on documentation count or the number of screens rendered.

| Milestone | Gates | Demonstrable outcome |
|---|---|---|
| M1 — Foundation | G0–G2 | Functional local project editing and approved workspace |
| M2 — Scene Authoring | G3–G4 | Real scene composition, asset reuse and timeline preview |
| M3 — Creative Tools | G5–G6 | Artwork, poses, effects, animations and audio |
| M4 — First Interactive Lesson | G7 | Complete authored lesson with scoring and feedback |
| M5 — Activity Studio | G8 | All twelve activity baselines and canonical Mapping |
| M6 — Delivery | G9 | Verified project, artwork, video and interactive outputs within declared capabilities |
| M7 — Release | G10 | Quality gates, release evidence and documented limitations |

Every milestone must be demonstrable from a reproducible fixture, preferably also from a newly created project. Reuse a single golden project across milestones while keeping dedicated fixtures for boundary cases. Do not allow improvements to one demo to hide failures in another workflow. A milestone report should list supported, partial and unsupported features separately. If a core capability is blocked, isolate and identify the blocking work package; continue only independent work. Do not label a milestone complete just because an alternative demo avoids the failure.

### Priority tiers

- Baseline: required local-first editor, core artwork/pose composition, canonical timeline and actions, shared activities, actual persistence, preview and supported export types. Implement all baseline behavior with tests.
- Extended: advanced capabilities that require new typed schema or providers, such as irregular jigsaw generation, raster flood fill, pronunciation assessment, advanced keyframes, durable learner checkpoints and alternative story routing. Explicitly define dependency and acceptance gates before enabling.
- Outside local baseline: collaboration, cloud accounts/sync, hosted publishing service, LMS interoperability, arbitrary external code execution, universal codec/device support and full professional rigging. These require product decisions and new scope, not assumptions.

This tier distinction does not remove any established requirement. If a feature-specific document calls a capability mandatory, resolve the dependency or report it blocked, rather than reclassifying it silently. Feature-specific proposed extensions remain proposed until accepted and implemented.

## 16. Cross-document dependency and ownership register

Use the following index to select relevant specifications. File names and phase scopes are stable navigation aids. The source documents remain authoritative for their own detailed contracts.

| Specification | Global phase | Main ownership |
|---|---|---|
| 01-TECH-STACK.md | 0–10 | Technology constraints and dependency evaluation |
| 02-SYSTEM-ARCHITECTURE.md | 0–10 | System boundaries and integration order |
| 03-DATA-MODELS.md | 1–9 | Canonical model contracts and schemas |
| 04-STATE-AND-PERSISTENCE.md | 1–10 | Commands, state ownership, storage and history |
| 05-DESIGN-SYSTEM.md | 2–10 | Tokens, components and accessibility patterns |
| 06-STUDIO-WORKSPACE-UI.md | 2–10 | Workspace shell and panel layout |
| 07-SCENE-MODE-UI.md | 2–8 | Scene authoring composition |
| 08-DESIGN-MODE-UI.md | 2, 5 | Isolated artwork workspace |
| 09-PROPERTY-PANEL-SYSTEM.md | 2–8 | Registry and contextual visual controls |
| 10-PROJECT-SCENE-MANAGEMENT.md | 1, 3 | Project/scene lifecycle and dependencies |
| 11-CANVAS-AND-OBJECT-EDITING.md | 3–8 | Object geometry, transforms and gestures |
| 12-ASSET-LIBRARY.md | 3, 5–6 | Reusable assets, import and resource handling |
| 13-VECTOR-ARTWORK-EDITOR.md | 5 | Vector authoring and drafts |
| 14-CHARACTER-POSE-ANIMATION.md | 5–6 | Pose/animation definitions and assignment |
| 15-TIMELINE-SYSTEM.md | 4–9 | Canonical timing and timeline views |
| 16-SHARED-ACTION-ENGINE.md | 6–9 | Action registry, execution and event admission |
| 17-MOTION-ACTIONS.md | 6 | Motion evaluation and controls |
| 18-APPEARANCE-ACTIONS.md | 6 | Appearance evaluation and controls |
| 19-AUDIO-AND-NARRATION.md | 6, 9 | Audio and narration scheduling/adapters |
| 20-DATA-VARIABLES-CONDITIONS.md | 7–9 | Typed data, bindings, conditions and mutation |
| 21-MAPPING-AND-EVENTS.md | 7–8 | Rule editing, event contracts and graph projection |
| 22-INTERACTION-ENGINE.md | 7–9 | Common activity lifecycle and input |
| 23-ACTIVITY-TAP-CLICK.md | 7 | First activity and scenario configuration |
| 24-ACTIVITY-MULTIPLE-CHOICE.md | 8 | Choice handler |
| 25-ACTIVITY-DRAG-DROP.md | 8 | Placement handler |
| 26-ACTIVITY-MATCH-PAIRS.md | 8 | Connection handler |
| 27-ACTIVITY-ARRANGE-ORDER.md | 8 | Sequence handler |
| 28-ACTIVITY-FILL-BLANKS.md | 8 | Text and word-bank handler |
| 29-ACTIVITY-COUNTING.md | 8 | Quantity handler |
| 30-ACTIVITY-DRAWING-TRACING.md | 8 | Drawing and path metrics |
| 31-ACTIVITY-COLORING.md | 8 | Region fill handler |
| 32-ACTIVITY-VOICE-ANSWER.md | 8 | Speech capability and response handler |
| 33-ACTIVITY-PUZZLE.md | 8 | Piece pose validation |
| 34-ACTIVITY-INTERACTIVE-STORY.md | 8 | Choice routing and story state |
| 35-PLAYBACK-AND-PREVIEW-ENGINE.md | 4, 6–9 | Shared compiler/session/scheduler/transport |
| 36-EXPORT-AND-PUBLISHING.md | 9 | Artifact formats, preflight and verification |
| 37-TESTING-AND-QUALITY.md | 0–10 | Test strategy, release gates and evidence |
| 38-IMPLEMENTATION-ROADMAP.md | 0–10 | Implementation sequence, dependencies and phase gates |
| 00-MASTER-SPECIFICATION.md (pending) | 0–10 | Consolidated product decisions and specification index |
| AGENTS.md (pending) | 0–10 | Repository-level instructions for Codex |

Do not treat the pending documents as already created. When available, check their contents and reconcile any newly documented decisions with this plan. Keep AGENTS.md concise and persistent, referring to detailed specifications instead of copying all contracts into the root instructions. The master should provide an authoritative index and explicit reconciliation of conflicts, not silently redefine canonical feature behavior.

## 17. Contract decisions and risk register

Resolve these before the dependent work package reaches its gate. The exact implementation can be adapted to the audited repository, provided the approved behavior and invariants remain intact.

| Decision/risk | Impact | Owner / required evidence |
|---|---|---|
| Existing behavior schema differs from canonical model | Data loss, timing drift | P0/P1/P4: mapping, migration fixtures, backup |
| More than one duration calculation | Timeline/player mismatch | P4: shared compiler and equality tests |
| SVG renderer lacks feature fidelity | Wrong art or hit geometry | P3/P5: spike, documented fallback and preserved source |
| Dirty Design drafts across poses | Lost artwork edits | P5: explicit draft policy and undo tests |
| Overlapping scheduled and event actions | Non-deterministic output | P6/P7: priority/channel/hold tests per 16 |
| False guard consumes once key | Missing threshold reward | P7: follow 16/21 Boolean guard clarification |
| Activity and clock ownership overlap | Deadlock, incorrect resume | P7/P8: barrier, retry and cancellation tests |
| Multiple active blocking activities | Ambiguous input and resume | P7: implement 22/35 arbitration policy and diagnostics |
| Text/numeric normalization differs by locale | Wrong grading | P8: Unicode/IME and exact numeric fixtures |
| Pointer hit testing differs between overlays and renderer | Wrong target selection | P3/P8: transformed geometry and keyboard equivalent |
| Microphone/provider unavailable | Unusable voice activity | P8: capability probe, fallback, no wrong-answer penalty |
| Speech confidence treated as pronunciation score | Misleading assessment | P8: separate capability and truthful output |
| Old callback arrives after scene transition | Duplicate reward/navigation | P6–P9: generation and attempt cancellation tests |
| Story loop or pending navigation | Infinite auto-transition or lost choice | P8/P9: reservation, finite guards and intentional revisit tests |
| Export codec unavailable | Invalid file or false success | P9: actual encode/decode and format validation |
| Interactive package depends on missing network asset | Broken lesson | P9: dependency preflight and clean-host tests |
| Sensitive data copied to debug/export | Privacy leak | P8–P10: default exclusions and disposal tests |
| Multi-tab storage conflict | Last-write data loss | P1/P10: revision-aware writer and recovery fixtures |

Some details are inherited proposed engineering policies: autosave interval and budgets, clock tie ordering, causal limits, interaction retry policies, capability matrices, performance targets, archive caps and profile defaults. Record the accepted values and actual tests as implementation proceeds. Do not make unsupported claims about current library/browser capabilities from this specification. A compatibility check is required in the real target environment.

### Specific reconciliation rules

- The timeline owns timing; an inspector can edit a timeline range through a command but must not create another duration field.
- Motion/appearance/pose actions belong to object-local timing in the timeline, while event-linked feedback uses the action registry and scheduler. No duplicate action store is needed.
- Scene preview, Test Interaction and published player use the same engine with different context policies, not duplicated validation rules.
- Correctness and completion are distinct. An ungraded exploration can complete without a correct result; a correct partial step may not finish an activity.
- Advanced role/configuration properties from individual activity specs are not automatically present in 03. Introduce explicit schema changes and migrate before exposing them.
- Test and published sessions do not save runtime changes into the authored project. Optional learner progress is its own storage scope and must be explicitly designed.
- User-approved workspace direction supersedes old right-inspector mockups. Preserve underlying feature semantics while adopting the left contextual panel.

## 18. Test strategy at every phase

Follow 37 rather than inventing an independent quality standard. Each work package must declare applicable test IDs from its feature spec and cross-cutting QA register, expected behavior, fixtures, test level and actual result. A proposed test case is not an executed test. If a test is skipped or unavailable, show the reason and affected capability.

| Gate | Minimum evidence focus |
|---|---|
| G0 | Actual baseline commands, existing failures, ownership map |
| G1 | Pure model/command tests, repository integration, browser reload |
| G2 | Component accessibility and responsive browser smoke test |
| G3 | Geometry/hit-test units, SVG safety, real rendered scene |
| G4 | Deterministic time boundaries, scrub parity, migration and clip editing |
| G5 | Draft isolation, asset remap and artwork/pose fidelity |
| G6 | Action sample/overlap tests, actual media playback and cancellation |
| G7 | Complete interactive golden workflow and duplicate reward regression |
| G8 | All activity-specific contract and browser suites, Mapping parity |
| G9 | Actual file verification, clean-host package and preview/player parity |
| G10 | Full declared matrix, security, performance, accessibility and evidence |

Keep fast pure tests separate from expensive browser/platform tests. Use injected clocks and deterministic random seeds; avoid time-dependent flaky sleeps. Browser tests should wait for explicit observable state and reproduce real input paths. For example, a mocked speech result verifies controller behavior, not actual recognition quality. Use provider-specific manual or automated certification when available and report it separately. Export tests must inspect artifacts rather than trust job status.

Proposed CI shape: install from the existing lockfile; typecheck, lint and unit tests; integration tests; production build; targeted browser tests; full regression and export verification before release. Discover actual scripts in the repository, not a guessed set of command names. If scripts are absent, add compatible scripts with the implementation and report the change. Keep screenshots, traces, test summaries and artifact checks associated with the relevant commit/build. A test suite with no tests collected is not a pass.

## 19. Work-package status and evidence records

Use a lightweight tracked implementation status document or issue register. This is a proposed project-management artifact, separate from canonical authored lesson data. Do not expose implementation status inside the student-facing UI.

Allowed statuses:

| Status | Meaning |
|---|---|
| not-started | No verified work delivered |
| in-progress | Changes underway; gate not satisfied |
| blocked | A named dependency or evidence requirement is unavailable |
| partial | Some scoped behavior verified, missing cases documented |
| implemented-unverified | Code exists but required verification incomplete |
| verified | Required scope and evidence pass |
| unsupported | Capability unavailable or intentionally excluded with explanation |

A parent phase becomes verified only when required work packages and its integration gate pass. Do not count unsupported as verified. For a declared release scope, an excluded optional capability can be tracked separately; a required unsupported feature blocks full-scope release. Distinguish documentation completion from implementation completion.

Example record (illustrative, no test was run):

```yaml
workPackage: P7.8
phase: 7
status: not-started
specifications:
  - 22-INTERACTION-ENGINE.md
  - 23-ACTIVITY-TAP-CLICK.md
  - 35-PLAYBACK-AND-PREVIEW-ENGINE.md
  - 37-TESTING-AND-QUALITY.md
requires: [P7.1, P7.2, P7.3, P7.4, P7.5, P7.6, P7.7]
acceptance:
  - correct answer updates actual Score once
  - wrong response permits retry without reward
  - scene clock resumes after required feedback
  - save and reload preserves authored configuration
commit: null
commands: []
passed: []
failed: []
blocked: [repository-audit-pending]
evidence: []
remaining: [execute-browser-golden-fixture]
```

A phase report includes phase and package IDs, summary, exact files modified, contract changes and migrations, actual commands, counts of passed/failed/skipped/blocked tests, screenshots/traces or output evidence where appropriate, known limitations and next eligible package. For an observed failure, capture reproduction and impact; do not merely describe it as fixed unless rerun verifies the fix. Preserve the history of known baseline failures when they are outside current scope.

## 20. Codex prompts and handoff workflow

The following are suggested copyable instructions for use after placing the specifications in the actual repository. Adjust the file paths to the repository layout discovered during audit. These prompts request implementation and verification, not just design mockups.

### Initial repository audit prompt

> Read AGENTS.md if present, 00-MASTER-SPECIFICATION.md if present, and specifications 01–38 relevant to the current repository. Start with Phase 0 of 38-IMPLEMENTATION-ROADMAP.md. Inspect existing code, package scripts, dependencies, state, data models, timeline, compiler, preview/player, storage and tests. Preserve existing working functionality and uncommitted changes. Run actual baseline checks where possible. Produce an inventory of exact source paths, verified working features, defects, unverified behavior, schema conflicts and the proposed smallest next implementation slice. Do not rebuild the project from scratch or install dependencies before identifying the need. Do not claim tests passed unless executed. Report any blockers and do not silently change approved product decisions.

### Phase implementation prompt

> Continue from the actual verified implementation status, not from a guessed phase number. Read the relevant specifications and the next eligible work package in 38. Inspect existing code and reuse compatible components and engines. Implement one coherent end-to-end slice with real commands, real local persistence, accessible visual-first controls and runtime behavior where applicable. Use React/TypeScript and SCSS/BEM. Maintain exactly Scene and Design modes, a left contextual panel and shared timeline/runtime. Write tests and migrate safely where necessary. Run actual typecheck, lint, build and relevant tests, and verify the browser workflow. Report exact changes, passed/failed/skipped tests, incomplete features, limitations and the next eligible package. Do not mark the entire phase verified unless its exit gate passes.

### Bug-fix prompt

> Reproduce the reported defect in the current repository. Identify the canonical owner of the incorrect behavior and the relevant specification section. Add a regression test or document reproducible steps where automation is not feasible. Fix the smallest correct layer; do not add a second store, duration calculation, grading engine or event dispatcher. Rerun the relevant tests and dependent integration cases. Report the root cause, exact changes, actual verification and remaining uncertainty.

### Release review prompt

> Review every required phase gate and the release checklist in 37. Verify actual output artifacts, supported browser/device capabilities, all enabled activities, local persistence and recovery, privacy, accessibility, performance and preview/published parity. Distinguish mocked tests from real platform verification. Produce the support matrix, evidence references, unresolved defects and release recommendation. Do not declare full release readiness if required capabilities or critical tests are blocked.

The prompts do not grant authority to deploy, upload learner data, purchase services, overwrite user data or make broad destructive changes. Obtain appropriate explicit authorization for those operations and maintain safe local workflows otherwise. If running in a limited coding environment, report missing browser or provider verification instead of replacing it with invented results.

## 21. Implementation acceptance and release checklist

Use this as a cross-phase index; detailed feature tests in 03–37 remain required. The checkboxes are uncompleted planning requirements, not verification evidence.

- [ ] R38-01: repository audit records real code paths, versions and baseline results.
- [ ] R38-02: compatible existing implementations reused; migrations backed up and tested.
- [ ] R38-03: one canonical authored document and command mutation path.
- [ ] R38-04: project save/reopen, autosave races, recovery and history verified.
- [ ] R38-05: exactly Scene and Design modes; no permanent right inspector.
- [ ] R38-06: contextual visual-first property controls are functional, not placeholders.
- [ ] R38-07: canvas selection/transforms, asset reuse and dependency repair verified.
- [ ] R38-08: timeline/preview/player duration and lifetime calculations agree.
- [ ] R38-09: object-local effect timing survives clip changes and persistence.
- [ ] R38-10: Design draft Apply/Cancel and asset/pose registration verified.
- [ ] R38-11: motion, appearance, pose animation and audio follow shared action contracts.
- [ ] R38-12: scene and feedback clocks obey exact pause/wait/resume semantics.
- [ ] R38-13: data and dynamic displays use canonical typed values.
- [ ] R38-14: event admission, guard behavior, priority, cancellation and reward dedupe pass.
- [ ] R38-15: Tap/Click golden lesson works from authoring to actual runtime.
- [ ] R38-16: remaining eleven activity handlers use the shared lifecycle and tests.
- [ ] R38-17: Interaction States and Mapping edit identical canonical rules.
- [ ] R38-18: student inputs and session state never overwrite authored definitions.
- [ ] R38-19: preview and published player use the same runtime; parity tests pass.
- [ ] R38-20: voice capabilities, fallback, privacy and microphone disposal verified.
- [ ] R38-21: interactive story conditions, revisits and transition safeguards verified.
- [ ] R38-22: actual editable archive restores without partial commit.
- [ ] R38-23: actual artwork, video and interactive artifacts verified for claimed formats.
- [ ] R38-24: export preflight rejects unsupported or unresolved configurations truthfully.
- [ ] R38-25: keyboard, touch, multilingual text and essential accessibility checked.
- [ ] R38-26: import security, resource limits and private data exclusion checked.
- [ ] R38-27: performance and compatibility measured on declared reference environments.
- [ ] R38-28: actual build and regression evidence recorded; no hidden failed/skipped tests.
- [ ] R38-29: no unresolved critical/high defects in supported release scope.
- [ ] R38-30: limitations, optional extensions and supported capabilities documented.

## 22. Final handoff and open decisions

At the start of development, complete the remaining documentation handoff (00 and AGENTS.md), place the specs in the actual repository with an index, and perform Phase 0 before deciding which phase is next. If earlier work is verified, skip redundant implementation and record its evidence. The roadmap is a dependency plan, not an instruction to restart working code. Once the audit identifies gaps, select the smallest eligible vertical slice. Maintain test evidence continuously.

The required product outcome is a premium, visual-first Studio where video and interactive educational content coexist in one Scene workspace and artwork editing is isolated in Design. A creator can make an interactive lesson without programming blocks, using visual assignment, timeline actions, conditions and feedback. A student can play that lesson through the same runtime used for preview. Project persistence, rendering, grading and export must agree with the canonical contracts.

Decision boundaries: global stages follow 02; the work-package IDs, milestones, status taxonomy, review prompts and additional release checklist are proposed planning structure introduced here. Existing approved requirements are not changed. Exact implementation paths, dependency versions, staffing, effort estimates, platform capability support and current completion status remain unknown until repository inspection. No repository has been modified, no packages installed, no application test run, and no release or deployment performed in preparing this specification.

**Next documents:** `00-MASTER-SPECIFICATION.md` and root `AGENTS.md`.
