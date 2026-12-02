# 17 — Motion Actions

**Product:** Canopy Studio  
**Document status:** Implementation specification; not implementation evidence  
**Depends on:** 03 Data Models, 05 Design System, 07 Scene Mode UI, 09 Property Panel System, 11 Canvas and Object Editing, 14 Character Pose Animation, 15 Timeline System, 16 Shared Action Engine.  
**Primary requirements:** supplied `Pasted text (3)(1).txt` (Update 04: Motion Properties & Object-Level Timeline), reconciled with the subsequently approved workspace and canonical action contracts.  
**Implementation target:** React + TypeScript + SCSS/BEM; existing repository and mock services; actual persistent project data; shared runtime.

## 1. Purpose and non-negotiable decisions

Motion makes an authored scene object move, turn, bounce, shake, grow, mirror, return or travel along a route. It is a visual layer over authored scene design, not a second copy of the object's transform. A creator should be able to make a character walk across a scene or make a wrong answer shake without writing code, dragging programming blocks or opening a complicated form.

The approved motion inventory is Move, Rotate, Bounce, Shake, Scale, Flip, Return to Position, Move Along Path. Glide is integrated into Move through the easing selector. Character-specific Play Animation is available beside motions as a shortcut to the shared character action, not a ninth motion discriminant. Motion and full-image pose changes are independent contributions. Ordinary audio remains in A tracks, event-triggered audio uses the shared action registry. Speak does not generate voice or phoneme synchronization.

Scene and Design are the only primary modes. Motion authoring belongs in Scene Mode. Design Mode modifies reusable artwork and poses, not the scene's timed movement. Keep the approved left navigation and single contextual inspector, spacious canvas, and bottom Scene/Object Timeline. Do not add a permanent right sidebar, independent motion editor page or new Video/Interactive modes. The original Update 04 describes Design/Animations/Motion tabs in object properties; the later approved inspector replaces those with contextual expandable sections. Preserve the functionality, not the superseded layout. The main timeline shows only object lifetimes, activities and audio. Individual motion ranges and keys appear in Object Timeline or the shared mini timeline.

A motion is never a mutation of the saved base transform during playback. Student feedback, temporary overlays and pose playback cannot modify authored artwork or project data. Every action has a stable identity and validated references. No separate motion array on a clip, duplicate timing field, arbitrary string-path mutation or new per-activity motion engine.

## 2. Final inventory and compatibility matrix

| Action | Core settings | Timing | Advanced keys | Default completion |
|---|---|---|---|---|
| Move | destination, easing, optional gait | range | X/Y | Hold |
| Rotate | By/To, angle, direction, easing | range | unwrapped angle | Hold |
| Bounce | Up/Down/Horizontal, height or distance, speed, squash/stretch | range | amplitude/rate, schema extension | Restore |
| Shake | Horizontal/Vertical/Rotation, intensity, speed | range | amplitude/rate, schema extension | Restore |
| Scale | By/To, percent, aspect lock, easing | range | X/Y scale | Hold |
| Flip | Horizontal/Vertical, Instant/Animated | instant or range | mirror state, schema extension | Hold |
| Return to Position | original/previous start/key/custom, Instant/Smooth, easing, optional gait | instant or range | position, where applicable | Hold |
| Move Along Path | route geometry, orientation, easing, optional gait | range | path progress | Hold |
| Play Animation (character action) | compatible saved pose sequence | range | optional discrete switching, extension | Restore |

All eight apply to supported scene visual instances, including shapes, text, images, characters, groups and video frames, when the renderer and selection capabilities permit. Backgrounds are scene-level and not eligible under this baseline. Audio-only clips and activity definition records are not geometry targets. An activity can target an eligible member object through its rules. Child object targets inherit the root clip lifetime under the current group model. Locked targets are not editable through authoring gestures; editor locks do not disable already-authored runtime motions. Do not infer that a video clip is a character or offer a pose picker for an image without a character asset. Missing capabilities must be visible and actionable, not simulated.

## 3. Premium inspector and motion authoring UX

Use the design tokens in 05 and shared controls in 09. Keep a single resizable left contextual panel (default 320px, existing shell limits), 12–13px labels, compact 28–32px controls, subtle dividers, 8–12px internal gaps and purple selection. All visible controls must be functional. Render relevant properties only. A section plus opens a categorized contextual menu with search, icon and concise description. A selected action card opens its configuration within the same panel, with back breadcrumb and persistent selection. Do not stack eight full forms or repeat canvas tools in every card.

```text
Properties                                      ...
[apple thumbnail] Apple 01
Position & Size                                 >
Appearance                                      >
Motion                                          +
  [move] Move       Canvas · Ease In Out        ...
                    0.00–0.80s                  eye
  [rotate] Rotate   90° clockwise               ...
                    0.50–1.20s
  [bounce] Bounce   Up · Normal                 ...
                    1.20–2.00s
  Open Object Timeline                         >
Appearance Actions                              +
```

Each row shows name, meaningful parameter summary, local timing and enabled state. Menu actions Rename, Duplicate, Delete, Preview and Reveal in Timeline. Enable/disable is an authored property, not track visibility. Duplicate gets a new action ID and fresh channel/key IDs; preserve target references and timing unless an explicit duplicate-and-offset command is chosen. Warn about overlaps rather than silently moving the duplicate. Deletion checks references from Return destinations and any rule ownership, shows repairs, and commits atomically. Never remove source asset because a motion was deleted. Reorder affects canonical tie order only where execution semantics permit; it does not move effect times.

Use canvas destination picking, direction icon groups, angle presets/dial, sliders with numeric editing, easing curve tiles, thumbnails, path editing overlays and mini timelines. Simple users select a preset and preview. Advanced users expand only the relevant advanced options. Use accessible labels, tooltip explanations, focus indicators, keyboard navigation, exact numeric entry and non-drag alternatives. Explain incompatible choices. On cancel of an uncommitted picker, restore earlier authoring state. Escape exits picker before clearing selection; return focus to invoking control. Enter commits numeric input, blur commits a valid draft according to 09, Escape restores old value. Use IME-safe editing and avoid global keyboard shortcuts while editing a text input. A preview uses a derived draft, never saves sampled transform. One finished gesture or configuration apply is one undo transaction, following 04.

## 4. Common timing — one authoritative model

Use the existing `ActionBase.schedule`, `LocalTiming`, `TimeRange` and `channelTracks` from 03. Persist integer milliseconds; seconds, frame timecode and percent are display conversions. Ranges are half-open `[startMs,endMs)`; instantaneous effects use `atMs`. A ranged effect must have positive length; an instant effect does not get a fake duration. Object-local time maps through its root visual clip: `sceneMs = clip.startMs + localMs`. Duration is derived from `endMs - startMs`. Never store a separate duration. Do not add an independent object lifetime field.

