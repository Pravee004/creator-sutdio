# Canopy Studio — 28: Fill in the Blanks / Text Input

**Status:** implementation specification, not implemented code. **Source:** `Pasted markdown (12).md`, sections 1–33, reconciled with 03, 09, 15, 16, 20, 21 and 22. This document is the activity-specific companion to the shared Interaction Engine. Source requirements are preserved; proposed implementation policies and required schema extensions are explicitly identified. No repository audit has been performed.

## 1. Objective and boundaries

Allow children to complete missing letters, words, numbers, sentences and open responses by typing, tapping a word bank token or dragging a token into a blank. Each is an input method for one `fillBlanks` activity, not another activity engine. Authors place questions and fields directly on the scene canvas, assign accepted answers and configure feedback. The central data value, not the position of an answer object, determines correctness. The editor must support Tamil and multilingual text without destroying combining characters or forcing Latin-only input. Do not claim semantic understanding, automatic essay grading, translation grading or pronunciation assessment: accepted answers are explicitly authored. Open responses are ungraded. The existing Scene and Design modes remain the only modes. No block programming, permanent right sidebar, standalone keyboard workspace or second timeline.

## 2. Templates and defaults

| Source template | Prompt | Accepted response | Default configuration (proposed) |
|---|---|---|---|
| Missing Word | The sky is ___ | blue | Text, trim, case insensitive, commit on Done |
| Missing Letter | A P _ L E | P | Letters, one grapheme, optional auto advance |
| Numerical Answer | 2 + 3 = ___ | 5 | Integer, exact numeric comparison |
| Missing Number | 1, 2, ___, 4, 5 | 3 | Integer, exact |
| Image to Text | Name the pictured apple | apple | Text, image question role |
| Listen and Type | Listen to the word | elephant | Text, replayable voice, no autocorrect |
| Short Answer | Which planet do we live on? | Earth, planet Earth | Text, accepted answer chips |
| Translation | Apple in Tamil | ஆப்பிள் | Unicode text, configured ta locale |
| Word Bank | The sun is ___ | hot | Tap or drag, authored distractors |
| Open Text Response | Favorite animal? | No answer key | Multiline, submit, ungraded |

Templates are initial configuration transactions and optionally generated scene objects, not runtime modes. Changing template after edits must preview affected fields, preserve compatible roles and request confirmation for destructive changes. Do not recreate object IDs or discard authored answers just to change input method. Show the same shared Activity Library thumbnails and selected template summary. Each question may combine text, character, image and audio roles from the existing canvas. Listen and Type uses existing audio assets and shared playback, never a hidden microphone or a separate voice-answer activity.

## 3. Workspace and direct visual editing

Use the approved left navigation rail and one contextual panel. Select Activities → Fill in the Blanks → template. Canvas is primary: existing question text, selected blank outlines, badges indicating required/optional and author-only answer chips. Bottom Interaction States strip appears above the Scene Timeline when this activity is selected. Mapping is optional for complex conditional behavior. The left panel defaults to the selected field or activity overview, never both expanded in a long form. Use the established #14141C workspace, #1C1C26 panel, #242430 cards, #343440 borders, #8B7CF6 accent, 12–13px labels, compact 28–32px controls, visual chips, small thumbnails, progressive disclosure, accessible focus ring and numeric input alternatives. No permanent right panel.

```text
Scene | Design                          Preview   Export
Rail   Contextual panel       Scene canvas
       Fill in the Blanks     🐔 Complete the sentences
       Fields  [01] [02]       A hen lays [        ]
       Selected: Blank 01      A cow gives [        ]
       Accepted [eggs ×]       [ eggs ] [ milk ] [ leaves ]
       + Add answer            [ Check Answers ]
       Input [Text]            (author-only guides on selection)
       Advanced ▸
                              Before | Typing | Correct | Hint | Completed
                              V1 question and fields / I1 activity / A1 voice
```

Workflow: create a question using existing design tools; select Add Blank from contextual toolbar, click or draw field bounds; assign accepted answers; optionally convert selected word into blank; choose input method; configure validation; add feedback/data actions; Test Interaction. Conversion from text must be an explicit atomic edit: preserve original selected substring as proposed answer only after confirmation, retain text before/after, create field geometry and role, preserve style where supported. Inline layout with automatic text reflow is a proposed extension, not a capability implied by a separate field object. Baseline uses independent canvas objects with manual placement and alignment guides. Never expose answer values on student canvas via placeholder or residual question text. Undo restores original text and removes the generated role and object in one transaction. If complex styled text spans cannot be split losslessly, offer manually positioned field instead.

## 4. Contextual property inspector

| Section | Main control | Details |
|---|---|---|
| Input Fields | Thumbnail strip, + | Select, reorder, rename, remove role |
| Accepted Answers | Editable chips | Any accepted value, add/edit/delete |
| Placeholder | Compact text row | Never counts as answer |
| Answer Method | Typing / Word Bank / Both | Bank method Tap / Drag / Both |
| Input Type | Visual presets | Text, Letters, Number, Decimal, Alphanumeric, Multiline |
| Maximum Characters | Auto / Unlimited / Custom | Grapheme count, derived suggestions |
| Case Sensitive | Toggle | Text only |
| Ignore Whitespace | Toggle | On = Trim by default |
| Word Bank | Visual tokens | Expand only when enabled |
| Keyboard | Contextual selector | Native/Studio/Custom/None as supported |
| Validation | Instant / On Submit | Semantic checkpoints |
| Completion | Summary chip | Default all required correct for graded |
| Advanced | Collapsed | Restrictions, retries, focus, tolerance, timer |

Field overview lists required/enabled status and configuration warnings without showing every input at once. Individual field inspector has editable name, layout (Inline, Box, Character cells, Multiline), accepted answers, required, enabled, placeholder, input type, character limits, inherited or overridden answer method and Field Actions. Field dimensions, typography, border, fill, corner radius, opacity, position and transforms reuse Design Properties. Provide focus/filled/correct/incorrect appearance via shared visual state contributions; do not maintain another style editor. Multi-selection exposes common compatible fields only; mixed values require explicit assignment. Removing a role does not delete scene artwork unless user chooses explicit delete. Add Action opens shared action picker scoped to eligible field or event. The activity properties and Mapping must reference identical rule IDs.

## 5. Canonical model and extension plan

