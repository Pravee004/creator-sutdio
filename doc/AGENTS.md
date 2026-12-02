# AGENTS.md — Canopy Studio

## Scope and source of truth

These instructions apply to the entire repository. Follow any more specific applicable directory instructions and the current user's explicit task. Canopy Studio is a desktop-first, no-code editor for creating animated educational videos and interactive lessons for children. Deliver working software, not just mock screens.

The product specifications live in `docs/specifications/` (recommended layout). If the repository already uses another location, discover it and preserve compatible conventions. Read `00-MASTER-SPECIFICATION.md` first, `38-IMPLEMENTATION-ROADMAP.md` for the current work package, and `37-TESTING-AND-QUALITY.md` for verification. Read the relevant detailed specifications before changing their features. Do not assume the documentation describes already implemented software.

The approved product direction and explicit reconciliation decisions in master section 19 govern conflicting older UI examples. Shared contracts in 02–04, 15–16, 20–22 and 35 govern domain ownership and runtime integration. Feature documents define detailed requirements. Proposed defaults, library candidates, performance budgets and explicit extensions are not verified existing capabilities. Record unresolved conflicts; resolve compatible technical details with evidence and obtain product direction before materially changing approved requirements. Never silently drop a requirement or invent a second canonical model.

## Start every task with the repository

- Inspect the current working tree, applicable instructions, existing implementations, package manager, lockfile, scripts, tests and current implementation status. Preserve uncommitted user changes; do not reset, overwrite or revert unrelated work.
- If the baseline has not been verified, follow Phase 0 of document 38. Identify actual source paths, ownership, schema versions, persistence, compiler, renderer, preview/player and existing test failures. Verify historical progress reports rather than trusting them.
- Reuse compatible existing functionality. Do not scaffold a replacement application, change the stack, reorganize the entire repository or add dependencies simply because a specification suggests a candidate.
- For a bug, reproduce it, identify the canonical owner, fix the smallest correct layer and add regression coverage. For a feature, choose a coherent vertical slice including authoring, validation, persistence and runtime as applicable.
- Respect the scope of the current request. Do not undertake unrelated roadmap phases. If a required resource or capability is missing, report it accurately and complete safe independent work where possible.

## Mandatory product and UI rules

1. Exactly two primary editor modes: **Scene | Design**. Scene includes video, interaction, audio, animation, Data and Mapping. Do not create a separate Interactive or Video mode.
2. Scene uses a vertical rail (Scenes, Layers, Assets, Activities, Data, Properties, Mapping), one resizable/collapsible contextual left panel, large central canvas, contextual toolbar and bottom timeline. No permanent right inspector. Mapping is a view of the existing workspace, not another editor mode.
3. Use a Scene Timeline or Object Timeline in the same bottom area; show the Interaction States strip contextually when an activity is selected. Do not duplicate timeline panels.
4. Design edits selected character, object or background artwork in isolation, with artwork tools, left Layers/Properties/Colors/Artboard/Poses controls and large artboard. Character poses have a bottom pose strip. No scene timeline, activity library, scene audio, project Data or Mapping in Design. Without a suitable selection, offer new artwork creation. Apply & Return commits a validated undoable transaction; Cancel protects unsaved work. Make shared-asset editing versus detaching explicit.
5. Use premium, restrained editor chrome. Follow 05–09: Inter typography, semantic tokens, compact spacing, contextual visual controls and direct manipulation. Core colors: workspace `#14141C`, panel `#1C1C26`, elevated `#242430`, border `#343440`, accent `#8B7CF6`, selected `#B6A5FF`, text `#F2F2F5`, secondary `#9B9BAA`. Reuse established tokens, not scattered hex values. Target desktop layouts 1920×1080 and 2560×1600, with usable 1024px desktop width; validate proposed dimensions in 05–06.
6. Properties must not become long schema-generated forms. Prefer thumbnails, visual presets, swatches, compact numeric inputs, sliders, segmented controls, canvas assignment, popovers and progressive disclosure. Add actions through a contextual selector and configure only the selected action. Provide keyboard/numeric alternatives, accessible names, visible focus and helpful error states.
7. Every exposed control must have real behavior or a clear unavailable/unsupported state. Never simulate a successful save, export, speech assessment or activity completion. Label mock capabilities distinctly. Student content may be playful; editor controls remain professional.

## Engineering rules

