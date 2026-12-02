# Canopy Studio — 32. Voice Answer Activity

**Status:** Implementation specification, not an implemented feature. **Stack:** React, TypeScript, SCSS/BEM, reusable components, local persistence and replaceable mock/real service adapters.

**Dependencies:** 03 Data Models, 04 State and Persistence, 06 Workspace UI, 09 Property Panel, 15 Timeline, 16 Shared Action Engine, 19 Audio and Narration, 20 Data Variables Conditions, 21 Mapping and Events, 22 Interaction Engine, 28 Fill Blanks; coordinate with 35 Playback and 36 Export.

**Source:** `Pasted markdown (15).md`, Canopy Studio — Voice Answer Activity, all 32 source sections. The eight templates, three modes, visual-first controls, recording presets, feedback, fallback and privacy requirements below retain the original intent. Technical contracts, capability gates, failure semantics and limits are proposed engineering decisions. No actual speech provider or application repository has been verified. Schema extensions listed here must be implemented and migrated explicitly, not assumed to exist.

## 1. Objective and non-negotiable principles

Enable children to answer questions by speaking, repeat words, identify objects, practice languages and provide open spoken responses. A creator places a microphone on the existing scene canvas, adds expected answers, selects a language, sets recording limits and uses familiar feedback actions. No scripting, complex form, separate voice workspace or permanent right-side panel. Scene mode combines interactive and video content; Design mode edits artwork only.

Use one voice activity handler with three grading modes, not eight independent recording engines. The generic Interaction Engine owns activation, validation, attempts, completion, retry, cancellation and playback release. Voice-specific services manage recording, recognition and assessment. Text answer validation reuses 28. Narration generation from 19 is not speech recognition and cannot substitute for it. Student recordings are never authored assets by default.

A microphone must never activate from a timeline marker, scene-start rule, auto-play, hint, or permission result without a still-valid intentional recording request. Recognized words do not prove phonetic correctness. Recognition confidence is not a pronunciation score. Ungraded recording is not a correct answer. Technical failure is not an educational mistake. No fake waveform, transcript, provider score or supported-language claim in production. Mock results must be explicitly labeled. No provider keys or child audio in project JSON.

## 2. Templates and modes

| Template | Example | Mode / validation |
|---|---|---|
| Identify an Object | Apple image → say Apple | Transcript, alternatives |
| Repeat a Word | Listen to Elephant and repeat | Transcript, exact word or alternatives |
| Pronunciation Practice | Say Butterfly | Specialized assessment |
| Mathematical Answer | 2 + 3 → Five | Numeric value |
| Read Aloud | The sun is bright. | Sentence matching or supported reading assessment |
| Tamil Vocabulary | Elephant → யானை | Tamil transcript |
| Translation | Apple → ஆப்பிள் | Accepted translated words |
| Open Voice Response | Tell me about your day | Ungraded recording or explicit teacher-review extension |

| Inspector section | Spoken Answer | Pronunciation | Open Response |
|---|---|---|---|
| Expected Words | Required | Reference text instead | Hidden |
| Recognition language | Required | Assessment locale required | Optional recognition, locale if used |
| Recording limit/method | Yes | Yes | Yes |
| Pronunciation tolerance | Hidden | Capability gated | Hidden |
| Reference audio | Optional | Recommended | Optional prompt only |
| Retry and playback | Yes | Yes | Yes |
| Alternative text | Same answer grading | Separate alternative outcome, not pronunciation pass | Optional ungraded text |
| Correct/Incorrect states | Yes | Yes | No |
| Completion | Accepted answer | Assessment requirements | Submitted recording |

Read aloud is a template, not an independent grading mode. A template initializes editable settings and canvas objects, then uses the same activity type. Changing mode requires validation and an explicit repair of incompatible completion rules, feedback rules and reference fields. Preserve inactive settings in an editor draft only if supported; no stale incompatible fields in executable config. Do not destroy authored work without confirmation.

## 3. Workspace and creator workflow

Use the approved Scene | Design workspace. Left rail Scenes, Layers, Assets, Activities, Data, Properties, Mapping; single resizable contextual panel, center canvas and contextual toolbar, interaction-state strip above timeline. No permanent right inspector. Add Voice Answer by clicking template or dragging it into the canvas. Create a timeline activity clip on an I track and its microphone control in one undoable command. Use existing object ownership rules, stable IDs and timeline lifetimes. An imported artwork is not automatically a microphone control; explicitly assign a supported interactive control role.

1. Compose the question with text, character, image, optional narration. Example hen displays apple and asks what fruit this is.
2. Add Voice Control via Activity Library. Position, resize and style with existing Design Properties. Assign existing eligible object or create a generated accessible button; optional separate Stop button.
3. Mark microphone role by clicking the object on canvas or selecting its thumbnail in the contextual panel. Assign optional recognized-text target, reference audio, retry button, alternate input and recording indicator. Highlight assignment only in editor.
4. Choose mode and enter expected answer chips (`Apple`, `An apple`, `It is an apple`) or reference text; validate alternatives immediately.
5. Select locale, recording presets and response controls. Capability status visible beside locale or pronunciation mode; unsupported capabilities produce repair guidance.
6. Select Before, Listening, Processing, Review, Correct, Incorrect, Retry, Unavailable, Completed and relevant specialized states in Interaction States strip; add existing action cards.
7. Test Interaction starts isolated runtime. Default test may simulate recognized text with fixture controls clearly labeled Mock. Real microphone test requires explicit opt-in, provider availability and disclosure.

### Panel layout

Dark workspace #14141C, panel #1C1C26, elevated #242430, borders #343440, accent #8B7CF6, selected #B6A5FF, text #F2F2F5, secondary #9B9BAA. Inter, 12–13px labels, 28–32px compact controls, 16–20px icons. Default 320px panel; responsive 280–420px. Reuse SectionHeader, ObjectPicker, AnswerChips, SegmentedControl, ToggleRow, DurationPreset, ActionCard, InlineWarning, CapabilityBadge and Disclosure. Do not turn the inspector into a long form. Advanced settings collapsed. Use icon cards for three modes, answer chips, recording presets, a live layout preview and short rows. Text alternatives, explicit labels and keyboard access for all controls. Preview waveform is illustrative unless actual audio samples exist. No fake active recording indication in authoring state.

## 4. Main dynamic properties

