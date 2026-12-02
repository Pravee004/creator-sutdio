# Canopy Studio — 24: Multiple Choice Activity

**Status:** Implementation specification, not implemented application code.  
**Dependencies:** 03 Data Models, 04 State and Persistence, 05 Design System, 06 Workspace, 07 Scene Mode, 09 Properties, 11 Canvas, 12 Assets, 15 Timeline, 16 Shared Action Engine, 18 Appearance, 19 Audio, 20 Data, 21 Mapping, 22 Interaction Engine, 23 Tap / Click.

## 1. Purpose and source reconciliation

Build a structured, visual question-and-answer activity for children's educational lessons. The source is the original `Pasted markdown (8).md`, Multiple Choice Activity — Activity-Specific Properties & Visual Editing Architecture. Preserve its eight templates, question and answer content types, visual correct-answer assignment, structured/freeform layouts, selection limits, shuffle, submission, feedback and completion controls. The original source describes a right-side inspector; the subsequently approved workspace (06–09) supersedes that placement. Use the left contextual panel only. No permanent right sidebar, separate Interactive mode, duplicated quiz engine, or programming blocks.

A creator should make a question, create or assign options, mark correct answers, configure selection/validation, attach feedback/rewards and test the lesson directly on canvas. Advanced Mapping is optional, not a prerequisite to grading a question. Use simple defaults and reveal advanced settings only when relevant. This document distinguishes baseline contracts already present in 03/22 from requested extensions; Codex must audit the actual repository before changing schemas. No claims of existing functionality are made.

## 2. Activity templates

| Template | Question | Options | Selection | Grading | Submission | Completion |
|---|---|---|---|---|---|---|
| Single Answer | 2 + 3 = ? | 4, 5, 6, 7 | Single | 5 | Instant | Correct |
| Multiple Answers | Which are fruits? | Apple, Carrot, Grapes, Potato | Multiple | Apple and Grapes | On Submit | Correct |
| True or False | The Sun is a star | True, False | Single | True | Instant | Correct |
| Image Selection | Which animal can fly? | Elephant, Bird, Dog, Fish images | Single | Bird | Instant | Correct |
| Audio Question | Listen and choose | Apple, Orange, Mango, Grapes | Single | Apple | Instant or submit | Correct |
| Image Question | Three apples; how many? | 1, 2, 3, 4 | Single | 3 | Instant | Correct |
| Audio Options | Which sound is a bird? | Four labeled audio previews | Single | Bird recording | On Submit | Correct |
| Opinion / Poll | Which color do you like? | Red, Blue, Green, Yellow | Single or multiple | Ungraded | On Submit | Submitted |

Templates are initialization recipes for the same `multipleChoice` activity kind, not additional engine types. Their content can be changed after creation. Audio Question and Audio Options may be combined with any compatible selection configuration. True/False initializes two options but does not create a different Boolean grading implementation. Image Question can use text, images, and audio together. Opinion/Poll records a response without correctness; do not make every option correct as a workaround. A template change must show the changes that would overwrite a question, selections or answer key; prefer creating a fresh activity or applying a targeted preset. `templateId` is metadata, not a second runtime truth.

## 3. Approved workspace and authoring experience

```text
Application bar: project / saved status / Scene | Design / Undo / Redo / Export / Preview
┌──────────┬────────────────────────┬─────────────────────────────────────┐
│ Scenes   │ Multiple Choice        │ Contextual toolbar: Correct / Edit  │
│ Layers   │ Question               │                                     │
│ Assets   │ Answer Options     +   │       What is 2 + 3?                │
│ Activity │ Layout                 │       [4]   [5 ✓]                  │
│ Data     │ Selection              │       [6]   [7]                    │
│ Props    │ Validation             │                                     │
│ Mapping  │ Completion / Advanced  │ Before | Selected | Correct | ...  │
│          │ Test Interaction       │ V / I / A Scene Timeline           │
└──────────┴────────────────────────┴─────────────────────────────────────┘
```

Use the shared 52px rail and approximately 320px resizable contextual panel from 06. Canvas remains the main working surface. The Interaction States strip is contextual above the timeline, not another permanent panel. Expanded Mapping uses the same central work area. The quiz itself is rendered from ordinary scene objects, not from an isolated HTML form unrelated to the lesson canvas. Use direct selection and standard scene editing for placement, typography, fill, stroke and alignment. The floating contextual toolbar can mark an option correct/incorrect, edit it, assign actions or open more commands. Correctness badges are author-only overlays and must disappear in Test Interaction and exports.

Authoring sequence:

1. Open Activities and select a Multiple Choice visual template or blank activity.
2. Create question content or pick existing scene objects; add optional instruction and replay control.
3. Add option cards or assign objects from the canvas. Choose visual layout preset, then adjust positions if desired.
4. Mark correct options by clicking checkmarks or using contextual toolbar. For Poll hide grading affordances.
5. Configure Single/Multiple, limits, shuffle and Instant/On Submit. Create or pick submit object if required.
6. Open Interaction States and add relevant actions; configure score through existing Data variable and Modify Variable action.
7. Set completion and activity timing on I track. Test Interaction from fresh runtime; inspect incorrect, retry and correct paths. Save via normal project autosave.

Creation should be one atomic authored command for generated question, options, role references and required clips. Preview of a template in library does not mutate project. Cancel canvas-picking without changing configuration. Each role assignment shows the selected object's name and thumbnail, with focus-on-canvas affordance. Use an empty-state instructional CTA only when missing roles; avoid a wall of disabled settings.

## 4. Contextual inspector hierarchy

Header: activity icon, name, type, I-track location, more menu. Sections: Question; Answer Options (+); Layout; Selection; Shuffle; Validation; Submit Button (manual only); Appearance; Completion; Test Interaction; Advanced (collapsed). Correct Answers can be a visual badge within each option card rather than a second redundant section. Action configuration is available through option cards and Interaction States. Use shared `PropertySection`, `ThumbnailPicker`, `CanvasPicker`, `NumericScrubInput`, `IconGroup`, `ActionCard`, `AddActionMenu`, `ConditionBuilder`. Standard spacing/color/typography tokens from 05. Keep content rows compact, accessible, and scroll inside the left panel only. Do not render all controls for all templates together. No separate score input in every question inspector.

| Control | Visual interaction | Visibility |
|---|---|---|
| Question | thumbnail/source picker, edit on canvas | Always |
| Options | visual cards with checkmarks and + menu | Always |
| Layout | four small arrangement icons | Always |
| Selection | two-segment control | Always |
| Limit | Unlimited / Automatic / Custom | Multiple only |
| Shuffle | toggle | Always if compatible layout |
| Validation | Instant / On Submit | Graded; poll uses submission policy |
| Submit | built-in / existing object | Manual only |
| Feedback | reusable state/action cards | Applicable states |
| Partial correctness | toggle + policy explanation | Graded multiple, advanced |
| Timer and retries | compact values and pickers | Advanced |

## 5. Question content and audio

Support Text, Image, Audio, Combined. Existing `ActivityBase.questionObjectIds` references the visible question components. Question text is authored in a scene text object; image is an asset-backed object. Question voice uses an A-track clip before activation or Play Voice rule on `activityActivated` if intended to play at activation. Do not automatically schedule the same narration in both paths. Combined content may use a character, text and illustrative images. Text-to-Audio is available only when a provider supports real audio generation and persistence, as defined in 19. Replay is a dedicated accessible object/control executing the approved audio action; no answer selection or attempt increment. Optional instruction is another scene object or accessible semantic label. Avoid copying question text into another mutable configuration field. If an accessible label is provided separately, explain its purpose and validate when question content changes.

Question objects must be alive and visible when needed, unless the intentionally audio-only prompt has an accessible control and instruction. Validate same scene reference and timing. For audio questions, do not hide essential instructional information behind an unavailable audio capability. Provide text or equivalent fallback authored by creator, without revealing the answer inadvertently. Missing source audio blocks publishing if required; do not fabricate audio output.

## 6. Answer option creation and identity

Answer types: Text, Number, Image, Text + Image, Audio, Custom Object. Represent each option by a stable option ID and a scene root object ID. Combined visuals can be grouped; their descendants resolve to the option's root for semantic selection. Number is displayed text unless a numeric value binding is intentionally configured; correctness is determined by option ID, not parsing the number. Audio options carry an optional audio asset ID and a dedicated preview affordance. Custom object can be a shape, image, character or compatible group. The default answer card can be generated using shared shape/text primitives, not a new exclusive rendering system.

Option card includes display label (A/B/etc derived), thumbnail, name, correct toggle when graded, focus-on-canvas, contextual edit/duplicate/remove/reorder/action/enable commands. Default graded question requires at least two options. Do not cap options at four. A proposed practical authoring warning at more than 12 choices encourages readable child-friendly layouts, not a hidden hard limit. Duplicate option creates new option/object IDs and defaults to incorrect unless creator explicitly marks correct. Never duplicate one-time reward rules implicitly. Removing a role leaves the underlying scene object intact by default; explicit Delete Object invokes dependency checks. Removing a correct option may invalidate grading; show precise diagnostic and allow repair, block Test/Publish until valid. Undo restores IDs, ordering and related references atomically. Disallow two options sharing the same root object or overlapping ancestry; overlapping visual hit areas must have explicit resolution or warning.