- Use React, TypeScript, SCSS and BEM naming. Keep static application styling in stylesheets; no inline static CSS. Dynamic geometry, render transforms and renderer-specific values may use the limited runtime exceptions in 01. Prefer small typed reusable components; avoid copy-paste inspectors and oversized components. Follow established repository formatting and naming conventions.
- Use strict typed domain contracts, discriminated unions, explicit errors and validated boundaries. Avoid `any`, unsafe casts, silent catch blocks and arbitrary executable strings in project data. Do not suppress type or lint errors to manufacture a passing build.
- Separate domain models, application commands/selectors, UI adapters, pure engines and infrastructure ports. Pure engine modules must not depend on React components or editor DOM. Use the selected stack and existing compatible packages; validate proposed alternatives before adopting them.
- One canonical authored project with stable IDs and validated references. Mutations use commands and transactions; undo/redo works at semantic edit boundaries. Derived values are selectors or caches, never independently editable copies. Treat migrations as explicit versioned changes; preserve compatible behavior records and existing saved projects.
- Keep authored project data, editor session/preferences, artwork drafts, compiled snapshots, learner runtime state and native resources separate. Student responses, temporary recordings and runtime visual overrides must never enter project autosave or the Asset Library by accident.
- Use real local persistence behind repository ports (mock services/fixtures as needed). Seed only when appropriate; never overwrite saved edits on startup. Implement revision-aware autosave, atomic changes, safe migrations, dependency checks and recoverable errors. Persist binary assets separately as specified; handle missing assets, quota and failed writes honestly.
- Validate references on delete/duplicate/import; use fresh IDs where required, remap owned relationships and preserve shared asset identity. Avoid destructive edits without clear user intent. Do not introduce backend services or external providers merely to make a local demo appear complete.

## Timeline, rendering and actions

- Timeline clip ranges own authoritative scene timing. Use the single duration calculation in 15; integer milliseconds and half-open ranges. No independently editable motion duration or second scheduler. Scene backdrop is scene-level. Visual, interaction and audio tracks use V/I/A track families. Object effects live inside Object Timeline rather than duplicating top-level object clips.
- Moving an object clip preserves its local effects; shortening flags out-of-range effects without silently deleting or stretching them. Track editor visibility/lock is distinct from authored playback visibility and student input eligibility.
- Use shared typed action definitions and registry (16–19). Motion, appearance, audio, pose animation, activity, data and navigation actions share execution infrastructure. Keep Move/Glide behavior aligned with master section 19 and 17. Duration is controlled by timeline, not a redundant inspector field. Retain final-state versus temporary-offset semantics and deterministic overlap rules.
- Store reusable character artwork, poses and pose sequences in assets; scene instances reference assets and own local behavior. Pose changes do not modify underlying asset geometry at runtime. Preserve anchor registration and draft isolation. Advanced SVG/rigging/effects require actual renderer and model support.
- Audio clips use source trims, scene timing and gain settings; event-triggered sound/voice uses the same audio adapter without duplicating timeline ownership. Release media resources on cancellation and navigation.

## Interaction, data and Mapping

Implement all activity types through the shared Interaction Engine (22), with specialized reducers, validators, inputs and visual setup only where needed. The twelve types are Tap/Click, Multiple Choice, Drag & Drop, Match Pairs, Arrange Order, Fill Blanks, Counting, Drawing/Tracing, Coloring, Voice Answer, Puzzle and Interactive Story. Read the dedicated 23–34 documents for exact scenarios and tests.

- Use stable activity, activation, attempt, object and answer identities. Validate input eligibility and deduplicate submissions and events. Distinguish correct, incorrect, partial and ungraded results from completion; exploration and free responses are not automatically graded.
- The lifecycle owner handles activation, validation, feedback, completion, retry, reset and cancellation. Activity-specific handlers must not independently resume playback, dispatch duplicate completion events or invent another score store.
- Score is an explicit Data Action on a typed variable, not an implicit consequence of any correct result. Built-in counters and progress are read-only derived runtime values. Prevent duplicate reward awards across repeated events, retries, undo and revisits according to the specified reward scope. Use explicit reset policies; do not erase unrelated progress.
- Reuse typed variable/list/timer definitions, condition expressions, action groups and canonical event rules. Mapping and Interaction States are views/editors of the same rules; graph layout metadata is not executable logic. Do not add arbitrary scripts or a second graph execution engine.
- Follow 16 and 21 event identity, priority, execution-key reservation, condition and wait semantics. In particular, once-per-session rules can consume their key even if a guard is false; use an every-event rule with an explicit Boolean latch for first-true threshold behavior. Bound causal chains and asynchronous waits; cancel stale generations and attempts.
- Voice recognition and pronunciation assessment are distinct capabilities. Never turn recognition confidence into a fabricated pronunciation score. Use actual capability detection, explicit microphone initiation and accessible text fallback. Technical recognition errors are not incorrect learner answers. Do not persist or upload child recordings by default; release microphone resources on stop, timeout, cancellation and navigation.

## Playback and delivery

- One shared runtime for Play Scene, Play Project, Test Interaction, published player and resolved export rendering. Compile immutable project snapshots; isolate each runtime session from the editor. No duplicated preview/player semantics.
- Use scene and feedback clocks as specified in 35. Blocking activities freeze scene time at the exact activation boundary while permitted feedback continues; explicit user pause freezes both. Resume only after the applicable completion and feedback barrier. Nonblocking interactions follow their lifetime and cancellation policies.
- Timeline scrubbing reconstructs visuals without replaying scores, event side effects, microphone requests or navigation. Live seeking follows the explicit restrictions in 35. Discard stale async callbacks using generation/attempt identity. Route scene transitions through one navigation coordinator; enforce transition and loop safeguards without banning intentional revisits.
- Follow 36 for editable project archives, interactive lesson packages, video and artwork. Verify actual output artifacts; format and codec support must be probed, not assumed. Linear video cannot preserve interactive input. Resolve branches and blocking activities through an explicit export policy. Do not invent published links or claim hosting deployment from a local ZIP.
- Sanitize imported SVG and archives, validate paths and resource limits, prevent executable imported content, protect learner data and never expose secrets in client bundles/logs/exports. Use safe local fixtures. Obtain explicit authorization before deployment, external uploads, paid service use or destructive operations.