| Section | Controls | Default proposal |
|---|---|---|
| Voice Control | Selected canvas object thumbnail, pick/replace | Template control |
| Answer Mode | Spoken Answer / Pronunciation / Open Response cards | Spoken Answer |
| Expected Words | Editable chips; add, remove, reorder | At least one for graded transcript |
| Language | Inherit project / supported locale override | Project locale, explicit if unavailable |
| Recording | 5, 10, 15, 30, 60s, Custom | 10s |
| Recording Method | Tap start/stop, press/hold, separate buttons | Tap start/stop |
| Pronunciation Tolerance | Flexible, Normal, Strict, Custom | Flexible where supported |
| Retry Allowed | Toggle; maximum attempts | On, unlimited |
| Playback Recording | Toggle; before submit/after feedback/both | On where feasible |
| Alternative Text Answer | Toggle and assign input | On for ordinary word matching |
| Show Recognized Text | Toggle and target | On for practice |
| Completion | Summary with contextual editor | Accepted answer matched |
| Add Action | Existing Action selector | No implicit score |

The preview shows actual question and selected microphone style, timer placeholder, reference/recorded playback controls when applicable. Do not start real media from property selection. Editing the source locale must not silently translate answer chips; warn if mismatched and let creator revise. Changing template must not overwrite existing artwork without confirmation. Numeric entries use controlled input drafts, validate on commit; one history transaction per committed change. Advanced settings: matching, normalization, reference audio, minimum duration, silence timeout, recognition timeout, confidence policy, review, correction, custom control style, timer/countdown, waveform, retry, background audio, completion, privacy.

## 5. Accepted answers and pure validation

Baseline 03 `AcceptedAnswer = {kind:'text';value:string} | {kind:'number';value:number;tolerance:number}`. Reuse the text/numeric comparator of 28. Do not implement recognition inside comparator. Input is final confirmed transcript or explicitly submitted alternative text, immutable answer configuration and locale. Output is a typed validation result with diagnostics and optional matched answer ID/index. Runtime does not call arbitrary JavaScript or use an LLM to decide whether a child's answer is correct.

| Matching method (source) | Semantics |
|---|---|
| Exact Word | Entire normalized response equals one word; no substring |
| Any Accepted Answer | Entire normalized response equals any alternative |
| Exact Sentence | Entire normalized response equals expected sentence |
| Contains Keyword | Match a complete locale-aware token or phrase |
| All Required Keywords | Every configured token/phrase occurs; no order unless explicit |
| Numerical Answer | Strict supported number parse then numeric comparison |
| Ungraded | No correctness evaluation; valid submission only |

Exact word, alternatives, sentence and numeric comparison can share 28 baseline comparators. Keyword matching requires explicit typed extension, clear warnings and locale-aware segmentation; `This is not an apple` contains apple and should not pass an apple identification question by default. Never strip negation or use substring matching by default. `pineapple` must not satisfy `apple`. Do not automatically remove all stop words, stem words, translate or accept synonyms. Creator can add valid alternatives. Use NFC Unicode normalization, configurable case sensitivity, whitespace trim/collapse, punctuation handling; avoid removing Tamil vowel signs, combining marks or meaningful punctuation indiscriminately. Adopt 28 normalization semantics, document locale fallback and tests. Exact comparison for scripts without case is unaffected. Empty string after normalization is invalid config or no usable response, not a correct answer. Keep original recognized text for current review only; normalized value is derived. Never overwrite the displayed transcript with expected answer.

Numeric voice answers: configure finite numeric expected value and nonnegative tolerance. Example `five`, `5`, `Five.` may map to 5 with supported locale parser. `fifty` is 50, `five hundred` is 500 where supported. `five or six`, `not five`, `5 apples` must not be silently accepted as pure numbers. Require complete-token parse with locale-specific dictionary/grammar and supported numeric bounds; ambiguous or unsupported grammar returns unable-to-parse and offers retry/clarification instead of pretending success. Typed fallback uses 28 number input rules. Tamil number words require actual locale parser and fixtures; do not claim universal number-word parsing. Zero is a valid numeric value. Distinguish no speech from spoken zero.

Fixed or variable answer source is an extension using typed ValueRef. Evaluate and snapshot expected answers at activation; avoid changing correct answer mid-recording. Validate type, scope and value before activation. Variable may contain personal response only under policy in section 17; it is not automatically synced. Reference audio uses existing audio asset or author-generated speech via 19; generated audio saved once at authoring, not regenerated while student answers.

## 6. Language and capabilities

The source lists English (India) en-IN, Tamil (India) ta-IN, Hindi hi-IN, Telugu te-IN, Malayalam ml-IN, Kannada kn-IN as illustrative options. These are locale identifiers, not promises of provider support. List capabilities by provider, mode and locale. Keep project language inheritance separate from explicit activity override, reference narration locale and alternative text locale. Language changes are undoable, do not silently change accepted answers. Multiple recognition languages and automatic language detection are optional advanced extensions, not default. Do not infer student's language from accent or identity.

Capability probe reports available capture, secure-context requirements, supported recognition and assessment locales (known, unknown or unsupported), local vs remote processing, recording format support, playback ability, actual confidence availability and assessment metrics. Browser API presence does not guarantee service access. Unknown availability means warn and test, not green success. No real provider selected by this spec. Browser speech recognition may use a remote service, may not support audio input from recorded blob, may have its own microphone lifecycle. Do not claim offline support. Select a compatible adapter path before capture; no silent switch to an external provider. A recognition-only live adapter that cannot expose recorded audio must disable recording playback, not synthesize fake audio. If required mode unavailable, creator can explicitly change mode or configure alternate path; publish preflight must fail when no valid required route exists.

Tamil test fixture: prompt `இது என்ன விலங்கு?`, elephant image, accepted `யானை`. Validate Unicode correctly. UI controls and content font rendering must support Tamil, screen-reader locale and IME input. Do not translate recognition output automatically. Recognition service and text-to-audio service are independent capabilities.

## 7. Recording controls and time model

Presets from source: 5s word, 10s identification, 15s short sentence, 30s read aloud, 60s open response. Custom limit proposed range 1–120 seconds for baseline, configurable by deployment; longer recordings require explicit resource policy. Optional minimum recording duration, countdown, silence detection, cancel control. Always enforce maximum duration even if auto-stop preference disabled; auto-stop is mandatory safety limit, not unlimited background recording. Silence auto-stop starts only after valid intentional recording and appropriate silence detector; no automatic microphone activation. Do not infer no speech solely from short duration or recording file size. A recording with no usable speech may be returned as noSpeech by provider or supported detection; handle uncertainty without grading.

