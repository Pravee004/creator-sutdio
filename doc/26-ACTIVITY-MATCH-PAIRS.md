# Canopy Studio — 26. Match the Pairs Activity

**Status:** implementation specification, not implemented software. Primary source: `Pasted markdown (10).md`, *Match the Pairs Activity — Activity-Specific Properties & Visual Editing Architecture*, sections 1–29. Dependencies: 03 Data Models, 04 Persistence, 05 Design System, 07 Scene Mode, 09 Properties, 11 Canvas, 15 Timeline, 16 Action Engine, 20 Data, 21 Mapping, 22 Interaction Engine. This document preserves source requirements, adapts the workspace to the approved left-side layout, and labels proposed engineering policies and schema extensions. Audit the actual repository before migration.

## 1. Objective and architecture

Allow teachers to visually connect related items without code or lengthy configuration forms. The learner connects Dog to Kennel, Bird to Nest and Fish to Water. Unlike Drag & Drop, objects remain at their authored positions (or runtime shuffled slots); only connection overlays change. The answer key is not artwork. Creator-only dotted guides never appear in normal playback. One activity handler supports all matching templates. Use the common lifecycle, typed input, action registry, dispatcher, conditions, Data Engine and playback barrier. No new mode, no independent graph database, no permanent right inspector. Use React, TypeScript, SCSS/BEM and reusable controls; mock services and IndexedDB per 01/04. Dynamic SVG geometry is the established exception to no inline application CSS. A working implementation must be usable after reload and in both preview and lesson player.

## 2. Eight templates from the source

| Template | Source | Target | Example |
|---|---|---|---|
| Image to Image | Animal image | Home image | Bird → Nest |
| Image to Text | Fruit image | Fruit name | Apple → Apple |
| Text to Text | Word | Related word | Hot → Cold |
| Question to Answer | Math question | Answer | 2 + 3 → 5 |
| Number to Quantity | Number | Group of objects | 3 → Three apples |
| Shape Matching | Colored shape | Outline | Triangle → Triangle outline |
| Audio to Image | Audio playback card | Image | Bark → Dog |
| Category Matching | Individual item | Category | Apple and grapes → Fruits |

Templates initialize ordinary canonical configuration. No separate validators or database types. Default one-to-one capacities; category template proposes unlimited or explicitly limited target capacity. Audio cards reference playable assets; no automatic recognition of animal sound or shape. Correctness is creator-authored. An audio preview is not a matching gesture. Provide separate play and connect affordances and accessible names. Template switching after authoring must preview changes and ask before discarding role assignments.

## 3. Approved workspace and setup

```text
┌────────────────── Canopy Studio ─────────── Scene | Design ──────────┐
│ Rail │ Properties / Match Pairs │ Canvas                             │
│      │ Sources [Dog][Bird][Fish]│  Dog  ············· Kennel         │
│      │ Targets [Home][Nest][Sea]│  Bird ············· Nest           │
│      │ Assign pairs on canvas  │  Fish ············· Water          │
│      │ Line [—][⌒][┐]          │  Creator guides only               │
│      │ Color ● Thickness 3px   │  [Test Interaction]                │
│      │ Shuffle  ○ Remove ✓     ├─────────────────────────────────────┤
│      │ Lock correct ✓          │ Before | Connecting | Correct Pair │
│      │ Instant / On Submit     │ Wrong Pair | Hint | Completed       │
│      │ Required: All           ├─────────────────────────────────────┤
│      │ Advanced ▸              │ V1 Objects | I1 Matching | A1 Voice│
└──────────────────────────────────────────────────────────────────────┘
```

Step 1: select Match the Pairs in Activities and choose a template or empty setup. Select source objects directly on canvas or accessible layer list. Show source badges and a small role toolbar. Step 2: select targets. Show target badges. Step 3: choose source then target to toggle correct pairs; dotted connectors are derived editor guides. Selected source highlights its assigned targets. Clicking an existing guide selects its relationship for removal or pair-specific actions. Multiple connections supported after explicit capacity configuration. The role picker never silently changes existing object positions. Provide Next, Back, Escape and accessible keyboard equivalents. Confirm creates the activity and I-track clip in one undoable command. Cancel discards draft. Remove role is distinct from deleting the scene object. Use stable IDs even with identical names and artwork. For groups, the selected group is the role endpoint, not all descendants automatically. Show warnings for unassigned required items, missing roles or impossible capacities; intentionally optional distractors are allowed with explicit grading policy.

Left rail remains Scenes, Layers, Assets, Activities, Data, Properties, Mapping. Use one resizable contextual panel (default 320px, 280–420 range), no permanent right panel, bottom timeline and contextual Interaction States strip. Design Mode edits artwork only. Switch to Properties when selecting activity or role. A breadcrumb returns from endpoint or pair inspector to activity summary. Test Interaction uses an isolated runtime and exits before authored edits. Mapping is optional for advanced events, not a prerequisite for correct pair assignment.

## 4. Visual-first activity inspector

