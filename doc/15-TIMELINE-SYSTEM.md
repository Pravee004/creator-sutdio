# 15 — Timeline System

**Canopy Studio | Implementation specification for Codex**  
**Status:** Proposed implementation contract; not a repository audit.  
**Dependencies:** 01–14, especially 02 System Architecture, 03 Data Models, 04 State and Persistence, 05 Design System, 06 Workspace UI, 09 Property Panel, 10 Project/Scene Management, 11 Canvas Editing and 14 Character Pose Animation.  
**Source:** User-provided `Pasted text(8).txt`, *Canopy Studio — Update 01 (Revised): Scene-Based Multitrack & Object-Level Timeline Architecture*, sections 1–36. This specification consolidates that revision with the approved workspace and canonical data model. Proposed policies below resolve implementation gaps; they are not claims that the original source already defined them.

## 1. Objective and non-negotiable architecture

Build a professional scene-based multitrack editor inspired by Premiere and After Effects, without exposing programming blocks. Each scene has independent visual, interactive and audio tracks. The main timeline answers **when does this object exist?** The internal object timeline answers **what happens to it during its lifetime?** The left inspector answers **how does the selected effect behave?** Reusable character animation definitions answer **which poses are played and at what rate?** The same canvas and shared bottom panel remain visible in both timeline views. No modal, second permanent timeline, independent Video/Interactive modes or right inspector.

Use canonical normalized project records, commands, selectors, registries, compiler and runtime. Scene Timeline, Object Timeline and mini timeline are projections of the same records, not three writable models. Keep the existing behavior records where compatible. Do not replace a working scheduler without parity tests. All controls must be functional; unavailable features are hidden or explicitly disabled with a reason. Adopt visual-first controls: range bars, handles, thumbnails, diamonds, waveform previews, scrub inputs and contextual popovers. Do not turn timing into lengthy forms.

## 2. Workspace placement and timeline shell

The approved Scene | Design workspace has a 52 px left navigation rail, one resizable left contextual panel (default 320 px), central canvas/contextual toolbar and bottom timeline beneath the canvas only. Timeline initial height approximately 25–30% of available workspace, adjustable; default 28% is a proposed preference. No scene timeline in Design Mode. Character pose strip there is not a timeline and does not edit motion timing. At 1024 px desktop width, preserve access to toolbar through overflow and collapse the left panel when necessary; never shrink time labels into illegibility. At 1920×1080 and 2560×1600 allow spacious tracks without wasting the canvas area.

```text
┌────────────────── Application bar · Scene | Design ─────────────────┐
│ Rail │ Contextual left panel │ Canvas toolbar                        │
│      │ Properties / Layers   │                                       │
│      │ Activities / Data     │             Scene canvas              │
│      │ Mapping / Assets      │                                       │
│      │                       │ Interaction States (when applicable)  │
│      │                       ├── Timeline toolbar ──────────────────┤
│      │                       │ Track headers │ Ruler & playhead      │
│      │                       │ V3 / V2 / V1  │ Visual object clips   │
│      │                       │ I1 / I2       │ Activities           │
│      │                       │ A1 / A2       │ Audio waveforms      │
└──────────────────────────────────────────────────────────────────────┘
```

Use a shared resizable TimelineShell with a sticky toolbar, fixed header column, synchronized vertical scrolling and horizontal time viewport. The ruler, clips, markers, automation overlays and playhead must share one time-to-screen mapping. Interaction States occupies a contextual strip above the timeline, not an independent data store or an additional track category. Expanding the timeline keeps canvas synchronization and provides a clear restore control. Collapsing it does not stop authored playback or discard edits; use explicit playback controls. Store pane size, zoom, scroll, track heights and collapsed groups as workspace preferences, not as authored timing.

## 3. Canonical timing model

Use the existing document 03 `TimeRange`, `Track`, `Clip`, `ActionSchedule`, `LocalTiming`, `Keyframe` and `Scene` definitions. All IDs are stable. Integer milliseconds are the proposed canonical time unit; verify legacy precision before migration. Ranges are half-open `[startMs,endMs)` with positive length. Instants have an explicit `atMs` rather than a zero-length clip. Validate safe integers and finite nonnegative values. The ruler can display seconds or timecode; frame rate is a presentation/export conversion, not another editable duration. Use rational FPS, e.g. 30/1, and compute frame positions from index to avoid cumulative rounded frame increments. Do not silently round existing authored millisecond times when changing FPS.

| Concept | Authority | Meaning |
|---|---|---|
| Scene duration | shared duration selector and scene duration mode | Authored end of scene |
| Object lifetime | visual clip range | Time during which root object exists |
| Motion duration | action range end minus start | Execution window of effect |
| Pose cycle | sequence length divided by playback rate | Reusable animation cycle |
| Audio source duration | decoded asset metadata | Available source window |
| Interaction window | activity activation clip plus config | Eligibility/activation, not learner wait |
| Learner elapsed time | runtime session clocks | Not authored project data |

```ts
// Illustrative pure helpers; import canonical types from domain.
function rangeLength(r: TimeRange): number { return r.endMs - r.startMs; }
function localToScene(r: TimeRange, t: number): number { return r.startMs + t; }
function sceneToLocal(r: TimeRange, t: number): number { return t - r.startMs; }
function contains(r: TimeRange, t: number): boolean {
  return t >= r.startMs && t < r.endMs;
}
```