Methods: Tap to Start / Stop (default), Press and Hold, Separate Record and Stop buttons. Auto Stop on Silence is a stop policy, not an independent permission method. Press/hold uses pointer capture and keyboard-accessible alternative; pointer release before permission completes invalidates request. Pointer cancel, focus loss, or gesture cancellation stop/discard. Accessible tap start/stop remains available even if hold chosen. Recording indicator visible always while actual capture active; timer may be hidden by creator only if another clear indicator and stop affordance remain. A blocked scene does not prevent timer progress: recording uses monotonic interaction/media clock, not scene timeline. Permission waiting and recognition timeout are separate durations, not part of spoken audio length. Start recording timer only on adapter capture-start acknowledgement. Stop on monotonic deadline, track ended, explicit stop or cancel; handle multiple stop signals idempotently. Browser throttling can delay JS timers: on visibility changes cancel capture; adapter enforces duration where possible; trim/reject over-limit result and clean up. Do not claim hard real-time browser guarantee.

Voice control style: circle, rounded button or custom eligible canvas object; icon, idle label, listening label, stop label, indicator waveform/pulse/timer, position and size via shared canvas properties. Real waveform derives from actual local samples or provider-supported signal, no persistence. Provide clear text `Listening…`, not color only. Show permission pending as distinct from listening. Keep stop/cancel available even when original microphone object hidden by feedback; validate authoring or provide accessible runtime control independent of decorative canvas object.

## 8. Pronunciation assessment

Use specialized provider only where supported. Reference text word, phrase or sentence; optional reference audio. Flexible / Normal / Strict / Custom difficulty resolves to provider-version-specific threshold configuration, never universal linguistic standard. Source example 82/100 with required 75 is illustrative, not measured result or validated universal threshold. Provider metric contract must specify scale, direction, locale, reference compatibility, version and whether accuracy, fluency, completeness, word-level or phoneme-level feedback is actually available. Do not use ASR confidence as accuracy or produce invented metric. A transcript match alone cannot complete pronunciation grading. Unavailable metric shows unavailable, never zero. If required metric missing or provider error, technical failure, not incorrect. Valid low assessment score may yield encouraging practice feedback according to authored threshold; avoid claims about accent quality, identity, fluency beyond measured criterion. Require provider review and evaluation with representative child speakers and languages before enabling high-stakes assessment. Offer reference playback, retry, and accessible alternatives.

Optional fluency/completeness constraints combine using explicit typed AND conditions over supported metrics. Validate thresholds within provider scale. Persist provider requirement and compatible metric schema, not secret or arbitrary provider response. Switching providers invalidates threshold mapping until confirmed; never silently convert 0–1 confidence into 0–100 pronunciation. For pronunciation fallback, typed answer may complete alternative route only with explicit creator policy and separate result metadata; never display `Pronunciation correct` from text. Source teacher-review option is advanced deployment capability with no default storage or backend; do not expose as functional until authorized review service exists.

## 9. Recording playback and review

Playback Recording toggle allows before-submit review, after-feedback review or both. Separate reference audio player and student recording player. Controls play/pause/seek/replay, duration, optional waveform, record again. No automatic playback by default. Student media remains in session-owned temporary store; never create library asset. Replay only while policy permits; stop audio and release URLs on cancel, retry, reset, scene exit, test exit or session dispose. Do not allow student recording playback while capture active; stop reference and recorded preview before new capture. Review may show final transcript and permit confirmation; interim transcript is display only. Allow text correction only explicit practice configuration; label corrected response as edited text, not verified spoken answer. In spoken assessment disable editing by default. Review confirmation submits one immutable answer snapshot. Record Again before submission cancels current request and discards response without spending graded attempt. After feedback use generic retry transition, new attempt ID. Review audio availability is capability dependent; if provider only returns transcript, offer transcript review and explain audio playback unavailable.

## 10. Alternative text input

Reuse 28 input component, matching, numeric handling, keyboard and Unicode support. Configure alternative label `Type answer instead`, built-in or existing input object, placeholder, text/numeric type, inherited or custom accepted answers, keyboard locale, auto-offer when unavailable, switch back to voice. Alternative control always accessible if enabled. Changing input method cancels capture, recognition and playback, clears temporary recording unless explicit allowed review retention; token invalidation prevents old results updating new input. Return to voice only via intentional Record action, never auto-start. Voice/text answers in ordinary spoken mode may share accepted answers; custom fallback accepted answers require explicit model. If alternative text is allowed in pronunciation, record alternative completion distinctly or require another accessible assessment. No fabricated pronunciation result. Open response text fallback is ungraded. Both input paths share attempt budget, validation, completion, score dedupe. No second independent activity or copied answer key. If microphone disabled and no fallback, show actionable unavailable state and authored exit/retry path; do not trap learner in blocked scene.

## 11. Lifecycle, ownership and asynchronous safety

The generic activity status remains inactive, active, validating, feedback, completed, cancelled. Voice subphase is ready, listening, processing, failed, finished in 03; permission pending and review are proposed explicit ephemeral subphases. Generic attempt identity, activation identity and scene generation are authoritative. A runtime operation must have an immutable token containing sessionId, generation, sceneVisitId, activationId, attemptId and requestId. Every asynchronous continuation checks the token before applying state; stale results release resources only. Cancellation invalidates token before invoking provider abort. No promise can resurrect an inactive scene.

| Current condition | Input / result | Next condition / effect |
|---|---|---|
| Inactive | Activity activates | Active / ready; render control, no recording |
| Ready | Explicit Record gesture | Permission pending, acquire exclusive recording lease |
| Permission pending | Granted, request still valid | Start capture; listening on acknowledgement |
| Permission pending | Denied, cancelled or stale | Failed or ready; release lease; no attempt consumed |
| Listening | Stop or limit | Stop capture, finalize audio once; processing |
| Listening | Cancel or scene exit | Invalidate request, release all media; ready or cancelled |
| Processing | Final usable result | Review if configured; otherwise submit |
| Processing | No speech, uncertain result, failure | Recoverable failed phase, retry or alternate input |
| Review | Confirm | Commit immutable submitted response once; generic validating |
| Review | Record Again | Discard unsubmitted candidate; ready |
| Validating | Valid result | Feedback; evaluate generic completion criteria |
| Feedback | Retry allowed and learner chooses | New attempt identity; ready |
| Feedback | Completion committed | Completed; release microphone; wait required feedback |
| Any live phase | Reset, navigate, dispose | Invalidate tokens and dispose owned resources |