03 defines `AcceptedAnswer` as `{kind:'text';value:string}` or `{kind:'number';value:number;tolerance:number}`, `Blank` with id, objectId, acceptedAnswers, placeholder, inputType (`text|number|multiline`) and optional maxLength, `FillBlanksConfig` with blanks, method (`typing|wordBank|dragWord`), wordBank entries `{id,label,objectId?}`, caseSensitive, ignoreWhitespace, normalizeUnicode, language and graded. Runtime response is `{kind:'fillBlanks';responses:Record<string,string>}`. Reuse ActivityBase, CompletionPolicy, ActivityRun, ReferenceIndex and shared handler registry. These types are current *specification* contracts, not verified implementation. No parallel persisted answer model. Stable field/token IDs survive reorder/shuffle/rename. Blank object references must belong to the scene; answer and token labels are data, never executable markup.

Proposed schema extension (integrate into existing domain union and Zod migration, do not copy into feature components):

```ts
type BlankInputKind = 'text'|'letters'|'number'|'decimal'|'alphanumeric'|'multiline';
type WhitespaceMode = 'exact'|'trim'|'normalize'|'removeAll';
type InputMethod = 'typing'|'wordBank'|'dragWord'|'both';
interface BlankInputPolicy {
  inputType: BlankInputKind;
  minLength?: number;
  maxLength?: number;
  maxLengthMode: 'auto'|'unlimited'|'custom';
  allowNegative?: boolean;
  allowLeadingZero?: boolean;
  minValue?: number;
  maxValue?: number;
  decimalPlaces?: number;
  whitespace: WhitespaceMode;
  caseSensitive: boolean;
  normalizeUnicode: boolean;
  ignorePunctuation: boolean;
  locale: string;
}
interface BlankExtension {
  name: string;
  required: boolean;
  enabled: boolean;
  layout: 'inline'|'box'|'cells'|'multiline';
  methodOverride?: InputMethod;
  policyOverride?: Partial<BlankInputPolicy>;
}
interface WordBankPolicy {
  method: 'tap'|'drag'|'both';
  layout: 'horizontal'|'vertical'|'wrap'|'freeform';
  shuffle: boolean;
  reuse: boolean;
  usedAppearance: 'hide'|'disable'|'available';
}
```

The final model should resolve existing fields into a single canonical input policy, with per-blank overrides merged once at compile. Do not persist both old and new settings as editable sources of truth. Old `ignoreWhitespace:true` maps to `trim`; false maps to `exact`. Preserve legacy input types and methods, do not silently enable Both, negative numbers or reuse. For old records default required/enabled true and per-field method inherits activity. Legacy `number` must preserve explicitly documented existing semantics; if migration cannot determine decimal behavior, warn rather than silently restrict accepted answers. Migration is versioned, atomic, reversible by backup, and does not change stable IDs. New required fields have sensible template defaults. Word token extends label with optional display content and a canonical answer value only if different from label (explicit creator field). Numeric token values still pass the target field parser. Optional image display is not a substitute for answer value or accessible text. Native keyboard hints are not persisted as browser-specific DOM settings; derive from configured keyboard policy. Advanced completion types need extensions to shared CompletionPolicy or typed condition references; do not add a competing activity-completion field.

## 6. Field layouts and accessibility

Inline: place blank between separate text objects; extended text-flow layout must keep field ID stable when wrapping or resizing. Box: standalone answer field; free placement on canvas. Character cells: single response value with visual segmentation into grapheme clusters; use one actual input rather than a focus trap across many cells unless explicit independent blanks are required. Multiline: textarea with scroll/resize constrained to authored bounds. Each has accessible label from field name plus prompt context (e.g. 'Answer for A hen lays'), required and error states, keyboard focus ring, logical order, high contrast. Placeholder is not a label. Student input overlay must align under canvas pan, zoom, resizing and device scaling; map through the same viewport transform and hit-test ownership system. DOM input/textarea is the proposed baseline adapter, positioned by derived geometry (dynamic positioning exception to no inline static styles). For unsupported rotated/skewed fields use validated supported overlay transform or an explicit accessible answer panel, not an unaligned input. Tab order follows authored field order or deterministic canvas order; no tab capture after activity ends. Native text editing keys, selection, copy/paste and screen reader announcements remain available. Never show answer keys in accessible labels, alt text, test logs visible to learner or tooltips.

## 7. Accepted answers and text normalization

Each blank has independent answer chips, any one accepted value sufficient. Source matching methods: Exact Text, Any Accepted Answer, Numeric Value, Numeric Tolerance and Ungraded Response. Text equality occurs after configured normalization; 'exact' here means exact normalized equality, not fuzzy spelling. Numeric answer variants may be represented by one numeric answer (5) rather than three textual aliases ('5', '05', '5.0'), subject to configured syntax. For open text disable grading and hide correct-answer chips; preserve dormant authored answers only if switching back is explicit and not exported as active grading data. Per-field mixed grading within an activity is an optional extension; baseline graded flag applies to whole activity. Reject empty accepted values unless a specific optional-field policy permits emptiness, proposed not graded by default. Duplicate normalized answers can produce warning and a merge offer but never silently remove creator text. Alternative valid translations or synonyms are explicitly listed. Do not fuzzy match spelling or infer semantic similarity.

Proposed normalization order: Unicode NFC if enabled, whitespace transform, optional punctuation removal, locale-aware lowercase if case insensitive, final NFC if enabled. Whitespace exact preserves all; trim removes leading/trailing; normalize trims and collapses whitespace sequences to one space; removeAll strips whitespace only when explicitly chosen. Ignore Whitespace toggle maps to Trim; advanced mode allows others. Preserve Tamil vowel signs, combining marks, virama, joiners and meaningful diacritics. Do not apply accent stripping, NFKC compatibility conversion, transliteration or language translation by default. Ignore punctuation is an advanced explicit policy using Unicode punctuation categories, not arbitrary symbol removal. Numeric comparison uses separate parser, never text case folding. Locale-aware case mapping needs a valid configured locale and deterministic supported fallback; invalid locale is config error. Render raw input exactly as typed, normalized string is comparison-only. Warn creators if an accepted answer becomes empty after normalization. Text input containing only whitespace is considered empty for required readiness unless a deliberate advanced whitespace exercise policy is supported.

```ts
function normalizeText(raw: string, p: BlankInputPolicy): string {
  let s = p.normalizeUnicode ? raw.normalize('NFC') : raw;
  switch (p.whitespace) {
    case 'trim': s = s.trim(); break;
    case 'normalize': s = s.trim().replace(/\s+/gu, ' '); break;
    case 'removeAll': s = s.replace(/\s+/gu, ''); break;
  }
  if (p.ignorePunctuation) s = s.replace(/\p{P}/gu, '');
  if (!p.caseSensitive) s = s.toLocaleLowerCase(p.locale);
  return p.normalizeUnicode ? s.normalize('NFC') : s;
}
```