Never maintain `object.start`, `object.duration`, `clip.duration` and a motion duration field as competing sources. Derived caches may be rebuilt by revision. Object local origin is the clip start. For child objects of a group, use inherited root lifetime; the baseline does not independently schedule grouped children as main visual clips. The group's children remain targetable when their local time is resolvable. Reject incompatible group operations rather than inventing hidden child timing.

## 4. Track structure and ordering

Track categories are V (visual), I (interactive), A (audio). Dynamic counts, no fixed V1–V4 limit. Use category order V then I then A, with higher visual tracks above lower tracks; document 03 stores top-to-bottom `scene.trackOrder`. Propose derived display numbers descending for V tracks from top to bottom (V3, V2, V1); display I/A numbers consistently within their category. Numbers may change on reorder; stable track IDs and user-entered names never change merely because display numbering changes. Do not resolve references by labels or row index. Empty starter scene may have V1/I1/A1; avoid dummy clips.

Track headers include number, editable name, category icon, lock and contextual options. Visual track eye controls authored enablement; interactive track enable controls eligibility; audio mute/solo controls mixing. Important reconciliation: source calls visibility render-affecting, while document 03 distinguishes `editorHidden` from `enabled`. Label an authored eye control clearly as visibility in lesson and keep an optional separate editor-only hide control in menu. Do not bind both to one ambiguous toggle. Track selection is editor-only. Audio solo is proposed as monitor-only for preview unless a separately approved export mix policy persists it as authored; `Track.audio.solo` currently exists in schema, so explicitly migrate or project it as monitor state without silently changing older projects. Authored mute is honored by lesson and export. Track lock prevents editing, including object-local actions, without stopping playback. Object locks inherit effective parent/track constraints. Track height and collapsed group are local UI preferences.

| Command | Effect |
|---|---|
| Add Track | Insert validated category track at chosen position |
| Rename Track | Update display name, preserve ID |
| Reorder Track | Within category only; V changes stacking |
| Lock Track | Block edits, not playback |
| Hide Visual Content | Authored enablement, distinct from editor hide |
| Disable Interactions | Prevent activation, cancel safely in preview session |
| Mute Audio | Silence output without deleting clips |
| Solo Audio | Monitor selected eligible A tracks; clearly label export behavior |
| Delete Track | Dependency check, impact summary, atomic deletion/repair |

Deleting nonempty tracks requires confirmation and must not delete shared assets. Deleting visual track removes owned root instances, descendants and scheduled actions only through reference-aware deletion. Incoming activity/condition/action references must be repaired or operation cancelled. Deleting I track checks activity-owned data/rules and inbound references. A track can be empty. If no track of requested category exists during placement, create compatible track in same transaction. Lock checks apply to deletion/reordering as well as drag.

## 5. Scene Timeline appearance and interaction

```text
Scene 02 / Count the apples      + Track    Play  Pause  Restart   03.000 / 10.000  Snap  − Zoom +
                 0s       2s       4s       6s       8s      10s
V3  Apples      |          [Apple 01 FX──────]                 |
V2  Basket      | [Basket───────────────────────────────────]   |
V1  Hen         | [Hen 01 FX────────────────────────────────]  |
I1  Question    |                           ◆ Count apples     |
A1  Narration   | [∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿]                         |
A2  Music       | [∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿]          |
```

Every root visual instance has one visual clip; every activity has one activation clip in baseline; audio clips independently reference assets and trims. Backdrop is scene-level, not V clip. Characters, images, SVG artwork, shapes, text, video, data displays and groups are supported visual types. Clip shows thumbnail (if available), readable name, duration via width, selection/lock state and optional FX count. FX count derives from enabled or total action count with clear tooltip; never displays separate motion bars in the main timeline. Use category cues in addition to color. Color proposals from earlier UI: muted purple visual, amber interaction, teal audio; selected outline #8B7CF6 or #B6A5FF. Base workspace #14141C, timeline #1C1C26, header #242430, borders #343440, primary text #F2F2F5. Use shared SCSS tokens. Minimum label/handle sizes should follow document 05; narrow clips show compact icon and tooltip, not expanded hit geometry that alters actual time.

Single click clip selects corresponding canvas entity and left properties. Double-click visual clip opens Object Timeline; double-click audio selects appropriate trim/effects inspector rather than inventing object timeline for audio. Double-click interaction selects Activity setup and state strip. Keyboard equivalent via Open Object Timeline command. Empty space click clears selection; ruler click seeks; distinguish range selection from playhead seeking. Context menu supports Select, Rename, Duplicate, Delete, Copy/Paste, compatible Move to Track, Open Object Timeline and supported trim operations. On drag, show ghost range, destination track, exact proposed time and snap line. Commit once on pointer release; Escape cancels. Use real pointer capture and keyboard alternative. No changes to authored model during drag except a transient editor preview.

## 6. Scene toolbar, ruler and playhead

Provide Add Track, Play/Pause, Restart, Stop, Go to Start/End, current time, total authored duration, zoom out/in, Fit Timeline, Expand/Restore and Snap. Use grouped icon buttons and tooltips. Add Track menu has Visual, Interactive, Audio. Play begins from current cursor if in range; if at end propose restart at zero. Pause retains cursor. Stop cancels active preview session and returns to start (proposed consistent transport policy). Restart cancels prior preview state and starts a fresh preview from zero. Distinguish authoring visual preview from Test Interaction; transport defaults to safe visual inspection. Exact seek time input supports seconds/millisecond or frame/timecode conversion with validation; no duplicated time fields. On scrub, reconstruct visual state rather than launching a live interaction. Use keyboard controls only when focus is in applicable editor context, never intercept typing.

