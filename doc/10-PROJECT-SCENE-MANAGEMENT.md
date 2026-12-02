# Canopy Studio — Project & Scene Management

**Document:** 10-PROJECT-SCENE-MANAGEMENT.md  
**Status:** Implementation specification; proposed defaults identified below.  
**Audience:** Codex, frontend engineers, product designers and QA.  
**Dependencies:** 01-TECH-STACK, 02-SYSTEM-ARCHITECTURE, 03-DATA-MODELS, 04-STATE-AND-PERSISTENCE, 05-DESIGN-SYSTEM, 06-STUDIO-WORKSPACE-UI, 07-SCENE-MODE-UI, 08-DESIGN-MODE-UI, 09-PROPERTY-PANEL-SYSTEM.

## 1. Objective and boundaries

Implement a functional local-first project and scene management system for educational videos and interactive lessons. A creator should be able to create a project, assemble several scenes, choose backgrounds, organize the lesson sequence, preview it, duplicate reusable work, and reopen the project without losing authored content.

This document owns project lifecycle and scene-level authoring workflows, not vector geometry, object manipulation, individual motion forms, timeline editing algorithms, activity validators or video encoding. Use documents 03 and 04 for canonical models and persistence; document 15 will own detailed timeline mechanics; documents 21 and 35 will own event execution and playback; document 36 will own packaging and export. The future master specification must reconcile any remaining proposed decisions. Do not create alternative implementations of these responsibilities here.

Non-negotiable requirements:

- Exactly two Studio modes: Scene and Design. Video and interactive content coexist in Scene Mode.
- One left navigation rail, one active contextual panel, no permanent right inspector. Project dashboard is an entry route, not a third Studio mode.
- Each scene has an independent timeline. Backdrop is a scene-level property, not a compulsory visual clip.
- Use visual-first controls: thumbnails, compact action menus, segmented choices, direct manipulation and optional advanced settings. Avoid long administrative forms.
- Maintain a single authored project document with stable references. UI panels are views, not separate sources of truth.
- Reuse the same compiler and runtime for preview and learner playback. Authored duration is not elapsed learner time.
- React, TypeScript, SCSS, BEM, reusable components, mock repositories with actual local persistence. No inline application CSS; use the previously approved renderer adapter for dynamic geometry.
- Inspect the existing codebase before replacing working functionality. This is not a source-code audit.

## 2. Ownership and hierarchy

```text
Project
├── Settings (canvas, frame rate, language)
├── Reusable assets, artwork, poses, animations and media
├── Project-scoped variables, lists and timers
├── Ordered scene IDs
│   ├── Scene 01 — Introduction
│   │   ├── Backdrop
│   │   ├── Visual, interactive and audio tracks
│   │   ├── Scene objects, activity instances and clips
│   │   ├── Scheduled actions, event rules and markers
│   │   └── Scene-local data and navigation
│   └── Scene 02 — Count the apples
│       └── Independent scene content
└── Shared references and rules
```

Project-level reusable assets are not owned by a scene merely because that scene references them. Deleting or duplicating a scene must not delete or duplicate reusable media unnecessarily. An authored character asset and its scene instance have different identities; instance transforms, actions and timing are independent. Use normalized maps and explicit order arrays from document 03. Do not maintain a second nested writable scene document alongside those maps.

Keep durable project content, editor preferences, design drafts and runtime sessions distinct. A preview score or temporary object position must never be written back into the lesson simply because the learner completed an activity.

## 3. Project dashboard

Provide an uncluttered entry workspace for creating and reopening projects. The dashboard may use thumbnail tiles because it is a project browser, not the editing inspector. Do not carry dashboard cards into the Studio.

```text
Canopy Studio                                      + New Project
Projects       Recent       Templates (when supported)
Search projects…                           Sort: Last edited ▾

[lesson thumbnail]   [lesson thumbnail]   [New project]
The Number Workshop  Animals & Sounds     Start from blank
Edited 10:42         Edited yesterday
16:9 · 3 scenes      16:9 · 5 scenes
```

Project tile content: thumbnail, editable project name via menu, last committed edit time, scene count and aspect ratio where available. Show a neutral thumbnail fallback for projects without a valid preview. Do not invent a cloud status; local-only projects say Saved locally when durable.