Example: Apple starts at scene 3s and ends at 5s, lifetime 2s. Move local 0.25–1.50s resolves to scene 3.25–4.50s, length 1.25s. Moving Apple to start 5s resolves to 5.25–6.50s, unchanged local times. Shortening lifetime to 1s clips evaluation; the original 1.50s endpoint remains authored, visible as a warning/overflow and recoverable by extending the clip. No automatic stretching, destructive key deletion or silent retiming. Left edge trim follows 15's origin policy; explicit Stretch Animations to Fit is a separate optional command with confirmation and atomic retime. Moving a range translates its keys by the same delta; resizing keeps absolute local key times unless explicitly retimed. An out-of-range preserved key is not secretly clamped to an endpoint. Fit to Object explicitly sets the range to the complete valid local lifetime and previews the key impact.

Mini timeline is shared with expanded Object Timeline. Show read-only lifetime, ruler, active range, start/end handles, exact timestamps, playhead, previous/next key, add/delete key, fit, preview. For instant Flip/Return show a diamond and one timestamp. Object-local ruler is not the full scene ruler. Use overflow warning/inspection when previously authored data extends beyond visible lifetime. A motion preview can seek within its valid context, showing scene objects and other compatible effects. It must not admit events or trigger sounds or rewards by scrubbing. On activity/event action, show event origin and delay/window, not object-local timestamps that imply a fixed scene position. Effective event origin follows 16's group admission semantics. During blocking activities the scene clock freezes and the feedback clock drives event motion. Explicit Pause freezes both.

Default new motion creation proposal: use the local playhead as start when within valid lifetime, range up to 1000ms or remaining lifetime, whichever is shorter. If no positive range fits, prompt to choose a valid time or extend clip. For instant use the current valid sample. Make defaults configurable and do not silently extend scene/object lifetime. A standalone preview range is not persisted. Time snapping and zoom reuse 15, with exact keyboard/numeric entry. At `endMs`, Hold samples terminal value; Restore removes contribution. Lifetime gating wins even when a held action exists. An instant at clip end has no visible frame and warrants a warning.

## 5. Coordinate, transform and unit contract

Canonical geometry uses existing Point/Transform and path types. For root objects, persisted positions are logical scene units; display registration X% = 100*x/sceneWidth and Y% = 100*y/sceneHeight. Convert once at authoring commit, not per render as a moving reference. For nested children, convert scene-space canvas picks through the inverse parent transform to parent-local coordinates at the declared sampling time. Label nested numeric entries as parent-local units or explicitly converted scene coordinates, consistent with 11. Reject singular inverses, NaN, infinities and missing dimensions. Do not clamp ordinary placements to canvas; entering/exiting frame is legitimate. Device pixel ratio affects rendering only. Screen zoom cannot change motion distance or time.

Use one coordinate service for pointer input, destination previews, path control points and evaluated render transforms. Matrix order follows 11/13. Registration point is the anchor; character poses share registration and do not change motion targets. Positive X is right, positive Y down, clockwise angle positive in scene coordinate convention. Proposed direction picker uses 0° right, 90° down, 180° left, 270° up. Convert to scene vector then to parent-local delta without translation. Direction distance percentage references scene width for horizontal, height for vertical; for arbitrary angle proposal uses the ray distance unit based on `1 / hypot(cos(theta)/width,sin(theta)/height)` so 100% has an unambiguous axis-relative meaning. Persist logical distance plus angle under canonical Destination direction; document coordinate space and migrate old percentage fields only when known. Do not store ambiguous percent in a logical-unit field. Bounce/Shake amplitude uses separate explicit conversion policy below. UI labels must state the reference (canvas width/height or object size), not just '%'.

Scale is evaluated as positive factors of authored local size; mirror flags are separate. `Scale To 150%` means 1.5 × authored size, not 150% of the scene; `Scale By 150%` means multiply start effective scale by 1.5. Keep authored size unchanged. Runtime temporary squash/stretch multiplies primary scale around registration; base flip and motion flip use discrete flags, not negative stored width. World position and orientation for nested objects must be resolved by deterministic prefix evaluation; if parent and child transform together, sample their matrices at the same scene time. No accumulating frame deltas. Document whether a destination is parent-attached or scene-fixed. Baseline authored path/point is parent-attached after conversion, another object's start position is sampled then converted once to target parent space. A world-fixed path under a moving parent would require explicit space semantics and is not silently approximated.

## 6. Easing and common interpolation

Expose Linear, Ease In, Ease Out, Ease In Out as four visual curve presets. Proposed canonical implementations use cubic-bezier control points matching common CSS easing definitions: Linear identity; Ease In (0.42,0,1,1); Ease Out (0,0,0.58,1); Ease In Out (0.42,0,0.58,1). Solve x(u)=normalized time for u and return y(u), using bounded numerical iteration (Newton with bisection fallback). Do not simply evaluate y at u=t unless curve x is linear. Exact endpoints return 0/1, clamp input, handle zero duration only through instant semantics. Existing compatible easing functions can remain if migration/preview parity is documented; do not change old motion curves silently. All render adapters share one pure evaluator. No overshoot, spring or arbitrary custom easing in the baseline. Hold is available as keyframe segment interpolation: retain previous value until exact next key, then switch. Do not label Hold as an ordinary smooth motion preset.

```ts
// Illustrative pure helper; integrate with existing easing implementation.
function normalizedProgress(nowMs: number, startMs: number, endMs: number): number {
  if (!Number.isFinite(nowMs) || endMs <= startMs) throw new Error('Invalid range');
  return Math.max(0, Math.min(1, (nowMs - startMs) / (endMs - startMs)));
}
function lerp(a: number, b: number, p: number): number {
  return a + (b - a) * p;
}
```

Keyframes use `easingToNext` for the outgoing segment. If there are no explicit intermediate keys, derive endpoint values from the spec and captured baseline; show generated endpoint markers. When adding an explicit key to a channel, materialize a valid editable channel with endpoint values or explicitly typed derived endpoint references; do not store independently editable endpoint duplicates. Prefer baseline endpoints derived from spec where the canonical model permits, then materialize channel keys with explicit authority. A keyframed channel overrides the simple interpolation for that property; its inspector destination/angle/size controls edit the terminal key through the same command when a channel exists. Do not let an obsolete spec value compete with an explicit terminal key. Retain spec only as the simple fallback for channels not keyed; compiler validates/synchronizes any mandatory redundant field through a single command. Converting from keyed to simple requires an explicit command with loss preview. No arbitrary `any` fields to represent advanced keys.

## 7. Move — including Glide

**Creator goal:** move Apple to a basket, or make Hen walk to a selected spot.

