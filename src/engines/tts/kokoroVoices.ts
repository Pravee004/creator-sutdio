import type { TtsLanguage, TtsVoice } from './types';

export const KOKORO_LANGUAGES: TtsLanguage[] = [
  { code: 'en-us', label: 'English (US)' },
  { code: 'en-gb', label: 'English (UK)' },
];

export const KOKORO_VOICES: TtsVoice[] = [
  { id: 'af_heart', name: 'Heart', language: 'en-us', languageLabel: 'English (US)', gender: 'female', grade: 'A' },
  { id: 'af_bella', name: 'Bella', language: 'en-us', languageLabel: 'English (US)', gender: 'female', grade: 'A-' },
  { id: 'af_nicole', name: 'Nicole', language: 'en-us', languageLabel: 'English (US)', gender: 'female', grade: 'B-' },
  { id: 'af_sarah', name: 'Sarah', language: 'en-us', languageLabel: 'English (US)', gender: 'female', grade: 'C+' },
  { id: 'af_sky', name: 'Sky', language: 'en-us', languageLabel: 'English (US)', gender: 'female', grade: 'C-' },
  { id: 'af_alloy', name: 'Alloy', language: 'en-us', languageLabel: 'English (US)', gender: 'female', grade: 'C' },
  { id: 'af_aoede', name: 'Aoede', language: 'en-us', languageLabel: 'English (US)', gender: 'female', grade: 'C+' },
  { id: 'af_jessica', name: 'Jessica', language: 'en-us', languageLabel: 'English (US)', gender: 'female', grade: 'D' },
  { id: 'af_kore', name: 'Kore', language: 'en-us', languageLabel: 'English (US)', gender: 'female', grade: 'C+' },
  { id: 'af_nova', name: 'Nova', language: 'en-us', languageLabel: 'English (US)', gender: 'female', grade: 'C' },
  { id: 'af_river', name: 'River', language: 'en-us', languageLabel: 'English (US)', gender: 'female', grade: 'D' },
  { id: 'am_adam', name: 'Adam', language: 'en-us', languageLabel: 'English (US)', gender: 'male', grade: 'F+' },
  { id: 'am_echo', name: 'Echo', language: 'en-us', languageLabel: 'English (US)', gender: 'male', grade: 'D' },
  { id: 'am_eric', name: 'Eric', language: 'en-us', languageLabel: 'English (US)', gender: 'male', grade: 'D' },
  { id: 'am_fenrir', name: 'Fenrir', language: 'en-us', languageLabel: 'English (US)', gender: 'male', grade: 'C+' },
  { id: 'am_liam', name: 'Liam', language: 'en-us', languageLabel: 'English (US)', gender: 'male', grade: 'D' },
  { id: 'am_michael', name: 'Michael', language: 'en-us', languageLabel: 'English (US)', gender: 'male', grade: 'C+' },
  { id: 'am_onyx', name: 'Onyx', language: 'en-us', languageLabel: 'English (US)', gender: 'male', grade: 'D' },
  { id: 'am_puck', name: 'Puck', language: 'en-us', languageLabel: 'English (US)', gender: 'male', grade: 'C+' },
  { id: 'am_santa', name: 'Santa', language: 'en-us', languageLabel: 'English (US)', gender: 'male', grade: 'D-' },
  { id: 'bf_emma', name: 'Emma', language: 'en-gb', languageLabel: 'English (UK)', gender: 'female', grade: 'B-' },
  { id: 'bf_isabella', name: 'Isabella', language: 'en-gb', languageLabel: 'English (UK)', gender: 'female', grade: 'C' },
  { id: 'bf_alice', name: 'Alice', language: 'en-gb', languageLabel: 'English (UK)', gender: 'female', grade: 'D' },
  { id: 'bf_lily', name: 'Lily', language: 'en-gb', languageLabel: 'English (UK)', gender: 'female', grade: 'D' },
  { id: 'bm_george', name: 'George', language: 'en-gb', languageLabel: 'English (UK)', gender: 'male', grade: 'C' },
  { id: 'bm_lewis', name: 'Lewis', language: 'en-gb', languageLabel: 'English (UK)', gender: 'male', grade: 'D+' },
  { id: 'bm_daniel', name: 'Daniel', language: 'en-gb', languageLabel: 'English (UK)', gender: 'male', grade: 'D' },
  { id: 'bm_fable', name: 'Fable', language: 'en-gb', languageLabel: 'English (UK)', gender: 'male', grade: 'C' },
];

export function findKokoroVoice(voiceId: string): TtsVoice | undefined {
  return KOKORO_VOICES.find((v) => v.id === voiceId);
}