Option enablement in runtime is separate from editor lock/hide and authored default enablement. The existing shared Enable/Disable Object action controls input state; a persistent per-option initial enabled field would be a schema extension. If disabling an option makes correct answer unreachable, warn and prevent a permanently blocked lesson; do not silently choose another correct answer.

## 7. Layout and visual slots

Four presets: Vertical, Horizontal, Grid, Freeform. Structured controls: automatic/custom grid columns, spacing, equal size, alignment Left/Center/Right, labels None/Letters/Numbers. Size and typography use shared Design Properties. Freeform positions are directly edited on canvas. A layout preset computes target positions in scene coordinates using root object bounds, group transforms and available authored answer region. Preserve original transforms until creator commits layout; preview is transient. Applying layout is one command and undo entry. Switch to Freeform preserves current visible positions; changing back to structured may overwrite custom positions only with clear preview/confirmation. Do not auto-reflow every time an unrelated scene object is edited.

Proposed layout algorithm: resolve options in authored order; derive content width/height from actual logical bounds; choose columns from preset or validated custom value; compute rows; calculate maximum size per row/column or common size if equal size enabled; distribute centers with configured gap; align group in answer region; transform parent-local coordinates using inverse parent matrix; report overflow and overlapping targets. Equal size must not distort character/image aspect ratio; use card bounds or uniform fitting. Never bake scaled raster from preview into asset. At smaller lesson viewport sizes scale the entire scene through shared viewport mapping, not by changing authored positions during play. Large touch targets and text readability should be checked at intended learner display size.

Shuffle uses visual slots and stable option IDs. For structured layouts, capture ordered slot transforms from authored layout, map shuffled option identities to slots in runtime overlay. For Freeform, support only compatible interchangeable positions/bounds; disable shuffle with explanation if option-specific motion, parent transforms, incompatible geometry or dependent interaction roles cannot be preserved. Do not move scene objects permanently during a shuffle. Display labels derive from runtime slot order (A, B, C, D or numbers); correct answer IDs remain independent. If labels are authored text baked into options, warn rather than silently corrupt them. Layout persistence fields and slot mapping are proposed extensions; baseline can use existing authored objects and stable slots without adding a duplicate position model.

## 8. Correct answer assignment and grading transitions

Correctness is explicit and stable. Single graded selection requires exactly one correct option. Multiple graded selection requires at least one correct option, normally multiple. Ungraded requires no answer key. A correct toggle edits `grading.correctOptionIds` via one validated command; no separately stored `isCorrect` flags on scene objects. Correct badges are selectors over grading configuration. Switching Multiple to Single with several correct answers opens a compact chooser asking which one to keep; no silent truncation. Switching to ungraded requires confirmation to discard grading or retain it only in reversible history, not in active poll configuration. Turning grading back on requires explicit answer assignment. Do not show Correct/Incorrect state cards for Poll; retain any incompatible existing rule as disabled/diagnostic or remove through a confirmed transaction, never execute hidden rewards.

Correct option eligibility must be validated against active roles, selection bounds, current submission settings and clip lifetime. When a question has several visually identical answers, stable IDs still differentiate them; warn about ambiguity rather than grading by text equality. Shuffling must not alter authoring correctness indicators. An option referenced in a rule uses ID or object target, never label B. Option labels may change on reordering or shuffle.

## 9. Selection and limits

Single: one selected ID maximum; selecting another replaces previous selection. Optional deselect before validation; tapping an already selected option with deselect off is a no-op. Multiple: toggle membership when allowed, otherwise repeated tap no-op; maintain unique IDs. Selection indicator can use radio/checkbox/outline/custom preset. Counter shows selected size and maximum if enabled. No None selection mode for MCQ. Ungraded still uses Single or Multiple.

Selection limit is distinct from validation. Unlimited permits all eligible options. Automatic maximum equals correct answer count for graded multiple; for ungraded, Automatic is unavailable or resolves to a creator-selected explicit limit. Custom maximum is a positive integer <= option count. Minimum required before submitting may be custom or automatic. Baseline 03 supports `limit` and `requiredCount`; treat `requiredCount` as readiness threshold, not a separate mutable correctness condition. Proposed extension records explicit `limitMode` and minimum separately if creator intent needs to survive later edits; do not maintain two conflicting maxima. Recompute automatic derived values from current correct IDs. A custom max below correct count makes exact grading impossible and is invalid. A minimum above maximum is invalid. For instant multiple, require a deterministic readiness threshold and recommend the correct count; if threshold is smaller than correct count, prevent configuration because successful validation would be impossible under automatic submission. On Submit may allow extra selections if max permits, but extra wrong options still make the answer incorrect. When limit reached, prevent additional selection and announce reason; do not automatically deselect a prior choice in multiple mode. Single replacement remains allowed.