Compute ruler tick spacing using a 1–2–5 scale with readable pixel separation; subsecond and frame marks when zoomed in. A shared mapping `x = timeMs * pxPerMs - scrollLeft` is applied inside the time pane after accounting for header offset and viewport rectangle; inverse conversion clamps to valid time domain. Maintain a single logical cursor. Zoom around playhead or pointer while preserving time under anchor. Fit derives scale from available width and effective duration, not from a hardcoded 10 seconds. At end boundary the exact playhead is legal; no object is active at its exclusive end. Optional last-frame inspection is a separate explicit command, not hidden epsilon math. Keep playhead visible during playback if follow mode is enabled; allow user scroll without forced recentering.

## 7. Clip movement and resizing

Move visual clip by delta while preserving range length, local actions and keyframes. Drag across compatible V tracks updates `trackId`, both `clipOrder` arrays and range atomically. Reject wrong category, locked targets, negative start, and invalid references. In fixed scene duration, proposed default allow out-of-range authoring only with explicit warning/confirmation; evaluation remains constrained. For auto mode, duration derives new end. Overlap on same V track is allowed using stable stacking rule (later `clipOrder` above earlier). Do not implement automatic ripple as default. User can move multiple selected compatible clips together by one constrained common delta; preserve relative offsets. Cross-category multi-drag is rejected unless explicit mapping is supported.

Visual edge trim policy: left trim changes clip start and thus object local origin; right trim changes end. Both preserve original local action times (left trim is NOT a source slip operation). Example `[3000,5000)` with Move `[0,1000)` becomes `[3500,5000)` on left trim: Move resolves `[3500,4500)`, remaining effects may be truncated. Show a concise hint that left trimming shifts local origin. If a future preserve-absolute-timing mode is requested, implement a distinct command that adjusts all action/keyframe local timestamps atomically and handles negative values explicitly; do not silently introduce this behavior. Extend lifetime without stretching effects. Shorten lifetime without deleting authored out-of-range ranges or keys. New actions must fit current lifetime. Existing out-of-range records remain structurally valid but carry diagnostics; compile only their in-range contributions. When extending again, the original effect reappears.

Example: Apple at scene 3–5s, Move local 0–1s, Bounce local 1–2s. Move Apple to 5–7s: Move resolves 5–6s, Bounce 6–7s. Shorten to 5–6.5s: Bounce is evaluated only until 6.5s and retains authored end 2s. Extend back to 7s: full Bounce restored. No proportional retime by default. Optional Stretch Motions to Fit is explicit, previewed, validates rounded key collisions and includes every supported time channel. Do not offer until all affected action types can retime losslessly. Character pose rate remains unchanged by range retime unless user explicitly changes reusable animation definition; keyframes and effect windows are not pose speed.

## 8. Object Timeline navigation and layout

Double-click visual clip, or select Open Object Timeline in left Motion section. Replace same bottom panel, keep active scene and canvas, select target, remember scene zoom/scroll/group collapse. Breadcrumb `Scene 02 / Apple 01` with clickable scene segment and Back. No new page, modal or permanent second timeline. Store per-scene/per-object viewport state keyed by stable IDs. Cursor when entering is `clamp(sceneCursor - clip.start, 0, length)`; if previously outside clip, move global cursor to corresponding boundary and make that explicit. Returning to Scene retains current corresponding scene time, restores zoom/scroll, and optionally reveals selected clip if not visible. Switching scene exits object view unless remembered object is valid in target scene; never retain stale object references. Deleting selected object exits gracefully.

```text
‹ Scene 02 / Apple 01     + Motion   + Keyframe    Play   0.50 / 2.00s   Snap
Local time                     0       .5       1       1.5       2s
Apple 01 · Lifetime            [===================================]
▾ Move                         [────────────]
   Position X                   ◆     ◆      ◆
   Position Y                   ◆            ◆
▾ Rotate                              [─────────────]
   Angle                               ◆            ◆
  Bounce                                        [──────────────────]
  Change Color                        ◆
```

First row is object lifetime overview, read-only range in internal timeline (lifetime edited on Scene clip). Effect rows show name, enabled state, range, lock inheritance, expand chevron and contextual menu. Show only scheduled actions owned by selected root/selected compatible child, with explicit child context; event-triggered actions are not incorrectly inserted at arbitrary authored times. Separate motion, appearance and pose sections if useful without requiring lanes for each type when no effects exist. Keyframe rows expand on demand. Instant actions use diamond/marker, not misleading positive-width duration bars. Linked gait from Move may be rendered as read-only derived pose contribution, not duplicate action. Range color and selection align with inspector. Empty state `+ Add Motion` opens shared contextual menu.

Object toolbar includes Back, Add Motion, Add Keyframe (only when compatible), Play/Pause, Stop, Restart Object, Start/End, previous/next keyframe, current local time, lifetime, zoom, fit and snap. Object playback uses scene visual sampling over its local range, other scene objects still evaluated at corresponding scene time. Stop returns local zero; do not start independent global player. At local end, playback stops; no implicit loop except an explicit preview loop. Selected object may disappear at exclusive endpoint; show editor-only ghost bounds if useful with label, never export. Global playhead and mini timeline are projections of same cursor.