Illustrative pure function; test exact Unicode whitespace set and locale behavior in target browser. Punctuation removal can leave new leading/trailing spaces; document this order in UI preview and apply identical algorithm to accepted and actual strings. Do not switch algorithms between player and preview.

## 8. Input restrictions and Unicode composition

Text permits letters, numbers, spaces and punctuation. Letters Only permits Unicode letters and marks; spacing optional explicit policy for words, not ASCII regex. Alphanumeric permits Unicode letters, marks and digits; optional spaces separately specified. Number is integer; Decimal supports fractional syntax; Multiline allows line breaks. Input type is syntax, not grading. Character limits use grapheme segmentation via Intl.Segmenter or a tested Unicode segmentation fallback. JS `length` counts UTF-16 units and Array.from counts code points, neither is sufficient for all Tamil or emoji graphemes. Auto limit uses source recommendations (one missing letter, one/two digits, word 20, sentence 100, paragraph 500/custom) as suggestions, not correctness; validate all accepted answers fit and warn before publish. Auto can derive a suitable limit based on template and accepted values; never silently truncate accepted values. Unlimited means no pedagogical limit but bounded platform safety limit (proposed 10,000 graphemes per field, configurable with tested resource budget). Minimum defaults to one for required fields; optional empty fields are permitted. Empty versus invalid versus wrong are separate statuses.

IME lifecycle: compositionstart begins ephemeral draft; input events during composition update visible control without final validation or truncation; compositionend commits once after the browser's final input event is reconciled. Deduplicate compositionend/input/blur/Enter events by response revision. Enter while composing must not submit. Preserve caret and selection during rerenders; use input events and composition events, not keydown filters as sole enforcement. Paste, speech-to-text input from device, native autofill and on-screen keyboard share the same restriction path. On invalid paste or overflow, reject edit with accessible explanation or retain flagged draft until correction; never silently cut a combining sequence. Proposed policy is reject overflow at committed edit boundary, keep previous valid draft, report limit; if IME cannot be reverted reliably, retain invalid draft but block commit until corrected. Backspace deletes previous grapheme or selected span for Studio Keyboard, using UTF-16 offsets mapped to grapheme boundaries. Do not prevent device accessibility services or OS IME use. Autocorrect/autocomplete disabled where permitted for spelling tests; browser/OS may ignore hints, disclose limitation.

## 9. Numeric parser and comparison

Do not use `parseInt`, `parseFloat` on arbitrary strings, implicit `Number('')`, `eval`, or loose equality. Validate full syntax first. Distinguish editing states (`-`, `1.`, empty) from committed values. Number accepts integer grammar, Decimal accepts configured decimal grammar; proposed canonical baseline uses ASCII digits and dot, no exponent or grouping separators, no Infinity/NaN, optional minus only when allowed. Locale-aware decimal separator and regional digits are source extensions: compile an explicit locale grammar, map recognized digits and decimal separator, reject mixed ambiguous grouping; avoid guessing whether `1,234` is decimal or grouping. Show examples for locale. Leading zeros policy applies to integer part; a permitted sign and decimal suffix do not change it. Numeric tolerance is absolute difference, finite nonnegative, zero exact; optional min/max inclusive input restrictions and max decimal places validated on syntax before conversion. `5.0` only matches numeric 5 if decimal syntax is enabled. `05` only if leading zero allowed. Negative zero compares equal to zero unless a specific signed-zero educational mode is added. For elementary integer exercises require safe integers; exact arbitrary precision decimals need a vetted decimal representation extension. For baseline decimal comparisons use finite IEEE values with explicit tolerance; if exact decimal curricular precision is essential use decimal/rational implementation rather than undocumented epsilon. Proposed baseline cap 15 significant decimal digits, and reject magnitudes outside documented safe range; allow broader range only after tests. Do not round entered values to make them correct. Decimal places constrain raw fractional digits, not numeric value after conversion.

```ts
function parseCanonicalNumber(raw: string, p: BlankInputPolicy) {
  const s = p.whitespace === 'exact' ? raw : raw.trim();
  const pattern = p.inputType === 'number' ? /^-?[0-9]+$/u : /^-?[0-9]+(?:\.[0-9]+)?$/u;
  if (!pattern.test(s)) return {ok:false as const, reason:'syntax'};
  if (!p.allowNegative && s.startsWith('-')) return {ok:false as const, reason:'negative'};
  const [whole, frac=''] = s.replace(/^-/, '').split('.');
  if (!p.allowLeadingZero && whole.length>1 && whole.startsWith('0')) return {ok:false as const, reason:'leadingZero'};
  if (p.decimalPlaces !== undefined && frac.length>p.decimalPlaces) return {ok:false as const, reason:'precision'};
  const value = Number(s);
  if (!Number.isFinite(value) || Math.abs(value)>Number.MAX_SAFE_INTEGER ||
      (p.inputType==='number' && !Number.isSafeInteger(value))) return {ok:false as const, reason:'range'};
  if (p.minValue!==undefined && value<p.minValue || p.maxValue!==undefined && value>p.maxValue) return {ok:false as const, reason:'range'};
  return {ok:true as const,value};
}
```

Illustration for canonical syntax; implement significant-digit budget and locale adapter separately, with explicit diagnostics. JS `$` can match before a terminal newline; production must require full match length or use end-of-input assertion, including exact-whitespace tests. Numerical whitespace advanced modes must not collapse internal digits into another number; restrict to exact/trim for numeric mode. Match each numeric answer using `Math.abs(parsed.value - expected.value) <= tolerance` only after configuration and input validation. Explicit boundary tests use chosen numeric representation; do not claim arbitrary precision.

## 10. Word Bank — token ownership and visual configuration

Source controls: enable, add text/number/canvas objects, remove, reorder, Tap/Drag/Both, Horizontal/Vertical/Wrap/Freeform, shuffle, reuse, used appearance Hide/Disable/Remain available, clear selected word, distractors. A token has stable identity independent of text. Two `apple` tokens are different resources; a token can appear visually once yet have unlimited reuse if configured. Display value and accessible label may differ from stored answer only through explicit authoring. For image tokens require readable label and an answer value. Generated bank items are ordinary scene visual objects or a rendered group, not extra activity clips. Token list and layout are authored configuration; availability is derived from runtime bindings. No copy of availability persisted separately.

