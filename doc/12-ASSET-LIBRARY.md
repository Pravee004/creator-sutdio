# Canopy Studio — 12. Asset Library

**Status:** Implementation specification; approved workspace direction, proposed engineering defaults.  
**Audience:** Codex, frontend developers, designers and QA.  
**Scope:** Reusable project assets, browsing, preview, import, placement, replacement, dependency management and local persistence.  
**Dependencies:** 01-TECH-STACK.md, 02-SYSTEM-ARCHITECTURE.md, 03-DATA-MODELS.md, 04-STATE-AND-PERSISTENCE.md, 05-DESIGN-SYSTEM.md, 06-STUDIO-WORKSPACE-UI.md, 07-SCENE-MODE-UI.md, 08-DESIGN-MODE-UI.md, 09-PROPERTY-PANEL-SYSTEM.md, 10-PROJECT-SCENE-MANAGEMENT.md and 11-CANVAS-AND-OBJECT-EDITING.md.

## 1. Objective and non-negotiable architecture

Build one professional, visual-first Asset Library for the entire Scene workspace. A teacher should be able to find a hen, insert it into a scene, use the same hen in another scene, preview its available artwork and animations, import a narration, and set a background without managing raw files or writing code. An illustrator should be able to create artwork in Design Mode, apply it to the project and find it in the same library on return.

- Exactly two primary editor modes: Scene and Design. Assets are a navigation destination in Scene Mode, not a third mode. Design Mode does not contain a second Asset Library.
- The library is the reusable source of artwork and media; a scene instance is an independently editable use of a source asset.
- Video and interactive lessons use the same library, identifiers, resource resolution and playback infrastructure.
- Use visual thumbnails, searchable categories, compact menus, direct canvas placement and progressive disclosure. Do not make upload, insertion or asset selection a long form.
- Never create independent asset stores for character properties, audio pickers, activities, scene backgrounds or Mapping.
- Respect the approved dark theme, purple accent, single active left contextual panel and large canvas. No permanent right-hand inspector.
- React + TypeScript, reusable components, BEM class names and separate SCSS; no inline application styling. Use functional mock services and local persistence.
- Reuse canonical project models, repository interfaces, validated commands, history and runtime from documents 02–04. Do not introduce a competing schema.

This document owns asset lifecycle and reusable library UI. Detailed vector algorithms belong to document 13, pose sequence editing to 14, timeline timing to 15, audio processing to 19, and export packages to 36. The current document does not assert that these features already exist in the repository.

## 2. Asset versus instance versus resource

| Concept | Responsibility | Example |
|---|---|---|
| Asset | Stable reusable project record | Hen character |
| Artwork | Editable design document referenced by an asset or pose | Hen vector shapes |
| Blob | Immutable stored media bytes | Imported apple PNG |
| Pose | Named character artwork state | Walk 01 |
| Animation | Reusable ordered pose references and speed | Walk |
| Scene object | Independent placement of an asset | Hen 01 in Scene 02 |
| Clip | Authored lifetime or media playback window | Hen from 0–8 s |
| Derived resource | Rebuildable preview or renderer cache | Thumbnail, waveform, GPU texture |

Example: inserting Hen three times produces three object IDs with independent transforms, visibility, timing and actions, but one shared character asset ID. Duplicating a scene object does not duplicate the original SVG or every pose. Editing a reusable asset can affect its linked usages only through an explicit shared-edit operation. Editing a scene instance's position never changes the artwork source.

```mermaid
flowchart TD
  A[Project asset] --> W[Artwork or immutable blob]
  A --> P[Pose and animation references]
  A --> S1[Scene 01 instance]
  A --> S2[Scene 02 instance]
  S1 --> C1[Scene 01 clip and actions]
  S2 --> C2[Scene 02 clip and actions]
  W --> T[Derived thumbnail and renderer cache]
```

No mutable duplicated data between these layers. The thumbnail is not the artwork. A temporary URL is not the media reference. Asset name is not an identifier.

## 3. Approved workspace placement

Keep the shell defined in 06-STUDIO-WORKSPACE-UI.md. The left navigation rail contains Scenes, Layers, Assets, Activities, Data, Properties and Mapping. Selecting Assets displays the library within the existing left panel. Default panel width is 320 px, adjustable 280–420 px, with collapse support. The navigation rail remains visible, the canvas remains to the right, and Scene/Object Timeline occupies the bottom editing area. Do not add a permanent second library column or right-side properties panel.

```text
+---------------------------------------------------------------+
| Canopy Studio       Project       Scene / Design     Preview  |
+------+-------------------+------------------------------------+
|Scene | Assets        ... | Contextual canvas toolbar          |
|Layer | Search assets     |                                    |
|Asset | All | Character…  |         Lesson canvas              |
|Activ |                   |                                    |
|Data  | [Hen]    [Apple]  |      Hen   Apples   Basket         |
|Props | [Basket] [Garden] |                                    |
|Map   |                   +------------------------------------+
|      | + Upload          | Scene Timeline: V / I / A tracks   |
+------+-------------------+------------------------------------+
```