## 9. Shared effect ranges and properties

Motion catalogue: Move (includes Glide via easing), Rotate, Bounce, Shake, Scale, Flip, Return to Position, Move Along Path. Appearance catalogue: Show, Hide, Highlight, Change Color, Change Opacity, Change Image, Change Pose, Change Text. Character action Play Animation uses compatible reusable sequence. Easing presets Linear, Ease In, Ease Out, Ease In Out. No separate Glide action. Source proposed Design/Animations/Motion tabs inside inspector; approved later design documents use expandable contextual sections instead. Preserve functional separation with section navigation, not additional workspace modes or complex forms. Character poses appear as thumbnails; Animations section creates reusable sequences; Motion and Appearance Actions sections apply instance actions. No Kind or Duration input in reusable animation creation.

Use `ActionSchedule.objectTime` with owner object and `LocalTiming`; action target is separately validated. Range drag changes local start/end by delta, retains relative key positions. Range edge resize changes start or end with deterministic policy: propose generated endpoint keys move to new boundaries while intermediate keys keep their absolute object-local times. If intermediate keys would be outside, show preview diagnostic and require explicit trim, clamp or proportional retime choice before committing; avoid key collisions and never silently delete. For effect ranges shortened indirectly by lifetime, preserve original authored keys. For instantaneous action, move timestamp only, no range handles. If an action's timing representation cannot support requested resize, disable operation and explain. Duplicate gets new action and channel/keyframe IDs, same asset references, proposed placement after original or offset with validated bounds. Enable/disable action affects evaluation, not deletion. All changes synchronize left inspector, expanded timeline and canvas. Dragging across conflicting channels displays warning; no nondeterministic winner.

## 10. Mini Timeline — compact timing controls

The selected effect has a compact timing surface inside the left inspector. Ruler spans whole object lifetime, not full scene. Show selected bar or instant marker, start/end handles, global cursor projected locally, compatible keyframes, previous/next, add/delete key, exact Start and End, Preview and Fit to Object. No redundant editable Duration. Render exact times below bar and label corresponding scene timestamps if useful. A 320 px panel cannot fit all toolbar items in a single row; use compact icon group and accessible overflow. Use shared range drag solver and keyframe commands. Advanced channels expand on selection; default view simple. During drag update transient canvas and main Object Timeline via same editor overlay, commit one command. Editing expanded timeline updates mini timeline immediately without synchronization effects copying state between components. If event-triggered action is selected, use event-relative timing controls and label feedback clock/delay, not object timeline ruler unless explicitly mapped. Event delay and range are distinct canonical fields; no fixed scene placement inferred.

## 11. Keyframe model and operations

Document 03 `AnimationChannel` stores typed property keys and `Keyframe<number|string>` with `timeMs` and `easingToNext`. Object scheduled keys are object-local (not action-relative); moving effect must offset keys by same delta. Support automatic start/end keys for suitable Move/Rotate/Scale channels when creating effects, without asking user to manually keyframe simple moves. Avoid two competing values: proposed baseline simple configuration is authoritative until explicit Convert to Keyframes creates channel values atomically; generated visual endpoint markers are derived when no authored keys exist. In keyframed mode channel values are authoritative for that property; config supplies only non-channel parameters. Do not store generated and explicit endpoint keys with conflicting settings. Coordinate schema/registry with document 16.

| Action | Suitable keyframe channels | Policy |
|---|---|---|
| Move | x, y | logical coordinates, interpolate |
| Rotate | rotation | unwrapped degrees, preserve 360/720 turns |
| Scale | scaleX, scaleY | finite validated values |
| Move Along Path | progress | 0–1 along validated path |
| Change Opacity | opacity | clamp 0–1 |
| Change Color | color | documented color interpolation |
| Change Pose/Text | pose/text | discrete hold, no morph |
| Bounce/Shake | procedural parameters | no per-cycle generated keys; extensions only |
| Flip | instant discrete state | existing channel schema has no flip key; extension required |
| Return to Position | x/y or derived reference | follow shared action contract |

Source requests Bounce height/speed, Shake intensity/speed and flip keyframes; document 03 does not yet include these channel discriminants. Do not encode them as unrelated fields or fake controls. Extend canonical discriminated channel schema, migrations, validation, evaluator and UI together before enabling. Likewise Hold interpolation must be reconciled with canonical `Easing` type; discrete channels always step regardless of UI curve. For numeric interpolation, evaluate using normalized segment progress and easing from preceding key. Duplicate times within a channel are rejected or explicit Replace at Timestamp command; no arbitrary iteration winner. Sort by time, stable IDs. At exact key time use exact value. End key at range end may be sampled for hold contribution even though active interval is exclusive; restore policy removes effect at endpoint. Avoid crossing neighboring keys unintentionally; constrain or allow reorder with explicit collision handling.

Add key at cursor within effect range, select current value as default, edit time/value via inspector, drag, delete intermediate, copy/paste compatible keys, duplicate with distinct ID and valid time, previous/next and snap. Endpoint deletion is disabled for generated or required endpoints; allow removing entire keyframe mode only through explicit command preserving a valid simple configuration. Multi-key drag uses one delta and all-channel validation. Paste relative to earliest copied time and cursor; reject incompatible channels, overflow or collisions with repair choices. Preserve IDs during move/resize and restore on undo. Use keyboard arrow nudging by frame or fine time step and accessible selected-key description. Never use DOM pixel positions as canonical timing values.

