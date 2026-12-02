# Canopy Studio — 19: Audio & Narration

**Status:** Implementation specification, not implementation evidence.  
**Dependencies:** 01 Tech Stack, 02 System Architecture, 03 Data Models, 04 State and Persistence, 05 Design System, 06 Workspace UI, 07 Scene Mode, 09 Property Panel, 12 Asset Library, 14 Character Pose Animation, 15 Timeline, 16 Shared Action Engine. Coordinate with 20 Data, 21 Mapping, 22 Interaction, 32 Voice Answer, 35 Playback and 36 Export.

## 1. Objective and scope

Build a professional audio editing experience for creators of children's educational video and interactive lessons. Preserve the supplied **Update 06 (Revised): Audio Editing & Interactive Audio Architecture**. Audio is a first-class scene timeline media type, not a visual object's motion or appearance action. A creator should be able to import narration, drag it to A1, trim it against an illustration, change volume on its waveform, add music on A2, create a reusable voice asset from text, and configure a correct-answer sound in an activity. The same project can contain all these workflows.

Use the approved Scene | Design workspace. The Scene Mode left contextual panel is the only default inspector. Assets includes Audio; selecting an audio clip opens Audio Properties; selecting an activity opens its feedback properties. The bottom Scene Timeline includes audio tracks. Design Mode is isolated artwork editing and does not contain an audio panel, waveform editor or scene timeline. An optional mixer can open as a contextual panel or temporary overlay, not a permanent right sidebar.

**Hard rules:** ordinary audio does not require a Play Sound action or visual target; audio clips have independent timing; audio source bytes remain immutable; waveform and inspector share canonical settings; duration is derived; interaction sound references reusable audio assets; feedback remains playable during a blocking activity; preview and published player share evaluation logic; no fake recording, speech generation, waveforms or effects. All visible controls must work or explicitly communicate an unsupported capability. Use visual-first controls with progressive disclosure, not a long form containing every possible audio setting.

This document distinguishes source requirements from proposed technical defaults. The original source is `Pasted text (5).txt`, Update 06 Revised, sections 1–20; the current specification expands those requirements and reconciles them with documents 03, 12, 14–16. Repository code and provider availability have not been inspected. All names below are illustrative until mapped to existing types and commands.

## 2. Creator workflows and acceptance scenarios

| Workflow | Creator interaction | Expected result |
|---|---|---|
| Import narration | Assets → Audio → Upload; select file | Real decodable media, duration and reusable thumbnail/waveform |
| Place voice | Drag asset onto A1 at 0s | Independent clip referencing existing asset |
| Edit dialogue | Trim left/right edges, split at playhead | Source offsets preserved, rate unchanged |
| Add music | Drag second asset onto A2 | Concurrent mix with narration |
| Fade music | Drag edge fade handles | Non-destructive gain envelope |
| Change volume | Drag volume line, edit exact percent | Same value in waveform and left inspector |
| Generate speech | Text-to-Audio, choose language and voice, Generate | Provider returns real audio bytes; preview and save reusable asset |
| Align character | Select speaking animation and narration clip; Fit Speak to Audio | Explicit undoable change to pose range only |
| Add feedback | Activity → Correct → Add Action → Play Sound | Rule references selected audio asset |
| Test activity | Scene reaches blocking activity, child answers | Scene media pauses, feedback sound plays, scene resumes after barrier |
| Reopen project | Save locally, reload and play | Original asset bytes, trims, fades, effects and rules restored |

Example lesson: The Number Workshop, scene Count the Apples, 12s authored duration. A1 teacher narration [0,5500), A2 instrumental music [0,12000), A3 object sound [3000,3400). Hen animation Speak [0,5500) on the character Object Timeline. At 6000ms a Tap/Click activity pauses the scene and waits for a response. Correct answer increases Score by 10 exactly once, plays Celebration and Clap in parallel, and resumes after required feedback. Wrong answer plays a short neutral sound and allows retry. Child response time is not added to the authored 12s. No feedback sound is accidentally replayed by scrubbing.

## 3. Audio asset library

Reuse the common Assets panel and picker from 12. Audio category includes Background Music, Sound Effects, Celebration Sounds, Animal Sounds, Character Voices, Educational Sounds, User-Uploaded Audio, Generated Voices, Recorded Voices where supported. Treat these as display facets/tags and origin metadata; do not replace canonical `AudioAsset.category` values music/effect/voice/other with overlapping exclusive categories. A voice may be generated and educational at the same time. Search by name, tags, language and category; filter by origin Studio/My Assets, duration range where useful. Sorting by name, recent and duration is optional. Empty and filtered-empty states are distinct.

Audio list rows are more useful than enormous artwork cards: icon, name, duration, category/origin, small waveform where available, play/pause preview and overflow menu. An expanded asset row provides waveform scrub, elapsed/total time, Add to Timeline, Replace (if allowed), Rename, Duplicate and Delete. Keyboard Enter can open preview and explicit Add inserts at playhead on compatible selected A track. Drag onto canvas is not a visual object placement; offer audio track drop or clear message. Drag onto incompatible V/I track rejects with accessible explanation. If no A track exists, Add to Timeline creates A1 and clip in one undoable transaction. Select existing A track if compatible; otherwise use first available A track or create one per overlap policy. Do not unexpectedly place on a locked track.

Upload accepts formats actually decodable by the configured media adapter. Candidate common formats WAV, MP3, Ogg/Opus, AAC/M4A, FLAC; extension alone is insufficient. Detect MIME/container and verify decode and finite positive duration. Unsupported codec, truncated media, zero duration and oversized file produce explicit errors. Initial proposed limits: 100 MB per source and 30 minutes for decoded in-memory editing, configurable after memory testing; longer files may require streaming or chunked processing. Reject before expensive full decode if known unsafe. Verify sample rate/channels and cap decoded memory separately from compressed bytes. Never infer successful playback solely from file input selection. Preserve filename metadata without rendering unsafe HTML. Treat metadata, generated dialogue and imported tags as text.

