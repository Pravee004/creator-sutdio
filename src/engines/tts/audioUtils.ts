/**
 * Audio encoding, duration, and waveform utilities for generated speech.
 */

export function encodePcmToWavBlob(samples: Float32Array, sampleRate: number): Blob {
  const safeRate = Math.max(8000, Math.round(sampleRate || 24000));
  const numSamples = samples.length;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) {
      view.setUint8(offset + i, s.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, safeRate, true);
  view.setUint32(28, safeRate * 2, true); // byte rate
  view.setUint16(32, 2, true); // block align
  view.setUint16(34, 16, true); // bits per sample
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i] ?? 0));
    view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    offset += 2;
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

export function computeWaveformPeaks(samples: Float32Array, barCount = 48): number[] {
  const count = Math.max(8, barCount);
  if (samples.length === 0) return new Array(count).fill(0.05);
  const step = Math.max(1, Math.floor(samples.length / count));
  const raw: number[] = [];
  let maxPeak = 0;

  for (let i = 0; i < count; i++) {
    const start = i * step;
    const end = Math.min(samples.length, start + step);
    let peak = 0;
    for (let j = start; j < end; j++) {
      const v = Math.abs(samples[j] ?? 0);
      if (v > peak) peak = v;
    }
    raw.push(peak);
    if (peak > maxPeak) maxPeak = peak;
  }

  const norm = maxPeak > 1e-4 ? maxPeak : 1;
  return raw.map((p) => Math.max(0.08, Math.min(1, Math.round((p / norm) * 100) / 100)));
}

export function computeDurationMs(sampleCount: number, sampleRate: number): number {
  if (!(sampleCount > 0) || !(sampleRate > 0)) return 0;
  return Math.max(1, Math.round((sampleCount / sampleRate) * 1000));
}

export function hasNonSilentAudio(samples: Float32Array): boolean {
  for (let i = 0; i < samples.length; i++) {
    if (Math.abs(samples[i] ?? 0) > 1e-4) return true;
  }
  return false;
}