## Specification lookup

Read the exact relevant document(s), not only this index. Filenames below are relative to the specification directory.

| Area | Documents |
| --- | --- |
| Product and architecture | 00-MASTER-SPECIFICATION.md; 01-TECH-STACK.md; 02-SYSTEM-ARCHITECTURE.md |
| Data and storage | 03-DATA-MODELS.md; 04-STATE-AND-PERSISTENCE.md |
| UI and controls | 05-DESIGN-SYSTEM.md; 06-STUDIO-WORKSPACE-UI.md; 07-SCENE-MODE-UI.md; 08-DESIGN-MODE-UI.md; 09-PROPERTY-PANEL-SYSTEM.md |
| Scene and artwork | 10-PROJECT-SCENE-MANAGEMENT.md; 11-CANVAS-AND-OBJECT-EDITING.md; 12-ASSET-LIBRARY.md; 13-VECTOR-ARTWORK-EDITOR.md; 14-CHARACTER-POSE-ANIMATION.md |
| Timing and actions | 15-TIMELINE-SYSTEM.md; 16-SHARED-ACTION-ENGINE.md; 17-MOTION-ACTIONS.md; 18-APPEARANCE-ACTIONS.md; 19-AUDIO-AND-NARRATION.md |
| Data and events | 20-DATA-VARIABLES-CONDITIONS.md; 21-MAPPING-AND-EVENTS.md; 22-INTERACTION-ENGINE.md |
| Activities | 23-ACTIVITY-TAP-CLICK.md; 24-ACTIVITY-MULTIPLE-CHOICE.md; 25-ACTIVITY-DRAG-DROP.md; 26-ACTIVITY-MATCH-PAIRS.md; 27-ACTIVITY-ARRANGE-ORDER.md; 28-ACTIVITY-FILL-BLANKS.md; 29-ACTIVITY-COUNTING.md; 30-ACTIVITY-DRAWING-TRACING.md; 31-ACTIVITY-COLORING.md; 32-ACTIVITY-VOICE-ANSWER.md; 33-ACTIVITY-PUZZLE.md; 34-ACTIVITY-INTERACTIVE-STORY.md |
| Runtime and release | 35-PLAYBACK-AND-PREVIEW-ENGINE.md; 36-EXPORT-AND-PUBLISHING.md; 37-TESTING-AND-QUALITY.md; 38-IMPLEMENTATION-ROADMAP.md |

## Verification and completion

Use actual scripts discovered in `package.json` and the repository's existing package manager. Do not assume commands exist. Follow 37 and applicable feature acceptance tests. Run relevant typecheck, lint, build, unit, integration and browser tests; record failures and skips. Use deterministic clocks and seeds, independent fixtures, observable conditions instead of flaky sleeps, and real user interactions in browser tests. Verify responsive workspace, keyboard/touch behavior, focus, Tamil/Unicode/IME and rendering fidelity where affected. Check persistence by reloading, not just inspecting in-memory state. Verify exports by reopening/decoding actual files; mock provider tests do not prove real provider functionality. No-tests-collected is not a pass.

The roadmap phases are 0 audit; 1 foundation; 2 workspace; 3 canvas/assets; 4 timeline/compiler; 5 Design/poses; 6 actions/audio; 7 first complete interactive lesson; 8 remaining activities/Mapping; 9 player/export; 10 release hardening. Continue from verified dependencies, not a guessed phase number. Quality checks run in every phase. Do not mark a parent phase verified until its required work packages and integration exit gate pass.

Before declaring a task complete, confirm applicable behavior is connected from UI through commands, persisted configuration and runtime; undo/redo and reload preserve the intended state; edge cases and regressions are tested; unsupported functionality is clearly marked; no unrelated existing behavior is broken. Record real evidence. When an environment cannot run a test, classify it as blocked/unverified, never passed.

Use status labels from 38: `not-started`, `in-progress`, `blocked`, `partial`, `implemented-unverified`, `verified`, `unsupported`. Proposed test cases are not executed tests. Documentation completion is not software completion.

## Final task report

For each implementation task, provide a concise report with:

- Phase/work-package ID (where applicable), goal and relevant specification sections.
- Exact files changed and behavior implemented; existing functionality preserved.
- Contract/schema changes, migrations and engineering decisions made.
- Actual commands executed and test/build results, including failed, skipped or blocked checks.
- Browser or artifact verification evidence where applicable; distinguish real and mocked capabilities.
- Remaining defects, limitations, risks and next eligible work package.

Do not manufacture screenshots, test counts, benchmarks, source paths or results. Do not claim a feature is production-ready just because the interface renders. Prefer a smaller verified change to a broad unverified rewrite.
