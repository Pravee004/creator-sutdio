import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AudioLines,
  ChevronDown,
  Copy,
  Download,
  Edit3,
  Loader2,
  Mic,
  MoreHorizontal,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Square,
  Trash2,
  Upload,
  User,
} from 'lucide-react';
import { createId, nowIso } from '../../../domain/ids';
import type { AssetId, AudioAsset, TrackId } from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import type { BlobRepository } from '../../../ports/storage';
import { sharedAudioEngine } from '../../../adapters/audio/webAudioAdapter';
import { ttsService } from '../../../engines/tts/ttsService';
import type { TtsProgressEvent } from '../../../engines/tts/types';
import { computeWaveformPeaks } from '../../../engines/tts/audioUtils';
import { Tooltip } from '../../../components/ui/Tooltip';
import { VoiceSelectorPopover } from './VoiceSelectorPopover';
import { EditGeneratedAudioModal } from './EditGeneratedAudioModal';
import './AudioPanel.scss';

const DIRECT_PREVIEW_CHANNEL = 'project-audio-preview';

function buildShortAudioName(dialogue: string): string {
  const cleaned = dialogue.trim().replace(/\s+/g, ' ');
  if (!cleaned) return 'Generated Speech';
  return cleaned.length > 34 ? `${cleaned.slice(0, 34).trim()}…` : cleaned;
}

export interface AudioPanelProps {
  blobRepo: BlobRepository;
}

