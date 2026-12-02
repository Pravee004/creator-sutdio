# Canopy Studio — State Management & Persistence

**Document:** 04-STATE-AND-PERSISTENCE.md  
**Status:** Implementation specification; repository compatibility review required  
**Dependencies:** 01-TECH-STACK.md, 02-SYSTEM-ARCHITECTURE.md, 03-DATA-MODELS.md  
**Audience:** Codex and Studio developers

## 1. Objective and scope

Implement reliable editing, local project storage, history, recovery and mock service integration for Canopy Studio. A creator must be able to create a lesson, edit it in both workspaces, preview it, close the browser and reopen the same authored lesson with all supported media and relationships intact.

This is a local-first, mock-backend development phase. Do not require a real server, login, cloud database or network connection for local editing. A future API adapter must be replaceable without rewriting the editor. Browser storage is not a guaranteed permanent backup; provide project backup/export and clear failure states.

Preserve the approved two modes: Scene (video and interactive together) and Design (isolated artwork). Preserve the left navigation and contextual inspector, spacious central canvas, bottom timeline and visual-first controls. This file defines state and storage behaviour, not new screen layouts or activity properties. Use the subsequent UI and feature specifications for their detailed appearance.

### Non-negotiable invariants

- One canonical authored project document; never keep separate editable timeline, inspector, storyboard or Mapping copies.
- All authored mutations pass through validated commands; UI controls never write repositories directly.
- Every authored transaction increments the project revision once; persistence alone does not alter authored values.
- A visual clip owns its scene lifetime; object-local effects own their timing. Duration is derived consistently.
- Asset bytes are immutable blob resources, separate from project JSON and history patches.
- Preview, Test Interaction and the student player use isolated runtime sessions; they cannot modify authored definitions.
- Save status reflects actual durable storage success, not merely an in-memory update or a dispatched request.
- Undo/redo, deletion, import, migration and recovery must preserve reference integrity.
- Failed saves never silently discard edits or pretend success.
- React, TypeScript, Zustand, Immer where useful, Zod, Dexie/IndexedDB, mock adapters, reusable components and SCSS/BEM; no inline application styling. Follow the geometry exception policy in the technology specification.

## 2. State ownership matrix

| State | Owner | Persistence | Undoable? |
|---|---|---|---|
| ProjectDocument and authored records | Project store | IndexedDB, project backup | Yes |
| Selection, active scene/tool, mode, left panel | Editor session | Optional resume metadata | No |
| Panel widths, zoom, collapsed sections | Workspace preferences | Small local preferences | No |
| Pointer gesture, hover, selection marquee | Transient interaction store | Never | No; final gesture commit is undoable |
| Artwork/pose editing draft | Design draft session | Optional separate recovery record | Draft-local history |
| Student responses, score, attempts, timers | Runtime session | Not in project autosave | No |
| Compiled scene and duration indexes | Derived cache | Rebuildable | No |
| Textures, audio nodes, object URLs | Resource manager | Never | No |
| Pending saves, errors, saved revision | Persistence coordinator | Storage metadata as appropriate | No |
| Undo/redo patches | History manager | In memory for baseline | Not itself an authored change |

Do not create one Zustand store per property or activity type. A shared project store and clearly scoped editor, draft, runtime and persistence state are sufficient. Physical store splitting is allowed for performance, but ownership must remain explicit. No duplicated project records inside component state.

## 3. Suggested module boundaries

```text
src/
  stores/
    projectStore.ts
    editorSessionStore.ts
    preferencesStore.ts
    designDraftStore.ts
    persistenceStore.ts
  commands/
    commandDispatcher.ts
    transaction.ts
    handlers/
  engines/history/
    historyManager.ts
    historyResourcePins.ts
  repositories/
    contracts/
    indexeddb/
      database.ts
      projectRepository.ts
      blobRepository.ts
      commitCoordinator.ts
    memory/
  services/
    projectService.ts
    assetService.ts
    autosaveCoordinator.ts
    recoveryService.ts
    migrationService.ts
  mocks/
    fixtures/
    handlers/
  validators/
    projectSchema.ts
    referenceIntegrity.ts
  runtime/
    session/
  workers/
  tests/                         # or repository's existing test location
```

Names are illustrative. Reuse existing compatible modules rather than introducing parallel stores or duplicate repository abstractions. Domain models must not import React, IndexedDB, MSW or renderer internals. Runtime must not import editor panels. The persistence adapter may depend on schemas and repository contracts, not the other way around.

## 4. Canonical project store

Use `ProjectDocument` from 03-DATA-MODELS.md with normalized maps for scenes, assets, artworks, poses, animations, objects, tracks, clips, activities, actions, rules, variables, lists and timers. Preserve branded IDs and canonical integer millisecond timing unless the documented repository compatibility process requires migration.

The store owns the currently open project and exposes read-only selectors plus a controlled command dispatcher. Avoid generic unrestricted `set(path, value)` access to domain fields. The persistence coordinator subscribes only to successful authored commits; opening a panel or playing preview must not schedule a project save.

```ts
// Illustrative store projection; import the existing domain contracts.
interface ProjectStoreState {
  document: ProjectDocument | null;
  lifecycle: 'closed' | 'loading' | 'ready' | 'error';
}
interface CommitNotification {
  projectId: ProjectId;
  previousRevision: number;
  revision: number;
  commandLabel: string;
  changedEntityIds: readonly string[];
  origin: 'edit' | 'undo' | 'redo' | 'migration';
}
```