Review does not increment attempts. Actual start of recording does not increment attempts. Count attempts when a usable submitted response reaches educational validation, once per submission. When a provider assessment is required, defer committing a graded attempt until usable assessment exists. Recognition/assessment failures do not consume a graded attempt. A no-speech result must not be mapped to incorrect. An explicit skip or attempts-exhausted path is a distinct completion reason, not a fake correct answer. Same attempt must not accept a second submission concurrently; require a new attempt via retry transition. For open response valid recording submission is ungraded and may count a submitted response under common attempt accounting.

Global microphone lease spans activities in a runtime and prevents parallel capture in that runtime. A browser-wide exclusive guarantee across tabs or other applications cannot be assumed; optional cross-tab coordination is extension. Nonblocking activities still must obey lease. A second request displays busy with safe retry, not automatic preemption. Explicit navigation cancels prior capture before next scene activates. If scene is globally paused during capture, cancel or stop/discard with explanation; do not silently pause recording indefinitely. Visibility hidden, page exit, test close, track ended, pointer cancellation and device unplug all follow cancellation/technical failure policy. On resuming, wait for a fresh gesture. Register and remove all listeners with owned resources.

## 12. Recognition and provider adapter architecture

Separate pure educational validation from audio capture and asynchronous provider operations. Use dependency injection so authoring, test and player share one handler, while mock and real adapters implement the same port. No provider secret in browser bundle. If a remote provider needs privileged credentials, use a separately implemented secure server-side proxy with authorization and data minimization; local mock backend alone cannot provide production remote recognition. Do not send actual audio to mock services. If a capability cannot be implemented in the environment, gate it instead of rendering a fake working button.

Proposed TypeScript interfaces (adapt imports to canonical models; names are not existing code):

```ts
type VoiceLocale = string;
type VoiceFailureCode =
  | 'permissionDenied' | 'deviceUnavailable' | 'insecureContext'
  | 'busy' | 'unsupportedLocale' | 'unsupportedMode'
  | 'noSpeech' | 'lowConfidence' | 'network'
  | 'timeout' | 'captureInterrupted' | 'invalidMedia'
  | 'providerError' | 'cancelled';
interface VoiceFailure { code: VoiceFailureCode; retryable: boolean; }
interface VoiceToken {
  sessionId: string; generation: number; sceneVisitId: string;
  activationId: string; attemptId: string; requestId: string;
}
interface VoiceCapabilities {
  capture: boolean;
  recognition: 'none' | 'live' | 'recorded' | 'both';
  recognitionLocales: readonly VoiceLocale[] | 'unknown';
  assessmentLocales: readonly VoiceLocale[] | 'unknown';
  recordingPlayback: boolean;
  processing: 'local' | 'remote' | 'unknown';
  mimeTypes: readonly string[];
  confidenceAvailable: boolean;
  assessmentMetrics: readonly {
    id: string; min: number; max: number; higherIsBetter: boolean;
  }[];
  adapterVersion: string;
}
interface TempAudioHandle {
  readonly id: string;
  readonly durationMs: number;
  readonly mimeType: string;
  readonly byteLength: number;
}
type VoiceResult<T> = { ok: true; value: T } | { ok: false; failure: VoiceFailure };
interface CaptureSession {
  stop(): Promise<VoiceResult<TempAudioHandle>>;
  cancel(): void;
}
interface CapturePort {
  getCapabilities(): Promise<VoiceCapabilities>;
  start(request: { token: VoiceToken; limitMs: number; mimeType?: string },
        signal: AbortSignal): Promise<VoiceResult<CaptureSession>>;
}
interface RecognitionResult {
  transcript: string;
  final: true;
  confidence?: { value: number; scale: string };
  locale: VoiceLocale;
}
interface RecordedRecognitionPort {
  recognize(request: { token: VoiceToken; audio: TempAudioHandle; locale: VoiceLocale },
            signal: AbortSignal): Promise<VoiceResult<RecognitionResult>>;
}
interface LiveRecognitionPort {
  start(request: { token: VoiceToken; locale: VoiceLocale; limitMs: number },
        signal: AbortSignal): Promise<VoiceResult<{
          stop(): Promise<VoiceResult<RecognitionResult>>;
          cancel(): void;
        }>>;
}
interface AssessmentResult {
  adapterVersion: string;
  locale: VoiceLocale;
  metrics: Readonly<Record<string, number>>;
  transcript?: string;
}
interface PronunciationPort {
  assess(request: { token: VoiceToken; audio: TempAudioHandle;
    locale: VoiceLocale; referenceText: string },
    signal: AbortSignal): Promise<VoiceResult<AssessmentResult>>;
}
interface TemporaryAudioPort {
  play(handle: TempAudioHandle): Promise<VoiceResult<void>>;
  pause(): void;
  seek(ms: number): void;
  release(handle: TempAudioHandle): void;
}
```

Implement recorded and live routes as mutually exclusive strategies for one capture lease. A live adapter may expose actual temporary audio only if proven safe and supported; baseline live route returns transcript without recording playback. A recorded route uses supported microphone capture and MediaRecorder-like API to finalize a bounded blob, then passes opaque handle to provider adapter. Adapter privately resolves handle to bytes; no Blob, MediaStream, URL or AbortController in serializable project data or Redux/Zustand snapshots. MIME negotiation checks actual encoder and provider support before record. Do not force an unsupported codec. Conversion is explicit capability with memory limits, not assumed. Browser permission cannot be granted by UI state alone. Do not request persistent permission at page load. If permission request cannot be cancelled at browser level, stop any stream obtained after request became stale immediately. Handle partial data, error, no data and stop races. Use a single finalization promise and release in finally even on error. Limit bytes (proposed 16 MiB per response, deployment configurable), time, concurrent requests and transcript length (proposed 4,000 grapheme clusters); reject overlimit safely, don't silently truncate graded answer. Provider response is untrusted data: validate schema, final flag, finite metrics and locale, render as plain text, never execute markup.

