import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Loader2, Play, Square, Volume2, X } from 'lucide-react';
import type { AudioAsset } from '../../../domain/models';
import type { TtsProgressEvent } from '../../../engines/tts/types';
import { ttsService } from '../../../engines/tts/ttsService';
import { sharedAudioEngine } from '../../../adapters/audio/webAudioAdapter';
import type { BlobRepository } from '../../../ports/storage';
import { useProjectStore } from '../../../application/projectStore';
import { VoiceSelectorPopover } from './VoiceSelectorPopover';

export interface EditGeneratedAudioModalProps {
  asset: AudioAsset;
  blobRepo: BlobRepository;
  onClose: () => void;
}

const MODAL_PREVIEW_CHANNEL = 'tts-edit-preview';

export const EditGeneratedAudioModal: React.FC<EditGeneratedAudioModalProps> = ({
  asset,
  blobRepo,
  onClose,
}) => {
  const dispatch = useProjectStore((s) => s.dispatch);
  const provider = ttsService.getProvider();
  const languages = provider.getLanguages();
  const voices = provider.getVoices();

  const [name, setName] = useState(asset.name);
  const [dialogue, setDialogue] = useState(asset.generation?.dialogueText ?? '');
  const [language, setLanguage] = useState(asset.generation?.language ?? languages[0]?.code ?? 'en-us');
  const [voiceId, setVoiceId] = useState(asset.generation?.voiceId ?? voices[0]?.id ?? 'af_heart');
  const [speed, setSpeed] = useState(asset.generation?.speed ?? 1);
  const [voiceMenuOpen, setVoiceMenuOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'generating' | 'error'>('idle');
  const [progress, setProgress] = useState<TtsProgressEvent | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [playingSample, setPlayingSample] = useState(false);
  const [playingCurrent, setPlayingCurrent] = useState(false);

  const voiceBtnRef = useRef<HTMLButtonElement | null>(null);
  const selectedVoice = voices.find((v) => v.id === voiceId) ?? voices[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !voiceMenuOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      sharedAudioEngine.stopChannel(MODAL_PREVIEW_CHANNEL);
    };
  }, [onClose, voiceMenuOpen]);

  const handlePlayVoiceSample = async () => {
    if (playingSample) {
      sharedAudioEngine.stopChannel(MODAL_PREVIEW_CHANNEL);
      setPlayingSample(false);
      return;
    }
    setErrorMsg(null);
    setPlayingCurrent(false);
    try {
      await sharedAudioEngine.unlock();
      const blob = await ttsService.getOrGenerateVoiceSample(voiceId, language);
      const res = await sharedAudioEngine.playBlob(MODAL_PREVIEW_CHANNEL, `sample:${voiceId}`, blob, {
        gainValue: 1,
        onEnded: () => setPlayingSample(false),
      });
      if (res.ok) setPlayingSample(true);
      else setErrorMsg(res.error ?? 'Playback failed.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    }
  };

  const handlePlayCurrentAudio = async () => {
    if (playingCurrent) {
      sharedAudioEngine.stopChannel(MODAL_PREVIEW_CHANNEL);
      setPlayingCurrent(false);
      return;
    }
    setErrorMsg(null);
    setPlayingSample(false);
    try {
      await sharedAudioEngine.unlock();
      const blob = await blobRepo.get(asset.source.blobId);
      if (!blob) {
        setErrorMsg('Audio file could not be loaded.');
        return;
      }
      const res = await sharedAudioEngine.playBlob(MODAL_PREVIEW_CHANNEL, asset.source.blobId, blob, {
        gainValue: 1,
        onEnded: () => setPlayingCurrent(false),
      });
      if (res.ok) setPlayingCurrent(true);
      else setErrorMsg(res.error ?? 'Playback failed.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    }
  };

  const handleRegenerate = async () => {
    const trimmed = dialogue.trim();
    if (!trimmed) {
      setErrorMsg('Please enter dialogue text.');
      return;
    }
    setStatus('generating');
    setErrorMsg(null);
    setProgress({ phase: 'loading', progress: 0, message: 'Preparing TTS model...' });
    try {
      const result = await ttsService.generateSpeech(
        { text: trimmed, voiceId, language, speed },
        (ev) => setProgress(ev)
      );
      const nextBlobRef = await blobRepo.put(result.wavBlob);
      sharedAudioEngine.invalidate(asset.source.blobId);

      const res = dispatch(
        {
          type: 'replaceAudioAsset',
          assetId: asset.id,
          name: name.trim() || asset.name,
          source: nextBlobRef,
          durationMs: result.durationMs,
          sampleRate: result.sampleRate,
          channels: 1,
          generation: {
            provider: result.providerId,
            modelVersion: result.modelVersion,
            language,
            voiceId,
            voiceName: selectedVoice?.name ?? voiceId,
            dialogueText: trimmed,
            speed,
            waveform: result.waveform,
            mock: false,
          },
        },
        'Regenerate speech audio'
      );
      if (!res.ok) {
        setStatus('error');
        setErrorMsg(res.diagnostics[0]?.message ?? 'Failed to update audio asset.');
        return;
      }
      onClose();
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : String(err));
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="cs-audio-modal-backdrop" onClick={onClose}>
      <div
        className="cs-audio-modal"
        role="dialog"
        aria-label="Edit generated audio"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cs-audio-modal__header">
          <h3 className="cs-audio-modal__title">Edit Generated Audio</h3>
          <button type="button" className="cs-tool-btn" aria-label="Close" onClick={onClose}>
            <X size={14} />
          </button>
        </div>

        <div className="cs-audio-modal__body">
          <label className="cs-audio-modal__field">
            <span>Audio name</span>
            <input
              type="text"
              className="cs-audio-modal__input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="cs-audio-modal__field">
            <span>Dialogue text</span>
            <textarea
              className="cs-audio-modal__textarea"
              rows={3}
              value={dialogue}
              onChange={(e) => setDialogue(e.target.value)}
            />
          </label>

          <div className="cs-audio-modal__row">
            <label className="cs-audio-modal__field">
              <span>Language</span>
              <select
                className="cs-audio-modal__select"
                value={language}
                onChange={(e) => {
                  const nextLang = e.target.value;
                  setLanguage(nextLang);
                  const firstForLang = voices.find((v) => v.language === nextLang);
                  if (firstForLang && selectedVoice?.language !== nextLang) {
                    setVoiceId(firstForLang.id);
                  }
                }}
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="cs-audio-modal__field">
              <span>Voice</span>
              <div className="cs-audio-modal__voice-row">
                <button
                  ref={voiceBtnRef}
                  type="button"
                  className="cs-audio-modal__voice-btn"
                  onClick={() => setVoiceMenuOpen((o) => !o)}
                >
                  <span>{selectedVoice?.name ?? voiceId}</span>
                  <ChevronDown size={13} />
                </button>
                <button
                  type="button"
                  className="cs-tool-btn"
                  aria-label="Preview voice"
                  onClick={() => void handlePlayVoiceSample()}
                >
                  {playingSample ? <Square size={12} /> : <Play size={12} />}
                </button>
              </div>
            </div>
          </div>

          <label className="cs-audio-modal__field">
            <div className="cs-audio-modal__speed-head">
              <span>Speaking speed</span>
              <span className="tabular-nums">{speed.toFixed(2)}×</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={2}
              step={0.05}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
            />
          </label>

          <div className="cs-audio-modal__preview-bar">
            <button
              type="button"
              className="cs-btn cs-btn--sm"
              onClick={() => void handlePlayCurrentAudio()}
            >
              {playingCurrent ? <Square size={12} /> : <Volume2 size={13} />}
              <span>{playingCurrent ? 'Stop current audio' : 'Preview current audio'}</span>
            </button>
            <span className="cs-audio-modal__meta tabular-nums">
              {(asset.durationMs / 1000).toFixed(1)}s
            </span>
          </div>

          {status === 'generating' && progress && (
            <div className="cs-audio-modal__progress" role="status">
              <Loader2 size={13} className="cs-spin" />
              <span>{progress.message}</span>
            </div>
          )}

          {errorMsg && (
            <div className="cs-audio-modal__error" role="alert">
              {errorMsg}
            </div>
          )}
        </div>

        <div className="cs-audio-modal__footer">
          <button type="button" className="cs-btn cs-btn--sm" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="cs-btn cs-btn--primary cs-btn--sm"
            disabled={status === 'generating'}
            onClick={() => void handleRegenerate()}
          >
            {status === 'generating' ? 'Regenerating...' : 'Regenerate Audio'}
          </button>
        </div>

        {voiceMenuOpen && (
          <VoiceSelectorPopover
            anchorRef={voiceBtnRef}
            voices={voices}
            languages={languages}
            selectedVoiceId={voiceId}
            onSelect={(v) => {
              setVoiceId(v.id);
              setLanguage(v.language);
            }}
            onClose={() => setVoiceMenuOpen(false)}
          />
        )}
      </div>
    </div>,
    document.body
  );
};