Theme #14141C workspace, #1C1C26 panel, #242430 elevated, #343440 borders, #8B7CF6 accent, #B6A5FF selected, #F2F2F5 text, #9B9BAA secondary. Inter 12–13px labels, 13–14px section headers, 28–32px controls, 4/8/12/16 spacing. Target desktop 1920×1080 or 2560×1600, minimum 1024 width. Use cards, thumbnail chips, compact toggles, color swatches, icon presets, scrub-able numbers and expandable sections. A numeric field is permitted where precise entry matters. No giant setup form.

| Section | Primary control | Notes |
|---|---|---|
| Source Items | Thumbnail cards, + pick | Count and warnings |
| Target Items | Thumbnail cards, + pick | Capacity summary |
| Correct Pair Mapping | Assign on Canvas | Selected source focus |
| Connection Style | Straight / Curved / Elbow cards | Preview actual style |
| Color | Swatch and picker | State colors in advanced |
| Thickness | Slider + number | Logical pixels |
| Matching Behaviour | Shuffle, Remove, Lock toggles | Reveal dependent controls only |
| Validation | Instant / On Submit | Submit control only if needed |
| Completion | All / Custom Count / Specific Pairs | Progress preview |
| Feedback | State strip, + Add Action | Shared picker |
| Advanced | Collapsed | Ports, capacities, layout, timing, removal |

Show mixed values for multi-select. Edits apply through commands, never directly mutate model. Section expand, selected node and zoom belong to editor session. Show actionable validation message beside affected control. Use compact inline summaries, e.g. `3 sources · 3 targets · 3 pairs`; no unnecessary duplicate counts. Source and target roles must be keyboard navigable. Use visible focus, meaningful accessible names for icons and no color-only status.

## 5. Source and target properties

Source role: existing scene object, valid targets (one or many), port Auto/Left/Right/Top/Bottom/Custom, maximum connections One/Multiple, Required Item on/off, Enable Connection on/off, optional source actions and Remove from Activity. Target role: existing scene object, accepted sources derived from the same correct pair relation, capacity Single/Limited/Unlimited, port, target highlight, enable, capacity reached Reject/Replace unlocked connection, target actions. Never store a second reverse mapping. Ordinary position, size, fill, text and appearance use existing design properties. Source floating toolbar: Source, Assign Targets, Port, Add Action, More. Target toolbar: Target, Accepted Sources, Port, Add Action, More. Pair toolbar: pair summary, required/alternative configuration where applicable, Add Action, Remove. Role-level settings are activity-local and do not modify shared assets. Proposed default: required source true, one outgoing edge, one incoming edge, Auto port, enabled true, reject at capacity. Multi-select can change port/capacity but not silently overwrite mappings.

## 6. Correct relationships, capacities and feasibility

| Relationship | Example | Source capacity | Target capacity |
|---|---|---|---|
| One to One | Dog → Kennel | 1 | 1 |
| Many to One | Apple, grapes → Fruits | 1 each | ≥2 |
| One to Many | Bird → Wings, Feathers | ≥2 | Configurable |
| Many to Many | Foods → Nutrient categories | Configurable | Configurable |

Cardinality is derived from authored edges; a separate relationship dropdown is unnecessary. Distinguish capacity (maximum allowed connections, whether correct or not) from academic validity (membership in correctPairs) and completion (which requirements are satisfied). A wrong connection may occupy a slot during deferred assessment, but cannot earn correctness. Unique source-target pair is mandatory; duplicate pair gestures are no-op. Match Any means one of the eligible targets satisfies a source. Match All means all assigned targets must be connected. Custom required connections means at least k distinct valid targets for that source. Required sources must have satisfiable demand. Optional sources may contribute progress only according to explicit completion policy.

Proposed precise semantics: required pair obligations can be explicit pair IDs or per-source quotas; for All mode, each required source contributes 1 for Any, degree for All, k for Custom. For a source with quota k, credit min(k, number of validated valid edges). Extra valid edges never substitute for an unmet obligation of another required source in All mode. Custom Count mode counts distinct validated correct edges within configured eligible set; Specific Pairs mode requires every selected exact edge. For graded final validation, default require no remaining incorrect provisional edges, unless creator explicitly supports partial outcome. Progress cannot exceed denominator. The baseline requiredPairs numeric field alone cannot encode Any/All obligations: migrate explicitly and retain legacy distinct-edge count semantics when opening old projects. Do not silently reinterpret them.

Feasibility: construct a bipartite flow network with source quotas and target capacities. Check required explicit edges first (reserve capacity and remove duplicate requirements), then satisfy residual source demands. Unlimited is bounded by number of eligible opposite endpoints for feasibility. Each valid edge capacity 1; source max and target max are independent; if max flow cannot meet total demands, report conflicts with relevant role names. For Custom Count compute maximum possible correct edges under capacities. A feasible answer key may still allow a learner to make a locally correct choice that blocks remaining obligations; show diagnostic and require a recovery policy (allow removing correct links, alternative reassignment or prevent incompatible lock). Proposed baseline authoring warning for Match Any with shared limited capacity and lock correct. Do not silently alter academic mappings.

## 7. Connection method and pointer lifecycle