Recognition timeout proposed 20 seconds, configurable within bounded range; begins at processing start, independent from capture limit. Assessment timeout separately bounded. No infinite retry. Provider-specific errors map to stable reason codes with safe learner messages. Raw errors, tokens, response payloads and URLs stay out of default logs. Mock adapter uses deterministic fixture scenarios, optional delay and error injection. It is available in explicit Test Mock context only; production publishing must not use it as real speech recognition. Test UI shows `Simulated recognized text` and `Simulated assessment result`.

## 13. Data-model baseline and versioned extensions

Retain 03 canonical baseline exactly:

```ts
interface VoiceAnswerConfig {
  microphoneObjectId: ObjectId;
  acceptedAnswers: AcceptedAnswer[];
  language: string;
  recordingLimitMs: Ms;
  recognitionTimeoutMs: Ms;
  grading: 'transcript' | 'pronunciation' | 'ungraded';
  pronunciationThreshold?: number;
  playbackAllowed: boolean;
  textFallback: boolean;
}
```

Common activity base owns activation, completion, validation timing, retry policy and feedback rules. Inspect actual schema before adding fields; do not duplicate common settings. Baseline threshold alone is insufficient for a production assessment contract. Until reference text and provider metric schema extensions exist, pronunciation must be marked unavailable. Add versioned mode-dependent config with discriminated union and cross-field validation; below is proposed shape, not a parallel authored source of truth. Migrate old grading field into discriminant or retain it as discriminant; do not keep independently editable mode fields.

```ts
type VoiceMatching = 'exactWord' | 'alternatives' | 'exactSentence'
  | 'containsKeyword' | 'allKeywords' | 'numeric';
type VoiceGradingDetails =
  | { grading: 'transcript'; matching: VoiceMatching;
      acceptedAnswers: AcceptedAnswer[];
      normalization: { caseSensitive: boolean; ignoreWhitespace: boolean;
        ignorePunctuation: boolean }; expectedSource?: ValueRef }
  | { grading: 'pronunciation'; referenceText: string;
      assessment: { adapterId: string; metricSchemaVersion: string;
        thresholds: { metricId: string; minimum?: number; maximum?: number }[] } }
  | { grading: 'ungraded'; recognizeForReview: boolean };
interface VoiceRecordingOptions {
  method: 'tap' | 'hold' | 'separateButtons';
  minimumMs?: Ms;
  silenceStop?: { silenceMs: Ms };
  showTimer: boolean;
  showCountdown: boolean;
  indicator: 'waveform' | 'pulse' | 'timer';
  stopObjectId?: ObjectId;
}
interface VoiceReviewOptions {
  showTranscript: boolean;
  transcriptObjectId?: ObjectId;
  confirmBeforeSubmit: boolean;
  allowTextCorrection: boolean;
  lowConfidence: 'retry' | 'confirm' | 'fallback';
  playbackWhen: 'never' | 'beforeSubmit' | 'afterFeedback' | 'both';
}
interface VoiceFallbackOptions {
  enabled: boolean;
  inputObjectId?: ObjectId;
  label: string;
  placeholder: string;
  inputType: 'text' | 'number';
  customAnswers?: AcceptedAnswer[];
  offerOnUnavailable: boolean;
  allowSwitchBack: boolean;
  pronunciationCompletion: 'notAllowed' | 'alternativeUngraded';
}
```

These shapes require explicit migration and command support. Reconcile `playbackAllowed` with playbackWhen and `textFallback` with enabled by migration or derived selectors, not duplicate controls. ReferenceAudioAssetId, control style, label overrides, language inheritance/override, background audio policy and custom target roles require typed fields as needed. Existing 03 runtime `phase: ready|listening|processing|failed|finished; transcript?: string` can support baseline. Add typed ephemeral phase metadata for permission, review, request token, deadlines, candidate response, failure code, response method, confirmed flag and optional metric result. Keep resource handles in service-owned store. Runtime object overrides only, no mutation of authored asset or text. Student transcript is session-private, not general authoring data. If generic `lastAnswer` is exposed, apply the same privacy and redaction policy.

## 14. Interaction States and event integration

Use the contextual strip above Scene Timeline. State cards project canonical EventRule/Action definitions, not independent feedback arrays. Selecting a card auditions visual state against a sandbox snapshot, no permission request, microphone capture, score mutation or navigation. Only applicable states displayed.

| State | Trigger / mapping status | Example feedback |
|---|---|---|
| Before | activityActivated | Play instruction voice, show microphone |
| Listening | activityInput listening (baseline) | Listening pose, highlight microphone |
| Processing | activityInput processing (baseline) | Show processing text |
| Review | proposed voiceReviewReady event | Show recording controls |
| Correct | validationResult correct | Play celebration, increase Score |
| Incorrect | validationResult incorrect | Encourage retry |
| Retry | activityRetried | Clear response, replay instruction |
| No Speech | proposed voiceCaptureFailure qualifier | Ask child to speak again |
| Low Confidence | proposed voiceRecognitionUncertain | Confirm or retry |
| Unavailable | proposed voiceCapabilityFailure qualifier | Offer alternative input |
| Hint | hintRequested | Play reference audio, show clue |
| Completed | activityCompleted | Show trophy, optional Stars reward |

Baseline 03 trigger union supports activityInput listening/processing, activityActivated, answerSubmitted, validationResult, hintRequested, activityRetried, activityReset and activityCompleted. Other voice-specific events need typed registry and schema extension. Until implemented, show built-in technical UI for failures/review without pretending those events can run authored rules. Do not overload incorrect validation to trigger unavailable feedback. `answerSubmitted` fires once for confirmed usable response (assessment path may submit only after provider result is usable), then validationResult, then committed completion if criteria satisfied, per 22; input events do not equal submission. No repeated events per waveform frame or interim transcript. No score on recognition alone.

Action Library categories Motion, Appearance, Animation, Audio, Activity, Data, Navigation reuse 16. Dynamic targets Voice Control, Recognized Text, Reference Audio, Student Recording, Recording Indicator, Retry Button, Alternative Input, Pronunciation Display require resolution to typed runtime roles or concrete object IDs; baseline supports actual scene object IDs. Student recording is not an AudioAsset target; specialized temporary playback action requires resource-safe adapter and explicit learner permission policy, otherwise use built-in playback control. No Add Action can start microphone capture automatically. Keep reference narration from playing while microphone active. State editor should filter incompatible actions. Resume Scene is generic playback barrier release, not duplicated explicit action unless supported scheduler action exists. A completion rule can request navigation via canonical scheduler, never directly mutate scene ID inside callback.