```text
Move                                           ...
[Hen 01]  Canvas destination
Destination
[Canvas] [Direction] [Object] [Coordinates]
[Pick on canvas]             X 75%   Y 60%
Easing  [Linear] [In] [Out] [In Out]
Character animation          [Walk thumbnail]
[ ] Face movement direction
Motion Timing                0.00 – 2.00s
[────── range ──────]        ◇ Add Keyframe
```

Four destination methods are required. Canvas opens an overlay with ghost target and start-to-end guide; click or keyboard-confirm location, Escape cancels. Coordinates edits the same canonical point using numeric X/Y. These two authoring methods persist `Destination.kind:point`; selection method is UI state, not an extra competing destination. Direction & Distance opens arrow/angle picker and scrub value. Another Object opens filtered scene thumbnails or canvas picker; store stable object ID and optional offset, never display name as reference. Exclude self, deleted targets, incompatible scene IDs, cyclic dependencies and ambiguous group ancestry. A target can be authored but inactive at the sampling boundary; default reject unresolved effective target with repair hint rather than teleport. If creators need a hidden-but-positioned destination marker, define an explicit authored anchor capability rather than assuming visibility implies existence. Baseline sample destination target at action start and freeze resolved point plus offset; live following is out of scope. Display that behavior in tooltip.

Compute baseline position from earlier eligible primary position contributions (16), excluding self/later writers. Resolve destination `d` once for deterministic start. `position(t)=lerp(start,d,ease(p))` componentwise. No separate Glide action: Linear gives constant straight-line speed; easing gives smooth acceleration/deceleration along same line. Example root x=100,y=200 to x=500,y=200, linear 2s: x=300 at 1s, x=500 held at 2s. Ease In Out symmetric midpoint equals 300 but acceleration differs. Moving clip changes absolute start only. Optional character animation references an owned compatible reusable sequence; play for range, sample by animation rate (14). Face Movement Direction requested by source but current model lacks field; add typed facing policy after migration. Proposed left/right facing uses sign of horizontal derivative in world coordinates, respects character's authored facing convention, does not flip repeatedly when velocity near zero, and never competes invisibly with explicit Flip. Prefer explicit Flip on mirror channel, diagnostic when overlapping; linked gait is a derived pose contribution, not separately authored Play Animation.

Keyframe example local 0s (20%,60%), .5s (40%,60%), 1s (40%,30%), 1.5s (75%,30%), 2s (75%,60%). One Move action controls all turns. Select a key to edit X/Y, interpolation, timestamp; select nothing to edit simple terminal destination. Paired X/Y edits are atomic, can be represented by aligned channel keys; display one diamond for pair while preserving channel IDs. Do not create four Move actions automatically. Position channel is exclusive; Move/Return/Path overlap warning and deterministic winner, not vector summation.

## 8. Rotate

**Creator goal:** spin an apple, turn a wheel or rotate a pointer to a target angle. Show By/To segmented choice, presets 45/90/180/360° and custom numeric angle, clockwise/anticlockwise icon buttons, easing curves, timeline and optional keys. Add a visual angle dial and preview arc; full-turn indication must be visible. Do not expose raw matrix fields. Rotate By uses a nonnegative magnitude and direction sign; negative imported angles require explicit normalization of sign/direction without losing motion. Rotate To chooses absolute orientation with requested direction. Proposed rule: resolve directed difference from captured unwrapped baseline to requested orientation modulo 360, in [0,360) magnitude. If already same orientation, To does not spin; use By 360° for a full turn. Explicit advanced keys can encode additional full turns. A 360° To target from zero is orientation-equivalent zero, so explain this difference in UI; source explicitly requires full rotations to work. Preserve all authored unwrapped values and migrate legacy behavior carefully.

For Rotate By, `end = start + sign * magnitude`. Interpolate unwrapped angles, never normalize each tick or shortest-angle interpolate an authored 360°. Example 0→360 over 2s linear: 90 at .5s, 180 at 1s, 270 at 1.5s, 360 at 2s. Rendering may normalize for matrix trig only; display full turns in advanced timeline. Rotate To 10° clockwise from 350° yields 370° (display orientation 10°); anticlockwise yields 10° after -340°. Rotate To from 10 to 10 yields no motion. Keyframes define explicit unwrapped angle values; use segment easing and do not reapply By to each key. Direction choice applies to simple endpoint generation, not automatic reinterpretation of already-authored key sequence. If switching mode with keys, show conversion preview or require explicit clearing. Rotation center is existing registration/anchor; no new visible Anchor field in ordinary inspector. Path orientation and rotational Shake have distinct semantics: path can compete on primary rotation, Shake is a temporary rotation offset after primary. Warn on conflicting primary writers.

## 9. Bounce — procedural movement

**Creator goal:** make an apple bounce to attract attention. Show Up/Down/Horizontal arrow group, height/distance scrub slider with percentage and reference, speed Slow/Normal/Fast, Squash & Stretch toggle with visual example and timing. Repeats only during motion range. No manually created per-bounce keys or editable repeat count. Default Restore and neutral displacement at end. Optional advanced amplitude and rate keys requested in source; do not offer until typed extension exists.

Proposed defaults: amplitude 20% of object's authored local width (horizontal) or height (vertical), mapped as logical displacement in parent space; speed 1/2/3 cycles per second for Slow/Normal/Fast; squash/stretch off initially unless creator enables. This is a documented design choice; source only says percentage and speed categories, not the physical reference or numerical rates. Preserve prior stored semantics when known, migrate to explicit reference rather than reinterpret. Use positive finite amplitude; 0 yields no displacement; UI recommended 0–100% with advanced higher values only if renderer safety constraints permit. Compute phase from elapsed time, not number of rendered frames. For fixed speed `phase = elapsedMs*rate/1000`, `wave = abs(sin(pi*phase))` for vertical bounce, peaks half-cycle, contact at integer phase. Horizontal oscillation proposal `sin(2*pi*phase)` so motion begins at origin and travels both sides; tooltip clarifies distance is maximum offset from origin. Up = negative Y, Down = positive Y. Apply offsets in declared parent-local axes, not rotated artwork axes. For ease at an incomplete terminal cycle use optional bounded end envelope (proposal final min(100ms, rangeLength/4) ramp to zero); Restore at end always removes offset. Keep same envelope in preview/player. No arbitrary random freeze. If an action is lifetime-truncated, no visible frame beyond lifetime; extending restores original cycle. Do not support Hold of a non-neutral oscillation.