A compact bank editor displays token thumbnails and count; plus opens text, number or canvas selection. Drag reorder changes authored order; shuffle changes per-activation visual order, never answer values or IDs. Reuse switch changes capacity. Tap to Fill: focus blank, tap eligible token, insert whole value. Drag to Fill: use shared drag gesture capture and target hit testing from 25; drop commits a token assignment rather than reparenting artwork. Ghost preview is ephemeral. Both methods invoke the same atomic `assignToken` command. No word concatenation by default; multiple-token composition is optional extension and must define separator, ordering and undo semantics. For baseline a bank token replaces the entire blank value. If replacement is impossible, retain previous response and ownership. Tapping with no active blank can focus first eligible empty blank only if explicitly configured; otherwise prompt learner to select field. Dragging outside cancels without consuming token or recording wrong attempt. Dropping on a full/locked/disabled blank rejects with accessible feedback. Valid but incorrect distractors are selectable and graded through the same validator, not silently disabled.

For non-reusable tokens, exactly one blank can own each token ID. Assigning a token to the same blank is idempotent. Replacing a token releases prior ownership and acquires new token in one transaction, validates syntax before mutation, and invalidates stale grading. Clearing a blank releases token; changing typed text after bank assignment releases it as soon as a committed edit differs from token value. A typed answer equal to a token does not reserve the token unless it came from a token assignment. In Both mode free typing therefore cannot be used to enforce token resource consumption; if the lesson requires one-time use of words, choose Word Bank-only and disallow typed edits. Reuse permits multiple ownership records without disabling token. `usedAppearance:'available'` may keep a consumed token visible but must not imply it is selectable when reuse is off; accessible disabled state and explanation are required. Locked correct blanks retain their assigned token until reset or permitted unlock. Undoing an assignment is runtime edit behavior, not project undo.

Feasibility before publish: for each enabled required graded bank-only blank build candidate token set after syntax and answer matching. With reuse enabled, each required blank must have at least one candidate. With reuse disabled, use bipartite maximum matching of blanks to distinct token IDs; greedy first-match may falsely report impossible. Example: B1 accepts apple or pear, B2 accepts apple; one apple and one pear suffice via B1→pear, B2→apple. Two blanks requiring apple and only one non-reusable apple is impossible. For optional fields ignore them for required feasibility but warn if consuming tokens in them could starve required answers. For count-based completion evaluate achievable matching count; mixed typing methods permit independent typed answers subject to keyboard feasibility. Do not automatically disclose answer combinations to students. Diagnostics should identify missing token supply to creator. Bounds on token/field counts and matching complexity must be tested; proposed defaults 100 fields and 300 tokens per activity, with no silent truncation of imported larger configurations.

## 11. Keyboard architecture

Source supports Automatic, Device Default, Studio Keyboard, Custom Keyboard and None. Keyboard Type: alphabetic, numeric, decimal, language-aware or custom; configured or device language; visibility on focus/always/hidden; key size small/medium/large; automatic/custom layout; Space, Backspace, Enter, Done; autocomplete/autocorrect; optional key sound; close after submit/input/manual. These are contextual controls, shown only for supported keyboard source. Native keyboard is default for text and multilingual writing. Input hints (`inputmode`, `enterkeyhint`, `lang`, `autocomplete`, `autocorrect`, `spellcheck`) are requests to browser/OS, not guarantees of layout. Use text input with numeric/decimal hints and custom parser instead of relying on `type=number` for leading zeros and localized editing. Native keyboard is not included in authored scene artwork or video rendering. For Studio Keyboard, display a runtime overlay with large accessible keys, preserve text focus and selection, use explicit InsertText/DeleteBackward/Done/Enter commands. Keys may emit multiple Unicode code points as one intended input, but still pass same restriction path. No raw keyboard logging. Studio Keyboard must not override OS accessibility or claim full Tamil IME support unless implemented and verified; native Tamil input is baseline.

Proposed keyboard policy extension: source, layout kind, locale, visibility, key-size preset, key rows of stable IDs and semantic action, optional key sound asset reference, closePolicy. Validate key values and supported actions; no arbitrary scripts. Numeric keyboard exposes minus and decimal keys only when permitted. Custom keyboard must permit every required bank-independent answer through available keys and supported editing; test reachability for simple literal key layouts, warn when composition behavior makes feasibility uncertain. None means non-typing method available, otherwise report blocking configuration error. Hidden Studio Keyboard does not automatically suppress native keyboard. Enter inserts newline in multiline by default; explicit Done or Ctrl/Command+Enter may commit if communicated. Never submit from Enter during composition. Close overlay on navigation, reset, activity cancellation and Test exit; restore focus to appropriate safe control. Key sound is optional, short, throttled feedback using shared audio engine, not a new audio subsystem and not required for progression. Do not play sound on every IME intermediate update.

## 12. Multiple blanks, focus, and input readiness

One activity can contain many independently graded fields. Shared I-track clip activates all eligible fields. Required field set, custom or automatic order, focus first/next, auto advance, individual versus whole activity validation, lock correct and partial feedback are source controls. Required/enabled are separate: disabled required field needs explicit future enablement rule and feasibility; default compile rejects unconditionally disabled required fields. Auto advance default off for text, optionally on for single grapheme exercises after valid committed input, never during IME composition. Focus next eligible field; skip locked, hidden, disabled or out-of-lifetime fields; if none, focus submit/continue. Focus alone must not count an attempt. Blurring an empty optional field does not grade. Optional filled fields may be evaluated for feedback but cannot prevent required-only completion unless author explicitly includes them in criterion. Empty required input triggers readiness message rather than incorrect validation or attempt count. A filled but syntactically invalid field remains not ready. Required fields should not be silently treated as optional when hidden; surface configuration warning and accessible recovery if unreachable in runtime.

Use runtime-derived field states: empty, editing, filled, invalidSyntax, committed, correct, incorrect, locked (lock orthogonal to grade). Field validity is derived from current value, grade is tied to validated response revision. Editing a correct unlocked field invalidates old grade immediately; no stale correctness check or count. Editing a locked field is rejected until authorized retry/reset. Keep validated per-field details in activation state or derived validation snapshot, not authored project. A field can be filled and syntactically valid but incorrect. Student-facing default appearance does not reveal expected answer; correct/incorrect colors plus icons and text when feedback enabled. Assessment On Submit hides correctness before submit; do not leak via token styling or disabled distractors.