Source requirements: Draw Line / Tap Items / Both; Source to Target / Both directions; start from port or entire object. Proposed default Both, canonical source→target orientation, whole object usable with expanded port. In edit mode ordinary pointer movement edits objects; only mapping tool creates correct guides. In Test or Player, no authored transforms are changed. On pointer down check enabled role, active activity, visible and eligible endpoint, correct session generation. Capture pointer only for draw method; create temporary line following logical canvas pointer. Pointer move updates overlay, not project or semantic events. On release resolve target through renderer hit test; valid candidate produces one semantic connect command. Invalid outside release cancels preview and does not count as grading attempt by default. pointercancel/lost capture, Escape, route change or activity cancellation clear provisional gesture. For reverse direction canonicalize endpoints before pair lookup. Reject same-role, self, foreign-scene and stale targets. Tap-to-connect selects source, shows selection, tap target commits; tap selected source cancels; tapping another source switches. Reverse allowed only when configured. Do not double-submit pointerup and synthetic click. Keyboard select endpoint then navigate or Tab to counterpart and Enter/Space; Escape cancels. Screen reader announces selection and connection result; provide a connection list with removable entries. Child-facing controls must be distinct from editor guides.

## 8. Line appearance and rendering

Source catalog: Straight, Curved, Elbow; Solid, Dashed, Dotted; thickness, opacity, endpoint None/Circle/Arrow, line cap Round/Square, curve Automatic/Custom, layer Behind items/Above items, animation Instant/Draw line/Fade. Base 3px proposed default within adjustable 1–12 logical px; opacity 0–100%. Use separate state palette: Connecting #8B7CF6, Connected #80B6EC, Correct #439C73, Incorrect #C66B67, Locked #439C73. Override palette optional, add lock/check/error icons and accessible status; avoid relying on color. Deferred mode shows neutral connected state even if pair is wrong. Preview uses sample endpoints, no answer reveal.

Renderer: overlay path derived from endpoint world coordinates every visual frame when moving targets; not persisted as artwork. Convert local normalized port through current object matrix including rotation, scale and flip. Auto selects side facing opposite endpoint using transformed bounds/center; proposed deterministic tie-break horizontal first, no random switching. For custom port store normalized local coordinates, validate finite and bounded. Straight M/L; curved cubic Bezier with control points extending outward port normals, configurable curvature; elbow orthogonal polyline with deterministic midpoint and optional rounded corners. Line animation uses path-length fraction or opacity against feedback clock, not per-frame mutation. A line follows current endpoints while animation runs. Multiple lines may share port or distribute deterministically across edge, sorted by stable connection identity. Distinguish line selection hit corridor from visible thickness; allow accessible remove button even when line is behind objects. Overlap resolution should prioritize nearest path, then stable ordering, or open chooser. Proposed expanded touch area 44 CSS pixels minimum where practical; zoom-aware transform of hit test. Never intercept unrelated artwork pointer events. Do not rely on DOM geometry if using GPU renderer. Overlay layering: behind items above backdrop, or above objects but beneath focus and modal controls. Runtime line layout is separate from authored design paths and cannot enter vector editor.

## 9. Connection ports and layout

Port properties: Auto/Left/Right/Top/Bottom/Custom; size, Always/On selection/Hidden, color, Normal/Expanded hit area, Share/Distributed ports. Hidden port does not disable entire-object method; if only port is allowed, ensure accessible alternative remains visible or validation rejects configuration. Default port visibility on selection. Customize through direct canvas drag of port handle, with numeric alternative. Store normalized position; never save screen pixels. Layout presets from source: Two Columns, Two Rows, Center Categories, Freeform; item spacing, group spacing, Equal Size, Auto/Manual alignment, derived port direction, shuffle positions within designated role slots. Proposed layout command updates selected objects only, previews before commit, undoable; not a continuous constraint system unless separately modeled. Preserve existing artwork ratio for Equal Size, do not stretch. Freeform retains author positions. Use scene artboard logical coordinates, not panel pixels. Layout must not duplicate or delete objects. If endpoint moves or appearance changes, recompute line anchors from evaluated geometry; if hidden or outside lifetime, disable input and handle existing connection through explicit eligibility policy. For blocking activities validate role lifetime at frozen scene time; don't wait for a future timeline object that cannot appear while paused.

## 10. Shuffle and connection editing

Shuffle On/Off; Source/Target/Both; Activity starts/Retry; fixed items optional; preserve layout and correct pairs always. Proposed seed generated per activation, retained in runtime for reproducible replay; shuffle only within designated role slots and exclude fixed slots. Keep stable object IDs, labels, artwork and answer mapping. No project coordinate mutation. Retry reshuffles only if configured, clear/reconcile existing connections according to retry policy before changing positions. If retain locked correct edges, preserve their endpoints/slots or recompute lines without changing IDs. Expose deterministic tests with seed. Never shuffle on every render or after selecting an endpoint.