Use immutable updates and structural sharing. Preserve reference equality for unaffected maps/entities. Use targeted selectors for the selected object, visible clips and applicable property sections. Never subscribe the entire Studio shell to the full project on every pointer movement. Do not store Blob, Promise, Map, native audio objects, DOM elements or functions inside serialized project records. Temporary lookup Maps are valid in derived services.

### 4.1 Derived selectors

Compute selected objects, visible layers, active track order, applicable controls, effective duration, object-local time, motion summaries, asset usage, dynamic binding metadata and validation diagnostics from canonical records. Use memoization by relevant entity revision/identity. Derived caches must be disposable and reconstructable; do not write their values back into the source document merely to simplify rendering.

### 4.2 Cross-panel example

When the creator changes a Move action start time in the left inspector, a typed command modifies that action. The Object Timeline reads the same action and updates its range. Preview compilation invalidates the affected schedule. Scene Timeline still displays the object clip, not a new motion clip. Autosave writes the new document revision. There is no `motionPanelState.startTime` persisted separately.

## 5. Command and transaction architecture

All authored edits have a semantic command: create scene, rename object, move selection, change fill, group objects, move or trim clip, add motion, edit keyframe, configure activity, create variable, edit rule, apply artwork draft, upload asset reference, duplicate or delete entity.

Command execution sequence:

1. Resolve project and entity IDs against the current document.
2. Validate active context, lock/edit restrictions, compatible target, base revision and input types.
3. Build the proposed update using immutable state/Immer.
4. Validate invariants and affected relationships before publishing.
5. Apply all changes atomically or none; increment revision and update authored modification timestamp.
6. Record forward/inverse history information and required asset pins.
7. Notify selectors, renderer and compiler of affected entities.
8. Reconcile invalid transient selections and schedule autosave.

Commands may return structured diagnostics using the existing `EditorCommand` / command result conventions in 03-DATA-MODELS.md. Do not redefine domain unions here. A rejected command changes neither project nor history. For multi-object edits and related graph updates, use a single transaction. If one item is unsupported, apply an explicitly documented compatible-subset policy or reject the operation with an actionable message; never silently skip items.

### 5.1 Revision semantics

`ProjectDocument.revision` is a monotonically increasing safe integer within a project lineage. Undo and redo create new revisions even if content matches an older revision. Loading an existing document does not increment revision. Saving the same snapshot does not increment revision. `schemaVersion`, IndexedDB database version and export format version are independent from authored revision.

Capture a command base revision at gesture/draft start when needed. If intervening edits change its target, revalidate or cancel with explanation; never replay stale numeric values blindly. A future collaborative backend may add its own concurrency token, but local baseline uses the documented expected previous revision contract.

### 5.2 Gestures and continuous controls

| Operation | During interaction | Commit |
|---|---|---|
| Object drag/resize/rotate | Temporary geometry overlay and live inspector | One transaction on release |
| Slider/color scrub | Live visual overlay | One transaction on release/accept |
| Timeline trim or move | Temporary range, snap preview | One transaction on release |
| Keyframe dragging | Temporary keyframe positions | One transaction on release |
| Text/numeric entry | Local text buffer, parsed preview if valid | Enter/blur or explicit confirmation |
| Multiple related actions | Staged configuration | One valid transaction |
| Artwork Apply & Return | Isolated draft | One project transaction |

Escape or pointer cancellation discards the overlay and restores committed state. Invalid text must not commit NaN, Infinity or an out-of-range value. Handle pointer capture loss, window blur, touch cancellation and component unmount. Ensure saving or navigating while a gesture is active either completes the valid gesture or explicitly cancels it. Do not record a history entry per animation frame.

## 6. Visual-first editing state

The data model is not a UI form schema. Continue using Figma-inspired expandable sections in the approved left contextual inspector. A plus adds a motion, fill, stroke or effect; a chevron expands an existing section. Use thumbnail pickers, icon groups, segmented choices, compact numeric scrubbing, sliders, visual presets, direct canvas interaction and contextual popovers. Dropdowns are allowed when useful, but avoid long stacked forms and expose advanced options progressively.

Every control reads through a selector or a temporary gesture overlay and commits through the same typed command. UI state such as expanded sections, open dropdowns, search text and hovered presets must not become authored lesson data. Multi-selection uses a tagged mixed-value representation, not an ambiguous text value. A mixed value is replaced only when the creator explicitly edits it.

Example: Bounce height slider previews the selected object visually; on release it commits the height value once. Speed and direction presets use compact controls. The saved action retains the canonical settings; the panel's open/closed state belongs to preferences. The duration remains owned by the action's timeline range, not a second editable duration input.

Accessibility: provide keyboard-equivalent controls, meaningful labels, focus restoration and clear inline validation. Do not require dragging as the only way to edit values. A save error should not be represented by color alone.

## 7. Undo and redo

Use one project-level history across Scene Mode, scene switching, Scene Timeline, Object Timeline, properties, layers and Mapping. Use separate history only for uncommitted Design Mode drafts. Immer patches/inverse patches or reversible semantic commands are suitable; select one implementation after testing existing history compatibility.

```ts
interface HistoryEntry<Patch> {
  id: string;
  label: string;
  forward: readonly Patch[];
  inverse: readonly Patch[];
  affectedEntityIds: readonly string[];
  retainedBlobIds: readonly BlobId[];
  committedAt: string;
}
```

Patch paths and values must be generated by trusted command execution, never accepted directly from imported lesson files. Do not include project revision or save metadata in reversible domain patches; assign a new revision on undo/redo. Do not store complete binary assets in patches.

