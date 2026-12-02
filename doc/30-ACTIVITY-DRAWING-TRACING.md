# 30 — Drawing / Tracing Activity

Canopy Studio | Implementation specification | React + TypeScript + SCSS/BEM

Status: specification, not implemented or repository-verified. Read 03 (Data Models), 09 (Property Panel), 11 (Canvas), 13 (Vector Artwork), 15 (Timeline), 16 (Action Engine), 20 (Data), 21 (Mapping), and 22 (Interaction Engine) before implementation. Original feature source: `Pasted markdown (14).md`, Drawing / Tracing Activity, sections 1–32, inspected for this document. Source requirements are retained below; proposed algorithms, defaults, schema extensions and acceptance tests are engineering decisions requiring verification against the repository. The source's interactive illustrations and generated Mermaid CSS are not application code. The approved left-only layout supersedes any older layout illustration. No application source code is changed by this specification.

## 1. Goal and non-negotiable architecture

Enable teachers to create handwriting, tracing, path-following and creative drawing exercises directly on a lesson canvas without programming or entering geometry coordinates. Learners draw using mouse, finger or stylus, receive gentle guidance and progress through the lesson. One `drawingTracing` activity kind serves the entire feature family. Specialized drawing, reference geometry and validation functions are registered in the shared Interaction Engine; there is no separate event dispatcher, score store, timeline, asset library or player. The author edits canonical project configuration; the student edits a separate runtime ink layer. Neither a finished trace nor erasing a trace modifies the authored reference, the original character artwork, or the project autosave. Do not turn individual learner strokes into timeline clips. Mapping is optional and represents canonical event rules, not a second implementation of drawing logic.

Scene | Design remains the only top-level mode switch. Scene Mode authors the exercise; Design Mode edits reusable artwork in isolation. A tracing path can be imported from Design artwork as an explicit snapshot, but the student cannot open the vector editor. Keep all contextual properties on the left. The central canvas is the primary visual editing surface. The bottom Interaction States strip and Scene Timeline retain the approved workspace positions. No permanent right sidebar. No long form containing every optional property. Use compact icon controls, cards, swatches, sliders with keyboard alternatives, canvas pickers and collapsed advanced sections.

## 2. Eight activity templates (source §2)

| Template | Reference | Validation | Initial configuration |
|---|---|---|---|
| Free Drawing | None required; optional visual example | Ungraded, manual Finish Drawing | Free mode, drawing area, color palette, eraser |
| Letter Tracing | Authored centerline strokes | Coverage, accuracy, order/direction when required | Guided, letter guide, numbered starts |
| Number Tracing | Number strokes | Coverage and optional stroke rules | Guided, number guide |
| Shape Tracing | Vector outline intentionally used as guide | Path coverage and accuracy | Guided, closed or open path |
| Pattern Tracing | Lines and curves | Coverage and optional direction | Guided, pattern guide |
| Connect the Dots | Ordered point markers and optional connecting route | Point sequence, optionally path | Guided point-specific extension |
| Path Following | Open route | Start/end, coverage and accuracy | Guided, route with start/end targets |
| Tamil Handwriting | Authored Tamil letter centerlines | Teacher-defined stroke convention | Guided, font-independent paths |

Templates seed editable configuration, not separate activity kinds. The original source calls Single Stroke a presentation choice: use a single reference stroke and continuous policy, rather than inventing a separate order enum. Connect the Dots needs an explicit point-sequence contract beyond the baseline stroke model; do not silently claim that endpoint proximity implements ordered dot visitation. Tamil templates must be supplied and checked by educators; a font glyph is not a handwriting stroke guide and no universal stroke convention is assumed. Templates must not imply an educational standard or clinically assess motor ability. Free Drawing does not grade creative quality. Coloring remains a separate activity kind with region fills.

## 3. Creator workflow and workspace

1. Open Activities in Scene Mode, choose Drawing / Tracing, then select a template. Insert one activity and one I-track clip via an atomic authoring command. Select or create a region object; never produce orphaned clips.
2. Pick Free Drawing or Guided Tracing. Use direct selection or drag a rectangle on canvas to define Drawing Area; existing shape selection is available when valid.
3. For guided work, choose Draw Path, Existing Path, Import SVG or Template. Edit the actual guide with shared Pen/Node tools. Label each stroke and select its start and end on the canvas.
4. Reorder stroke cards via drag handle or keyboard Move Up/Down. Toggle strict order and direction only when needed. Inspect a preview of allowed tracing corridor and direction arrows.
5. Choose brush size, color, tolerance and required completion. Show minimum accuracy independently from coverage. Configure eraser and student toolbar. Free mode hides guide-only controls.
6. Configure feedback in Interaction States and Add Action. Bind a progress display to built-in activity data. Optional score reward through Modify Variable, no implicit score mutation.
7. Set activity activation and blocking policy through the existing timeline. Test Interaction starts an isolated runtime session with the same validation functions as published playback.
8. Fix authoring diagnostics (unreachable start, missing path, invalid bounds, unsupported action) before export. Save project using the existing command/persistence infrastructure.

```
┌──────────────────── Canopy Studio ─────────────── Scene | Design ───── Preview ┐
│ Rail  │ Drawing / Tracing       │ Canvas toolbar: Select | Path | Stroke     │
│       │ Guided Tracing          │                                            │
│ Scene │ Drawing area     [Pick] │        Trace the letter A                  │
│ Layer │ Reference path   [ A ]  │            ②●                              │
│ Asset │ Stroke order     1 2 3  │           /   \                             │
│ Act.  │ Brush         8px  ●    │          /──3──\                            │
│ Data  │ Tolerance     Normal    │        ①●       ●                          │
│ Props │ Coverage       90%      │          Progress: 0 / 3                   │
│ Map   │ Accuracy       80%      │                                            │
│       │ Eraser         On       │ Before | Drawing | Correct | Wrong | Done  │
│       │ Advanced      ▸         ├────────────────────────────────────────────┤
│       │ Test Interaction        │ V1 Hen      ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬                 │
│       │                         │ I1 Trace A          ▬▬▬▬                    │
│       │                         │ A1 Narration ▬▬▬▬▬                          │
└───────┴─────────────────────────┴────────────────────────────────────────────┘
```

Diagram is conceptual; the actual shared workspace controls resizing, zoom, scrolling, selection and keyboard focus. Left panel uses existing 320px default width, collapsible 280–420px range, 52px rail, dark #14141C workspace, #1C1C26 panel, #242430 elevated surfaces, #8B7CF6 accent, #B6A5FF selection, #343440 borders, #F2F2F5 text, #9B9BAA secondary. Use Inter and existing spacing tokens; labels 12–13px, controls 28–32px in editor. Student targets are substantially larger and scale with lesson viewport; recommend at least 44 CSS px for toolbar buttons at intended viewport where feasible. Do not use color alone to convey correctness.

## 4. Contextual inspector contract

