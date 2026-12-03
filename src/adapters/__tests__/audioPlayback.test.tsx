// @vitest-environment jsdom
import { describe, expect, it, beforeEach, afterEach, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import {
  createMockBeepWavBlob,
  WebAudioPlaybackAdapter,
  sharedAudioEngine,
} from '../audio/webAudioAdapter';
import { MemoryBlobRepository } from '../storage/memoryRepo';
import { createNumberWorkshopProject } from '../../domain/fixtures';
import { useProjectStore } from '../../application/projectStore';
import { useEditorStore } from '../../application/editorStore';
import { MediaRepository } from '../../components/render/useMediaSource';
import { AssetsPanel } from '../../features/scene/panels/AssetsPanel';
import { useTimelineAudioSync } from '../../features/player/useTimelineAudioSync';
import type { AudioAsset } from '../../domain/models';

class MockAudioBufferSourceNode {
  buffer: AudioBuffer | null = null;
  playbackRate = { value: 1 };
  loop = false;
  loopStart = 0;
  loopEnd = 0;
  onended: (() => void) | null = null;
  startedWith: unknown[] | null = null;
  stopped = false;
  connectedTo: unknown[] = [];

  connect(dest: unknown) {
    this.connectedTo.push(dest);
    return dest;
  }
  disconnect() {}
  start(...args: unknown[]) {
    this.startedWith = args;
  }
  stop() {
    this.stopped = true;
  }
}

class MockOscillatorNode {
  type = 'sine';
  frequency = { setValueAtTime: vi.fn() };
  onended: (() => void) | null = null;
  connectedTo: unknown[] = [];
  started = false;
  stopped = false;
  connect(dest: unknown) {
    this.connectedTo.push(dest);
    return dest;
  }
  disconnect() {}
  start() {
    this.started = true;
  }
  stop() {
    this.stopped = true;
  }
}

class MockGainNode {
  gain = { value: 1, setValueAtTime: vi.fn((v: number) => { this.gain.value = v; }) };
  connectedTo: unknown[] = [];
  connect(dest: unknown) {
    this.connectedTo.push(dest);
    return dest;
  }
  disconnect() {}
}

class MockAnalyserNode {
  fftSize = 256;
  connectedTo: unknown[] = [];
  connect(dest: unknown) {
    this.connectedTo.push(dest);
    return dest;
  }
  disconnect() {}
  getFloatTimeDomainData(arr: Float32Array) {
    if (arr.length > 0) arr[0] = 0.25;
  }
}

class MockAudioContext {
  state: AudioContextState = 'suspended';
  currentTime = 0;
  destination = { kind: 'destination' };
  createdSources: MockAudioBufferSourceNode[] = [];
  createdGains: MockGainNode[] = [];
  createdOscillators: MockOscillatorNode[] = [];
  createdAnalysers: MockAnalyserNode[] = [];

  async resume() {
    this.state = 'running';
  }
  async close() {
    this.state = 'closed';
  }
  createGain() {
    const g = new MockGainNode();
    this.createdGains.push(g);
    return g as unknown as GainNode;
  }
  createAnalyser() {
    const a = new MockAnalyserNode();
    this.createdAnalysers.push(a);
    return a as unknown as AnalyserNode;
  }
  createOscillator() {
    const o = new MockOscillatorNode();
    this.createdOscillators.push(o);
    return o as unknown as OscillatorNode;
  }
  createBufferSource() {
    const s = new MockAudioBufferSourceNode();
    this.createdSources.push(s);
    return s as unknown as AudioBufferSourceNode;
  }
  async decodeAudioData(buf: ArrayBuffer) {
    const samples = new Float32Array(2205);
    samples[10] = 0.25;
    return {
      duration: buf.byteLength > 44 ? 0.6 : 0,
      sampleRate: 22050,
      numberOfChannels: 1,
      length: samples.length,
      getChannelData: () => samples,
    } as unknown as AudioBuffer;
  }
}

describe('Audio Playback Engine & Timeline Sync', () => {
  const origAudioContext = globalThis.AudioContext;

  beforeEach(() => {
    globalThis.AudioContext = MockAudioContext as unknown as typeof AudioContext;
    sharedAudioEngine.dispose();
  });

  afterEach(() => {
    sharedAudioEngine.dispose();
    globalThis.AudioContext = origAudioContext;
  });

  it('unlocks AudioContext, plays diagnostic tone, verifies non-silent samples, and routes through Master Gain & Analyser', async () => {
    const engine = new WebAudioPlaybackAdapter();
    const toneRes = await engine.playDiagnosticTone(200, 440, 0.12);
    expect(toneRes.state).toBe('running');
    expect(toneRes.started).toBe(true);
    expect(engine.measureOutputSignal().hasSignal).toBe(true);

    const wav = createMockBeepWavBlob(550, 587);
    const playRes = await engine.playBlob('test-ch', 'blob_1', wav, {
      offsetSec: 0.1,
      durationSec: 0.4,
      gainValue: 0.8,
      playbackRate: 1.25,
    });
    expect(playRes.ok).toBe(true);
    expect(playRes.diagnostics?.hasNonSilentSamples).toBe(true);
    expect(playRes.diagnostics?.peakAmplitude).toBeGreaterThan(0);
    expect(engine.hasChannel('test-ch')).toBe(true);

    engine.updateChannelGain('test-ch', 0.4);
    engine.stopChannel('test-ch');
    expect(engine.hasChannel('test-ch')).toBe(false);

    const emptyRes = await engine.playBlob('empty', 'blob_empty', new Blob([]), 1, 0);
    expect(emptyRes.ok).toBe(false);
    expect(emptyRes.error).toContain('empty');
    engine.dispose();
  });

  it('previews audio assets on hover and button click in AssetsPanel', async () => {
    const blobRepo = new MemoryBlobRepository();
    const doc = createNumberWorkshopProject();
    const wav = createMockBeepWavBlob(550, 587);
    const blobRef = await blobRepo.put(wav);
    const audioAsset: AudioAsset = {
      id: 'asset_audio_test' as AudioAsset['id'],
      name: 'Chime.wav',
      origin: 'uploaded',
      tags: ['audio'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      kind: 'audio',
      source: blobRef,
      durationMs: 550,
      category: 'effect',
    };
    doc.assets[audioAsset.id] = audioAsset;
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(doc.sceneOrder[0]!);

    render(
      <MediaRepository.Provider value={blobRepo}>
        <AssetsPanel blobRepo={blobRepo} />
      </MediaRepository.Provider>
    );

    const previewBtn = screen.getByRole('button', { name: 'Preview Chime.wav' });
    await act(async () => {
      fireEvent.click(previewBtn);
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(sharedAudioEngine.hasChannel('asset-preview')).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Stop preview Chime.wav' }));
    expect(sharedAudioEngine.hasChannel('asset-preview')).toBe(false);
  });

  it('synchronizes timeline audio clips during playback, pause, and stop without restarting on every tick', async () => {
    const blobRepo = new MemoryBlobRepository();
    const doc = createNumberWorkshopProject();
    const sceneId = doc.sceneOrder[0]!;
    const aTrackId = doc.scenes[sceneId]!.trackOrder.find(
      (tid) => doc.tracks[tid]?.kind === 'audio'
    )!;
    const wav = createMockBeepWavBlob(600, 440);
    const blobRef = await blobRepo.put(wav);
    const audioAsset: AudioAsset = {
      id: 'asset_tl_audio' as AudioAsset['id'],
      name: 'Narration.wav',
      origin: 'uploaded',
      tags: ['audio'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      kind: 'audio',
      source: blobRef,
      durationMs: 600,
      category: 'voice',
    };
    useProjectStore.getState().openProject(doc);
    useProjectStore.getState().dispatch({ type: 'addAsset', asset: audioAsset });
    useProjectStore.getState().dispatch({
      type: 'insertAudioClip',
      assetId: audioAsset.id,
      trackId: aTrackId,
      startMs: 500,
    });

    const curDoc = useProjectStore.getState().document!;
    const clipId = curDoc.tracks[aTrackId]!.clipOrder[0]!;
    const channel = `timeline:${clipId}`;

    const Harness = ({ time, playing }: { time: number; playing: boolean }) => {
      useTimelineAudioSync(curDoc, sceneId, time, playing);
      return null;
    };

    const { rerender } = render(
      <MediaRepository.Provider value={blobRepo}>
        <Harness time={600} playing={true} />
      </MediaRepository.Provider>
    );

    await act(async () => {
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(sharedAudioEngine.hasChannel(channel)).toBe(true);

    // Advancing playhead smoothly keeps same channel without tearing down
    rerender(
      <MediaRepository.Provider value={blobRepo}>
        <Harness time={650} playing={true} />
      </MediaRepository.Provider>
    );
    expect(sharedAudioEngine.hasChannel(channel)).toBe(true);

    // Pausing stops audio immediately
    rerender(
      <MediaRepository.Provider value={blobRepo}>
        <Harness time={650} playing={false} />
      </MediaRepository.Provider>
    );
    expect(sharedAudioEngine.hasChannel(channel)).toBe(false);
  });
});