Squash & Stretch is a temporary deformation to emphasize impact, not a permanently edited size. At contact (integer phase) squash vertically and widen, near peak slightly stretch vertically and narrow. Proposed bounded factor `sy = 1 - 0.12*cos(2*pi*phase)`, `sx = 1/sy` for vertical, swap axes for horizontal. Multiply deviations from identity by entrance/exit envelope to avoid jump; choose cap and registration behavior shared with renderer. This preserves approximate area, not physically accurate collision. Never set size zero or create negative scale. For character pose swaps, deformation applies to registered display frame, not original artwork or pose dimensions. No physics/collision/gravity simulation implied. Example Move x=100→300 over 2s and Bounce height=20 units with 2Hz: x stays on Move curve, y receives transient offset. At 2s position holds and offset restores.

## 10. Shake — attention and incorrect-answer feedback

**Creator goal:** shake the wrong answer when a child taps a banana. Show Horizontal, Vertical, Rotation icon choices, intensity slider, Slow/Normal/Fast and compact timing. Original source specifies Rotation, while 03 currently defines horizontal/vertical/both. Do not map Rotation to `both` or erase legacy `both`. Keep existing both as compatible advanced legacy/optional diagonal mode; add explicit `rotation` discriminant before enabling rotation choice. Introduce temporary rotation contribution in typed compositor. No permanent rotation mutation. Default Restore only.

Proposed intensity default 15%. For horizontal/vertical translation map percentage to authored frame width/height; for rotation map intensity 100% to 30° maximum amplitude (configurable explicit reference). Proposed speed rates 3/6/9 cycles per second, distinct from Bounce. Formula `offset = amplitude * sin(2*pi*phase) * envelope`, elapsed phase with fixed rate. Use bounded entrance/exit envelope, e.g. min(1, elapsed/50ms, remaining/100ms) with short-duration denominator guarded; endpoints zero. `both` applies bounded vector components, with normalization to avoid accidental larger magnitude if intended radial cap; migration must preserve known legacy behavior. Rotational shake adds angular offset to effective rotation after primary writer. Deterministic wave is preferable to random jitter; if random pattern is approved later, seed by stable action/execution ID and evaluate time deterministically, not Math.random per frame. Motion must be cancellable on retry, scene exit, object inactivation or user Pause. Avoid rapid high-contrast flashing; respect reduced-motion preferences via explicit player accessibility policy, not hidden changes to authored score or duration. A wrong answer may still have outline/text/audio feedback when animation reduced. Advanced intensity/rate keyframes use typed channels and phase integration; they are not ordinary position keys. Example wrong banana at event origin, 400ms shake, no Score mutation; repeated retry cancels prior scoped shake and permits new accepted attempt.

## 11. Scale

**Creator goal:** emphasize a selected fruit or grow a character. Show Scale To / Scale By, presets 50/75/100/125/150%, custom percentage, link aspect icon, independent X/Y when unlocked, easing and timing. Proposed default 125% To, lock on. Maintain aspect ratio is an authoring constraint, not an extra runtime size field; while linked, edit same factor on both axes or preserve captured ratio if unequal existing factors and label choice. Unlock exposes two fields. Switching lock on should not silently reshape existing unequal values: preserve until next edit, or confirm equalization. Persist positive scale factors not percentages, and use existing `mode`, `scaleX`, `scaleY` spec. Validate finite values >0, bounded engineering max with explanatory error; proposal UI range 10–400% plus safe advanced values if supported. Zero is not a hidden substitute for Hide, and negative scale is not Flip.

For To, terminal factors are target relative to authored size; By multiplies start effective factors. Example authored width 100, previous held scale 1.5, new By 200% => 3× width (300); new To 200% => 2× width (200). Use captured primary start factors, exclude temporary squash/stretch. Interpolate axis factors independently with easing; apply around registration. A 0–1–2s key sequence 1→1.25→1 creates one pulse without separate actions. Explicit keys store absolute effective scale factors relative to authored size, not per-key cumulative ratios. Hold retains terminal factors, Restore reveals underlying current primary scale. Concurrent Bounce may multiply factors transiently without modifying scale keys. Cropped images scale display frame, not source pixels; text scaling does not silently change editable font size or line layout. If creator wants actual geometry size change, use base design editing. Group scale applies parent transform to descendants; child local scales remain independently authored.

## 12. Flip — instant and animated

**Creator goal:** hen faces the other direction before walking back. Show Horizontal / Vertical visual mirror buttons, Instant / Animated segmented control; instant has Flip At timestamp, animated has start/end and transition preview. No fake duration. Source requests additional mirror-state keys. Current `MotionSpec.flip.axis` supports simple axis; `Transform.flipX/Y` stores base flags. Baseline define flip as toggle of captured effective underlying mirror state on chosen axis. At instant, change state once at timestamp; deterministic seek reconstructs by evaluating prior ordered toggles, not applying XOR to last render tick. At instant before timestamp no contribution; after timestamp hold changed flag until replaced or lifetime ends. Restore on instant has no visible interval; reject rather than pretending it flashes. Multiple flips at distinct timestamps toggle deterministically. For two flips same axis same timestamp, canonical order determines baseline; warn so accidental double flip is visible. Horizontal and vertical axes can compose independently.

Animated Flip needs a defined transition semantics. Proposed implementation uses presentation-only axis scale envelope from 1→near-zero→1 across range, switching mirror state at midpoint. Do not persist negative/zero size; renderer can treat exact midpoint as collapsed visual only, never use singular matrix for editing/hit testing. Use a minimal epsilon if renderer requires invertibility, and disable transient hit target at midpoint when inverse is unsafe; never modify authored geometry. This is a 2D mirror illusion, not 3D rotation. Before midpoint retain old flag; at/after midpoint toggle; at end Hold new flag. Easing may control overall progress; UI must not offer unsupported custom transitions. If renderer cannot implement visual envelope consistently, baseline instant only and mark Animated unavailable pending extension/capability. Additional discrete mirror keys need boolean channel types, explicit value semantics (`flipX`,`flipY`), not numeric angle or string hacks. For keyed flip, keys represent explicit state, not toggle commands. Step interpolation only; animated transitions between keys require separately approved typed transition metadata. Keep explicit flip higher priority than auto-facing within mirror channel as in 7. Do not conflate Flip with Rotate 180°.

## 13. Return to Position

**Creator goal:** after a hen walks to a basket, return it to its starting spot without retyping coordinates. Show Return To selector with visual references Original, Previous Motion Start, Selected Keyframe, Custom. Instant/Smooth switch. Smooth shows easing and compatible animation picker plus optional facing; Instant hides irrelevant easing/gait. Timeline shows timestamp or range accordingly. Return changes only primary position; it does not reset rotation, scale, mirror, visibility, score or pose unless explicitly authored separate actions. `returnToPosition` is a distinct action for discoverability but shares position interpolation with Move.