## 10. Shuffle behavior

Baseline toggle `shuffle` on/off. On activation use deterministic seeded Fisher–Yates permutation of option IDs via runtime random port; store `optionOrder` in activity response. Seeds derive from session/activation identity per runtime policy, not wall-clock rendering. Re-render, pause, playback seek in visual-only mode and selection changes must not reshuffle. Fresh activation may produce a different order. Advanced Shuffle on Retry is off by default; if supported, explicitly derive new attempt seed and preserve/clear response according to retry policy. Keeping specific options fixed is a versioned extension: fixed IDs retain their slot indices; permute remaining IDs into free slots. Validate no duplicate/missing option IDs. Do not promise every randomized order differs; random permutations can repeat. Tests use known seeds and invariant assertions. Shuffling is not a security boundary; published client lessons may contain answer data.

## 11. Submission and grading semantics

Instant single: accepted selection triggers exactly one submission when ready. Instant multiple: no validation while selection is incomplete; submit only when required count reached. On Submit: changes update response without grading; built-in or existing submit object sends one semantic Submit command. Readiness checks activation state, minimum/maximum, eligibility, absence of validation in flight, and nonempty response unless explicit ungraded empty submission extension. Incorrect response does not imply automatic retry; shared lifecycle enters feedback, then retry according to policy. A press that changes no response must not count an attempt. Attempts increment at accepted submission, not on every tap or audio replay.

Graded exact-set comparison: correct iff selected unique IDs equal correct unique IDs. Missing or extra IDs are wrong; selection count alone never determines correctness. Partial correctness is off by default. Proposed explicit policy for graded multiple: when enabled, a nonempty proper subset of correct IDs with no wrong IDs returns partial; any wrong IDs returns incorrect. Partial does not imply completion or full reward. Optional per-item credit is not baseline; require a declared scoring policy and dedupe per item. Ungraded returns ungraded result, no correct/incorrect counter changes. Poll completion generally Submitted. No validator mutates score or authored data.

```ts
// Pure feature logic; integrate with shared readiness/validation contracts.
type Grade = { kind: 'ungraded' } | { kind: 'graded'; correctOptionIds: string[] };
type Outcome = 'correct' | 'incorrect' | 'partial' | 'ungraded';
function evaluateChoice(selected: readonly string[], grading: Grade,
  partialEnabled = false): Outcome {
  if (grading.kind === 'ungraded') return 'ungraded';
  const actual = new Set(selected);
  const expected = new Set(grading.correctOptionIds);
  const hasWrong = [...actual].some(id => !expected.has(id));
  if (!hasWrong && actual.size === expected.size) return 'correct';
  if (partialEnabled && !hasWrong && actual.size > 0) return 'partial';
  return 'incorrect';
}
```

Caller validates nonempty correct key, unique configured IDs and eligibility before invoking. This illustrative pure function is not a replacement for shared `ValidationResult` contract. Map outcome into canonical result and emit events only from the Interaction Engine. Do not expose expected answer IDs in learner-facing feedback unless explicitly configured.

## 12. Submit control and answer appearance

Manual submission requires a valid built-in or existing canvas object. Built-in creates normal editable button with accessible name Check Answer (custom text permitted); existing object can be character, shape, image or group with clear action label. Store `submission.submitObjectId` in common activity model; button style/content remains in scene. One submit owner per activation. The object must not simultaneously be an option or replay control. Enable when readiness met; disable during validation, locked feedback and after completion. Optional hide after completion is an appearance rule, not deletion. Press effects and click sound use shared action rules without duplicating Submit operation. Keyboard Enter on focused submit invokes same command; don't bind global Enter while typing or audio control focused. No submit button required for Instant.

Answer presentation states: Default, Selected, Correct, Incorrect, Disabled. Use reusable presets: selected purple outline/check or radio, correct green plus check, incorrect red plus cross, disabled reduced emphasis plus unavailable indicator. Colors alone insufficient. These are runtime overlay states, not destructive fill/stroke edits. Authored appearance actions may customize feedback while preserving base artwork. Selection highlight derives from shared `selection.highlight`; advanced per-state custom style is an explicit extension. Do not reveal unselected correct options by default. In exact multiple feedback, default highlight selected incorrect options only; optional reveal policy may show missed correct options after attempt exhaustion or submission. Correct selected items may be indicated without awarding per-item points. Restore overlays on Retry/Reset according to policy; do not erase authored object style. Focus state is independent from selected/correct state.

## 13. Interaction States and action integration