| Selection | Visible controls | Hidden / moved to contextual editor |
|---|---|---|
| Activity | Mode, region thumbnail, guide preview, sequence, brush, tolerance, coverage/accuracy, eraser, actions, test | Detailed coordinates, brush DSP-like controls, unrelated activity properties |
| Drawing area | Region source, boundary, layer, shared design geometry | Per-stroke validation controls |
| Reference path | Source, appearance, edit/replace, visibility, guide arrows | Student brush palette |
| Individual reference stroke | Thumbnail, direction, order, start/end markers, continuity, tolerances | Other strokes' settings |
| Student toolbar | Enabled tools, position, orientation, shared style | Geometry grading |
| Progress display | Data binding, display formatting and shared design | Independent counters |
| Feedback state | Canonical actions and event rule controls | Duplicate grading settings |

Free mode shows only drawing area, brush, color access, drawing tools, toolbar, finish and shared feedback/activation. An optional reference image is a visual example, not a graded path. Guided mode shows reference preview, stroke order, start/end flags, brush size/color, tolerance preset, coverage and minimum accuracy. Main section has a compact percentage slider with numeric entry, not separate edit forms for each stroke. Source §29 recommends default 90% coverage, 80% accuracy, normal tolerance, 8px round brush. These are adjustable starting values, not universal standards. Use controls to show why a configuration is invalid and offer explicit corrective action. Switching mode preserves inactive settings if the schema supports a dormant draft; otherwise confirm loss, never silently discard a complex guide. Inactive settings must not affect free-mode validation. Use shared `ContextualInspector`, `PropertySection`, `PropertyRow`, `CanvasPicker`, `ThumbnailPicker`, `IconGroup`, `ColorSwatch`, `ActionCard`, `AddActionMenu`, `TimingControl` and keyboard-friendly primitives from 05/09. Avoid placing the whole inspector in a modal.

## 5. Drawing Area and coordinate system

Source §5: Full Canvas, Custom Area or Existing Shape; Restrict to Area or Unrestricted Canvas; transparent, color or existing-object background; ink above or below guide; mouse/touch/stylus; Clip Drawing or Stop Drawing Outside. Reuse object design position, size, border, background and corner radius. The baseline `regionObjectId` points to a scene instance. Represent Full Canvas with an explicit region or a migrated region-source union, not magic ID. Custom area uses a rectangular region object; shape region uses validated closed geometry, with explicit fill rule and transform. Reject missing, zero-area, singular or invalid regions before publish. Transparent drawing region still receives input when active; do not equate transparency with input eligibility.

Proposed coordinate contract: compile the region and reference guide into one immutable logical exercise space. In the baseline, use scene logical coordinates, consistent with 03 and original source; when using region-local storage internally, define a reversible transform to the same logical metric and retain the frame for the activation. Pointer screen CSS coordinates → inverse viewport/camera → scene logical coordinates → exercise local coordinates if necessary. Keep a consistent unit for brush width, path tolerance, endpoints and clipping; convert to scene logical length before comparisons. The baseline field `tolerancePx` means logical scene pixels, not device or screen pixels. Device pixel ratio affects raster backing resolution only. Zoom/pan/resizing does not change the score of the same logical trace. Nonuniform scaling needs correct metric conversion; use scene-space distances rather than pretending a nonuniform transform is scalar. Freeze exercise frame while an active stroke is captured; if the region is animated, support a tested transform mapping or warn/block incompatible concurrent geometry animation. Proposed baseline restricts moving/rotating/scaling the grading region during active guided input. The scene clock may pause but event motion may still run; do not let unrelated effects mutate the geometry contract.

Clip visual ink to the configured region. For restricted grading, never silently discard outside-path length to improve accuracy: retain raw attempted length, inside-area flags and clipped rendering separately. Clip mode splits visible fragments at the boundary, does not connect across outside intervals. Stop mode ends the current gesture at the boundary with explicit incomplete status, never creates a synthetic completed stroke. Pointer release outside canvas, cancellation and resizing must not award correctness. Unrestricted canvas is intentionally bounded to the logical scene; it is not infinite input. For shape regions, use the shared geometry adapter and test holes. Background is presentation, not a fill operation on the authored object.

## 6. Reference authoring and appearance

Source §6 provides Draw Path, Select Existing Path, Import SVG and Template Library. Draw Path uses existing Pen/Brush authoring tools; convert freehand sample input to supported centerline segments with an explicit simplification tolerance and preview. Existing Path selection must identify an actual path node, not a whole mixed artwork without disambiguation. Import SVG through the safe vector import pipeline from 13; flatten supported transforms into exercise coordinates and show a preview. Never execute imported scripts, event attributes or external requests. Closed outlines may be intentionally selected for shape tracing; for handwriting, warn that a filled glyph outline differs from centerline handwriting strokes. PNG/JPG are visual guides; manual authoring over them is supported, automatic raster-to-centerline conversion is not assumed. Template Library includes editable vetted geometry, stable IDs and source metadata.

Proposed baseline snapshot geometry into `referenceStrokes` when assigning an artwork path. Retain optional source metadata for provenance, not a live dependency. Replacing a guide is an explicit transaction showing affected stroke rules, progress displays and event targets. A library edit must not unexpectedly change existing lesson answers. If a future linked-reference feature is added, it needs revision validation, dependency checks and explicit update confirmation. Keep stable `StrokeId` and `PathSegment` IDs when editing surviving geometry. Duplicate activity creates new stroke identities and remaps internal rule targets. Path nodes in an exercise are not separate V-track clips. Deleting a guide checks references and prevents orphaned stroke-specific rules.

Appearance: editable name, Always / Active Stroke / Hidden visibility, Solid / Dashed / Dotted / Faded line style, reference color, opacity 0–100%, positive logical width, direction indicators, start/end markers, guide numbering. Arrow Guide is a visual preset (direction indicators + line appearance), not a new geometry type. Faded is a style preset combining opacity and line style; define it consistently. Display changes never change validation. Hidden guide is valid for memory exercises only with clear instructions and preview diagnostics; author can always see guide in edit view. Do not reveal hidden guide or correct stroke order accidentally via published accessibility labels. Reference overlay and tolerance corridor must be excluded from learner ink export; creator preview can toggle them. Use contrast-safe defaults and optional labels rather than relying on color. Source proposes stroke visibility based on active stroke; in Any Order mode, define whether all eligible strokes remain visible or the chosen stroke is highlighted. Prefer all eligible until a stroke is selected.

## 7. Stroke order, direction and endpoints

Source §7–8: Strict Order, Any Order, Single Stroke; Forward / Reverse / Either; show numbers, highlight active stroke, require continuous stroke, allow resume incomplete, wrong stroke Ignore / Feedback / Retry, lock completed stroke. Start and end point controls include marker style (circle/number/custom icon for start; circle/flag/custom icon for end), color, size, visibility, strict/normal/flexible tolerance, Require Start/End and Finish Stroke On Release / On Reaching Endpoint. Reverse Direction command swaps endpoints and reverses geometric path traversal consistently, including cubic control points; it is not just changing an arrow icon. A selected point on path should be represented by a stable path segment and parametric location or normalized arc-length fraction, with explicit migration if geometry is replaced. The baseline `start?: Point; end?: Point` must be on the path within a documented snap tolerance; arbitrary detached marker positions are invalid. Use authored stroke ordering rather than sorting by x/y or inferring language convention. Strict mode selects first unfinished stroke. Any Order mode chooses one eligible stroke from start proximity and direction-compatible geometry with stable deterministic tie-break; ambiguous overlaps may require explicit learner selection. No simultaneous credit for every crossing stroke.

