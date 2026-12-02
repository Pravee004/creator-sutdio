# Canopy Studio — Technology Stack & Engineering Standards

**Document:** `01-TECH-STACK.md`  
**Version:** 1.0  
**Status:** Approved product direction; dependency compatibility subject to engineering validation  
**Audience:** Codex and Studio developers  
**Scope:** Frontend, editor engines, browser runtime, mock backend, persistence, UI implementation and testing

## 1. Objective

Build a premium desktop-first, no-code educational content editor using React and TypeScript. Teachers should be able to produce animated videos and interactive lessons without programming or navigating complex forms. Professional creators should be able to edit vector artwork, characters, backgrounds and poses in a dedicated workspace.

This document defines technical ownership and constraints. Detailed feature properties, layouts and data contracts belong in their respective specifications. Do not invent missing product requirements or treat this document as evidence that a feature is already implemented.

## 2. Approved product constraints

- Exactly two primary modes: **Scene** and **Design**.
- Scene Mode combines video, audio, character animations, interactive activities, data, timeline and Mapping.
- Design Mode edits selected artwork in isolation. With no selection, it offers new Character, Object or Background creation.
- Preserve the approved left-only management layout: navigation rail, one contextual left panel, large canvas and bottom timeline in Scene Mode. No permanent right sidebar.
- Design Mode replaces the scene timeline with contextual artwork tools and a pose strip when editing a character.
- Use a shared visual language inspired by Figma, Illustrator and Premiere Pro without copying their interfaces.
- Character animations are reusable pose sequences, not mandatory skeletal rigs. Pose creation belongs in Design Mode; animation sequence creation and application belong in Scene Mode.
- Scene Timeline shows visual object, activity and audio clips; individual visual effects belong in the Object Timeline.
- One authored project model, one authoritative timing model and a shared preview/player runtime.
- Mock backend and sample data for this phase; functional local persistence is required.
- Reuse existing compatible implementation. Do not rebuild working functionality simply to match a proposed dependency.

## 3. Dependency policy

| Status | Meaning |
|---|---|
| Foundation | Selected baseline for new implementation; reconcile with existing repository first. |
| Feature | Adopt when its corresponding feature is developed. |
| Evaluate | Candidate requiring a proof of concept or comparison before adoption. |
| Native | Browser capability, not an npm package. |
| Internal | Studio-owned TypeScript module, not an external library. |

Do not install every package at project initialization. Inspect `package.json`, lockfile, build configuration, existing engines and tests first. Record exact compatible versions in the lockfile after validation. Do not guess latest versions, switch package managers unnecessarily, or install experimental releases without approval. Use one supported Node.js LTS version compatible with the selected Vite release; pin it in the repository. For a new repository prefer npm and commit `package-lock.json`; preserve the existing package manager otherwise. Review licenses, security advisories, browser support and bundle impact before adding dependencies. Avoid redundant frameworks and libraries.

## 4. Core application stack

| Technology / package | Status | Responsibility |
|---|---|---|
| React (`react`, `react-dom`) | Foundation | Component-based UI and workspace shell. |
| TypeScript (`typescript`) | Foundation | Strict typed models, commands, service contracts, engine interfaces. |
| Vite (`vite`, `@vitejs/plugin-react`) | Foundation | Development server and production build. |
| Sass (`sass`) | Foundation | Separate SCSS stylesheets. |
| BEM | Foundation | CSS class naming convention; not a package. |
| CSS custom properties | Native | Theme and design tokens. |
| React Router (`react-router-dom` or compatible current React Router package) | Feature | Project dashboard, editor and standalone player routes. Do not use both routing approaches. |

Use React only. Do not introduce Vue, Angular, a second frontend framework or a full SaaS UI kit for the Studio. A real backend, authentication server, cloud database and AI services are outside the current mock-first scope.

## 5. UI and workspace dependencies

| Package | Status | Responsibility / boundary |
|---|---|---|
| Radix UI primitives (`@radix-ui/react-*`) | Feature | Accessible dialogs, menus, tabs, popovers, tooltips and keyboard/focus management. Use only required primitives. |
| `lucide-react` | Foundation | Unified outline icon system. |
| `react-resizable-panels` | Feature | Resizable/collapsible contextual panel and timeline. |
| `@tanstack/react-virtual` | Feature | Virtualize large asset lists, layer trees or timeline rows when profiling justifies it. |
| `react-colorful` | Feature | Color picker inside Canopy-branded controls. |
| `@floating-ui/react` | Evaluate | Canvas-anchored floating controls when existing Radix positioning cannot meet requirements. Do not install merely to duplicate popover positioning. |
| `motion` (Motion for React) | Evaluate | Small UI transitions only; never the authoritative lesson animation engine. |