Store source bytes once through asset repository using BlobRef and stable asset ID. Optional content hash deduplicates identical byte blobs but not authored asset identities. Object URLs, decoded PCM, thumbnail peaks, transient progress and playback handles are not authored data. Source preview uses a separate audition scope in the shared engine; preview cannot trigger scoring or advance lesson. Starting a new asset preview stops previous audition by default. Audition ends on panel close/project switch/lesson preview start. Deleting an A clip does not delete audio asset. Library deletion checks every clip, action, feedback rule, generation revision and recovery/undo reference; offer replacement or cancellation. Studio-provided assets protected from destructive edit; duplicate before modifying catalog metadata.

## 4. Scene Timeline audio tracks

Use existing A track type and canonical track ID; displayed A1, A2, A3 labels derived from order. Track header: editable name, mute icon, solo icon, lock icon, expansion affordance, overflow menu. Volume and meter appear on expansion or mixer, not mandatory in compact header. Track height is editor preference. Track enabled is authored playback eligibility; editorHidden is monitoring/display only; editorLocked restricts editing but not playback. Muted is authored silence, solo is proposed editor audition only, not export or published lesson state. Existing schema stores solo under track audio; migrate to session or explicitly exclude it from publishing and reset on fresh preview. Do not change duration when muted/soloed; disabled tracks follow canonical duration policy from 15.