Continuous stroke means one accepted gesture (pointer down to up); resume incomplete must be disabled or explained when continuity is required. Noncontinuous mode may accumulate valid fragments associated with the same stroke and must validate aggregate coverage with explicit continuity gaps, start/end and progress rules. Proposed baseline supports one gesture per committed reference stroke; resumable fragments are an extension. Start tolerance checks actual start sample, end tolerance checks actual final sample or explicit endpoint checkpoint. A loop with coincident endpoints needs enough ordered arc-length progress and coverage; a tap at the endpoint never passes. Either direction chooses orientation from the start/progress evidence and then keeps that orientation stable for the gesture. Reversal noise can be tolerated under a configurable small backtracking budget; major backwards traversal fails if direction enforced. Finishing on reaching endpoint is only a candidate checkpoint: coverage, accuracy and order must pass, otherwise remain active or give clear retry feedback. No auto-commit again on subsequent pointerup.

## 8. Brush, color and student tools

Source §9–10: size slider/presets 3/5/8/12/20 logical px, Round/Square, opacity, allow change size, pressure where supported, smoothing Off/Normal/High; color Fixed/Palette/Any, default color, palette editing, optional recent colors. Default guided brush 8px round, 100% opacity, fixed color #8B7CF6, normal smoothing. For free drawing allow palette, size and optional shapes. Width is a rendering attribute and never enlarges the mathematical grading corridor. Color is presentation unless a separately authored learning rule explicitly evaluates it. Brush color selection changes future strokes; do not recolor all existing ink implicitly. Store each stroke's brush snapshot so undo and replay preserve its appearance. Pressure affects rendering only in baseline, with predictable fallback when absent; do not require a stylus. Smooth rendering separately from raw/normalized grading trajectory, preserving endpoints and not smoothing a wrong path into a passing one. Bound smoothing error and document if geometry used for grading is simplified.

Source §13–14: eraser toggle, Whole Stroke/Partial, size, allow erase completed, Undo/Redo, Clear All, optional confirmation. Toolbar Minimal Tracing, Drawing Toolbar, Brush Palette, No Toolbar; visibility, left/right/top/bottom/custom position, horizontal/vertical, tool size, color and size controls; use existing design style. Generate toolbar from available controls. Ensure Finish Drawing and required hint/continue controls remain accessible even when toolbar hidden. Student drawing history is bounded and independent of editor command history. Whole eraser removes a selected editable ink record. Partial eraser cuts geometric segments at intersections with eraser sweep, creates fragments with stable provenance, recomputes metrics, and invalidates a continuity pass if required. It is an extension, not a raster-only mask that leaves validation unchanged. Erasing reference geometry is impossible. Locked validated strokes cannot be erased, including through Clear All/Undo unless the explicit reset policy permits it. Define whether erase on a completed activity is allowed; baseline completion is terminal, so editing requires explicit retry/new activation. Undo/Redo/Clear never roll back project-global rewards implicitly. New edits clear redo branch. Clear All is one transaction and respects locked strokes; explicit reset may clear all student ink after confirmation. Show user-facing explanation if only unlocked ink can be removed.

## 9. Tolerance, coverage and accuracy

The source proposes Strict = 6, Normal = 12, Easy = 22 logical pixels, plus Custom; corridor visibility, outside-path Allow/Warn/Reject, independent start and end tolerance. Apply these presets to a reference-sized canvas and expose the actual logical distance. For differently sized templates, scale the preset explicitly at authoring time, store the resolved number and preview the corridor. Never dynamically widen it based on zoom or brush size. Proposed default is Normal, 90% coverage, minimum accuracy 80%; allow coverage 50–100% or explicitly validated custom range, minimum accuracy optional, thresholds stored as fractions [0,1]. Do not round metrics before comparing them to thresholds; display rounded values separately. Show the teacher that a short accurate line can be 100% accurate but only 20% covered. A long scribble may cover 100% yet fail accuracy or direction. The source distinguishes path coverage, tracing accuracy, stroke completion, stroke order and direction; keep them independent.

### Mathematical specification (proposed algorithm implementing source §26)

Flatten each supported reference curve into a polyline using bounded geometric approximation, preserving path identity and ordered arc length. Reject empty, nonfinite or zero-length reference strokes. Compile nonzero line segments, cumulative arc lengths and regularly spaced interval samples (including endpoints). Use adaptive subdivision and an explicit accuracy budget; proposed flatness <= min(0.5 logical px, tolerance/8), sample spacing <= min(2 logical px, tolerance/4). Do not exceed resource limits silently; warn the creator to simplify overly complex geometry. Cache by guide revision, logical transform and metric settings. Reference samples represent arc-length intervals, not equal numbers of original vector nodes. Spatial index segments by bounding box expanded by tolerance; use exact point-to-segment distance for candidates, not only vertex distances.

Given a learner polyline, resample by distance, not pointer frequency or elapsed time. For each reference interval, test whether the associated learner trace passes within tolerance; accumulate covered interval length once using bitsets or merged arc-length intervals. Calculate per-reference coverage as covered unique length / reference length. Overall coverage is length-weighted across required reference strokes. An optional required stroke subset needs explicit IDs and must not secretly weight excluded guides. Repeated tracing of one interval does not increase the numerator beyond that interval's length. At intersections, only the associated eligible reference stroke receives credit. When no valid association exists, count the attempted ink as outside for the applicable validation scope. Never mark both diagonals complete because they cross at the top of A.

For accuracy, partition each learner line segment into arc-length intervals, compute what portion is inside the tolerance corridor of its assigned reference, and divide total inside length by total attempted length. Use segment clipping or adaptive subdivision with a documented error bound; midpoint approximation is acceptable only within the specified tolerance budget, and ambiguous threshold cases need refinement. Disconnected fragments are not joined. Include rejected/outside samples in that attempt's denominator; a later accepted retry may replace that attempt's ink per configured policy. A zero-length tap has zero coverage and no defined accuracy; report not ready rather than 100%. Overall retained-ink accuracy and last-attempt accuracy are different metrics; define displayed metric and use the validated snapshot for rewards. Erasure can change retained-ink accuracy, not retroactively rewrite an already issued validation result or reward.

Direction: map resampled learner points to candidate arc-length positions along the associated reference. Resolve near crossings using prior progress, continuity and stable tie-break. For closed paths unwrap progress through the seam. Measure forward progress and cumulative backtracking separately; when direction enforced require positive net progress and configured max backward travel (proposed starting budget 10% of reference length, plus a small jitter allowance per gesture, not per sample). Enforce ordered dot visitation separately for Connect the Dots; proximity to a later point is not credit for skipped intermediate points. For start/end checks compare actual first/last sample to marker locations using configured radii. Reaching an endpoint alone never passes. Order is checked against the eligible stroke set at gesture start and revalidated at commit. Strict mode advances only when required current stroke passes; Any Order mode permits independent eligible strokes. Continuous mode requires one gesture, resumable mode retains fragments only under explicit settings. Require all enabled constraints, not a weighted average that can compensate for a failed mandatory condition.