Original means saved authored base registration in parent-local coordinates, not the last frame position or beginning of preview. Previous Motion Start proposal: explicit reference to an earlier compatible position action ID, capture its deterministic start baseline; UI may suggest nearest preceding position action but must persist selected ID (or defined unambiguous legacy original). Selected Keyframe references an earlier action and stable key identity; for paired X/Y keys resolve full sampled position at that timestamp. If only one axis has a key, sample the other axis using same action baseline. Do not point to an arbitrary key in another scene or later time. Reject dependency cycles or future/ambiguous references. Custom uses canonical point picked on canvas or coordinates. For event actions, prior scheduled action start may be resolvable from compiled scene; event-relative previous execution requires an explicit stable execution policy (baseline restrict to original/custom or deterministically scheduled earlier references). Never use hidden mutable 'last position'. Deleting referenced action/key requires explicit repair to original/custom or cancel; duplication remaps internal references. A moved earlier key changes derived return point through same reference; show this to creator.

Current schema has only `{type:'returnToPosition'}`. Treat that legacy form as Original, with transition derived from schedule. Typed destination union extension is required for the advanced selectors. At start sample current underlying primary position; smooth interpolates to resolved reference. Instant sets held terminal position at timestamp. Default Hold. Optional linked gait only for ranged return; reuse pose sampler and facing logic. Keyframes on smooth return use same position authority as Move; if terminal is reference, keep derived terminal or require explicit conversion to Custom before editing its coordinates, so reference does not silently detach. Example Hen starts (100,200), Move to (500,200) holds; Return original over 2s begins at 500 and ends 100. If Scale remains 1.5 and Rotate remains 90°, Return does not reset either.

## 14. Move Along Path

**Creator goal:** butterfly flies in a curve around flowers. The path picker shows Straight, Curve, Circle, Wave, Zigzag and Custom as visual tiles. Draw/Edit Path activates canvas overlay with start/end, control points, direction arrows and preview ghost. Reverse Path, Reset Path and Orientation controls are compact icon buttons. Use Fixed, Face Left/Right, Rotate Along Path options; optional compatible character animation. Easing and timing are shared. Do not confuse path geometry points with time keyframes.

Use canonical `PathSegment[]` with stable segment IDs and M/L/Q/C/Z commands. Baseline supports one contiguous subpath; reject discontinuous subpaths instead of teleporting. Generate presets as editable geometry with sensible local offsets from captured start, scaled to object/scene dimensions. On authoring, convert into declared parent-local coordinates. Proposed representation: existing segments are absolute parent-local geometry; align first point to current action baseline at execution by translating all route points by baseline minus stored first point. This makes an effect reusable after preceding Move edits; show anchored-start policy in overlay, and preview actual evaluated route. Do not silently re-anchor an explicitly world-fixed legacy path: preserve semantics with an approved typed space/anchor policy extension. A custom route should be drawn beginning at object registration (or show explicit connecting line). No second separately editable path-length field. Preset selection constructs geometry once; geometry edits do not regenerate on every render. Reset returns to last committed preset/default geometry through a deliberate undoable command; custom drawing reset requires explicit confirmation if destructive. Reverse reverses segment order and control handles correctly; with anchored-start policy the reversed route is translated so new first point matches baseline, and preview makes that clear. Optional fixed-route reverse with start relocation requires explicit policy. Do not reverse command array naively; reverse cubic handles and closed path winding correctly.

Parameterize by distance along route, not raw Bézier parameter. Build cumulative arc-length table using adaptive subdivision with proposed logical-unit tolerance 0.25px and bounded segment count; cache by path geometry and tolerance. For normalized eased progress q in [0,1], target length q*totalLength, binary search table, interpolate segment parameter, evaluate geometry and tangent. Endpoints exact, no divide-by-zero on degenerate path. Reject all-zero length with useful repair. At cusp/zero tangent, use deterministic nearest valid tangent with documented tie-break, not last rendered angle. For Fixed, keep underlying primary rotation. Rotate Along Path aligns tangent angle plus authored orientation offset if supported; baseline orientToPath=true maps to tangent with explicit zero offset (verify legacy convention). Face Left/Right uses mirror policy described in Move. Explicit Rotate or Flip conflict warning and canonical arbitration. For closed routes progress=1 reaches same registration as start but must complete full travel; no extra loop field. Multiple laps can be authored as repeated geometry or additional actions, not a fake duration. Path Progress keys are scalar 0–1, support pauses and reverse progress; direction-facing uses derivative sign of progress when moving backwards. Easing controls progress over time, not path shape. Use shared path geometry engine in 13 but do not modify reusable artwork paths when editing motion route. Route overlays must never export.

## 15. Character animation integration

Use `CharacterSpec.playAnimation` from 03/14 and Move's optional compatible animationId. The creator can choose None or an existing sequence thumbnail, with label and preview. Animation assets are authored in Scene Mode Animations section using poses created in Design Mode; do not open a full animation creation form in every motion. Motion timing governs how long linked gait plays, not an animation definition Duration field. Default loop uses 4/8/12 poses per second proposed in 14; sample index floor(elapsedMs*rate/1000) modulo sequence length. Use same sampler and registration for linked gait and explicit Play Animation. Ranged Move/Return/Path can link Walk/Fly; stationary Speak/Wave/Clap use independent Play Animation. If both active, explicit Play Animation wins over linked gait per 14; show warning that full-image Walk and Speak cannot blend. A combined authored pose sequence is a valid workaround. Do not pretend skeletal or mouth-layer blending exists. At gait range end Restore pose contribution while position may Hold. Audio sync uses authored timeline range or event group, not automatically synthesized narration. Missing animation or incompatible character asset produces validation diagnostic and disables publish until repaired; do not substitute random pose. Poses and animation definitions are shared assets; per-instance assignment has independent timing and IDs.

## 16. Advanced keyframe contract

Use existing channel records and keyframes with stable IDs. Key timestamps use same local time domain as action schedule's inner timing (object-local for scheduled, admission-relative after delay for event). Keyframe UI shows action-relative time only if labeled and converted. Sort by time, validate finite values and correct discriminant. Reject duplicate times on same channel unless explicit Replace at Timestamp; duplicate IDs invalid. Paired coordinate/scale keys update atomically, and UI makes it clear whether deleting diamond removes both axes or selected channel only. Add Key at playhead samples the current action contribution without unrelated competing writers; if playhead outside range, prompt to move cursor/extend range. Generated start/end keys for simple effect are visible but not extra independent authority. User-created endpoint/intermediate keys materialize explicit channel; changing endpoint updates same key. Keyframe drag, numeric entry, duplicate, previous/next, multi-select and delete are shared commands. A range resize preserves authored keys as in 15; explicit fit/retime can map `(oldKey-oldStart)/(oldEnd-oldStart)` to new range, round once, preview collisions and resolve explicitly. Do not silently merge keys after rounding. Shift entire range moves all keys; if an existing key outside range remains outside, warn. Start/end keys may lie at endpoint for terminal Hold. Keys out of effective lifetime never force duration expansion.

