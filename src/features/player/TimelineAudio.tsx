import { useEffect, useRef, useState } from 'react';
import { useMediaSource } from '../../components/render/useMediaSource';
import type { AudioAsset } from '../../domain/models';
import type { CompiledAudioItem } from '../../engines/timeline';

export function TimelineAudio({
  item,
  asset,
  sceneTime,
  playing,
}: {
  item: CompiledAudioItem;
  asset: AudioAsset;
  sceneTime: number;
  playing: boolean;
}) {
  const source = useMediaSource(asset.source.blobId);
  const ref = useRef<HTMLAudioElement>(null);
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);
  const { range, settings } = item.clip;
  const elapsed = sceneTime - range.startMs;
  const remaining = range.endMs - sceneTime;
  const sourceLength =
    settings.sourceRange.endMs - settings.sourceRange.startMs;
  const position = elapsed * settings.playbackRate;
  const active =
    playing &&
    elapsed >= 0 &&
    remaining > 0 &&
    sourceLength > 0 &&
    (settings.loop || position < sourceLength) &&
    !settings.muted &&
    !item.track.audio?.muted;
  const target =
    (settings.sourceRange.startMs +
      (settings.loop ? position % sourceLength : position)) /
    1000;
  const volume = Math.min(
    1,
    Math.max(
      0,
      settings.volume *
        Math.min(
          1,
          settings.fadeInMs ? elapsed / settings.fadeInMs : 1,
          settings.fadeOutMs ? remaining / settings.fadeOutMs : 1,
        ),
    ),
  );
  useEffect(() => {
    const audio = ref.current;
    if (!audio || !ready || !active) return;
    audio.volume = volume;
    audio.playbackRate = settings.playbackRate;
    if (Math.abs(audio.currentTime - target) > 0.12 || audio.paused)
      audio.currentTime = Math.max(0, target);
  }, [ready, active, target, volume, settings.playbackRate]);
  useEffect(() => {
    const audio = ref.current;
    if (!audio || !ready || !active) return;
    let cancelled = false;
    void audio
      .play()
      .then(() => {
        if (!cancelled) setError('');
      })
      .catch(() => {
        if (!cancelled) setError('Audio unavailable: ' + asset.name);
      });
    return () => {
      cancelled = true;
      audio.pause();
    };
  }, [ready, active, asset.name, source]);
  return (
    <>
      <audio
        ref={ref}
        src={source}
        preload="auto"
        onLoadedData={() => setReady(true)}
        onEmptied={() => setReady(false)}
        onError={() => setError('Could not load ' + asset.name)}
      />
      {active && error && <span role="status">{error}</span>}
    </>
  );
}