```
compileReference(config, logicalFrame) -> immutable reference index
beginGesture(pointer, frame, tool, activation) -> transient capture
sampleGesture(points) -> render preview + provisional metrics
commitGesture(capture) -> semantic strokeCommitted command
validateStroke(referenceIndex, rawStroke, previousState, policy) -> result
reduce(result) -> new ink + metrics + lifecycle transition
emit semantic events -> shared rule dispatcher -> action engine
```

Example: reference length 200, unique covered length 150, learner attempted length 180, in-zone length 171. Coverage = 75%, accuracy = 95%. With 90% coverage and 80% accuracy the attempt is incomplete despite good accuracy. If retracing the same 150 units twice, coverage remains 75%. If covering 190 units while drawing an extra 100 outside, coverage can be 95% but accuracy only about 65.5% (190/290); this fails the 80% minimum. Treat thresholds as inclusive. Numeric comparison uses consistent floating-point tolerance justified by sampling error, not a large arbitrary epsilon.

## 10. Capture, rendering and input arbitration

Use Pointer Events through shared scene input arbitration, including mouse, touch and stylus. On active drawable region pointerdown, verify phase, region eligibility, selected tool, primary pointer and current activation token. Capture the pointer and freeze the logical transform for that gesture. Prevent page scrolling only over the active drawable surface; do not disable zoom/scroll across the app. Handle coalesced events if supported, sort by monotonic timestamps and discard duplicate samples. Use a single active drawing pointer in baseline; a second finger must not silently add ink or accidentally start camera pan. Provide explicit cancellation or separate pan control. Pointer movement updates transient buffers and render preview at animation-frame cadence; never call persistence or the shared event dispatcher for every raw sample. Capture up commits one semantic command with a unique gesture ID, including brush snapshot and raw sample sequence. Pointercancel, lost pointer capture, navigation, scene exit, reset, activity deactivation and visibility loss cancel safely, clean temporary buffers and release capture. An incomplete gesture is not a successful grading submission. Define if visible unfinished ink remains as draft; baseline discards cancelled draft, without losing previously committed ink.

Use SVG for editable reference geometry and small lesson guides. Student ink renderer may be SVG paths for small exercises or Canvas for larger ink layers, with same geometric stroke data. Drawing preview should remain responsive at normal pointer rate. Canvas backing pixels are not source-of-truth. Re-render from immutable ink records on resize, undo or device pixel ratio change. Do not infer path correctness from canvas pixels. Separate guide, tolerance, ink, markers, feedback and hit layers; grade by geometry independent of rendering order. The runtime stage can use existing scene renderer adapters; UI overlays must share camera transforms. Smoothing/pressure are renderer concerns, not grading inputs unless explicit future rule. Draw behind or above reference according to authored display setting; toolbars and buttons remain above both. Never intercept other activity input outside the owned drawing region. If overlapping active activities both claim same pointer, shared 22 arbitration decides one owner; reject blocking conflicts at compile time where possible.

## 11. Outside path and live guidance

Allow retains off-guide ink with measured accuracy; Warn gives gentle visual guidance without repeatedly emitting errors; Reject marks the committed stroke invalid under configured off-path criteria. Source recommends Warn and a once-per-stroke or debounced warning. Proposed precise semantics: Reject means any sustained out-of-corridor segment above configured tolerance-error budget fails the stroke; it does not silently erase outside samples before measuring. Expose policy in advanced inspector; otherwise use normal accuracy threshold. Warn triggers at transition into an outside interval exceeding a short logical distance threshold (proposed 2 logical px), then coalesces further movement; optional debounced feedback with minimum interval (proposed 750ms). Do not award attempts or play sound on each point. Preview progress while drawing is provisional. For incorrect stroke, Keep or Clear incorrect ink; Preserve Correct Strokes toggle. Correct stroke highlights are feedback overlays, not changes to path geometry. If clear wrong ink, use failed attempt's metrics for event payload before removing its visible records. Keep wrong ink clearly distinguished; define whether it contributes to final submission metrics (proposed yes if retained within current submission). Retry can keep passed strokes or clear all; never modify the reference. Disable new input during required feedback unless an explicit nonblocking policy is enabled and safe. Error text should guide: “Follow the dotted line” or “Start at the numbered point,” not shame the child.

## 12. Validation, completion and attempts

Source §16: While Drawing updates progress and guidance; On Stroke End validates completed gesture (recommended guided default); On Submit validates whole drawing; Automatic Completion is a completion trigger, not a separate grading algorithm; Ungraded for free drawing. Preserve these distinctions in the inspector. Use shared 22 submission gate. In On Stroke End mode, a committed eligible stroke that reaches validation checkpoint counts one grading attempt; an ignored duplicate gesture, cancelled pointer or eraser operation does not. Final automatic completion checks retained metrics and configured rules, but does not count a second grading attempt for the same stroke. In On Submit mode, record provisional strokes and local guide hints without emitting authoritative Correct/Incorrect or score rewards; evaluate once on accepted submit. Strict order in deferred mode uses provisional eligibility and stored sequence evidence; final validation rejects invalid order, not silently revealing the answer through locks. Optional explicit incremental assessment is a separate configuration. Free drawing uses Finish Drawing, ungraded outcome, no required coverage/accuracy/order. A teacher may require a nonempty drawing if explicitly configured; do not label blank creative drawing “incorrect” without a stated rule.

Completion requires threshold checks plus all enabled stroke/start/end/order/direction constraints. Required every stroke defaults on for handwriting. If off, global coverage alone may permit some strokes unfinished only when other configured rules are satisfiable; show preview and warnings. For multiple strokes, overall coverage threshold and per-stroke pass threshold must be clear: proposed default each required stroke must meet same thresholds; global metric is additional summary, not substitute. Finish button supports explicit submit; Automatic completion checks after accepted validation only, never mid-pointer move. During feedback, release capture and disable input. After completion wait for required actions according to shared feedback barrier, then Resume Scene / Next Scene / Go to Scene via canonical navigation rule. Do not create a second navigation system. Attempt limit unlimited by default, custom positive integer; exhaustion must offer explicit continue, retry/reset or alternative rather than trapping blocking lesson. Retry policy current stroke or all strokes, preserve correct where allowed. A reset clears local drawing state and cancels stale async work; project-scoped Score remains unless creator explicitly changes it. Completion latch is terminal for an activation: erasing after completion needs a new activation or explicit supported reopening policy, never silently rerun rewards.

## 13. Interaction States and dynamic action targets