Removal methods: tap line selects and shows remove, tap connected item selects its connection, reconnect replaces unlocked link, remove icon, Undo most recent unlocked connection, Clear All permitted connections. Allow Removal on/off; Removal Method Tap line/Remove icon/Reconnect; animation Instant/Fade; Allow Replacement; optional Clear All; Remove Actions. Lock Correct Pair applies after validation confirms correctness only. With removal on and lock on, only incorrect/unvalidated are editable; removal on lock off all editable before completion; removal off prohibits manual deletion regardless of lock; automatic configured retry still works. Proposed replacement is atomic: evaluate capacity and lock, remove eligible incumbent and insert new pair together or reject unchanged. Multiple incumbents require explicit choice or deterministic policy documented to learner, never remove locked pair. Source and target capacity conflicts may require multiple removals; prefer rejection unless explicit replace mode resolves all. Clear All respects locked pairs and is separate from editor undo. Runtime removal never rewinds already granted scores implicitly. Reset can unlock all per lifecycle; student retry may preserve correct pairs if configured. Fade on removed edge is a temporary render snapshot, not an active placement and does not consume capacity. Cancellation discards fading overlay. No reward from removal itself unless author configures a guarded action.

## 11. Validation, wrong-pair handling and completion

Source baseline Instant and On Submit. Instant validates each committed distinct connection; correct feedback immediately; lock after confirmed correctness; score per validated pair or completion. On Submit stores neutral provisional connections, checks all at submit, applies state feedback and locks then. Require submit button (built-in or assigned canvas object). Optional All Connected auto-submit is an extension, not a third source baseline. Auto-submit must have a clear readiness rule, not wait for correctness (which leaks answers). Proposed readiness: enough committed edges to satisfy count/coverage of required source roles independent of correctness. Validate endpoint eligibility, capacity and duplication first as structural checks; distinguish structural rejection from academic wrong pair. A capacity rejection doesn't automatically count as wrong answer; teacher can attach separately supported event if needed.

Wrong Connection: Auto Remove / Keep / Clear unlocked connections; Removal Timing Immediately / After feedback; Feedback Add Action; Retry Automatic/Manual; Attempt Limit Unlimited/Custom. Proposed Instant default Auto Remove after feedback, lock correct, retry active automatically; assessment default Keep neutral until submit, then allow retry. When clearing unlocked connections preserve locked correct. If removal immediate, feedback refers to immutable attempt context and may render short error indicator even after connection disappears. If after feedback, lock input only for relevant pending transition and settle through feedback barrier. Never accept stale feedback callbacks after reset or navigation. Wrong result does not itself finish activity unless configured completion or exhausted-attempt policy. In On Submit mode evaluate snapshot once, batch results deterministically in canonical order and emit one submission outcome; pair feedback can run individually without each becoming a separate attempt. Partial outcome optional when some pairs correct; no double global correct event per edge. Count per-pair attempts in Instant, one submission attempt in On Submit; invalid gestures and audio preview are not attempts. Maintain incorrect attempt count distinct from current incorrect pair count.

Completion source controls: All / Custom Count / Specific Pairs; automatic or custom required count; Show Progress; Counter/Progress bar; Automatic/Continue button/Custom condition; Wait for Feedback; After Completion Resume Scene/Next Scene/Go to Scene. Use shared completion policy and navigation actions, not direct route calls. Derive remaining obligations from validated connections, not historical reward ledger. Before completion check required criteria and allowed result, then latch once for activation. Correct pair may not equal completed activity. Manual Continue separates eligibility from actual continuation; disable until requirement satisfied. Custom condition uses typed Data Engine, not arbitrary JavaScript. Limit exhaustion must have explicit failure continuation or retry/reset, never leave blocking scene waiting forever. Nonblocking clip expiry cancels active activity and clears overlay according to policy; not a silent correct completion.

## 12. Interaction States and feedback actions

| State | Source trigger | Example |
|---|---|---|
| Before | Activity starts | Play instructions |
| Connecting | Student selects source | Highlight source |
| Correct Pair | Pair passes validation | Play sound, award points |
| Wrong Pair | Pair fails validation | Shake, play retry voice |
| Hint | Hint requested | Highlight unmatched pair |
| Completed | Required pairs matched | Celebrate, resume scene |

Use common strip directly above timeline, contextual selected-state inspector in left panel. Each state references canonical event rules. Connecting feedback should be cancellable on gesture cancel or source change. Correct pair actions can target connected source, target, both or explicitly picked object; wrong pair same, with immutable source/target context. Connection line is not a scene object: native line styling is a typed runtime effect; do not send arbitrary line ID to object-only motion handler. Example: On Connecting Highlight source, Correct Pair Change Color (eligible target), Play Sound and Increase Score, Wrong Pair Shake source and Play Voice, Completed Play Clap and Show Trophy. Hint may reveal one unmatched relationship only by explicit author rule. Pair-specific and role-specific actions use scoped event filters; global state action and per-pair action can both run intentionally but must not accidentally duplicate rewards. Use the registry's compatible targets, sequence/parallel group and feedback waits. Do not create per-state copies of artwork, or execute authoring thumbnails. Preview state is isolated, no real points granted. If feedback uses pose animation, ensure valid character poses and active lifetime. Respect reduced motion and audio accessibility.

## 13. Data, scoring and Mapping

