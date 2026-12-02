# 36 — Export and Publishing

**Project:** Canopy Studio | **Status:** Implementation specification, not an implementation report

**Dependencies:** 01 Tech Stack, 02 System Architecture, 03 Data Models, 04 State and Persistence, 06 Workspace UI, 12 Asset Library, 13 Vector Artwork Editor, 15 Timeline, 16 Action Engine, 19 Audio, 20 Data, 21 Mapping, 22 Interaction Engine, 23–34 Activities, 35 Playback and Preview.

## 1. Purpose and source boundaries

Provide real, verifiable outputs from the existing Scene and Design workspace. A creator can save an editable backup, generate a linear lesson video, distribute a playable interactive lesson, or export selected artwork. These are different products, not four encodings of the same payload. Do not add Export as a third editor mode. The approved Scene | Design modes remain unchanged. The local-first React/TypeScript/SCSS/BEM application must work without an account or production server for supported local operations.

Existing contracts establish canonical authored records, immutable runtime snapshots, versioned archives, capability-dependent media encoding, shared visual evaluation and explicit resolution of interactive video paths. This document specifies proposed package names, manifests, output profiles, UI flows, limits and engineering policies. Do not infer existing repository implementation or installed codec support from this specification. Evaluate candidate libraries already identified in 01 before selecting versions. No external provider or production hosting account is assumed.

## 2. Output matrix and delivery scope

| Output | Proposed extension | Editable | Interactive | Required content |
|---|---|---|---|---|
| Project backup | .canopy (ZIP container) | Yes | Authored definitions | Project document, asset blobs, manifest |
| Interactive lesson | .zip | No editor | Yes | Player, runtime-compatible lesson, reachable assets, manifest |
| Linear video | .mp4 or .webm | No | No | Encoded frames, mixed audio, container |
| Artwork vector | .svg | Vector tools | No | Sanitized supported geometry and styles |
| Artwork raster | .png | Pixels only | No | Rasterized artwork, optional alpha |

A project backup may include unused library assets, disabled authored records and repairable draft configuration, because it is meant to preserve work. A published lesson includes only supported, required authored runtime content and necessary dependencies; it does not contain edit history. A video renders a finite resolved sequence. Artwork is scoped to a selected asset, pose, artboard or explicitly selected elements. Exporting an animation as video is a separate future artwork profile, not automatically included in SVG or PNG.

Baseline publishing means producing a downloadable package with instructions to deploy to a compatible static HTTP(S) host. Do not label a local package as publicly hosted. Public links, accounts, LMS integration, SCORM/xAPI, analytics, cloud rendering, access control and cloud progress sync require a separate backend and privacy/security review. Show them as unavailable, not simulated success.

## 3. Visual-first Export workspace