## 15. Feedback, attempts and completion rules

Retry default unlimited for practice, configurable finite positive maximum or single attempt. `Retry Allowed = false` means one graded attempt, not one permission request. Retry button built-in or existing eligible canvas object. On retry clear candidate and temporary audio, reset recognition phase; preserve attempt count and awarded reward ledger as defined by common engine. Replay question or reference optional, not while recording. Show hint after configured attempt count via existing conditions, avoid self-recursive hint rules. Attempts exhausted requires explicit outcome: explanation then continue, alternate accessible route where allowed, or navigation. Never strand blocking activity. Technical failure retries may be rate-limited for service load independently from educational attempts; no automatic permission request loop.

| Completion criterion | Behavior |
|---|---|
| Accepted Answer Matched | Valid correct transcript/text result |
| Required Pronunciation Score | Actual provider metrics satisfy configured thresholds |
| Required Words Spoken | Typed keyword or word-list validation extension |
| Reference Sentence Completed | Exact sentence or supported completeness assessment |
| Recording Submitted | Valid ungraded response, no correctness claim |
| Alternative Answer Correct | Transcript mode equivalent or explicit alternative outcome |
| Custom Condition | Typed common condition, no arbitrary code |

Use existing common completion variants when semantically compatible; extend enum only with versioned behavior. After Recording auto-validates usable final transcript when review off. On Submit waits confirmation. Pronunciation assessment is a grading method, not an additional independent timing scheduler. Teacher Review is future async workflow with separate submitted/pending review status and deployment service, not a synchronous correct answer. Open response should normally complete on submitted valid recording. If response is not retained, UI must explain that submission completes activity but does not send teacher a recording. Do not offer teacher review without real storage/permissions and actual review backend.

Correct answer example: Apple spoken and confirmed; rule validationResult(correct) → Increase Score by 10 oncePerActivation → Play Correct Answer sound → Play Voice `Excellent! It is an apple.` → Happy Dance → highlight image. Use sequence/parallel and wait semantics from 16. Feedback barrier waits only required bounded handles. Correct answer is not necessarily completed when custom criteria require additional work; generic completion owner emits completion once. Completed rule can Increase Stars by 1 oncePerActivation and show trophy. Incorrect uses encouraging narration and retry; no score decrease unless explicitly authored. Technical failures use neutral instructions, not negative reward or wrong-answer sound. Replay reference/hint does not consume attempt. Do not automatically reward repeated ASR callbacks, replay, edit state audition, seek or reset.

## 16. Timeline and audio coordination

Voice activity clip on I track owns scene-time activation window per 15. Recording time is independent interaction time, not clip duration. Blocking default: pause scene clock exactly at activation boundary, normal timeline audio pauses, activity control becomes ready. At 6s the scene pauses, child takes 3.2s to speak, processing takes 1s, required feedback takes 2s; scene clock remains 6s until completion barrier releases. No hidden clip extension from learner recording. Nonblocking mode scene continues; if activity lifetime ends while recording/processing/review, cancel according to common policy, release lease, do not apply late result or award score. Explicit navigation cancels old activity before transition. Global pause during recording follows cancellation policy in section 11.

Background audio setting source Continue / Reduce / Pause; default Pause during recording. Use existing Audio Engine gain/mute ownership with scoped temporary token, never modify authored gain. Stop reference playback before capture. Do not let recording-start feedback play voice into microphone by default; filter/warn about audio actions during listening. When capture stops, restore only audio state still owned by voice policy; do not unpause timeline if blocking activity still owns pause. Keep scene audio pause, recording ducking and event feedback audio separate. A gain reduction is not guarantee of noise elimination. Reference playback can use feedback clock while scene paused. Student playback is separate resource from authored A track. On cancellation release only scoped overrides and restore according to scheduler state, not unconditional play. No feedback after stale scene generation. Scrubbing reconstructs visual state only, never starts microphone, provider requests, score or capture replay. Test interaction snapshot and full player share same scheduler.

## 17. Data, variables and privacy

Current engine built-ins from 03 include attempts, completed, lastAnswer and elapsedMs; voice-specific read-only values require typed extension rather than arbitrary property names. Proposed data: recordingActive boolean, recordingDurationMs number, recordingLimitMs number, recordingAvailable boolean, recognitionStatus typed text, recognizedText optional text, submittedAnswer optional text, recognitionConfidence optional provider metric, expectedAnswerMatched optional boolean, pronunciationScore optional provider metric, retryAvailable boolean, responseMethod voice/text, microphoneAvailable boolean. Missing metric is unavailable, not zero. Never expose raw audio bytes, handle URI or provider response as ValueRef. Distinguish elapsed activity time from recording duration. Dynamic displays timer, recognized text, attempts, supported pronunciation metric, score and status bind to selectors; do not create duplicate writable variables. No update events on every timer tick by default; use efficient derived display updates.

Score is creator-defined Number variable in Data panel. Example Score initial 20, correct rule `Increase Score by 10`, execution oncePerActivation, after result Score 30. Generic rule ledger reserves key before condition evaluation per 16. If guard may be false before later correct answer, use appropriate trigger and explicit guard policy, not consumed once key on wrong event. Do not update score in recognition adapter. Retry same activation retains oncePerActivation key; reset does not automatically reset project score. Scene revisit creates new activation, oncePerSession optional for lesson-wide reward. If per-word reward desired, explicit unique item identity extension, not repeated correct callback.

Personalized lesson example from source: learner says Mango as favorite fruit; confirmed text may set FavoriteFruit Text variable for current session and next scene can display Mango. This is an explicit Data Action, not default transcript retention. Restrict to authorized session-private use; do not persist project variables with learner values, export them, use them for analytics or send onward without policy. Treat arbitrary recognized text as potentially personal information; prefer constrained allowed responses for personalization. Render as plain text and cap length; do not treat as code, commands or URL. Avoid logging raw transcript, microphone data, or personal utterance. Default debug log includes reason codes, duration buckets, event IDs and outcome only, not content. Provider confidence and child assessment scores are sensitive learner data; minimize retention.