Actions: Open, Rename, Duplicate, Export backup (when supported), Delete. Search names case-insensitively; use stable ID keys; sort by last edited by default with a name-sort option. Recent projects are derived from repository metadata or a separate preference, not copies of project documents. Do not instantiate renderers for every visible tile; use cached thumbnails and lazy loading. Keyboard and pointer access are equivalent. Empty state offers New Project and Import Project if available; loading, storage failure and no-search-results are distinct states.

Project list metadata in document 03 contains ID, name and updatedAt. Scene count, preview thumbnail and aspect ratio are derived metadata or a rebuildable cache; extend the repository contract explicitly if needed. Never make the dashboard cache authoritative for scene content.

## 4. Create Project — visual-first flow

Click New Project to open a compact dialog. The primary choices are name and canvas preset. Do not force a creator to choose Video versus Interactive. Every project can contain both.

```text
New project                                      ×
The Number Workshop [editable]
Canvas size
[ ▭ 16:9 ]  [ ▯ 9:16 ]  [ □ 1:1 ]  [ Custom ]
1920 × 1080                          30 fps ▾
Language: English (India) ▾
                         Cancel   Create project
```

Proposed defaults: 1920×1080 logical pixels, 30/1 fps, language en-IN, one blank scene named Scene 01, solid neutral/light backdrop suitable for a lesson, auto duration. These are defaults to verify with the existing product, not fixed restrictions. Additional aspect presets: 1280×720, 1080×1920, 1080×1080 and custom dimensions. Provide a safe validated range based on renderer capabilities; avoid hardcoding an untested maximum resolution. Show advanced options only when needed.

Validation: trim name, reject empty name, validate finite positive integer dimensions and positive rational frame rate; use BCP 47 language tags. Duplicate project names are allowed because IDs are authoritative. Use existing naming limits if available; otherwise propose 120 characters, with accessible full-name tooltip for truncated names. Generate unique IDs with the existing ID factory. Create a complete valid document using a single factory; no dangling default track references. Commit the project via create-only repository semantics before reporting success. If saving fails, retain the draft and offer retry; do not open a falsely saved project.

Provide a blank project template first. Educational templates are optional extensions of the same creation flow, not another runtime or schema. A template is copied with correct internal reference remapping; the template source remains unchanged.

## 5. Open, rename, close and delete projects

Use the existing repository adapter and document 04's save coordinator. Opening a project must load, validate and migrate the document before changing the active workspace. Preserve the currently open project if loading another fails. Distinguish missing, corrupt, unsupported schema, missing media and storage errors. Offer appropriate recovery or repair rather than silently initializing empty content.

Project title in the top bar supports inline rename. Enter or blur commits a valid changed name, Escape cancels. A rename is one authored command. It does not change the project ID, route identity or references. Dashboard reflects the durable title after save.

Before closing or switching project: finish/cancel active gesture; resolve artwork draft; stop preview/test sessions; flush pending saves; resolve failures using Retry, Export Backup, Continue Editing or explicit discard. Never silently discard. Browser exit protection is best effort, not guaranteed durability. Use document 04's concurrency checks and stale-writer prevention.

Deleting a project is a destructive repository operation, not a scene delete. Confirm with project name and explanation that local data will be removed; suggest backup where available. Coordinate with open tabs, active previews, exports and media garbage collection. Do not promise restoration unless trash or a tested recovery feature exists. Delete the project only after concurrency and durability checks; refresh list after success. If a removal fails, leave the project accessible and report the error. A stale tab must not recreate the deleted lineage through autosave.

## 6. Project settings

Open a compact settings popover or focused dialog from the shared top bar. Group controls visually: Canvas, Playback, Language and Guides. Use preset tiles, paired numeric dimensions and a compact frame rate selector; do not expose schema version or raw JSON to creators.

| Setting | Behaviour |
|---|---|
| Canvas size | Shared project artboard in logical pixels; aspect ratio derived |
| Frame rate | Rational rate for frame display/export; not the canonical millisecond clock |
| Language | Default lesson language; not an automatic translation action |
| Safe area guides | Editor-only guide visibility; follow document 03/04 ownership |
| Project name | Inline rename in shared shell |