### History rules

- Successful edit pushes an undo entry and clears redo; failed/no-op edits do neither.
- Undo applies inverse changes atomically, validates, updates derived data and schedules a save.
- Redo applies forward changes with the same integrity checks.
- New edit after undo invalidates the redo branch and releases its resource pins when safe.
- Switching scenes or timeline views does not clear history. Opening a different project does not reuse the old project's history.
- Selection, zoom, hover, panel toggles, seeking, play/pause, runtime scoring and autosave are not undoable authored edits.
- Grouping, duplicating with remapped references, applying a design draft and cascading deletion each form one meaningful history entry.
- History restores IDs and reference relationships, not merely visual appearance.
- When a removed asset can be restored by undo, its original blob remains protected from garbage collection.
- Baseline history is session-scoped; reopening a project restores saved content but starts a new undo stack. Clearly document this limit. Persistent history/version browsing is a later feature, not a promise of baseline undo across reload.

Proposed initial limits: 100 undo entries and an approximately 32 MiB patch budget per open project, configurable after profiling. Measure approximate memory and prune oldest complete entries, not pieces of a transaction. If a single edit exceeds the budget, preserve that one entry when feasible or disclose the limitation before committing a destructive operation. Release pins only when no current, saved, recovery or history root needs the bytes.

Keyboard shortcuts: Ctrl/Cmd+Z for Undo, Ctrl/Cmd+Shift+Z and platform-appropriate Ctrl+Y for Redo. Native text editing takes precedence while typing in a text control. In Design Mode, route undo to draft history until Apply & Return; then the whole applied change becomes a project-level undo entry. Show disabled states and accessible tooltips, optionally with the next command label.

## 8. Design Mode draft lifecycle

Use `DesignDraft` and `EditorSession` from the data-model document. Entering Design Mode with a selected character, object or background opens a draft of that artwork; no selection opens the Character/Object/Background creation chooser and a new draft. Do not mutate the original project artwork during editing.

1. Capture project revision, asset/pose identity and base artwork revision.
2. Create an isolated draft with structural sharing or a safe copy; never share mutable node objects with the saved artwork.
3. Run artwork commands against draft state and maintain draft-local undo/redo.
4. Preview draft edits in the isolated artboard. Any optional scene context preview is read-only.
5. Apply validates artwork geometry, pose registration, relationships, required assets and revision compatibility.
6. For shared artwork, explicitly offer updating shared instances or creating an independent copy when relevant. Show affected usage before commit.
7. Commit artwork, new asset references and any requested scene assignment atomically. New artwork becomes an asset; insertion into a scene is a separate intentional choice unless included in the explicit creation workflow.
8. Return to Scene Mode, restore a valid selection and invalidate affected renderer/thumbnail caches.

Cancel or close with dirty draft must offer Apply, Discard or Continue Editing. Do not silently discard. Draft-local autosave recovery, if enabled, stores a separate draft checkpoint keyed by project ID and draft ID with base revision and referenced blobs. It does not change the project revision or claim the project artwork is saved. Display distinct status such as Draft recovered or Unapplied changes.

If the original artwork changed since entry, check actual affected artwork revision and dependencies; do not reject harmless changes elsewhere merely because the overall project revision advanced. Conflicting artwork updates require explicit reload, save as copy or a supported conflict resolution; never overwrite silently. Recovered drafts follow the same validation.

## 9. Runtime state isolation

A preview/test/player run consumes an immutable compiled snapshot of a validated project revision. It creates its own runtime session containing clock, active scene, activity state, answers, variable values, attempts, timers, applied feedback, action execution IDs, audio state and navigation history.

Runtime state must never be persisted by project autosave. A correct answer that awards 10 points updates the runtime variable value, not its authored initial value. Reset Preview creates a clean run according to authored initialization rules. Retry resets only the configured attempt-scoped state, not unrelated project-scope progress. Prevent repeated execution using the event execution identity and reward policy defined in the data model.

The editor can continue to hold its authored project while preview is active. Choose an explicit preview policy: baseline preview remains pinned to its starting revision; after editing, show Restart Preview to apply changes. Do not silently switch a live student's runtime to a different document revision. Static authoring scrubbing may re-evaluate updated authored state without executing student events or awarding scores. Event-dependent scrubbing requires replay/checkpoints or a documented reset; never invent past child answers.

Stopping the run cancels timers, pending audio, queued callbacks, recognition/recording and scene transitions, then disposes runtime resources. Runtime callbacks carry a run/scene token so stale callbacks cannot affect later runs. Student progress persistence, if added, must be separate from authoring storage, explicitly scoped and reviewed for privacy. Do not persist raw child microphone recordings or transcripts by default; use synthetic mock data only. Never include student responses in project backups, diagnostic logs or fixtures.

## 10. Repository and mock service design

Keep the existing `ProjectRepository` and `BlobRepository` ports from 03-DATA-MODELS.md:

```ts
interface ProjectRepository {
  load(id: ProjectId): Promise<ProjectDocument | null>;
  save(doc: ProjectDocument, expectedPreviousRevision: number | null): Promise<void>;
  list(): Promise<{ id: ProjectId; name: string; updatedAt: ISODate }[]>;
  remove(id: ProjectId): Promise<void>;
}
interface BlobRepository {
  put(blob: Blob): Promise<BlobRef>;
  get(id: BlobId): Promise<Blob | null>;
  remove(id: BlobId): Promise<void>;
}
```