Open a contextual export dialog or left-panel workflow from the top-bar Export action in Scene. Do not introduce a permanent right sidebar. Preserve the canvas and timeline behind the dialog. Use the existing dark tokens (#14141C workspace, #1C1C26 panel, #242430 elevated, #343440 borders, #8B7CF6 accent), Inter labels and compact control sizes. Use four visual output cards with icon, preview and purpose; one selected output exposes only relevant settings. Artwork export is scoped to Design and must not silently apply dirty drafts.

```text
 Export                                     Close
 [ Project ] [ Video ] [ Interactive ] [ Artwork ]
 -------------------------------------------------
  Preview thumbnail          The Number Workshop
  Scene 1–4                  Revision 42
  Format    MP4   WebM
  Quality   Standard   High   Custom
  Resolution  1080p  720p  Original
  Frame rate  24  25  30  60
  Audio       Include audio       [on]
  Interaction  Resolve lesson path  >
  Advanced settings                 >
 -------------------------------------------------
  Readiness    1 issue to resolve      View issues
  [Cancel]                         [Export video]
```

Output cards must explain the loss of editing or interaction. Display real capability availability, not merely a format dropdown. Choose default resolution respecting project aspect ratio, not arbitrary stretching to 16:9. For a portrait project offer portrait equivalents. Show estimated size only if a meaningful bitrate estimate is available and label it approximate. Never promise a completion time from a fixed animation duration. Use a compact advanced disclosure for bitrate, codec profiles, transparency and metadata. Keyboard focus order, dialog escape, accessible names and screen-reader progress announcements are required. Destructive replace operations are outside the main export workflow.

## 4. Export requests and job lifecycle

Create a single export coordinator with format-specific adapters. UI calls a typed service, not encoder internals. The following TypeScript shapes are illustrative additions, not duplicate authored models. Use actual repository ID and snapshot types.

```ts
type ExportKind = 'project' | 'interactive' | 'video' | 'svg' | 'png';
type ExportPhase = 'queued' | 'preflight' | 'preparing' | 'rendering' |
  'encoding' | 'packaging' | 'verifying' | 'ready' | 'failed' | 'cancelled';
interface ExportJobBase {
  jobId: string; projectId: ProjectId; revision: number;
  fileName: string; kind: ExportKind;
}
interface ExportDiagnostic {
  code: string; severity: 'error' | 'warning' | 'info';
  message: string; entityIds: string[]; repairHint?: string;
}
interface ExportProgress {
  phase: ExportPhase; completed?: number; total?: number;
  unit?: 'frames' | 'bytes' | 'assets' | 'scenes';
  message: string;
}
interface ExportResult {
  jobId: string; fileName: string; mimeType: string; sizeBytes: number;
  warnings: ExportDiagnostic[];
  // actual bytes or a managed file handle, not a fake URL
}
```

Use discriminated request variants for project, interactive, video and artwork settings. Capture an immutable revision before preflight; resolve active gestures and offer Apply/Discard/Cancel for dirty Design drafts. Export current authored unsaved revision is allowed for recovery if all required bytes exist; label unsaved snapshot and do not report Saved. Pin blob dependencies against garbage collection through job settlement. UI may continue editing during a supported worker job; report the frozen revision and never mix newer edits into the render. Baseline one active heavy export per tab, with explicit queue or reject behavior. Use cooperative cancellation and job tokens. Cancel is not success, and a late worker callback cannot revive a cancelled job. A retry creates a new job with explicit same snapshot or latest revision choice.

Progress phases are meaningful. During encoding count accepted/output frames appropriately; do not present submitted frames as muxed bytes. Indeterminate progress is preferable to invented percentages. Ready only after verification. Download initiated is distinct from verified local file save; normal browser download cannot guarantee where the user stored the file. Keep verified result available for retry download until released. Do not persist heavy results indefinitely.

## 5. Snapshot and dependency resolution

Build a directed dependency index from project, scene, object, activity, action, variable, asset, pose and media records. Reuse compiler reference validation. Include background, nested groups, pose animation frames, text fonts, masks, referenced audio, image-change targets, activity templates, rule branches and scene navigation. Dynamic references must be represented by a finite permitted set or conservatively include all possible assets. Never rely on what happened to load in the editor viewport. Traverse cycles using visited sets. Project backup includes the complete authored library by default, even when assets are unused. Interactive export traverses reachable enabled scenes and actions; if reachability cannot be proven, include all valid potentially referenced assets rather than silently dropping them. A scene subset must have an explicit entry scene and valid navigation closure.

Resolve bytes using the AssetRepository, not expiring object URLs. Remote resources must be embedded only if legally and technically permitted, with user-visible failures for missing or blocked fetches. Do not silently fetch private external URLs or embed credentials. Assets that require network access at playback must be declared separately, e.g. speech provider; do not claim offline capability for them. Canonical source bytes and derived render caches have different ownership. Deduplicate identical blobs by verified content hash if appropriate, while preserving all logical asset IDs. Preserve original file name as metadata, never as an unsafe archive path.

## 6. Preflight and actionable diagnostics

Run common checks and output-specific checks before resource-intensive work. Provide issue list with severity, affected scene/asset, reason and a button to focus its authoring location. A repair action must be an ordinary undoable command, not an export-time silent mutation.

| Issue | Backup | Interactive | Video |
|---|---|---|---|
| Missing required asset bytes | Block complete backup; optional labeled incomplete recovery extension | Block | Block if used |
| Invalid enabled activity mapping | Preserve repairable authored state if structurally safe | Block | Block if selected path depends on it |
| Disabled invalid rule | Preserve | Exclude from execution, warn if relevant | Exclude |
| Missing font | Preserve metadata; warn | Block if fidelity required and no approved fallback | Same |
| Unresolved story branch | Preserve | Valid if runtime choice resolves it | Block |
| Unsupported pronunciation service | Preserve | Block or explicit authored accessible fallback | No live capture; require resolved outcome |
| Unavailable encoder | Not applicable | Not applicable unless required media conversion | Block that profile |
| Dirty artwork draft | Ask which revision | Resolve draft before snapshot | Same |
| Editor-only selection guides | Exclude | Exclude | Exclude |

Warnings need a defined fallback, not a blanket Continue Anyway button for invalid required content. A normal backup may preserve semantically incomplete authoring but must still pass structural schema and resource integrity checks. Corrupt data preservation is an explicitly labeled recovery artifact, not a valid project archive. Validate all numeric bounds, ranges, stable IDs, branch destinations, required references, executable registry support, animation duration, finite output plan and required media decoders. Report font licenses and third-party asset rights as creator responsibilities without inventing ownership clearance.

## 7. Editable project archive

Proposed .canopy file is a ZIP-based archive with a documented independent package format version. Avoid making the file extension a security boundary. Separate package version, authored schema version, storage schema and revision. Choose actual version numbers after repository audit; examples below are proposed initial package version 1, not existing version claims.

```text
lesson.canopy
  manifest.json
  project.json
  assets/<sha256>.<validated-extension>
  thumbnails/project.png      optional
```

Manifest contains kind, packageFormatVersion, schemaVersion, project identity, revision, createdAt, asset entries and optional thumbnail entry. Each blob entry has normalized path, media type, byte length and SHA-256 digest. Project asset references link to blob entries using stable logical IDs. Avoid embedding all blobs as base64 JSON. Keep the document complete, including authored mapping layout, artwork, pose sequences, data definitions, disabled configurations and reusable library metadata. Exclude student sessions, raw recordings, runtime overlays, transient editor selections, undo patches, native handles and caches. Preserve editable SVG/source artwork after sanitization; do not substitute optimized export SVG as canonical artwork.

Manifest and data serialization must be deterministic where feasible; creation timestamps may differ. A hash detects corruption but does not authenticate an untrusted archive. Do not claim signatures or encryption unless implemented. Validate the archive by reopening and checking entries, digest/length and project structural consistency before Ready. Allow manual backup early in implementation even before video support. A successful export does not mean IndexedDB autosave succeeded; keep statuses separate.

## 8. Project import and restore

Import from an explicit user-selected file. Stage before touching existing project state. Read central directory with bounded counts and size checks; reject duplicate normalized paths, absolute paths, traversal, backslashes used for traversal, control characters, symlinks, encrypted/unsupported entries and ambiguous names. Do not execute scripts or trust MIME/extension alone. Verify actual expanded sizes incrementally, not only claimed header lengths. Configure archive limits based on measured devices; proposed starting safety caps: 10,000 entries, 512 MiB aggregate expanded bytes, 128 MiB per entry, 16 MiB JSON metadata, maximum nesting depth 128. These are engineering defaults subject to testing, not universal format limits. Reject or offer an explicitly supported larger import workflow rather than unsafe expansion.

Validate manifest, kind, format support, digest, content types, asset references and authored schema; run known ordered migrations on staged data. Sanitize SVG and reject executable resources, unsafe external references and invalid geometry. Decode media under resource limits. Unsupported newer versions remain untouched and show an upgrade message. No partial imported project becomes active. Commit project and blob references atomically using 04 storage contract, roll back staging on error. Default import creates a new project lineage while retaining internal stable IDs if namespace permits. If global ID namespace requires remapping, remap every typed reference consistently in a single transaction, including Mapping keys and rule targets. Preserve original lineage metadata only as provenance. Replace requires explicit confirmation, backup, revision check and recovery plan. Do not overwrite current project on file name collision. Test roundtrip authored equivalence with intentional identity/migration differences documented.

## 9. Interactive lesson package

Produce a static-site ZIP with a player build from the shared runtime, an explicit entry scene, versioned runtime-compatible lesson data and required assets. Proposed layout:

```text
lesson.zip
  index.html
  manifest.json
  lesson.json
  player/<content-hashed-build>.js
  player/<content-hashed-style>.css
  assets/<sha256>.<extension>
  README.txt
```

Bundle paths are relative and portable under a nested hosting prefix. Include required fonts, workers and codec dependencies only if their distribution is permitted and capability validated. No CDN dependence for an offline-capable package. A service worker or installable offline PWA is optional and requires its own update/cache strategy. Baseline runs on compatible static HTTP(S); direct file:// execution may fail due to browser module/fetch restrictions, so do not promise double-click support. README explains extraction, hosting, browser capabilities, entry file, optional network requirements and verification. Never package arbitrary creator-provided JavaScript, editor source, credentials, debug fixtures or mock grading adapters as production functionality.

Use compiled data only if runtime build and compiler compatibility are explicit. Otherwise ship runtime-required authored definitions and invoke the shared compiler on load. Preserve activity answers and conditions needed for local execution, but acknowledge client-side packages cannot conceal answers from a determined learner. This is for interactive learning, not secure exams. A future server-graded product needs separate design. Do not claim obfuscation provides answer security.

## 10. Player experience and publishing checks

Published player uses same compiler, scheduler, evaluators, action registry, interaction handlers and media ports as preview. Remove authoring dependencies: editing commands, selection guides, correctness overlays, asset browser, Mapping layout, undo stack and creator debug controls. Keep legitimate learner hint guides, tracing references and coloring legends when authored. Player has intentional Start gesture, accessible pause/resume, mute, restart and supported fullscreen. Do not allow arbitrary seeking through interactive state. Each session initializes data definitions; project variables persist across scene revisits as specified, not across sessions unless explicit durable progress feature enabled.

Check all 12 activity kinds with real runtime adapters. Unsupported voice recognition must expose configured alternative text path or a clear capability error; pronunciation cannot be replaced by a fabricated score. Microphone permission starts only on learner gesture, with HTTPS/secure context where required and documented provider data flow. No raw audio included in published package or diagnostics. No analytics or network calls by default except explicitly required supported services. Learner progress storage is separate from project archives and optional; document 34 checkpoint semantics require explicit implementation, version matching and privacy review. Avoid storing names or child identifiers by default. Do not equate browser local storage with a production student record system.

Verify packaged player using a clean origin/profile and extracted ZIP served at a nested path. Test real assets, first scene, transitions, every enabled interaction, fallback errors, restart and cleanup. A valid ZIP alone does not prove playable lesson. Offer a local package test through an isolated preview where supported; report actual verification scope. Publishing readiness is based on compile and capability checks, not a fake hosting service.

## 11. Video export path resolution

Linear video cannot wait for arbitrary learner answers or branch unpredictably. For projects without enabled interactions/event-dependent paths, compile the linear scene order and deterministic scheduled behavior. For interactive lessons, require a creator-approved finite plan. Proposed path policies:

- Presentation-only: omit selected activity execution and associated waits, but preserve or explicitly hide authored question visuals according to selected presentation plan. Do not silently invent correct responses. Reject if scene continuation or branching depends on unanswered activity and no explicit route exists.
- Scripted demonstration: creator selects a scene visit sequence, specific activity responses or explicit bypass policy, thinking-time hold and feedback inclusion. Use the same runtime with synthetic authored demo inputs, clearly marked as demonstration, never real child records.
- Recorded replay: optional future versioned input trace with explicit privacy approval. Not required baseline. Do not capture raw voice, private responses or telemetry automatically.

The initial supported video milestone may limit export to pure linear projects and explicitly resolved presentation-only paths. Scripted demo requires implemented finite simulation, not a checkbox that skips validation. Show path summary before export: scene visits, activity treatment, scheduled duration, feedback holds, transition behavior, total resolved duration and warnings. A branch revisit is a new visit with its own time offset and generation. If a route has no finite end, exceeds configured limits or references missing choices, block. No implicit auto-correct, hidden scene jump, silent removal of required narration or infinite export waits.

Example: 10-second scene pauses at 6 seconds; creator specifies 2-second thinking hold and 1.5-second correct feedback. A valid demonstration plan resolves to 13.5 seconds if no other delays occur. Scene clock remains 6 during hold/feedback; offline output clock advances. The original authored scene duration stays 10 seconds. Never alter timeline clip lengths to represent export-only wait time.

## 12. Offline frame rendering and clock plan

Use the shared visual evaluator and deterministic sampling; no reliance on requestAnimationFrame cadence or screen recording as sole output strategy. Compile a finite visit/event schedule with scene and feedback clock mapping to output time. Scheduled visual and pose actions use scene clock; event overlays use feedback clock as in 35. Include transitions only when supported and authored. Every output sample evaluates an immutable state at a rational timestamp. Use integer or rational arithmetic to avoid cumulative frame drift. For frame rate p/q, sample n*q/p seconds for integer n starting zero. For duration D seconds, use ceil(D*p/q) frames for half-open coverage; final frame/container duration policy must be explicit (trim last sample if supported or document quantization up to one frame). Never evaluate an end-exclusive scene as if it were still alive; clamp sample according to resolved plan boundaries, not arbitrary visual freeze.

Render at export dimensions independent of editor viewport zoom, device pixel ratio, selection and monitor state. Fit source aspect ratio using explicit contain/crop choice; show preview when cropping. Respect backdrop, object lifetime, track order, nested transforms, opacity, masks, text shaping, pose anchor and deterministic motion. Export uses authored visibility/mute semantics, not editor-only eye/lock/solo or monitor mute. Color management and alpha handling must be explicit; baseline SDR sRGB-oriented rendering with codec conversion tested, not a promise of HDR. Output profiles without alpha composite over authored background or chosen matte. Frame parity tests compare editor preview and offline renderer at canonical times with tolerances for rasterization. Fail unsupported effects instead of quietly dropping them.

## 13. Encoder and media profiles

Proposed visual choices: 720p, 1080p, original and custom; 24/25/30/60 fps, default 30 only after supported profile probe. Preserve ratio; validate even dimensions or other profile alignment requirements. Use exact supported profile configuration, not extension-based inference. MP4 candidate uses H.264 video and AAC audio where supported; WebM candidate uses VP8/VP9 with Opus where supported. These are intended profiles, not guarantees. Probe encoder, decoder and muxer compatibility together. A WebCodecs encoded chunk stream is not itself a complete media file. Use evaluated Mediabunny or another compatible muxing adapter; evaluate FFmpeg.wasm fallback only for demonstrated needs. Do not claim installed packages or specific current browser support. Audio omission is explicit, not automatic fallback for missing AAC.

Quality presets map to tested bitrate/quality configuration; expose custom only with valid bounds. Estimated size approximately equals (video bitrate + audio bitrate) times duration / 8 plus container overhead; variable bitrate can differ. Show resolution, frame rate, codec and audio status in confirmation. Use backpressure and bounded frame queues; close VideoFrame/AudioData resources after ownership transfer/consumption. Flush encoder and muxer, finalize container and verify tracks, dimensions, timing, actual decoding and nonempty output. Record failure diagnostics for unsupported configuration, memory, encoder failure and invalid container. Never rename WebM to .mp4. Fallback requires explicit compatible profile selection or prior authorized choice.

## 14. Offline audio mix

Reconstruct authored A-track placements, source in/out trims, gain, fades, volume keys and event feedback audio using shared time plan. Respect half-open clip boundaries and source offsets. During activity hold, scheduled timeline audio pauses in source time by default; feedback voice and sounds advance with feedback clock. A resumed clip continues at prior source offset, not from zero. Include authored mute/enable policy and explicit export audio setting; ignore preview monitor mute/solo. Mix overlapping sources deterministically; preserve channels or apply documented downmix. Proposed sample rate 48 kHz where supported. Resample using validated media adapter; align sample positions with rational output timeline. Bound buffers for long projects and avoid allocating entire lesson PCM if streaming/chunk mix supported.

Narration must have actual audio bytes for export. Browser speech synthesis without captured/exportable bytes cannot be silently rendered; require generated/stored narration or an approved replacement/omission. Do not use live microphone or speech recognition while exporting. Never include student recordings by default. Handle clipping with documented gain/limiter policy; do not normalize or alter mix silently. Verify audio start, duration, end, sync and audible content through decoded sample tests. If no authored audio, valid silent video is allowed; do not invent a soundtrack. When audio required and decoding fails, block rather than report a complete video.

## 15. Artwork export

Design-mode artwork command exports selected authored asset or explicitly labeled draft preview; default uses committed revision. Offer Apply & Export or Export Draft Copy without committing if supported. Scope: full artboard, selected object bounds or selected pose. Include padding and scale options with preview. SVG uses canonical supported geometry serialization, transforms, fill/stroke, gradients, masks, text and appropriate viewBox. Preserve editable text when fonts can be referenced appropriately; offer explicit text-to-outline export when supported and permitted, without modifying source. Sanitize output: no script, event attributes, remote references or executable embedded content. Unsupported vector effect must trigger documented raster fallback option or error, never claim full vector editability. Keep original artwork unchanged. Optional SVG optimization is performed on export copy only.

PNG renders at chosen pixel dimensions or 1x/2x/3x scale, optional transparent background, with actual alpha verification. For selected bounds, account for strokes/effects and clipping rules, not just geometry control points. Validate nonempty dimensions, memory limits and tainted canvas. Preserve orientation and pose registration. No editor handles, onion skin, guides or invisible creator-only overlays. For character pose export use actual selected pose artwork; batch pose export is proposed optional ZIP with clear names and metadata, not silently flattened animation. Artwork files are not complete editable project backups.

## 16. Capability registry and fallback design

Keep capability detection in replaceable adapter services rather than scattering browser checks in UI components. Capability results are scoped to output profile, current device/context and dependency versions. A successful API presence test is not proof of successful encoding, rendering or playback. Distinguish available, unavailable, checking and degraded (with explicit supported alternative). Cache results for a bounded session and invalidate on relevant configuration changes. Never make a network probe that transmits project content without explicit consent. No provider credentials in client bundles.

| Capability | Verification | Failure behavior |
|---|---|---|
| ZIP writing and reading | Roundtrip known assets and manifest | Disable archive export with retry |
| Raster capture | Render known artwork and decode PNG | Report renderer/asset failure |
| SVG serialization | Parse sanitized SVG and compare supported styles | Offer raster output explicitly |
| Video encoding | Probe exact configuration and encode short fixture | Offer supported alternative profile |
| Audio encoding | Encode/mux/decode audio fixture | Block requested audio profile |
| Interactive player | Load bundled runtime and required media | Report missing capability |
| Speech | Verify language/provider mode and fallback | Explicit fallback or unsupported error |
| File writing | Test supported handle or Blob download | Offer alternative supported download |

Use 01 candidate stack behind interfaces: JSZip for bounded archive packages; WebCodecs and evaluated muxer for supported media; worker-based computation where available; native browser download or optional file API. The fallback must be tested with representative lessons before promotion. FFmpeg.wasm, streaming archive libraries and server encoders are evaluation candidates, not mandatory parallel implementations. Document real platform requirements during development. Do not introduce dependencies solely to make a mock export button work.

## 17. Security, privacy and distribution

All imported authored documents are untrusted. Validate and sanitize before rendering, compiling or packaging. Never evaluate imported strings as JavaScript; shared action/condition registries use allowlisted typed operations. Escape user text in rendered HTML and JSON embedding. Use safe serialization rather than concatenating user text into script tags. Package only trusted player build artifacts and validated content. Reject unsafe SVG nodes, external references, executable HTML and malformed paths. Use bounded parsing, decompression and image decoding. Test malicious archive entries without executing them.

Separate package integrity from authenticity. SHA-256 digests help identify corruption, not a malicious package whose manifest was also changed. A trusted release-signing system is a future option with explicit key management. Learner packages contain local answer definitions; do not market them as tamper-proof assessments. Do not include authoring credentials, access tokens, machine paths, private source URLs, user chat history or hidden environment settings. Build manifest should identify runtime compatibility without leaking internal secrets. Provide content security policy compatible with the actual player build and required worker/media features; verify deployment configuration rather than relying on one universal header recipe.

Children's microphone data, answer history and learner identifiers do not belong in creator exports. Export only authored sample answers and explicitly authored demo scripts. Provider-dependent activities require truthful data-processing disclosures and consent flows appropriate to deployment, reviewed separately before production. No automatic upload, analytics, cloud publication or recording. Make privacy defaults visible without overwhelming the creator. Provide a separate explicit review for external media distribution, font embedding and copyright permissions. An export operation does not grant additional rights to included content.

## 18. Performance, cancellation and recovery

Use a bounded resource pipeline: immutable snapshot -> dependency preparation -> frame/audio evaluation -> encode -> mux/package -> verify -> deliver. Use workers where practical and transferable buffers where ownership is clear; do not transfer buffers still owned by editor resources. Avoid building an entire movie as an array of uncompressed frames. For example, a single 1920x1080 RGBA frame is about 7.9 MiB before overhead; retaining hundreds is inappropriate. Keep a measured frame queue budget and apply backpressure when encoder/muxer is busy. Prefer incremental writing where supported; a Blob fallback must preflight memory limits. Do not promise arbitrary project size or duration. Set measured caps after testing supported devices, with explicit override only when safe.

The job owns all temporary files, worker ports, encoder instances, image buffers, object URLs and pinned assets. Close or release each resource exactly once on success, failure and cancellation. Abort pending decode/network operations; invalidate job token before delivering callbacks. Terminate a dedicated stuck worker when cooperative cancellation fails. Preserve authored data and original assets regardless of output failure. A failure must not trigger project undo or rollback unrelated edits. If writing to a user-selected destination, prefer staging/finalization; warn about possible partial output if platform cannot provide atomic commit. Never present partial files as valid. Allow retry with an appropriate lower-resolution profile or repaired asset. Maintain an ephemeral diagnostic report containing job ID, revision, profile, phase and error code, with no raw learner content or credentials.

## 19. Implementation structure and service contracts

Proposed folder organization; adapt to actual repository rather than creating parallel implementations:

```text
src/features/export/
  components/ExportDialog.tsx
  components/ExportTypeCards.tsx
  components/ExportProfileControls.tsx
  components/ExportPathResolver.tsx
  components/ExportIssues.tsx
  components/ExportProgress.tsx
  components/ExportResult.tsx
  styles/export.scss
  hooks/useExportJob.ts
src/domain/export/
  contracts.ts
  dependencyResolver.ts
  preflight.ts
  pathPlanner.ts
  frameSchedule.ts
  manifest.ts
  archiveValidation.ts
src/services/export/
  exportCoordinator.ts
  projectArchiveAdapter.ts
  interactivePackageAdapter.ts
  artworkAdapter.ts
  mediaEncoderPort.ts
  deliveryPort.ts
  workers/
src/player/                    shared runtime entry, not another engine
```

Use TypeScript discriminated unions and exhaustive registry dispatch. Use Zustand/session store only for job status and controls; heavy media and native resources remain service-owned. SCSS/BEM naming e.g. `export-dialog__type-card--selected`, `export-profile__quality`, `export-issues__item--error`; reuse existing design system and accessible primitives. No inline application CSS, except existing dynamic geometry/render exceptions. Commands own authored changes, export services consume snapshots. Test doubles implement real interfaces; mock encoder outputs must not be delivered as valid video. Use actual sample assets in fixtures and verify decoded content.

```ts
interface ExportAdapter<Request> {
  preflight(request: Request, snapshot: ExportSnapshot): Promise<ExportDiagnostic[]>;
  execute(request: Request, snapshot: ExportSnapshot, ctx: ExportJobContext): Promise<ManagedOutput>;
  verify(output: ManagedOutput, request: Request): Promise<ExportDiagnostic[]>;
}
interface ExportJobContext {
  signal: AbortSignal;
  report(progress: ExportProgress): void;
  assertCurrent(): void;
}
```

These are proposed adapter contracts, not a second model for project data. Coordinator rejects fatal preflight/verification diagnostics, releases resources in finally, and transitions to Ready only when actual valid bytes or committed output handle exists. Output delivery is a separate operation triggered by user. Import coordinator has separate staging and commit transaction. Keep worker message schemas versioned and validate boundaries; never send unrestricted executable code as a message.

## 20. End-to-end reference scenarios

**A. Backup and restore:** creator edits hen artwork, adds poses, apple objects, score variable, activity and narration. Save revision 42; export project archive; verify manifest and blobs; import into a new project. Reopen Design and edit pose; play lesson and confirm authored behavior matches. Original project remains unchanged. Missing audio blob causes complete backup to fail, with repair option, not a misleading success.

**B. Interactive lesson:** Number Workshop pauses at 6 seconds for Tap/Click. Wrong apple selection triggers retry; correct selection increases Score by 10 exactly once, plays feedback and resumes. Package extracted under `/lessons/workshop/`; player loads with relative assets. Restart resets session Score. No editor handles or authored answer markers appear. If story branch goes to scene B, player navigates via shared scheduler, not static scene list order.

**C. Linear demonstration:** choose explicitly supported demonstration script for the same question, with 2-second hold and correct feedback of 1.5 seconds. Preflight resolves finite 13.5-second plan; renders at supported frame profile; pauses timeline audio during hold and mixes feedback. Output is playable and contains no clickable UI. If demonstration feature is not implemented, UI disables that option and offers interactive package or valid presentation-only path, never fabricated demo output.

**D. Artwork:** open character pose in Design, choose SVG with committed artwork and PNG transparent at 2x. Validate geometry, alpha, dimensions and fonts. Source stays unchanged; exported files have no editor controls. Unapplied pose changes are explicitly distinguished from committed export.

**E. Recovery:** encoder fails midway, creator edits project meanwhile. Cancellation/cleanup completes, revision 42 result is discarded, revision 43 edits remain. Retry requests revision 43 or pinned revision 42 explicitly. No broken file receives Ready status.

## 21. Acceptance and regression tests

Tests below are implementation requirements, not reported passing results. Run pure unit tests, storage integration, browser automation, real media decode and package deployment smoke tests. Mock capability tests alone are insufficient for release.

| ID | Test | Expected result |
|---|---|---|
| EX-01 | Open Scene Export | Four relevant output cards, no new mode |
| EX-02 | Open Design artwork export | Correct asset/pose scope |
| EX-03 | Dirty artwork draft | Explicit apply/draft/discard/cancel decision |
| EX-04 | Unsaved recovery snapshot | Export labeled unsaved; save status unchanged |
| EX-05 | Edit project during export | Frozen revision remains consistent |
| EX-06 | Active snapshot asset deletion | Pinned bytes remain available |
| EX-07 | Cancel before prepare | No output, terminal cancelled |
| EX-08 | Cancel while encoding | Resources released; late callback ignored |
| EX-09 | Retry failed job | New identity and explicit revision |
| EX-10 | Download cancelled by user | No false saved confirmation |
| EX-11 | Valid backup | Manifest, data and required blobs present |
| EX-12 | Unused authored asset | Preserved in complete project backup |
| EX-13 | Identical media bytes | Logical IDs intact after deduplication |
| EX-14 | Missing required blob | Complete backup blocked |
| EX-15 | Runtime score and responses | Absent from project archive |
| EX-16 | Repairable disabled rule | Preserved without execution |
| EX-17 | Archive reopen | Digests and references validated |
| EX-18 | Import same project twice | Independent lineage, no overwrite |
| EX-19 | Replace revision conflict | No destructive commit |
| EX-20 | Failed import staging | Existing project unchanged |
| EX-21 | Newer unsupported version | Clear compatibility error |
| EX-22 | Known old schema | Ordered migration and validation |
| EX-23 | Traversal entry | Rejected before extraction |
| EX-24 | Duplicate normalized entry | Rejected |
| EX-25 | ZIP expansion exceeds cap | Abort with resource diagnostic |
| EX-26 | Corrupt blob digest | Reject or labeled recovery only |
| EX-27 | Malicious SVG | Sanitized/rejected, never executed |
| EX-28 | Executable imported action | Rejected by typed registry |
| EX-29 | Interactive package build | Actual player and dependencies included |
| EX-30 | Nested static hosting prefix | Relative paths resolve |
| EX-31 | Offline-capable lesson | No undeclared remote dependency |
| EX-32 | Voice provider unavailable | Authored fallback or explicit error |
| EX-33 | Published player imports editor modules | Build quality gate fails |
| EX-34 | Published correct-answer guides | Creator-only guides absent |
| EX-35 | Published tracing reference | Authored learner guide remains visible |
| EX-36 | All 12 activities | Shared runtime behavior verified |
| EX-37 | Story revisit | Correct project-scope state |
| EX-38 | Restart published lesson | Fresh session and reward ledger |
| EX-39 | Missing branch destination | Publish blocked |
| EX-40 | Unresolved video branch | Video export blocked |
| EX-41 | Pure linear path | Finite deterministic output plan |
| EX-42 | Explicit presentation omission | No hidden score or answer simulation |
| EX-43 | Scripted demonstration disabled | Not falsely offered as supported |
| EX-44 | Supported scripted hold | Correct scene/output clock mapping |
| EX-45 | Infinite route | Reject before render |
| EX-46 | Fractional frame rate | No cumulative frame drift |
| EX-47 | End-exclusive boundary | No invalid extra scene state |
| EX-48 | Portrait project | Aspect ratio preserved |
| EX-49 | Preview zoom changes | Output dimensions unaffected |
| EX-50 | Editor-only track hide/lock | Authored output unchanged |
| EX-51 | Scheduled motion/poses | Match shared evaluator samples |
| EX-52 | Unsupported effect | Warning with approved fallback or block |
| EX-53 | Missing encoder | Profile unavailable, alternative offered |
| EX-54 | Audio encoder unavailable | No silent loss of requested audio |
| EX-55 | Encoded chunks without container | Not delivered as playable file |
| EX-56 | Real MP4/WebM output | Decoder confirms tracks and dimensions |
| EX-57 | Timeline audio pause/resume | Correct source offsets |
| EX-58 | Overlapping feedback audio | Deterministic mix |
| EX-59 | Narration without exportable bytes | Explicit repair/omission choice |
| EX-60 | No authored audio | Valid silent video |
| EX-61 | SVG artboard export | Correct viewBox and geometry |
| EX-62 | SVG unsupported vector effect | Explicit raster option or error |
| EX-63 | PNG transparent | Alpha and dimensions verified |
| EX-64 | Selected artwork bounds | Stroke/effect extent respected |
| EX-65 | Tamil text rendering | Compare preview and exported content |
| EX-66 | Font cannot be embedded | Explicit supported fallback or block |
| EX-67 | Long export under memory pressure | Backpressure or safe failure |
| EX-68 | Worker stale progress | Ignored after cancellation |
| EX-69 | Result download retry | Same verified output bytes |
| EX-70 | Privacy audit | No student media, secrets or telemetry |
| EX-71 | Public link without host | No fake URL or published claim |
| EX-72 | Keyboard-only export flow | Reachable controls and status announcements |

## 22. Delivery phases and definition of done

Phase A — Audit actual repository and characterize existing serialization, asset storage, renderer capture and runtime. Establish actual schema versions and package compatibility plan. Phase B — Implement verified project backup/import, resource pinning, preflight and archive security tests. Phase C — Artwork SVG/PNG export with fidelity tests, multilingual fonts and transparency. Phase D — Separate production player build, static interactive packaging and clean-host integration tests. Phase E — Pure linear video frame plan, supported encoder/muxer, audio mix and decoded output verification. Phase F — Explicit presentation and scripted interaction resolution where feasible, with bounded simulation and parity tests. Phase G — UI polish, performance budgets, failure recovery and distribution documentation. Do not block core local backup waiting for advanced video encoding. Each phase must report actual typecheck, tests and known limitations, and must not mark mock outputs as production complete.

Definition of done: real validated files; editable project roundtrip; no partial import commit; shared runtime in interactive packages; all supported activity capabilities disclosed; no invented public hosting; finite video plan with deterministic frames and synced audio; artwork source preserved; no student data leakage; cancellation and resource cleanup verified; accessible export UI consistent with Scene/Design workspace. Unsupported advanced profiles remain clearly disabled.

Decision register: proposed `.canopy` extension and ZIP manifest version, static-site package delivery, initial archive caps, media profiles, quality presets, frame quantization, sample rate, one heavy job per tab, presentation/scripted demonstration policy and optional durable progress integration require implementation verification. Existing files 01, 02, 03, 04, 06 and 35 were reopened and reviewed for this document. No live application repository, encoder availability, deployment account or real output media was audited or tested during drafting. Library names are inherited candidates, not current capability guarantees. Actual publishing service, LMS interoperability and secure exam delivery remain outside local baseline.

**Next:** `37-TESTING-AND-QUALITY.md`.