Wrap third-party primitives inside reusable Canopy UI components. Do not leak library-specific props into feature models. Do not ship multiple competing tooltip, dialog or dropdown systems. Use native accessible controls for simple inputs where practical.

## 6. Mandatory visual-first control standard

**The Studio inspector must never feel like a long administrative form.** A dropdown or numeric input is acceptable when it is the clearest control. Avoid stacks of unrelated labels, full-width input fields and nested cards. The default workflow must be visual, contextual, compact, attractive and easy to learn.

### 6.1 Layout and interaction rules

- One contextual inspector shell shared by Scene and Design; show only properties applicable to the selected object, tool, activity or action.
- Use collapsible sections with clear headers, small icons, concise values and subtle dividers. A plus icon adds an applicable fill, stroke, effect or action. A chevron expands existing controls; do not overload the plus icon with expansion behavior.
- Prefer direct canvas editing for position, size, rotation, paths, motion destinations, answer objects and matching connections.
- Prefer segmented controls for two to four mutually exclusive options; thumbnail pickers for poses/assets; swatches for colors; sliders with editable numeric values for opacity/intensity; icon buttons for alignment/flip; compact paired numeric inputs for X/Y or W/H.
- Use small searchable popovers for long choices. Preserve tooltips, readable labels and keyboard alternatives for icon-only controls.
- Use action rows/cards only for actual configured actions: icon, name, concise summary, enable state, optional timing summary and edit/menu controls.
- Show common controls first, advanced settings only on demand. Hide inapplicable controls rather than disabling an entire form.
- Use sensible defaults and allow immediate preview. Avoid mandatory Apply/Save on every small property edit. Keep explicit Apply & Return for isolated artwork editing and explicit save for named reusable animation creation.
- Live sliders and canvas drags should update preview immediately but commit one undoable transaction per gesture. Escape cancels a transient edit where appropriate.
- Empty states should provide one obvious next step. Validation errors should be inline and actionable, not repeated modal alerts.
- Preserve focus and selection during updates; avoid layout jumping or resetting scroll position when changing a value.
- Do not replace visual editing with JSON inputs or programming blocks.

### 6.2 Control selection examples

| Requirement | Preferred UI | Avoid |
|---|---|---|
| Move destination | Pick point/object on canvas; compact coordinates as alternative | Mandatory large coordinate form |
| Move easing | Visual easing presets with curve thumbnails; advanced curve editor on demand | Several unrelated easing text fields |
| Bounce | Direction icons, height slider, speed presets, optional squash/stretch | Large settings form for every bounce |
| Rotate | Angle dial or quick angle buttons plus numeric entry; direction icons | Separate dialogs for each angle setting |
| Highlight | Style thumbnail, color swatch, intensity slider | Many always-visible effect inputs |
| Show/Hide | Transition thumbnail or compact selector; direction only if relevant | Identical forms for all transitions |
| Motion timing | Timeline range handles and compact start/end values bound to same data | Independent editable duration copies |
| Fill/Stroke | Swatch, compact opacity/weight, add/remove controls | Full-page color form |
| Character animation | Pose thumbnail strip, drag reorder, play/pause preview and speed presets | Text-only pose IDs or mandatory rigging setup |
| Correct answer | Select canvas objects and mark correct with contextual controls | Manual object ID entry |
| Drag & Drop | Visually assign draggable objects and target areas | Large relationship table as default workflow |
| Score action | Compact `Score + 10` summary; variable picker, operation and value on edit | Repeated scoring settings in every activity |
| Mapping | Expandable visual rule editor and concise condition builder | Mandatory node graph for simple activity setup |

### 6.3 Approved workspace and styling direction