## 13. Runtime state and commands

Extend kind-specific ActivityRun response as required; integrate existing registry and coordinator in 22, do not introduce another lifecycle. Proposed runtime shape (not persisted in project):

```ts
interface FillResponse {
  raw: string;
  revision: number;
  tokenId?: string;
  validation?: {revision:number; grade:'correct'|'incorrect'|'ungraded'};
  locked: boolean;
}
interface FillRuntimeExtension {
  fields: Record<string, FillResponse>;
  focusedBlankId?: string;
  bankOrder: string[];
  completedFieldRewardIds: string[]; // only if generic dedupe registry cannot represent scoped keys
}
type FillInput =
  | {kind:'focus';blankId:string}
  | {kind:'edit';blankId:string;raw:string;expectedRevision:number}
  | {kind:'commit';blankId:string;expectedRevision:number}
  | {kind:'assignToken';blankId:string;tokenId:string;expectedRevision:number}
  | {kind:'clear';blankId:string;expectedRevision:number}
  | {kind:'submit'};
```

Adapt baseline `responses:Record<string,string>` into a single field map through runtime initialization; do not keep both writable. Reward identity belongs to generic event ledger, preferred over specialized reward IDs. Composition state, selection ranges, pointer captures, keyboard overlay and draft text are ephemeral input adapter resources keyed by session generation; authored scene objects unchanged. Store only committed runtime responses necessary to activity; optional current draft may be shown locally and must be reconciled before validation. Compile immutable configuration, normalized answer sets, field and token indices and role eligibility. Initialize with empty answers, derived token order from seeded shuffle, zero validated results. If prefill is added later, distinguish authored sample content from actual student answer; source does not require prefilling graded fields. Generic handler validates configuration, initializes state, accepts/reduces typed input, reports readiness, validates snapshot and resets. InputContext includes session/generation/sceneVisit/activation/attempt/event IDs; reject stale callbacks, inactive field, locked input, mismatched revisions or wrong interaction method. Shared coordinator owns attempts, semantic events, score, feedback, navigation and completion. Do not directly execute side effects from React `onChange` or validator. Renderers derive overlays from response and actions; no permanent mutations to text object's original string, asset or transforms.

## 14. Validation checkpoints and results

Source offers Instant and On Submit. Instant means validate after explicit committed answer (Done/Enter, eligible blur, token assignment or deliberate single-cell auto-commit), never every character. Proposed default for ordinary text is Done/Enter; optional blur commit must deduplicate with Done and pointer-triggered submit. For single-character exercises commit automatically once a completed grapheme reaches intended length if enabled; IME composition must have ended. For numeric input, `-` and `1.` are incomplete, no incorrect feedback until deliberate commit with complete syntax. On Submit evaluates snapshot of all required and any filled optional fields after ready gate. Explicit Check All Answers control (generated or assigned canvas object) should be focusable, labeled and enabled only when submission allowed; if not ready show missing/invalid field status and focus first affected field. Button can remain actionable to reveal readiness errors rather than inaccessible disabled control, subject to shared gating policy. It does not emit answerSubmitted until accepted.

Field validation: resolve policy; distinguish empty/invalid from valid answer; ungraded returns ungraded; text compare normalized accepted text; numeric compare parsed value against finite accepted numeric values and tolerance; any match correct. Mixed text/numeric accepted answers for one field require explicit authoring policy; baseline prohibit incompatible key types. Whole activity: all required correct = correct and requiredSatisfied; some required correct = partial if partial enabled, otherwise incorrect; none correct = incorrect. Optional correctness details independent. For per-field instant checkpoint a field can be correct while activity remains active; final completion requires actual current required set. If partial correctness disabled do not reveal per-field grading in deferred assessment unless feedback explicitly configured. Report current correct, incorrect, filled, remaining counts derived from valid revisions; never accumulate count across edits. Numeric tolerance affects only correctness, not syntax restrictions. Grading uses stable blank IDs, not display order or focus.

```ts
function gradeBlank(raw: string, answers: readonly AcceptedAnswer[], policy: BlankInputPolicy, graded: boolean) {
  // validateInput returns empty/invalid/valid and parsed numeric value if applicable.
  const input = validateInput(raw, policy);
  if (input.kind !== 'valid') return {kind:'notReady' as const, reason:input.kind};
  if (!graded) return {kind:'ungraded' as const};
  const match = answers.some(a => a.kind==='text'
    ? input.valueKind==='text' && normalizeText(raw,policy)===normalizeText(a.value,policy)
    : input.valueKind==='number' && Math.abs(input.value-a.value)<=a.tolerance);
  return {kind:match?'correct' as const:'incorrect' as const};
}
```

Pseudocode uses existing AcceptedAnswer and proposed restriction helper. Precompile accepted normalized values for performance; no comparison on every render. Config errors and infrastructure errors are not incorrect student answers. Use shared single-flight submission transaction, commit coherent result and emit events after snapshot state is consistent. Field-specific checkpoint event payloads must include relevant field ID, response revision and validated typed value. Aggregate result event and completion emitted only at configured semantic checkpoint; avoid duplicate correct rewards from field and aggregate events. Attempt semantics: manual submission increments one attempt for accepted whole activity submission; individual instant validation may increment per accepted field commit (proposed explicit checkpoint policy). Do not count focus, rejected input, missing required fields, typing events, or duplicate commits. Track field attempts separately only with schema extension and clear UI labels.

## 15. Interaction States, visual feedback and dynamic targets

Integrated storyboard states from source: Before (activation), Typing (focus/input), Filled (nonempty response), Correct, Incorrect, Partial (multi-blank and enabled), Hint and Completed. Before/Correct/Incorrect/Hint/Completed reuse generic rules. Typing/Filled are contextual derived previews by default; executable events for focus, committed input or filled transition require typed event-registry extensions. Do not dispatch side-effect actions for every keystroke; trigger a semantic focus or committed-change event, rate limit explicitly if needed. Ungraded hides Correct/Incorrect/Partial state cards. Author state preview is a temporary simulation, not actual learner input or project mutation. Select state, inspect canvas projection, add actions with shared picker; event rules remain canonical. Field default, focused, filled, correct and incorrect appearances reuse design and visual action contributions. Respect reduced motion and color-independent feedback. Correct blank may display check icon, outline, optional lock and success voice; incorrect shows neutral retry text, bounded shake or hint. Do not apply aggressive flashing to child activities.