## 12. Effects, channels and deterministic composition

Separate primary transform from temporary offsets and appearance. Proposed baseline consistent with 02/14: evaluate base transform then active/held primary position, rotation, scale and mirror state, then procedural temporary offsets, then appearance/pose; renderer combines matrices consistently. Move, Return and Path compete for primary position; Rotate affects rotation; Scale affects scale; Flip affects mirror; Bounce/Shake add temporary offsets and optional scale contributions where supported. Compatible independent channels combine. Conflicting primary channels have deterministic precedence using canonical `scene.scheduledActionOrder` and start time, with explicit diagnostics; propose latest applicable start, then later order on tie. Coordinate exact hold/restore policy with 16; if existing valid semantics differ, preserve and document, do not quietly change. Held actions must not override a later active action unpredictably. A restore effect drops its contribution and reveals underlying sampled state. Do not accumulate transform every frame; evaluate absolute values from time and precomputed reference state. Resolve relative start values using compiler/evaluator at action start, excluding self and respecting deterministic ordering; detect cyclic dependencies. Return to Position target definition belongs to motion spec.

Two simultaneous full-image animations compete on pose channel. Move-linked gait is temporary pose contribution, with explicit Play Animation priority and restore as document 14; no automatic limb blend. Character pose sequences loop within assigned range, using speed presets 4/8/12 poses per second proposed earlier. Calculate index from elapsed local time; no frame counting. Motion direction changes transform, not automatically changing pose unless configured. Audio sync to Speak is authored via corresponding time ranges, not a duplicate duration field. A 4-pose sequence at 8 poses/sec has 0.5s cycle and loops 6 times in 3s; rate is independent of assignment length.

## 13. Interactive tracks and activation semantics

Supported activity catalogue is the approved 12: Tap/Click, Multiple Choice, Drag & Drop, Match Pairs, Arrange Order, Fill Blanks, Counting, Drawing/Tracing, Coloring, Voice Answer, Puzzle and Interactive Story. Source also mentions True/False and custom interactions; represent True/False as MCQ template and keep arbitrary custom types unavailable pending registry support. Activity setup remains visual-first with shared feedback states, not a new mode. One I clip per activity in baseline. Blocking activity uses marker-like visual at activation time (clip start), with a valid positive backing `Clip.range` required by document 03. Proposed backing end is one frame-equivalent positive ms after start when there is no authored window; this is a layout/activation representation, not a timeout. Validate this policy with canonical model; if a dedicated instant activation type is approved later, migrate rather than storing both. Nonblocking activities use an explicit active window; no fixed learner response duration for blocking. Time limit, if configured, is a runtime timer separate from clip length. Provide small `Pause & Wait` versus `Continue Playing` segmented control and timeline marker/window visualization. No stretched fake duration for learner response.

At activation during real playback, create activation identity, initialize applicable state and pause scene clock if blocking. Scene visual state remains frozen while event feedback clock may progress, allowing Clap, sound, score display and other feedback. A correct/incorrect response, retry and completion are dispatched by shared Interaction engine and event rules, not timeline-specific validation. Resume when configured completion and bounded feedback barrier satisfied; cancellation, navigation and reset dispose scope-owned effects. Multiple I tracks may contain activities; simultaneous blocking activations require explicit deterministic policy (proposed stable track/clip order queue, with conflict warning and no silent overlap). Nonblocking overlapping activities must have compatible target/input ownership; warn or reject ambiguous target contention. Disable I track prevents activation; editing lock does not. At scene end unresolved blocking activity remains waiting, not forcibly completed. Nonblocking expiry behavior belongs to 22; do not silently award completion on expiry.

Seeking in editor is visual reconstruction only; show activation indicator or simulated Before state without dispatch. Test Interaction opens isolated runtime from a defined checkpoint or fresh scene; do not infer past answers from timestamp. Score increments once per configured event identity, never per frame or scrub. Event-triggered motions/audio are authored in Mapping/Interaction States and event-relative inspector, not as fixed scene clips. Scene clock and event clock are separate; global pause freezes applicable clocks, and navigation invalidates pending callbacks. Document 21/22/35 define exact lifecycle and barriers; timeline must not bypass those contracts.

## 14. Audio tracks and media trim

Normal A tracks contain narration, character voice, music, sound effects and imported audio. Concurrent tracks mix using shared audio adapter. Show waveform where decoded peaks exist, loading state and explicit unsupported media indicator. Waveform data is cached by asset revision, source range and resolution; do not fake waveforms. Audio clip stores `range`, `sourceRange`, playback rate, loop, gain, muted, pan, fades, volume keys and supported effects per 03. Move changes scene range only. For non-looping trim at rate r, proposed right trim changes source end by scene delta × r; left trim changes source start by delta × r and scene start accordingly. Clamp to available source and positive duration; account for canonical rounding. Preserve rate; no silent speed changes. Looping trim policy must preserve loop region and distinguish source window edits from repeated scene length; until validated, expose only scene end resize within loop semantics. Audio volume keys use clip-local time (verify existing schema convention), fades may need explicit repair if trim makes sum exceed length. Do not stretch source just because scene width changes. Clip label shows title, duration and waveform; volume envelope only in expanded audio view. Inspector supplies trim, gain, fades, pan, mute and effects via reusable visual controls. Details belong to 19.