Use a project/asset service and commit coordinator to implement multi-record operations and safe deletion. Direct BlobRepository.remove calls are restricted to validated garbage collection or explicit staged-upload cleanup. Domain command handlers should not depend on Dexie transactions; the coordinator translates a validated snapshot and resource plan into storage operations. A future adapter may use a manifest/commit token to achieve equivalent atomic visibility without a single database transaction.

| Adapter | Use |
|---|---|
| In-memory repository | Unit tests, isolated stories, temporary demo sessions with clear nonpersistent label |
| IndexedDB via Dexie | Default functional local authoring persistence |
| MSW HTTP adapter | Optional mock network boundary when the app already uses HTTP contracts |
| Future remote repository | Production backend, not implemented in this phase |

Do not route IndexedDB through fake HTTP purely for appearance. If MSW is used, its handlers should delegate to the same local repository or an explicitly isolated test repository. Avoid independently mutable mock JSON and IndexedDB copies. Test adapters return independent immutable snapshots or structured clones, not a shared mutable fixture instance.

### 10.1 Mock fixtures

Provide a deterministic fixture factory, not hard-coded data in UI components. Sample project: The Number Workshop, with a hen character, poses, apples, a basket, garden background, narration, visual and interaction tracks, Tap/Click or Counting activity, variable Score and a correct-answer reward. Include valid IDs, relationships, supported media blobs and valid initial values. Use locally bundled/generated assets with suitable rights; avoid requiring remote downloads for normal demo use. Label simulated TTS/recognition and sample processing appropriately.

Seed on an explicit first-run/sample creation path; seed project plus asset blobs atomically. Use a durable seed marker independent from whether a project list is empty, so deleting a sample does not recreate it unexpectedly. Provide a separate Create Sample Project action. Reset sample data is explicit, confirmed and scoped; never reset all user projects as a side effect of reload or new build.

Mock failure controls for development/test only: simulated latency, save rejection, storage quota failure, missing blob, stale revision, migration failure and interrupted upload. No artificial delay in normal local mode solely to make it appear like a backend.

## 11. IndexedDB storage layout

Use Dexie with a versioned database schema. Proposed physical stores below are implementation guidance, not additional editable domain models.

| Store | Primary key / useful indexes | Contents |
|---|---|---|
| projects | projectId; updatedAt | Latest validated ProjectDocument, saved revision and storage metadata |
| blobs | blobId; optional contentHash | Immutable Blob bytes and verified metadata |
| recoverySnapshots | snapshotId; projectId, createdAt | Bounded last-known-good snapshots and their blob manifests |
| draftRecovery | draftId; projectId | Optional uncommitted artwork draft checkpoints |
| stagedUploads | stageId; projectId, createdAt | Temporary upload references and cleanup state |
| metadata | key | Database/application migration markers, seed marker |
| projectIndex (optional) | projectId; updatedAt | Derived listing metadata, updated atomically with project |

Avoid storing entire Blob data as base64 strings in JSON. Avoid indexing large nested documents. If a separate project listing index is used, treat it as derived from the saved project and keep both in the same commit; rebuilding is possible. Workspace preferences may use a small versioned localStorage record (or a separate IndexedDB preferences store); choose one owner.

Database name and version must be chosen after inspecting existing storage. Never call deleteDatabase as a normal upgrade or error recovery. Handle blocked upgrades and versionchange events by closing stale connections safely and informing the user. Preserve access to old data until validated migration succeeds. Local storage is origin/browser-profile scoped; different devices and browser profiles do not automatically share projects.

### 11.1 Transactional project commits

Before transaction: capture immutable snapshot, validate schema/references, prepare upload metadata and all binary processing. Inside a short read-write IndexedDB transaction covering relevant stores:

- Read current saved project and compare its revision to expected previous revision (`null` means create only if absent).
- Insert required newly prepared blobs or verify every referenced blob already exists.
- Save document and associated listing metadata.
- If recovery retention is due, preserve previous valid snapshot and its blob manifest in the same commit.
- Finalize staged-upload metadata where appropriate.

Only report saved after transaction completion. A request success before transaction completion is not enough. Any transaction failure leaves prior committed state intact. Avoid arbitrary network, decoding or long async work inside IndexedDB transactions; prepare outside and revalidate inside. A snapshot cannot become visible with missing referenced bytes. Existing metadata updates must not overwrite newer revisions.

## 12. Asset import, replacement and resource ownership

Asset import workflow:

1. Select/upload a file through a visual asset picker or drag/drop.
2. Validate allowed size/type, actual supported format, decoded dimensions/duration and resource limits. Sanitize supported SVG before rendering. Reject executable or unsafe external references.
3. Generate stable asset and blob IDs, prepare thumbnail/metadata asynchronously, stage original safe resource bytes.
4. Ensure staged bytes are durable or held in a managed staging buffer before the authored asset reference is published.
5. Commit the asset registration and requested insertion together when appropriate. Coordinate storage transaction so the saved project never references a missing blob.
6. Show upload success only when the claimed stage has actually completed. A newly added unsaved asset remains subject to the project save status.

If upload or decode fails, remove unreferenced staging entries safely and leave existing project unchanged. Cancellation must not delete any shared resource. Use immutable blob replacement: create a new blob reference, then atomically update the selected asset or create an independent asset as requested. Never overwrite original bytes under the same blob ID. Optional content-hash deduplication must verify metadata/bytes and respect ownership; it must not merge distinct editable asset identities.

### 12.1 Deletion and dependency checks

