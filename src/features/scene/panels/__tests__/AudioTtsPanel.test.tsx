// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { createBlankProject } from '../../../../domain/fixtures';
import { useProjectStore } from '../../../../application/projectStore';
import { useEditorStore } from '../../../../application/editorStore';
import { MemoryBlobRepository } from '../../../../adapters/storage/memoryRepo';
import { AudioPanel } from '../AudioPanel';
import { AssetsPanel } from '../AssetsPanel';
import { ttsService } from '../../../../engines/tts/ttsService';
import {
  computeDurationMs,
  computeWaveformPeaks,
  encodePcmToWavBlob,
  hasNonSilentAudio,
} from '../../../../engines/tts/audioUtils';
import { KOKORO_VOICES } from '../../../../engines/tts/kokoroVoices';
import { sharedAudioEngine } from '../../../../adapters/audio/webAudioAdapter';
import {
  exportCanopyProjectArchive,
  importCanopyProjectArchive,
} from '../../../../adapters/export/exportEngine';
import type { TtsProvider } from '../../../../engines/tts/types';
import type { AudioAsset } from '../../../../domain/models';

if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

function makeSinePcm(durationSec: number, sampleRate = 24000, freq = 440): Float32Array {
  const len = Math.floor(durationSec * sampleRate);
  const out = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    out[i] = Math.sin((2 * Math.PI * freq * i) / sampleRate) * 0.4;
  }
  return out;
}