Dark professional theme: workspace `#14141C`, panel `#1C1C26`, elevated surface `#242430`, border `#343440`, accent `#8B7CF6`, selected `#B6A5FF`, primary text `#F2F2F5`, secondary text `#9B9BAA`. Use Inter or a compatible sans-serif with a system fallback. Support Tamil and other Unicode content with appropriate font fallback. Initial UI target: 12–13 px body labels, 13–14 px section headings, 28–32 px compact inputs and 16–20 px icons; validate readability and contrast. Spacing scale: 4/8/12/16/24/32 px. These are initial design tokens, not a replacement for the future design-system specification.

No permanent right inspector, no SaaS dashboard cards inside editor panels, no decorative gradients or excessive borders. Preserve a large canvas. Support panel collapse and resizing, independent scrolling, and desktop layouts at 1024 px width and above, with primary design references at 1920×1080 and 2560×1600.

Use BEM and separate SCSS files, e.g. `motion-inspector__action-row--selected`. Do not use JSX inline styles for application styling. Dynamic artwork geometry, renderer coordinates, SVG presentation data, timeline positioning and third-party positioning/resizing mechanisms are runtime data rather than static UI styling: isolate unavoidable computed styles at renderer/adapter boundaries and document exceptions; prefer SVG attributes, renderer APIs and narrowly scoped CSS variables where feasible. Never use arbitrary inline CSS as the default styling approach.

## 7. Application state and authored data

| Package | Status | Responsibility |
|---|---|---|
| `zustand` | Foundation | Typed application store and narrowly scoped selectors. |
| `immer` | Feature | Immutable command updates and optionally history patches. |
| `zod` | Foundation | Validate project schemas, imported documents, API payloads and action/activity configurations. |

Separate authored project data, transient editor UI state, and runtime student state. Selection, hover, panel widths and playhead drag state are not persisted as lesson logic. Runtime scoring, attempts and feedback never mutate the authored project during preview. Do not store native renderer objects, audio nodes, DOM refs or functions in serializable project data.

Use stable IDs for project, scene, track, asset, artwork, pose, instance, action, activity and variable references. Reuse canonical entities rather than copying data into each panel. Validate references and provide dependency checks before deletion. Use a command layer for document edits, undo/redo, batch changes and transactions. High-frequency pointer and playback updates should not force full React tree rerenders.

## 8. Rendering and vector editing

| Technology / package | Status | Responsibility |
|---|---|---|
| `pixi.js` | Evaluate, preferred Scene candidate | Scene rendering, visual objects, textures and interactive hit testing. |
| SVG | Native | Editable vector artwork interchange and rendering in Design Mode. |
| `paper` (Paper.js) | Evaluate, preferred geometry candidate | Bézier paths, curves, intersections and supported Boolean operations. |
| `perfect-freehand` | Feature | Convert pointer samples into smooth freehand outlines. |
| `svgpath` | Evaluate | Path parsing/transforms only if existing geometry tools do not cover them. |
| `svgo` | Evaluate | Optional export optimization; never destructively optimize editable source artwork. |
| `dompurify` | Feature | SVG sanitization as one layer of a safe import pipeline. |
| `opentype.js` | Evaluate | Supported font outlines and explicit text-to-path conversion. |
| DOMMatrix, Pointer Events, Canvas API | Native | Coordinate transforms, input, rasterization and drawing. |
| OffscreenCanvas | Native, optional | Worker rendering/processing where supported. |

### 8.1 Rendering boundaries

Maintain one library-independent serializable artwork and scene model. Design Mode uses an SVG-oriented editor and geometry adapter. Scene Mode may use PixiJS through a renderer adapter. Neither Paper.js nor PixiJS objects are the source of truth. Do not maintain independent synchronized copies of the project in each renderer.

Artwork assets contain local geometry and styles. Scene instances reference the artwork and own their scene transforms, lifetime and effects. Preserve consistent anchors, viewBox, grouping and pose registration. Shared asset edits versus detached instance edits must be explicit.

PixiJS SVG support does not imply full SVG fidelity: test gradients, compound paths, holes, masks, clipping, text, nested transforms, strokes and filters. Use validated raster texture fallback for artwork that cannot be rendered faithfully; retain the editable vector source. Unsupported vector editing features must be reported rather than silently flattened or lost. Keep text editable unless the user explicitly converts it to paths. Verify complex-script shaping and Tamil text; a font-outline library alone does not guarantee correct multilingual shaping.

### 8.2 Required proof of concept before locking renderer dependencies

