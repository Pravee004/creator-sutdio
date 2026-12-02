# Canopy Studio — 18: Appearance Actions

**Status:** Implementation specification, not implemented code. **Dependencies:** 03 Data Models, 05 Design System, 09 Property Panel System, 12 Asset Library, 13 Vector Artwork Editor, 14 Character Pose Animation, 15 Timeline System, 16 Shared Action Engine, 17 Motion Actions. Primary source: original Update 05 Appearance Actions & Properties (`Pasted text (4)(1).txt`). This document consolidates that source into the later approved two-mode workspace. It explicitly separates existing proposed canonical contracts from extensions required to deliver the full Update 05 feature set. Inspect the repository before changing any persisted format.

## 1. Product goals and boundaries

Appearance actions control what an object looks like during lesson playback; Motion controls where it moves and how it transforms. The creator should be able to reveal apples one at a time, emphasize an answer, animate color or transparency, show the stages of plant growth, switch a character's expression and reveal a mathematical answer without creating duplicate scene objects. The authored artwork, scene instance, runtime appearance and editor selection remain distinct.

- Eight action types: Show, Hide, Highlight, Change Color, Change Opacity, Change Image, Change Pose, Change Text.
- Every scheduled action belongs to a scene object instance; event actions can target a compatible instance or validated event object. Neither changes the shared library source asset.
- Scene and Design are the only workspace modes. Video and interactions coexist in Scene Mode. Design edits original artwork and character poses, not scene effects.
- Main Scene Timeline displays visual object, activity and audio clips. Appearance effects reside inside the selected object's Object Timeline and its compact inspector.
- Scheduled and triggered effects share canonical action records, the registry, validators, timing components and visual evaluator. Do not create separate appearance engines for interactive and linear scenes.
- No mandatory keyframes, separate editable Duration, repeated object/scene selector in object context, or repeat-count field for continuous highlights. Timing derives from an instant timestamp or range. Keep advanced controls collapsed.
- All capabilities must work in preview and player before being enabled; optional transitions require export parity or an explicit export limitation.

## 2. Visual-first inspector and workspace

