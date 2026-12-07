import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Loader2, Play, Search, Square } from 'lucide-react';
import type { TtsLanguage, TtsVoice } from '../../../engines/tts/types';
import { ttsService } from '../../../engines/tts/ttsService';
import { sharedAudioEngine } from '../../../adapters/audio/webAudioAdapter';
import { Tooltip } from '../../../components/ui/Tooltip';

export interface VoiceSelectorPopoverProps {
  anchorRef: React.RefObject<HTMLElement | null>;
  voices: TtsVoice[];
  languages: TtsLanguage[];
  selectedVoiceId: string;
  onSelect: (voice: TtsVoice) => void;
  onClose: () => void;
}

const SAMPLE_CHANNEL = 'tts-preview';

export const VoiceSelectorPopover: React.FC<VoiceSelectorPopoverProps> = ({
  anchorRef,
  voices,
  languages,
  selectedVoiceId,
  onSelect,
  onClose,
}) => {
  const popRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 120, left: 60 });
  const [query, setQuery] = useState('');
  const [langFilter, setLangFilter] = useState<string>('all');
  const [genderFilter, setGenderFilter] = useState<'all' | 'female' | 'male'>('all');
  const [loadingSampleId, setLoadingSampleId] = useState<string | null>(null);
  const [playingSampleId, setPlayingSampleId] = useState<string | null>(null);
  const [sampleError, setSampleError] = useState<string | null>(null);

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const pop = popRef.current;
    if (!anchor || !pop) return;
    const ar = anchor.getBoundingClientRect();
    const pr = pop.getBoundingClientRect();
    const margin = 8;
    const top = Math.max(margin, Math.min(window.innerHeight - pr.height - margin, ar.bottom + 6));
    const left = Math.max(margin, Math.min(window.innerWidth - pr.width - margin, ar.left));
    setPos({ top: Math.round(top), left: Math.round(left) });
  }, [anchorRef]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (popRef.current?.contains(target) || anchorRef.current?.contains(target)) return;
      onClose();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      sharedAudioEngine.stopChannel(SAMPLE_CHANNEL);
    };
  }, [anchorRef, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return voices.filter((v) => {
      if (langFilter !== 'all' && v.language !== langFilter) return false;
      if (genderFilter !== 'all' && v.gender !== genderFilter) return false;
      if (q && !v.name.toLowerCase().includes(q) && !v.languageLabel.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [voices, query, langFilter, genderFilter]);

  const handleToggleSample = async (voice: TtsVoice, e: React.MouseEvent) => {
    e.stopPropagation();
    setSampleError(null);
    if (playingSampleId === voice.id) {
      sharedAudioEngine.stopChannel(SAMPLE_CHANNEL);
      setPlayingSampleId(null);
      return;
    }
    sharedAudioEngine.stopChannel(SAMPLE_CHANNEL);
    setPlayingSampleId(null);
    setLoadingSampleId(voice.id);
    try {
      await sharedAudioEngine.unlock();
      const blob = await ttsService.getOrGenerateVoiceSample(voice.id, voice.language);
      const res = await sharedAudioEngine.playBlob(SAMPLE_CHANNEL, `sample:${voice.id}`, blob, {
        gainValue: 1,
        onEnded: () => {
          setPlayingSampleId((cur) => (cur === voice.id ? null : cur));
        },
      });
      if (!res.ok) {
        setSampleError(res.error ?? 'Unable to play voice sample.');
      } else {
        setPlayingSampleId(voice.id);
      }
    } catch (err) {
      setSampleError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingSampleId((cur) => (cur === voice.id ? null : cur));
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={popRef}
      className="cs-voice-popover"
      role="dialog"
      aria-label="Select voice"
      style={{ top: `${pos.top}px`, left: `${pos.left}px` }}
    >
      <div className="cs-voice-popover__search">
        <Search size={13} className="cs-voice-popover__search-icon" />
        <input
          type="text"
          className="cs-voice-popover__search-input"
          placeholder="Search voices..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
      </div>

      <div className="cs-voice-popover__filters">
        <select
          className="cs-voice-popover__select"
          aria-label="Filter by language"
          value={langFilter}
          onChange={(e) => setLangFilter(e.target.value)}
        >
          <option value="all">All languages</option>
          {languages.map((l) => (
            <option key={l.code} value={l.code}>
              {l.label}
            </option>
          ))}
        </select>
        <div className="cs-voice-popover__gender-group" role="group" aria-label="Filter by gender">
          {(['all', 'female', 'male'] as const).map((g) => (
            <button
              key={g}
              type="button"
              className={`cs-voice-popover__gender-btn ${genderFilter === g ? 'cs-voice-popover__gender-btn--active' : ''}`}
              onClick={() => setGenderFilter(g)}
            >
              {g === 'all' ? 'All' : g === 'female' ? 'Female' : 'Male'}
            </button>
          ))}
        </div>
      </div>

      {sampleError && (
        <div className="cs-voice-popover__error" role="status">
          {sampleError}
        </div>
      )}

      <div className="cs-voice-popover__list">
        {filtered.length === 0 ? (
          <div className="cs-voice-popover__empty">No voices match your filters.</div>
        ) : (
          filtered.map((voice) => {
            const isSelected = voice.id === selectedVoiceId;
            const isPlaying = playingSampleId === voice.id;
            const isLoading = loadingSampleId === voice.id;
            return (
              <div
                key={voice.id}
                role="button"
                tabIndex={0}
                className={`cs-voice-popover__item ${isSelected ? 'cs-voice-popover__item--selected' : ''}`}
                onClick={() => {
                  onSelect(voice);
                  onClose();
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(voice);
                    onClose();
                  }
                }}
              >
                <div className="cs-voice-popover__item-info">
                  <span className="cs-voice-popover__item-name">{voice.name}</span>
                  <span className="cs-voice-popover__item-meta">
                    {voice.languageLabel} · {voice.gender === 'female' ? 'Female' : 'Male'}
                    {voice.grade ? ` · ${voice.grade}` : ''}
                  </span>
                </div>
                <div className="cs-voice-popover__item-actions">
                  {isSelected && <Check size={13} className="cs-voice-popover__check" />}
                  <Tooltip label={isPlaying ? 'Stop sample' : 'Play voice sample'}>
                    <button
                      type="button"
                      className="cs-tool-btn"
                      aria-label={`${isPlaying ? 'Stop' : 'Play'} sample for ${voice.name}`}
                      disabled={isLoading}
                      onClick={(e) => void handleToggleSample(voice, e)}
                    >
                      {isLoading ? (
                        <Loader2 size={12} className="cs-spin" />
                      ) : isPlaying ? (
                        <Square size={11} />
                      ) : (
                        <Play size={12} />
                      )}
                    </button>
                  </Tooltip>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>,
    document.body
  );
};