| Value | Allowed interpolation | Authority |
|---|---|---|
| X/Y | numeric easing or Hold | paired position keys or simple destination |
| rotation | numeric unwrapped or Hold | explicit angles or By/To endpoint |
| scaleX/Y | positive factors, easing or Hold | explicit factors or simple target |
| progress | bounded 0–1, easing or Hold | path progress keys |
| flipX/Y | discrete step only | typed boolean extension |
| bounce amplitude / shake intensity | bounded numeric | typed parameter channels |
| procedural rate | positive numeric, segment easing/step | typed parameter channels with phase integration |
| pose/animation reference | discrete only | compatible typed ID, optional switching extension |

For varying procedural rate, phase is integral of cycles-per-second over elapsed seconds; do not compute `rate(now)*elapsed` because it jumps when rate changes. Piecewise constant rate integrates exactly; linear rate uses trapezoid/analytic integral; eased rate uses deterministic bounded quadrature or precomputed cumulative samples with declared tolerance. Keep phase continuous at key boundaries, sample amplitude independently. No per-cycle authored keys. Current schema only allows `number|string` and named channels; do not smuggle boolean/parameter values into x/rotation/text. Baseline explicit numeric motion keys supported where current type permits, advanced extensions must be implemented and tested before displaying as enabled. At exact next key Hold switches to next value; no interpolating asset IDs. A discrete Flip key expresses state, not a recurring side effect.

## 17. Schema compatibility and migration plan

Document 03 already defines `MotionSpec`, `Destination`, `ActionBase`, `LocalTiming`, `AnimationChannel` and Transform. Reuse those exact contracts until a deliberate migration. Do not create `MotionEffect` storage parallel to Action. The original supplied Update 04 contains options not fully represented in 03. The following are proposed typed extensions, not claims of existing support. Review current source code and reconcile with actual persisted shape before committing. Bump schema version, add validation/migration and regression tests. Keep a backup and report ambiguous legacy units; never infer values solely by magnitude.

| Requirement | Current canonical representation | Needed refinement |
|---|---|---|
| Move Canvas/Coordinates/Direction/Object | Destination point/direction/object | explicit coordinate conventions, optional facing |
| Rotate | mode, angleDeg, direction | preserve unwrapped rotations, no extra duration |
| Bounce | direction, distance, speed, squashStretch | clarify amplitude units/reference; optional parameter channels |
| Shake Rotation | axis horizontal/vertical/both | add rotation, typed temporary rotation |
| Scale aspect lock | scaleX/Y and mode | editor constraint; persist preference only if required by agreed model |
| Flip instant/animated | axis and schedule | envelope policy; boolean key channel extension |
| Return destinations | type only | explicit reference union, optional gait/facing |
| Path orientation/presets | segments, orientToPath boolean | optional orientation enum and gait; preset/reset metadata only if needed |
| Advanced procedural keys | generic numeric channels insufficient | discriminated channel-specific schemas |
| Face movement direction | no field | facing convention and policy on character asset or assignment |

Illustrative extension shape (merge with canonical definitions; not a second model):

```ts
type FacingPolicy = 'fixed' | 'faceMovement';
type ReturnDestination =
  | { kind: 'original' }
  | { kind: 'motionStart'; actionId: ActionId }
  | { kind: 'keyframe'; actionId: ActionId; keyframeId: KeyframeId }
  | { kind: 'point'; position: Point };
type PathOrientation = 'fixed' | 'faceLeftRight' | 'tangent';
type MirrorChannel = {
  id: string;
  property: 'flipX' | 'flipY';
  keyframes: Array<{ id: KeyframeId; timeMs: Ms; value: boolean; easingToNext: 'hold' }>;
};
type ProcedureChannel = {
  id: string;
  property: 'bounceAmplitude' | 'bounceRate' | 'shakeAmplitude' | 'shakeRate';
  keyframes: Keyframe<number>[];
};
// Validate property against action discriminant and documented units.
// Retain ActionBase schedule and endBehavior; no duration field.
```

Migrating Glide: identify old action kind and actual timing/easing semantics. If linear or supported easing along same straight route, convert to Move preserving ID, target, timing, keys, end behavior and references. If old Glide used a special interpolation or different destination convention, preserve a versioned compatibility handler or require explicit conversion with preview; do not silently change behavior. Migrate legacy Shake both without mapping to rotation. Migrate Return legacy type-only to original destination. Map orientToPath true/false to tangent/fixed only after verifying old renderer convention. Existing instant flip and range flip semantics must be inspected before adopting midpoint envelope. Preserve unknown unsupported action records for recovery rather than delete, block publish with diagnostic. Run migration twice to verify idempotence and stable IDs. Repository writes transactionally per 04.

## 18. Channel composition, baselines and conflict policy

Shared engine 16 owns ordering. Motion handlers yield typed contributions, not mutate transforms. Evaluate authored base then scheduled effects then event overlays. For primary exclusive channels, latest effective start wins among active and held contributions; tie uses later canonical scheduledActionOrder. Event contributions above scheduled and later execution order for ties. On Restore remove contribution, reveal current eligible underlying state (not stale captured value). Captured baseline used for relative interpolation, not restoration snapshot. Explicit Play Animation precedence over linked gait as in 14; explicit Flip outranks auto-facing policy for active/held mirror contribution with diagnostic. Primary channel winners and procedural offsets are distinct. Group parent effects compose by existing transform hierarchy; no duplicate child displacement. Resolve target references and parent matrices through deterministic prefix evaluation with dependency graph cycle checks.

| Channel | Motion writers | Combine rule |
|---|---|---|
| Position | Move, Return, Path | exclusive winner |
| Rotation | Rotate, path tangent | exclusive winner |
| Scale | Scale | exclusive per axis |
| Mirror | Flip, movement facing | discrete per axis, explicit flip precedence |
| Temporary translation | Bounce, Shake | bounded additive offset |
| Temporary rotation | rotational Shake | bounded additive angle, extension |
| Temporary scale | squash/stretch, animated Flip envelope | multiply presentation factors safely |
| Pose | linked gait, explicit Play Animation | exclusive, explicit animation precedence |

Motion preview conflict example: Move A 0–2s from 100→300, Move B 1–3s from effective start 200→500. At 1s B baseline 200. At 2s B value 350 wins. At 3s B Hold 500 wins; if B Restore, A held 300 is revealed. If B ends before A, underlying A continues from its own authored curve. Do not accumulate both positions. Warn on overlap but allow intentionally authored takeover where supported. For equal starts, baseline samples earlier canonical actions at boundary with deterministic tie order; if an earlier same-time range starts at baseline, later action captures that start sample, not future endpoint. For same-time instant Flip, earlier instant state can contribute to later baseline. Return referencing earlier keys uses explicit dependency resolution, not final composed frame polluted by unrelated later motions. Detect mutual destination dependencies including parent-descendant ambiguity; fail compilation or reject edit rather than recurse infinitely. Bound number of active effects/geometry samples using shared runtime budgets; warnings must not silently drop a legitimate authored motion. Use declared coordinate space for offsets and clamp presentation factors only where safety bounds require, with diagnostics for invalid data.