describe('Audio Tab and AI Text-to-Speech System', () => {
  let blobRepo: MemoryBlobRepository;

  beforeEach(() => {
    blobRepo = new MemoryBlobRepository();
    const blank = createBlankProject('Audio TTS Test');
    const sceneId = blank.sceneOrder[0]!;
    useProjectStore.getState().openProject(blank);
    useEditorStore.getState().setActiveScene(sceneId);
    useEditorStore.getState().setPlayheadMs(1500);

    const mockProvider: TtsProvider = {
      id: 'kokoro-82m',
      name: 'Kokoro-82M (Local ONNX)',
      modelVersion: 'onnx-community/Kokoro-82M-v1.0-ONNX',
      getLanguages: () => [
        { code: 'en-us', label: 'English (US)' },
        { code: 'en-gb', label: 'English (UK)' },
      ],
      getVoices: () => KOKORO_VOICES,
      isReady: () => true,
      ensureReady: async () => {},
      generate: async (req) => {
        const dur = req.voiceId === 'am_adam' ? 1.8 : 2.4;
        const samples = makeSinePcm(dur / Math.max(0.5, req.speed), 24000);
        return {
          samples,
          sampleRate: 24000,
          durationMs: computeDurationMs(samples.length, 24000),
          wavBlob: encodePcmToWavBlob(samples, 24000),
          waveform: computeWaveformPeaks(samples, 48),
          providerId: 'kokoro-82m',
          modelVersion: 'onnx-community/Kokoro-82M-v1.0-ONNX',
        };
      },
    };
    ttsService.registerProvider(mockProvider);
    ttsService.setActiveProvider('kokoro-82m');
  });

  it('encodes real non-silent PCM into valid WAV blob with accurate duration and waveform peaks', async () => {
    const pcm = makeSinePcm(1.5, 24000, 520);
    expect(hasNonSilentAudio(pcm)).toBe(true);
    expect(computeDurationMs(pcm.length, 24000)).toBe(1500);

    const wav = encodePcmToWavBlob(pcm, 24000);
    expect(wav.type).toBe('audio/wav');
    expect(wav.size).toBe(44 + pcm.length * 2);

    const peaks = computeWaveformPeaks(pcm, 32);
    expect(peaks).toHaveLength(32);
    expect(Math.max(...peaks)).toBe(1);
  });

  it('generates speech audio, adds to Project Audio (not AssetsPanel), plays directly, and adds to Motion Timeline', async () => {
    const unlockSpy = vi.spyOn(sharedAudioEngine, 'unlock').mockResolvedValue('running');
    const playSpy = vi.spyOn(sharedAudioEngine, 'playBlob').mockResolvedValue({
      ok: true,
      diagnostics: {
        durationSec: 2.4,
        sampleRate: 24000,
        numberOfChannels: 1,
        length: 57600,
        peakAmplitude: 0.4,
        hasNonSilentSamples: true,
      },
    });

    render(<AudioPanel blobRepo={blobRepo} />);

    // Enter dialogue & check character count + reserved mic button
    const textarea = screen.getByLabelText('Dialogue text');
    fireEvent.change(textarea, {
      target: { value: "Hello kids! I am QBuddy. Let's play a game." },
    });
    expect(screen.getByText('43 characters')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Voice typing coming soon/i })).toHaveAttribute(
      'aria-disabled',
      'true'
    );

    // Generate audio
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Generate audio/i }));
    });

    await waitFor(() => {
      const projectAudioSection = screen.getByRole('region', { name: 'Project audio' });
      expect(within(projectAudioSection).getByText(/Hello kids! I am QBuddy/i)).toBeInTheDocument();
    });

    const doc = useProjectStore.getState().document!;
    const genAssets = Object.values(doc.assets).filter(
      (a): a is AudioAsset => Boolean(a && a.kind === 'audio' && a.origin === 'generated')
    );
    expect(genAssets).toHaveLength(1);
    const asset = genAssets[0]!;
    expect(asset.durationMs).toBe(2400);
    expect(asset.generation?.voiceId).toBe('af_heart');
    expect(asset.generation?.waveform).toHaveLength(48);
    expect(await blobRepo.get(asset.source.blobId)).not.toBeNull();

    // Verify AssetsPanel does NOT duplicate generated audio cards
    const { unmount: unmountAssets } = render(<AssetsPanel blobRepo={blobRepo} />);
    expect(screen.queryAllByText(asset.name)).toHaveLength(1); // Only in AudioPanel
    unmountAssets();

    // Direct Play from Project Audio without timeline placement
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: `Play ${asset.name}` }));
    });
    expect(unlockSpy).toHaveBeenCalled();
    expect(playSpy).toHaveBeenCalledWith(
      'project-audio-preview',
      asset.source.blobId,
      expect.any(Blob),
      expect.objectContaining({ gainValue: 1 })
    );

    // Add to Timeline at playheadMs (1500ms)
    fireEvent.click(screen.getByRole('button', { name: `Add ${asset.name} to timeline` }));
    const afterClipDoc = useProjectStore.getState().document!;
    const clips = Object.values(afterClipDoc.clips).filter((c) => c?.kind === 'audio');
    expect(clips).toHaveLength(1);
    expect(clips[0]!.range).toEqual({ startMs: 1500, endMs: 3900 });

    unlockSpy.mockRestore();
    playSpy.mockRestore();
  });

  it('supports Voice Selector filtering, audio regeneration preserving stable ID + timeline clips, undo/redo, and archive round-trip', async () => {
    render(<AudioPanel blobRepo={blobRepo} />);

    // Open Voice Selector and filter to Male British voices
    fireEvent.click(screen.getByRole('button', { name: 'Select voice' }));
    const voiceDialog = screen.getByRole('dialog', { name: 'Select voice' });
    expect(voiceDialog).toBeInTheDocument();
    fireEvent.click(within(voiceDialog).getByRole('button', { name: 'Male' }));
    fireEvent.change(within(voiceDialog).getByLabelText('Filter by language'), {
      target: { value: 'en-gb' },
    });
    expect(within(voiceDialog).getByText('George')).toBeInTheDocument();
    expect(within(voiceDialog).queryByText('Heart')).toBeNull();
    fireEvent.click(within(voiceDialog).getByText('George'));

    // Generate with George
    fireEvent.change(screen.getByLabelText('Dialogue text'), { target: { value: 'Find the apple' } });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Generate audio/i }));
    });
    await waitFor(() => {
      const projectAudioSection = screen.getByRole('region', { name: 'Project audio' });
      expect(within(projectAudioSection).getByText('Find the apple')).toBeInTheDocument();
    });

    const doc1 = useProjectStore.getState().document!;
    const asset = Object.values(doc1.assets).find(
      (a): a is AudioAsset => Boolean(a && a.kind === 'audio' && a.origin === 'generated')
    )!;
    const stableId = asset.id;

    // Add to timeline
    fireEvent.click(screen.getByRole('button', { name: `Add ${asset.name} to timeline` }));
    const clipBefore = Object.values(useProjectStore.getState().document!.clips).find(
      (c) => c?.kind === 'audio'
    )!;
    expect(clipBefore.range.endMs - clipBefore.range.startMs).toBe(2400);

    // Open Edit generation settings modal and regenerate with Adam (1.8s)
    fireEvent.click(screen.getByRole('button', { name: `More options for ${asset.name}` }));
    fireEvent.click(screen.getByRole('menuitem', { name: /Edit generation settings/i }));
    const modal = screen.getByRole('dialog', { name: 'Edit generated audio' });
    expect(modal).toBeInTheDocument();

    // Change voice inside modal to Adam via voice selector button
    const voiceBtns = screen.getAllByText('George');
    fireEvent.click(voiceBtns[voiceBtns.length - 1]!);
    fireEvent.click(screen.getByText('Adam'));

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Regenerate Audio/i }));
    });

    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Edit generated audio' })).toBeNull();
    });

    const doc2 = useProjectStore.getState().document!;
    const updatedAsset = doc2.assets[stableId] as AudioAsset;
    expect(updatedAsset.id).toBe(stableId);
    expect(updatedAsset.durationMs).toBe(1800);
    expect(updatedAsset.generation?.voiceId).toBe('am_adam');

    // Timeline clip reference preserved & duration reconciled without moving startMs
    const clipAfter = Object.values(doc2.clips).find((c) => c?.kind === 'audio')!;
    expect(clipAfter.assetId).toBe(stableId);
    expect(clipAfter.range).toEqual({ startMs: 1500, endMs: 3300 });

    // Undo / Redo regeneration
    useProjectStore.getState().undo();
    expect((useProjectStore.getState().document!.assets[stableId] as AudioAsset).durationMs).toBe(2400);
    useProjectStore.getState().redo();
    expect((useProjectStore.getState().document!.assets[stableId] as AudioAsset).durationMs).toBe(1800);

    // Archive export + import round-trip preserves generated audio + blob
    const archive = await exportCanopyProjectArchive(useProjectStore.getState().document!, blobRepo);
    const targetRepo = new MemoryBlobRepository();
    const imported = await importCanopyProjectArchive(archive, targetRepo);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      const impAsset = imported.document.assets[stableId] as AudioAsset;
      expect(impAsset.generation?.voiceId).toBe('am_adam');
      expect(await targetRepo.get(impAsset.source.blobId)).not.toBeNull();
    }
  });
});