| State | Trigger | Example |
|---|---|---|
| Before | activityActivated | Play question voice, enable options |
| Selected | accepted option selection event | Selection highlight, click sound |
| Correct | validationResult correct | Highlight, Clap, score +10 |
| Incorrect | validationResult incorrect | Shake, retry voice |
| Partial | validationResult partial if enabled | Show encouraging hint |
| Hint | hint requested | Explanation text/voice |
| Completed | activityCompleted | Show Continue or resume |

Selected is an authoring view of input events, not new lifecycle status. If exact option-selected trigger unavailable in existing registry, use supported typed activity input event or add versioned trigger extension; never attach two event rules for one input. Poll shows Before, Selected, Submitted/Completed and optional Hint, not Correct/Incorrect. State preview uses synthetic isolated response and no actual reward writes. Add Action picker filters compatible target/action pairs: selected option, specific option, correct option(s) where intentionally exposed, question, character, submit, scene object or activity itself. Dynamic target selectors require support in 16/21; use stable explicit targets in baseline. Actions are canonical rules, not duplicated arrays in config. Feedback may run parallel or sequential through shared action groups. Hint playback can use independent feedback clock while scene is blocked. Disable conflicting input during required feedback; reset cancels pending sound, motion, timers and stale callbacks owned by activation. Do not block indefinitely on missing audio; apply shared failure/continue policy.

## 14. Data, scoring and completion

Create Score number variable initial 0, Project scope in Data. In Correct state add Data > Modify Variable > Increase > Score > 10. Set owning rule frequency oncePerActivation for one reward per question visit, or oncePerSession if revisiting must not reward again. Avoid both Correct and Completed adding the same score. If completion is Submitted even for wrong answers, attach reward only to correct validation. For practice optional lives penalty on incorrect uses oncePerAttempt, not every raw tap. Attempts, correct/incorrect counts and completion status come from shared built-ins. Bind dynamic text to Score variable, not duplicated quiz state. Poll can store selected values through typed data action or list references if supported; no correctness reward by default.

Completion modes from original source: Correct Answer; Answer Submitted; Attempts Exhausted; Continue Button; Custom Condition. Canonical 03 completion union supports correct, submitted, allRequired, manual, condition. For Attempts Exhausted use the common terminal/exhaustion policy or explicit built-in attempts condition with validated limit; if semantics not expressible safely, extend common model rather than creating ad hoc MCQ state. Correct is recommended for practice; Submitted for assessment/poll. Manual Continue requires an accessible continue object and explicit readiness gate after configured feedback. Completion may commit before feedback ends; scheduler releases only matching barrier after required actions settle. A wrong answer with retries exhausted needs a configured path (show explanation, continue, or terminal failure handling); no unreachable blocking activity. Custom condition checks committed Data Engine values at defined event boundary, not render loop. On completion resume or navigate through shared scheduler; navigation cancels obsolete resume requests.

## 15. Timeline and playback integration

Activity clip on I track owns activation time/range; visual question/options have V-track lifetimes; narration uses A track or event audio. Example: scene 0–12s, question and options visible 4–10s, activity activates at 6s and pauses. Student spends 20 seconds answering; authored scene time stays 6s. Correct action plays voice and character animation on feedback clock; after settlement scene resumes at 6s, ends at 12s. Do not advance authored scene clock during blocking feedback. Nonblocking activity accepts input within its active range, then closes/cancels according to 22; do not leave invisible option handlers enabled. Normal timeline audio pauses by default for blocking, with supported background audio reduce/continue policies as explicit extensions. For question audio before activation ensure it is audible; event audio at activation may play on feedback clock. Do not replay score or navigation when scrubbing to 6s. Fresh Test Interaction creates new isolated runtime activation and seeded shuffle. Editor preview and published player use same compiled config and semantic handler.

## 16. Canonical TypeScript contracts and extensions

Reuse actual baseline from 03:

```ts
interface MultipleChoiceConfig {
  options: { id: string; objectId: ObjectId; audioAssetId?: AssetId }[];
  grading: { kind: 'ungraded' } | { kind: 'graded'; correctOptionIds: string[] };
  selection: SelectionConfig;
  shuffle: boolean;
}
// Existing runtime response shape:
type MCQResponse = {
  kind: 'multipleChoice'; selectedOptionIds: string[]; optionOrder: string[];
};
```

Common fields `questionObjectIds`, `activation`, `submission`, `retries`, `completion`, `feedbackBarrier` belong to ActivityBase. Timeline clip owns range. Rule graph owns action configuration. Scene objects own style and transforms. Do not add separate `duration`, `score`, `isCorrect`, `onCorrectActions`, `currentAnswer`, `questionText` or duplicate layout positions to this config. Runtime selection belongs to ActivityRun; display order never modifies authored options array.