Microphone permission alone is not consent for external processing or storage. Before remote service use, disclose processing destination, purpose, data sent, retention and alternatives; obtain appropriate authorization/consent for deployment and children. No provider selected or privacy compliance verified by this document. Default audio retention temporary, transcript retention off beyond active session necessity; destroy temporary media on retry/reset/exit/disposal and test close, with short bounded review window if enabled. No background recording, automatic training reuse, Asset Library insertion or indefinite retention. Do not implement voiceprints, identity inference or cloning. A remote provider may retain data outside browser control; verify contract and deletion mechanisms before enabling. Persistent teacher review needs explicit separate authorized service, role-based access, retention expiry, deletion, audit, encryption and applicable consent review; not IndexedDB project autosave. If unavailable, disable retention/review controls and clearly explain limitation. No legal compliance claim without deployment review.

## 18. Error handling, accessibility and recovery

| Failure | Learner-facing recovery |
|---|---|
| Permission denied | Explain how to enable microphone or offer text input; no repeated prompt |
| No device / disconnected | Show microphone unavailable, use alternative |
| Unsupported browser / insecure context | Explain required environment, fallback |
| Unsupported language / mode | Offer configured alternative; no silent locale change |
| Microphone busy | Finish other recording or retry; do not steal lease |
| No speech | Encourage speaking again; no penalty |
| Low confidence | Retry, confirm final transcript or alternative per policy |
| Network / service / timeout | Neutral message, retry or alternative |
| Cancelled / scene exit | Cleanup silently where appropriate; no incorrect result |
| Invalid media / missing metric | Safe failure; no fabricated score |

Use clear child-friendly labels, large touch targets (proposed at least 44 CSS px), focus ring and screen-reader live region for listening, processing, ready to review and result. No repeated announcements on every waveform/timer tick. Keyboard Enter/Space activates same semantic control as pointer, not a duplicate listener; Esc cancels when safe. Audio instructions include text equivalent where possible, and reference and own playback controls have distinct accessible names. Screen-reader interaction must not require visual waveforms. Reduced-motion replaces pulsing animation with stable indicator. Focus returns to microphone or fallback on retry; completion focuses Continue or next meaningful lesson element. Use accessible DOM semantic projection for GPU canvas controls. Do not reveal correct answers in accessibility labels beyond intentional task. Do not hide error and fallback controls during feedback. Text alternative is not a pronunciation equivalence; educator must choose accessible learning objective. Never shame child for accent, disability, noise or technical failure.

## 19. Authoring commands, persistence and validation

Suggested commands: CreateVoiceActivity, AssignVoiceControl, SetVoiceGrading, SetVoiceLocale, ReplaceAcceptedAnswers, SetVoiceRecordingOptions, SetVoiceReviewOptions, SetVoiceFallback, AssignReferenceAudio, SetAssessmentRequirements. Names illustrative; reuse existing command conventions. Commands validate object role eligibility, lifetime, scene ownership, ID references and mode compatibility. Changes are undoable, including composite template creation, reassignment and repair. Dragging/repositioning microphone uses existing geometry editing. No media permission or provider call from authoring command. Delete referenced microphone/stop/alternate object or reference audio must show dependency impact and repair or block transaction. Duplicate activity remaps object and rule IDs but shares reference audio asset according to normal ownership. Save/reload persists only authored config, event rules, scene clip and object design. Persist provider requirement metadata, never credentials or runtime response. Imported older schema validates and migrates baseline without inventing assessment support. Unrecognized extensions preserved only if supported by project migration rules, otherwise block unsafe execution and explain.

Compile preflight: microphone object exists and is eligible; activity clip and roles resolve; supported grading mode, positive bounded recording/recognition limits, locale present, accepted answers valid for transcript, numeric bounds valid, reference text and metric contract for pronunciation, no contradictory retry/completion settings, reachable exit on failure, accessible stop control, fallback references valid, reference audio exists if required, correct events applicable to grading mode. Check declared target deployment capabilities separately from authoring browser; warn unknown support and require real capability verification before release. No fake support through mock. Enforce privacy configuration: baseline temporary only, external processing explicitly authorized, no review storage without service. Preview and export must not include student response state. Test mode does not persist real or mock data to authored project, even if autosave fires.

## 20. Development modules and implementation phases

Suggested structure (adapt to actual repository after inspection):

```text
src/features/activities/voice-answer/
  authoring/VoiceAnswerInspector.tsx
  authoring/VoiceModeCards.tsx
  authoring/VoiceRecordingProperties.tsx
  authoring/VoiceAnswerChips.tsx
  authoring/VoiceCapabilitySummary.tsx
  runtime/VoiceActivityHandler.ts
  runtime/VoiceSessionCoordinator.ts
  runtime/VoiceControl.tsx
  runtime/VoiceReview.tsx
  runtime/VoiceFallbackInput.tsx
  runtime/VoiceStatus.tsx
  domain/voiceConfig.ts
  domain/voiceValidation.ts
  domain/voiceSelectors.ts
  ports/voicePorts.ts
  adapters/browserCapture.ts
  adapters/liveRecognition.ts
  adapters/mockVoice.ts
  adapters/temporaryPlayback.ts
  styles/voice-answer.scss
  tests/voiceValidation.test.ts
  tests/voiceLifecycle.test.ts
```

Keep pure handlers and validation independent from React. Ports injected by runtime composition root. Browser adapter only imported in supported environment. Zustand selectors expose serializable safe status; use component local state for uncommitted UI fields; no raw media in editor store. Shared capture ownership and audio cleanup in services not individual button components. BEM e.g. `.voice-answer`, `.voice-answer__mode-card`, `.voice-answer__control--listening`, `.voice-answer__status--unavailable`. No inline application CSS; dynamic geometry uses existing rendering boundary. Reuse existing button, icon, tooltip, chips, audio preview and text field components. Pure unit tests use fake clock; browser integration use mocked media/permissions; real device capability tests separate and explicit. Avoid dependency on vendor SDK until provider decision.

Phase 01 Core: registry, authoring, config migration, fixture mock, capture/cleanup, recording limits, real compatible recognition adapter after capability proof, typed fallback, score and lifecycle. Verify baseline before adding advanced controls. Phase 02 multilingual: actual supported locale tests, Tamil input/rendering, number-word parser and reference audio. Phase 03 pronunciation: provider contract, consent, metric thresholds and supported detailed feedback; capability gate until verified. Phase 04 advanced: teacher review, personalized session data, read-aloud assessment, optional retention service and broader branching. Do not claim phases complete until acceptance tests pass. Deliver feature incrementally; mock is development scaffold, not production recognition. Actual provider selection, network/backend availability and child-data authorization remain blockers for real speech deployment.