Audio source playback begins at source start plus elapsed scene time × rate, loop modulo valid source window where applicable. Pause/seek cancels and reschedules safely; avoid overlapping stale sources. During blocking wait, scene-timed narration/music pauses by default; event-triggered sound uses feedback clock according to rules. Correct/wrong feedback sounds belong to event actions, not automatically timed A clips. Solo monitoring policy must not unexpectedly silence export. Video embedded audio has explicit source/mute policy per visual video object; avoid duplicating sound through A track unless user deliberately extracts audio and mutes original. Browser autoplay restrictions and unavailable decoding must surface clearly. No simulated playback reported as real.

## 15. Authored duration and scheduling boundaries

Implement one pure `getEffectiveSceneDuration` (name illustrative) consumed by scene cards, timeline ruler, compiler, preview, player and export. Fixed mode returns validated positive `scene.duration.endMs`; auto mode uses maximum relevant enabled clip ends and supported scene-level scheduled endpoints. Proposed policy: authored mute does not shorten scene, editor hide/lock and monitor solo never affect duration; runtime-disabled track is excluded. If all relevant timed content absent, fallback 5000 ms (document 10 proposed). Object-local actions do not extend lifetime or scene duration. Scene-level instant at t requires explicit endpoint policy: proposed include a minimal positive scheduling quantum beyond t in auto mode or handle as terminal event via compiler; choose one with 35 and test. Fixed scene end is exclusive for ordinary events; explicit Scene End lifecycle fires once at terminal boundary, not ordinary time events scheduled beyond it. Blocking marker backing range contributes activation eligibility boundary but never elapsed learner wait. Fixed end truncates evaluation, retains authored data with warning, and publish validation rejects unreachable required activities. Do not use timeline viewport end or playhead max as authored duration authority.

```ts
// Pseudocode: use actual project accessors and validated scene-time endpoint policy.
function effectiveDuration(scene: Scene, relevantEnds: number[]): number {
  if (scene.duration.mode === 'fixed') return scene.duration.endMs;
  return relevantEnds.length ? Math.max(...relevantEnds) : 5000;
}
```

Avoid spreading unbounded arrays in production; reduce maximum. Compiler builds sorted activation/event boundaries and action indices from immutable authored revision. Advance playback by elapsed monotonic clock, not `setInterval` increments. Scheduler detects crossed boundaries in chronological order even when frames skip, processes stable priority, and stops at earliest blocking checkpoint instead of jumping past it. Store last processed time and runtime event identities. Seek reconstructs using evaluator, not forward event simulation. At scene entry time 0 events fire once in real playback even if first frame occurs later. At restart fresh run identity resets event dedupe as configured. Scene navigation handles cancellation; Cut is baseline, non-cut transitions need approved schema/timing integration (10/35), no fake transition clip.

## 16. Snapping, markers and time precision

Snap candidates: scene start/end, playhead, other compatible clip edges, scene markers, relevant frame grid, action boundaries and keys in Object Timeline. Proposed threshold 6–8 CSS pixels, convert to ms using current zoom; evaluate nearest candidate with deterministic tie priority (playhead, explicit marker, clip edge, grid), exclude moving selection's own edges. Keep snap indicator and tooltip showing resulting time. Modifier temporarily bypasses snapping; exact numeric entry can bypass unless frame lock is explicit. Avoid jitter by optional small release hysteresis. Snap both edges for move but choose one delta for entire selected group. Resizing snaps only manipulated edge. Clamp against valid bounds after solver and clear indicator if clamped result differs. Use same solver in scene/object/mini timeline. Frame conversion uses rational FPS and consistent rounding once on commit. Marker CRUD uses stable IDs, time and label from Scene schema. Marker is annotation, not trigger; adding marker must not create behavior or extend duration unless explicit future event-marker type is implemented. Marker beyond duration can remain with diagnostic; allow navigation only within valid scene domain. Marker duplication/reorder and undo use commands. Optional colored labels need schema extension; do not persist ad hoc fields.

## 17. Advanced editing scope and reference safety

Baseline move, edge resize, duplicate, delete, copy/paste and compatible track drag are mandatory. Split/Razor, Ripple Delete, Slip and Slide are proposed advanced operations, not a promise of working features. Audio split can be implemented first by splitting source and scene windows at same mapped time, dividing/rebasing fades and volume keys with explicit policy. Visual split is unsafe without semantic partition of actions, keyframes, object IDs and interaction references; baseline disable with explanation. If approved later, define whether split creates two independent instances or segmented lifetime model, migrate schema as required, evaluate start state and remap external references with user confirmation. No second visual clip referencing same root under current invariant. Ripple shifts selected subsequent clip ranges/markers according to explicit scope, preserves local action times, checks blocking activity dependencies and locks, and must be atomic. Slip modifies media source range without changing scene window; Slide changes clip position while adjusting neighbors under explicit constraints. Neither applies to ordinary artwork unless meaningful. No unsupported toolbar icon presented as functional.

Duplicate visual instance remaps object and owned action/channel/keyframe IDs, retains asset/pose/animation references. Duplicate group remaps descendants and internal targets. External activity references are not automatically redirected; show what remains shared. Copy/paste uses versioned typed clipboard payload with dependency closure, validates project compatibility and asset availability. Across scenes, remap scene-local data/rules only with explicit supported policy; reject unresolved references. Deleting clip uses same command as deleting corresponding canvas object/activity. Audio deletion removes clip reference, not underlying asset. Dependency check from document 12/03 is mandatory. All affected updates in one history transaction.