Use the approved left navigation rail and one resizable left contextual panel. No permanent right inspector. Use the shared dark tokens (#14141C workspace, #1C1C26 panel, #242430 elevated, #343440 borders, #8B7CF6 accent, #B6A5FF selection, #F2F2F5 primary text). Inter, compact 12–13px labels, 28–32px controls and 8/12/16px spacing. Follow 05/06 exact responsive rules rather than introducing new workspace geometry. Earlier Update 05 suggested an Actions tab; the approved later layout uses Motion and Appearance Actions expandable sections in Properties. An optional category filter within a shared action picker is not another workspace tab.

```text
Properties                                    …
[thumbnail] Apple 01                         Image
Position & Size                                ▸
Appearance                                     ▸
Effects                                        ▸
Motion                                         +
Appearance Actions                             +
  [eye] Show                     0.00–0.50s   …
  [sparkles] Highlight           1.00–3.00s   …
  [eye-off] Hide                 3.50–4.00s   …
```

Click plus to open searchable compatible action tiles with icon, name and short explanation. Selecting a tile creates a validated draft with defaults; confirm required target content before committing, or create a clearly invalid draft that cannot publish (choose according to existing command system). Cancel must not leave an orphan action. Selecting a card opens an inspector detail view within the same left panel with a breadcrumb/back control, preview, contextual visual controls and shared timing. Do not expand eight configurations simultaneously. Card menu supports duplicate, disable, delete, open in Object Timeline and reorder where meaningful. Provide accessible labels for icons and keyboard controls, compact numeric input alternatives, clear focus, no color-only status. A preview is local and side-effect-free: no score writes, no new action records, no saved artwork changes.

| Action | Default visual control | Only if applicable |
|---|---|---|
| Show/Hide | Transition tiles, visibility preview | direction arrows, easing, progress keys |
| Highlight | Style tiles and swatch | intensity slider, geometry controls, effect speed |
| Change Color | Paint chips, start/target swatches | target part picker, color keys |
| Change Opacity | Slider and 0/25/50/75/100 presets | start override, easing, keys |
| Change Image | Asset thumbnails | fit icons, wipe direction, upload |
| Change Pose | Character pose thumbnails | crossfade, pose upload shortcut |
| Change Text | Compact text editor and transition tiles | direction, cursor, text keys |

Avoid form-looking stacks of dropdowns for choices that are better visualized. A text area, asset selector or compact menu is appropriate when it is the simplest control. Keep technical identifiers out of creator UI. Use a single active detail view, no extra persistent panel. Do not display design-time asset editing controls inside an appearance effect; route artwork creation to Design Mode.

## 3. Shared timing and ownership

Use `ActionBase`, `ActionSchedule`, `LocalTiming` and `endBehavior` from 03. Integer milliseconds are canonical. Object lifetime `[clip.startMs, clip.endMs)` gates every appearance contribution. Local time is `sceneMs - clip.startMs`; instant marker at `atMs`, animated effect `[startMs,endMs)` with easing. Derive duration only. Use shared ruler, start/end numeric inputs, draggable handles, keyframe diamonds and Fit. Display corresponding scene times read-only. Instant action shows a single time and diamond, never an artificial one-frame duration. A range shows both endpoints; no separate Duration property. Keyframes use local times under the existing canonical key contract; do not introduce a second time origin. Event action uses delay from event and event-relative timing, not scene timestamps. Default immediate events use zero delay and instant at zero.

Example: clip lives at scene 2000–6000ms, Show at local 500ms resolves to scene 2500ms; Highlight at local 1000–3000ms resolves to 3000–5000ms. Moving the clip to 4000–8000ms resolves the same effects to 4500 and 5000–7000ms. Shorten lifetime to 2000ms and highlight stops rendering at the new boundary, but retains the authored range with out-of-range warning. New actions must fit current lifetime; preserve original local keys when editing bounds except explicitly requested retiming. Follow 15 left trim and origin-shift policy. Instant at exact object end is not visible and must warn. Scene clock pauses for blocking activities; event feedback clock can advance within a valid target's frozen scene lifetime. No visual action can extend object existence or resurrect an inactive target.

## 4. Canonical schema audit and typed extensions

03 already defines eight discriminants in `AppearanceSpec`, generic `Transition`, `AnimationChannel`, `ActionBase` and target/schedule union. Existing Highlight styles are outline/glow/fill/pulse, with color/intensity/width; Change Color has only one color and generic transition; Change Image/Pose/Text have reference/content and generic transition. These do not encode all original Update 05 controls. Do not pass unsupported properties through unchecked dictionaries, silently reinterpret legacy values or put duplicate state in inspector components. Extend the union through a versioned migration and retain old records faithfully. The following TypeScript is a proposed replacement/extension sketch; import exact shared types from the existing domain, use validated branded identifiers, and integrate rather than creating a parallel domain.

```ts
type Direction = 'left' | 'right' | 'up' | 'down';
type VisibilityTransition =
  | { kind: 'instant' | 'fade' | 'scale' | 'pop' }
  | { kind: 'slide' | 'reveal'; direction: Direction };
type SmoothTransition = { kind: 'instant' | 'smooth' };
type ReplacementTransition =
  | { kind: 'instant' | 'crossfade' }
  | { kind: 'wipe'; direction: Direction };
type TextTransition =
  | { kind: 'instant' | 'crossfade' }
  | { kind: 'typewriter'; cursor: 'none' | 'line' | 'block' }
  | { kind: 'slide'; direction: Direction };
type HighlightGeometry =
  | { style: 'outline'; width: number }
  | { style: 'glow'; radius: number }
  | { style: 'circle'; width: number; padding: number }
  | { style: 'box'; width: number; padding: number; cornerRadius: number }
  | { style: 'spotlight'; padding: number; dimOpacity: number }
  | { style: 'underline'; width: number; offset: number }
  | { style: 'fill' }; // legacy supported capability

type HighlightModulation =
  | { effect: 'static' }
  | { effect: 'pulse' | 'blink'; speed: 'slow' | 'normal' | 'fast' };
type PaintTarget =
  | { kind: 'fill' | 'stroke' | 'both' | 'textColor' }
  | { kind: 'artworkPaint'; nodeId: NodeId; paintId: string; paintKind: 'fill' | 'stroke' };
type StartValue<T> = { kind: 'current' } | { kind: 'custom'; value: T };
type AppearanceSpecVNext =
  | { type: 'show' | 'hide'; transition: VisibilityTransition }
  | ({ type: 'highlight'; color: string; intensity: number } & HighlightGeometry & HighlightModulation)
  | { type: 'changeColor'; target: PaintTarget; from: StartValue<string>; color: string; transition: SmoothTransition }
  | { type: 'changeOpacity'; from: StartValue<number>; opacity: number; transition: SmoothTransition }
  | { type: 'changeImage'; assetId: AssetId; fit: 'contain' | 'cover' | 'stretch'; transition: ReplacementTransition }
  | { type: 'changePose'; poseId: PoseId; transition: { kind: 'instant' | 'crossfade' } }
  | { type: 'changeText'; text: string; preserveStyle: true; transition: TextTransition };
```

`preserveStyle: true` intentionally means style replacement is not implemented by this baseline; if the source's off toggle is implemented, define a validated explicit style override before exposing it. Easing belongs to the range, not transition data. Color/opacity units follow 03 (normalized opacity/intensity 0..1 with UI percentages; confirm existing stored units before migration). Geometry controls use artwork/scene logical pixels, not zoom-dependent screen pixels. Visibility key, image references, highlight geometry/intensity keys and independent fill/stroke/text color channels need typed channel extensions; use discriminated numeric, color, boolean and ID tracks. Do not encode asset IDs in the text channel or boolean visibility as numeric rotation. Resolve all references, validate capabilities, prohibit arbitrary CSS or scripts. Legacy pulse style can migrate to a documented equivalent geometry + pulse only after verifying old renderer semantics; otherwise retain compatibility renderer. Keep legacy fill style available for supported old projects. Generic transition values used in older data may require compatibility adapters or explicit unsupported diagnostics, not silent loss.

## 5. Show — reveal an existing object

Show sets effective visibility to true within an existing object lifetime. It never creates an instance, extends its clip, adds a library asset or overrides ancestor/lifetime gating. To reveal an apple at 1s local, author initial visibility false and Show at 1s. If base visibility is true, a Show later does not automatically hide the preceding frames; offer a clear hint and an explicit undoable Set Initially Hidden command. Do not silently change initial visibility when adding an effect.

| Property | Control and semantics |
|---|---|
| Transition | Instant, Fade In, Scale In, Slide In, Pop In, Reveal tiles |
| Direction | Left/Right/Top/Bottom for slide/reveal only |
| Easing | Four shared curve presets for ranges |
| Timing | Show At for instant, start/end for animated |
| Advanced | Optional transition-progress or visibility keys when supported |

Default Instant at valid playhead, Hold. Fade starts with effective visibility true and transition opacity envelope 0→1; Scale In uses temporary non-negative scale factor from a defined small positive value to 1, preserving authored scale; Slide In uses temporary offset from selected entry edge to zero in scene coordinates; Pop In uses bounded overshoot then 1; Reveal uses a temporary clip mask that expands to full bounds. Direction denotes entry edge. Use 17 easing curves and apply easing only once. Baseline proposal: scale starts at 0.05, pop overshoot ≤1.10, slide travels one effective bounds extent plus optional documented padding, reveal uses object-local normalized clipping. These are proposed values, not source-specified numbers. Expose only supported transitions. At completion remove transition contribution and retain visibility true. If Hide occurs later, its own contribution wins. On restart evaluate authored visibility afresh. If a scheduled Show is sought midway, render correct envelope without triggering event actions.

## 6. Hide — conceal without deletion

Hide is the complement of Show, with Instant, Fade Out, Scale Out, Slide Out, Pop Out and Wipe Out. Same compact UI, direction where relevant, easing and time controls. Instant changes visibility false at boundary. Animated Hide keeps visual visibility true during the envelope and sets false at completion; its transient factors return neutral after it ends. Fade multiplies opacity 1→0; Scale uses 1→0.05; Slide moves toward exit edge; Pop can briefly enlarge within bound then shrink; Wipe reduces temporary clip mask to zero. The source's Wipe Out is the hide-facing equivalent of reveal. Do not change primary position/rotation/scale or actual paint opacity. Default Hold hidden. A hide cannot expose a previously hidden object just to animate it: evaluate visibility at start; if already hidden, stay hidden unless an explicit later Show wins. Do not remove from Layers, Asset Library or Scene Timeline.

Interaction policy proposal: an accepted Hide immediately disables hit testing during its exit transition; Show enables after completion by default, instant Show enables at boundary if activity and object eligibility permit. Avoid accidentally clickable transparent/in-flight targets; creator may choose earlier interaction only with explicit future policy. A hidden ancestor, inactive object or disabled activity always wins. Editor may show ghost bounds or an eye indicator for authored selection; these are authoring-only and never exported. Restore policy if explicitly configured reveals underlying effective visibility, not a hardcoded true.

## 7. Highlight — attention and feedback

Highlight is a temporary, separate visual overlay, not a permanent fill or selection stroke. Use styles Glow, Outline, Circle, Box, Spotlight, Underline as original source specifies, with legacy Fill when compatible. Show preview tile for each. Default proposed yellow #FFD166, intensity 0.65, width 4 logical px, Static, Restore. Do not use these defaults to overwrite old stored settings. Intensity is overlay alpha/strength; highlight color does not change base paint. Provide color picker, recent document colors, intensity slider, contextual geometry controls, Static/Pulse/Blink and speed only for modulation. No repeat count: repeat while range active.

| Style | Geometry and rendering |
|---|---|
| Glow | Radius and intensity around rendered silhouette or explicit supported bounds fallback |
| Outline | Width around supported outline; indicate bounds fallback for raster |
| Circle | Padding and thickness; enclosing ellipse/circle policy must be consistent |
| Box | Bounds padding, width and corner radius |
| Spotlight | Scene dimming opacity and hole padding; noninteractive overlay |
| Underline | Width and offset beneath bounds or actual text baseline where supported |
| Legacy Fill | Overlay paint, not replacement of authored fill |

Use evaluated transformed geometry so overlay follows motion, scale and rotation. For spotlight, one scene overlay owner (latest eligible by shared priority) to avoid stacking multiple opaque dim masks; place in scene overlay pass, never intercept child input, ensure spotlight hole follows object. Warn on overlapping spotlights. Mask highlight with object lifetime and visibility. If target has zero effective opacity, suppress overlay by default; do not inadvertently expose hidden correct answers. Use overlay z-order consistent with 16, with spotlight scene pass distinct from selection handles. Intensity and radius bounded to validated ranges; recommended width 1–32, padding 0–128, radius 0–64 logical px, subject to performance verification.

Proposed child-safe modulation: pulse 0.5/0.75/1 Hz, smooth alpha envelope; Blink is gentle dimming, never hard high-contrast flashes, no more than 1 Hz, floor around 40% of configured strength. Respect reduced-motion preference by rendering static overlay; keep semantic feedback text/icon/audio alternative. Avoid rapid flashes and large-area intense modulation, especially spotlight. Do not market this as a formal accessibility certification. Sample analytically from local elapsed time, not a frame counter. At range end remove overlay entirely, or reveal earlier eligible overlay under shared Restore semantics. No random final opacity, no permanent mutation. Keyframes for color/intensity/thickness/radius require explicit typed tracks; unsupported combinations hidden.

## 8. Change Color — scoped paint override

Target Fill, Stroke, Both or Text Color. For compatible editable vector artwork optionally choose a specific part and paint layer using canvas pick or layer thumbnail; capability requires stable node and paint IDs and renderer support for instance-local overrides. Never mutate asset paint data. PNG/JPG/WebP do not support vector paint replacement; tint is a separate future feature, not silently simulated. Character vector parts are available only where the current pose and target path resolve; validate across reachable poses or constrain the action. Text color is not a modification of text content. No replacement of gradient with flat color unless user explicitly chooses supported conversion and sees warning; baseline supports solid paint targets. Multiple fill/stroke layers need explicit target resolution; do not recolor arbitrary array indices.

Controls: read-only Current Color by default, optional custom start swatch, target swatch, Fill/Stroke/Both icon group, Instant/Smooth switch, visual easing for Smooth, shared timing and Add Color Keyframe. The Current Color baseline is effective underlying primary paint at action start, excluding self/later conflicting actions; capture deterministically for scheduled action and once on event admission. For Both, capture independent start values for fill/stroke and interpolate each to target; do not force both to first color at start. Proposed color representation validated normalized hex RGBA or canonical existing color parser; interpolate sRGB channels with alpha separately for initial compatibility, explicitly test midpoint; do not imply perceptually uniform blend. If a start color is custom, display initial jump preview. Instant applies target at time; Smooth interpolates to exact target at end; Hold final value. Support Restore as advanced shared end behavior only where approved. Keyframes have explicit channel and absolute local timestamp, use preceding segment easing once. Do not parse strings as numeric interpolants without color validator.

## 9. Change Opacity — transparency independent of visibility

Display current percentage, target slider with editable number and 0/25/50/75/100 presets, Instant/Smooth, easing, timing and optional opacity keys. Start Current or Custom. Normalize percentages exactly once in domain adapter. Validate finite 0..1; clamp interaction input at UI boundary, reject invalid persisted values. Default target 50% is a proposed UI default. A fading pulse is multiple keys, e.g. 100% at 0, 30% at 500ms, 100% at 1000ms, no repeat unless separately supported. Capture baseline at start; Hold final opacity by default. Show/Hide envelope multiplies independent primary opacity. E.g. opacity 0.6 with Fade In halfway at linear 0.5 gives 0.3 before inherited artwork/group alpha. Never copy evaluated alpha into authored base opacity. At 0% object is logically visible but visually transparent; pointer policy proposal excludes fully transparent effective objects, while partially transparent objects remain eligible if visibility, activation and enabled gates pass. Test nested group opacity, alpha from transitions and restored underlying opacity. For keyboard focus use same eligibility, not a separate invisible hit region. Intentional invisible interaction zones require explicit separate feature rather than relying on accidental zero opacity.

## 10. Change Image — replace displayed artwork

A seed, seedling, plant and tree can be shown through a single object's lifetime. The current image preview is read-only; select new compatible artwork through shared library thumbnails or import SVG/PNG/JPG/WebP using 12 validation, resource staging and atomic save. No separate object selector for selected object context. Controls: current/replacement preview, fit Contain/Cover/Stretch icons, Instant/Crossfade/Wipe, direction for wipe, timing, image keys. Current reference comes from underlying effective artwork at start, not always original asset. Asset reference must be valid and renderable. Images and compatible artwork wrappers supported; shape replacement only if explicit conversion/render capability; do not replace a character's pose library or text content. Keep object identity, position, rotation, mirror, group parent, action references, activity target references, motion timing and authored bounds unchanged. Apply replacement artwork inside existing object bounds: contain letterboxes transparently, cover crops, stretch scales independently. Registration stays consistent; do not derive new scene dimensions from replacement image. Use same hit region policy and warn if silhouette-dependent activity needs different geometry; baseline object hit region stable, precise artwork hit testing follows evaluated geometry only if activity explicitly supports it.

Instant selects new asset at timestamp. Crossfade renders two artwork contributions inside same bounds, outgoing weight 1-p and incoming p; combine with effective opacity once. Wipe clips new artwork progressively over old, using complementary masks to avoid double alpha where possible. Transition is visual, not asset ID interpolation. At range end release old resource handle and retain new reference for scene run. Cache/preload both images at compile or scene-entry time; if decode fails report diagnostic and show controlled fallback rather than blank silently or mutate reference. Never fetch arbitrary external SVG resources. For image keys, Step/Hold is baseline; animated crossfade between keys needs explicit segment transition semantics (see 14). Example local 0 seed, 1000 seedling, 2000 plant, 3000 tree. One action with discrete image channel if schema extension supported, otherwise four instant actions in same object timeline; no extra scene clips.

## 11. Change Pose — select a character expression

Change Pose switches to a single pose belonging to selected character. Display current pose thumbnail, owned pose grid, optional Upload New Pose shortcut invoking 14/12 artwork workflow, Instant/Crossfade, timestamp or range and pose keys. Upload commits a valid pose asset to the character library with proper registration before referencing it; cancelled upload creates no dangling ID. Do not allow foreign character pose IDs or silent default substitution on deletion. Preserve shared character artboard alignment and scene transform. Instant changes discrete pose; crossfade blends rendered pose images in same registered bounds; it is not skeletal interpolation. Default Hold. Play Animation uses a reusable ordered pose sequence with its own assignment timing and normally Restore; Change Pose does not loop. Follow 14/16 arbitration: active explicit animation overrides held Change Pose while playing; active explicit pose changes versus active animation need visible conflict warning and deterministic policy (proposed explicit pose change with newer effective start can win unless active explicit Play Animation has documented priority; baseline prefer active explicit animation, then explicit pose, then linked gait). When animation restores, reveal underlying held pose; do not reset to Idle unconditionally. Preserve established repo precedence if compatible, record migration otherwise. Crossfade cannot create new pose IDs. Discrete pose keys Step, optional transition supported only through explicit segment metadata.

## 12. Change Text — update displayed content

Display current read-only preview and compact multiline editor for new text. Preserve existing typography, paint, alignment, text box and layout by default. Source requests Preserve Text Style toggle; keep on and omit off until typed override behavior is implemented, rather than offering inert control. Text targets only, with dynamic displays subject to conflict policy. Transition tiles Instant, Crossfade, Typewriter, Slide; direction only for Slide, cursor None/Line/Block only for Typewriter. Timing is timestamp/range; no speed or duration field. Typewriter reveals grapheme clusters, not UTF-16 code units, to preserve Tamil combining characters, emoji and multilingual text. Use existing text shaping engine; derive visible cluster count from eased progress and count; exact end shows complete content, empty string valid. Use Intl.Segmenter where supported and a tested grapheme fallback or disable animation gracefully. Do not split graphemes or turn plain text into HTML. Cursor is temporary rendering decoration, removed at end and never part of final text. Keep typewriter prefix layout policy explicit (proposed fixed text box with full-layout reserved positions where renderer supports it; otherwise stable box with prefix reflow preview). Crossfade uses independently shaped old/new text within same box; slide uses temporary offset/mask and clips within box. Avoid destructive resizing or style changes. Final text holds. For a variable-bound display, underlying text derives from runtime data; temporary override with Restore reveals latest bound value, not old string. Held override hides live binding and requires warning/acknowledgement or reject in baseline. Change Text never changes Score. Use Data action to update Score and binding to display it. Example one text object counts 1,2,3,4 via local timestamps; another reveals `2 + 3 = 5`. Test empty text, multiline, Tamil, emoji, whitespace and malicious-looking strings rendered as plain text.

## 13. Transition and property availability matrix

Use feature capability descriptors in the registry, never type checks scattered throughout UI. A disabled feature displays an understandable explanation in existing projects, not a working-looking but inert control. Newly adding an unsupported action should be prevented. The following matrix is the target after required extensions and renderer parity, not proof of current implementation.

| Control | Show | Hide | Highlight | Color | Opacity | Image | Pose | Text |
|---|---|---|---|---|---|---|---|---|
| Transition tiles | Yes | Yes | No | Yes | Yes | Yes | Yes | Yes |
| Easing | Range | Range | Optional keys | Smooth | Smooth | Range | Range | Range |
| Direction | Slide/reveal | Slide/wipe | No | No | No | Wipe | No | Slide |
| Color picker | No | No | Yes | Yes | No | No | No | No |
| Intensity | No | No | Yes | No | No | No | No | No |
| Thickness/radius/padding | No | No | Context | No | No | No | No | No |
| Cycle speed | No | No | Modulated | No | No | No | No | No |
| Opacity slider | No | No | Intensity only | No | Yes | No | No | No |
| Asset picker | No | No | No | No | No | Yes | No | No |
| Pose picker | No | No | No | No | No | No | Yes | No |
| Text editor | No | No | No | No | No | No | No | Yes |
| Upload shortcut | No | No | No | No | No | Yes | Yes | No |
| Timing | Yes | Yes | Range | Yes | Yes | Yes | Yes | Yes |
| Optional keys | Progress/visibility | Progress/visibility | Geometry/color | Paint | Numeric | Asset ID | Pose ID | String |

| Target | Show/Hide | Highlight | Color | Opacity | Image | Pose | Text |
|---|---|---|---|---|---|---|---|
| Character | Yes | Yes | Compatible vector part | Yes | No | Owned poses | No |
| Raster image | Yes | Yes | No (tint future) | Yes | Compatible image | No | No |
| Shape | Yes | Yes | Supported paint | Yes | Explicit artwork adapter only | No | No |
| Text | Yes | Yes | Text paint | Yes | No | No | Yes |
| Editable SVG object | Yes | Yes | Supported node/paint | Yes | Compatible artwork | No | No |
| Group | Yes | Supported overlay | Explicit child target only | Yes | No | No | No |
| Data display | Yes | Yes | Supported text paint | Yes | No | No | Conditional temporary override |

An event target such as eventObject is validated against possible target types. A mixed collection of shapes and bitmap images cannot universally apply Change Color; require filtering or explicit compatible object target. For unsupported old records, keep authored data and diagnostics until migration or creator repair. Never silently drop actions on open.

## 14. Continuous and discrete keyframes

Use the shared keyframe editor and same action records as inspector/timeline. Keys must be optional; normal start/target values define a complete simple effect. On first Add Keyframe for a continuous property, materialize the current endpoint values as canonical keys in one transaction, then add sampled value at playhead. Once keyed, channel keys are authoritative; display endpoint summaries derived from keys or map endpoint edits to key edits, not competing target fields. Match the motion key authority convention in 17. Removing last explicit key can convert to simple parameter form with confirmation if behavior would change. Keys have stable IDs, sorted local timestamps and per-segment easing (where numeric/color). No duplicate timestamp per channel without explicit Replace. Validate finite range, value and reference type. For continuous values use preceding key easing, exact key values at boundaries, hold nearest key outside key range while action is active. Do not apply whole-action easing again to already eased key segments. For discrete values use Step/Hold: old value stays until next key timestamp. Do not numerically interpolate strings or IDs. Transition segments are optional separate typed metadata, not numeric interpolation of references.

Proposed typed channel extension (integrate with 03 and existing `Keyframe<T>` rather than storing parallel key arrays):

```ts
type AppearanceChannel =
  | { property: 'opacity' | 'progress' | 'highlightIntensity' | 'highlightWidth' | 'highlightRadius'; keyframes: Keyframe<number>[] }
  | { property: 'fillColor' | 'strokeColor' | 'textColor' | 'highlightColor'; keyframes: Keyframe<string>[] }
  | { property: 'visibility'; keyframes: Keyframe<boolean>[] }
  | { property: 'image'; keyframes: Keyframe<AssetId>[] }
  | { property: 'pose'; keyframes: Keyframe<PoseId>[] }
  | { property: 'text'; keyframes: Keyframe<string>[] };
```

Add shared track ID and target qualifiers to match canonical `AnimationChannel`. Color values still need validation and a typed color interpolation handler; string type alone is insufficient. Validate keys against supported effect: Show/Hide progress stays in [0,1] with endpoints compatible with transition completion; if explicit visibility keys, use discrete mode rather than contradictory animated range. Highlight supports color/intensity/width/radius only for matching geometry. Color targets may need independent fill/stroke key tracks. Image/Pose/Text discrete sequences use a nonempty range that encompasses intended keys, with first value and final hold behavior clear; simple instant actions use instant schedule without fabricated duration. For a single timestamp with optional transition, changing Instant to animated must ask for or initialize an explicit range within lifetime (proposed default 500ms, constrained by remaining time); no hidden timing field. Converting back requires explicit timestamp choice (proposed start). Advanced animated discrete sequences need versioned segment transition type, previous/current refs, end boundary, overlap rejection, tests and clear inspector; until then use separate range actions. Do not advertise unsupported Add Image Keyframe if typed channel migration is absent.

## 15. Timeline integration and editing transactions

Main Scene Timeline: one object clip with optional fx count and visible badge for warnings. Never split into Show/Hide/Highlight clips. Double-click opens Object Timeline in same bottom workspace with breadcrumb to scene. Group collapsible Motion and Appearance rows, each expanded action can show channels and diamonds. Instant is diamond at local time. Continuous/temporary effects are draggable ranged bars. Use distinct channel names and icons, not color alone. Scene time ruler uses 15; mini timeline is same command API with reduced controls. Object lifetime row is visible, optional overflow region shaded to show retained out-of-range effects. Do not discard keys or action parameters on clip movement, duration changes, panel switches or reload. Provide actions select, move timestamp/range, resize range, duplicate, enable/disable, delete, expand keys, inspect timing, open property detail, keyboard step and exact numeric entry. No resize handles on instant markers. Moving an effect range moves its associated keys by same delta as one undoable operation; changing an endpoint preserves absolute local keys with warning, explicit retime if supported. Follow canonical 15 trim behavior. Duplicate creates new action/channel/key IDs and preserves target and settings; place only at legal time or ask placement, warn on same-channel overlap. Deleting action removes references to action from canonical ordering/rules via validated command, not deleting target object or asset. Event actions appear in rule/feedback configuration rather than fake authored scene ranges. If object timeline shows event badges, show read-only association to rule, not a second copy of action. A timeline seek updates selected inspector preview without event dispatch. Play Scene rebuilds authored state; Play Object preview uses scene context and local window, never implicitly rewards or advances activities.

Example combined four-second Apple lifetime:

| Local time | Action | Channel |
|---|---|---|
| 0–500ms | Show / Fade In | visibility, transition envelope |
| 500–2000ms | Move | primary position |
| 1000–2500ms | Rotate | primary rotation |
| 1000–3000ms | Highlight / Glow | overlay |
| 2000–3000ms | Change Color | primary paint |
| 3500–4000ms | Hide / Fade Out | visibility, transition envelope |

One visual clip only. At local 2250ms Rotate, Highlight and Change Color coexist; Move holds destination. At 3000ms highlight gone, target color held. At 4000ms lifetime gate removes object entirely; no visual frame past end. The original asset remains unchanged. Preview seek to any valid local instant must match direct evaluation from scene start for scheduled appearance channels.

## 16. Appearance evaluator and channel composition

Use immutable authored snapshot and compiler from 16. Compile scheduled effects into per-object channel index and event rules. Build contributions, not object mutations. At sample time first check lifetime and target existence, resolve base authored appearance, evaluate scheduled eligible actions with deterministic relative baselines, then event overlay contributions. Primary channel arbitration uses latest effective start and canonical order tie-break as 16; event overlay above scheduled, later execution order within event scope. Restore reveals underlying eligible contribution rather than cached old appearance. Hold retains terminal primary state for current scene activation only. Never make effect state part of authored project. Channel ownership:

| Channel | Writer | Composition |
|---|---|---|
| Visibility | Show / Hide | Exclusive discrete; lifetime/ancestor gate final |
| Transition factor | Show / Hide fade | Temporary factor multiplied with primary opacity |
| Transition offset | Slide | Temporary additive scene-space offset, shared with motion |
| Transition scale | Scale/Pop | Temporary multiplicative factor, shared with squash/stretch |
| Transition mask | Reveal/Wipe | Temporary mask combined with existing supported clips |
| Primary opacity | Change Opacity | Exclusive numeric |
| Paint | Change Color | Exclusive per paint target |
| Artwork | Change Image | Exclusive ID with transient outgoing/incoming render |
| Pose | Change Pose / Animation | Shared pose arbitration |
| Text | Change Text / live binding | Explicit override policy |
| Highlight | Highlight | Overlay, exclusive latest per target overlay channel |

Visibility transition envelope is associated with the same winning visibility action; a superseding Hide/Show must cancel older envelope, not multiply two competing visibility envelopes. Capture effective baseline at start for relative values (including outgoing artwork/text/pose), with deterministic prefix evaluation excluding self and future effects. Detect cyclic target dependencies rather than recursive evaluation. For content crossfades, use supported compositing with group-level opacity applied once. For simultaneous incompatible content transition and mask effects, either support nesting with tested renderer parity or reject/diagnose specific combination; don't silently omit one. Warn overlapping writers on same exclusive paint/channel; show both in timeline and identify winner. Different paint targets compose; Both conflicts with either component. If target paint is unavailable after image/pose change, emit capability diagnostic and do not mutate replacement. Reduce motion preference may substitute static highlight/instant transition in student runtime only under explicit accessibility policy, never alter authored range or event completion; export uses configured policy.

```ts
// Illustrative port, not a new serialized model.
interface AppearanceEvaluationContext {
  sceneMs: number;
  feedbackMs: number;
  objectId: ObjectId;
  // immutable compiled indexes, runtime scope and base/evaluated transforms
}
// Pure handlers output typed contributions; renderer consumes composed snapshot.
// evaluateAppearance(compiled, context): EffectiveAppearance
// isPointerEligible(snapshot, activityContext): boolean
```

The exact renderer API belongs to adapters. Do not implement state accumulation by `setInterval` mutating Pixi/SVG elements as the source of truth. Use monotonic elapsed time and pure interpolation. A dropped frame must not skip a visual held state or duplicate score side effects. Scheduled instant boundaries are sampled by time, not firing DOM callbacks each render. For feedback effects capture event relative baselines once on admission, retain execution ID and clock scope in ephemeral runtime. Pause/dispose cancels appropriately. Reset/Retry clears scoped feedback effects according to activity policy, scene exit clears all scene-run contributions and resources. Never mutate Zustand authored entities from runtime handlers.

## 17. Visibility, hit-testing and editor state

Separate authored initial visibility, evaluated runtime visibility, clip lifetime, ancestor visibility, track/editor hide and object lock. Track editor hide and lock are editing-only unless explicit authored playback track enabled property says otherwise; follow 15 track policy. Hiding in the Layers panel must clearly communicate whether editing-only or authored initial visibility command. Use distinct icons/labels if both available. Authoring selection of hidden object from Layers remains possible; show ghost bounds in edit mode only. A hidden runtime object does not receive pointer, keyboard focus, drop target or tap events by default. Eligibility uses actual runtime snapshot, scene clip lifetime, activity activation, enabled state, ancestor gating and effective opacity. During Show/Hide use agreed interaction policy in 5/6, not renderer alpha alone. Partially transparent content remains eligible unless other gates block. Group and child visibility compose; Show child cannot override hidden ancestor. Dynamic activity highlight for a hidden object must not leak answer. If hidden object is required answer or drag target, warn creator via compile/preflight, allow intentional later reveal only when supported. During event processing revalidate target eligibility to prevent stale queued input after Hide or navigation. Keep editor guides, selection boxes, correct-answer markers and preview controls outside export renderer. Interaction overlays must not capture input accidentally; spotlight uses pointer-transparent pass.

## 18. Interactive feedback examples and event execution

Use same shared registry in Activities/Interaction States/Mapping. Add Action contextual picker can choose appearance, motion, character, audio, data and navigation. Event actions target selected object explicitly or eventObject if compatible. Default highlight temporary; correct/incorrect feedback color, pose, text can be held during scene or configured Restore depending on feedback lifecycle. A Retry must remove scoped stale feedback even when it was held (unless creator explicitly models persistent scene-scoped state). Do not reset project Score by retry automatically. Blocking activity freezes scene clock; feedback clock runs for glow/shake/voice/text animation within valid target lifetime. Await required feedback group then resume; navigation cancels all old scene handles. Do not write to authored base design. Rule ordering and score dedupe belong to 16/20/22; appearance handlers cannot award points directly.

Example A — arithmetic multiple choice:

- Scene starts with text `2 + 3 = ?`, cards `4`, `5`, `6`, character Idle, hint initially hidden.
- At scene 5s activity activates and pauses scene. On wrong selection: Change Color of selected shape card to red (temporary/feedback scoped), Shake 400ms, Change Text of feedback label to `Try again`, Show hint. No reward. Retry clears wrong card state and allows next attempt according to policy.
- On correct selection: Change Color card 5 green, Highlight Glow 800ms, Change Text feedback `Excellent!`, Change Pose Happy, play compatible celebration audio and data Increase Score +10 once per activation. All through canonical rule. After required group complete, resume scene at 5s. Repeated taps cannot duplicate reward; appearance preview never executes data actions.
- On restart fresh runtime restores authored text/colors/visibility, score initial value for new lesson run. On scene-only replay project-scoped score obeys explicit runtime policy, not appearance reset.

Example B — plant lifecycle: one image instance, seed default, Change Image at local 1s seedling, 2s plant, 3s tree. Fit Contain and stable bounds. Concurrent Move optional. If crossfade ranges chosen, ensure no overlapping conflicting artwork transitions. Delete tree asset must surface dependency and require replacement or cancellation. Reopening project reconstructs same stages. No extra clips for images.

Example C — character thinking: Idle default, Speak sequence scheduled 0–2s alongside narration; Change Pose Thinking instant at 2s; Change Text question label; Play Animation Clap in correct feedback at scene pause. When Clap ends Restore reveals Thinking, unless explicit Happy pose holds underneath. Pose references belong to character. No automatic lip-sync or skeletal morph.

## 19. Validation, dependency checks, persistence and migration

Use Zod/shared schemas (existing domain integration) plus contextual reference validation. Reject nonfinite/negative time, invalid range, unsupported transition/action combination, missing target, wrong scene owner, invalid color/opacity, invalid reference kind, duplicate key timestamp, invalid easing and wrong key channel. Highlight requires range and supported geometry; no zero-length oscillation. Direction is required only for relevant transition. Asset or pose replacement must be compatible and available. Empty string is valid Change Text; distinguish missing content from blank. Respect locks for authored edits, not runtime. Disabled unsupported action remains stored with diagnostic; required unresolved enabled effects block publishing. Out-of-range retained actions are warnings per 15 and gated; new edits cannot place outside lifetime without explicit policy. Recompile immutable revision after committed edits, invalidate only relevant caches; preview uses coherent snapshot, not mixed revisions. Use command-based undo/redo including add/delete/duplicate/change target/transition/timing/keyframe and staged asset upload. A continuous slider/drag produces one transaction; cancel reverts transient draft. Save authored action specs, IDs, ordering, schedule, keys, enable state and endBehavior via existing revision-aware autosave. Do not persist evaluated appearance, runtime event handles, preview cursor or transient compositing resources as authored state. On reload preserve IDs and references. Use IndexedDB/Dexie via repository ports; asset bytes separately stored; no object URLs persisted. Asset/pose dependency index must include replacement IDs in keys and transition segment metadata, plus paint node/paint refs for advanced color. Deleting or replacing an asset or pose checks all dependent actions and characters, provides repair options or blocks. Migration must run on copy, validate, preserve old checkpoint and never erase unknown fields silently. No unsupported legacy transition auto-converted to a different visual effect without recorded compatible mapping or warning. Report exact old/new schema differences. Test roundtrip, offline save, reload, undo/redo and failed transaction recovery.

## 20. Implementation structure and reusable components

Use React + TypeScript + SCSS, BEM class names, reusable components. Do not introduce inline CSS for application styling; dynamic renderer geometry may use appropriate SVG/canvas attributes per 01. Reuse shared action registry split into pure runtime definitions and UI metadata. Suggested paths (adapt existing repo conventions):

```text
src/features/appearance/
  components/AppearanceActionList.tsx
  components/AppearanceActionInspector.tsx
  components/TransitionPicker.tsx
  components/HighlightStylePicker.tsx
  components/PaintTargetPicker.tsx
  components/ReplacementPreview.tsx
  components/AppearanceActionInspector.scss
  registry/appearanceUiRegistry.ts
src/engines/actions/handlers/appearance/
  visibility.ts
  highlight.ts
  paint.ts
  opacity.ts
  artwork.ts
  pose.ts
  text.ts
  registry.ts
src/domain/schemas/appearance.ts
src/runtime/evaluator/appearanceChannels.ts
src/adapters/rendering/appearanceCompositor.ts
```

Use `PropertySection`, `ActionCard`, `AddActionMenu`, `VisualPresetPicker`, `CanvasPicker`, `ColorSwatch`, `SliderValue`, `ThumbnailPicker`, `TimingControl`, `KeyframeControl` and `InlinePreview` from 09. Reuse shared asset/pose pickers from 12/14, not duplicated upload logic. Use `appearance-inspector`, `appearance-inspector__preview`, `appearance-inspector__transition-grid`, `appearance-inspector__advanced`, and `appearance-inspector__warning` as example BEM. Use tokens and shared focus/disabled/error variants. Registry determines compatibility, default draft, timing policy, supported channels, schema and pure sampler; UI uses descriptors to render relevant components. No unchecked generic path mutation or handler importing React. Commands call validators and transaction/history layer; selectors read canonical state. Runtime ports handle renderer capabilities, resource lifecycle, cancellation. Memoize geometry and decoded assets by immutable revision, avoid expensive glow recomputation per frame, bound texture size, release crossfade textures after completion/cancel. Use capability tests for masks, text shaping, alpha and vector overrides across Scene renderer, Design artwork renderer and export. Fallback must be explicit and not claim parity when missing.

## 21. Development phases and acceptance evidence

Follow source Update 05 phases adapted to architecture: (1) audit and registry/selector plus compact UI; (2) Show/Hide instant and hit-test gate; (3) supported visibility transitions; (4) Change Color and Opacity simple handlers; (5) Highlight styles and safe modulation; (6) Change Image with asset dependencies and transitions; (7) Change Pose and animation arbitration; (8) Change Text and grapheme-safe transitions; (9) Object Timeline/mini timeline command synchronization; (10) typed continuous/discrete keys and migrations; (11) composition, overlapping channels and feedback clock; (12) persistence, parity, accessibility and performance. Integrate each phase with preview/player tests, not only screenshot. Establish baseline existing tests first, avoid replacing canonical timing or event systems. Each phase must identify affected files, migrations, implementation decisions, known limits, actual test commands and results. Feature flags or compatibility gating for incomplete renderer options; no fake successful transitions. Do not declare final implementation complete until enabled features pass validation and end-to-end reload/playback.

## 22. Test plan and concrete acceptance cases

| Case | Expected outcome |
|---|---|
| Initial hidden + Show instant at 1000ms | Hidden before, visible at boundary inside lifetime |
| Initially visible + Show later | No implicit initial hide; explicit author hint |
| Hide fade while moving | Move continues; transition alpha independent; hidden at end |
| Show after Hide | Visible again with newer action; old envelope not applied |
| Lifetime 2000–6000, local Show 500 | Appears scene 2500; moving clip shifts resolved time |
| Shrink lifetime below Highlight end | Authored effect preserved; no render after clip end |
| Change Opacity 1→0.2 linear midpoint | Primary 0.6; simultaneous fade 0.5 yields 0.3 |
| Overlap two color writers same target | Deterministic winner and diagnostic |
| Fill and Stroke independent | Compatible channels both apply |
| Raster Change Color | Not available unless explicit supported tint feature |
| Highlight Restore after range | Original paint unchanged, overlay removed |
| Blink reduced-motion | Static equivalent, no rapid flash |
| Spotlight with pointer input | Overlay does not intercept tap |
| Replace image seed→tree | Same instance, transform, bounds, refs and clip |
| Missing replacement asset/pose | Diagnostic; required enabled action blocks publish |
| Change Pose + animation restore | Underlying held pose returns |
| Typewriter Tamil/emoji | No split grapheme; exact full content at end |
| Empty Change Text | Valid blank label, style preserved |
| Dynamic binding temporary override | Restore latest live value, not old string |
| Discrete image/pose/text keys | Step at key boundary, no numeric ID interpolation |
| Seek backward/forward | Scheduled appearance matches direct sample; no score writes |
| Blocking activity correct feedback | Feedback clock advances, scene clock frozen |
| Retry/navigation | Scoped effects canceled, no leaked old resources |
| Double tap correct | Shared reward dedupe remains correct |
| Save/reload/undo | Same action IDs/keys/specs, correct state |
| Import legacy pulse/fill | Preserve compatible original rendering or diagnostic |
| Hidden/transparent object | Pointer and keyboard eligibility follow policy |
| Editor selection overlay | Never appears in student output |

Unit tests: schemas, transitions at endpoints, easing, color interpolation, alpha composition, deterministic time sampling, key sort/validation, reference index, grapheme segmentation, target compatibility. Integration tests: compiler and evaluator combined with motion/animation/interaction, object lifetime/scene fixed duration, event cancellation, resource preload and error fallback, undo transaction, migrations. Browser tests: select object → add action → edit properties → open Object Timeline → seek → save/reload → preview → player; test keyboard/touch pointer alternatives and reduced motion; inspect desktop 1920/2560/1024 layouts for overflow and accessible focus. Visual snapshots across supported renderers at selected timestamps; compare stable geometry and tolerances rather than assuming pixel identity between engines. Test exported linear footage only where transitions supported; interactive package runtime matches player, no reward execution during rendering-only seek. Performance fixtures with many objects/highlights/crossfades; report actual measurements and capability limits, not invented benchmarks.

## 23. Decisions, assumptions and completion boundary

Source-derived requirements: eight contextual appearance actions; Show/Hide transitions; six highlight styles and static/pulse/blink; fill/stroke/both and advanced vector/text paint targets; opacity presets and independent visibility; image picker/fit/replacement transitions; pose library/crossfade; text transitions/typewriter/cursor; continuous and discrete keys; no separate duration; object-local effects only; default hold except highlight restore; reusable feedback actions; safe hidden-object interaction policy; same runtime/preview; React, TypeScript, BEM, no inline CSS. Later approved expandable left inspector and Scene/Design modes supersede older tabs and Video/Interactive mode terminology in original source.

Proposed defaults requiring repository verification: default transition timing, initial visibility editing policy, animated Show/Hide interaction gating, alpha threshold policy, bounded transition envelopes, highlight geometry units/limits and gentle modulation rates, color interpolation space, fit/registration/hit-region choices, pose conflict priority, text layout/reduced-motion policy, keyframe authority, transition segment model and migration mapping. Full source options exceed 03 baseline; typed target-specific transitions, highlight geometry/modulation, paint targeting, start values, fit, text styling and discrete image/visibility plus extended highlight key tracks need schema/renderer extensions. Preserve legacy compatibility and explicitly gate unsupported features. Actual application repository has not been inspected, modified or tested for this documentation task. The document is a specification for Codex, not evidence of finished features. Next: `19-AUDIO-AND-NARRATION.md`.