The sketch describes layout hierarchy, not final pixels. The actual application must inherit design tokens, typography, focus states and responsive behavior from documents 05–06. Use the full remaining vertical panel height with one scroll region and sticky search/header controls where practical. At narrow widths reduce thumbnail columns rather than clipping controls. Asset preview uses an anchored popover, compact detail view in the same panel, or focused dialog for a genuinely substantial workflow. Closing it returns focus to the invoking tile.

## 4. Categories and discoverability

| Library category | Canonical asset kind | Content |
|---|---|---|
| All | All supported kinds | Project reusable assets and available presets |
| Characters | character | Animals, people, mascots, uploaded characters |
| Objects / Props | artwork, role object | Editable illustrations, fruits, baskets, shapes saved as artwork |
| Backgrounds | artwork, role background; eligible images | Scene backdrops and environments |
| Images | image | Raster images and supported flattened artwork |
| Video | video | Imported video clips |
| Audio | audio | Music, effects, voices, narration |

Text and basic shapes are created using Scene tools; do not invent asset kinds for them unless a later reusable-template specification introduces them. Activity templates live in Activities, not mixed with media. Reusable scene templates are handled by project/scene management. Optional saved artwork templates may be surfaced as a filter over supported asset records rather than a second asset database.

Audio subcategories map to document 03's `music`, `effect`, `voice`, `other`. Celebration, animal, educational, generated and recorded sounds are discoverability labels/tags or provenance filters; do not add incompatible category enums just to mirror UI labels. A background may be a vector artwork or supported image. The Images category must not imply that raster content is editable vector paths.

Provide All, Studio and My Assets filters. Studio means `origin: studio`; My Assets includes uploaded, created and generated records. An optional Recent view derives from actual usage metadata/preferences, not the asset's authored kind. Search and filters combine predictably. Empty results show a clear reset-filters action. Do not add a cloud marketplace, mandatory login, stock subscription or external asset generation service in this baseline.

## 5. Visual-first library interface

### 5.1 Header and controls

- Panel title Assets, optional overflow for supported library operations, collapse control owned by the workspace shell.
- Search field with clear button; search by name, tags, category and supported metadata. No giant advanced search form.
- Compact category chips or accessible category menu. Avoid squeezing all labels into one overflowing static row. Active category stays visible.
- Studio/My Assets/All origin filter where helpful; sort menu with Name, Recently added and Recently modified. Recent usage is optional and must be labeled accurately.
- Prominent but compact Upload control; category-appropriate secondary creation action only when supported. Audio may show Record and Text-to-Audio in a focused menu.
- Responsive thumbnail grid with consistent aspect ratio, readable names and subtle hover/selected outlines. Proposed two columns at default width; adapt to available space. List view may be offered for audio and large libraries.

### 5.2 Asset tile

A tile displays a preview, concise name and only relevant metadata. Characters show default pose artwork; images show image preview; background tiles use a wide crop with fit preview on demand; videos show poster and duration; audio uses an icon/waveform and play control. Show a small preset/own indicator only when it changes available operations. Use one overflow menu, not a row of six permanent buttons.

Tile states: default, hover, keyboard focus, selected, dragging, loading, unavailable, unsupported, missing resource and error. Keep loading dimensions stable; do not present broken media as an empty white thumbnail. Selection, preview and insertion are separate interactions. Single click selects; an explicit Add action or supported drag/drop inserts. Double-click may insert only if consistent with existing UI and not conflicting with preview/edit behavior. Hover-only actions must have keyboard-accessible equivalents.

### 5.3 Asset details

Display name, kind, preview, dimensions/duration when relevant, origin and usage summary. Rename inline or in a small contextual popover. Show `Used in 3 scenes` only when computed from actual references. A usage disclosure lists scene names and reference types, not fabricated counts. Show Edit Artwork only for eligible assets, Replace where supported, Duplicate for editable copies, and Delete only according to policy. Preserve search, scroll and focus on returning from details.

Do not show raw IDs, blob paths, MIME headers, schema fields or a huge metadata editor by default. Technical diagnostics belong in an optional details/debug view.

## 6. Source catalog and mock fixtures

Studio-provided assets are locally available sample resources with suitable rights. Provide a catalog source adapter if bundled assets are not yet materialized into project records. The existing project model remains authoritative: referencing a catalog asset requires a valid local project asset and its dependencies. A catalog entry is not a dangling project asset ID. Import/materialize it once per chosen project asset identity and reuse subsequent placements.

Recommended fixture: The Number Workshop, with an original or appropriately licensed Hen character, Idle and distinct walking/speaking poses, Apple, Banana, Grapes, Basket, Garden Background, narration, celebration sound and optional short sample video. Include valid IDs and actual decodable local resources. Add fixtures for a transparent image, raster character pose, unsupported file, missing blob, shared asset used in several scenes, and preset duplication.

Do not use external URLs as the only copy of mock assets. Do not pretend a static icon is an animated character or a silent audio buffer is generated narration. If demonstration media is simulated, label it. Follow the fixture seed rules in 04: explicit first-run/sample creation, durable seed marker, no automatic recreation of deleted user content, no reset on reload.

