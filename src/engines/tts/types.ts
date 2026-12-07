export type TtsGender = 'female' | 'male';

export interface TtsLanguage {
  code: string;
  label: string;
}

export interface TtsVoice {
  id: string;
  name: string;
  language: string;
  languageLabel: string;
  gender: TtsGender;
  grade?: string;
  traits?: string;
}

export interface TtsProgressEvent {
  phase: 'loading' | 'generating';
  progress: number; // 0..100
  message: string;
}

export interface TtsGenerateRequest {
  text: string;
  voiceId: string;
  language: string;
  speed: number;
}

export interface TtsGenerateResult {
  samples: Float32Array;
  sampleRate: number;
  durationMs: number;
  wavBlob: Blob;
  waveform: number[];
  providerId: string;
  modelVersion: string;
}

export interface TtsProvider {
  readonly id: string;
  readonly name: string;
  readonly modelVersion: string;
  getLanguages(): TtsLanguage[];
  getVoices(): TtsVoice[];
  isReady(): boolean;
  ensureReady(onProgress?: (ev: TtsProgressEvent) => void): Promise<void>;
  generate(
    request: TtsGenerateRequest,
    onProgress?: (ev: TtsProgressEvent) => void
  ): Promise<TtsGenerateResult>;
}