- Import a sanitized SVG hen containing nested body parts, compound paths, gradients and a clipping mask.
- Select/edit a wing path and save/reopen the artwork without losing IDs, geometry or styles.
- Render the same artwork in Scene Mode, including rotation, scale, opacity and pose switching without anchor jitter.
- Test pointer hit testing, zoom/pan, selection handles and screen-to-artwork coordinate conversion.
- Compare editor, preview and exported frame fidelity, including Tamil text.
- Measure performance using representative multi-object scenes on target desktop browsers.
- Document unsupported features, raster fallback and the selected renderer/geometry architecture before broad adoption.

## 9. Selection, dragging and transformations

| Package | Status | Responsibility |
|---|---|---|
| `@dnd-kit/core`, `@dnd-kit/sortable` or compatible selected dnd-kit API | Feature | Library drag-and-drop, list reordering, pose strip ordering and compatible UI interactions. |
| `selecto` | Evaluate | DOM/SVG marquee selection only if compatible with the editor. |
| `moveable` | Evaluate | DOM/SVG resize/rotation handles where coordinate mapping is reliable. |
| Pointer Events / DOMMatrix | Native | Canvas hit testing input and coordinate transforms. |

Prefer renderer-aware custom selection and transform controls for PixiJS canvas objects. DOM-oriented Moveable and Selecto do not directly manipulate arbitrary GPU scene objects; do not install them unless they solve a demonstrated Design Mode or overlay need. Use a shared selection and transformation command contract. dnd-kit is not the authoritative student Drag & Drop engine or timeline timing engine.

Support pointer capture, cancel, keyboard equivalents, snapping, group transforms, aspect lock, zoom-aware hit areas and independent touch handling. Prevent editor gestures from leaking into student playback.

## 10. Timeline, animation and action evaluation

These are **internal TypeScript engines**, not UI animation libraries.

| Module | Responsibility |
|---|---|
| Timeline compiler | Resolve scene/object-local timing, clip lifetimes and derived duration. |
| Timeline editor | Track and clip commands, snapping, trim/split rules, keyframe editing. |
| Animation evaluator | Deterministic transforms, easing, interpolation and pose sequence evaluation. |
| Action registry | Typed action definitions, applicable targets, defaults, validation, inspector and runtime handlers. |
| Visual action evaluator | Motion and appearance composition, instant and continuous actions. |
| Runtime scheduler | Timed and event-triggered execution, cancellation, pause/resume and navigation. |

Use `requestAnimationFrame` for display updates, not as the source of elapsed time. Use a monotonic playback clock and coordinate audio timing with Web Audio. Recommend integer milliseconds in authored data with explicit frame conversions; finalize exact representation in the data-model specification and migrate existing data if necessary. Derive duration from authoritative ranges; do not maintain independently editable copies in inspectors, clips and runtime.

Scene Timeline contains V/I/A tracks; visual actions and assigned character animations live on object instances and appear in the Object Timeline. Moving a scene clip preserves local effect timing. Shortening a clip should not silently destroy out-of-range authored effects. Move includes eased movement (Glide behavior). Keep reusable pose sequence assets separate from timed assignments. Preview, seek and export evaluate the same action data. Seeking must reconstruct visual state without accidentally re-awarding points or replaying event side effects. Define overlap priority, same-time ordering, cancellation and scene/activity clock behavior in runtime specifications before implementation.

## 11. Audio and narration

| Technology / package | Status | Responsibility |
|---|---|---|
| `wavesurfer.js` | Feature | Waveform visualization and audio source preview. |
| Web Audio API | Native | Shared scheduling, mixing, gain, pan, fades and supported effects. |
| MediaRecorder / getUserMedia | Native | Permission-based audio recording. |
| Web Speech API | Native, optional | Prototype speech synthesis and recognition when available. |

Waveform controls must edit the same authored clip data as the timeline. Do not let separate waveform players compete with the central playback scheduler. Use one audio service for normal timeline playback and event-triggered audio, with explicit channels and stop/cancel behavior. Handle autoplay restrictions and resume AudioContext on user gesture. Release media tracks, audio nodes, buffers and object URLs when no longer needed.

Speech synthesis and recognition availability, Tamil support, remote processing and recognition quality vary by browser/provider. Use capability checks, clear unsupported states and text-input alternatives. Ordinary recognition is not a reliable pronunciation assessment engine. Browser speech synthesis may not provide exportable audio bytes; use a real synthesis provider later if generated narration must be saved/exported. Mock speech responses and bundled audio samples must be labeled as mock, not actual AI output. Do not collect or persist children's voice recordings by default. Production privacy/consent and retention rules require a separate review.