For resolution changes, preview the impact before committing. Proposed baseline: preserve logical coordinates by default and warn if objects extend beyond new bounds. An optional explicit Scale Content operation must transform geometry and reference paths consistently, including nested groups, drop zones, tracing regions and motion destinations; do not offer it until lossless behavior is verified. Do not stretch source artwork or silently change timing. Backdrop fit/fill recomputes against the new canvas. The entire change is one undoable command. Frame rate changes affect ruler/frame conversions and export but do not silently retime milliseconds. Avoid storing a separate editable aspect ratio value that can disagree with width/height. Project language changes do not rewrite text or speech configurations already authored.

## 7. Scenes panel — approved layout

Use the existing 52 px navigation rail and single active left panel (320 px default, resizable 280–420 px), per documents 05–07. The scene list remains independent of the editing viewport and bottom timeline. No extra right-side panel or full-screen scene management mode.

```text
Scenes                          +   ···
[thumbnail] 01 Introduction     00:08
[thumbnail] 02 Count the apples 00:12  [selected]
[thumbnail] 03 Well done        00:05
+ Add scene
```

Rows show thumbnail, ordinal, name, effective authored duration and contextual options. Use a restrained interaction indicator if the scene contains an activity. Active selection uses the shared purple selected state, not an oversized card. Support drag reorder, keyboard Move Up/Down, inline rename, double-click to open if needed, and a visible selected row. Row height and thumbnail aspect ratio should adapt to panel width; do not shrink text illegibly. Keep the add control accessible during overflow. Search/filter only when useful for larger projects; reorder in filtered lists must be disabled or have explicitly defined semantics.

Scene menu: Rename, Duplicate, Move Up, Move Down, Edit Background, Scene Settings, Delete. Optional template actions should be hidden until functional. Disable unavailable actions with explanatory accessible text. The active panel and selected entity are separate state; selecting a scene while browsing the list keeps the list open. Explicit Scene Settings opens the left Properties context. Provide breadcrumb/back navigation to Scenes.

## 8. Create and select scenes

Add Scene creates a blank scene after the active scene, or at the end if none selected. Proposed default scene factory: solid backdrop, auto duration, no objects/actions/activities, starter tracks V1, I1, A1 if consistent with the current timeline factory. Additional tracks are dynamic. Do not create invisible dummy clips to establish a duration. Initial effective empty-scene duration is a derived fallback (proposed 5 seconds); see section 13. Use a project-wide unique ID for each scene and independent IDs for all owned records.

Creation is a single command that updates scene map, scene order and appropriate track records. Select the new scene only after the command succeeds. No new timeline engine instance per scene is required; bind the shared timeline to the active scene's IDs. Add scene does not automatically alter explicit branch destinations. If the previous scene follows implicit order, its next destination naturally becomes the new scene.

Selecting a scene is editor navigation, not an authored transaction. Finish or cancel active manipulation, stop or deliberately exit preview, switch active scene ID, restore valid scene-local viewport/playhead preferences, clear stale selection and return to Scene Timeline if the previous object timeline is no longer applicable. Default playhead on first visit is 0 ms. Clamp restored time to the effective authored range. Do not change another scene's data or reset global edit history. Cancel stale thumbnail/render requests using scene ID and revision guards. Audio previews from the outgoing scene must stop unless a deliberate separate library preview policy applies.

When switching to Design Mode for selected artwork, preserve the active scene context; Apply & Return restores it where valid. Design drafts and selection workflows follow documents 04, 06 and 08.

## 9. Rename and reorder scenes

Rename uses inline text with Enter/blur commit and Escape cancel. Duplicate names are valid; distinguish them with thumbnail, ordinal and stable ID. A rename must not change event target IDs or dynamic references.

Reorder changes only `sceneOrder` through one validated command. Never use array indices as IDs. Dragging shows an insertion line; keyboard reordering offers equivalent functionality and announces the new position. Invalid destinations cancel without mutation. Reordering does not change `nextSceneId`, explicit condition destinations, scene data, object timing or reusable assets. Implicit next navigation follows the updated sequence. Show a concise warning when a reorder changes the implicit route or the first scene, especially for branching lessons. Undo restores the original order in one step.

The first scene in `sceneOrder` is the proposed default lesson entry point. A future custom entry point would require a documented schema change, not a parallel UI-only setting. Reorder must not affect a frozen preview session already running; subsequent preview compiles the updated revision.