Source built-ins: Selected Source, Selected Target, Current Connection, Connected Pair Count, Correct Pair Count, Incorrect Pair Count, Incorrect Attempt Count, Required Pair Count, Remaining Required Pairs, Matched Source Items, Matching Progress, Activity Completed. Read-only, activity-scoped, derived from runtime; selected endpoint may be null, counts are integers, progress numerator/denominator explicit. Never expose answer key as student-facing dynamic display. Existing 20 types may require object-reference list, pair reference or typed event context extensions; no untyped object coercion. Dynamic displays subscribe to selectors and show e.g. `2 of 3`; no duplicate stored score.

Example: Data → Create Variable → Score (Number, Project, initial 0). Correct Pair state → Add Action → Increase Variable Score by 10. Use once per distinct validated pair per activity activation (proposed explicit frequency extension); dedupe key includes activation ID, rule ID and canonical pair key, not shuffled index or click ID. Removing and reconnecting same correct pair must not award again. If source has alternatives, per-edge scoring can reward more than required; offer per-obligation reward (Any: one reward for satisfied source, All: per required edge) or once per activity completion. Define which policy teacher chooses and show maximum possible points. No automatic hidden reward. Reset activity does not implicitly reset project Score; full lesson restart resets project scope according to 20. Repeated legitimate attempts may increase incorrect count but not duplicate the correct reward. Mapping example: On Correct Pair → Increase Score; On Activity Completed → If Score ≥ 30 → Show Trophy → Go to next scene. Use Boolean guard for one-time unlock if listening to Score Changed. Simple actions configured in Properties; graph is projection of same rules. External semantic pair-specific event names, pair filters and reward frequency are extensions if not present in registry. Baseline `connect`/validation event payloads must remain compatible; never treat pointer preview as an academically correct event.

## 14. Timeline and runtime clocks

One I-track clip references activity. Visual endpoints stay on V tracks, audio narration on A tracks. No connection clip per pair and no separate mapping timeline. Blocking starts at authored marker, pauses scene clock and normal scene audio per 19; feedback uses session/feedback clock so line animation, sound and pose playback continue. At 6s activity activates: child may take 30 real seconds, authored scene time remains 6s. After required completion feedback and optional Continue, release pause barrier and resume exactly at marker without reactivation. Nonblocking activities accept input within configured range; cancellation invalidates pointer capture, pending validation and effects. Multiple activities follow shared ownership priority 22; prevent same endpoint simultaneously receiving two incompatible handlers. Seek in authoring reconstructs base visual scene and may show editor guides, never awards points or commits learner connections. Test starts fresh or explicit reset with independent state. End of scene and navigation cancel activity-local resources and overlay. Re-entry creates new activation; project-scoped data persists according to configured lifecycle. Do not extend scene duration based on student response time.

## 15. TypeScript contracts and migration

Existing 03 baseline (not a newly invented replacement): `Pair { sourceId: ObjectId; targetId: ObjectId }`; `MatchPairsConfig` includes sourceIds, targetIds, correctPairs, allowMultiplePerSource, allowMultiplePerTarget, allowRemove, lockCorrect, shuffle, line `{color,width,style:'straight'|'curved'}`, requiredPairs; runtime union `kind:'matchPairs'; connections: Pair[]`. Common activity fields govern validation and timing; inspect repository before adding parallel fields. Baseline supports simple mappings, global capacities, simple line appearance and distinct count. Source requirements exceed it. Proposed V2 extensions below are illustrative, to be integrated into canonical schema rather than maintained as second copies.

```ts
type Capacity = { kind: 'limited'; max: number } | { kind: 'unlimited' };
type Port = { side: 'auto'|'left'|'right'|'top'|'bottom' }
  | { side: 'custom'; normalized: { x: number; y: number } };
type Requirement = { kind: 'any' } | { kind: 'all' } | { kind: 'count'; count: number };
interface SourceRoleOptions {
  capacity: Capacity; port: Port; required: boolean; enabled: boolean;
  requirement: Requirement;
}
interface TargetRoleOptions {
  capacity: Capacity; port: Port; enabled: boolean;
  onFull: 'reject'|'replaceUnlocked'; highlight: boolean;
}
type PairCompletion = { kind: 'allRequiredSources' }
  | { kind: 'count'; count: number }
  | { kind: 'specificPairs'; pairs: Pair[] };
interface MatchingOptionsV2 {
  sourceOptions: Record<string, SourceRoleOptions>;
  targetOptions: Record<string, TargetRoleOptions>;
  completion: PairCompletion;
  method: 'draw'|'tap'|'both'; direction: 'forward'|'both';
  startFrom: 'port'|'object';
  wrongPolicy: 'remove'|'keep'|'clearUnlocked';
  removalTiming: 'immediate'|'afterFeedback';
  allowReplacement: boolean;
}
interface RuntimeConnection extends Pair {
  id: string;
  status: 'provisional'|'correct'|'incorrect';
  locked: boolean;
}
```