## 19. Runtime execution and seek parity

Compile immutable project revision into indexes of root lifetimes, sorted scheduled actions, validated key channels, path length tables, pose sequences and reference graph. `sampleScheduled(sceneMs)` is pure given compiled snapshot and time; same time produces same result independent of previous ticks. Baseline prefix results may be cached at start boundaries, keyed by project revision/action/target context. Event admission captures effective primary baseline before action, stores ephemeral resolved destination, origin, target and cancellation generation. Event actions use feedback clock, not scene time; schedule delay and inner range follow 16. Do not repeatedly recapture destination from moving target or use rendered position as new base. Evaluation output contains effective transform, pose and diagnostics, not authored edits. Renderer receives evaluated frame and applies same transforms as geometry service. A seek reconstructs scheduled state only; no event score/audio/navigation side effects. Live learner input during preview creates isolated runtime state; unknown student choices cannot be recreated by simple seek. Reset/retry cancel activity-scoped feedback according to 16/22, scene exit cancels all scene-owned motion handles, pause freezes clocks, preview close disposes listeners and caches. An inactive target cannot be resurrected by motion. Normal timeline audio does not need motion handler to schedule it. Runtime callbacks from stale generation are ignored.

Illustrative interfaces, adapt to actual ports:

```ts
interface MotionSampleContext {
  sampleMs: Ms;
  baseline: Readonly<EffectiveTransform>;
  resolvedDestination?: Readonly<Point>;
  // compiled path/keyframe/pose resources, not persistent editor state
}
interface MotionContribution {
  position?: Point;
  rotationDeg?: number;
  scale?: Point;
  mirror?: { x?: boolean; y?: boolean };
  temporaryOffset?: Point;
  temporaryRotationDeg?: number;
  temporaryScale?: Point;
  poseId?: PoseId;
}
// Handler returns contribution for a validated action and time.
// Compositor resolves channel winners, lifetime and end behavior.
```

The interface above is a proposed internal contract, not a replacement of `ActionBase` or serialized state. For scheduled Restore effects, absence of contribution at end is sufficient; do not issue an authored reset command. Hold uses terminal sample only for allowed primary channels. For event completion, settle handle when finite range ends even if held contribution persists in scene run; no endless wait due to looped pose sequence. Use same evaluator in Play Scene, Test Interaction, published lesson and permitted export. Motion audition can isolate selected action or show scene context via explicit control, but must not admit rules. Rendering frame rate does not define effect rate. Large tick jumps must sample correct time; scheduler still handles crossed instant boundaries/activation according to 15/16. Respect browser visibility and explicit Pause. Export samples deterministic authored route; branching event replay requires explicit policy in 36.

## 20. Real educational examples

### A. Hen walks, speaks and points

Scene length 10s. Hen lifetime 0–10s, base X=15%,Y=65%. Move 0–2s to X=45%, Y=65%, Ease In Out, linked Walk. Explicit Speak 2–5s with narration on A1 2–5s. Rotate By 10° 5–5.5s to emphasize pointing pose, optional separate pose change. Return to Original 7–9s Smooth with Walk. Main Scene Timeline displays Hen once, narration once; Object Timeline displays Move, Speak, Rotate, Return. At scene 1s hen is near midpoint and gait samples at configured rate. At 5s speaking ends and base/underlying pose returns. Return does not reset rotation unless separate Rotate To 0 is authored. No separate Glide or audio action required for ordinary narration.

### B. Apple appears and bounces

Apple lifetime scene 3–5s. Base position (100,200). Move local [0,800) to (300,200) Linear, Rotate [500,1200) By 90° clockwise, Bounce [1200,2000) Up 20% Normal. At scene 3.4s x=200; at 3.8s Move holds x=300; at 4.2s Rotate holds 90°, Bounce begins. At scene 5s Apple no longer visible, even if Hold exists. Move clip to 5–7s: internal ranges unchanged. Shorten to 5–6s: Bounce remains stored but never active; Rotate partly visible. Extend again restores effect. Mini Timeline, Object Timeline and player must all agree.

### C. Correct and incorrect Tap/Click feedback

Three fruit objects active at scene 6s. Blocking I1 begins, scene freezes. Wrong tap triggers Shake on eventObject 0–400ms feedback time, Restore, optional wrong-answer Highlight/audio. No score change by default. Correct tap rule oncePerActivation increments project Score by 10, parallel Clap on Hen, Scale Apple 100→125→100% over 600ms with Restore, play finite celebration sound. Wait for blocking feedback group then resume at scene 6s. Double tap does not award duplicate points; scope/dedupe owned by shared event engine. If user retries, scoped temporary effects cancel. If scene changes, all old handles cancel; no lingering scale or audio. Score persists as runtime project variable, not authored document mutation. Dynamic display reads variable. Seek to scene 6s in editor does not trigger feedback, validation or reward.

### D. Butterfly path

Butterfly lifetime 2–8s, Move Along Path local 0–4s, curve preset edited into circle around flower, orientation Face Left/Right, linked Fly. Progress keys 0 at 0s, .5 at 1.5s, .5 at 2.5s (pause), 1 at 4s. Path control points remain geometry; keys control progress. Hold at terminal location after local 4s. Gait may continue while progress paused within assigned range; if creator wants idle during pause, author explicit compatible pose sequence or split gait assignment, not automatic unsupported inference. A simultaneous Rotate primary may conflict with tangent orientation if chosen; show diagnostic and let creator change Fixed or timing.

## 21. Implementation components and commands

Reuse existing architecture, no duplicate store. Candidate modules:

```text
src/features/motion/components/MotionSection.tsx
src/features/motion/components/MotionCard.tsx
src/features/motion/components/MotionInspector.tsx
src/features/motion/components/MoveInspector.tsx
src/features/motion/components/RotateInspector.tsx
src/features/motion/components/ProceduralInspector.tsx
src/features/motion/components/ScaleInspector.tsx
src/features/motion/components/FlipInspector.tsx
src/features/motion/components/ReturnInspector.tsx
src/features/motion/components/PathInspector.tsx
src/components/properties/TimingControl.tsx
src/components/properties/CanvasPicker.tsx
src/engines/actions/motion/sampleMove.ts
src/engines/actions/motion/sampleRotate.ts
src/engines/actions/motion/sampleProcedural.ts
src/engines/actions/motion/sampleScale.ts
src/engines/actions/motion/sampleFlip.ts
src/engines/actions/motion/sampleReturn.ts
src/engines/actions/motion/samplePath.ts
src/engines/geometry/pathLength.ts
src/engines/animation/interpolate.ts
```