## 12. Interactive activity, Mapping and data logic

| Technology / package | Status | Responsibility |
|---|---|---|
| `@xyflow/react` | Feature | Optional visual Mapping graph editor. |
| Internal Activity Registry | Internal | Twelve activity types and reusable presets. |
| Internal Interaction Engine | Internal | Activity lifecycle, input, validation, retry, feedback, completion. |
| Internal Data Engine | Internal | Variables, lists, timers, built-in data and dynamic display bindings. |
| Internal Event/Condition Engine | Internal | Typed triggers, comparisons, branching, action sequences. |
| Internal navigation module | Internal | Scene transitions, lesson progression and branching. |

Support Tap/Click, Multiple Choice, Drag & Drop, Match Pairs, Arrange Order, Fill Blanks, Counting, Drawing/Tracing, Coloring, Voice Answer, Puzzle and Interactive Story. Each has specific input and validation logic but shares the lifecycle, action execution, data updates and feedback UI. Activity templates are configurations, not separate engines.

Direct canvas setup is the default; Mapping is optional for advanced logic. React Flow renders and edits a projection of canonical rules and actions; node positions are layout metadata, not another runtime program. Do not execute arbitrary JavaScript supplied by creators. Use typed operators and bounded event execution. Prevent infinite cycles, duplicate rewards, stale timers, repeated completion and callbacks after scene exit. Keep tests independent of authored project mutations. Include a developer/debug view for live variables, event logs and reference errors.

## 13. Video processing and export

| Technology / package | Status | Responsibility |
|---|---|---|
| `mediabunny` | Evaluate, preferred media candidate | Media containers, mux/demux and browser media processing. |
| WebCodecs | Native, capability-dependent | Supported audio/video encoding and decoding. |
| `@ffmpeg/ffmpeg` and compatible utilities/core | Evaluate, fallback | Media conversion only for demonstrated unmet requirements; lazy load. |
| `jszip` | Feature | Project and interactive lesson archive packaging. |
| `file-saver` | Evaluate | Download helper only if native Blob/download methods are insufficient. |

Do not promise every codec or output format on every browser. Probe actual encoder/decoder support, use explicit format profiles and provide meaningful fallbacks. WebCodecs alone does not generate a complete playable container. FFmpeg.wasm can have significant memory and download overhead; multithreaded builds may require cross-origin isolation. Test before shipping. Keep media operations cancellable, progress-reporting and worker-backed where supported.

Separate project archives, artwork SVG/PNG, linear video export and interactive lesson export. Linear video cannot retain clickable activity behavior; define an explicit preview/recorded response policy when exporting interactive scenes as video. Interactive packages include the runtime and assets. Export uses the canonical evaluator and deterministic frame sampling, not screen recording as the sole strategy. Validate missing assets, fonts, unsupported effects and media capabilities before starting. Do not show successful export until a valid output exists.

## 14. Mock backend and local persistence

| Technology / package | Status | Responsibility |
|---|---|---|
| `msw` | Feature | Mock HTTP requests and realistic response/error scenarios. |
| TypeScript fixtures | Foundation | Reusable sample projects, scenes, assets, activities and scores. |
| `dexie` | Foundation | IndexedDB repository implementation and schema migrations. |
| IndexedDB | Native | Project documents, asset blobs and recovery snapshots. |
| LocalStorage | Native | Small preferences only, not media or large projects. |

Use typed repository interfaces (ProjectRepository, AssetRepository and related services). UI calls commands/services rather than importing and mutating sample fixtures. If the existing repository uses a functional in-memory/mock service, retain it behind the same interface; MSW is useful only for HTTP-shaped APIs. Seed fixtures only for initial sample projects, never overwrite existing saved work on reload. Persist authored changes and assets transactionally when required. Keep schema versions, migrations, autosave, recovery, explicit save status and storage failure handling. Use Blob references instead of base64 media inside frequently updated project state. Handle quota, private browsing, unavailable storage and user-cleared site data. Provide exportable backups; browser storage is not a guaranteed permanent backup.

No Flask, Express, MongoDB, Firebase or Supabase dependency is required for this phase. A future API can replace the repository adapter without rewriting UI or runtime engines.