Dynamic action targets from source: Active Blank, Submitted Blank, Correct Blanks, Incorrect Blanks, Empty Blanks, Remaining Blanks, All Input Fields, Selected Word, Word Bank, Another Object. Resolve event-bound targets from committed event snapshot; Active Blank refers to focus at event boundary, Submitted Blank to the validated field (or a set for aggregate; use explicit target cardinality). Correct/Incorrect use validation details tied to revisions. Remaining means required not satisfied, not all empty. Selected Word is token assignment source if present; missing token target is inapplicable, no unrelated fallback. Bank group is an explicit object reference or eligible member set. Dynamic target expressions need extension to existing action target union; validate action accepts target cardinality/type. Stable ID deduplication, deterministic authored order, bounded fan-out and activity lifetime checks. If target became ineligible before execution, skip with diagnostic or use authored cancellation policy; do not retarget current focus silently. Field content must be changed only through response commands, not Change Text action on underlying authored question. A Data-bound display of answer is separate from active editable field; do not create feedback loops between display and input.

## 16. Data, Variables and scoring

Use 20 Data Engine, not separate score state. Source examples: award 10 per correct blank; store name/text response in variable; store numerical answer in Number variable. Creator chooses Data → Increase Variable, Score, +10, execution once per correct blank per activity activation. Generic `once per activity` alone is insufficient for three independent field rewards; extend dedupe scope with field ID (and optionally rule ID) to permit each field once. Do not reward repeat editing, focus changes, retries, duplicate event delivery or revalidation of locked correct fields. If scoring only on completion, attach a once-per-activation rule to completion instead of three per-field rules. If both field and completion rewards intentionally configured, show total expected reward preview and clarify additive semantics. No implicit points on correct answer; all rewards explicitly authored data actions. Resetting response does not automatically reset project score; restart full session or explicit score reset action required. Retry may preserve correct rewards and locks; ledger persists for activation. For lesson-wide once-per-field reward across scene revisits, use lesson scope with stable activity/field IDs as explicit policy. Atomic data actions read committed value, emit variableChanged once, and re-evaluate relevant conditions after transaction. Never add points twice from shared Mapping and storyboard projections.

Built-in data requested by source: Active Field, Current Input, Submitted Answer, Character Count, Total Fields, Filled Field Count, Correct Blank Count, Incorrect Blank Count, Remaining Required Blanks, Attempt Count, Used Word Bank Items, Input Valid, Activity Completed. Use typed read-only selectors; unsupported fields extend built-in registry. Current Input and Active Field refer to current eligible focus, empty/null if none; Submitted Answer comes from immutable event snapshot, not later edited value. Character Count counts graphemes. Used Word Bank Items derived from token ownership, with explicit distinct token IDs versus assignments depending on display. Input Valid means restrictions satisfied, not correct. Dynamic displays bind directly to built-ins for progress; do not create redundant counter variable. Score/lives/stars are authored variables. Store textual response via typed Text variable assignment; numeric via parsed Number, never permissively coerce raw string. Event-relative operand types and field-scope references need explicit registry support; only offer compatible data actions. Escape raw learner text in UI and export, never HTML interpretation. Avoid raw answer values in telemetry/debug logs by default; creator Test may inspect synthetic inputs locally. No automatic persistent student-name collection. For personalized stories, use explicit safe data binding and configured session scope; avoid transmitting learner content externally without a separately authorized design and privacy review.

## 17. Retry, Reset, completion and feedback barriers

Source retry policies: Keep Answer, Clear Incorrect, Keep Correct, Clear All; allow retry, unlimited/custom attempt limit, lock correct, replay instructions, autofocus first incorrect, restore unused bank words, exhausted actions Show Answer/Explanation/Complete/Navigate. Define Keep Answer as retain raw values and allow editing unlocked fields; Clear Incorrect clears fields graded incorrect (and releases tokens), leaves unvalidated draft per explicit policy; Keep Correct preserves currently validated correct fields and clears remaining fields; Clear All empties all and releases all ownership, including locks. Retry resets stale feedback contributions and per-attempt in-flight state, not generic activation reward ledger. Preserve historical attempts unless full restart policy explicitly resets them. On exhausted attempts, execute authored bounded feedback and permitted terminal completion or navigation; do not deadlock a blocking scene. Showing answer requires explicit policy, not automatic after each wrong result. Hints do not grade or count attempts. Replay audio via shared action engine with stop/cancel policy. Focus first incorrect eligible field after retry feedback completes. Reset and Retry must be semantically distinct shared lifecycle commands, not direct component clear.

Completion modes from source: All Required Blanks Correct (default graded), Answer Submitted (default open response), Required Correct Count, All Fields Filled, Continue Button, Custom Condition. Map existing shared completion `correct`/`allRequired`, `submitted`, `manual`, `condition`. Required Correct Count needs typed condition or new completion discriminant; all filled requires valid values not merely nonempty, suitable for ungraded and must not imply correctness. Manual Continue uses accessible control and authored prerequisites; if manual is intentionally independent of grading, UI states that. `requiredCorrectCount` validated against attainable required field count; optional field participation explicit. All required fields correct means current validated correct revisions, not historical successes. Completion committed once per activation and disables further input by default. Wait for Feedback uses shared barrier: immediate, afterBlockingActions or manualContinue. Required bounded feedback on feedback clock while scene paused; no endless loop in awaited action group. Continue action resumes scene through scheduler after required group settles. Navigation cancels activity and pending input, not score rollback. No fabricated fixed activity duration; authored timeline span determines activation/lifetime, learner may spend arbitrary time waiting at barrier. Optional timer controller follows 20 clock scope and explicit timeout policy.

## 18. Timeline, Mapping and real-time lesson example

V tracks contain question, fields, word bank group, hen and hint text. I track has one Fill Blanks activity clip for all blanks. A tracks contain scheduled narration. Runtime typed responses and keyboard are not clips. At 0–3s hen explains; at 3s question/fields appear; at 5s activity activates and pauses scene; learner focuses and commits answer; validation emits result; shared event rules award points and update feedback; after all required correct and awaited feedback, release barrier at 5s. Timeline audio pauses by default on blocking activity, event-triggered hint/correct voice continues on feedback clock. A nonblocking configuration must ensure field eligibility until activity deadline; incomplete deadline behavior explicit via 22. Seeking reconstructs visuals but never submits or awards score; Test Interaction uses fresh isolated runtime session. On navigation close keyboard, cancel drag, invalidate pending composition and submission callbacks, stop scope-owned audio and release focus. Preserve authored scene duration regardless of learner wait.