Proposed schema extensions (not yet implemented):

```ts
interface MCQPresentationExtension {
  layout: { mode: 'vertical' | 'horizontal' | 'grid' | 'freeform';
    columns?: number; gap: number; equalSize: boolean;
    alignment: 'left' | 'center' | 'right'; labels: 'none' | 'letters' | 'numbers' };
  limitMode?: 'unlimited' | 'automatic' | 'custom';
  selectionCounter?: boolean;
  partialPolicy?: 'off' | 'subsetWithoutWrong';
  shufflePolicy?: { onRetry: boolean; fixedOptionIds: string[] };
  retrySelection?: 'clearAll' | 'keepCorrect';
  revealPolicy?: 'never' | 'afterAttempts' | 'afterSubmission';
}
```

This is an illustrative extension contract to be reconciled with the shared models before adoption. Layout defaults must not cause existing authored freeform objects to move on migration. Migrate legacy options to stable IDs only once and remap references atomically; never generate IDs on render. For legacy configs with missing extension use freeform, shuffle on activation only, partial off, clear all, never reveal. Existing `selection.limit` remains canonical resolved limit unless migration explicitly changes representation; `limitMode` controls derivation rather than maintaining conflicting values. Audio preview roles, accessible labels, replay control, option default availability, richer appearance presets and exhaustion completion require explicit shared schema support if not representable. No arbitrary JS callbacks in persisted lesson JSON.

## 17. Runtime handler and input ownership

Implement typed feature handler using shared registry from 22. Initialize response with empty selection and deterministic option order; normalize semantic optionToggle, optionAudioPreview, submit, retry and reset. Option toggle validates generation, active phase, root role, eligibility, limit and duplicate input identity. Reuse shared selection helper from Tap/Click where appropriate. Produce new response immutably; no direct DOM or store mutation inside pure reducer. Submission readiness is a separate pure selector. The validator reads committed response snapshot; only common lifecycle coordinator increments attempts, commits outcome and emits events. Stale validation results with old attempt/generation ignored. For audio preview stop previous preview owned by same activity before playing new one unless explicitly mixed; preview never toggles option or submits by bubbling. If creator wants selecting option to also play sound, attach separate action to accepted selection event. A keyboard audio control must stop propagation to option activation while still being reachable.

Runtime sequence: activate -> initialize order -> accepted selection -> commit response -> input event -> readiness -> accepted Submit -> validating -> result -> feedback -> completion or Retry. For non-graded poll result is ungraded. Complete event emitted once. Duplicate gesture delivery dedupes input event ID; repeated intentional clicks on locked result ignored. Cancellation releases owned resources, input capture, focus and feedback barriers. Retry allocates new attempt identity but retains activation reward guard; clear selections by default. Keep Correct retry extension retains only selected correct IDs, but may expose correctness; creator explicitly enables. If retained selections already satisfy readiness, do not auto-submit solely because of retry; require explicit next input/submit or complete through common policy. Reset Test Session creates fresh state and initial variables; Reset Activity does not reset project score unless explicitly authored Data action.

## 18. Real-time worked examples

### A. Single arithmetic question

Create question `2 + 3 = ?` and four option objects with text 4,5,6,7. Assign IDs `o4`, `o5`, `o6`, `o7`; correct ID `o5`. Single, Instant, Correct completion, retries allowed. Before plays instruction voice. Incorrect shakes selected option and shows Try again. Correct increases Score by 10 once per activation and shows Excellent. When child selects 4: attempts 1, incorrect count 1, score 0, feedback. Retry returns active. Select 5: attempts 2, correct count 1, score 10, completed. Repeated tap after completion ignored. Shuffle order `[o7,o4,o5,o6]` changes labels but answer still o5.

### B. Multiple fruit selection

Apple, Carrot, Grapes, Potato IDs a,c,g,p. Correct `{a,g}`. Multiple, automatic limit 2, minimum 2, deselect allowed, On Submit. Child selects Apple and Carrot: count 2, ready true, Submit result incorrect because c is wrong. Retry clears. Child selects Grapes then Apple: exact set correct irrespective of order. Reward +10 only after validation. If only Apple selected, submit disabled at minimum 2; no attempt yet. If creator enables partial and minimum 1 with manual submission, Apple alone yields partial, not full reward. Instant multiple with threshold 2 validates only after second distinct eligible choice.

### C. Audio option quiz

Question: Which sound is a bird? Four options each have a labeled replay control and separate select affordance. Preview sound A twice: attempts remains zero, response unchanged. Choose B and submit; correct ID matches B even if shuffled to first slot. If audio B fails decoding and no equivalent fallback exists, show capability error, do not grade guessed response. Creator must replace asset before publishing. Audio playback and narration are real resources, not fake waveforms or synthetic success flags.