Project-scoped library is the baseline. Cross-project personal libraries, synchronization, teams and remote search are future features requiring ownership and persistence decisions. Bundled catalog resources may be reused across projects while their editable project records remain independent.

## 7. Canonical model and integration contracts

Reuse the exact `Asset`, `AssetBase`, `BlobRef`, `ArtworkAsset`, `CharacterAsset`, `ImageAsset`, `AudioAsset`, `VideoAsset`, `CharacterPose`, `CharacterAnimation` and ID types from 03-DATA-MODELS.md. Do not copy and redefine their TypeScript interfaces in feature folders. Assets live in the normalized project document; artwork, poses, animations and blobs use their own canonical references.

| Field or reference | Owner / rule |
|---|---|
| id, name, origin, tags, createdAt, updatedAt | AssetBase |
| artworkId / role | ArtworkAsset |
| originalArtworkId, defaultPoseId, poseIds, animationIds | CharacterAsset |
| source: BlobRef | ImageAsset, AudioAsset, VideoAsset |
| intrinsicSize | ImageAsset, VideoAsset |
| durationMs | AudioAsset, VideoAsset |
| category / generation | AudioAsset |
| artworkId and characterAssetId | CharacterPose |
| sequence and speed | CharacterAnimation |
| assetId | Scene object, background, audio or compatible action references |

Library filters, selected asset IDs, open preview, layout preference, search query and scroll position are editor state, not lesson content. Thumbnail URLs, waveform arrays and decoded buffers are derived caches. Usage counts derive from a reference index. If persistent favorites, licensing information or collections are introduced later, add a versioned, reviewed schema or separate preference record; do not silently attach arbitrary keys to canonical assets.

Suggested feature-level ports (illustrative, adapt to existing branded IDs and result contracts):

```ts
interface AssetLibraryQuery {
  category: LibraryCategory;
  search: string;
  origin: 'all' | 'studio' | 'mine';
  sort: 'name' | 'created' | 'updated';
}
interface AssetUsage {
  ownerId: string;
  sceneId?: SceneId;
  path: string;
  kind: string;
}
interface AssetPreviewHandle {
  release(): void;
}
```

These are view/service contracts, not new persisted schemas. Asset commands use the existing domain command dispatcher and repository coordinator. Keep pure filtering and reference collection independently testable. Use `ProjectRepository` and `BlobRepository` from 03/04; UI never calls raw IndexedDB or directly deletes blobs.

## 8. Upload and import interaction

Primary workflow: click Upload, select one or more files, or drop them onto the library's import zone. Use native file input with supported accept hints plus actual validation. Accept is a convenience hint, not a security check. Show per-file processing state, thumbnail when available, successful registration and actionable failures. Allow cancellation while processing; canceling must not remove previously committed assets or shared bytes. Mixed batches should report successful and failed files independently unless a specific grouped operation requires atomicity.

For ambiguous artwork use a small intent chooser, not a full metadata form: Import as Image, Editable Object (supported SVG), Character (creates an initial pose), or Background, depending on compatible formats. In a category-specific upload flow preselect the appropriate intent. A raster background may remain an image asset selected as backdrop. A raster character becomes character artwork with an image node, not fake vector paths. Use file stem as suggested name; let creators rename later. Do not require tags, categories, description, attribution and other optional metadata to complete every import.

```text
Upload 3 files
[preview] apple.png       Ready
[preview] hen.svg         Processing editable artwork…
[!]       damaged.webp    Cannot decode — choose another file
                         Cancel remaining   Done
```

Do not use artificial upload progress if there is no observable progress. Use an indeterminate indicator for unknown work. Separate reading, validating, staging, registering and saving statuses when relevant; a locally registered asset is not yet guaranteed persisted until save confirmation. Retry is scoped to the failed file. Do not clear a user's previously selected asset or current scene when upload fails.

## 9. Supported formats and capability policy

| Format | Baseline intention | Validation and caveats |
|---|---|---|
| SVG | Editable vector artwork; character pose; object/background | Sanitize and parse supported subset; explicit unsupported-feature diagnostics |
| PNG | Image, backdrop, raster pose | Decode, validate dimensions and transparency |
| JPEG/JPG | Image or backdrop | Decode and normalize orientation consistently |
| WebP | Image or raster pose | Decode; animated variant needs explicit capability handling |
| MP3 | Audio | Verify actual decoder support and duration |
| WAV | Audio | Validate encoding, channels, size and duration |
| Ogg / Opus | Audio where supported | Capability-dependent codec/container |
| M4A / AAC | Audio where supported | Capability-dependent codec/container |
| MP4 | Video where supported | Container and codec validation; audio stream detection |
| WebM | Video where supported | Container and codec validation |

The baseline is not a guarantee every encoding inside a listed extension works. Browser support, renderer compatibility and media pipeline capability determine acceptance. Unsupported or corrupt media must be rejected with a useful message, not silently substituted. GIF, animated WebP, HEIC, PSD, AI, EPS, PDF import, Lottie and external Rive assets are not mandatory baseline formats. Do not advertise them without a tested import/render/export contract. For unsupported animated images, explicitly reject or offer clearly labeled first-frame import if implemented; never silently lose frames.

