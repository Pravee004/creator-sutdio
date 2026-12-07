import {
  computeDurationMs,
  computeWaveformPeaks,
  encodePcmToWavBlob,
  hasNonSilentAudio,
} from './audioUtils';
import { KOKORO_LANGUAGES, KOKORO_VOICES } from './kokoroVoices';
import type {
  TtsGenerateRequest,
  TtsGenerateResult,
  TtsLanguage,
  TtsProgressEvent,
  TtsProvider,
  TtsVoice,
} from './types';

export const KOKORO_MODEL_VERSION = 'onnx-community/Kokoro-82M-v1.0-ONNX';

type WorkerResponse =
  | { id: number; type: 'progress'; phase: 'loading' | 'generating'; progress: number; message: string }
  | { id: number; type: 'ready' }
  | { id: number; type: 'result'; samples: Float32Array; sampleRate: number }
  | { id: number; type: 'error'; error: string };

export class KokoroTtsProvider implements TtsProvider {
  readonly id = 'kokoro-82m';
  readonly name = 'Kokoro-82M (Local ONNX)';
  readonly modelVersion = KOKORO_MODEL_VERSION;

  private worker: Worker | null = null;
  private ready = false;
  private nextReqId = 1;
  private pending = new Map<
    number,
    {
      resolve: (val: unknown) => void;
      reject: (err: Error) => void;
      onProgress?: (ev: TtsProgressEvent) => void;
    }
  >();

  getLanguages(): TtsLanguage[] {
    return KOKORO_LANGUAGES;
  }

  getVoices(): TtsVoice[] {
    return KOKORO_VOICES;
  }

  isReady(): boolean {
    return this.ready;
  }

  private getWorker(): Worker {
    if (typeof Worker === 'undefined') {
      throw new Error('Web Workers are not supported in this environment.');
    }
    if (!this.worker) {
      this.worker = new Worker(new URL('./kokoroWorker.ts', import.meta.url), {
        type: 'module',
      });
      this.worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
        const msg = event.data;
        const entry = this.pending.get(msg.id);
        if (!entry) return;
        if (msg.type === 'progress') {
          entry.onProgress?.({
            phase: msg.phase,
            progress: msg.progress,
            message: msg.message,
          });
          return;
        }
        this.pending.delete(msg.id);
        if (msg.type === 'error') {
          entry.reject(new Error(msg.error));
        } else if (msg.type === 'ready') {
          this.ready = true;
          entry.resolve(undefined);
        } else if (msg.type === 'result') {
          this.ready = true;
          entry.resolve({ samples: msg.samples, sampleRate: msg.sampleRate });
        }
      };
      this.worker.onerror = (ev) => {
        const err = new Error(ev.message || 'Kokoro TTS worker error');
        for (const entry of this.pending.values()) {
          entry.reject(err);
        }
        this.pending.clear();
        this.worker?.terminate();
        this.worker = null;
        this.ready = false;
      };
    }
    return this.worker;
  }

  async ensureReady(onProgress?: (ev: TtsProgressEvent) => void): Promise<void> {
    if (this.ready) return;
    const worker = this.getWorker();
    const id = this.nextReqId++;
    await new Promise<void>((resolve, reject) => {
      this.pending.set(id, {
        resolve: () => resolve(),
        reject,
        onProgress,
      });
      worker.postMessage({ id, type: 'init' });
    });
  }

  async generate(
    request: TtsGenerateRequest,
    onProgress?: (ev: TtsProgressEvent) => void
  ): Promise<TtsGenerateResult> {
    const trimmed = request.text.trim();
    if (!trimmed) {
      throw new Error('Please enter dialogue text to generate speech.');
    }
    const worker = this.getWorker();
    const id = this.nextReqId++;
    const speed = Math.max(0.5, Math.min(2, request.speed || 1));

    const { samples, sampleRate } = await new Promise<{
      samples: Float32Array;
      sampleRate: number;
    }>((resolve, reject) => {
      this.pending.set(id, {
        resolve: (val) => resolve(val as { samples: Float32Array; sampleRate: number }),
        reject,
        onProgress,
      });
      worker.postMessage({
        id,
        type: 'generate',
        text: trimmed,
        voiceId: request.voiceId,
        speed,
      });
    });

    if (!samples || samples.length === 0 || !hasNonSilentAudio(samples)) {
      throw new Error('Generated speech audio was empty or silent.');
    }

    const wavBlob = encodePcmToWavBlob(samples, sampleRate);
    const durationMs = computeDurationMs(samples.length, sampleRate);
    const waveform = computeWaveformPeaks(samples, 48);

    return {
      samples,
      sampleRate,
      durationMs,
      wavBlob,
      waveform,
      providerId: this.id,
      modelVersion: this.modelVersion,
    };
  }
}

/**
 * Optional provider adapter for a self-hosted local TTS HTTP service
 * (for environments where browser-side WebGPU/WASM inference is unsuitable).
 */
export class SelfHostedTtsProvider implements TtsProvider {
  readonly id = 'self-hosted-tts';
  readonly name = 'Self-Hosted Local TTS';
  readonly modelVersion = 'http-v1';

  constructor(
    private readonly baseUrl: string,
    private readonly voices: TtsVoice[] = KOKORO_VOICES,
    private readonly languages: TtsLanguage[] = KOKORO_LANGUAGES
  ) {}

  getLanguages(): TtsLanguage[] {
    return this.languages;
  }

  getVoices(): TtsVoice[] {
    return this.voices;
  }

  isReady(): boolean {
    return true;
  }

  async ensureReady(): Promise<void> {
    // Stateless HTTP endpoint
  }

  async generate(
    request: TtsGenerateRequest,
    onProgress?: (ev: TtsProgressEvent) => void
  ): Promise<TtsGenerateResult> {
    onProgress?.({ phase: 'generating', progress: 30, message: 'Requesting speech synthesis...' });
    const res = await fetch(`${this.baseUrl.replace(/\/$/, '')}/synthesize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });
    if (!res.ok) {
      throw new Error(`Self-hosted TTS failed (${res.status})`);
    }
    const wavBlob = await res.blob();
    const arrayBuffer = await wavBlob.arrayBuffer();
    const ctx = new AudioContext();
    try {
      const decoded = await ctx.decodeAudioData(arrayBuffer);
      const samples = decoded.getChannelData(0);
      return {
        samples,
        sampleRate: decoded.sampleRate,
        durationMs: computeDurationMs(samples.length, decoded.sampleRate),
        wavBlob,
        waveform: computeWaveformPeaks(samples, 48),
        providerId: this.id,
        modelVersion: this.modelVersion,
      };
    } finally {
      await ctx.close();
    }
  }
}
