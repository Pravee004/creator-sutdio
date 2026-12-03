import { useContext, useEffect, useRef } from 'react';
import type { AudioAsset, ClipId, Ms, ProjectDocument, SceneId } from '../../domain/models';
import { compileScene } from '../../engines/timeline';
import { sharedAudioEngine } from '../../adapters/audio/webAudioAdapter';
import { MediaRepository } from '../../components/render/useMediaSource';

interface ActiveClipPlayback {
  clipId: ClipId;
  blobId: string;
  playbackRate: number;
  loop: boolean;
  lastSceneTimeMs: Ms;
  starting: boolean;
}

export function useTimelineAudioSync(
  doc: ProjectDocument | null | undefined,
  sceneId: SceneId | null | undefined,
  sceneTimeMs: Ms,
  playing: boolean
): void {
  const mediaRepo = useContext(MediaRepository);
  const activeMapRef = useRef<Map<ClipId, ActiveClipPlayback>>(new Map());
  const prevTimeRef = useRef<Ms>(sceneTimeMs);
  const prevSceneIdRef = useRef<SceneId | null | undefined>(sceneId);

  // Stop all timeline audio on unmount
  useEffect(() => {
    const activeMap = activeMapRef.current;
    return () => {
      sharedAudioEngine.stopChannelsByPrefix('timeline:');
      activeMap.clear();
    };
  }, []);

  // Preload all audio buffers in the active scene so playback starts without decode lag
  useEffect(() => {
    if (!doc || !sceneId || !mediaRepo) return;
    const compiled = compileScene(doc, sceneId);
    if (!compiled) return;
    for (const item of compiled.audioItems) {
      const asset = doc.assets[item.clip.assetId];
      if (asset?.kind !== 'audio') continue;
      void mediaRepo
        .get(asset.source.blobId)
        .then((blob) => {
          if (blob) {
            return sharedAudioEngine.decodeAndVerifyBlob(asset.source.blobId, blob);
          }
          return undefined;
        })
        .catch(() => {});
    }
  }, [doc, sceneId, mediaRepo]);

  // Synchronize active audio clips with sceneTimeMs and playing state
  useEffect(() => {
    const activeMap = activeMapRef.current;
    const sceneChanged = prevSceneIdRef.current !== sceneId;
    prevSceneIdRef.current = sceneId;

    if (!playing || !doc || !sceneId || !mediaRepo || sceneChanged) {
      if (activeMap.size > 0) {
        sharedAudioEngine.stopChannelsByPrefix('timeline:');
        activeMap.clear();
      }
      prevTimeRef.current = sceneTimeMs;
      return;
    }

    const compiled = compileScene(doc, sceneId);
    if (!compiled) {
      sharedAudioEngine.stopChannelsByPrefix('timeline:');
      activeMap.clear();
      prevTimeRef.current = sceneTimeMs;
      return;
    }

    const timeDelta = sceneTimeMs - prevTimeRef.current;
    const jumped = timeDelta < -5 || timeDelta > 300;
    prevTimeRef.current = sceneTimeMs;

    const hasSolo = compiled.audioItems.some((item) => item.track.audio?.solo);
    const shouldKeep = new Set<ClipId>();

    for (const item of compiled.audioItems) {
      const asset = doc.assets[item.clip.assetId] as AudioAsset | undefined;
      if (!asset || asset.kind !== 'audio') continue;

      const { range, settings } = item.clip;
      const elapsed = sceneTimeMs - range.startMs;
      const remaining = range.endMs - sceneTimeMs;
      const sourceLength = settings.sourceRange.endMs - settings.sourceRange.startMs;
      const position = elapsed * settings.playbackRate;
      const trackPermits =
        item.track.enabled &&
        !item.track.audio?.muted &&
        (!hasSolo || Boolean(item.track.audio?.solo));

      const active =
        elapsed >= 0 &&
        remaining > 0 &&
        sourceLength > 0 &&
        (settings.loop || position < sourceLength) &&
        !settings.muted &&
        trackPermits;

      if (!active) continue;

      shouldKeep.add(item.clipId);
      const channel = `timeline:${item.clipId}`;
      const fadeFactor = Math.min(
        1,
        settings.fadeInMs > 0 ? Math.max(0, elapsed / settings.fadeInMs) : 1,
        settings.fadeOutMs > 0 ? Math.max(0, remaining / settings.fadeOutMs) : 1
      );
      const gainValue = Math.max(0, Math.min(2, settings.volume * fadeFactor));

      const existing = activeMap.get(item.clipId);
      const needsRestart =
        !existing ||
        existing.blobId !== asset.source.blobId ||
        existing.loop !== settings.loop ||
        jumped ||
        (!existing.starting && !sharedAudioEngine.hasChannel(channel));

      if (!needsRestart && existing) {
        if (Math.abs(existing.playbackRate - settings.playbackRate) > 1e-3) {
          sharedAudioEngine.updateChannelRate(channel, settings.playbackRate);
          existing.playbackRate = settings.playbackRate;
        }
        sharedAudioEngine.updateChannelGain(channel, gainValue);
        existing.lastSceneTimeMs = sceneTimeMs;
        continue;
      }

      const offsetMs =
        settings.sourceRange.startMs +
        (settings.loop ? position % sourceLength : position);
      const offsetSec = Math.max(0, offsetMs / 1000);
      const remainingSourceSec = Math.max(
        0.01,
        (settings.sourceRange.endMs - offsetMs) / 1000 / Math.max(0.25, settings.playbackRate)
      );
      const remainingClipSec = Math.max(0.01, remaining / 1000);
      const durationSec = settings.loop
        ? remainingClipSec
        : Math.min(remainingClipSec, remainingSourceSec);

      const stateEntry: ActiveClipPlayback = {
        clipId: item.clipId,
        blobId: asset.source.blobId,
        playbackRate: settings.playbackRate,
        loop: settings.loop,
        lastSceneTimeMs: sceneTimeMs,
        starting: true,
      };
      activeMap.set(item.clipId, stateEntry);

      void mediaRepo.get(asset.source.blobId).then((blob) => {
        const cur = activeMap.get(item.clipId);
        if (!blob || !cur || cur !== stateEntry) return;
        void sharedAudioEngine
          .playBlob(channel, asset.source.blobId, blob, {
            offsetSec,
            durationSec,
            gainValue,
            playbackRate: settings.playbackRate,
            loop: settings.loop,
            loopStartSec: settings.sourceRange.startMs / 1000,
            loopEndSec: settings.sourceRange.endMs / 1000,
          })
          .finally(() => {
            if (activeMap.get(item.clipId) === stateEntry) {
              stateEntry.starting = false;
            }
          });
      });
    }

    // Stop any clips that are no longer active, were deleted, or finished
    for (const clipId of Array.from(activeMap.keys())) {
      if (!shouldKeep.has(clipId)) {
        sharedAudioEngine.stopChannel(`timeline:${clipId}`);
        activeMap.delete(clipId);
      }
    }
  }, [doc, sceneId, sceneTimeMs, playing, mediaRepo]);
}