Proposed configurable starting guardrails for development: image/pose 20 MiB per file; SVG 5 MiB plus structural complexity limits; audio 100 MiB; video 250 MiB; maximum raster dimension 8192 px per side plus decoded-pixel budget. These are engineering defaults, not measured capacities or final upload policies. Check storage quota, decode memory, total batch size and runtime device constraints before accepting. Use a bounded import queue (initially 2 concurrent heavy jobs), not unbounded parallel decoding. Allow the user to retry with smaller or converted media. Do not enforce arbitrary limits inconsistent with established configuration without migration/review.

## 10. Safe SVG and media processing

Treat uploaded files as untrusted. Inspect actual content and supported MIME/container signatures where feasible; verify decoding and metadata. SVG requires sanitization plus a strict supported-element/attribute policy, not just extension checking or direct DOM insertion. Never execute scripts, event handlers, foreignObject HTML, external styles, remote references or unsafe URL schemes. Disable external XML entities and network fetches. Bound XML depth, path complexity, node counts, gradient/filter complexity and decoded data URI resources. Local fragment references need validation and cycle detection. Use DOMPurify as one defense, not the entire import security model. Do not render unsanitized source using `innerHTML`.

Parse into the canonical artwork geometry model. Preserve supported viewBox, transforms, nested groups, fill, stroke, gradients, clipping and registration. If unsupported constructs cannot be represented, surface a review summary with the actual issue and supported alternative; never claim lossless vector editing. A flattened safe raster fallback, if supported, must be explicitly selected and clearly labeled. Imported SVG IDs must be isolated/remapped to avoid collisions with other artwork. Preview, editor and runtime use the same sanitized representation. If original untrusted bytes are retained for provenance, quarantine them from rendering and normal export; they must never be inserted as executable markup.

Decode raster dimensions before allocating large processing buffers where possible. Account for orientation, alpha and color handling consistently. Validate media duration and decode capability rather than trusting metadata alone. Do not access microphone without an explicit recording action and browser permission. Do not send uploaded media to a remote service by default. Any later external generation or conversion service needs a separate consent, provider, retention and error policy.

## 11. Staging, persistence and resource ownership

Follow the transaction protocol in 04-STATE-AND-PERSISTENCE.md. Import prepares safe bytes, metadata, IDs, artwork/pose records and references before committing. Immutable blob IDs identify stored bytes; asset IDs identify editable reusable records. Stage binary data, then commit validated project metadata and all required resources consistently. Do not let an authored saved document point to an absent blob. On canceled or failed import, clean only unreferenced staging data. Preserve previous project revision on rejection.

Optional hash deduplication can share verified identical immutable bytes without merging distinct asset identities. Never deduplicate editable artwork records by filename or image similarity. Do not overwrite media bytes under an existing blob ID. Rename changes metadata only, not the blob or its references. Replace creates a new immutable resource reference. Record asset registration and placement in one authored transaction when the user requested both together, or distinct transactions when upload and insertion are distinct gestures.

The `BlobRepository.remove` operation is reserved for coordinated garbage collection/staging cleanup, never a tile's delete handler. GC protects all committed projects, open documents, active drafts, history entries, recovery snapshots, staged uploads and runtime/export snapshots. Respect cross-tab resource pins. If safe coordination is not yet implemented, defer physical reclamation. Use IndexedDB/Dexie and repository adapters; localStorage is only for small UI preferences. No base64 blobs in canonical project JSON.

## 12. Placement into scenes and tracks

Provide direct drag from tile and an accessible Add to Scene action. Use existing canvas hit testing and coordinate transforms, not a parallel drag renderer. The preview ghost shows target, position and compatible track. Reject invalid drops without changing project state. For keyboard insertion use selected scene and a deterministic placement policy (center or existing approved insertion anchor); avoid unintended overlaps if a safe placement helper exists. Use document 11's geometry/selection conventions and document 15's lifetime/track policy; do not invent an independent timing calculation here.

| Asset | Canvas drop / Add action | Timeline drop |
|---|---|---|
| Character | Create character scene object referencing asset, default pose | Compatible V track |
| Object artwork | Create artwork instance | Compatible V track |
| Image | Create image instance with default fit | Compatible V track |
| Background | Explicit Set as Background or chosen backdrop target | No backdrop clip |
| Audio | Offer placement on selected compatible audio track | A track only |
| Video | Create video instance with supported source range | Compatible V track |

For backgrounds, use explicit intent: Set as Background changes scene-level background; Insert as object only where eligible and intentionally selected. No accidental backdrop replacement when dropping a normal image. Audio dropped on canvas should not create an invisible visual object. Audio inserted from a picker for interactive feedback creates an action reference, not a normal A-track clip. A video clip's source audio policy must follow the media/timeline specification; do not automatically duplicate its sound onto another track.