Source §17–18: Before, Drawing, Stroke Correct, Outside Path, Wrong Order, Wrong Direction, Hint, Completed; include Incorrect Stroke fallback and Erased for free drawing when relevant. Filter states by mode and enabled rules. Reuse bottom strip, selecting state previews illustrative canvas overlay without mutating runtime or awarding points. Each card references canonical rule IDs, not copied action arrays. Wrong Order/Direction appear only when those checks enabled. Source examples: Before Play Voice “Trace the letter A” and Highlight first starting point; Drawing Highlight active reference, Play pencil sound and Show direction guide; Correct Stroke highlight green, score +5, correct sound, hen happy; Incorrect Stroke highlight expected reference, Play Voice, show marker and retry current stroke; Completed hen dance, Stars +1, celebration, trophy, resume. These are optional templates, not mandatory actions on every exercise. Pencil sound can be a single gesture-scoped audio action, stopped on up/cancel; never spawn one audio node per point.

Hint: source proposes Demonstrate Stroke. Implement as read-only guide animation following reference arc length with arrow or temporary highlight, timed using shared action scheduling and feedback clock. It must not create learner ink, advance actual coverage, award points, consume a grading attempt or lock input indefinitely. If not yet supported by action registry, use existing Highlight/Show/Play Voice; label Demonstrate Stroke as extension, not enabled placeholder. Cancel on navigation, reset, gesture start if configured or activity disposal. Provide accessible explanation or alternative exercise for learners unable to trace.

| Dynamic target (source) | Semantics and allowed operation |
|---|---|
| Active Stroke | Reference guide selected by active eligibility; highlight/show/hide overlay |
| Last Drawn Stroke | Latest committed learner ink; compatible appearance feedback only |
| Completed Strokes | Snapshot of validated reference IDs; highlight guide overlay |
| Remaining Strokes | Snapshot of unfinished required reference IDs |
| Current Start/End Point | Guide marker; highlight, show, temporary appearance |
| Reference Path | Entire guide; safe presentation changes only |
| Drawing Area | Existing region object; existing compatible object actions subject to grading-frame lock |
| Drawing Progress | Bound display object; style feedback, not write derived count |
| Another Object | Standard scene object action target |

Generated geometry does not have authored ObjectId; extend target discriminant with typed activity-relative references and capability metadata. Resolve at event execution against immutable payload and activation token. Do not manufacture IDs that appear in scene entity maps. Motion of guide or learner ink during grading would invalidate geometric comparison; restrict to safe presentation overlays unless a supported transformation explicitly moves exercise and metrics together. Empty target sets settle as documented no-op diagnostic, not crash. Score changes are Data Actions targeting real variables, not generated strokes. Add Action categories and inspector reuse 16.

## 14. Data, scoring and event integration

Source §19 built-in data: Drawing Active, Active Stroke, Total Reference Strokes, Completed Stroke Count, Remaining Stroke Count, Path Coverage, Tracing Accuracy, Current Stroke Valid, Stroke Order Valid, Direction Valid, Start Point Reached, End Point Reached, Outside Path Percentage, Attempt Count, Eraser Used, Activity Completed. Register typed read-only selectors with activity scope; distinguish provisional metrics (while drawing) and last validated metrics. Unknown/unavailable is null/status rather than false certainty; free mode has no tracing metrics. Outside Path Percentage = 1 - accuracy for nonzero attempted length of same measurement scope; store fraction internally and format percentage once. Remaining = required count minus passed required count. Current Stroke Valid is last committed outcome for active/last selected stroke, not a promise during capture. Bind progress via existing Dynamic Displays: percentage, progress bar, 2/3 stroke count, 92% accuracy. Use shared design properties for display positions and styles; no manually synchronized progress variable. Hidden guide or test answers should not leak via learner-visible data binding unless creator intentionally exposes them.

Example three strokes of A, each worth five points: create project Number variable Score = 0; Correct Stroke rule Modify Variable Increase 5 with execution scope once per reference stroke per activation. Stroke IDs, not sample indices or gesture IDs, identify reward entitlement. Erase/retrace same reference gives no extra default points. A completion reward can be separate once-per-activation rule. Accuracy-based reward 85% × 20 = 17 points is source example; evaluate only immutable validated accuracy snapshot after successful final submission or completion. Proposed arithmetic expression extension uses bounded typed numeric operators, no arbitrary JS/eval; if current Data Engine lacks expression support, expose a documented extension or preconfigured safe computation, not unsupported UI. Specify rounding policy (e.g. nearest integer for integer point display) explicitly. Preserve reward ledger across local retry/reset for same activation; a new lesson runtime resets as per 20. Do not derive Score from number of current ink records. Repeated undo, erasing, pointer cancellation and seek cannot produce duplicate rewards. No implicit rollback of earned Score on erasure; optional reversal needs explicit compensated transaction and policy.

Baseline semantic stroke event from 22 feeds existing validation and lifecycle triggers. Proposed specialized events (schema extension, naming to reconcile with 03/21): strokeStarted, strokeCommitted, strokeCorrect, strokeIncorrect, outsidePath, wrongStrokeOrder, wrongStrokeDirection, strokeErased, progressChanged and hintDemonstrated. Use typed payload with activityId, activationId, attemptId, gestureId, referenceStrokeId when resolved, validated metrics, result/reason and logical timestamp. `progressChanged` is a coalesced derived update not one action per point; guard loops and duplicate rewards. Correct Stroke event is once per committed validation result; reward rules additionally enforce scope. Existing Correct/Incorrect events must not double-fire reward semantics for same configured rule. On Submit can emit per-reference results in stable authored order from final validated snapshot and then activity-level outcome; record distinct event kinds to avoid accidental duplication. Queue side effects after committing state; actions read consistent snapshot, not stale React closures. Mapping may express “if validated accuracy ≥ 0.95 then show gold trophy, else show encouragement”; simple per-state actions do not require graph editing. Do not expose arbitrary code to creators.

## 15. Timeline and playback

One activity clip on I track references the canonical activity. Drawing area/reference visuals may use normal scene objects, not an independent drawing timeline. Activate at authored clip start, with Pause & Wait default; main scene clock freezes at boundary, but interaction feedback clock can run character poses, sound, highlight and guide demonstration. Child drawing duration is not appended to authored scene duration. Nonblocking mode continues scene playback only with valid active window and geometry frame; on clip end cancel gesture, settle or expire according to configured 22 policy, never submit implicitly. Ensure drawing region and any required controls remain available throughout activation. On scene pause/resume, use shared audio and animation cancellation. Preview and player use same engine; Test Interaction isolates project variables and strokes. Scrubbing is visual reconstruction only; no learner stroke synthesis, score updates, event replays or microphone actions. On navigate or exit dispose pointer captures, workers, ink buffers, gesture-scoped audio and feedback handles. Re-enter with new activation IDs and explicit scope policy. Export interactive lesson packages include authored geometry and engine; linear video cannot represent arbitrary learner drawing or branch outcomes, use declared 36 export policy and no fake recorded trace. Optional teacher-authored demonstration is not learner completion.

## 16. TypeScript data contracts and compatibility