## 10. Duplicate scene — reference-aware copying

Duplicate Scene must create independent authored content, not a second row pointing to the same scene. Retain reusable asset references (character artwork, poses, animations, media) and project-scoped data definitions. Remap all scene-owned entity IDs and internal references, including nested objects, track/clip IDs, activity targets, scheduled actions, keyframes, markers, rules, scene/activity-scoped variables, lists, timers, conditions, data bindings and any registered sub-entity IDs. Use schema-aware reference traversal, never a blanket string replace or JSON copy with only the scene ID changed.

Proposed navigation policy: preserve explicit outgoing destinations to other scenes; remap explicit self-references to the duplicated scene; do not redirect incoming references from other scenes. Implicit next navigation follows the new order. Insert copy after original and name it `Original name copy` with a readable suffix if necessary. Show a summary if explicit destinations or shared project-scoped variables are retained. A template/duplicate must not copy live learner answers, scores, active timers, editing selection or runtime snapshots.

```ts
// Illustrative service contract; import actual types from document 03 implementation.
interface DuplicateSceneResult {
  sceneId: SceneId;
  warnings: readonly string[];
}
// Called inside the command transaction, not directly by a component.
// allocateOwnedIds -> cloneOwnedRecords -> remapTypedReferences -> validate -> commit
```

Use two-pass copying: collect ownership closure and allocate new IDs first; then clone and rewrite references. Validate every target's existence, ownership, compatible kind and scope. If an unsupported extension contains references that cannot be safely remapped, reject with a clear diagnostic rather than ship a partially broken scene. Commit all records and order updates atomically as one history entry. Undo removes only the cloned records; redo restores the same IDs if valid. Never mutate the original scene or duplicate media bytes solely for duplication.

Example: Scene 02 contains Hen A and Apple A, a Tap activity that targets Apple A and a correct-answer action on Hen A. Scene 02 copy gets Hen B, Apple B and a new activity referencing Apple B, with its action targeting Hen B. Both hens may reference the same reusable character asset. Moving Hen B must not change Hen A. A project-level Score variable remains shared by both definitions; per-scene counters are independent.

## 11. Delete scenes and repair dependencies

Deleting a scene affects more than the visible row. Build a dependency report before committing: explicit incoming `nextSceneId`, navigation actions and rules, conditional branches, any supported cross-scene references and scope dependencies. Ordinary implicit-order navigation is recalculated and should be summarized when relevant. External references must be distinguished from owned records that will be removed.

```text
Delete “Count the apples”?
This scene contains 6 objects, 1 activity and 2 audio clips.
2 other scenes navigate here.
[ Review affected links ]
                         Cancel   Delete & repair…
```

Do not silently redirect explicit branches. Offer a focused impact list with explicit replacement destination, remove/disable affected navigation rule where supported, or Cancel. Require all references to be valid after the operation. If replacement would create an invalid target or an unbounded immediate cycle, reject it. Existing deliberately authored learner-driven loops are not automatically errors; follow the event engine's cycle rules. If repair is not supported yet, block deletion and tell the creator how to repair the relevant rule manually.

Proposed final-scene policy: allow removing the last scene and show an empty project with Add Scene; Preview and lesson export are unavailable until at least one valid scene exists. If the existing runtime requires at least one scene, use a clearly documented alternative that prevents final-scene deletion, rather than silently replacing it. Confirm this policy during implementation.

Delete the scene-owned closure and update scene order in one transaction, keeping reusable assets and project data intact. Choose the next remaining scene, otherwise the previous one, as a UI fallback; this fallback is not authored navigation. Clear invalid selection and pending scene preview. Undo restores the exact scene, references and order; retained media must remain available according to history/recovery GC policy. Deletion failure must leave the original project unchanged.

## 12. Duplicate entire project

Use document 04's independent project duplication policy. A new project has a new project ID and create-only save semantics. Preserve internal relationships; remap IDs according to repository/global identity rules using a consistent schema-aware mapping. Clone editable artwork, poses, animation definitions, variables and scene records independently. Immutable media blobs may be shared only if repository GC tracks all project/history/export roots. Do not share mutable artwork between two independent projects merely to save space. New project has fresh creation metadata and independent revision lineage; do not copy history or runtime results. Do not reuse the source project's writer lock.