Distinguish deleting a scene instance, reusable library asset, pose, animation, scene or entire project. Before deleting an authored entity, compute its dependents: clips, group children, action targets, dynamic displays, activities, event rules, navigation destinations, pose references and reusable animation assignments. Show concise usage summary with options to cancel, replace references or perform an explicitly confirmed cascade. Do not silently remove unrelated entities. Deleting a scene instance does not delete shared library artwork. Preset protections remain enforced.

For physical blob reclamation, protect all roots: current open document, committed projects, recovery snapshots, active drafts, staged uploads, undo/redo entries and active runtime/export snapshots. Baseline may defer GC until project close or a safe maintenance pass rather than perform eager deletion. Use a conservative mark-and-sweep strategy with a grace period. Cross-tab resource pins must be respected; if their coordination is not implemented, do not reclaim blobs while another editing session could need them. Avoid relying solely on mutable reference counts without reconciliation. Perform GC under a coordinated storage transaction/lock and re-check roots before deleting bytes. Never remove referenced media to free quota automatically.

### 12.2 Resource cache lifecycle

Object URLs, textures, audio buffers, decoded video frames, waveforms and thumbnails are derived resources. Key by source blob and relevant settings/revision. Revoke object URLs when their final consumer releases them. Stop and disconnect audio nodes, close decoded frames where required, dispose renderer textures, cancel workers/tasks and release resources when project/preview closes. Cached thumbnails and waveforms can be evicted/rebuilt; original media cannot be treated as a cache.

## 13. Autosave coordinator

Autosave must be centralized, revision-aware, asynchronous and observable. Do not add separate save effects to each inspector or feature component.

Proposed defaults for initial implementation: debounce 750 ms after successful authored commit; maximum wait 5 seconds during ongoing committed edits; explicit Save/Ctrl+S flushes immediately. Tune after measuring snapshot size and storage latency. Active drag overlays are not committed edits and are not saved mid-gesture. Capture immutable snapshots, not mutable references that may change during a write.

```ts
interface SaveState {
  projectId: ProjectId;
  currentRevision: number;
  savedRevision: number | null;
  inFlightRevision: number | null;
  phase: 'idle' | 'scheduled' | 'saving' | 'error' | 'conflict';
  lastSavedAt?: string;
  errorCode?: string;
}
```

A project is dirty when the latest committed revision differs from the last confirmed saved revision (including a new project not yet saved). A dirty design draft is tracked separately. Use one serial writer per project. Do not let simultaneous promises overwrite each other or mark the wrong revision saved.

### 13.1 Save algorithm

```text
onAuthoredCommit(snapshot):
  latestPending = snapshot
  schedule debounce, respecting max-wait

flush():
  if writer active: request another pass and return/await drain
  while pending snapshot exists and no unresolved blocking error:
    capture newest pending snapshot
    expected = last successfully persisted revision
    attempt atomic save(snapshot, expected)
    if success:
      update confirmed saved revision and saved timestamp
      clear pending only if it is no newer than saved snapshot
      continue if a newer edit arrived during write
    if failure:
      retain newest dirty snapshot and actionable error
      stop on quota/conflict/unrecoverable error
      allow bounded retry for transient failures
```

Real implementation must handle pending timers, flush promises, project-switch cancellation tokens and error classification; this pseudocode is not a drop-in implementation. A manual Save promise resolves only after the requested revision or a newer revision has durably saved, or rejects with a structured error. Avoid infinite retry loops. Proposed transient retry delays: 1s, 2s, 4s, capped at three attempts; user-triggered Retry can restart. Do not retry a revision conflict with a newer expected revision unless the user explicitly resolves it.

### 13.2 Race example

Revision 10 is saved. Revision 11 begins saving. The creator adds a motion, producing revision 12. The revision 11 save completes: savedRevision becomes 11, but the project remains dirty because currentRevision is 12. The coordinator then saves revision 12 with expected previous revision 11. Only after successful completion can the UI say Saved locally. If 12 fails, 11 remains the last durable project; retain unsaved 12 in memory and offer retry/backup.

Undo while saving is just another authored revision; it does not reset the saved revision counter. If undo creates revision 13 with content equivalent to 10, persist revision 13 normally.

## 14. Save status and creator experience

Place compact save status in the existing top bar beside the project name. No permanent new sidebar and no large form. Use restrained icons/text and contextual error popovers. Preserve central canvas space.

| State | Suggested label | Interaction |
|---|---|---|
| Clean | Saved locally | Optional last saved time |
| Dirty scheduled | Unsaved changes | Save now available |
| Write active | Saving… | Nonblocking editor remains usable |
| Save failed | Couldn't save | Retry / Export backup / Details |
| Conflict | Changed in another tab | Reload saved / Save copy / Keep working unsaved |
| Storage unavailable | Local storage unavailable | In-memory mode with clear warning; export backup |
| Unapplied design draft | Unapplied artwork changes | Apply & Return / Discard / Continue |
| Recoverable draft | Recovered artwork draft | Review and apply or discard |

Do not display Saved locally for in-memory mock mode. Save errors must remain visible until resolved or intentionally dismissed with a persistent dirty indicator. Do not block normal editing for transient writes, but do not permit navigation to silently lose dirty state. Detailed errors belong in a small contextual panel/dialog; translate technical exceptions into understandable messages. Use ARIA live status without announcing every tiny state transition.

## 15. Open, switch, close and duplicate projects

### Open project

Flush or resolve the current project's dirty work first. Load storage record; distinguish not found, corrupt, unsupported version and storage error. Validate/migrate before assigning to canonical project store. Check resource references, rebuild indexes, choose valid active scene/selection, restore safe preferences, clear old session history and reset preview. Show loading state without replacing the current valid project prematurely. If missing media exists, open a clearly marked repair/read-only flow as appropriate; do not erase missing references.