Existing 03 baseline (do not fork it): `ReferenceStroke { id: StrokeId; segments: PathSegment[]; start?: Point; end?: Point }`, `DrawingTracingConfig { mode: 'free'|'guided'; regionObjectId: ObjectId; referenceStrokes: ReferenceStroke[]; enforceOrder: boolean; enforceDirection: boolean; tolerancePx: number; requiredCoverage: number; requiredAccuracy?: number; brush: { color: string; width: number }; eraserAllowed: boolean }`. `StudentStroke { points: { x:number; y:number; timeMs:Ms; pressure?:number }[] }`. Existing runtime variant stores `strokes`, `coverage`, `accuracy`. Use actual branded ID, action, schema and registry types from repository. Required baseline region and stroke list remain canonical; proposed fields below extend the same model, not parallel configuration. Versioned migration must preserve existing paths, brush and tolerance. Do not default a new strict direction or endpoint rule onto old exercises that did not require one. Missing optional features receive backwards-compatible resolved defaults. Imported legacy source with filled glyph contours remains explicit shape tracing unless creator replaces with centerline paths.

```ts
// Illustrative extension; names must be reconciled with actual domain types.
type StrokeDirection = 'forward' | 'reverse' | 'either';
type TraceCheckpoint = 'strokeEnd' | 'submit';
interface TraceStrokeRules {
  direction: StrokeDirection;
  requireStart: boolean;
  requireEnd: boolean;
  startRadius: number;
  endRadius: number;
  continuous: boolean;
  allowResume: boolean;
  lockAfterPass: boolean;
  finish: 'release' | 'endpoint';
}
interface TraceGuideStyle {
  visibility: 'always' | 'active' | 'hidden';
  lineStyle: 'solid' | 'dashed' | 'dotted' | 'faded';
  color: string;
  opacity: number;
  width: number;
  showArrows: boolean;
  showNumbers: boolean;
}
interface DotGuide {
  points: { id: string; position: Point; radius: number }[];
  requireContinuous: boolean;
}
interface TraceTools {
  eraserMode: 'whole' | 'partial';
  eraserWidth: number;
  eraseCompleted: boolean;
  undo: boolean;
  redo: boolean;
  clear: boolean;
  confirmClear: boolean;
}
interface TraceExtensions {
  // Existing regionObjectId and referenceStrokes remain authoritative.
  regionSource?: 'fullCanvas' | 'custom' | 'shape';
  boundary?: 'restricted' | 'canvas';
  outsideArea?: 'clip' | 'stop';
  inkLayer?: 'above' | 'below';
  guideStyle?: TraceGuideStyle;
  strokeRules?: Record<StrokeId, TraceStrokeRules>;
  dots?: DotGuide;
  brushOptions?: {
    shape: 'round' | 'square'; opacity: number;
    colorAccess: 'fixed' | 'palette' | 'any'; palette: string[];
    allowSizeChange: boolean; pressure: boolean;
    smoothing: 'off' | 'normal' | 'high';
  };
  tools?: TraceTools;
  outsidePath?: 'allow' | 'warn' | 'reject';
  checkpoint?: TraceCheckpoint;
  requireEveryStroke?: boolean;
  completionTrigger?: 'automatic' | 'finishButton';
  toolbar?: { visible: boolean; position: 'left'|'right'|'top'|'bottom'|'custom'; orientation: 'horizontal'|'vertical' };
}
interface InkRecord extends StudentStroke {
  inkId: string; gestureId: string;
  referenceStrokeId?: StrokeId;
  brushSnapshot: { color: string; width: number; opacity: number; shape: 'round'|'square' };
  fragments?: StudentStroke[];
}
interface StrokeMetric {
  referenceStrokeId: StrokeId;
  coverage: number; accuracy: number | null;
  startValid: boolean; endValid: boolean;
  directionValid: boolean; orderValid: boolean;
  continuityValid: boolean; passed: boolean;
  attemptedLength: number; coveredLength: number; insideLength: number;
}
```

For partial erasing choose one canonical representation of surviving ink segments, not both an independently editable `points` array and `fragments`. Example shape above is illustrative; production migration should use a discriminated union for continuous stroke vs fragmented stroke, with raw attempt evidence separately retained only as needed for validation. Store raw attempted geometry immutable during a single grading transaction. Derived coverage, accuracy and pass set may be cached with revision, not independent writable state. `enforceDirection` baseline remains gate; direction rule resolves forward default where enabled, either where disabled, and conflicting authored values are validation errors. `enforceOrder` gates strict vs any. Do not add duplicate top-level duration or attempt policy if shared ActivityBase already owns it. Use stable ordered referenceStrokes array for strict sequence; do not persist second sequence array with independent order. Dot mode requires discriminated guide-kind extension; don't grade both dots and stroke guide unless explicitly combined. For runtime, extend `ActivityRun` with capture phase, active reference ID, metrics by stroke, committed ink IDs, redo/undo stack, gesture dedupe ledger and validation version; keep these in session or transient input state, never author document. Shared lifecycle remains `inactive | active | validating | feedback | completed | cancelled` and derived drawing subphase (ready/drawing/erasing) is not new lifecycle engine.

## 17. Authoring commands, persistence and diagnostics

Commands are atomic, typed and undoable: createDrawingActivity, assignDrawingRegion, changeDrawingMode, addReferenceStroke, editReferenceSegments, reorderReferenceStroke, setStrokeEndpoints, reverseReferenceStroke, replaceReference, setBrush, setTolerance, setCompletionThresholds, updateDrawingTools, bindProgressDisplay. Reuse generic activity configuration command where possible. Selection and guide overlay toggles belong editor session unless author intentionally sets published visibility. Dragging a node or slider uses transient preview; commit once on release/keyboard confirmation. Cancelling editing restores previous config; never autosave intermediate invalid geometry. Reference import creates explicit snapshot and asset dependency only if used for presentation. Deletion checks references in event rules, dynamic targets, progress displays and selected region. Offer repair or block; no silent cascade deleting a lesson's other objects. Duplicating remaps new IDs and references transactionally, preserving original geometry. Project archive includes supported asset blobs, reference segments, configuration and canonical rules. Student ink is excluded from authored project save by default. Test/preview session disposed on close; no student strokes persisted unless a separate authorized learner-submission feature explicitly defines consent, retention, access and deletion. Free drawing may contain personal information; avoid recording unnecessary raw paths and avoid exposing it in debug logs. No default remote upload.

Compile checks: valid finite region and transform; valid nonzero guide lengths; supported path segment types; guide and required endpoints reachable inside allowed region; positive finite tolerance and brush width; opacity within range; valid percentage thresholds; at least one required guide for graded mode; unique IDs; direction/start/end coherence; strict sequence and continuity/resume feasibility; dot IDs/positions and reachable sequence; compatible tool flags; valid completion and resume rule; no unsupported action targets; available required role objects across activation window. A narrow region clipping required guide may make coverage impossible; estimate maximum reachable coverage conservatively, surface warning/error with repair rather than false guarantee. Check overlaps and ambiguity in Any Order mode, particularly identical strokes. Warn on excessively permissive tolerance relative to stroke separation or path scale, hidden guides without instruction, highly demanding thresholds, invalid palette and unsupported advanced feature. Never claim automatic educational suitability. Block publish for impossible or unsupported required grading features; editor may save draft with diagnostics. Provide location-specific “Select stroke” repair action and issue summary.