Use ID branded types from 03, not names. Extension should replace legacy capacity booleans and requiredPairs with normalized options in migrated version, not persist competing truths. For legacy allowMultiple flags convert true to unlimited, false to limit 1; legacy requiredPairs maps to count, not All. For legacy simple line style map directly, default new state palette, no automatic change to existing colors. Preserve shuffle bool semantics before exposing scope/timing extensions. Extended line, port style, shuffle, layout settings, pair-specific actions, role-specific action filters and score frequency require versioned schema and corresponding runtime/registry validation. Existing common validation, retry, completion/navigation fields remain owners where applicable; avoid duplicate configuration. Runtime connection IDs are session-local, with canonical key encoded from IDs as tuple (avoid delimiter collision). Store selection, gesture, shuffled slots, validation status, locks, attempt counters, immutable feedback context and dedupe ledger in runtime session or shared services as appropriate. Derive counts from connections, not redundant mutable counters except historical attempts. Never serialize pointer capture, DOM nodes, audio handles or path cache into project.

## 16. Pure handler and transaction algorithm

Use ActivityRegistry entry for matchPairs with schema, role descriptors, inspector provider, initialize, semantic input reducer, validate, completion selector, reset and disposal. Runtime implementation must not import React or editor components. UI adapters convert pointer/keyboard to `connect(sourceId,targetId)`, `removeConnection(pair)`, `submit`, `retry`, `reset`, `requestHint`, `continue`. Selection and temporary drawing may be runtime UI intents; only commit changes produce semantic events. Proposed algorithm:

1. Reject if activation/token stale, not active, endpoint role invalid, disabled, out of scope or invisible according to eligibility policy. Canonicalize reverse direction.
2. If edge already exists, no-op; if removal explicitly requested, route through remove policy instead of toggle surprise.
3. Check source/target degree including provisional/incorrect edges. Resolve replacement only if allowed and incumbent unlocked; validate entire proposed transaction first.
4. Commit edge and any authorized removals atomically. Assign neutral provisional status. Emit accepted connect event with immutable endpoint IDs and new connection ID.
5. Instant: evaluate academic membership; set correct/incorrect, lock correct if configured, count accepted grading checkpoint, dispatch semantic pair result through shared queue. On Submit: remain neutral until common submission gate accepts request.
6. Apply wrong policy immediately or after required feedback via cancellation-aware token. Update progress selector and completion only at valid checkpoint; do not treat feedback delay as additional attempt.
7. Evaluate completion and latch. Dispatch activity outcome once, settle required feedback, release barrier or wait for Continue.

For On Submit, snapshot all connections, validate once, update statuses atomically, emit pair results with stable order, then aggregate correct/partial/incorrect result. Proposed order: authored source order, then authored target order, then stable IDs; don't depend on shuffled screen position. Repeated submit while validating ignored. When replacing edge, old reward ledger stays. When capacity is exceeded reject without partial removal. Pair event payload must carry source/target IDs, connection ID, validation result and activation/attempt identity; capture before effects can change selection. If event handler changes data, queue follow-up data events after committed state; conditions see defined shared dispatcher ordering. Avoid reentrant feedback loop. Runtime reset cancels gestures/effects and restores role eligibility and initial positions; retry resets or retains connections only per configured policy. Dispose cancels all owned resources and releases only its own pause barrier.

## 17. Component structure and integration

```text
features/activities/matchPairs/
  MatchPairsInspector.tsx
  RolePicker.tsx
  PairAssignmentOverlay.tsx
  PairList.tsx
  ConnectionStylePicker.tsx
  EndpointInspector.tsx
  MatchPairsInspector.scss
engines/interaction/handlers/matchPairs/
  config.ts
  reducer.ts
  validation.ts
  completion.ts
  feasibility.ts
  selectors.ts
  shuffle.ts
  matching.test.ts
components/canvas/matching/
  ConnectionOverlay.tsx
  ConnectionPort.tsx
  AccessibleConnectionList.tsx
  connectionGeometry.ts
  connectionGeometry.test.ts
```

Names are proposed; fit repository conventions. Reuse shared InspectorSection, ThumbnailPicker, CanvasRolePicker, ColorPicker, Slider, SegmentedControl, ActionCard, InteractionStatesStrip, Timeline, PreviewSession, AccessibleStatus. SCSS/BEM examples `.match-pairs-inspector__endpoint`, `.match-pairs-inspector__endpoint--selected`, `.connection-overlay__line--correct`. Do not couple domain evaluator to CSS class or renderer. Geometry adapter receives evaluated endpoint bounds and world matrices. React components subscribe to narrow selectors; pointer movement batches render updates without project autosave. Cache path geometry by endpoint transforms/style and invalidate on camera/object changes. Proposed performance targets: responsive editing 50 sources/50 targets with 100 displayed edges on typical desktop, benchmark before setting hard limits; larger graphs may need spatial index/virtual list. Avoid O(n²) work on every pointermove; feasibility runs on config change, not animation frame. No asset re-decode for line redraw.

## 18. Persistence, dependencies and validation

Persist canonical activity, role references, valid pair set, appearance and policies, rule IDs and clip in one revisioned project. Runtime student-created connections, shuffled slots and feedback do not enter authored autosave. Save/reload preserves creator guides derived from answer mapping. Duplicate activity remaps owned rule/action IDs, clip/activity IDs, retains or explicitly remaps scene object refs; duplicate scene remaps every endpoint, pair, role override and event filter consistently. Cross-scene copy requires mapping/rejection of missing scene-local objects. Delete role removes/reassigns dependent valid edges only after impact preview and confirmation; undo restores graph and settings. Deleting scene object checks endpoint roles, pair mappings, specific completion, pair-specific actions, dynamic displays and navigation triggers. Never silently replace reference with next array index. Disable activity remains authored but does not activate. Migrations are atomic, versioned, validate after conversion; preserve backup and report invalid historical records.

