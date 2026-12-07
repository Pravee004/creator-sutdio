/**
 * Reserved Speech-to-Text (STT) service interface for future voice typing
 * in the Text-to-Speech dialogue input (Web Speech API / Whisper / Transformers.js).
 */

export interface SttLanguageOption {
  code: string;
  label: string;
}

export const RESERVED_STT_LANGUAGES: SttLanguageOption[] = [
  { code: 'en-US', label: 'English (US)' },
  { code: 'en-IN', label: 'English (India)' },
  { code: 'ta-IN', label: 'Tamil (India)' },
];

export interface SttTranscriptEvent {
  text: string;
  isFinal: boolean;
}

export interface SttSession {
  stop(): void;
}

export interface SttProvider {
  readonly id: string;
  readonly name: string;
  isSupported(): boolean;
  startListening(
    language: string,
    onTranscript: (ev: SttTranscriptEvent) => void,
    onError: (err: Error) => void
  ): SttSession;
}