### Close or switch project

Finish/cancel active gesture, resolve dirty artwork draft, stop runtime and await autosave drain. If saving fails, offer Retry, Export Backup, Continue Editing or explicit discard of unsaved changes. On discard, restore the durable version; never silently delete stored projects. Cancel pending timers and stale callbacks only after resolving outgoing save work. Dispose old project resources when no active run/export still uses them.

### Browser exit and refresh

Use debounced saves during normal editing as primary protection. On visibility change/page hide, attempt an opportunistic flush, but browser termination may interrupt asynchronous IndexedDB work. Do not claim guaranteed last-second saving. Register beforeunload warning only while unresolved authored or draft changes exist and remove it when clean; browser support varies. Do not perform large synchronous writes or rely on unload to save media. Clearly disclose local recovery limits.

### Duplicate project

Create a distinct project ID and independent authored data. Remap internal IDs when required by repository/global identity policy; update all references consistently. Immutable blobs may be shared if tracked by GC roots; editable artwork and scene records must be independent. New project uses create-only save semantics. No mutation of source project, runtime state or history. Copy preferences only if intentional. Preserve original lineage metadata separately if later needed.

## 16. Multiple tabs and concurrency

Local-first does not mean multiple tabs may overwrite each other. Baseline single-writer editing per project is recommended. Use Web Locks where available, and BroadcastChannel for advisory notifications; neither replaces transactional revision comparison. Feature-detect both. A fallback may allow edits with conflict detection and explicit save-as-copy rather than pretend an exclusive lock exists.

- On open, obtain an editing lease/lock or open read-only if another tab owns it. Release on close where supported; handle abrupt termination and stale advisory state.
- On save, compare expected revision inside the same transaction as the write. Reject stale writers regardless of lock/notification status.
- Broadcast committed project revision and deletion notifications after durability. Clean readers may reload on explicit/automatic safe policy; dirty editors never auto-overwrite local state.
- On conflict, keep unsaved local document. Offer reload after explicit discard, export backup, or create a separate copy. Do not implement silent last-write-wins or automatic merge in this phase.
- Project deletion must coordinate with open sessions; stale writers cannot recreate a deleted project using a non-null expected revision. Notify affected tabs and prevent further writes to deleted lineage.

Collaboration, remote sync, CRDTs and multi-user permissions are later features. Do not introduce Yjs or another collaboration engine solely for baseline local persistence.

## 17. Recovery, snapshots and version history

Maintain a bounded set of last-known-good project recovery snapshots, distinct from undo history. Proposed baseline: keep up to three previous validated snapshots per project, checkpoint at a configurable interval (e.g. every 60 seconds of dirty editing when a save occurs) and before migration or explicit high-risk replacement. Retain associated blobs. Apply a quota-aware policy; never remove the only committed document or its required resources. If optional snapshot creation fails due to quota, report the degraded recovery protection and allow a validated normal save through an explicit fallback transaction if sufficient space remains.

At startup, validate latest saved document and check for valid draft/recovery candidates. If latest is invalid, do not automatically overwrite it. Present recovery options with timestamp, revision, reason and whether assets are complete. Restore a selected snapshot as a new authored revision with concurrency validation, or save it as a separate recovered project when original lineage cannot be trusted. Preserve corrupt data for export/diagnosis when feasible. Invalid snapshots must not become active automatically.

A saved recovery snapshot is not full user-facing version history. Baseline does not promise arbitrary historical versions, cross-device backup or recovery of edits never durably written. Optional version history can be added with named checkpoints, retention policy and explicit restore semantics later.

## 18. Schema versioning and migration

Keep three distinct versions: authored `schemaVersion`, IndexedDB database structure version, backup/export format version. Maintain ordered migration functions for actual known legacy schemas after repository inventory. Do not invent current schema version numbers or fabricate mappings for data not inspected.

Migration procedure:

1. Read original bytes/records without mutation; validate known source shape.
2. Preserve a recoverable backup and blob references before destructive conversion.
3. Run deterministic ordered migrations to current schema; pure transformations where practical.
4. Normalize IDs and reference ownership; convert timing units using documented source units, never guessed units.
5. Reconcile old independent durations, clips and behaviour ownership. Map Glide into Move only when equivalent; preserve easing or flag incompatible cases.
6. Preserve asset/pose/animation identities, artwork fidelity, activity rules, audio trims and score definitions.
7. Validate result schema and cross-reference invariants; compile representative scenes and compare expected playback against old fixtures.
8. Persist migration atomically with revision/concurrency policy; mark completion only after durable success.
9. Open migrated project; report unsupported fields or required repair, without silently dropping authored behaviour.

Migrations must be deterministic and safe to retry after failure; rerunning migration on already-current data is a no-op. Unknown future schemas open read-only only if a safely understood subset can be presented, or are rejected with a clear message and original data preserved. Do not downgrade or strip unknown fields. Never maintain permanent dual-write legacy and canonical stores. For large migrations, stage transformed data before a short transaction; avoid long arbitrary asynchronous work inside database upgrade transactions. Test old fixtures and interrupted migration. Separate migration recovery from normal editor undo history.

## 19. Backup, import and storage failures