Show success only after the copy is durable. If insufficient storage, offer retry or backup, leaving original untouched. Project duplication and scene duplication should reuse the same reference-remapping utility with different ownership boundaries.

## 13. Scene settings and duration

Scene Properties is a contextual left panel. It should show scene name, thumbnail, background, duration and navigation summary. Scene settings are not a long form.

```text
Scene 02 · Count the apples
Background      [garden thumbnail]  Replace
Duration        [ Auto | Fixed ]     12.00s
Next scene      In sequence ▾
Transition      None ▾  (if supported)
```

Use the existing discriminated duration model: `{ mode: 'auto' }` or `{ mode: 'fixed', endMs }`. Effective authored duration comes from one shared function used by scene row, timeline ruler, preview and export. Auto mode derives the maximum end of enabled relevant clips and approved scene-level scheduled content. Instant events at a boundary must follow the shared scheduler's documented endpoint policy. Use a proposed 5-second fallback only when no relevant timed content exists; do not persist an additional conflicting duration field. Fixed mode has a validated positive end in integer milliseconds. Switching Auto to Fixed seeds from the current effective duration; returning to Auto recalculates. Exact input supports timecode/seconds with canonical conversion. Show read-only effective duration in Auto.

If fixed end cuts off clips or actions, show an impact summary, warn about out-of-range content and retain authored data unless the user explicitly chooses a supported trim operation. Do not delete or proportionally retime effects automatically. Validation should prevent a fixed scene ending before an activity that must execute, unless a valid repair is applied. A fixed end constrains authored evaluation, not the maximum wall-clock duration of a blocking activity. Preserve local timing when a scene is reordered or duplicated.

Example: visual end 8000 ms, narration end 10000 ms, interaction activation at 9000 ms. Auto duration derives the relevant authored ends (including the activation clip) according to document 15, not the time a child spends answering. If a learner takes 20 seconds at a blocking checkpoint, elapsed lesson time can exceed authored duration. Never extend the timeline by storing that learner wait in the project.

## 14. Backdrop management

Background is a scene-level property. Use the `Background` union defined in document 03: solid color or asset reference with fit/fill/stretch. Do not create a V-track clip solely for a backdrop. The Layers panel may show a distinct backdrop row, but it is not an ordinary object ID. Render behind visual objects throughout the scene.

Visual UI: preview thumbnail, color swatch or asset name, Replace button, contextual Fit/Fill/Stretch presets and Edit in Design for eligible artwork. Add a compact Clear/Reset action that returns to the default solid backdrop, not a dangling asset reference. The existing Asset Library remains in Scene Mode. Uploading/importing background assets uses the shared asset service; do not embed blobs in scene JSON. Drop an asset onto a designated backdrop target only after showing whether it will become a background or an ordinary object.

Fit preserves aspect ratio and may letterbox; Fill preserves aspect ratio and crops; Stretch intentionally changes aspect ratio. Define uncovered region and crop alignment consistently with renderer (proposed centered, using a documented neutral fill). Advanced crop position, gradients or video backgrounds are extensions requiring canonical model support; do not pretend the current background union supports them. A background can be created in Design Mode when no object is selected, saved as reusable artwork and applied to the current scene explicitly. Editing a shared background must offer Update Shared Artwork versus independent copy when appropriate; preserve other scenes unless the creator chooses shared update. Do not add motion or activity controls to Design Mode.

## 15. Scene navigation and transitions

Use stable SceneId destinations. Baseline navigation: explicit `nextSceneId` when set; otherwise next scene in ordered sequence; at final scene without destination, complete lesson. Manual navigation actions and conditional branches are handled by the shared action/event/navigation runtime. UI labels use names and thumbnails, but stored targets are IDs. Do not store numeric row indices or separate destination names.

Provide Next Scene picker with In sequence, eligible scene thumbnails and clear explicit override. A terminal End Lesson override distinct from implicit order requires the action system or a future schema extension; do not encode it using an invalid SceneId. For branching scenes show a compact summary and Open Mapping link rather than a second independent rule editor. Define event priority and completion semantics in documents 21 and 35; project management must not invent a competing dispatcher. Runtime must ensure one scene-entry transaction per accepted transition, cancel outgoing activity subscriptions, stop or correctly hand off audio and initialize scoped data according to the shared lifecycle. Project variables persist across scene transitions within the same learner session; resets follow explicit data scope policy.