On successful insertion, select the new object or clip and update Layers, Properties and Timeline through shared state. Keep Assets open unless the creator explicitly requests Properties. For locked tracks or missing compatible tracks, offer a supported alternative or clear error; do not unlock or overwrite automatically. Every insertion has Undo. Removing an instance or clip leaves the reusable asset in the library. Reusing the same character in a new scene does not copy per-instance motion or activity configuration unless duplicating a scene instance explicitly.

## 13. Character library and pose integration

Character tiles show default pose thumbnail, name and optional pose/animation count derived from canonical references. A compact detail view can preview available poses and supported preset animations. Full character animation creation remains in Scene Mode's selected-character inspector (document 14), not a duplicated animation editor in Assets. Full artwork creation/editing remains in Design Mode.

Character upload initializes `CharacterAsset`, original artwork, default pose and valid pose collection according to 03. A single image can be a valid static character; do not fabricate walk/run/fly animations from it. Studio characters may supply distinct preloaded poses and sequences appropriate to the character. User-uploaded characters support the same pose upload and custom sequence workflow. Pose assets are owned by a character, not a particular scene. Uploading a pose through character Properties or Create Animation uses the same underlying import/validation service and refreshes available pose selectors automatically.

Ensure all pose artwork shares the character's intended artboard and registration. If source proportions differ, offer a visual alignment/fit review; preserve intentional offsets and never silently stretch artwork to match. PNG/WebP poses remain raster nodes where appropriate; SVG poses are editable only for supported geometry. Keep existing animation sequence order and repeated entries intact. A sequence stores pose references and speed, not duplicate image bytes, editable total duration or mandatory rig data. Preview loop does not change object X/Y; movement is a separate scene motion.

Default pose changes affect instances that inherit it; explicit compatible pose overrides remain unchanged. Delete pose checks default pose, animations, instance overrides and Change Pose actions. Delete animation checks scheduled assignments and triggered actions. Protect Studio presets; duplicate for customization. Do not expose unsupported Edit/Delete actions on protected originals. Detailed frame preview, timing and sequence management belong to 14.

## 14. Audio asset library

Audio view supports music, sound effects, celebration sounds, animal sounds, character voices, teacher narration, educational sounds, uploaded audio and generated/recorded audio where supported. Present a compact audio list or grid with name, duration, category and play/stop control. Waveform is derived from decoded samples; show an icon until ready. Preview has a single managed audition channel, clear play/pause state and volume/mute as appropriate. Starting another preview stops the previous one. Stop preview on leaving the panel, changing project, entering lesson playback or disposing the component. Do not autoplay tiles.

- Upload audio uses shared import pipeline and actual metadata validation.
- Record opens a focused visual recorder with explicit permission, recording indicator, elapsed time, stop, playback, save and discard. Handle denied/revoked permission and missing devices. No background recording.
- Text-to-Audio opens a focused editor with text, language, voice and supported speed controls; pitch/tone only if capability exists. A preview-only browser speech utterance is not a saved reusable audio blob. Persist only actual generated audio bytes through a supported provider or explicitly labeled mock fixture.
- Generated voice provenance maps to the canonical generation metadata. Do not fabricate a successful provider response. Do not expose secrets in browser bundles.

Normal audio assets are inserted into A tracks for timeline playback. Event-triggered audio references the same asset in interaction actions. Trimming, fades, normalization, effects and clip-level volume are non-destructive clip operations defined in document 19. Do not permanently rewrite the original asset for each trim. A replacement must validate every source in/out range and show affected clips if the new media is shorter. Explicitly repair or reject; never silently stretch playback or truncate authored meaning.

## 15. Image, background and video behavior

Image asset preview preserves alpha against a neutral checkerboard when applicable. Scene crop, fit/fill and transforms belong to the instance. Replace image can preserve instance bounding box and crop policy only when compatible; show preview and warn if dimensions/aspect differ. Do not mutate original pixels on crop. Object artwork and backdrop editing use Design Mode with correct artwork role. Background changes update the scene background reference and respect fit/fill/stretch; they never create a V-track clip by default.

Video tiles show a generated poster or reliable placeholder and duration. Do not decode/play every visible video tile. A focused preview uses supported media decoding and disposes playback resources. On insertion, create the canonical video instance and compatible source range; respect existing timing policy. Do not claim frame-accurate decoding or export until supported pipeline is tested. Replacing video checks source ranges, aspect ratio, embedded audio capability and references; if incompatible, offer explicit repair. Audio-only content should not be misclassified as video simply because its container extension is MP4.

## 16. Reusable asset picker system

Build one `AssetPicker` component family backed by library selectors. Use it for scene background, Change Image, audio action, media replacement, compatible object artwork and other asset-reference inputs. PosePicker and AnimationPicker are specialized views over the same canonical character records. They do not create private stores or duplicate import handlers.

Picker inputs should include allowed kinds/roles, current selection, target context, whether upload is allowed, confirmation semantics and a callback that dispatches a validated command. A picker returns a stable reference, not a blob URL or copied asset record. Filter invalid assets rather than allow incompatible selection then fail without explanation. Show missing current references visibly and provide repair. For one simple choice, selecting a thumbnail may apply immediately when undoable; for shared replacement or destructive operations require explicit confirmation. Preserve focus and support keyboard selection. Compact search, thumbnail grid and optional detail preview should fit a left-panel drill-down or popover. Do not open a full-screen modal for every asset field.