## 18. State, persistence and commands

Canonical project store owns track order, clips, actions, channel keys, markers and scene duration. Editor session owns current scene/object IDs, selection, cursor, active tool, zoom, scroll, drag overlay, open rows and playback transport state. Runtime session owns evaluated transforms, active activities, scores, clocks and audio handles. Never persist per-frame values as authored changes. Apply command validates target IDs, locks, compatibility, ranges and revision. Command overlay is temporary until commit; undo restores exact previous canonical values and references. Autosave revision-aware per 04; no save per pointermove. Reopening restores authored tracks, ranges, keys, settings and approved workspace preferences; runtime starts fresh.

Illustrative command surface (adapt to existing dispatcher, not a new parallel engine): `addTrack`, `renameTrack`, `reorderTrack`, `setTrackEnabled`, `setTrackLocked`, `setTrackAudio`, `deleteTrack`, `moveClip`, `resizeClip`, `moveClips`, `duplicateClip`, `deleteClip`, `setActionTiming`, `setActionEnabled`, `moveKeyframes`, `setKeyframeValue`, `addKeyframe`, `deleteKeyframe`, `setMarker`, `setSceneDuration`. Use validated discriminated command types and transaction groups. `moveClip` updates old and new track indexes atomically; `resizeClip` checks kind-specific policy. `setActionTiming` and key edits update same action record, not timeline layout store. History must work across scene/object view switches. Selection after undo must resolve current IDs; if deleted, clear safely. Do not resurrect runtime interactions through undo. When project changes during preview, cancel or rebuild from a new immutable revision with clear restart; do not combine old compiled schedules with new authored state.

## 19. React component architecture and styling

Reuse React TypeScript, Zustand selectors, SCSS/BEM, shared tokens and components from earlier files. Suggested paths (inspect repository first):

```text
src/components/timeline/
  TimelineShell.tsx        TimelineToolbar.tsx
  TimelineBreadcrumb.tsx   TimelineRuler.tsx
  TimelinePlayhead.tsx     TimelineViewport.tsx
  TrackHeader.tsx          TrackGroup.tsx
  SceneTimelineView.tsx    ObjectTimelineView.tsx
  VisualClip.tsx           InteractiveClip.tsx
  AudioClip.tsx            Waveform.tsx
  EffectRow.tsx            KeyframeLane.tsx
  KeyframeMarker.tsx       MotionMiniTimeline.tsx
  TimelineZoom.tsx         TimelineSnapToggle.tsx
src/engines/timeline/
  time.ts                  duration.ts
  snapping.ts              ranges.ts
  keyframes.ts             selectors.ts
src/runtime/compiler/      # compile schedules and indexes
src/runtime/evaluator/     # deterministic visual sampling
src/runtime/scheduler/     # real playback events and clocks
```

Use `.timeline`, `.timeline__toolbar`, `.timeline__header-column`, `.timeline__viewport`, `.timeline-track`, `.timeline-track--visual`, `.timeline-clip`, `.timeline-clip--selected`, `.timeline-clip--locked`, `.timeline-effect__range`, `.timeline-keyframe--selected` etc. Do not use inline CSS for static application styling. Dynamic position/width from geometry mapping is a documented renderer exception (CSS custom properties or transform variables as appropriate to existing conventions); avoid generated style objects unrelated to geometry. Share gesture handling and ruler conversion among all views. Use accessible buttons with labels and tooltip; drag has keyboard/numeric alternatives. Track lists and time surfaces can use virtualization only after measuring; keep focused/dragging item mounted and row/header heights aligned. Memoize derived indexes by revision; playback cursor updates must not rerender entire project. Use requestAnimationFrame for visible playhead/render, not as authority for timeline time. Cache waveform peaks and thumbnails; release resources on switch/unmount. Use ResizeObserver with cleanup; avoid feedback loops between scrolling header and body. Test at min desktop width and high DPI.

## 20. Worked lesson: The Number Workshop

Scene 02, 10-second authored scene, solid garden backdrop. V3 Apple 01 `[3000,8000)`, V2 Basket `[0,10000)`, V1 Hen `[0,10000)`. I1 Count Apples activation at 6000ms, blocking, valid backing range per activation policy. A1 Narration `[0,5500)`, A2 Music `[0,10000)`. Apple local Move `[0,800)`, Rotate `[500,1200)`, Bounce `[1200,2000)`. Hen local Speak `[0,5500)`, then Walk/Move if desired after activity according to authored configuration. Score project variable initial zero, bound to visual display, correct rule increases by ten once per activation. Correct feedback Clap Hen for 1500ms and sound using event clock. At 6000ms scene clock pauses; learner waits 12 seconds, then correct answer triggers score and feedback, resumes after barrier. Authored duration stays 10 seconds; elapsed session longer. Apple and Hen must exist at frozen scene time for feedback; do not resurrect deleted/out-of-lifetime targets. Scrub to 6500ms in editor shows time-sampled scene without adding ten points or pretending learner answered. Test Interaction starts isolated runtime. Move Apple clip to `[4000,9000)`; Move resolves 4000–4800, Rotate 4500–5200, Bounce 5200–6000, local keys unchanged. Shorten Apple to end 5500: Bounce partly truncated and activity at 6000 has missing active target diagnostic. Restore end before publish. Save/reload, verify all ranges and references. No shared asset overwritten.

