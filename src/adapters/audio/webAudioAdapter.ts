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
    hasWindow && typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia) && 'MediaRecorder' in window;

  return {
    synthesisSupported,
    recognitionSupported,
    recorderSupported,
  };
}

export class WebAudioPlaybackAdapter {
  private ctx: AudioContext | null = null;
  private activeSources = new Map<string, { source: AudioBufferSourceNode; gain: GainNode }>();
  private decodedCache = new Map<string, AudioBuffer>();

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined' || !('AudioContext' in window)) return null;
    if (!this.ctx) {
      this.ctx = new AudioContext();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  async playBlob(channel: string, blobId: string, blob: Blob, gainValue = 1, offsetSec = 0): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.stopChannel(channel);
    let buffer = this.decodedCache.get(blobId);
    if (!buffer) {
      const arrayBuf = await blob.arrayBuffer();
      buffer = await ctx.decodeAudioData(arrayBuf);
      this.decodedCache.set(blobId, buffer);
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.value = Math.max(0, Math.min(2, gainValue));
    source.connect(gain);
    gain.connect(ctx.destination);
    source.start(0, Math.max(0, offsetSec));
    this.activeSources.set(channel, { source, gain });

    source.onended = () => {
      if (this.activeSources.get(channel)?.source === source) {
        this.activeSources.delete(channel);
      }
    };
  }

  stopChannel(channel: string): void {
    const active = this.activeSources.get(channel);
    if (active) {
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
    }
  }
}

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