Use the shared visual-first Property components in 09. Example: Change Image action shows current asset thumbnail, Replace button, then contextual Image Picker; choosing an image updates the existing action target reference. Audio feedback shows a sound chip with play preview and Replace. No text input requiring the user to type an asset name or ID.

## 17. Asset editing, rename, duplicate and replace

### Rename and tags

Rename changes reusable asset name and updated metadata while preserving its stable ID. Scene object names are independent after insertion; do not overwrite custom instance labels. Derived labels that intentionally follow source can recompute. Validate nonempty trimmed names; allow duplicate display names if existing conventions do, because IDs disambiguate. Use inline edit or compact popover. Optional tag editing uses chips, not a mandatory upload form. Search refreshes immediately after authored change.

### Duplicate asset

A duplicate is a new editable identity. For media, verified immutable blobs may be shared. For artwork/character, clone editable artwork and owned pose/animation records with new IDs and remapped internal references, preserving sequence entries. The clone's origin is appropriate to a creator-owned copy. Do not copy unrelated scene objects/actions into an asset duplication. A cloned preset is editable while the original remains protected. Distinguish Duplicate Asset from Duplicate Scene Object in UI labels.

### Edit artwork

Edit Artwork opens isolated Design Mode with existing asset/draft contracts. Returning after Apply refreshes the library thumbnail and all intentionally linked instances. Creating new artwork without selection saves to library by the proposed default in 08, with explicit Add to current scene or Set as backdrop choices. No duplicate asset library inside Design Mode. Dirty draft cancel offers Apply, Discard or Continue Editing. Preserve originating scene and selection when compatible.

### Replace source or replace instance

Two distinct scopes:

- Replace selected instance's asset: changes that instance's compatible asset reference only, retaining its authored transform/timing/actions where valid. Existing reusable assets remain untouched.
- Replace shared asset source: edits a reusable asset after reviewing all affected references; uses a new immutable blob or validated artwork revision. Preserve asset identity only when kind and dependent contracts remain compatible.

Do not implicitly convert a character into a normal image, or replace its entire pose collection from one file. Use specialized character edit/repair. For incompatible replacement, show why and offer a new asset or explicit remap. Validate source dimensions, duration, pose/action references, crop/fit and relevant activity bindings before commit. Preserve old resources for history/recovery. Cancellation has no authored side effects.

## 18. Dependency validation and deletion

Create a central reference collector/index covering direct and transitive ownership. Include scene objects, backgrounds, audio/video clips, scheduled actions, interaction event actions, Mapping rules, character pose/animation collections, artwork nodes that reference media, supported templates and any canonical data value carrying asset references. Reuse canonical discriminated union visitors; do not scan text names or guess from UI visibility. Test index against full authoritative traversal. Current usage view and deletion validation must agree; deletion rechecks the current revision, not stale counts from the open dialog.

| Operation | Required behavior |
|---|---|
| Remove unused user asset | Validated authored deletion with Undo |
| Delete referenced asset | Block by default; show usages and explicit repair options |
| Replace references | Validate each replacement and commit atomically |
| Delete character with owned poses | Validate external references and owned graph; do not leave orphan records |
| Delete default pose | Require compatible new default and repair references |
| Delete Studio preset | Protect original; editable duplicate is separate |
| Remove instance from scene | Remove instance/associated owned behavior as applicable, retain asset |
| Reclaim bytes | Separate conservative GC, not immediate UI deletion |

Example confirmation: `Apple is used in 2 scenes and 1 Change Image action.` Show clickable scene usages and affected action labels. Offer Cancel, Review usages, or Replace references when supported. Do not offer an apparently safe cascade that actually deletes questions, clips or student logic without explicit review. For unused asset deletion a concise confirmation or undoable operation follows existing destructive-action standards. Shared asset deletion must never be silent. A failed repair leaves all prior records intact.

History and recovery may still hold deleted asset resources. Logical deletion removes library entry from current authored document; physical reclamation occurs only when no protected root needs bytes. Undo restores the asset, owned records and references consistently. Never claim that a deletion immediately frees a specific amount of storage without measurement.

## 19. Search, sorting, filters and performance

Use normalized selectors; filter by compatible category, origin, tags and normalized display name. Support Unicode search including Tamil names. Use stable sort with tie-breaker by ID or existing deterministic policy. Keep search case-insensitive where language-appropriate; do not destructively alter stored names. Debounce expensive query processing if necessary, not simple selection updates. Preserve active filters within session/preferences; project switch must not retain invalid selected IDs. Clear search is a visible action. Empty library and no matching results are distinct states.

Use TanStack Virtual for sufficiently large grids/lists after profiling; ensure keyboard navigation and focus restoration work with virtualized rows. Lazy decode thumbnails, use bounded worker jobs for expensive geometry/media preparation and cancel stale jobs on project change. Cache previews by resource ID/revision plus settings. Use thumbnail size appropriate to panel density, not full-resolution textures for every tile. Revoke object URLs after final consumer release; stop audio/video, close frames and release GPU resources. Do not dispose shared resources still used by canvas, preview or export.

