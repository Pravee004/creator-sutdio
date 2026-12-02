import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SceneFrame } from '../../components/render/SceneFrame';
import type { ProjectDocument } from '../../domain/models';
import { compileScene } from '../../engines/timeline';
import type { BlobRepository } from '../../ports/storage';

export async function exportLinearVideo(
  project: ProjectDocument,
  media: BlobRepository,
  signal: AbortSignal,
  progress: (pct: number) => void,
) {
  const mimeType = [
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm',
  ].find((type) => MediaRecorder.isTypeSupported(type));
  if (!mimeType) throw new Error('WebM recording is unavailable.');
  const scenes = project.sceneOrder.map((id) => ({
    scene: project.scenes[id]!,
    compiled: compileScene(project, id)!,
  }));
  if (!scenes.length) throw new Error('Create a scene first.');
  const total = scenes.reduce((sum, s) => sum + s.compiled.durationMs, 0);
  const canvas = document.createElement('canvas');
  canvas.width = project.settings.canvas.width;
  canvas.height = project.settings.canvas.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not create video canvas.');
  const fps =
    project.settings.frameRate.numerator /
    project.settings.frameRate.denominator;
  const stream = canvas.captureStream(fps);
  const audio = scenes.some((s) => s.compiled.audioItems.length)
    ? new AudioContext()
    : null;
  const mix = audio?.createMediaStreamDestination();
  if (mix)
    mix.stream.getAudioTracks().forEach((track) => stream.addTrack(track));
  const images = new Map<string, string>();
  const buffers = new Map<string, AudioBuffer>();
  const recorder = new MediaRecorder(stream, { mimeType });
  try {
    for (const asset of Object.values(project.assets)) {
      if (asset?.kind !== 'image' && asset?.kind !== 'audio') continue;
      const blob = await media.get(asset.source.blobId);
      if (!blob) throw new Error('Missing media: ' + asset.name);
      if (asset.kind === 'audio' && audio)
        buffers.set(
          asset.id,
          await audio.decodeAudioData(await blob.arrayBuffer()),
        );
      else if (asset.kind === 'image') {
        const data = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(reader.error);
          reader.readAsDataURL(blob);
        });
        images.set('./assets/' + encodeURIComponent(asset.source.blobId), data);
      }
    }
    const draw = async (time: number) => {
      let local = time;
      let index = 0;
      while (
        index < scenes.length - 1 &&
        local >= scenes[index]!.compiled.durationMs
      )
        local -= scenes[index++]!.compiled.durationMs;
      const scene = scenes[index]!.scene;
      let markup = renderToStaticMarkup(
        createElement(SceneFrame, {
          project,
          scene,
          timeMs: Math.floor(local),
        }),
      );
      for (const [path, data] of images)
        markup = markup.replaceAll(
          'href="' + path + '"',
          'href="' + data + '"',
        );
      const url = URL.createObjectURL(
        new Blob([markup], { type: 'image/svg+xml' }),
      );
      try {
        const frame = new Image();
        frame.src = url;
        await frame.decode();
        ctx.drawImage(frame, 0, 0);
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    await draw(0);
    signal.throwIfAborted();
    if (audio && mix) {
      await audio.resume();
      const origin = audio.currentTime;
      // Keep timestamps advancing through gaps and after the last audible clip.
      const silence = audio.createConstantSource();
      silence.offset.value = 0;
      silence.connect(mix);
      silence.start(origin);
      silence.stop(origin + total / 1000);
      let offset = 0;
      for (const { compiled } of scenes) {
        const solo = compiled.audioItems.some((item) => item.track.audio?.solo);
        for (const { clip, track } of compiled.audioItems) {
          const settings = clip.settings;
          const duration =
            (Math.min(compiled.durationMs, clip.range.endMs) -
              clip.range.startMs) /
            1000;
          if (
            duration <= 0 ||
            track.audio?.muted ||
            settings.muted ||
            (solo && !track.audio?.solo)
          )
            continue;
          const source = audio.createBufferSource();
          source.buffer = buffers.get(clip.assetId) ?? null;
          source.playbackRate.value = settings.playbackRate;
          source.loop = settings.loop;
          source.loopStart = settings.sourceRange.startMs / 1000;
          source.loopEnd = settings.sourceRange.endMs / 1000;
          const gain = audio.createGain();
          source.connect(gain);
          gain.connect(mix);
          const start = origin + (offset + clip.range.startMs) / 1000;
          gain.gain.setValueAtTime(
            settings.fadeInMs ? 0 : settings.volume,
            start,
          );
          gain.gain.linearRampToValueAtTime(
            settings.volume,
            start + Math.min(duration, settings.fadeInMs / 1000),
          );
          if (settings.fadeOutMs) {
            gain.gain.setValueAtTime(
              settings.volume,
              start + Math.max(0, duration - settings.fadeOutMs / 1000),
            );
            gain.gain.linearRampToValueAtTime(0, start + duration);
          }
          source.start(start, source.loopStart);
          source.stop(
            start +
              (settings.loop
                ? duration
                : Math.min(
                    duration,
                    (source.loopEnd - source.loopStart) / settings.playbackRate,
                  )),
          );
        }
        offset += compiled.durationMs;
      }
    }
    const chunks: Blob[] = [];
    const recording = new Promise<Blob>((resolve, reject) => {
      recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      recorder.onerror = () => reject(new Error('Video recording failed.'));
      recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
    });
    recorder.start();
    const start = performance.now();
    while (performance.now() - start < total) {
      signal.throwIfAborted();
      const elapsed = performance.now() - start;
      await draw(Math.min(total - 1, elapsed));
      progress(Math.floor((elapsed / total) * 100));
      await new Promise((r) =>
        setTimeout(
          r,
          Math.max(0, 1000 / fps - (performance.now() - start - elapsed)),
        ),
      );
    }
    recorder.stop();
    return await recording;
  } finally {
    if (recorder.state !== 'inactive') recorder.stop();
    stream.getTracks().forEach((track) => track.stop());
    if (audio) await audio.close();
  }
}