Provide a manual project backup command even before full lesson/video export is implemented. The backup contains a versioned manifest, validated authored document and every required supported asset blob. Package schema and media/export details belong to 36-EXPORT-AND-PUBLISHING.md. A backup is not a video or published lesson. It excludes runtime student answers, transient UI state, undo patches and unnecessary caches. If unapplied artwork exists, clearly distinguish the authored-project backup from a draft backup; offer Apply first or an explicitly labeled draft recovery package.

Import uses a staging area: validate manifest, format version, expansion limits, paths, checksums where provided, allowed resource types and all relationships; sanitize SVG, reject executable content, and perform migration before committing. Use create-only project identity by default to avoid overwriting a user's project. A replace operation requires confirmation, a recoverable prior copy and revision check. Never write a partial imported project into the active store. Clean up unreferenced staged assets on failure. Prevent archive traversal and decompression bombs. Do not execute imported code or trust imported patch paths.

| Failure | Expected behaviour |
|---|---|
| Storage unavailable or permission denied | Keep a clearly labeled temporary in-memory session; allow backup export and retry. |
| Quota exceeded | Preserve dirty edits and last good project; explain space issue; offer removal of rebuildable caches or explicit cleanup/backup. |
| Transaction aborted | Keep old durable revision; retry only if safe. |
| Missing blob | Show missing asset placeholder and repair/replace action; preserve reference and prevent misleading successful complete export. |
| Invalid imported schema | Reject or offer supported read-only inspection; preserve current project. |
| Unknown future schema | Do not downgrade; preserve original backup. |
| Concurrent modification | Keep unsaved work, show explicit conflict resolution. |
| Browser/site data cleared | Explain that local projects are unavailable; offer importing a user backup. |

Use `navigator.storage.estimate()` and `persist()` only after feature detection; results are estimates/requests, not guarantees. Never promise permanent browser retention. Optional cache eviction must never remove original referenced bytes. If storage fails during first-run seeding, do not mark the seed complete. Display actionable, concise error messages; avoid exposing internal traces or student data.

## 20. Preferences and workspace restoration

Persist a small, validated, versioned preferences record independently of authored projects. This supports the approved left-side navigation, resizable/collapsible contextual panel, canvas and timeline workspace without modifying the lesson or creating undo entries.

Suggested values: left panel width, timeline height/zoom, collapsed sections, grid/guides visibility, optional last active mode/scene/panel, and accessibility preferences. Clamp dimensions against current viewport and supported minimums. If a stored scene or object no longer exists, choose a valid fallback. Do not reopen a dirty Design draft as if it were applied; use explicit draft recovery. Never persist an active pointer gesture, pending dialog or runtime session as a workspace preference. A corrupt preferences record resets only preferences, never authored projects.

If a track height is stored as a workspace preference, do not duplicate an independently editable copy in the domain track. Distinguish authored playback track enablement/ordering from editor-only visibility, locks, mute audition and presentation settings according to 03-DATA-MODELS.md and the timeline specification. Persist semantic changes through commands; purely visual preference changes through the preferences owner. Use an explicit policy for any existing ambiguous field before migration.

## 21. Performance, lifecycle and observability

Measure real workloads before optimizing. Use normalized maps, targeted selectors, batched commands and structural sharing. Avoid serializing a project on every pointer event or subscribing autosave to every state update. Store media separately and avoid full-project cloning for routine property edits. Use worker-assisted processing for large thumbnails, hashing and media preparation where justified, with cancellation and revision tokens. Do not put native adapter resources into Zustand's serializable domain state.

Invalidate only affected scene schedules, artwork resources and indexes where safe; full recompute is an acceptable correctness-first fallback. Maintain bounded history and cache budgets. Profile a representative lesson with at least several scenes, multiple assets, visual/interactive/audio tracks and many actions; include a larger stress fixture without claiming an unsupported performance guarantee.

Development diagnostics should include current project ID/revision, durable revision, pending/in-flight save count, save duration, history entry count, cache usage, last validation error and migration version. Redact project contents, asset payloads, child input and personal data. Keep logs development-local by default. The creator sees concise save/recovery states, not a debugging console in the standard inspector.

## 22. Reference workflows and acceptance tests

| Workflow | Required result |
|---|---|
| Create sample lesson, edit text, reload | Updated text and all original assets survive. |
| Move apple on canvas | Inspector updates immediately; one undo entry; saved transform survives reload. |
| Change motion timing from inspector | Object Timeline updates same action; undo restores both views. |
| Trim object clip then extend it | Out-of-range effects remain authored and recover when lifetime permits. |
| Drag a slider repeatedly, cancel | Preview returns to original value; no authored mutation or history entry. |
| Apply hen pose edit | Shared asset update or independent copy follows explicit choice; one project undo entry. |
| Cancel dirty design draft | Confirmation shown; original artwork unchanged if discarded. |
| Upload SVG/PNG/audio, save, reload offline | Valid persisted media resolves from local storage, not temporary URL. |
| Delete scene instance | Shared asset survives; dependent references repaired or deletion rejected. |
| Undo asset deletion | Original resource still available; redo works until new edit. |
| Correct answer in Preview gives 10 points | Runtime score changes; saved variable initial value and project revision do not. |
| Switch scenes/timeline views | Project history survives and selection remains valid. |
| New edit during save | Latest revision eventually saves; earlier completion cannot mark newer revision clean. |
| Undo while write in progress | New monotonic revision persists; no stale overwrites. |
| Save transaction fails midway | Previous durable document remains valid; dirty state retained. |
| Quota exceeded | No false saved label; backup/retry/cleanup options available. |
| Open project in two tabs | No silent stale revision overwrite; clear conflict/read-only flow. |
| Import corrupt or unsupported package | Existing project unchanged; staged resources cleaned safely. |
| Recover valid checkpoint | Explicit recovery choice; new revision or recovered copy; resources available. |
| Migrate legacy timing and references | Equivalent supported playback, valid IDs, backup preserved; retry safe. |
| Exit during pending edits | Warning/opportunistic flush; no claim of guaranteed unload save. |
| Delete sample project and reload | Sample not recreated unless explicitly requested. |
| Change panel width, zoom, selected tool | No authored revision increment, no project autosave, no undo. |