Example fixture: question A hen lays [B1]; A cow gives [B2]; A dog has [B3] legs. Accepted answers B1 eggs, B2 milk, B3 four or numeric 4 represented consistently (for text field accept text 'four' and '4'). Word bank eggs, milk, four, leaves, water; nonreusable; tap/drag; all required; On Submit; partial feedback on; Keep Correct retry. Data Score initial 0. On first submit eggs, water, four: B1 and B3 correct, B2 incorrect; score +20 if per-field reward extension enabled; lock B1/B3 after validation; release water if retry clears incorrect. Next B2 milk: aggregate correct, +10, total 30; complete, clap and celebration, resume. Repeated Submit after completion is ignored. If reward scope not extended, configure once-per-completion +30 instead of pretending per-field rewards work. Mapping advanced rule: on incorrect aggregate, if Attempt Count >= 3 show hint; on Submitted Answer typed Number >= threshold choose next scene, with explicit ungraded completion if used as preference input. Simple accepted answers, keyboard restrictions and word bank controls belong in Properties, not required graph nodes.

## 19. Persistence, references, privacy and migration

Project stores configuration, asset/object references, field order, token definitions, grading policies and event rule IDs. Runtime responses, selection, validation, token usage, focus, composition and attempts do not enter project autosave. Local Test uses disposable session; exit clears typed data and closes keyboard. Reopening project restores authored fields and answers only. Learner response persistence is Session by default; configured storage is extension with explicit product privacy/retention design, scope and consent controls where applicable. Do not silently store raw text in exports, local analytics, error logs or crash dumps. Project archive may contain authored answer keys; interactive client-side package necessarily contains local validation information unless server grading is added; do not claim assessment answer-key secrecy or tamperproof scoring. Separate author export and learner runtime metadata; remove author-only guides from visible output. Linear video export uses explicitly chosen visual state and no fake typing unless authored; interactive package supports real input.

Dependency checks on delete field object, question text, word bank object, audio, submit button, variable or scene. Show affected activities/rules and repair options. Deleting token changes feasibility; validate before publishing. Deleting blank removes role and repair field-specific conditions/events/targets; never dangling dynamic references. Duplicating activity remaps field IDs, bank IDs and cloned object/rule references while retaining intended shared assets; no collisions with original reward identities. Editing accepted answers is undoable authored command; do not change running immutable preview snapshot; prompt restart. Rename display label preserves IDs. Persist through 04 versioned local repository and atomic command transactions, verify save/reload exact Unicode strings. Import untrusted strings with size limits, schema validation and safe rendering; no HTML insertion. Unknown advanced settings unsupported by older player must report compatibility error, not silently accept wrong answers. Migration tests include legacy whitespace true/false, number settings, method and Unicode normalization; preserve authored original value and report unsupported fields.

## 20. Implementation structure and delivery plan

Follow 01 React/TypeScript/Vite/SCSS/BEM and 02 architecture. Proposed feature paths adapt to actual repo: `features/activities/fillBlanks/authoring`, `features/activities/fillBlanks/ui`, `engines/interaction/handlers/fillBlanks`, `engines/interaction/input/text`, `adapters/input/native`, `adapters/input/studioKeyboard`, `domain/schemas`, `application/commands`, `registries/activityRuntime`, `registries/activityUI`, tests. Reuse property section, thumbnail grid, answer chip editor, segmented controls, object picker, shared action picker, state strip, drag adapter, input labels and error message primitives. Suggested components: FillBlanksInspector, BlankList, BlankInspector, AcceptedAnswerChips, WordBankEditor, KeyboardSettings, BlankRoleOverlay, StudentBlankInput, StudentWordBank, StudioKeyboard, FillBlanksFeedback. BEM examples `.fill-blanks-inspector__field-list`, `.blank-input--invalid`, `.word-bank__token--used`; use SCSS tokens, no inline static styles, dynamic geometry only via renderer adapter. Runtime handler is pure and React-independent. Avoid one component per template, excessive rerenders from keystrokes, duplicate validation in UI and engine, direct localStorage writes or timers in leaf components. Native overlay uses controlled/uncontrolled draft strategy compatible with IME, commit to shared reducer at defined boundary; test caret stability. Memoize compiled accepted answers and token feasibility; run expensive author validation in bounded worker if necessary. Mock fixture must be labeled; actual input, validation, local persistence and preview should work with no backend. No fake audio, keyboard capability or success states.

Implementation order: (1) audit repository, identify current fillBlanks config and runtime; (2) add migration and diagnostics; (3) pure normalization/parser/grade helpers with unit tests; (4) registry handler and lifecycle integration; (5) native inputs and accessibility; (6) author field creation and accepted chips; (7) word bank ownership and drag/tap; (8) feedback, score and Mapping; (9) keyboard source baseline, then extensions; (10) timeline pause/resume, cancellation and seek tests; (11) persistence and export checks; (12) advanced locale, custom keyboard and per-field event extensions after baseline passes. Each stage must run typecheck, lint, unit/integration tests and relevant browser tests; do not mark done merely from static mockup. Use Vitest, React Testing Library and Playwright as specified in 37 later; manually test Tamil IME and mobile keyboards because synthetic browser events do not fully reproduce OS composition. No exact dependency versions asserted without repository verification.

## 21. Acceptance and regression matrix

All cases below are test requirements, not claimed passing. Use fixtures with deterministic seed, fake scheduler and real browser tests where needed.

