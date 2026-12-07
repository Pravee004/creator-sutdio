export interface SpeechCapabilities {
  synthesisSupported: boolean;
  recognitionSupported: boolean;
  recorderSupported: boolean;
}

export function probeAudioSpeechCapabilities(): SpeechCapabilities {
  const hasWindow = typeof window !== 'undefined';
  const synthesisSupported = hasWindow && 'speechSynthesis' in window;
  const recognitionSupported =
    hasWindow && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);
  const recorderSupported =
    hasWindow &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    'MediaRecorder' in window;

  return {
    synthesisSupported,
    recognitionSupported,
    recorderSupported,
  };
}

export interface DecodedAudioDiagnostics {
  durationSec: number;
  sampleRate: number;
  numberOfChannels: number;
  length: number;
  peakAmplitude: number;
  hasNonSilentSamples: boolean;
}

export interface PlayClipOptions {
  offsetSec?: number;
  durationSec?: number;
  gainValue?: number;
  playbackRate?: number;
  loop?: boolean;
  loopStartSec?: number;
  loopEndSec?: number;
  onEnded?: () => void;
}

async function readBlobArrayBuffer(blob: Blob): Promise<ArrayBuffer> {
  if (typeof blob.arrayBuffer === 'function') {
    return blob.arrayBuffer();
  }
  return new Promise<ArrayBuffer>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = () => reject(reader.error ?? new Error('Failed to read audio blob'));
    reader.readAsArrayBuffer(blob);
  });
}

export class WebAudioPlaybackAdapter {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private activeSources = new Map<
    string,
    { source: AudioBufferSourceNode; gain: GainNode; startedAt: number }
  >();
  private decodedCache = new Map<string, AudioBuffer>();
  private diagnosticsCache = new Map<string, DecodedAudioDiagnostics>();
  private masterVolume = 1;
  private masterMuted = false;