## 15. Performance and platform APIs

- Web Workers: heavy geometry, waveform generation and media operations where supported.
- `comlink` (Evaluate): typed worker communication if message protocols become complex.
- `React.lazy` and dynamic imports: load Design Mode, Mapping, advanced media and heavy tools on demand.
- Virtualize large lists; cache reusable textures, thumbnails and parsed artwork; release resources on project/scene teardown.
- Keep continuous playback and drag updates in dedicated rendering/interaction loops with scoped state notifications.
- Avoid duplicate image decoding, repeated SVG parsing, huge undo snapshots containing media and excessive React state updates.
- Support desktop Chrome/Edge first, then verify Firefox and Safari core editing and player behavior. Feature-detect optional media, speech and worker APIs instead of assuming availability. Tablet/touch playback is a separate test target; mobile authoring is not required initially.
- Use performance profiling on realistic projects; establish measurable budgets in the testing specification rather than claiming unmeasured frame rates.

## 16. Testing and code quality

| Technology / package | Status | Responsibility |
|---|---|---|
| `vitest` | Foundation | Unit tests for deterministic engines, schemas and commands. |
| `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom` | Foundation | Accessible component interactions. |
| `jsdom` | Feature | DOM unit-test environment; not a substitute for real rendering tests. |
| `@playwright/test` | Foundation | Real browser editing, persistence, preview and player workflows. |
| Storybook | Feature | Isolated UI components, visual states and inspector examples. |
| `axe-core` or compatible Playwright accessibility adapter | Feature | Automated accessibility checks, supplemented by manual keyboard testing. |
| ESLint + TypeScript ESLint | Foundation | Static quality checks. |
| Prettier | Foundation | Formatting. |
| Stylelint + SCSS-compatible config | Foundation | Stylesheet quality. |
| Git | Foundation | Version control and traceable implementation checkpoints. |

Standard scripts should include `dev`, `build`, `typecheck`, `lint`, `lint:styles`, `test`, `test:e2e`, and `storybook` when installed. Use existing script names if equivalent. Strict TypeScript; no blanket `any`, `@ts-ignore` or disabled lint rules to hide defects. Report actual test outcomes and untested features. Automated accessibility checks do not establish complete accessibility compliance.

## 17. Shared component and engine boundaries

Create reusable primitives such as PropertySection, NumericInput, IconToggle, SegmentedControl, ColorPicker, AssetPicker, PosePicker, ActionRow, TimingControl, KeyframeControl, ConditionBuilder, ContextualToolbar and WorkspacePanel. Use schema/registry-driven applicability with custom visual editors where required; do not generate a generic form for every schema field.

Recommended dependency direction:

```text
React workspace / reusable UI
        ↓
Application commands / selectors / service interfaces
        ↓
Canonical TypeScript domain model + validation
        ↓
Pure evaluation / geometry / timing / interaction logic
        ↓
Renderer, audio, media, worker and storage adapters
```

The application may orchestrate adapters, but pure domain logic must not depend on React, DOM or storage implementations. Keep editor and player entry points separate while sharing runtime modules. External libraries should be replaceable behind small typed interfaces where practical. Do not introduce a separate store or engine for each activity, effect or workspace.

## 18. Installation and adoption sequence

| Phase | Dependencies / capabilities |
|---|---|
| 1 — Foundation | React, TypeScript, Vite, Sass, Zustand, Zod, Lucide, Dexie, lint and test tooling. |
| 2 — Workspace UI | Required Radix primitives, resizable panels, color picker, Storybook if useful. |
| 3 — Rendering spike | Evaluate PixiJS, SVG, Paper.js, coordinate transforms and import sanitization. Lock chosen architecture only after tests. |
| 4 — Core editing | Required drag/sort utilities, geometry controls, selection adapters, timeline compiler and history. |
| 5 — Character and audio | Pose evaluator, action registry, Web Audio and waveform rendering. |
| 6 — Interactions | Shared activity/data/event engines and visual controls; Mapping library when needed. |
| 7 — Advanced media | Capability-tested export stack, workers and packaging. |
| 8 — Optimization | Add virtualization, worker helpers or additional geometry libraries only when justified. |

This is dependency adoption order, not a replacement for the complete implementation roadmap. For an existing Studio, audit and migrate incrementally instead of restarting from an empty scaffold.

