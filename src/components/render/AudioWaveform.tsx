import { useContext, useEffect, useState } from 'react';
import type { BlobId, TimeRange } from '../../domain/models';
import type { BlobRepository } from '../../ports/storage';
import { MediaRepository } from './useMediaSource';

type Envelope = { durationMs: number; peaks: Float32Array };
const cache = new WeakMap<
  Pick<BlobRepository, 'get'>,
  Map<BlobId, Promise<Envelope>>
>();

async function analyze(blob: Blob): Promise<Envelope> {
  const context = new OfflineAudioContext(1, 1, 22050);
  const audio = await context.decodeAudioData(await blob.arrayBuffer());
  const peaks = new Float32Array(Math.min(1024, audio.length));
  for (let channel = 0; channel < audio.numberOfChannels; channel++) {
    const samples = audio.getChannelData(channel);
    for (let i = 0; i < samples.length; i++) {
      const bin = Math.floor((i * peaks.length) / samples.length);
      peaks[bin] = Math.max(peaks[bin]!, Math.abs(samples[i]!));
    }
  }
  return { durationMs: audio.duration * 1000, peaks };
}

export function AudioWaveform({
  blobId,
  sourceRange,
}: {
  blobId: BlobId;
  sourceRange: TimeRange;
}) {
  const repo = useContext(MediaRepository);
  const [envelope, setEnvelope] = useState<Envelope>();
  useEffect(() => {
    setEnvelope(undefined);
    if (!repo) return;
    let live = true;
    let byId = cache.get(repo);
    if (!byId) {
      byId = new Map();
      cache.set(repo, byId);
    }
    let result = byId.get(blobId);
    if (!result) {
      result = repo.get(blobId).then((blob) => {
        if (!blob) throw Error('Missing audio');
        return analyze(blob);
      });
      byId.set(blobId, result);
      if (byId.size > 100) byId.delete(byId.keys().next().value!);
    }
    void result
      .then((env) => {
        if (live) setEnvelope(env);
      })
      .catch(() => byId.delete(blobId));
    return () => {
      live = false;
    };
  }, [blobId, repo]);
  if (!envelope) return null;
  const { durationMs, peaks } = envelope;
  const selected = peaks.slice(
    Math.floor((sourceRange.startMs / durationMs) * peaks.length),
    Math.ceil((sourceRange.endMs / durationMs) * peaks.length),
  );
  if (!selected.length) return null;
  const path = Array.from(
    selected,
    (peak, i) => `M${i},${1 - peak}v${peak * 2}`,
  ).join(' ');
  return (
    <svg
      aria-hidden="true"
      className="cs-waveform"
      viewBox={`0 0 ${selected.length} 2`}
      preserveAspectRatio="none"
    >
      <path d={path} stroke="currentColor" fill="none" />
    </svg>
  );
}