  private ensureGraph(): AudioContext | null {
    if (typeof window === 'undefined' || !('AudioContext' in window)) return null;
    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioContext();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.masterMuted ? 0 : this.masterVolume;
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  async unlock(): Promise<AudioContextState | 'unavailable'> {
    const ctx = this.ensureGraph();
    if (!ctx) return 'unavailable';
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Browser may still block outside user gesture
      }
    }
    return ctx.state;
  }

  getContextState(): AudioContextState | 'uninitialized' | 'unavailable' {
    if (typeof window === 'undefined' || !('AudioContext' in window)) return 'unavailable';
    return this.ctx ? this.ctx.state : 'uninitialized';
  }

  setMasterVolume(volume: number): void {
    this.masterVolume = Math.max(0, Math.min(2, volume));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(
        this.masterMuted ? 0 : this.masterVolume,
        this.ctx.currentTime
      );
    }
  }

  setMasterMuted(muted: boolean): void {
    this.masterMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(
        this.masterMuted ? 0 : this.masterVolume,
        this.ctx.currentTime
      );
    }
  }

  measureOutputSignal(): { peak: number; rms: number; hasSignal: boolean } {
    if (!this.analyser) return { peak: 0, rms: 0, hasSignal: false };
    const data = new Float32Array(this.analyser.fftSize);
    this.analyser.getFloatTimeDomainData(data);
    let peak = 0;
    let sumSq = 0;
    for (let i = 0; i < data.length; i++) {
      const v = Math.abs(data[i]!);
      if (v > peak) peak = v;
      sumSq += v * v;
    }
    const rms = Math.sqrt(sumSq / Math.max(1, data.length));
    return { peak, rms, hasSignal: peak > 1e-5 };
  }

  async playDiagnosticTone(
    durationMs = 250,
    freqHz = 440,
    gainValue = 0.12
  ): Promise<{ state: AudioContextState | 'unavailable'; started: boolean }> {
    const state = await this.unlock();
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || state !== 'running') {
      return { state, started: false };
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freqHz, ctx.currentTime);
    gain.gain.setValueAtTime(Math.max(0, Math.min(1, gainValue)), ctx.currentTime);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + Math.max(0.05, durationMs / 1000));
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    return { state, started: true };
  }

  async decodeAndVerifyBlob(
    blobId: string,
    blob: Blob
  ): Promise<{ buffer: AudioBuffer; diagnostics: DecodedAudioDiagnostics }> {
    const cachedBuf = this.decodedCache.get(blobId);
    const cachedDiag = this.diagnosticsCache.get(blobId);
    if (cachedBuf && cachedDiag) {
      return { buffer: cachedBuf, diagnostics: cachedDiag };
    }

    const ctx = this.ensureGraph();
    if (!ctx) {
      throw new Error('Web Audio API is unavailable in this environment');
    }
    if (!blob || blob.size === 0) {
      throw new Error('Audio file is empty (0 bytes)');
    }

    const arrayBuf = await readBlobArrayBuffer(blob);
    const buffer = await ctx.decodeAudioData(arrayBuf);
    if (!buffer || buffer.length === 0 || buffer.duration <= 0) {
      throw new Error('Decoded audio buffer is empty');
    }

    let peakAmplitude = 0;
    for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
      const samples = buffer.getChannelData(ch);
      const step = Math.max(1, Math.floor(samples.length / 8192));
      for (let i = 0; i < samples.length; i += step) {
        const abs = Math.abs(samples[i]!);
        if (abs > peakAmplitude) peakAmplitude = abs;
      }
    }

    const diagnostics: DecodedAudioDiagnostics = {
      durationSec: buffer.duration,
      sampleRate: buffer.sampleRate,
      numberOfChannels: buffer.numberOfChannels,
      length: buffer.length,
      peakAmplitude,
      hasNonSilentSamples: peakAmplitude > 1e-5,
    };

    this.decodedCache.set(blobId, buffer);
    this.diagnosticsCache.set(blobId, diagnostics);
    return { buffer, diagnostics };
  }

  async playBlob(
    channel: string,
    blobId: string,
    blob: Blob,
    gainOrOpts: number | PlayClipOptions = 1,
    offsetSecArg = 0
  ): Promise<{ ok: boolean; diagnostics?: DecodedAudioDiagnostics; error?: string }> {
    const opts: PlayClipOptions =
      typeof gainOrOpts === 'number'
        ? { gainValue: gainOrOpts, offsetSec: offsetSecArg }
        : gainOrOpts;

    const state = await this.unlock();
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) {
      return { ok: false, error: 'Web Audio API is unavailable' };
    }
    if (state === 'suspended') {
      return { ok: false, error: 'AudioContext is suspended (user interaction required)' };
    }

    this.stopChannel(channel);

    let buffer: AudioBuffer;
    let diagnostics: DecodedAudioDiagnostics;
    try {
      const decoded = await this.decodeAndVerifyBlob(blobId, blob);
      buffer = decoded.buffer;
      diagnostics = decoded.diagnostics;
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : String(err) };
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = Math.max(0.25, Math.min(4, opts.playbackRate ?? 1));

    const safeOffset = Math.max(0, Math.min(buffer.duration - 0.001, opts.offsetSec ?? 0));
    if (opts.loop) {
      source.loop = true;
      if (opts.loopStartSec !== undefined) source.loopStart = Math.max(0, opts.loopStartSec);
      if (opts.loopEndSec !== undefined && opts.loopEndSec > (opts.loopStartSec ?? 0)) {
        source.loopEnd = Math.min(buffer.duration, opts.loopEndSec);
      }
    }

    const clipGain = ctx.createGain();
    clipGain.gain.setValueAtTime(
      Math.max(0, Math.min(2, opts.gainValue ?? 1)),
      ctx.currentTime
    );

    source.connect(clipGain);
    clipGain.connect(this.masterGain);

    if (!opts.loop && opts.durationSec !== undefined && opts.durationSec > 0) {
      source.start(0, safeOffset, opts.durationSec);
    } else {
      source.start(0, safeOffset);
    }

    this.activeSources.set(channel, {
      source,
      gain: clipGain,
      startedAt: ctx.currentTime,
    });

    source.onended = () => {
      if (this.activeSources.get(channel)?.source === source) {
        source.disconnect();
        clipGain.disconnect();
        this.activeSources.delete(channel);
        opts.onEnded?.();
      }
    };

    return { ok: true, diagnostics };
  }

  invalidate(blobId: string): void {
    this.decodedCache.delete(blobId);
    this.diagnosticsCache.delete(blobId);
  }

  getChannelElapsedSec(channel: string): number | null {
    const active = this.activeSources.get(channel);
    if (!active || !this.ctx) return null;
    return Math.max(0, this.ctx.currentTime - active.startedAt);
  }

  hasChannel(channel: string): boolean {
    return this.activeSources.has(channel);
  }

  updateChannelGain(channel: string, gainValue: number): void {
    const active = this.activeSources.get(channel);
    if (!active || !this.ctx) return;
    active.gain.gain.setValueAtTime(
      Math.max(0, Math.min(2, gainValue)),
      this.ctx.currentTime
    );
  }

  updateChannelRate(channel: string, playbackRate: number): void {
    const active = this.activeSources.get(channel);
    if (!active) return;
    active.source.playbackRate.value = Math.max(0.25, Math.min(4, playbackRate));
  }

  stopChannel(channel: string): void {
    const active = this.activeSources.get(channel);
    if (active) {
      active.source.onended = null;
      try {
        active.source.stop();
      } catch {
        // Ignore already stopped
      }
      active.source.disconnect();
      active.gain.disconnect();
      this.activeSources.delete(channel);
    }
  }

  stopChannelsByPrefix(prefix: string): void {
    for (const ch of Array.from(this.activeSources.keys())) {
      if (ch.startsWith(prefix)) {
        this.stopChannel(ch);
      }
    }
  }

  stopAll(): void {
    for (const ch of Array.from(this.activeSources.keys())) {
      this.stopChannel(ch);
    }
  }

  dispose(): void {
    this.stopAll();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
      this.analyser = null;
    }
  }
}

export const sharedAudioEngine = new WebAudioPlaybackAdapter();

export function auditionSpeechSynthesis(text: string, language = 'en-IN'): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = language;
  window.speechSynthesis.speak(utter);
  return true;
}

export function createMockBeepWavBlob(durationMs = 600, freqHz = 440): Blob {
  const sampleRate = 22050;
  const numSamples = Math.floor((sampleRate * durationMs) / 1000);
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const env = Math.min(1, i / 400, (numSamples - i) / 400);
    const sample = Math.sin(2 * Math.PI * freqHz * t) * 0.25 * env;
    view.setInt16(44 + i * 2, Math.floor(sample * 32767), true);
  }

  return new Blob([buffer], { type: 'audio/wav' });
}