## 21. Compiler migration and implementation phases

First inspect current timeline, behavior scheduling, renderer visibility, preview/player, storage and existing tests. Record exact existing models, legacy track numbering, effect time convention, current duration function, lock/visibility policy, activity schedule and media trim. Prior user-reported work includes compiler and multitrack mock integration; treat those as reports, not verified current repository facts. Preserve already working features. Build fixtures for old and new schemas; identify duplicate stored timing fields and choose authoritative source with migration report. Legacy scene-level motion clips migrate to owned object-local actions by subtracting root clip start; do not guess owner if ambiguous. Preserve original backup and diagnostics for invalid or negative local ranges. Existing Glide records migrate to Move with appropriate verified easing, not a guessed curve. Validate and commit atomic schema migration with tests and rollback/recovery per 04.

Phase A inventory and golden fixture parity. Phase B shared timing math, canonical duration and compiler cross-check. Phase C dynamic V/I/A Scene Timeline, track headers and clip selection/move/resize. Phase D object-local view, breadcrumbs, mini timeline and shared gesture engine. Phase E effect/keyframe editing, overlap diagnostics and pose integration. Phase F activity activation and audio scheduling with real preview parity, dependency repair and persistence. Phase G responsive layout, performance, accessibility and regression tests. Advanced split/ripple/slip/slide only after baseline passes. Each phase requires typecheck and applicable tests; do not claim completion from screenshots. Use existing mock repository if backend unavailable but real browser persistence and real execution. No mock score or fake animation merely to satisfy UI appearance.

## 22. Acceptance criteria and test matrix

| Scenario | Required result |
|---|---|
| Scene switching | Independent tracks and clips; no stale selection/cursor |
| Dynamic tracks | Add/rename/reorder/delete any category; stable IDs |
| Main clip display | One Apple clip despite four motions; no separate pose clips |
| Track order | V higher stacking, same-track deterministic tie-break |
| Lock/visibility | Lock blocks edits only; authored visibility distinct from editor hide |
| Clip move | Local action/key times unchanged; scene times shifted |
| Clip shorten/extend | Authored effects preserved and restored; diagnostics shown |
| Left trim | Local origin moves; no hidden source-slip behavior |
| Object timeline | Same bottom panel, local ruler, breadcrumb restores viewport |
| Mini timeline | Edits same action and keys, immediate synchronization |
| Keyframes | Add/move/value/delete/undo, no duplicate timestamps |
| Multi-turn rotation | 720 degrees preserved, no shortest-angle collapse |
| Simultaneous effects | Position + rotation + scale + procedural offsets deterministic |
| Pose sequence | Loop at configured speed; no separate reusable duration |
| Audio trim | Correct source window, rate preserved, waveform matches |
| Blocking activity | Scene freezes, feedback advances, no duplicated score |
| Nonblocking activity | Eligibility follows authored window and lifecycle |
| Seek | Correct visual state; no answer submission, navigation or reward |
| Scene start/end | Half-open boundary behavior and lifecycle once |
| Fixed duration | Out-of-range warning, no destructive clipping of authored data |
| Auto duration | Same value in scene list, ruler, preview and export |
| Save/reload | Tracks/actions/keys and references survive |
| Undo/redo | Single gesture entry, works across view switches |
| Delete/duplicate | Dependency-safe, shared assets retained |
| Responsive | 1024/1920/2560 desktop, aligned headers and scroll |
| Accessibility | Keyboard seek/move/trim, focus, readable labels and status |

Unit tests: range math and inverse conversion, frame rounding, snap tie-break, clamp, duration, command invariants, keyframe interpolation and collision, order resolution, pose sampling, audio trim and boundary scheduler. Integration: commands/history/storage, migration fixtures, canvas renderer and shared compiler, activity pause/resume and event dedupe, audio cancellation. Browser tests: create scene, add tracks/assets, move/resize, double-click object, edit mini timeline and key, seek, test blocking answer, undo and reload, verify preview and supported player output at same times. Include dropped frames, hidden tab/resume policy, stale asynchronous decode and save race. Compare actual sampled state and rendered fixtures, not screenshots alone. Record unsupported features and failing tests; no unverified claims of parity or FPS.

## 23. Proposed decisions and exclusions

Explicit defaults to verify: integer-ms migration, V display numbering, 28% panel height, 6–8px snapping, 5s empty duration, left trim shifts local origin, monitor-only solo, blocking marker backing range, same-time activation queue, action overlap priority, keyframe resize policy and terminal instant scheduling. These are engineering proposals where the source was ambiguous or canonical model required reconciliation. Source requests advanced procedural and flip keyframes; current channel types need extensions. True/False is a template; arbitrary custom interaction types, live transition effects, independent grouped-child lifetime, destructive visual split, automatic retiming and unsupported audio effects are excluded until explicit contracts exist. Repository code and current runtime behavior have not been audited or tested in this document task. Codex must verify existing files, reconcile migrations, implement and run tests before claiming working functionality. Preserve approved visual-first layout and source architecture. Next documents 16 Shared Action Engine, 17 Motion Actions, 18 Appearance Actions, 19 Audio, 21 Mapping, 22 Interaction Engine and 35 Playback refine execution policies without duplicating timing authority.