Names are proposals; follow actual repository conventions. Shared registry metadata selects correct inspector and validator, pure handler registry independent from React. Shared commands createAction/updateAction/duplicateAction/deleteAction/setActionTiming/setActionEnabled/upsertChannelKey/moveKey/deleteKey/replacePath; exact names reconcile with 04. Use typed payloads, validated references and one history transaction per gesture. UI selectors derive range summaries, local-to-scene labels, diagnostics, capability flags and active action state. Use CSS/SCSS BEM e.g. `.motion-inspector__timing`, `.motion-card--disabled`, `.motion-path-overlay__handle`; no inline styling except sanctioned dynamic render geometry via renderer. All control values read canonical draft/selection, not stale component-local copy except uncommitted input. Preview path handles and destination ghost live in editor session. Persist only committed authored action changes; autosave revision-aware. No student runtime effect in undo history. Use memoized compiled indexes and invalidate on referenced action/asset/transform change. Do not recompute entire path length each frame or update React global store per render tick. Worker optional for heavy path calculation with revision guard and disposal.

## 22. Validation, diagnostics and acceptance tests

Validate action identity, compatible target, schedule ownership, positive range/valid instant, numeric finite values, channel discriminants, key timestamps, duplicate key IDs, supported transitions, owned animation IDs, valid path geometry, dependency cycles, clip lifetime overflow and channel overlaps. Invalid authored action cannot publish; warnings distinguish preserved out-of-range keys/intentional overlap from fatal missing references. Runtime missing target cancels safely and logs diagnostic without mutating base design. Use shared diagnostic codes and actionable repair hints. Example messages: “Move target Basket 01 was deleted. Choose another destination.” “Rotate overlaps path orientation between 1.2 and 1.8s.” “Bounce ends outside Apple 01 lifetime. Extend clip or shorten motion.” “Animated Flip requires supported presentation transform.” No fake enabled controls for missing extensions.

| Test | Expected behavior |
|---|---|
| Move Linear midpoint | x=300 from 100→500 at 1s of 2s |
| Ease endpoints | exact 0/1, monotonic for four presets |
| Rotate By 360 | 180 at midpoint, full turn preserved |
| Rotate To direction | 350→10 clockwise resolves 370 |
| Scale By vs To | from 1.5, By 2 gives 3; To 2 gives 2 |
| Instant Flip seek | before unchanged, at/after toggled, repeated sample stable |
| Animated Flip | midpoint state/envelope deterministic, no singular authored transform |
| Bounce/Shake restore | no drift; terminal offset neutral/removed |
| Rate keys | continuous phase across rate changes |
| Return original | authored registration, other channels preserved |
| Return referenced key | deterministic full position; deletion repair |
| Path arc length | equal progress increments yield approximately equal traveled distances |
| Closed/reversed path | correct endpoints, control handles and direction |
| Degenerate path | validation error, no NaN |
| Object destination | frozen start target position, cycle rejected |
| Move + Rotate + Bounce | independent channel composition |
| Competing Move | latest start wins, Restore reveals underlying curve |
| Pose + gait overlap | explicit pose animation precedence, diagnostic |
| Clip move | local ranges/keys unchanged |
| Clip shorten/extend | preserve and recover authored effect data |
| Inspector/timeline synchronization | one canonical edit reflected both directions |
| Undo/save/reopen | exact motion IDs, timing, keys and references restored |
| Blocking activity | scene paused, feedback motion advances |
| Seek | deterministic visual sample, no score/event replay |
| Retry/scene exit | scoped motions cancelled, stale callbacks ignored |
| Reduced motion | alternative feedback remains, no score or timing corruption |
| Nested group | correct parent-local/world conversion |
| Performance | no unbounded cache, no per-frame authored mutation |

Unit tests cover pure math, dependency resolution and channel composition with fake clock. Property-based checks for finite outputs, endpoint equality, determinism under reordered map insertion, no drift across repeated sampling. Integration tests compile actual project fixture and compare preview/player at identical times. Browser workflow: add Apple, set lifetime 3–5s, add Move/Rotate/Bounce via inspector, edit range and keyframes in Object Timeline, drag clip, shorten/extend, preview, undo, save/reopen and compare. Repeat character Walk+Move and interactive Shake feedback. Verify at 1024 and 1920 desktop widths, keyboard navigation, focus, exact input, reduced motion and no right sidebar. No claim of success until actual typecheck, unit/integration/browser tests run. Provide command results and observed defects.

## 23. Implementation phases and unresolved decisions

1. Audit existing behavior records, motion code, runtime scheduler, geometry units, timeline and project migrations; preserve compatible behavior and report conflicts.
2. Implement shared timing/registry/inspector foundation and basic Move with easing, object destinations and numeric keys.
3. Implement Rotate/Scale/instant Flip with deterministic baselines and channel arbitration.
4. Implement Bounce/Shake procedural samplers, Restore, squash/stretch and reduced-motion policy; add rotation and parameter extensions only with schema migration.
5. Implement Return original then advanced destinations, path presets/editor and arc-length sampler; integrate optional linked gait and facing when supported.
6. Implement expanded keyframe channels, animated Flip and advanced procedural rate integration behind capability gates; synchronize all three authoring views.
7. Integrate event execution, cancellation, persistence, diagnostics, export parity and full regression tests. Do not rebuild working prior phases arbitrarily.

**Approved source requirements:** eight motions, merged Glide, four easing presets, four Move destination methods, optional character animation, object-local mini timeline, Rotate By/To and full turns, procedural Bounce/Shake, scale presets/aspect lock, instant/animated Flip, Return destination choices, editable path presets/orientation/progress, optional advanced keys, simultaneous compatible actions, preserved timing after clip movement/resize, one shared action model. The later approved UI uses expandable sections instead of older property tabs. **Proposed defaults requiring verification:** coordinate conventions and amplitude reference, direction-distance unit mapping, easing curve implementation, new action range, numerical speed rates, squash/stretch envelope, rotational shake degrees, Rotate To directed-angle rule, flip toggle/midpoint envelope, Return reference resolution, anchored path and reverse semantics, arc-length tolerance, key authority/materialization, conflict priorities and reduced-motion behavior. Advanced typed fields are explicitly identified; implementation must not claim them supported without migrations and tests. Source Update 04 and canonical documents 03/11/14/15/16 were consulted. Actual application repository has not been audited, modified or tested in this documentation task. Codex should verify existing semantics, identify migrations and report working test evidence. Next: 18-APPEARANCE-ACTIONS.md.