## 21. Acceptance and regression tests

Each case must assert state, event count, resource ownership and authored project invariance where relevant. Tests below are requirements, not executed results.

| ID | Case | Expected |
|---|---|---|
| V01 | Add Identify Object template | One activity, mic and clip created atomically |
| V02 | Undo template creation | Owned items removed, unrelated assets retained |
| V03 | Assign existing eligible microphone | Stable object ID used |
| V04 | Delete referenced mic | Dependency warning and explicit repair |
| V05 | Switch to Open Response | Expected words/correct feedback hidden or repaired |
| V06 | Switch to pronunciation unsupported | Capability block, no fake score |
| V07 | Save/reload accepted words | Same authored config and IDs |
| V08 | Change language | Answers not silently translated |
| V09 | Invalid blank answer | Publish validation fails |
| V10 | Zero or negative duration | Config rejected |
| V11 | Limit exceeds deployment bound | Explicit error |
| V12 | Select state card | No mic access, score or navigation |
| V13 | Activity activation | Ready only, no auto recording |
| V14 | Intentional record | One permission/capture request |
| V15 | Rapid double tap | At most one capture session |
| V16 | Deny permission | Unavailable, no graded attempt |
| V17 | Cancel pending permission | Late stream tracks stopped |
| V18 | Hold release before grant | No recording starts |
| V19 | Pointer cancel | Capture released |
| V20 | Recording limit | Stop exactly once at deadline handling |
| V21 | Stop and deadline race | One finalization |
| V22 | Device unplug | Recoverable failure, no wrong answer |
| V23 | Tab hidden during capture | Cancel, release tracks |
| V24 | Second activity requests mic | Busy; first not preempted |
| V25 | Scene exit during capture | All tracks and listeners released |
| V26 | Scene exit during recognition | Late result ignored |
| V27 | Retry before old request resolves | Old token rejected |
| V28 | Reset during review | Candidate and media cleared |
| V29 | Global pause while recording | Cancel safely, no auto restart |
| V30 | Empty audio / no speech | No graded attempt |
| V31 | Network failure | Technical state, fallback/retry |
| V32 | Recognition timeout | Pending state ends, no fabricated answer |
| V33 | Oversized blob | Rejected, released |
| V34 | Invalid MIME | Capability error |
| V35 | Interim transcript | Display only, no validation |
| V36 | Final transcript duplicated | Single candidate/submission |
| V37 | Apple vs apple | Pass when case-insensitive |
| V38 | Pineapple vs apple | Exact match fails |
| V39 | It is an apple | Pass only if accepted alternative or explicit matching |
| V40 | Not an apple | Default exact matching fails |
| V41 | Tamil equivalent NFC | Match canonical Unicode |
| V42 | Tamil vowel mark differs | Not removed by normalization |
| V43 | Five vs 5 | Numeric parser passes supported locale |
| V44 | Five or six | Ambiguous number rejected |
| V45 | Spoken zero | Valid numeric response, not no speech |
| V46 | Unknown number grammar | Clarification, no guessed number |
| V47 | Low confidence | Retry/confirm per policy, no automatic penalty |
| V48 | Confidence absent | Unavailable metric, not zero |
| V49 | Confidence 0.95 | Never used as pronunciation score |
| V50 | Supported assessment below threshold | Valid practice feedback |
| V51 | Missing required assessment metric | Technical failure |
| V52 | Provider version mismatch | Revalidate capability and threshold contract |
| V53 | Open recording submitted | Ungraded, not correct |
| V54 | Record Again before submit | No graded attempt |
| V55 | Confirm review twice | One attempt, one result |
| V56 | Replay own recording | No score or submission |
| V57 | Live adapter lacks audio | Playback gated, transcript review available |
| V58 | Play reference then record | Reference stopped before capture |
| V59 | Switch to text while processing | Cancel request; stale result ignored |
| V60 | Text answer matches spoken question | Same shared validation and attempt budget |
| V61 | Text fallback pronunciation | Alternative outcome only, no phonetic score |
| V62 | Correct result duplicated | Score +10 once |
| V63 | Retry after incorrect | New attempt ID, prior attempts retained |
| V64 | Attempts exhausted | Explicit authored exit/alternative |
| V65 | Hint playback | No attempt or score |
| V66 | Blocking clip at 6s | Scene clock frozen during capture and processing |
| V67 | Required feedback pending | Scene remains waiting |
| V68 | Feedback settled | Resume scheduler once |
| V69 | Nonblocking clip expires | Cancel and release; late result ignored |
| V70 | Scrub timeline | No mic, network, reward or navigation |
| V71 | Recording ducking released | Restore only owned audio override |
| V72 | Autosave during listening | No transcript, audio or handle in authored JSON |
| V73 | Export lesson | No learner recording or provider credential |
| V74 | Close Test mode | Temporary media and URLs released |
| V75 | Debug log failure | Reason code only, no raw utterance |
| V76 | Mock adapter result | Clearly labeled simulation |
| V77 | Publish with mock-only recognition | Real capability warning/block |
| V78 | Remote processing not authorized | No audio sent |
| V79 | Keyboard record/stop | Same semantic input, one request |
| V80 | Screen reader status | Meaningful phase announcement, no timer spam |
| V81 | Unsupported locale with fallback | Accessible recovery offered |
| V82 | Open response without retention | No false teacher-submission claim |
| V83 | Personalized session variable | Only explicit authorized action, no authored save |
| V84 | Repeated start/cancel cycles | No accumulating tracks, URLs, listeners or requests |

## 22. Definition of done and handoff

Baseline deliverable is a usable visual-first spoken-answer activity with real supported capture/recognition, explicit mock testing, alternative typed input, bounded resource handling and consistent shared validation, reward and playback behavior. Pronunciation is a separately gated capability, not simulated production feature. Teacher review, advanced provider metrics, keyword/number grammar extensions and retention must be explicitly implemented, migrated and verified before enabled. Use actual application code inspection to choose adapter and schema migration; this document does not certify browser/provider support or child-data compliance. Verify 84 test requirements in relevant supported environments and document exclusions. Do not mark activity complete merely because UI renders. Keep property panel compact and canvas-first; creator never needs to configure low-level microphone lifecycle manually.

Next: `33-ACTIVITY-PUZZLE.md`.