### D. Poll

Question: Which color do you like? Ungraded, Single, On Submit, Submitted completion. Red selected, Submit returns ungraded; store choice through supported data rule if desired, show Thank you, continue. No answer key, correct counter or score increment. If poll results are aggregated outside local runtime, that is a separate backend feature; do not pretend mock local results are a classroom-wide survey.

## 19. Advanced settings and accessibility

Collapsed controls: Retry allowed, unlimited/custom attempt limit, retry selection Clear All/Keep Correct, Partial Correctness, Reveal Correct Answer Never/After Attempts/After Submission, explanation text/voice/action, lock during validation (mandatory baseline), shuffle on retry, timer controller, blocking/nonblocking, supported background audio policy, wait for feedback, repeated submission policy, option audio replay, accessibility labels. Repeated submission is prevented by default; intentional repeatable poll requires explicit new attempt semantics, not bypassing dedupe. Timer uses shared Data controller, not component setInterval; expiry routes through configured terminal policy. Keep advanced options disabled with reason if unavailable in runtime. Never offer creator controls that do nothing.

Student-facing options need accessible names, visible focus, keyboard navigation (Tab and Enter/Space; radio-style arrow navigation when appropriate), adequate target size, and non-color feedback. Announce selection count and validation result through accessible live region without reading answer key. Audio replay has clear name and stop/replay state. Support touch and mouse; no hover-only instructions. Use Unicode and IME-safe text editing for creator questions, Tamil and English rendering with suitable fonts. Respect reduced-motion preference for feedback; provide equivalent visual/text cues. Avoid excessive flashing; never use rapid blink to convey essential correctness. Use actual learner viewport test, not just desktop inspector screenshot.

## 20. Implementation structure and state commands

Suggested modules within existing architecture (adapt names, do not duplicate folders):

```text
features/activities/multipleChoice/
  model.ts                  # extensions and validation (if needed)
  templates.ts              # initialization recipes
  selectors.ts              # derived inspector/readiness/layout state
  commands.ts               # authoring command integrations
  components/
    MultipleChoiceInspector.tsx
    QuestionContentPicker.tsx
    AnswerOptionList.tsx
    AnswerLayoutControl.tsx
  multiple-choice.scss      # SCSS/BEM
engines/interaction/handlers/multipleChoice.ts
engines/interaction/shared/selection.ts
engines/geometry/answerLayout.ts
runtime/player/activities/MultipleChoicePresentation.tsx
```

Use React + TypeScript, Zustand selectors, shared components, SCSS/BEM and mock repository with real IndexedDB persistence as specified in 01–04. No inline application CSS; dynamic geometry/render adapter exception follows 01. Use `multiple-choice-inspector__option`, `answer-option--correct-authoring`, `answer-option--selected-runtime` style hooks, not hard-coded random class names. UI dispatches validated commands: CreateMultipleChoice, AssignQuestionObjects, AddOption, DuplicateOption, RemoveOption, ReorderOptions, SetCorrectOptions, SetSelectionMode, SetSelectionLimit, SetShuffle, ApplyAnswerLayout, AssignSubmitObject. Names proposed; align with existing command conventions. Use transactions for multi-entity changes, undo restores canonical state, autosave only authored data. Runtime interaction never creates authored undo entries or triggers project autosave. Use shared reference index for delete/replace assets, question objects, options, variables and rules. Library asset replacement retains scene root and option IDs unless explicitly replaced by command. On scene duplication remap option IDs, object refs and rule targets consistently; retain asset IDs. Compile snapshot with validation diagnostics before Preview/Export. Invalid draft may be saved for repair but cannot silently run invalid question.

## 21. Acceptance and regression tests