## 18. Implementation structure and reusable components

Adapt to existing 02/22 directories; no new top-level app. Suggested `features/activities/drawingTracing/` with authoring inspector, canvas reference editor, template registry and selectors; `engines/interaction/drawingTracing/` pure reference compiler, metric algorithms, reducer, validation and tests; shared runtime renderer adapter in `adapters/rendering/` and pointer capture in existing input layer. Keep DOM references, Path2D/SVG nodes, workers and native events out of persisted data. Use `PointerCaptureController`, `ReferencePathEditor` (reuse vector editing), `StrokeSequenceStrip`, `StrokeMarkerOverlay`, `TolerancePreview`, `DrawingRegionPicker`, `BrushControl`, `DrawingToolsSection`, `StudentDrawingToolbar`, `StudentInkLayer`, `TracingProgressDisplay`, `DrawingTracingInspector`, `DrawingActivityHandler` and existing state/action components. Registry UI definitions and pure runtime handlers remain separate so published player does not import authoring UI. React TypeScript with strict types, reusable primitives, SCSS BEM. Example classes `drawing-inspector__stroke-card--active`, `drawing-inspector__tolerance-preview`, `lesson-drawing__surface`, `lesson-drawing__toolbar`, `lesson-drawing__guide--active`, `lesson-drawing__tool--selected`. No inline static CSS; dynamic renderer coordinates/geometry allowed as previous docs. Use Zustand selectors and command transactions for authored edits, transient refs/buffers for high-rate capture, state updates at semantic checkpoints. Mock services use actual serializable configs and local persistence; do not simulate grading success. No new third-party library required solely to implement point-to-segment distance. Reuse vector geometry candidate adapters from 13; evaluate actual repository and library compatibility before installation.

## 19. Performance, accessibility and failure policies

Proposed starting safety bounds, not product commitments: up to 128 reference strokes/activity, 8192 flattened segments per reference after simplification, 16384 raw points per learner gesture, 200000 committed points per activity, 50 local history operations, bounded event log. Measure memory and responsiveness on representative low-end touch hardware before finalizing. On reaching a limit, show clear finish/retry prompt or request creator simplify; do not truncate a stroke and mark it correct. Use spatial index and incremental coverage for preview; final validation rechecks authoritative data. Offload heavy final metrics to worker where supported with cancellable request IDs, activation/generation and input revision checks; stale responses discarded. Fallback bounded synchronous calculation for small exercises; surface timeout/error as technical issue, not wrong answer. Avoid quadratic all-point comparisons and huge path DOM updates. Benchmark against actual target device; target smooth input, no guarantee without tests. Keep final metric deterministic with same geometry and policy; avoid frame-dependent integration.

Accessible editor: stroke order controls keyboard-operable, numeric endpoint alternative with logical coordinates optional, visible focus, labels and descriptions, zoom controls; colors have names. Learner toolbar keyboard accessible and labeled; touch targets spaced; avoid rapid flashing, repetitive error sounds and time pressure by default. Provide visual instructions alongside narration, optional reduced-motion feedback, adjustable tolerance, contrast and guide opacity. Tracing itself may require motor input; offer creator-configured alternative activity (e.g. select correct letter or sequence) via explicit branch, and do not claim equivalent handwriting assessment. Do not fabricate keyboard tracing equivalence. For Connect Dots, accessible ordered tap/keyboard option may be supported as explicit alternative mode with its own validation. Tamil/Unicode labels use actual fonts and shaping, fallback tested; reference geometry independent of font availability. Never evaluate handwriting by Unicode recognition or OCR unless separate supported feature specified; this module is geometric tracing only.

## 20. Fixtures and end-to-end example

Fixture A: scene logical 1280×720, region rectangle x=300 y=120 width=680 height=480, guide A three centerlines (illustrative convention): left diagonal from (480,500) to (640,180), right diagonal from (640,180) to (800,500), crossbar (552,355) to (728,355). Stable IDs `stroke-a-left`, `stroke-a-right`, `stroke-a-bar`. Strict order, forward, required start/end, normal tolerance 12, coverage .90, accuracy .80, brush 8 round purple, eraser whole, preserve correct strokes on retry, lock off by default, blocking at scene time 6000ms. Scene narrator says “Trace the letter A”; guide arrows indicate actual authored direction. Use shared I clip, V character, A narration. Add score variable 0 and per-reference reward +5 using extended scope; completion shows trophy and celebrates, then releases scene pause. On first diagonal child follows 95% with 96% accuracy and valid endpoints/order; event correct, score 5, pass 1/3. Child attempts wrong third stroke while second required; feedback without credit. Child traces second correctly; score 10. Erases first (if allowed): progress and completion recalc, score remains 10; strict sequence re-evaluates eligibility, child retraces first, no extra reward. Third passes, score 15, activity completes when all constraints met. If erasing prior passed stroke invalidates later strict-order evidence, use explicit policy: proposed preserve validated later strokes as historical correct and require missing stroke again; final current set and original validated order evidence must be valid, or require reset from erased stroke onward with clear UI. Do not silently claim both strict historical order and arbitrary editable replay; choose and test policy during implementation. For baseline strict mode recommend lock completed or reset subsequent validations on erase, while retaining reward ledger.

Fixture B: free drawing “Draw your favorite fruit,” rectangular region, palette, brush size access, whole eraser, undo/redo, Clear All, Finish Drawing. No reference or correctness label; submit ungraded, praise participation without score by default. Fixture C: circle guide closed start/end same point, require continuous loop and direction; tap at start fails, complete loop passes if thresholds met. Fixture D: intersecting cross, Any Order, explicit selected stroke when ambiguous; one diagonal trace credits only one. Fixture E: connect five ordered dots, skip dot 3 rejected, tap-based alternative clearly separate. Fixture F: Tamil template provided by teacher with authored paths, verify rendered labels and manual order; do not generate guide from glyph outline. Fixture G: partial eraser with fragmented trace, undo/redo recomputes coverage. Fixture H: path following hen to egg, region/guide frame fixed, character can celebrate after validation. Fixture I: on-submit assessment with two strokes, no correct lock or reward until submit. Fixture J: 100% coverage and 65% accuracy, fail minimum accuracy; short trace 100% accurate but 20% coverage, incomplete.

## 21. Acceptance and regression test matrix

These are required tests, not executed results. Use Vitest for geometry/reducers/validation, React Testing Library for inspector and toolbar, Playwright for integration and browser input. Use actual renderer/browser fixtures; mocked input alone cannot certify touch behavior. Assert both observable UI and canonical state, event counts and persisted snapshots.