### Test implementation strategy

- Unit: command invariants, patch round trips, revision monotonicity, gesture coalescing, selector behaviour, schema/reference validation, migration fixtures, pin accounting, save state machine with fake clock and deferred promises.
- Repository contract: run the same behavioural tests against memory and IndexedDB adapters; verify independent snapshots, create-only semantics, stale revision rejection and transaction aborts. Test a real browser for storage behaviours not faithfully simulated by test doubles.
- Integration: inspector/timeline synchronization, draft Apply/Discard, asset import and dependency repair, save queue, resource lifecycle, runtime isolation. Mock errors at adapter boundaries, not by skipping actual logic.
- Playwright: edit/save/reload using a persistent browser context, multiple tabs, project switch, keyboard undo/redo, offline local media, backup/import, visible error and recovery states. Use fresh isolated storage per test unless persistence across reload is the test objective.
- Accessibility: keyboard-equivalent edit controls, focus in unsaved-change dialogs, status announcements and error states that do not rely on color.
- Regression: preserve existing working timeline, player and design workflows; run type checking, linting and relevant tests before calling a phase complete.

## 23. Implementation order for Codex

| Phase | Deliverable | Exit condition |
|---|---|---|
| 1 | Repository inspection and ownership map | Existing stores, save paths, history, legacy schema and runtime mutations identified. |
| 2 | Canonical store and command boundary | One authored transaction path, valid revisions and selectors. |
| 3 | History and gestures | Atomic commands, undo/redo, coalesced edits, cancellation tests. |
| 4 | Repository contracts and local adapters | Functional memory test adapter and transactional IndexedDB project/blob storage. |
| 5 | Fixtures and project lifecycle | Seed valid sample once, open/create/duplicate/switch without data loss. |
| 6 | Autosave and status | Serial save queue, revision races, retry, visible dirty/error states. |
| 7 | Media and dependency safety | Staging, immutable blob refs, deletion validation, resource pins. |
| 8 | Design draft and runtime isolation | Apply/Cancel, recovery policy and isolated student state verified. |
| 9 | Concurrency and recovery | Stale writes rejected, checkpoint recovery, safe migrations. |
| 10 | Backup/import and hardening | Round-trip backup, error tests, performance and browser verification. |

Use incremental changes rather than replacing the entire codebase. If a phase depends on a feature not yet implemented, implement/test the shared contract using a representative fixture, and explicitly report the deferred integration. Do not create fake controls to mark acceptance criteria passed. Persistence should be integrated from the earliest working editor slice, not postponed until all activities are finished.

## 24. Mandatory completion checklist

- [ ] Existing repository inspected; compatible code reused and ownership decisions documented.
- [ ] One canonical authored state and one command mutation boundary.
- [ ] Editor preferences, draft state, runtime state and caches separated.
- [ ] Scene and Design Mode retain approved left-panel, visual-first UI patterns.
- [ ] Undo/redo across scene and object timelines; draft-local history isolated.
- [ ] Gesture edits produce meaningful history entries rather than per-frame patches.
- [ ] Asset bytes stored separately; dependency and resource retention rules enforced.
- [ ] Functional mock/local repository; no static fixture overwrites after reload.
- [ ] Transactional revision-aware writes and truthful save status.
- [ ] Save races, stale writers, failed writes and quota errors tested.
- [ ] Dirty navigation and draft close handled without silent discard.
- [ ] Schema migration and recoverable snapshots validated.
- [ ] Backup/import round trip preserves supported assets and references.
- [ ] Runtime scores, attempts and feedback never mutate saved project definitions.
- [ ] Typecheck, lint and relevant unit/integration/browser tests run and results reported.

## 25. Decisions and scope boundaries

Approved direction: React/TypeScript, mock backend and sample data, functional local persistence, reusable components, SCSS/BEM, two main modes, left contextual panels, visual-first controls, canonical project data and shared runtime.

Engineering recommendations introduced here: session-scoped undo history, 100-entry/32 MiB initial history budget, 750 ms autosave debounce and 5-second max wait, bounded retry, three prior recovery snapshots, approximate 60-second recovery checkpoint interval, baseline pinned preview revision, single-writer tab policy, separate draft recovery and conservative blob garbage collection. These are proposed defaults, adjustable after repository inspection and testing; they are not measured performance claims or already implemented behaviour.

Production cloud sync, collaboration, accounts, remote backups, persistent student progress, full version history, LMS integration and production privacy/consent flows are outside this baseline. Detailed export packaging and advanced UI states belong to their own specifications. No real backend is required for the current phase.

This document was prepared from the existing architecture specifications; it is not a codebase audit. Codex must inspect actual project files and storage versions before implementing migrations. No packages were installed, no application code was changed and no application tests were executed by creating this Markdown document.

**Next document:** `AGENTS.md` (repository-level Codex instructions), followed by `05-DESIGN-SYSTEM.md` according to the approved documentation sequence. The master specification remains outstanding and should reconcile final decisions across all documents before broad implementation.