### Transition extension (proposed, not baseline model)

The supplied `Scene` contract currently has no transition field. Do not add transition UI with fake functionality or introduce a second transitions store. Proposed extension after approval: a single outgoing transition descriptor owned by the source scene, with None/Cut, Fade or Dissolve, Slide and Wipe presets, optional direction where applicable, duration and easing. A transition is a render operation between scene states, not an extra object clip. Define whether a fade is to a color or a cross-dissolve; do not treat them as interchangeable. For branching, resolve destination first and use source transition unless an explicit future edge override is documented. Default Cut has zero extra transition time. Non-cut timing policy, audio handoff, overlap, interaction gating, export duration and seek reconstruction must be specified in the timeline/playback documents and added to the canonical schema with migration before implementation. Until then, show only supported Cut/None behavior, or hide transition controls entirely. Never claim smooth transitions work simply because their menu renders.

## 16. Scene thumbnails and previews

Generate thumbnails from authored scene state using a shared renderer snapshot at a deterministic representative time (proposed first visible frame or creator-selected cover time if later supported). Do not run learner input actions or award scores to generate a thumbnail. Hide editing overlays, correct-answer annotations, selection handles and debug guides. If the first frame is empty, use a deterministic authored visible frame or neutral fallback; do not execute blocking activities to advance. Project cover can derive from the first scene's thumbnail until a distinct cover feature is approved.

Cache thumbnails keyed by project ID, scene ID, revision/content fingerprint and renderer settings. Cache is derived, disposable and not a canonical field. Debounce expensive generation, prioritize selected/visible rows, use worker/offscreen rendering only when compatible. Guard results against stale revisions and deleted scenes. Release object URLs and GPU resources on eviction. Thumbnail failure must not block autosave or scene editing. Use accessible text independent of thumbnails. Project preview opens a frozen authored revision; scene preview starts at the selected scene or playhead only if the runtime supports correct state reconstruction. Clearly differentiate Preview Lesson, Play Scene and Test Interaction. Switching authored scenes must not mutate an existing student session.

## 17. Scene templates and reusable content

Baseline Add Scene supports blank scenes and Duplicate. Optional templates (Introduction, Question, Celebration, Story Choice) should be validated authored fragments with a compatible version, preview thumbnail and declared asset dependencies. Instantiate with new IDs and explicit references to existing or imported assets. Reuse the duplication/remapping utility and transaction pipeline. Do not silently overwrite project-scoped variables with template defaults; offer reuse when types match or create an independent named definition with remapped bindings. Missing assets produce a repair workflow before committing. Templates are content, not new modes or engines. Question banks and advanced adaptive templates are future work, not required to finish baseline scene management.

## 18. Commands and service integration

Commands mutate the canonical project document through the shared history and validation layer. UI dispatches intent, never edits normalized maps directly. Suggested command names are illustrative and should be adapted to existing names:

| Command | Atomic effect |
|---|---|
| RenameProject | Update validated name |
| UpdateProjectSettings | Update settings with impact policy |
| AddScene | Create scene + owned starter records + order entry |
| RenameScene | Update scene name |
| ReorderScene | Change order only |
| DuplicateScene | Clone ownership closure and remap references |
| DeleteSceneWithRepair | Repair external dependencies and remove owned closure |
| SetSceneBackground | Replace valid backdrop descriptor |
| SetSceneDuration | Change duration discriminant/end |
| SetNextScene | Set or clear explicit destination |

Create/open/duplicate/delete entire project are repository lifecycle operations, not ordinary in-document undo commands. Use existing `ProjectRepository` ports in document 03 (`load`, `save`, `list`, `remove`) and revision-aware semantics from document 04. Do not add independent project API clients for different screens. Extend the service interface only if metadata, transaction or concurrency requirements genuinely require it. Use MSW/mock services and Dexie/IndexedDB according to the approved stack; sample fixtures seed only on explicit creation or first-run policy, never overwrite existing edits on reload.