| ID | Test | Expected |
|---|---|---|
| DT01 | Insert template | One activity + one I clip, valid IDs |
| DT02 | Switch free/guided | Correct contextual sections; no silent guide loss |
| DT03 | Select region | Existing geometry reused, role assigned atomically |
| DT04 | Full canvas | Valid explicit region, no missing object sentinel |
| DT05 | Custom shape | Closed region clipping correct including holes |
| DT06 | Invalid region | Publish blocked and actionable diagnostic |
| DT07 | Draw reference | Stable supported segments and IDs |
| DT08 | Select existing vector path | Snapshot geometry, source untouched |
| DT09 | SVG unsafe content | Sanitized/rejected, no script or external fetch |
| DT10 | Filled glyph import | Centerline warning, no inferred handwriting strokes |
| DT11 | Raster reference | Overlay authoring, no false auto-vectorization |
| DT12 | Replace reference | Dependency repair transaction, undo restores |
| DT13 | Reorder cards | Correct order persists, IDs stable |
| DT14 | Reverse curve | Geometry/endpoints/direction reverse consistently |
| DT15 | Invalid detached marker | Diagnostic or explicit snap |
| DT16 | Guide opacity/visibility | Metrics unchanged |
| DT17 | Brush width/color changes | Existing strokes retain style, correctness unchanged |
| DT18 | Pressure absent | Stable fallback stroke width |
| DT19 | Smooth rendering | Raw grading evidence unaffected |
| DT20 | Zoom 50/100/200% | Equivalent logical trace metrics |
| DT21 | DPR changes | Same metrics and crisp rendering |
| DT22 | Nonuniform transform | Correct scene-distance comparison |
| DT23 | Region animates during capture | Block or supported transform, no metric drift |
| DT24 | Pointer capture outside | Controlled clip/stop policy, no phantom completion |
| DT25 | Pointercancel/lost capture | Transient stroke cancelled, no reward |
| DT26 | Multi-touch | One owner, no duplicate ink |
| DT27 | Mouse/touch/stylus | Same committed geometry outcomes |
| DT28 | Coalesced/duplicate points | Stable dedupe and time order |
| DT29 | Zero-length tap | Not a passed stroke; accuracy not invented |
| DT30 | Perfect line | Near 100% coverage/accuracy within metric tolerance |
| DT31 | Half perfect line | High accuracy, insufficient coverage |
| DT32 | Repeated half line | Coverage not double counted |
| DT33 | Long outside scribble | Accuracy fails despite high coverage |
| DT34 | Different sample frequency | Equivalent length-weighted metrics |
| DT35 | Sparse long segment | Correct intersection/interpolation, no jump credit |
| DT36 | Disconnected fragments | No artificial connecting segment |
| DT37 | Curve flattening | Bounded error and stable endpoints |
| DT38 | Threshold equality | Inclusive pass without display rounding error |
| DT39 | Wrong start | Fails required start rule |
| DT40 | Wrong end | Fails required end rule |
| DT41 | Reaches end too soon | Coverage/direction check prevents completion |
| DT42 | Closed path tap | No loop completion |
| DT43 | Full closed loop | Unwrapped direction and coverage correct |
| DT44 | Reverse direction | Fails forward-only; accepted in Either if otherwise valid |
| DT45 | Small jitter | Respects documented direction budget |
| DT46 | Strict wrong order | No credit for later stroke |
| DT47 | Any order | Valid independent ordering accepted |
| DT48 | Intersecting strokes | Only associated stroke gets credit |
| DT49 | Ambiguous identical starts | Stable choice or explicit selection |
| DT50 | Continuous requirement | Multiple gestures cannot silently satisfy |
| DT51 | Resume extension | Fragments aggregate only under valid policy |
| DT52 | Dot sequence skip | No credit for out-of-order dot |
| DT53 | Outside Allow | Retained ink and accurate metric |
| DT54 | Outside Warn | Coalesced warning, no per-point attempts/sound |
| DT55 | Outside Reject | Fails configured rule with raw evidence retained |
| DT56 | On Stroke End | One grading checkpoint per committed gesture |
| DT57 | On Submit | No premature scoring or correct locks |
| DT58 | Free drawing finish | Ungraded, no invented accuracy |
| DT59 | Required stroke subset | Completion matches explicit rules |
| DT60 | Whole eraser | Ink removed and metrics recomputed |
| DT61 | Partial eraser | Geometric fragments and coverage recomputed |
| DT62 | Locked stroke erase | Rejected unless explicit reset policy |
| DT63 | Undo/redo | Restores ink and validation, not project score history |
| DT64 | Clear All | One local operation; reference untouched |
| DT65 | Erase/retrace | No duplicate per-reference reward |
| DT66 | Accuracy reward | .85 × 20 yields 17 once from validated snapshot |
| DT67 | Hint demonstration | No ink, count or reward mutation |
| DT68 | Dynamic targets | Resolve correct activation or safe no-op |
| DT69 | Progress display | Correct formatted fraction, no duplicated count |
| DT70 | Blocking activity | Scene clock paused; feedback clock runs |
| DT71 | Completion barrier | Resume only once after required actions |
| DT72 | Nonblocking clip end | Cancel capture, no implicit submission |
| DT73 | Seek | No scoring, stroke synthesis or action side effects |
| DT74 | Reset during worker | Stale result discarded |
| DT75 | Navigate during capture | Dispose pointer, audio and pending computation |
| DT76 | Save/reload | Authored guide preserved, no runtime ink in project |
| DT77 | Duplicate activity | New IDs, remapped internal targets |
| DT78 | Delete referenced region | Explicit repair/block, no dangling references |
| DT79 | Legacy migration | Existing thresholds and direction behavior preserved |
| DT80 | Unsupported extension | Disabled or publish diagnostic, no false success |
| DT81 | Resource limit | Explicit technical handling, not incorrect-answer grading |
| DT82 | Accessibility | Keyboard authoring/toolbar, contrast and alternative branch |
| DT83 | Tamil template | Verified labels, authored paths independent of glyph outline |
| DT84 | Preview/player parity | Same trace data and rules produce same result |

## 22. Delivery phases and definition of done

Phase 1: repository audit, identify current activity registry, scene coordinate adapter, persistence and timeline integration. Write tests against existing contracts before schema changes. Phase 2: implement baseline free/guided configuration, validated reference snapshot authoring and visual-first inspector. Phase 3: pure reference compiler, capture adapter, distance-weighted metrics, order/direction/endpoints and deterministic reducer, with mathematical tests before UI wiring. Phase 4: student ink layer, brush, whole eraser, history and native input; test mouse/touch/resize. Phase 5: shared lifecycle/feedback/action/data integration, completion barriers and duplicate reward protection; test save/reload, navigation and seek. Phase 6: explicitly migrate advanced features (dot sequence, partial eraser, resumable strokes, advanced guide style, per-stroke rules and targets, specialized events, demonstration action) only when implementation and tests are complete. Phase 7: accessibility, performance, export compatibility and end-to-end fixtures. Do not mark later phases complete based on visual mockups.

Definition of done: creator can build all supported template configurations visually in approved Scene workspace; baseline exercises genuinely run in Test/Preview/player; metric results are deterministic and independent of viewport, brush thickness and sample rate; authored state remains isolated; unsupported extensions are gated; no dangling references or stale async effects; real local persistence and undo work; shared event, score and timeline behavior verified; all applicable tests pass on supported browser/device targets. Record actual test evidence, limitations and remaining extensions in implementation notes. This document provides engineering requirements, not evidence of completed application code.