export const AudioPanel: React.FC<AudioPanelProps> = ({ blobRepo }) => {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);
  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const playheadMs = useEditorStore((s) => s.playheadMs);

  const provider = ttsService.getProvider();
  const languages = provider.getLanguages();
  const voices = provider.getVoices();

  const [dialogue, setDialogue] = useState('');
  const [language, setLanguage] = useState(languages[0]?.code ?? 'en-us');
  const [voiceId, setVoiceId] = useState(voices[0]?.id ?? 'af_heart');
  const [speed, setSpeed] = useState(1);

  const [voiceMenuOpen, setVoiceMenuOpen] = useState(false);
  const [sampleLoading, setSampleLoading] = useState(false);
  const [samplePlaying, setSamplePlaying] = useState(false);

  const [genPhase, setGenPhase] = useState<'idle' | 'loading' | 'generating' | 'success' | 'error'>('idle');
  const [genProgress, setGenProgress] = useState<TtsProgressEvent | null>(null);
  const [genError, setGenError] = useState<string | null>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [openMenuId, setOpenMenuId] = useState<AssetId | null>(null);
  const [renamingId, setRenamingId] = useState<AssetId | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const [editingAsset, setEditingAsset] = useState<AudioAsset | null>(null);

  const [playingAssetId, setPlayingAssetId] = useState<AssetId | null>(null);
  const [pausedOffsetsSec, setPausedOffsetsSec] = useState<Partial<Record<AssetId, number>>>({});
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const [playbackError, setPlaybackError] = useState<string | null>(null);

  const voiceTriggerRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const selectedVoice = voices.find((v) => v.id === voiceId) ?? voices[0];

  const projectAudioItems = useMemo(() => {
    if (!doc) return [];
    const q = searchQuery.trim().toLowerCase();
    return Object.values(doc.assets)
      .filter((a): a is AudioAsset => Boolean(a && a.kind === 'audio' && a.origin === 'generated'))
      .filter((a) => (!q ? true : a.name.toLowerCase().includes(q) || (a.generation?.voiceName ?? '').toLowerCase().includes(q)))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [doc, searchQuery]);

  // Poll live playback progress for the active preview item
  useEffect(() => {
    if (!playingAssetId || !doc) return;
    const asset = doc.assets[playingAssetId];
    if (!asset || asset.kind !== 'audio') return;
    const totalSec = Math.max(0.1, asset.durationMs / 1000);
    const baseOffset = pausedOffsetsSec[playingAssetId] ?? 0;

    const timer = window.setInterval(() => {
      const elapsed = sharedAudioEngine.getChannelElapsedSec(DIRECT_PREVIEW_CHANNEL);
      if (elapsed === null) return;
      setPlaybackProgress(Math.min(1, (baseOffset + elapsed) / totalSec));
    }, 60);

    return () => window.clearInterval(timer);
  }, [playingAssetId, pausedOffsetsSec, doc]);

  useEffect(() => {
    return () => {
      sharedAudioEngine.stopChannel(DIRECT_PREVIEW_CHANNEL);
    };
  }, []);

  useEffect(() => {
    if (!openMenuId) return;
    const close = () => setOpenMenuId(null);
    window.addEventListener('pointerdown', close);
    return () => window.removeEventListener('pointerdown', close);
  }, [openMenuId]);

  if (!doc || !activeSceneId) return null;

  const ensureAudioTrackId = (): TrackId | null => {
    const scene = doc.scenes[activeSceneId];
    if (!scene) return null;
    const existing = scene.trackOrder.find((tid) => doc.tracks[tid]?.kind === 'audio' && !doc.tracks[tid]?.editorLocked);
    if (existing) return existing;
    const res = dispatch({ type: 'addTrack', sceneId: activeSceneId, kind: 'audio', name: 'Audio 1' });
    if (res.ok && res.changedEntityIds[0]) {
      return res.changedEntityIds[0] as TrackId;
    }
    return null;
  };

  const handleToggleVoiceSample = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (samplePlaying) {
      sharedAudioEngine.stopChannel(DIRECT_PREVIEW_CHANNEL);
      setSamplePlaying(false);
      return;
    }
    setGenError(null);
    setPlayingAssetId(null);
    setSampleLoading(true);
    try {
      await sharedAudioEngine.unlock();
      const blob = await ttsService.getOrGenerateVoiceSample(voiceId, language);
      const res = await sharedAudioEngine.playBlob(DIRECT_PREVIEW_CHANNEL, `sample:${voiceId}`, blob, {
        gainValue: 1,
        onEnded: () => setSamplePlaying(false),
      });
      if (!res.ok) setGenError(res.error ?? 'Failed to play voice sample.');
      else setSamplePlaying(true);
    } catch (err) {
      setGenError(err instanceof Error ? err.message : String(err));
    } finally {
      setSampleLoading(false);
    }
  };

  const handleGenerateAudio = async () => {
    const trimmed = dialogue.trim();
    if (!trimmed) {
      setGenPhase('error');
      setGenError('Please enter dialogue text before generating audio.');
      return;
    }
    setGenError(null);
    setGenPhase(provider.isReady() ? 'generating' : 'loading');
    setGenProgress({
      phase: provider.isReady() ? 'generating' : 'loading',
      progress: 5,
      message: provider.isReady() ? 'Generating audio...' : 'Preparing voice engine...',
    });

    try {
      const result = await ttsService.generateSpeech(
        { text: trimmed, voiceId, language, speed },
        (ev) => {
          setGenPhase(ev.phase);
          setGenProgress(ev);
        }
      );

      const blobRef = await blobRepo.put(result.wavBlob);

      const now = nowIso();
      const assetId = createId<'asset'>('asset');
      const asset: AudioAsset = {
        id: assetId,
        kind: 'audio',
        name: buildShortAudioName(trimmed),
        origin: 'generated',
        tags: ['tts', result.providerId],
        source: blobRef,
        durationMs: result.durationMs,
        sampleRate: result.sampleRate,
        channels: 1,
        category: 'voice',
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
        createdAt: now,
        updatedAt: now,
      };

      const res = dispatch({ type: 'addAsset', asset }, 'Generate speech audio');
      if (!res.ok) {
        throw new Error(res.diagnostics[0]?.message ?? 'Failed to save generated audio.');
      }

      setGenPhase('success');
      setGenProgress(null);
      window.setTimeout(() => {
        setGenPhase((cur) => (cur === 'success' ? 'idle' : cur));
      }, 2200);
    } catch (err) {
      setGenPhase('error');
      setGenProgress(null);
      setGenError(err instanceof Error ? err.message : String(err));
    }
  };

  const handlePlayOrPauseAsset = async (asset: AudioAsset) => {
    setPlaybackError(null);
    setSamplePlaying(false);

    if (playingAssetId === asset.id) {
      const elapsed = sharedAudioEngine.getChannelElapsedSec(DIRECT_PREVIEW_CHANNEL) ?? 0;
      const base = pausedOffsetsSec[asset.id] ?? 0;
      sharedAudioEngine.stopChannel(DIRECT_PREVIEW_CHANNEL);
      setPausedOffsetsSec((prev) => ({ ...prev, [asset.id]: base + elapsed }));
      setPlayingAssetId(null);
      return;
    }

    sharedAudioEngine.stopChannel(DIRECT_PREVIEW_CHANNEL);
    setPlayingAssetId(null);

    try {
      await sharedAudioEngine.unlock();
      const blob = await blobRepo.get(asset.source.blobId);
      if (!blob) {
        setPlaybackError(`Missing audio data for "${asset.name}".`);
        return;
      }

      const startOffset = pausedOffsetsSec[asset.id] ?? 0;
      const safeOffset = startOffset >= asset.durationMs / 1000 - 0.05 ? 0 : startOffset;
      if (safeOffset === 0) {
        setPausedOffsetsSec((prev) => ({ ...prev, [asset.id]: 0 }));
      }

      const res = await sharedAudioEngine.playBlob(DIRECT_PREVIEW_CHANNEL, asset.source.blobId, blob, {
        gainValue: 1,
        offsetSec: safeOffset,
        onEnded: () => {
          setPlayingAssetId((cur) => (cur === asset.id ? null : cur));
          setPausedOffsetsSec((prev) => ({ ...prev, [asset.id]: 0 }));
          setPlaybackProgress(0);
        },
      });

      if (!res.ok) {
        setPlaybackError(res.error ?? 'Audio playback failed.');
        return;
      }
      setPlayingAssetId(asset.id);
    } catch (err) {
      setPlaybackError(err instanceof Error ? err.message : String(err));
    }
  };

  const handleAddToTimeline = (asset: AudioAsset) => {
    const trackId = ensureAudioTrackId();
    if (!trackId) return;
    dispatch(
      {
        type: 'insertAudioClip',
        assetId: asset.id,
        trackId,
        startMs: Math.max(0, Math.round(playheadMs)),
      },
      `Add ${asset.name} to timeline`
    );
  };

  const handleRegenerateQuick = async (asset: AudioAsset) => {
    const text = asset.generation?.dialogueText?.trim();
    if (!text) {
      setEditingAsset(asset);
      return;
    }
    setGenPhase('generating');
    setGenError(null);
    try {
      const result = await ttsService.generateSpeech(
        {
          text,
          voiceId: asset.generation?.voiceId ?? voiceId,
          language: asset.generation?.language ?? language,
          speed: asset.generation?.speed ?? 1,
        },
        (ev) => setGenProgress(ev)
      );
      const nextBlobRef = await blobRepo.put(result.wavBlob);
      sharedAudioEngine.invalidate(asset.source.blobId);
      dispatch(
        {
          type: 'replaceAudioAsset',
          assetId: asset.id,
          source: nextBlobRef,
          durationMs: result.durationMs,
          sampleRate: result.sampleRate,
          channels: 1,
          generation: {
            ...asset.generation,
            provider: result.providerId,
            modelVersion: result.modelVersion,
            language: asset.generation?.language ?? language,
            voiceId: asset.generation?.voiceId ?? voiceId,
            waveform: result.waveform,
            mock: false,
          },
        },
        'Regenerate speech audio'
      );
      setGenPhase('success');
    } catch (err) {
      setGenPhase('error');
      setGenError(err instanceof Error ? err.message : String(err));
    }
  };

  const handleDownloadAsset = async (asset: AudioAsset) => {
    const blob = await blobRepo.get(asset.source.blobId);
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${asset.name.replace(/[^a-z0-9-_]+/gi, '_') || 'speech'}.wav`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleUploadAudioFile = async (file: File) => {
    try {
      const blobRef = await blobRepo.put(file);
      const { buffer, diagnostics } = await sharedAudioEngine.decodeAndVerifyBlob(blobRef.blobId, file);
      const waveform = computeWaveformPeaks(buffer.getChannelData(0), 48);
      const now = nowIso();
      const asset: AudioAsset = {
        id: createId<'asset'>('asset'),
        kind: 'audio',
        name: file.name.replace(/\.[^.]+$/, '') || 'Uploaded Audio',
        origin: 'generated',
        tags: ['uploaded-audio'],
        source: blobRef,
        durationMs: Math.max(100, Math.round(diagnostics.durationSec * 1000)),
        sampleRate: diagnostics.sampleRate,
        channels: diagnostics.numberOfChannels,
        category: 'voice',
        generation: {
          provider: 'upload',
          language: 'en-us',
          voiceId: 'upload',
          voiceName: 'Uploaded',
          waveform,
          mock: false,
        },
        createdAt: now,
        updatedAt: now,
      };
      dispatch({ type: 'addAsset', asset }, 'Upload audio');
    } catch (err) {
      setPlaybackError(err instanceof Error ? err.message : 'Failed to decode uploaded audio.');
    }
  };

  return (
    <div className="cs-audio-panel">
      <div className="cs-audio-panel__header">
        <h2 className="cs-audio-panel__title">Audio</h2>
        <Tooltip label="Upload audio file">
          <button
            type="button"
            className="cs-tool-btn"
            aria-label="Upload audio file"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={14} />
          </button>
        </Tooltip>
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleUploadAudioFile(f);
            e.target.value = '';
          }}
        />
      </div>

      {/* Section 1: Text to speech */}
      <section className="cs-audio-panel__section" aria-label="Text to speech">
        <h3 className="cs-audio-panel__section-title">Text to speech</h3>

        <div className="cs-audio-panel__text-box">
          <textarea
            className="cs-audio-panel__textarea"
            aria-label="Dialogue text"
            placeholder="Enter dialogue for your lesson..."
            value={dialogue}
            onChange={(e) => setDialogue(e.target.value)}
          />
          <div className="cs-audio-panel__text-footer">
            <span className="cs-audio-panel__char-count tabular-nums">
              {dialogue.length} {dialogue.length === 1 ? 'character' : 'characters'}
            </span>
            <Tooltip label="Voice typing — Coming soon">
              <button
                type="button"
                className="cs-audio-panel__mic-btn"
                aria-label="Voice typing coming soon"
                aria-disabled="true"
                onClick={(e) => e.preventDefault()}
              >
                <Mic size={13} />
              </button>
            </Tooltip>
          </div>
        </div>

        <label className="cs-audio-panel__field">
          <span className="cs-audio-panel__label">Language</span>
          <select
            className="cs-audio-panel__select"
            aria-label="Language"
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

        <div className="cs-audio-panel__field">
          <span className="cs-audio-panel__label">Voice</span>
          <div
            ref={voiceTriggerRef}
            role="button"
            tabIndex={0}
            className="cs-audio-panel__voice-trigger"
            aria-label="Select voice"
            aria-expanded={voiceMenuOpen}
            onClick={() => setVoiceMenuOpen((o) => !o)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setVoiceMenuOpen((o) => !o);
              }
            }}
          >
            <span className="cs-audio-panel__voice-main">
              <User size={14} />
              <span>{selectedVoice?.name ?? voiceId}</span>
            </span>
            <span className="cs-audio-panel__voice-actions">
              <Tooltip label={samplePlaying ? 'Stop voice sample' : 'Play voice sample'}>
                <button
                  type="button"
                  className="cs-tool-btn"
                  aria-label={samplePlaying ? 'Stop voice sample' : 'Play voice sample'}
                  disabled={sampleLoading}
                  onClick={(e) => void handleToggleVoiceSample(e)}
                >
                  {sampleLoading ? (
                    <Loader2 size={12} className="cs-spin" />
                  ) : samplePlaying ? (
                    <Square size={11} />
                  ) : (
                    <Play size={12} />
                  )}
                </button>
              </Tooltip>
              <ChevronDown size={14} />
            </span>
          </div>
        </div>

        <label className="cs-audio-panel__field">
          <span className="cs-audio-panel__label">
            <span>Speed</span>
            <span className="tabular-nums">{speed.toFixed(2)}×</span>
          </span>
          <input
            type="range"
            className="cs-audio-panel__slider"
            aria-label="Speaking speed"
            min={0.5}
            max={2}
            step={0.05}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </label>

        <button
          type="button"
          className="cs-audio-panel__generate-btn"
          disabled={genPhase === 'loading' || genPhase === 'generating' || !dialogue.trim()}
          onClick={() => void handleGenerateAudio()}
        >
          {genPhase === 'loading' || genPhase === 'generating' ? (
            <Loader2 size={15} className="cs-spin" />
          ) : (
            <AudioLines size={15} />
          )}
          <span>
            {genPhase === 'loading'
              ? 'Loading model…'
              : genPhase === 'generating'
                ? 'Generating…'
                : 'Generate audio'}
          </span>
        </button>

        {(genPhase === 'loading' || genPhase === 'generating') && genProgress && (
          <div className="cs-audio-panel__status" role="status">
            <div className="cs-audio-panel__status-row">
              <span>{genProgress.message}</span>
            </div>
            <div className="cs-audio-panel__progress-track">
              <div
                className="cs-audio-panel__progress-fill"
                style={{ width: `${Math.max(8, genProgress.progress)}%` }}
              />
            </div>
          </div>
        )}

        {genPhase === 'success' && (
          <div className="cs-audio-panel__status cs-audio-panel__status--success" role="status">
            Audio generated successfully.
          </div>
        )}

        {genError && (
          <div className="cs-audio-panel__status cs-audio-panel__status--error" role="alert">
            <span>{genError}</span>
            <button
              type="button"
              className="cs-btn cs-btn--sm"
              onClick={() => void handleGenerateAudio()}
            >
              Retry
            </button>
          </div>
        )}
      </section>

      <div className="cs-audio-panel__divider" />

      {/* Section 2: Project audio */}
      <section className="cs-audio-panel__section" aria-label="Project audio">
        <div className="cs-audio-panel__section-head">
          <h3 className="cs-audio-panel__section-title">Project audio</h3>
          <Tooltip label="Search project audio">
            <button
              type="button"
              className={`cs-tool-btn ${searchOpen ? 'cs-tool-btn--active' : ''}`}
              aria-label="Search project audio"
              onClick={() => setSearchOpen((v) => !v)}
            >
              <Search size={13} />
            </button>
          </Tooltip>
        </div>

        {searchOpen && (
          <input
            type="text"
            className="cs-audio-panel__search-input"
            placeholder="Filter generated audio..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
        )}

        {playbackError && (
          <div className="cs-audio-panel__status cs-audio-panel__status--error" role="alert">
            {playbackError}
          </div>
        )}

        <div className="cs-audio-panel__list">
          {projectAudioItems.length === 0 ? (
            <div className="cs-audio-panel__empty">
              No generated audio yet. Enter dialogue above and click Generate audio.
            </div>
          ) : (
            projectAudioItems.map((asset) => {
              const isPlaying = playingAssetId === asset.id;
              const bars = asset.generation?.waveform ?? [0.25, 0.5, 0.7, 0.4, 0.8, 0.6, 0.35, 0.55];
              const progressRatio = isPlaying ? playbackProgress : 0;

              return (
                <div
                  key={asset.id}
                  className="cs-audio-item"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('application/x-canopy-audio-asset', asset.id);
                    e.dataTransfer.effectAllowed = 'copy';
                  }}
                >
                  <div className="cs-audio-item__top">
                    <Tooltip label={isPlaying ? 'Pause' : 'Play'}>
                      <button
                        type="button"
                        className="cs-audio-item__play-btn"
                        aria-label={isPlaying ? `Pause ${asset.name}` : `Play ${asset.name}`}
                        onClick={() => void handlePlayOrPauseAsset(asset)}
                      >
                        {isPlaying ? <Pause size={12} /> : <Play size={12} />}
                      </button>
                    </Tooltip>

                    <div className="cs-audio-item__info">
                      {renamingId === asset.id ? (
                        <input
                          type="text"
                          className="cs-audio-item__rename-input"
                          value={renameDraft}
                          autoFocus
                          onChange={(e) => setRenameDraft(e.target.value)}
                          onBlur={() => {
                            if (renameDraft.trim()) {
                              dispatch({ type: 'renameAsset', assetId: asset.id, name: renameDraft.trim() });
                            }
                            setRenamingId(null);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              if (renameDraft.trim()) {
                                dispatch({ type: 'renameAsset', assetId: asset.id, name: renameDraft.trim() });
                              }
                              setRenamingId(null);
                            } else if (e.key === 'Escape') {
                              setRenamingId(null);
                            }
                          }}
                        />
                      ) : (
                        <span className="cs-audio-item__name" title={asset.name}>
                          {asset.name}
                        </span>
                      )}
                      <span className="cs-audio-item__meta tabular-nums">
                        {asset.generation?.voiceName ?? asset.generation?.voiceId ?? 'Voice'} ·{' '}
                        {(asset.durationMs / 1000).toFixed(1)}s
                      </span>
                    </div>

                    <div className="cs-audio-item__actions">
                      <Tooltip label="Add to timeline">
                        <button
                          type="button"
                          className="cs-tool-btn"
                          aria-label={`Add ${asset.name} to timeline`}
                          onClick={() => handleAddToTimeline(asset)}
                        >
                          <Plus size={13} />
                        </button>
                      </Tooltip>
                      <Tooltip label="More options">
                        <button
                          type="button"
                          className="cs-tool-btn"
                          aria-label={`More options for ${asset.name}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId((cur) => (cur === asset.id ? null : asset.id));
                          }}
                        >
                          <MoreHorizontal size={13} />
                        </button>
                      </Tooltip>
                    </div>
                  </div>

                  <div className="cs-audio-item__waveform" aria-hidden="true">
                    {bars.map((amp, idx) => {
                      const played = progressRatio > 0 && idx / bars.length <= progressRatio;
                      return (
                        <span
                          key={idx}
                          className={`cs-audio-item__bar ${played ? 'cs-audio-item__bar--played' : ''}`}
                          style={{ height: `${Math.max(18, Math.round(amp * 100))}%` }}
                        />
                      );
                    })}
                  </div>

                  {openMenuId === asset.id && (
                    <div
                      className="cs-audio-item__menu"
                      role="menu"
                      onPointerDown={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        role="menuitem"
                        className="cs-audio-item__menu-item"
                        onClick={() => {
                          setOpenMenuId(null);
                          setRenamingId(asset.id);
                          setRenameDraft(asset.name);
                        }}
                      >
                        <Edit3 size={12} />
                        <span>Rename</span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        className="cs-audio-item__menu-item"
                        onClick={() => {
                          setOpenMenuId(null);
                          setEditingAsset(asset);
                        }}
                      >
                        <SlidersHorizontal size={12} />
                        <span>Edit generation settings</span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        className="cs-audio-item__menu-item"
                        onClick={() => {
                          setOpenMenuId(null);
                          void handleRegenerateQuick(asset);
                        }}
                      >
                        <RefreshCw size={12} />
                        <span>Regenerate audio</span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        className="cs-audio-item__menu-item"
                        onClick={() => {
                          setOpenMenuId(null);
                          dispatch({ type: 'duplicateAsset', assetId: asset.id });
                        }}
                      >
                        <Copy size={12} />
                        <span>Duplicate</span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        className="cs-audio-item__menu-item"
                        onClick={() => {
                          setOpenMenuId(null);
                          void handleDownloadAsset(asset);
                        }}
                      >
                        <Download size={12} />
                        <span>Download audio</span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        className="cs-audio-item__menu-item cs-audio-item__menu-item--danger"
                        onClick={() => {
                          setOpenMenuId(null);
                          if (playingAssetId === asset.id) {
                            sharedAudioEngine.stopChannel(DIRECT_PREVIEW_CHANNEL);
                            setPlayingAssetId(null);
                          }
                          dispatch({ type: 'deleteAsset', assetId: asset.id });
                        }}
                      >
                        <Trash2 size={12} />
                        <span>Delete</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>

      {voiceMenuOpen && (
        <VoiceSelectorPopover
          anchorRef={voiceTriggerRef}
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

      {editingAsset && (
        <EditGeneratedAudioModal
          asset={editingAsset}
          blobRepo={blobRepo}
          onClose={() => setEditingAsset(null)}
        />
      )}
    </div>
  );
};