Thumbnail and waveform caches may be evicted/rebuilt; original asset blobs may not. Avoid recomputing usage indexes and all thumbnails during every canvas pointer movement. Subscribe only to relevant state. Proposed profiling fixtures: hundreds of assets, multiple scenes sharing a character, multiple large uploads and repeated preview open/close. Measure memory, responsiveness and decode failures before setting product performance guarantees.

## 20. Error, accessibility and privacy states

| State | User-visible response |
|---|---|
| Empty library | Add assets or create artwork; do not force sample insertion |
| No search matches | Clear search/filter |
| Loading thumbnail | Stable skeleton or generic icon |
| Unsupported file | Explain supported formats/capability; retain prior project |
| Corrupt media | Decode failure and retry with another file |
| SVG unsupported features | Review actual limitations and safe alternatives |
| Missing stored blob | Missing asset indicator, locate/replace repair, block misleading complete export |
| Storage quota | Explain local storage failure; retry after deliberate cleanup or backup |
| Preview unavailable | Disable unsupported playback with reason |
| Permission denied | Explain recording permission; allow upload instead |
| Stale shared edit | Refresh and resolve revision conflict, never overwrite silently |

Use labeled controls, keyboard navigation, visible focus, accessible menus, descriptive thumbnails and clear selected state beyond color. Support keyboard Add to Scene rather than drag-only workflows. Use screen-reader announcements for import results and errors, not every frame of progress. Do not rely on hover for essential actions. Respect reduced-motion preference for editor animations. Use human-readable durations and sizes, localized labels and Unicode names. Never expose student recordings in a creator's general asset library by default. Child responses and lesson session recordings are separate runtime data; retention, consent and deletion need an explicit privacy policy before production. Local-only media is not necessarily encrypted or backed up; communicate storage limits honestly.

## 21. Suggested component and service architecture

Adapt names to existing repository conventions. Prefer existing primitives and ports over new duplicate components.

```text
src/features/assets/
  components/
    AssetLibraryPanel.tsx
    AssetLibraryToolbar.tsx
    AssetCategoryFilter.tsx
    AssetGrid.tsx
    AssetTile.tsx
    AssetDetails.tsx
    AssetPreview.tsx
    AssetPicker.tsx
    AssetUploadQueue.tsx
    ImportIntentPopover.tsx
    AssetUsageDialog.tsx
    AssetReplacementDialog.tsx
    AudioAssetList.tsx
  hooks/
    useAssetQuery.ts
    useAssetPreview.ts
  selectors/
    assetSelectors.ts
  commands/
    assetCommands.ts
  services/
    assetImportService.ts
    assetReferenceIndex.ts
    assetPreviewService.ts
    assetPlacementService.ts
  styles/
    asset-library.scss
  __tests__/
    assetSelectors.test.ts
    assetCommands.test.ts
```

Repository and blob storage implementations remain in existing shared repositories/services. Geometry parsing stays in geometry/artwork modules; audio/video decode stays in shared media services. Do not reimplement them inside AssetTile or AssetPicker. Use typed command payloads and discriminated asset kinds, not `any` or stringly typed mutations. Keep preview service lifecycle explicit and release resources in cleanup. Feature code uses existing shared button, tooltip, dialog, popover, search, thumbnail and empty-state components.

Example BEM structure:

```scss
.asset-library {
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  color: var(--studio-text-primary);

  &__toolbar { flex: 0 0 auto; }
  &__content { min-height: 0; overflow: auto; }
  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(112px, 1fr));
    gap: var(--studio-space-2);
  }
  &__tile {
    border: 1px solid var(--studio-border);
    border-radius: var(--studio-radius-sm);
    background: var(--studio-surface-elevated);
  }
  &__tile--selected { border-color: var(--studio-accent); }
  &__tile:focus-visible { outline: 2px solid var(--studio-selection); }
}
```

Token names here are illustrative aliases; use actual tokens in 05 rather than defining a second palette. Use responsive grid constraints and approved spacing; no hard-coded inline styling. Dynamic rendering transforms may use the renderer's required typed APIs under the architecture policy, not arbitrary application CSS.

## 22. Implementation sequence for Codex

1. Inspect repository, existing asset models, store, uploader, canvas insertion, SVG handling, persistence, audio preview and reference utilities. Compare with docs 01–11; report conflicts before schema changes.
2. Establish canonical selectors, fixture resources and shared asset identity. Verify all references load and survive reload offline.
3. Implement the approved left library shell, category filters, search, responsive tile grid and keyboard navigation using design-system components.
4. Integrate preview and resource lifecycle for existing supported assets. Validate no multiple audio auditions, leaked URLs or stale thumbnails.
5. Implement safe import/staging and functional local persistence for supported raster/SVG assets, followed by audio/video with real capability checks. Add batch outcomes and cancellation.
6. Implement validated placement, background application and compatible track insertion using shared commands. Verify instance independence and Undo/Redo.
7. Add reusable asset picker views, character pose import integration and Design Mode apply/return integration. Do not create animation sequences in the library.
8. Implement rename, duplicate, replacement, usage inspection, protected preset policy and dependency-aware deletion. Verify atomic repair and safe retention.
9. Add optional recording/generation UI only where actual capabilities exist or clearly labeled simulation is intended. Do not block core media workflows on advanced providers.
10. Run unit, integration and browser tests; document supported format matrix, known limitations, migration changes and measured performance. Leave unsupported controls disabled/hidden rather than pretend success.