| ID | Scenario | Expected result |
|---|---|---|
| MCQ-01 | Open all eight templates | Same activity kind and inspector; valid defaults |
| MCQ-02 | Create from existing canvas | Stable role refs; no duplicate artwork |
| MCQ-03 | Create generated options | Atomic object/clip/activity creation |
| MCQ-04 | Edit text on canvas | Option card updates without duplicate text |
| MCQ-05 | Mark correct in toolbar | Grading IDs update; undo restores |
| MCQ-06 | Multiple to Single with two correct | Explicit chooser, no silent removal |
| MCQ-07 | Delete correct option | Diagnostic and safe repair; undo restores |
| MCQ-08 | Duplicate option | New IDs, no implicit correct/reward |
| MCQ-09 | Reorder options | Correct IDs unchanged |
| MCQ-10 | Shuffle seeded | Permutation contains all IDs exactly once |
| MCQ-11 | Shuffle rerender | Order unchanged |
| MCQ-12 | Shuffle correct option | Correctness independent of display label |
| MCQ-13 | Layout preview cancelled | Original transforms unchanged |
| MCQ-14 | Apply Grid then undo | Original positions restored |
| MCQ-15 | Freeform incompatible shuffle | Explain/disable rather than corrupt geometry |
| MCQ-16 | Single replace | Old option deselected |
| MCQ-17 | Multiple deselect | Membership updates only when allowed |
| MCQ-18 | Repeated selected tap with deselect off | No extra attempt |
| MCQ-19 | Max limit reached | Additional selection blocked, accessible notice |
| MCQ-20 | Custom max below correct count | Configuration rejected |
| MCQ-21 | Instant multiple incomplete | No validation or attempt increment |
| MCQ-22 | Instant multiple ready | Exactly one submission |
| MCQ-23 | Manual below min | Submit disabled, command also guarded |
| MCQ-24 | Same correct count, wrong ID | Incorrect |
| MCQ-25 | Correct set reversed order | Correct |
| MCQ-26 | Correct plus extra wrong | Incorrect |
| MCQ-27 | Proper subset partial enabled | Partial, no full reward |
| MCQ-28 | Poll submit | Ungraded, no correct/incorrect count |
| MCQ-29 | Audio replay twice | No selection or attempt change |
| MCQ-30 | Missing audio | Capability/asset diagnostic; no fake success |
| MCQ-31 | Duplicate input event | Accepted at most once |
| MCQ-32 | Double submit | One attempt/result |
| MCQ-33 | Retry after incorrect | New attempt identity, clear selection |
| MCQ-34 | Stale async validation | Ignored after reset/navigation |
| MCQ-35 | Correct reward and repeated tap | Score increases once |
| MCQ-36 | Submitted completion on incorrect | No correctness reward |
| MCQ-37 | Attempts exhausted | Explicit terminal path, no deadlock |
| MCQ-38 | Blocking question | Scene time frozen, feedback clock runs |
| MCQ-39 | Nonblocking range ends | Input cancelled/closed |
| MCQ-40 | Seek over question | No submission, score or navigation |
| MCQ-41 | Save/reload | Config, assets and rules survive; response isolated |
| MCQ-42 | Scene duplicate | All local refs remapped, shared assets retained |
| MCQ-43 | Student rendering | No authored correctness badges or handles |
| MCQ-44 | Keyboard/touch | Same semantic selection and validation |
| MCQ-45 | Tamil question text | Readable and intact after save/reload |
| MCQ-46 | Reduced motion | Equivalent feedback without required animation |
| MCQ-47 | Test vs Player | Same outcome and event trace for same input/seed |
| MCQ-48 | Missing submit or hidden correct target | Actionable compile error |

Test pure set grading, readiness and shuffle first; then registry lifecycle and event queue integration, persistence/undo, browser workflows and accessibility. Use deterministic fake clock/audio ports for tests, clearly labeled; real audio assets in integration smoke test. Validate typecheck, lint and regression suite before marking a phase complete. Do not report tests passed without running them in repository.

## 22. Delivery phases and decisions

1. Audit existing source, schema, actual activity engine, selection helpers and player; map fields and migration needs. 2. Implement baseline typed handler, single/multiple exact grading, ungraded, readiness and shuffle with tests. 3. Authoring templates, option roles, contextual inspector, direct canvas and correct badges. 4. Submission, state overlays, shared feedback and score rules, timeline barriers and real preview. 5. Persistence, duplication/reference repair, layout extensions and accessible keyboard/touch. 6. Audio question/options, advanced settings and partial/retry/shuffle extensions only after schema and capability gates. 7. End-to-end parity and QA.

Decisions not explicitly specified by creator: partial subset policy, practical option-count warning, deterministic shuffle seed strategy, role conflict policy, migration defaults, no duplicate reward on option copy, and freeform shuffle restrictions are proposed engineering defaults. The original eight templates and core controls are source requirements. The approved left-side workspace supersedes older right-panel references. Advanced layout metadata, fixed shuffle positions, separate minimum/limit intent, per-state styles, richer replay roles and attempts-exhausted semantics require schema reconciliation. No actual repository audit, code modification, implementation test, or external provider verification was performed in preparing this document.

Definition of done: a creator can create, author, test, save/reopen and play each supported template with correct ID-based grading; ungraded poll behaves appropriately; correct rewards occur exactly once as configured; audio capabilities are truthful; timeline, properties, canvas and Mapping share canonical data; no decorative controls or permanent right panel; acceptance tests pass for implemented scope and unsupported extensions are explicitly identified.

Next specification: `25-ACTIVITY-DRAG-DROP.md`.