History: every successful authored command generates one history entry and revision; navigation, hover, thumbnail generation, panel selection and playhead movement do not. A multi-record deletion or duplication is one transaction. Failed validation leaves revision, history and document unchanged. Autosave subscribes to committed authored changes. Undo/redo must restore references and revalidate active selection. Draft artboard history is separate until Apply & Return commits an authored transaction. No unrelated changes should be folded into a scene rename or reorder command.

## 19. UI component responsibilities

Use existing shell, shared components and design tokens. Suggested feature module paths (adapt to current repository):

```text
src/features/projects/
  components/ProjectBrowser.tsx
  components/ProjectTile.tsx
  components/CreateProjectDialog.tsx
  components/ProjectSettings.tsx
  services/projectLifecycle.ts
  factories/projectFactory.ts
src/features/scenes/
  components/ScenesPanel.tsx
  components/SceneRow.tsx
  components/SceneProperties.tsx
  components/BackgroundPicker.tsx
  components/SceneDependencyDialog.tsx
  components/SceneDestinationPicker.tsx
  commands/sceneCommands.ts
  factories/sceneFactory.ts
  selectors/sceneSelectors.ts
  services/sceneDuplication.ts
  services/sceneDependencies.ts
  services/sceneThumbnails.ts
```

Keep existing shared `PropertySection`, `PropertyRow`, `ThumbnailPicker`, `NumericScrubInput`, `IconGroup`, `AssetPicker`, dialog and popover components. Use SCSS and BEM, e.g. `.scenes-panel`, `.scenes-panel__header`, `.scene-row`, `.scene-row--active`, `.scene-row__thumbnail`, `.scene-row__name`, `.scene-row__duration`. Use semantic buttons and lists with keyboard-accessible reorder. No inline application CSS, no hard-coded duplicated tokens, no invented right-side inspector. Responsive layout follows document 06. Avoid introducing additional libraries when existing drag-and-drop and virtualization tools suffice.

Components must subscribe to narrow selectors (active scene, row metadata, effective duration, relevant dependencies) rather than re-rendering the whole Studio for every timeline tick. Compute dependency indexes and thumbnail caches outside rendering components; invalidate on appropriate authored revision changes. Keep project route and state IDs synchronized without infinite navigation effects.

## 20. Example end-to-end creator workflow

1. Create The Number Workshop using 16:9 and 30 fps. Project saves locally with Scene 01.
2. Rename Scene 01 to Introduction; apply a garden backdrop from the Asset Library. Add hen and narration using Scene Mode. Timeline reflects authored object/audio ranges.
3. Add Scene 02, Count the apples. Add five apples, a basket and a Counting activity. Configure feedback and project score using shared Activity/Data systems.
4. Add Scene 03, Well done. Display dynamic score and a celebration animation.
5. Duplicate Scene 02 to create another counting question. Verify new activity references new objects while reusable hen artwork remains shared. Edit the copy without affecting original.
6. Reorder scenes; implicit playback order changes, explicit branches remain stable. Use Mapping for advanced conditional navigation.
7. Select Scene 02 backdrop and enter Design Mode. Edit artwork, choose scope of update, Apply & Return. Scene timing and object positions remain intact.
8. Preview the lesson. Blocking interaction pauses authored timeline while learner responds. Score changes only in runtime. Continue to next scene after the configured completion policy.
9. Save/reload. Scene names, order, references, backgrounds, duration and navigation remain valid. Undo/redo behavior follows document 04.
10. Export a backup through the approved packaging service when supported. Reopen a duplicate project and verify independent editable content.

## 21. Failure states, accessibility and performance

Use compact inline messages for invalid name, unsupported dimensions, missing backdrop, unavailable media or invalid destination. Use dialogs only for consequential choices such as delete repair, resolution impact and unsaved draft resolution. Failed repository operations retain unsaved work and expose Retry/Backup/Continue Editing as appropriate. Avoid a blocking modal for routine autosave. Use actual save status, never optimistic durable labels.

Every scene row and icon button has an accessible name. Provide visible focus, keyboard selection and reorder, screen reader announcement of changed order and selection, reduced-motion support for UI transitions, and sufficient contrast. Color alone does not indicate active scene or invalid target. Preserve focus after menu close and after deletion (next/previous row or Add Scene). Dialogs trap focus appropriately and return it to the initiating control. Do not intercept text editing shortcuts while an inline rename input is active.