Default Scene Timeline height 25–30% of work area, left panel 320px resizable, no right inspector. Audio track rows compact 44–56px proposed, expanded 80–120px. Shared ruler, playhead, zoom, snapping, markers, scroll and transport. A clip has name, visible waveform peaks, source error/loading state, mute status, fade handles, optional FX count. Selected clip gets purple selection border; use audio teal (#305D55 clip fill, lighter teal waveform with contrast verified) and not solely color for track identity. At narrow zoom suppress names/peaks appropriately without hiding selection or changing hit targets. Expanded track shows volume line and keyframes, same horizontal time scale. No waveform editor with independent timeline scroll as default.

| Gesture | Command outcome |
|---|---|
| Click clip | Select audio clip; open left Audio Properties; retain scene selection context |
| Drag body | Move scene range, source trim unchanged |
| Drag left edge | Trim source in and scene start at fixed rate |
| Drag right edge | Trim source out and scene end at fixed rate |
| Drag fade handles | Change fade lengths only |
| Drag volume line | Adjust base gain or selected automation point, explicitly indicated |
| Add diamond | Add volume key at clip-local playhead time |
| Drag to A track | Move track membership, preserve audio settings |
| Split at playhead | Create two independent clip records with continuous source and gain |
| Duplicate | New clip ID and new key/effect IDs, same reusable asset |
| Delete | Remove clip, preserve source and validate references |

Use shared drag transaction overlays. Pointer updates preview only; commit one undo entry on pointer-up; Escape cancels. Snap tolerance uses shared 15 defaults (6–8 screen px proposed), snap to playhead, markers and compatible edges; temporary disable via established modifier. Locked tracks reject drag/trim/split/delete; navigation and preview still allowed. Keyboard numeric timing and keyframe editing alternatives required. Track scrolling must keep ruler and headers synchronized.

## 5. Canonical model and extensions

Use exact existing canonical ownership from 03. `AudioAsset` holds source, durationMs, optional sampleRate/channels, category and optional generation provider/language/voiceId/mock. Audio `Clip` holds `id`, `trackId`, scene `range`, `assetId`, `settings: AudioClipSettings`. Current settings contain `sourceRange`, `playbackRate`, `loop`, `volume` (linear gain 1 = original), `muted`, `pan` [-1,1], `fadeInMs`, `fadeOutMs`, `fadeCurve`, `volumeKeyframes` and `effects`. `Keyframe<number>` uses id, timeMs, value, easingToNext. `AudioEffect` existing union supports equalizer, compressor, reverb and echo. Preserve these records rather than storing extra inspector or waveform copies.

The following are **proposed extensions**, not present in the current model unless repository audit confirms them:

```ts
interface AudioGenerationDetails {
  provider: string;
  language: string;
  voiceId: string;
  mock: boolean;
  dialogue: string;
  speakingRate?: number;
  pitch?: number;
  tone?: string;
  providerModel?: string;
  generatedAt: string;
}
interface AudioTrackMixExtension {
  gain: number;
  pan: number;
  waitPolicy: 'pause' | 'continue' | 'duck' | 'stop';
  duckGain?: number;
}
interface AudioCrossfadeExtension {
  id: string;
  outgoingClipId: ClipId;
  incomingClipId: ClipId;
  range: TimeRange;
  curve: 'linear' | 'equalPower';
}
interface AudioChannelPolicyExtension {
  id: string;
  retrigger: 'restart' | 'ignoreWhilePlaying' | 'overlap';
  maxConcurrent?: number;
}
```

These interfaces are conceptual additions; reuse canonical branded IDs and field names. Clip-specific editable title requires `label?` extension (otherwise show asset name and rename asset explicitly). Generation details preserve actual provider input; credentials and request tokens must never be persisted. Origin/category facets, per-track mix, master gain, separate fade curves, explicit hold easing, effect enabled/parameters, crossfade records, wait policy, and event channel policies require migration if absent. Use defaults for old documents with versioned migrations; validate all extensions at load/command/compile. Do not store per-frame current gain or derived duration. Master gain belongs to authored scene/project mix settings only if deliberately persisted; audition master level is editor/session preference. No untyped `extra` dictionary to bypass schema.

Time model: integer milliseconds, half-open intervals `[startMs,endMs)`, finite positive source and scene clip lengths. `sourceRange` bounded by decoded media duration. Nonlooping clip length may not exceed available source playback time, with final sample boundary rounding tolerance explicitly documented. Baseline ordinary trim keeps source length/rate aligned to scene length; if preserving a shorter clip window after replacement, choose a source range that matches. Looping clips allow repeated region; no hidden changes to source window. Rate positive, finite, supported range proposed 0.5–2.0; explicit rate change separate from resizing. Gain finite, nonnegative, proposed UI 0–200% (0–2 linear); no arbitrary infinities. Pan -1 to +1. Fades nonnegative and sum no greater than clip duration in baseline. Keys local, sorted, unique IDs and times per envelope. Invalid key/effect/asset reference blocks publishing or produces actionable repair according to severity. Audio duration may not be inferred from waveform peak count.

## 6. Clip timing, trims and split semantics

Let S=scene start, E=scene end, I=source in, O=source out, r=playback rate, L=E-S. While active, local time u=t-S. Source time for nonloop is I+u*r; stop when u>=L or source >=O. For loop use I+positiveModulo(u*r,O-I). Preserve exact media sample position internally and round authored ms only at command boundary; never repeatedly quantize per frame. No negative modulo or zero-length source window. On seek to E clip is inactive. For clip starting at scene 3000ms, source range [1000,5000), r=1, scene range [3000,7000), scene 4500ms maps to source 2500ms. Move clip to [5000,9000) does not change source offsets, keys or fades.

Right trim by delta scene ms changes E and O by delta and delta*r respectively for nonloop; left trim changes S and I. Clamp against asset bounds, source window and minimum one supported scheduling quantum. If trim changes available envelope, preserve audible gain at trim boundary by sampling old envelope and remapping surviving local keys; make any removed out-of-range keys recoverable by undo, and explain when editing would discard keys. Visual action preservation from 15 applies to visual object clips; audio automation requires explicit trim behavior, not a hidden proportional stretch. Proposed baseline for audio trim: preserve authored keys outside active interval as recoverable only if schema supports inactive-key representation; otherwise confirm destructive trim of keys or apply boundary sample plus undo. Fades clamp or proportionally shorten only by documented command policy with visible preview. Do not silently change curve type. Left trim local key positions shift by negative scene delta. Extending left may need a boundary value from original base gain. Do not extrapolate unbounded gain.

For nonloop split at p strictly inside scene range, calculate source split `I+(p-S)*r`, first range [S,p), second [p,E); source ranges partition correspondingly. Left clip retains original ID when references allow, right gets new ID; original clip-bound references (e.g. fit association) require explicit policy or reject if ambiguous. Partition automation by local split time, sample gain at split, insert boundary keys as needed for continuity; nonlinear segments crossing split require exact curve subdivision or warn that approximation changes shape; do not simply reuse easingToNext on shortened segment without evaluating equivalence. Split fades preserve original audible envelope; if fade crosses split and current fade model cannot represent its partial shape, use an approved automation conversion or refuse split until resolved. Never apply original fade-in to both halves or original fade-out to both halves. Stateful effects such as compressor/reverb may differ after split; define processing continuity or communicate limitation. Undo restores original single clip. Loop splitting requires loop phase offset extension if split inside iteration; baseline reject such split or restrict to loop boundary, rather than restarting loop incorrectly.

Looping resize changes scene end independent of source range. Editing source loop handles is separate operation. Left trim of loop may change phase; restrict until phase is representable. Playback rate explicit operation offers preserve source range (adjust scene duration) or preserve scene range (adjust source window or loop); show result and validate. Browser playback rate and pitch-preservation capabilities differ; disclose whether pitch changes, do not advertise time stretch when only resampling exists. Replacing audio offers retain existing length or fit to new asset; for shorter nonloop source, retain length only when valid through chosen loop or explicit silence policy extension; otherwise show feasible shorter length. Never change rate silently. Crossfade and slip/slide/ripple editing advanced, gated by implementation and references.

## 7. Audio Properties — visual-first design

When audio clip selected, left inspector replaces visual object sections. Reuse ContextualInspector, PropertySection, SliderValue, NumericScrubInput, AssetPicker, IconGroup, KeyframeControl, TimingControl and compact action/effect rows from 09. Header contains audio icon, editable clip label (if supported), asset name, format, total source duration, overflow. Main sections ordered Source, Volume, Playback, Fades, Timing, Audio Effects, Advanced. Default Source and Volume expanded; other sections open on interaction and remember per entity type, not per data record. No Play Sound action form for ordinary clip. No redundant duration input.

```text
AUDIO PROPERTIES                         ⋯
🎵 Teacher narration                  WAV
   A1 · 5.50s · 48 kHz
   ┌───────────────────────────────────┐
   │ ▶  ▁▃▅▂▆▂▁▃▇▅▂▁       0:00/0:08 │
   └───────────────────────────────────┘
   Replace Audio
────────────────────────────────────────
⌄ Volume                         ◇   ↺
  🔊 ━━━━━━━━━●━━━━━━  100%          M
  Keyframe     ‹      ◇      ›
› Playback
⌄ Fades
  In   ▱  0.20s     Out  ▱  0.30s
  Curve  [╱] [⌒] [S]
› Timing
› Audio Effects                         +
› Advanced
```

| Section | Control | Behavior |
|---|---|---|
| Source | Waveform, play/pause, scrub | Asset audition, not scene playback |
| Source | Replace Audio | Visual asset picker, explicit resize policy |
| Volume | Slider + numeric %, mute icon, reset | Changes base gain or active key as indicated |
| Automation | Diamond, prev/next, curve picker | Edits canonical volume envelope |
| Playback | Once / Loop segmented control | Region repeats only in authored window |
| Playback | Speed presets, optional custom | Explicit rate change with duration impact |
| Fades | Paired compact time controls and curve presets | Same data as waveform handles |
| Timing | Scene start/end and source in/out | Shared timing commands; duration read-only |
| Effects | + menu, effect cards, enable/remove where supported | Selected effect expands only its controls |
| Advanced | Pan dial/slider, optional processing | Hidden until needed, accessible numeric alternative |

Use Inter and approved dark tokens, 28–32px controls, 4/8/12/16 spacing, 320px default panel. Compact fields must retain accessible labels, keyboard focus, units, min/max validation and clear error text. Do not force slider-only entry for precise timing. Gain reset restores 1, does not remove keys without confirmation. Mute preserves gain and fades. Pan reset center. Timing displayed as seconds or timecode per timeline settings; canonical ms never converted repeatedly by UI. Use real asset preview waveform only; loading skeleton, no sample waveform in production. Audio selection does not select fake canvas object. Show selected source info in header and real status if media missing.

## 8. Waveform generation and editing

Generate peaks from decoded audio or a validated streaming analysis worker. Store derived min/max peaks per bucket, optionally separate channels. Do not use synthetic random bars for actual source. Initial pipeline: repository retrieves Blob → decode/metadata adapter → peak extraction worker or chunked computation → cached multiresolution peak arrays → render visible viewport. Decoding all PCM has memory cost; enforce limit and release decoded buffers when not referenced. Key cache by content revision/hash, decode format and resolution; invalidate on replacement. Waveform for source trim samples relevant source region and maps to scene range at rate; loop repeats source region correctly, not stretched waveform. Peak values normalized consistently to full-scale amplitude, not auto-normalized independently per clip in a way that hides real level differences. If mono show combined track; stereo expanded view can show L/R. Long clip zoom uses coarser buckets; detailed zoom requests finer peaks. Clip muted visual treatment must not falsify source waveform.

Render peaks via canvas or SVG depending visible density, separate envelope overlay and accessible controls. Shared timeline virtualization; only visible clips draw. Waveform library (WaveSurfer candidate from 01) may serve asset audition and visualization; do not instantiate a separate independent player for every clip. Central audio scheduler owns actual lesson playback. Editor overlays, cursor, waveform and keys use same coordinate conversion as main timeline. Click selects clip; clicking ruler seeks; explicitly identify source preview scrub vs scene time. Drag volume line does not seek. Hit regions separate trim edges, fade handles, keyframe handles and drag body. Keyboard select key, Arrow nudges, delete selected key, numeric entry; use existing shortcut registry. On waveform unavailable, still allow timing/volume edits and show reason. Cancellation of pending peak task after asset deletion or project switch must not insert stale result.

## 9. Gain, volume automation and fade mathematics

Canonical `volume` is linear amplitude, 1 = 100%, 0 = mute. dB display optional; convert `20*log10(gain)` for positive gain, zero shows negative infinity or Mute. Do not take log of negative or zero without guard. Proposed envelope semantics: if no keys, use base gain. If keys exist, treat key values as absolute clip gain, not multipliers of base gain. Before first key use base gain until first key unless author inserts key at 0; proposed interpolation from implicit base at 0 to first key, with Linear unless explicit start easing extension. After final key hold last value. At exact key time use key value. Duplicate timestamp on same channel updates existing key or offers replace, never nondeterministic two keys. Base gain remains initial anchor, not second multiplicative volume control. Display current effective gain when key editing active, base gain otherwise. To adjust whole envelope proportionally, offer explicit scale-envelope command; avoid silent destructive overwrite.

Interpolation Linear, Ease In, Ease Out, Ease In Out use shared easing evaluator; Hold requires explicit discrete/hold representation in schema. For endpoints a,b and normalized eased p, gain=a+(b-a)*p; nonnegative clamp only for validated range and numeric noise. Use sample-accurate AudioParam scheduling (ramps or sampled curves), not React frame updates. When editing during playback cancel future automation safely, establish current gain and schedule new segment, short anti-click smoothing proposed 5–10ms. Do not assume all browser adapters support exact curve methods; test parity and fallbacks. At pause/resume and seek sample envelope at new local time and rebuild scheduled automation. Drag key horizontally changes local time; vertically changes gain. Add key at playhead samples current evaluated value to avoid jump. Previous/next key navigates local time and corresponding scene playhead. Deleting last key restores base gain, with warning if audibly different. Key changes undoable, one gesture one entry.

Fade factors in [0,1]. For linear fade-in duration f, factor clamp(u/f,0,1); fade-out duration g factor clamp((L-u)/g,0,1); zero duration factor 1. Apply chosen shared curve and reverse correctly for fade-out. Multiply independent fade factors with automation gain; do not overwrite key values when editing fades. Proposed baseline reject overlap of fade lengths or clamp explicitly at drag. Crossfade uses complementary gains over approved transition overlap: linear outgoing=1-p, incoming=p; equal-power outgoing=cos(pi*p/2), incoming=sin(pi*p/2). Equal-power does not guarantee peak-safe sum for correlated signals. Do not automatically crossfade every overlap; creator selects compatible clips and applies transition. Adjacent clips require available source handles and explicit overlap/boundary adjustment, with preview and atomic undo. Crossfade extension has one owner, not duplicate independent transition records. Combine clip fades and crossfade only under explicit policy (baseline reject conflicting same-edge fades or replace with confirmation). No baked changes to source bytes.

Effective source gain concept:

```text
clipGain(u) × fadeIn(u) × fadeOut(u) × crossfade(u)
× clipMuteGate × trackGain × trackMuteGate × trackEnableGate
× previewSoloGate × waitPolicyGain × masterGain
```

Effects may change signal amplitude; this scalar formula represents control gain, not guarantee of final sample peaks. Pan is independent stereo processing. Bus and effect order must be explicit. Mute gates should use anti-click smoothing except exact offline render boundary if defined. Metering measures output after appropriate stage, not authored volume percentages.

## 10. Audio effects and optional mixer

Audio Effects section contains + menu and compact applied effect cards. Selecting card expands only parameters supported by actual adapter. Proposed processing chain: source → clip effects in authored order → clip gain/fades → clip pan → track bus → master bus/limiter → output. Define where dry/wet mix occurs. Avoid recreating effects per animation frame. Effect bypass toggles require schema extension if absent; removing effect is different from bypass. Use actual supported nodes/processing and explicitly test sound. Current model has EQ, compressor, reverb and echo; source also requests noise reduction, voice enhancement and normalization. Implement progressively and never label an unsupported stub as functioning.

| Effect | Visual control | Implementation requirement |
|---|---|---|
| Equalizer | Frequency curve and band dots, exact Hz/dB/Q | Biquad/filter bank; validated frequencies below Nyquist |
| Compressor | Threshold/ratio, optional gain reduction meter | Actual dynamics processor; attack/release extensions if exposed |
| Reverb | Mix and decay | Real impulse/algorithmic reverb; deterministic impulse generation if used |
| Echo | Mix and decay/time | Delay with stable feedback below unity; cap tail |
| Noise Reduction | Amount and preview A/B | Separate DSP capability; do not equate simple lowpass with denoising |
| Voice Enhancement | Preset with supported EQ/compression chain | Label actual processing, no fake AI enhancement |
| Normalization | Analyze peak/loudness and target | Analysis-based gain, not source rewrite; clarify peak vs LUFS |

Effect ranges, defaults and tail policy require validation with actual DSP. Suggested EQ bands low/mid/high with gain ±12dB and Q positive; compressor threshold -60 to 0dB, ratio 1–20; echo/reverb mix 0–100%, finite decay up to configured cap. Do not expose these as mandatory form fields. Use reset, A/B audition, presets and optional advanced exact values. Track and master mixer optional accessible from A-track menu or Audio Properties; opens in existing contextual panel/temporary dialog. Faders, mute, solo, pan, meters, optional ducking. Master limiter is proposed safety feature with measurable output and documented export parity, not a claim that compressor alone prevents clipping. Multiple full-scale simultaneous sources can clip; display peak/overload indicator, allow gain staging, avoid unexpectedly loud feedback. No hardcoded automatic normalization of every source. For child lessons choose conservative preview default monitor gain; creator remains able to mix, never auto-increase volume. Ducking reacts to configured voice or blocking activity only; deterministic offline/runtime behavior needed before publish support. Tail processing at scene end: baseline truncate or explicitly fade tails within authored range; extension for tail duration must integrate shared duration policy. Do not silently extend scene from reverb or echo.

## 11. Text-to-Audio creation

Source requirement: generate reusable audio assets, not speech synthesis on every playback. Entry from Assets → Audio → Create Voice / Text-to-Audio and contextual feedback picker Create Text-to-Audio. Use compact creation dialog, text editor with count, voice cards with preview, language dropdown, speed segmented/presets and optional advanced pitch/tone only if provider advertises them. Name defaults from short dialogue or creator input; require nonblank name and dialogue. Language support capability-driven (English and Tamil requested as important, not guaranteed on any provider). Use BCP-47 metadata where supported. Voice selection lists actual provider voices and locale, not fake voice presets. Avoid impersonation/voice cloning features; baseline licensed provider voices. If provider requires credentials, use secure backend/proxy; never put secret API key into client build, localStorage or mock fixtures. Current local mock architecture has no real remote generation configured; show explicit provider-unavailable state or clearly labeled mock sample generation. Mock may return a prerecorded fixture Blob with mock metadata, but cannot claim it speaks arbitrary entered text. Browser speechSynthesis can audition available voices but does not generally supply reusable audio bytes; do not use it as proof of downloadable generated audio. A provider must actually return encoded media or an approved local synthesis adapter must render bytes.

Workflow: draft → validate capabilities → generate request → pending/cancellable → response media validation → audition ready → Save to Library and/or Add to Timeline. Regenerate starts a new generation request from editable dialogue/settings; retain previous valid take until new take succeeds. Cancellation invalidates request generation and late callback; provider may still incur usage, communicate if appropriate. Failure preserves input and previous take, Retry explicit, no infinite automatic retries. Handle quota, authentication, network error, unsupported language, content rejection, invalid audio output and storage failure separately. Do not promise generated speech quality, naturalness or pricing without configured provider verification. If provider remote, disclose that dialogue is sent to provider before generation and avoid transmitting child recordings or sensitive learner data by default.

```ts
// Proposed port; adapt to existing service architecture.
interface SpeechGenerationPort {
  getCapabilities(): Promise<SpeechCapabilities>;
  generate(request: SpeechGenerationRequest, signal: AbortSignal):
    Promise<{ blob: Blob; metadata: AudioGenerationDetails }>;
}
interface SpeechGenerationRequest {
  dialogue: string;
  language: string;
  voiceId: string;
  speakingRate?: number;
  pitch?: number;
  tone?: string;
}
```

`SpeechCapabilities` should enumerate valid locales, voice IDs, settings/ranges and limitations. Capability response may change; revalidate before send. Do not persist provider secrets in metadata. Generated result imports through same pipeline as uploaded audio, real duration/waveform. Save transaction writes blob+asset metadata atomically; Add to Timeline can combine new asset and clip in one undoable user command after durable blob write. Preview temporary media release on close/discard. Asset origin Generated Voices and metadata preserved in archive; no regeneration at playback/export. A generated voice behaves exactly like imported audio for trim, split, fade, loop, mix and effects.

Edit Dialogue opens previous generation metadata (requires explicit dialogue extension; older assets may lack text, show unavailable rather than reconstructing). Regenerate defaults to creating new asset/take, not silently replacing audio used in multiple scenes. Offer replace selected clip, or replace all references with impact summary, per asset policy. Preserve old bytes while referenced by undo/recovery. For different generated length show old/new duration and choose fit clip or preserve compatible existing window. If replacement invalidates trim, fades, keys or speak alignment, show repair options and apply atomically. Text-to-Audio is authoring, separate from student Voice Answer recognition, which cannot be implemented by this port.

## 12. Creator voice recording

Original source permits Recorded Voices where supported. Add Record Voice entry only when microphone and recording capability available, with explanation when unsupported. Request microphone on explicit click, never on panel mount. Show selected input (if permissions allow), recording timer, real level meter, pause/resume if adapter supports it, Stop, Cancel, review playback, re-record, name and Save. Record actual audio via getUserMedia/MediaRecorder candidate, negotiate supported MIME type and validate result. Permission denied, no device, device lost, recording error, tab visibility and timeout produce clear recovery; release tracks on cancel/stop/close/project switch. Proposed maximum take 10 minutes, configurable with memory/storage limits. Stop on app disposal, never keep hidden microphone active. Do not auto-record student voices as creator asset. Recording stays local unless creator explicitly invokes an external feature; raw student voice privacy belongs to 32. Use separate transient recording session state; no Blob URL or MediaStream in authored store. On save import recorded blob and metadata through library, generate peaks; on cancel discard temporary data. Audio monitoring optional off by default to avoid feedback. If microphone unsupported, Upload Audio remains available. No simulated successful microphone recording in production.

## 13. Character dialogue synchronization

Speech sound and pose animation are independent. Voice clip stays on A track; character Speak animation stays in character Object Timeline or derived Move-linked pose contribution when applicable. No mandatory target instance on audio clip; no automatic lip sync promised. Creator manually aligns voice and Speak range with shared ruler. Optional Fit Speak Animation to Audio operation: select character and compatible animation + explicit audio clip, derive intersection of audio scene range with character lifetime, convert to character-local start/end, show warning if partial overlap or no overlap, apply one undoable timing command. Do not create an extra visual object clip or separate duplicate sound action. If character lifetime [2000,8000), voice [3000,5500), Speak local [1000,3500). If voice extends beyond lifetime, offer trim animation to intersection or explicitly extend character clip with confirmation; never move/trim voice automatically. Animation speed stays chosen Slow/Normal/Fast and loops to fill assigned range. End behavior follows 14 (restore or hold per authored policy). Fit operation baseline is one-shot, not persistent coupling; later move/trim voice does not silently change character animation. Optional persistent link requires model extension, dependency tracking and clear unlink policy. Actual phoneme analysis, automatic visemes and skeletal lip sync are future capabilities; pose-based Speak is adequate baseline. Voice audio may continue while visual character hidden if authored, no hidden dependency on visibility.

## 14. Interaction-triggered audio and feedback inspector

Use canonical audio action specs from 03 and event rules from 16, not a second feedback-audio database. `playSound` and `playVoice` take assetId, gain, channel and loop. `stopSound`, `mute`, `unmute`, `changeVolume` address a runtime channel. Do not require visual instance targets; validate action target compatibility using activity/scene context and channel. If current shared target union requires an object, add explicit audio context target via schema migration. Channel identity is scoped to runtime scene/activation as appropriate, not a raw A-track label. Channel values must resolve predictably, not globally stop unrelated narration. Source examples: correct answer, incorrect answer, celebration, hint narration, question narration, completion and object click. Configure them from Activity Properties and Mapping with the same Add Action registry.

Feedback state inspector presents compact Sound and Voice cards with thumbnail/waveform, asset name, preview, gain and remove/replace. A + opens compatible audio picker; Create Text-to-Audio returns a saved asset reference. Playback order through existing sequential/parallel action groups; wait for completion through existing group/feedback barrier policy, not a duplicate boolean that disagrees with group wait. Advanced retrigger policy uses proposed channel extension: restart (stop prior handle then start), ignoreWhilePlaying (skip), overlap (bounded concurrent handles). Default proposal for repeated taps: restart short click sound or ignore while playing for longer voice; protect rewards separately via event dedupe. No unbounded audio per rapid tap. Loop off by default for feedback; loop cannot satisfy finite wait unless explicitly bounded/stopped. Preview feedback audio is audition only, no rule dispatch; Test Activity runs real isolated runtime. Explicitly label the two buttons.

```text
CORRECT FEEDBACK                         +
  ♪ Celebration         ▶     65%     ⋯
  🎙 Well done!           ▶    100%     ⋯
  🐔 Clap Animation                    ⋯
  +10 Increase Score                   ⋯
  Playback  [Together] [In order]
  Wait for required feedback          ✓
  › Advanced retrigger settings
```

This is a projection of canonical rules, not extra persisted values. Show only applicable controls. Select action to open its compact settings. Sound preview uses audition channel, runtime gain affects lesson only. Activity completion waits for actual finite media ended or defined bounded range when group policy requires. Decode/start failures settle handles as failed, release barrier according to configured recovery (retry feedback or continue where allowed); do not falsely report completed, do not re-award score on media retry. Pause lesson pauses both scene and feedback clocks; activity waiting pauses scene clock only. Retry cancels attempt-owned sound/voice and stale scheduled callbacks; completion cancels non-required temporary audio as policy defines. Navigation cancels all previous scene-owned channels; no old correct-answer sound resumes in new scene. Stop Sound stops designated channel's active handles, not every clip. Mute silences channel without stopping timing; Unmute restores prior gain. Change Volume modifies runtime channel gain, not authored asset or clip. No fixed timestamp required for event feedback.

## 15. Two clocks and waiting policies

Use scene clock for A-track scheduling and feedback clock for event handles admitted while scene blocked. A blocking activity at 6000ms freezes authored scene time exactly at boundary. Default all ordinary scene audio pauses and resumes from same source sample offset; event audio continues against monotonic feedback clock. Narration never accidentally restarts from source in-point after a wait. No score updates or interaction dispatch from audio scheduler itself; events flow through shared action engine. Preview scrubbing reconstructs scene visuals and optional deliberate scrub audition, but does not fire audio feedback. Seek invalidates current scene source generation and reschedules on Play; default scrub silent. Scene restart resets scene media and event channels according to runtime session reset policy, not authoring state.

Optional music wait policy requested in source:

| Policy | During blocking wait | On scene resume |
|---|---|---|
| Pause (baseline) | Stop/suspend at mapped source offset | Rebuild at same mapped offset |
| Continue | Music advances on feedback/wait clock only | Explicit rejoin policy needed |
| Duck | Continue music at reduced configured gain | Restore gain smoothly; rejoin explicit |
| Stop | Stop current source | Proposed re-evaluate scene range and restart at mapped offset if still active |

Continue/duck are extensions: maintain separate ephemeral phase offset only while waiting. Proposed rejoin policy resynchronize to authored scene offset with short crossfade, not change authored scene timing; may repeat music segment and must be documented. Alternative continuous ambience requires explicit separate phase-based bus extension and deterministic rules. Do not implement continue/duck by letting scene clock advance during activity. Finite music reaching source end while waiting stops unless looping; no silent repeat. For default pause, runtime `AudioContext` cannot globally suspend if event feedback shares it; pause scene-owned handles or bus scheduling selectively. Full user Pause may suspend all relevant handles/clocks (without interfering with independent permitted creator audition). Mute is not pause. On browser background/resume follow shared 16/35 policy, no hidden advancement of lesson, and report audio state accurately.

## 16. Shared audio engine architecture

One engine instance per isolated player/preview scope, with shared device/context service where safe. Authoring source audition has separate ownership and no runtime side effects. Pure compile maps validated clips to immutable scheduled records and event rules to canonical action specs. Pure evaluator computes active clips, offsets, gain/pan/rate and policy from scene/feedback time; imperative adapter creates and schedules actual audio nodes. Use Web Audio candidate from 01, media element/streaming adapter for large media only after fidelity tests. Browser buffers/nodes, media elements, worker messages, promises and abort handles are external resources, never serialized project state. No AudioContext per clip, no scheduling from React component render, no setInterval as timing authority.

```ts
// Illustrative narrow service contract, adapt to 16 ports.
interface AudioPlayRequest {
  executionId: string;
  assetId: AssetId;
  ownerScope: string;
  generation: number;
  sourceRange: TimeRange;
  sourceOffsetMs: number;
  rate: number;
  loop: boolean;
  gain: number;
  pan: number;
  channel: string;
}
interface AudioHandle {
  id: string;
  ended: Promise<'completed' | 'cancelled' | 'failed'>;
  stop(): void;
}
interface AudioRuntimePort {
  play(request: AudioPlayRequest): Promise<AudioHandle>;
  stopScope(scope: string): void;
  setChannelGain(scope: string, channel: string, gain: number): void;
  dispose(): void;
}
```

Actual port needs pause/resume, automation scheduling, channel mute and clock binding; extend existing 16 contract rather than duplicating it. Scheduler derives source offset from current scene time on late decode; do not play clip from beginning if decode completed after clip ended. Preload assets required for imminent scene and required feedback; avoid blocking on entire library. On user Play, request context resume with gesture; if browser blocks autoplay, show Tap to enable sound and resume policy without losing lesson progress. Use monotonic clock anchor and AudioContext currentTime conversion; handle drift by defined thresholds and reanchor, not periodic audible restarts. Schedule short lookahead windows (proposed 100–200ms, configurable after test); dedupe by scene generation + clip ID + playback occurrence. On clip range end stop handle and disconnect nodes. AudioBufferSourceNode is one-shot; create a new source on seek/resume, reuse decoded buffer. When canceling pending async decode, ignore stale completions and release resources. Handle media decode errors, context interrupted, device change and missing blobs; report safe diagnostics with asset/clip ID. No logs containing dialogue, raw voice or signed media URLs by default.

Mix scene sources, event sources and audition sources in separate buses. Master processing policy explicit. Per-track solo only affects scene monitoring, not feedback sounds by default; audition isolated and stops when entering lesson preview. Export never includes audition or debug channels. Embedded video audio uses video clip's mute/source policy; extraction creates real separate audio asset/clip and explicit mute original operation, never duplicate embedded audio automatically. Loop region playback and finite clip stopping must be independent. Cancel/resume scheduled gain automation at boundaries; stop effect tails according to documented scope. All handles settle once, even on concurrent stop/ended callback. Runtime dispose stops all sources, disconnects nodes, releases object URLs, revokes recording streams, cancels pending tasks and unsubscribes listeners. Shared context close only when service ownership allows. No leaked audio after preview modal closes.

## 17. Persistence, validation and recovery

Project data owns asset references, clip ranges, source trims, rate/loop, gain/pan/mute, fades, keys, supported effect configs, and canonical feedback actions. Store blob resources separately in IndexedDB/Dexie repository per 04. Generation metadata and origin persist with asset; waveform caches may persist optionally as disposable derived data and can regenerate. Editor state owns selected clip, track expansion, waveform zoom, audition position, monitoring solo and open sections; runtime owns source positions, bus gains, event handles, active feedback and clocks. No runtime writes into project. Commands validate project references, revisions and ownership; group changes in atomic history transaction. Autosave runs after committed edits, not during each pointer move or PCM sample. Blob transaction durable before referencing asset in saved project; failure preserves pending draft with Retry/Export Backup. Reopen project resolves blob references and regenerates caches; missing media show replace repair, not silent substitute. Undo/redo of replace/split preserves source blobs while referenced; garbage collection only after dependency/history/recovery policy permits.

Validation examples: audio asset points to existing blob; media duration positive; clip on A track; scene/source range valid; playbackRate finite; nonloop duration feasible; keys sorted and within approved local domain; fades valid; effect adapter supports authored type; event channel exists or is valid scoped default; looped required feedback bounded; crossfade endpoints same scene, actual overlap and compatible processing; generation voice metadata truthful mock label; no secret tokens; track mix extension validated. Project import uses schema migration and capability diagnostics. Unsupported effects may be retained as authored but require explicit bypass/repair before publish; do not drop silently. Export project archive includes source media and metadata, not decoded caches. Interactive package uses same runtime; linear export needs chosen interaction policy per 36, not arbitrary feedback simulation. Real offline audio render or supported media pipeline must prove gain/fade/rate/loop/transition parity; disclose unsupported DSP/codec before export. Do not claim audio baked into video without checking actual output stream.

## 18. Component architecture and Codex execution plan

```text
src/features/audio/
  components/AudioAssetRow.tsx
  components/AudioAssetPicker.tsx
  components/AudioProperties.tsx
  components/VolumeEnvelope.tsx
  components/AudioEffectsSection.tsx
  components/TextToAudioDialog.tsx
  components/VoiceRecorder.tsx
  components/AudioMixer.tsx
  commands/audioCommands.ts
  selectors/audioSelectors.ts
src/components/timeline/audio/AudioClip.tsx
src/components/timeline/audio/Waveform.tsx
src/engines/audio/clipTiming.ts
src/engines/audio/envelope.ts
src/engines/audio/mixPolicy.ts
src/runtime/scheduler/audioScheduler.ts
src/ports/audio.ts
src/adapters/audio/webAudioAdapter.ts
src/adapters/media/audioDecode.ts
src/workers/audioPeaks.worker.ts
src/services/speechGeneration.ts
src/mocks/audioFixtures.ts
```

Adapt folder names to repository and existing command/registry architecture. React TypeScript + SCSS BEM, reusable controls. No inline application styling; dynamic canvas coordinates/CSS custom properties only per 01/05 exception. Avoid duplicate audio stores or separate timeline implementation. Mock service implements same ports as production and clearly labels fake provider outputs; genuine local media playback from bundled licensed or creator-supplied samples. No external network required for import/edit/record supported locally. Use test fixtures with known PCM signals and durations, not proprietary music. Build capability matrix for browser and provider rather than assuming support. Audit prior behaviors and actual repository before changing types.

Implementation sequence: (A) inventory current audio records, timeline/player and asset storage; report migration gaps; (B) pure timing/trim/automation math and validation tests; (C) upload/metadata/peaks and durable assets; (D) A tracks and clip edit commands, inspector and waveform; (E) real shared playback adapter, gain/fades, seek/restart parity; (F) interaction channels, blocking wait and cancellation; (G) voice generation port and creator recording with honest capability states; (H) effects, mixer and crossfades progressively; (I) archive/export, accessibility and performance. Do not skip real playback tests because waveform UI appears correct. Each phase typecheck, run existing suites and add targeted unit/integration/browser tests. Document completed vs deferred capabilities with actual test evidence. No implementation claim from this spec alone.

## 19. Acceptance tests and quality gates

| Test | Expected evidence |
|---|---|
| Upload valid WAV | Decoded duration, actual waveform, real audition, survives reload |
| Reject invalid media | Actionable error, no orphan asset/blob |
| Drag to A track | Correct clip ID/range, no visual object or Play Sound rule |
| Trim at rate 1 | Source offset/end changes correctly, speed unchanged |
| Trim at rate 1.5 | Source delta equals scene delta × 1.5 within tolerance |
| Split inside clip | Continuous source and envelope or explicit unsupported limitation |
| Move clip | Same source window, fades, keys and rate |
| Loop clip | Correct repeated source offset, stop at authored end |
| Fade and keyframes | Actual output amplitude matches evaluated envelope; inspector sync |
| Mute and solo | Silence/monitor behavior as documented, no duration change |
| Concurrent music/voice | Mixed real output, no stale duplicate source |
| Seek and restart | Correct offset, no old source continues |
| Blocking activity | Scene audio paused, feedback audio actually plays, resume correct offset |
| Rapid repeated taps | Retrigger policy bounded; score dedupe separate |
| Retry/reset/navigation | Old channels and pending async callbacks cancelled |
| Generation unavailable | Honest unavailable/mock state, no fake success |
| Generation supported | Actual bytes, reusable asset, preserved metadata, reload playback |
| Recording denied | Clear error, no active microphone stream left behind |
| Fit Speak | Correct local interval, no audio trim/rate change |
| Replace referenced asset | Impact preview, atomic update, undo restores old bytes |
| Project backup | Source media + authored config restore correctly |
| Export | Verify real audio stream and supported effect parity |
| Keyboard access | All trim, volume, key and preview operations accessible without pointer |
| Cleanup | No orphan audio, object URLs, mic tracks or contexts after project close |

Unit test pure functions with known boundaries and fractional playback rates, invalid numeric input, fade factor zero/one, interpolation, loop modulo, crossfade and clock mapping. Integration test repository failure, async cancellation generations, command history and migrations. Browser tests use actual short generated sine-wave or spoken fixture audio; inspect output via offline rendering or measurable signal where supported, not just UI state. Verify playback after fresh reload, pause/resume, scene switch, narrow desktop at 1024px and full 1920/2560 targets. Accessibility test keyboard-only editor, focus restoration on dialogs, descriptive labels, meter not color-only, reduced-motion UI; do not use flashing feedback as sole correctness signal. Performance test many clips, zoom/scroll, long waveform extraction, memory cap and no audio reinitialization per render. Provider and microphone integration may require manual tests with actual permission and configured credentials; label unavailable tests as skipped, not passed.

## 20. Decisions, limitations and traceability

Source Update 06 requirements retained: reusable audio categories; independent A tracks; move/trim/split/duplicate; contextual General/Volume/Playback/Transitions/Timing/Effects/Advanced controls; actual waveforms; keyframe interpolation; fades and crossfade; Text-to-Audio asset creation and regeneration; independent Speak alignment; activity feedback sounds and voice with order/wait/retrigger; scene pause versus feedback playback; optional mixer; persistence and reference-safe deletion. No separate Audio Timeline or ordinary audio action forms.

Proposed engineering defaults needing repository verification: import and recording caps; gain 0–2 and rate 0.5–2; track sizes; fade overlap clamp and curve semantics; absolute key envelope and implicit base anchor; exact split limitations; wait rejoin policy; solo monitor-only; anti-click smoothing and scheduling lookahead; master limiting; DSP parameters; one-shot Speak fit; regeneration creates new take; scoped retrigger defaults. Existing 03 model requires deliberate extensions for generation dialogue/settings, clip label, richer tags/origin, track/master gain, wait policies, crossfade, Hold interpolation if missing, effect bypass and additional DSP kinds, and channel retrigger. Advanced noise reduction, normalization, voice enhancement, crossfade, loop-phase trim/split and pitch-preserving time stretch depend on implementation/capability. No configured speech generation provider, production microphone workflow or application repository was verified in creating this file. No code was modified, no runtime tests were executed. Codex must report actual implementation results and not treat this Markdown as a working feature.

**Next:** 20-DATA-VARIABLES-CONDITIONS.md — project/scene/activity variables, score, lists, timers, typed conditions and dynamic display.