Each step must preserve working functionality. Do not replace the whole Studio shell or runtime to implement the library. No blanket migration or resetting sample data to hide bugs. If `AGENTS.md` and the eventual master specification are not yet present, follow approved conversation decisions and existing docs; flag unresolved conflicts for later consolidation.

## 23. Acceptance criteria and regression tests

### Functional workflows

| Test | Expected result |
|---|---|
| Browse category and search Tamil asset name | Matching assets visible; clear/reset works |
| Select asset without adding | No scene objects or clips created |
| Insert same Hen twice | Unique scene objects, shared asset ID |
| Insert Hen in another scene | Independent transform/actions, same reusable poses |
| Drag image onto compatible V track | Valid object and clip, correct selection |
| Drop audio onto A track | Audio clip, no extra visual object |
| Set garden backdrop | Scene background updated, no backdrop V clip |
| Upload PNG, SVG, valid audio | Real supported resource registered and saved |
| Upload mixed good and invalid files | Per-file outcomes; valid existing assets preserved |
| Cancel import | No partial invalid references or deletion of shared bytes |
| Import hostile SVG | Unsafe constructs blocked; no execution/network fetch |
| Import unsupported SVG feature | Explicit diagnostic or chosen safe fallback |
| Rename shared asset | Stable ID and custom scene names preserved |
| Duplicate preset character | Independent editable asset, valid remapped pose references |
| Apply artwork edit | Intentional linked usage updated; thumbnail refreshed |
| Cancel artwork draft | Original asset and scene unchanged |
| Replace used audio with shorter file | Invalid source ranges detected, repair or reject |
| Delete used asset | Accurate usage disclosure; no silent dangling refs |
| Delete unused asset, Undo | Record and required resource recoverable |
| Delete scene instance | Reusable asset remains available |
| Reload offline | Valid source bytes and asset metadata restored |
| Preview one audio then another | First stops; no overlapping audition |
| Leave Assets for Preview | Audition resources stopped/released safely |
| Simulate quota failure | Honest failure status; previous saved revision remains valid |
| Simulate missing blob | Repair indicator; no false successful export |
| Switch projects during async decode | Stale results ignored; resources cleaned |
| Use keyboard-only | Browse, preview, upload, add, replace and cancel accessible |

### Unit and integration coverage

Test filtering/sorting, type compatibility, import classification, safe names, usage graph traversal, shared duplication ID remapping, invalid reference rejection, dependency repair atomicity, immutable replacement, undo retention, storage transaction failure, stale revision conflicts, resource release and preview state. Use deterministic mocks for storage and decoder failures, plus real small supported media in browser tests. Run TypeScript type checking, lint and relevant Vitest/Playwright tests. Accessibility tests include focus recovery, dialog labeling and non-drag insertion. Performance tests report measured results, not invented target success.

### Visual acceptance

The library uses the existing left rail and single dynamic panel; no permanent right sidebar, no form-heavy import, no dashboard-like cards inside the editor. At supported desktop widths, search, filters, tile names, preview controls and error states remain readable and unclipped. The canvas and timeline retain the approved layout. Every visible control has real behavior or a clearly explained unavailable state. Asset Picker, character inspector and activity audio picker share the same visual and functional patterns. Use actual sample artwork and locally available media, not screenshots as functional components.

## 24. Final decision boundaries and definition of done

Approved requirements carried forward: two modes, unified Scene workspace, left contextual panels, visual-first controls, reusable project assets, isolated Design Mode, pose-based characters, shared timeline/action/runtime, mock services, local persistence, React/TypeScript/SCSS/BEM and no duplicated engines. Original character/pose/animation requirements in the supplied specification and normal-versus-interactive audio distinction remain intact.

Proposed refinements in this document: project-scoped baseline catalog materialization, exact origin/sort filters, two-column grid default, upload intent chooser, example file guardrails, bounded import concurrency, optional list view, explicit Add interaction, dependency index and protected preset policy implementation. Verify compatibility against actual repository, canonical schemas and browser capability before adoption. Cross-project sync, marketplace, advanced codecs, unsupported vector constructs and actual remote AI generation are out of baseline scope. Do not silently add them.

The feature is done when a creator can import a supported resource, browse it, place it in multiple scenes, preview it, edit or duplicate it where appropriate, safely replace/delete it and reopen the saved project with all valid references intact. Test both video and interactive workflows using the same library. A screenshot, static mock tile or nonfunctional upload button is not completion.

This is a specification, not a code audit or implementation report. No application code has been changed or tested by creation of this document. Detailed vector tools and pose sequence implementation are the next separate specifications.