## 19. Acceptance criteria for the technology foundation

- [ ] React + TypeScript builds and type checks successfully using a reproducible lockfile.
- [ ] BEM and separate SCSS styling are consistently applied; documented dynamic geometry exceptions are isolated.
- [ ] Approved two-mode workspace and left-only inspector can be implemented with shared UI primitives.
- [ ] A sample inspector demonstrates compact expandable sections, visual controls, a Motion plus menu and one configured action without a lengthy form.
- [ ] Canvas interaction, inspector changes and timeline edits use canonical data and common commands.
- [ ] Rendering spike passes the supported SVG/pose fidelity tests or documents an approved fallback.
- [ ] Sample project and assets survive save/reload; mock fixtures do not overwrite saved data.
- [ ] Undo/redo works for at least one canvas gesture, property edit and timeline edit.
- [ ] A timed scene and one interactive activity run through the shared preview/player runtime without duplicate scoring.
- [ ] Media and speech capabilities are detected and unsupported actions are clearly reported.
- [ ] Tests cover core engine logic and real browser editing workflows.
- [ ] New dependencies have documented purpose, compatible version, license and ownership; redundant dependencies are removed only after checking usages.

## 20. Instructions for Codex

Before implementing any feature:

1. Read repository `AGENTS.md` when present, this file, the master specification when available and the relevant feature specifications.
2. Inspect the existing repository, package dependencies, shared components, stores, services and runtime. Identify reuse opportunities and conflicts.
3. Implement the smallest functional end-to-end slice. Avoid broad unrelated refactors and unnecessary dependency installation.
4. Keep controls visual-first, contextual and consistent with the approved workspace. Do not render every property as a generic form.
5. Reuse canonical models, action registries, timing calculations and validation logic.
6. Connect actual behavior to controls. Do not label fake buttons, mock AI output or placeholders as working features.
7. Verify editing, save/reload, undo/redo and preview/player consistency where applicable. Run relevant tests and build checks.
8. Report files changed, dependency decisions, actual test results, remaining limitations and any deviations from the specification.

If a required specification is not yet created, do not claim it exists. Implement only decisions already approved or explicitly requested. Flag conflicts with older reference documents; do not silently implement both alternatives.

## 21. Related documentation (planned)

- `00-MASTER-SPECIFICATION.md` — product scope and final decision ownership.
- `02-SYSTEM-ARCHITECTURE.md` — module dependencies and architecture.
- `03-DATA-MODELS.md` — canonical schema and TypeScript contracts.
- `04-STATE-AND-PERSISTENCE.md` — commands, history, storage and migration.
- `05-DESIGN-SYSTEM.md` — exact tokens and shared visual components.
- `06-STUDIO-WORKSPACE-UI.md`, `07-SCENE-MODE-UI.md`, `08-DESIGN-MODE-UI.md` — approved workspace details.
- `09-PROPERTY-PANEL-SYSTEM.md` — visual-first inspector layouts, controls and states.
- `15-TIMELINE-SYSTEM.md`, `16-SHARED-ACTION-ENGINE.md`, `22-INTERACTION-ENGINE.md`, `35-PLAYBACK-AND-PREVIEW-ENGINE.md` — runtime contracts.
- `36-EXPORT-AND-PUBLISHING.md`, `37-TESTING-AND-QUALITY.md`, `38-IMPLEMENTATION-ROADMAP.md` — output, quality and sequencing.
- `AGENTS.md` — concise persistent coding instructions.

## 22. Technical references and decision status

Reference documentation for dependency evaluation (not a claim of verified repository compatibility):

- PixiJS SVG rendering: https://pixijs.com/8.x/guides/components/assets/svg
- PixiJS graphics and geometry limitations: https://pixijs.com/8.x/guides/components/scene-objects/graphics
- Paper.js: https://paperjs.org/reference/
- WebCodecs: https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API
- Mediabunny format/codec support: https://mediabunny.dev/guide/supported-formats-and-codecs
- Codex repository instructions reference: https://github.com/openai/codex/blob/main/docs/agents_md.md

The approved product direction and previously agreed library shortlist are the basis of this document. Exact package versions, rendering approach, optional dependency adoption, browser targets and implementation details are engineering recommendations pending repository inspection and compatibility tests. No packages have been installed, no repository code has been changed and no tests have been executed by creating this specification.