| ID | Scenario | Expected |
|---|---|---|
| FB01 | Add blank on canvas | Stable field and object references, one undoable command |
| FB02 | Convert selected word | Explicit answer confirmation, no leaked original word |
| FB03 | Undo conversion | Original text/style restored; role removed |
| FB04 | Select different field | Only contextual inspector changes |
| FB05 | Remove role | Artwork retained unless explicit delete |
| FB06 | Rename/reorder field | Correct answers stay attached to stable IDs |
| FB07 | Multiple accepted answers | Any configured matching value succeeds |
| FB08 | Case sensitive Apple/apple | Distinct when on |
| FB09 | Case insensitive Apple/apple | Equal when off |
| FB10 | Trim outer spaces | Accepted when trim enabled |
| FB11 | Exact whitespace | Outer spaces not ignored |
| FB12 | Normalize repeated spaces | Collapsed only when configured |
| FB13 | Remove all spaces | Only explicit advanced mode |
| FB14 | Ignore punctuation | Only configured Unicode punctuation stripped |
| FB15 | Canonically equivalent accents | NFC comparison when enabled |
| FB16 | Tamil composing word | No premature truncation or grading |
| FB17 | Tamil grapheme limit | Whole grapheme retained, not code-unit split |
| FB18 | Emoji grapheme limit | Combined emoji counts per segmentation policy |
| FB19 | Paste over limit | Clear rejection or flagged draft, no broken grapheme |
| FB20 | IME Enter | No submit while composition active |
| FB21 | Compositionend plus input | One committed revision, no duplicate attempts |
| FB22 | Caret editing | Selection preserved during rerenders |
| FB23 | Letters Only Tamil | Valid letters/marks accepted |
| FB24 | Numeric empty string | Not zero, not ready |
| FB25 | Numeric 5abc | Rejected syntax |
| FB26 | Numeric 5e0 | Rejected canonical grammar |
| FB27 | Numeric 05 | Respects leading-zero policy |
| FB28 | Decimal 5.0 | Accepted as 5 only with decimal syntax |
| FB29 | Integer 5.0 | Rejected if integer-only |
| FB30 | Minus sign alone | Incomplete edit, no grading |
| FB31 | Negative value disabled | Rejected |
| FB32 | Min/max boundary | Inclusive configured bounds |
| FB33 | Decimal places | Raw fractional digit limit enforced |
| FB34 | Tolerance boundary | Matches specified numeric representation/policy |
| FB35 | Nonfinite/unsafe number | Reject with reason |
| FB36 | Exact mode trailing newline | Reject numeric full-match failure |
| FB37 | Locale comma decimal extension | Parse only explicit grammar, reject ambiguity |
| FB38 | Bank tap and drag | Same atomic assignment result |
| FB39 | Same token twice | Idempotent or capacity rejection, no duplicate ownership |
| FB40 | Replace token | Release old and acquire new atomically |
| FB41 | Invalid replacement | Previous response and ownership retained |
| FB42 | Clear field | Token availability restored |
| FB43 | Edit token-filled field in Both | Ownership released on changed committed value |
| FB44 | Reuse enabled | Same token can fill multiple blanks |
| FB45 | Duplicate text tokens | Separate stable IDs and capacity |
| FB46 | Bank impossible assignment | Publish diagnostic using matching |
| FB47 | Alternative matching feasible | No false greedy failure |
| FB48 | Distractor | Selectable, graded incorrect not hidden |
| FB49 | Drop outside | No mutation or graded attempt |
| FB50 | Shuffle | Stable answer identity and seed |
| FB51 | Locked field | Edit, token assignment and drag reject |
| FB52 | Optional empty field | Doesn't block required readiness |
| FB53 | Disabled required field | Blocking author diagnostic unless reachable enable policy |
| FB54 | On Submit before readiness | Missing/invalid status, no attempt |
| FB55 | Instant typing | No grade until semantic commit |
| FB56 | Done plus blur | One accepted commit |
| FB57 | Partial result | Correct current count, no premature completion |
| FB58 | Edit previously correct unlocked | Stale grade invalidated |
| FB59 | Keep Correct retry | Correct values/locks/tokens preserved |
| FB60 | Clear All retry | All response state cleared; rewards not repeated |
| FB61 | Open response | Ungraded, no wrong feedback |
| FB62 | Per-field score | Once per field per activation, no aggregate double reward |
| FB63 | Completion-only score | One completion reward despite repeated submit |
| FB64 | Blocking activity | Scene time held until completion/feedback |
| FB65 | Feedback voice during pause | Uses feedback clock, not scene clock |
| FB66 | Seek past activation | No submit or reward |
| FB67 | Navigate mid-composition | Late events ignored; keyboard closed |
| FB68 | Test exit/reopen | No learner responses in authored project |
| FB69 | Save/reload Tamil answer | Exact authored string preserved |
| FB70 | Delete referenced token/object | Dependency warning and repair |
| FB71 | Keyboard-only selection | Reach every field and bank token |
| FB72 | Screen reader | Labels, required/error status, no answer leak |
| FB73 | Zoom and resize | Input overlay stays aligned |
| FB74 | Native mobile keyboard | Appropriate hint, no claimed guaranteed OS layout |
| FB75 | Custom keyboard unavailable answer | Creator feasibility warning |
| FB76 | Learner input markup | Display as text, no execution |
| FB77 | Legacy migration | Stable IDs, documented whitespace and method mapping |
| FB78 | Published interactive package | Same validation as Preview |
| FB79 | Raw response telemetry | Omitted by default |
| FB80 | Exhausted attempts | Authored recovery/terminal behavior, no silent freeze |

## 22. Release gates and unresolved decisions

Source-derived requirements: ten templates, direct visual editing, six input types, answer chips, configurable case/whitespace, word bank with tap/drag/reuse/shuffle, keyboard source and settings, multi-blank validation, feedback states, dynamic targets, Data actions, completion and retry, one I-track activity. Approved workspace supersedes older diagrams that might suggest a right-side inspector. Earlier 03 baseline is narrower: Both, field overrides, required/enabled fields, advanced keyboard, token ownership, punctuation and locale-aware numeric syntax, specialized event payloads, field reward scope and advanced completion must be explicit schema/registry extensions. Baseline typing, token methods individually, simple text/number/multiline and accepted answers can ship first only if clearly labeled and unsupported source requirements remain visible in roadmap. Numerical bounds, grapheme fallback, case/whitespace normalization order, numeric representation, IME commit policy, focus behavior and feasibility algorithm are proposed engineering decisions; verify against repository and actual target browsers. No automatic semantic grading, AI translation, custom keyboard completeness, exact arbitrary-precision decimal behavior or secure server assessment is promised. Confirm whether `5.0` must be accepted in integer exercises; proposed strict integer input requires decimal mode for fractional notation, even when numeric value is integral. Resolve this explicitly with product owner if existing behavior differs.

Definition of done: creator can build missing word, numeric and multi-blank bank activities visually; save/reload and undo; enter Tamil text without composition loss; use keyboard/touch and bank alternatives; validate correct/incorrect/partial/ungraded; retry and score once; pause/resume scene; Test and player share same evaluator; diagnostics prevent impossible required blanks; no project data polluted by learner input. Advanced features only marked available after corresponding migration, adapters and tests pass. Document 29 will cover Counting using the same activity lifecycle and data engine.