Validate: nonempty source/target sets, unique IDs, eligible same-scene object references, no unintended dual roles/self pair, every correct edge between registered endpoints, no duplicate pair, finite positive capacities, feasible required obligations, explicit optional distractors, valid line width/color/opacity, port coordinates, layout bounds, shuffle fixed role refs, submit control for deferred mode, valid continuation target, no unsupported action, no impossible temporal lifetime, no deadlocked lock/retry setup. Warning vs error: optional unmapped distractor allowed; required unmapped source error; impossible demand error; close overlapping ports warning; unsupported effect disabled with reason; missing required audio alternative warning. Blocking activity with no achievable finish must fail publish validation. Keep imported answer key client-side as needed for local runtime but hide authoring overlays; do not claim cryptographic anti-cheat for offline packages.

## 19. Worked lesson configurations

### Animal homes — practice

Sources Dog, Bird, Fish; targets Kennel, Nest, Water. Correct edges Dog→Kennel, Bird→Nest, Fish→Water. All required, one capacity each, Match All (one assigned edge each), Both methods, Instant, remove wrong after feedback, lock correct, curved 3px. Score project Number initial 0. Correct Pair increases 10 once per distinct required pair, plays sound and green/check feedback. Wrong Pair shakes source, says Try again. Completed shows trophy and waits for celebration. Start at 6s; scene freezes, child connects Dog→Water (wrong, no score, incorrect attempts 1, line removed), Dog→Kennel (score 10), Bird→Nest (20), Fish→Water (30). Required progress 3/3, completed once, scene resumes after feedback. Attempt count 4 in Instant. Duplicate gesture does nothing. No project change after student exits.

### Fruit categories — many to one

Apple and Grapes to Fruits, Carrot and Potato to Vegetables. Source capacity 1, target capacity 2 each, four required edges. Shuffle target slots and source slots at activation, stable identities. On Submit allows neutral wrong edges until submitted. Student connects all four, two wrong. On Submit produces partial/incorrect depending configured policy, attempt count 1, locks only correct after validation if enabled. Retry removes unlocked wrong pairs, keeps correct if configured. Correct completion only after all required and no wrong edges remain. Score once per completed activity (40) avoids per-edge timing confusion.

### Alternative targets — Match Any

Source Bird can match Nest or Tree; source Fish can match Water only. Bird quota 1, Fish quota 1; each source capacity 1. Required progress denominator 2, not 3 authored valid edges. Correct Bird→Tree and Fish→Water completes; Bird→Nest is a valid alternative, not another compulsory edge. If two required sources share a single-capacity alternative, feasibility and lock warning must detect recovery risk. Per-obligation reward is 10 per satisfied source. With Match All instead, Bird capacity must be at least 2 and denominator becomes 3. Show this distinction in creator inspector with plain-English summary.

### Audio to Image — listening

Three source cards contain audio assets, target cards Dog, Bird, Cat. Play button auditions sound without selecting or validating. Keyboard focus offers Play sound and Connect from source. Provide accessible alternative appropriate to learning objective without accidental answer reveal; use teacher-supplied context/alternative task. Stop previous audition when starting another by default (proposed audio policy), cancel at navigation, no scene narration restart. Student draws/taps connection after listening. Audio asset missing blocks publish for required source; mock playback must be labeled, never claim real audio if absent.

## 20. Accessibility and error recovery

Use large touch targets, distinct source/target focus order, clear labels and live region announcements. For child-facing matching, connection method Both by default, no requirement to draw a precise thin line. Tap and keyboard paths call identical reducer. Show progress in text plus visuals; correct/wrong use icon and wording as well as green/red. Reduced-motion mode replaces Draw line animation, shake and flashing with immediate static feedback. Audio volume controlled by shared mixer and captions where appropriate. User can cancel accidental selection, retry or exit. If connection overlay overlaps, list panel or accessible list allows selecting/removing exact pair without visual precision. Support Tamil/English labels and long localized text; no fixed-width truncation that hides distinction between answer options. Focus restores to source or next actionable control after feedback, and Continue after completion. Player never exposes authored mapping tooltips, correctness badges or correct target names beyond visible lesson. Error states: invalid release cancels without misleading feedback, full target gives neutral full message, locked connection indicates lock, missing runtime resource gives recoverable diagnostic; authoring validation catches most errors before play. Do not let absent feedback audio indefinitely block lesson. Apply shared action timeout/cancellation policy and visible diagnostic.

## 21. Implementation phases and acceptance tests