At 1024 px desktop width, respect left panel collapse/overlay policy; no horizontal body overflow. At reference sizes 1920×1080 and 2560×1600, maintain a large canvas. Test long scene names and Tamil/English labels. Use virtualized lists only when actual scale warrants it, preserving keyboard access. Do not rerender all thumbnails or rebuild the whole scene graph on playhead updates. Dispose inactive scene resources without releasing media needed by another active preview/export. Measure representative large projects before setting performance budgets; proposed stress fixture: 100 scenes, mixed assets and a branching subset, not a guaranteed supported maximum.

## 22. Acceptance criteria and test matrix

| Test | Expected result |
|---|---|
| Create blank project and reload | Valid document, starter scene and actual durable save |
| Invalid name or dimensions | Clear validation; no partial project |
| Open corrupted or unsupported project | Recovery/repair error; current valid project retained |
| Rename project/scene | Stable IDs, one history entry, persistence |
| Add scene | Independent records and timeline; correct insertion |
| Switch scene | Canvas/timeline/selection resolve correct scene; no mutation |
| Reorder scene | Only order changes; explicit destinations unchanged |
| Duplicate scene with nested groups/actions | All owned IDs remapped; source unchanged |
| Duplicate activity with scoped data | Local bindings remapped, shared project definitions retained |
| Duplicate scene with explicit self-link | Link remaps to copy; external incoming links unchanged |
| Delete referenced scene | Impact report; cancellation or explicit valid repair |
| Delete scene then undo | All records and references restored |
| Delete last scene | Approved empty-state or minimum-scene policy enforced |
| Set background/replace/reset | No mandatory backdrop clip; shared media preserved |
| Auto/fixed duration | Same effective time in row, timeline and preview |
| Fixed duration clips content | Warning; original authored content retained |
| Blocking activity wait | Learner elapsed time does not mutate authored duration |
| Preview and reorder | Frozen runtime snapshot unaffected |
| Duplicate project | Independent editable content, valid media references |
| Save failure/concurrency conflict | No silent data loss or stale overwrite |
| Switch project with dirty design draft | Explicit apply/discard/cancel workflow |
| Thumbnail stale result | Cannot overwrite newer scene or recreate deleted cache |
| Keyboard-only navigation | Add, select, rename, reorder and delete repair accessible |
| Responsive layout | No permanent right inspector, canvas remains usable |

Unit tests: factories, order invariants, typed reference remapper, dependency closure, duration selector, destination resolver. Integration tests: commands + history + repositories, scene switching, draft lifecycle, compiler snapshot isolation. Playwright: complete example workflow with reload, rename, duplicate, delete repair and preview. Verify actual runtime behavior rather than screenshot-only assertions. Run typecheck, lint and relevant tests. Test legacy migration with real fixtures if available; do not invent legacy schema versions.

## 23. Implementation order and definition of done

Phase A: inventory existing project/scene APIs, models, factories, timeline binding and repository. Identify conflicts; use compatible contracts from documents 03/04. Phase B: project dashboard/create/open/rename with durable local persistence. Phase C: Scenes panel, add/select/rename/reorder and contextual scene properties. Phase D: reference-aware duplicate/delete with repair, history and persistence. Phase E: backdrop editing, canonical duration and navigation summary, integration with preview. Phase F: thumbnails, responsive behavior, accessibility and regression tests. Phase G (optional later): templates, named project versions and non-cut transitions after schema/runtime approval.

Before marking a phase complete, demonstrate the actual workflow in the existing application, report commands/tests run and failures, and document deviations. No nonfunctional controls presented as finished. Do not implement all future feature documents inside this module. Do not replace a working timeline or runtime solely to support scene management. Keep all user-visible controls visual-first and contextual.

Open decisions to verify: blank scene duration and starter tracks, final-scene deletion policy, project size limits, default background color, template/version history scope, thumbnail representative frame, transition schema/timing, existing ID uniqueness and command naming. These are proposed engineering defaults, not claims about the repository. Baseline Cut navigation and shared canonical duration are required; advanced transition menus must remain unavailable until their data and playback contracts are complete.

**Completion principle:** one project document, independent authored scenes, reusable assets, reliable local saves, explicit reference repair and a professional visual-first management experience.