Phase 1: audit baseline registry and schema, add safe migration, pure role/pair validation, exact count completion, capacity and lock tests. Phase 2: direct canvas role assignment and derived guides, compact inspector, undo/redo, persistence. Phase 3: pointer/tap/keyboard connection input and overlay, runtime isolation, Instant and On Submit. Phase 4: shared feedback, scoring, activity pause/resume, retry/reset, cancellation and tests. Phase 5: advanced per-role capacity, Match Any/All, specific pairs, feasibility, ports/line styling, shuffle and accessibility. Phase 6: browser integration, export-runtime parity and performance measurements. Enable advanced controls only when corresponding runtime support exists. Do not ship inert UI or duplicate action engine. Each phase requires unit tests and end-to-end acceptance before marking complete.

| ID | Test | Expected result |
|---|---|---|
| MP01 | Create 3 sources and 3 targets | Roles refer to existing objects |
| MP02 | Cancel setup | No partial activity or clip |
| MP03 | Toggle correct guide | Single canonical edge updated |
| MP04 | Reverse mapping inspector | Derived accepted sources consistent |
| MP05 | Duplicate names | Stable IDs distinguish items |
| MP06 | Rename endpoint | Existing pairs preserved |
| MP07 | Remove role | Dependency preview; undo restores |
| MP08 | Delete referenced object | Block or explicit repair |
| MP09 | Reload project | Same mappings/style/clip |
| MP10 | Duplicate scene | Endpoint and pair IDs remapped |
| MP11 | Creator guide in Player | Not rendered |
| MP12 | One-to-one valid pair | Correct status and one edge |
| MP13 | Wrong pair instant | Incorrect feedback, zero default reward |
| MP14 | Duplicate connect | No duplicate edge/score/attempt |
| MP15 | Source full | Reject or explicit atomic replace |
| MP16 | Target full | No partial removal |
| MP17 | Replace locked | Rejected unchanged |
| MP18 | Many-to-one | Distinct accepted edges up to capacity |
| MP19 | Match Any alternative | One obligation satisfied |
| MP20 | Match All incomplete | Not completed prematurely |
| MP21 | Custom quota | Exactly required distinct valid credit |
| MP22 | Specific pairs | Unrelated correct edge cannot substitute |
| MP23 | Impossible capacity | Authoring validation error |
| MP24 | Feasible competing alternatives | Recovery/lock warning where needed |
| MP25 | Deferred wrong pair | Neutral until submit |
| MP26 | Double submit | One accepted grading transaction |
| MP27 | Deferred partial | Defined aggregate outcome, single attempt |
| MP28 | Wrong remove after feedback | Correct edge state survives |
| MP29 | Clear unlocked | Locked correct preserved |
| MP30 | Remove disabled | Manual removal rejected |
| MP31 | Reset | Locks/selection/effects cleared by policy |
| MP32 | Retry retaining correct | Correct retained, reward not repeated |
| MP33 | Remove/reconnect correct | Dedupe prevents score farming |
| MP34 | Match Any alternate reward | No second per-obligation reward |
| MP35 | Shuffle both | Correct IDs unchanged |
| MP36 | Fixed slot | Fixed item unchanged |
| MP37 | Seeded replay | Same shuffle ordering |
| MP38 | Draw line outside | Cancel without grading |
| MP39 | Pointer cancellation | No committed edge |
| MP40 | Synthetic click after release | One semantic connect |
| MP41 | Reverse direction configured | Canonical source→target stored |
| MP42 | Same-role endpoint | Rejected |
| MP43 | Keyboard matching | Same reducer and outcome |
| MP44 | Custom port transformed | Correct world anchor under rotation/flip |
| MP45 | Line style switch | Visual only, no academic change |
| MP46 | Animated endpoint | Line follows evaluated geometry |
| MP47 | Draw animation cancelled | No leaked overlay |
| MP48 | Audio card audition | No attempt or connection |
| MP49 | Blocking activation | Scene freezes exactly at marker |
| MP50 | Feedback while paused | Feedback clock runs |
| MP51 | Completion continuation | Barrier released exactly once |
| MP52 | Nonblocking expiration | Cancel input, no false success |
| MP53 | Seek editor timeline | No learner reward/events |
| MP54 | Navigate during validation | Stale callback ignored |
| MP55 | Test isolation | Project revision and initial data unchanged |
| MP56 | Missing submit control | Publish validation error |
| MP57 | Reduced motion | Static accessible feedback |
| MP58 | Legacy migration | Count semantics preserved |
| MP59 | Preview/player parity | Same input trace yields same results |
| MP60 | Save/reload then full lesson | End-to-end playable matching |

## 22. Final decisions and open issues

Source-derived: eight templates; direct canvas roles/pairs; capacities and Any/All; two connection methods; visual line styles, colors and ports; shuffle, removal, lock, wrong policies; Instant/On Submit; required pairs, interaction states, actions, built-in data, layouts and Mapping. Adaptation: approved left-only contextual inspector replaces older proposed workspace arrangement; shared timeline/action/data/runtime contracts override duplicate mechanisms. Proposed engineering details: quota and feasibility algorithm, atomic replacement, event ordering, per-obligation dedupe, pointer/keyboard semantics, geometry defaults, shuffle seed, cancellation policies, advanced auto-submit extension and performance targets. These require explicit verification and migration against the actual repository; no repository code, provider or runtime has been tested in this documentation task. All advanced extensions must be implemented and validated before exposing their controls. Next specification: `27-ACTIVITY-ARRANGE-ORDER.md`.
