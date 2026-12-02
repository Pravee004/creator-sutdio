import { Scissors, Trash2 } from 'lucide-react';
import type { AudioAsset, Clip } from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { PropertySection } from '../../../components/ui/PropertySection';
import { NumericScrubInput } from '../../../components/ui/NumericScrubInput';
import { SliderValue } from '../../../components/ui/SliderValue';
import { Toggle } from '../../../components/ui/Toggle';
import { AudioWaveform } from '../../../components/render/AudioWaveform';

export function AudioProperties({
  clip,
  asset,
  locked,
}: {
  clip: Extract<Clip, { kind: 'audio' }>;
  asset: AudioAsset;
  locked: boolean;
}) {
  const dispatch = useProjectStore((s) => s.dispatch);
  const playhead = useEditorStore((s) => s.playheadMs);
  const settings = clip.settings;
  const patch = (next: Partial<typeof settings>) =>
    dispatch({ type: 'updateAudioClip', clipId: clip.id, patch: next });
  const duration = clip.range.endMs - clip.range.startMs;
  return (
    <div className="cs-panel-content">
      <div className="cs-panel-content__header">
        <h2 className="cs-panel-content__title">{asset.name}</h2>
        <button
          className="cs-tool-btn"
          disabled={locked}
          aria-label="Delete audio clip"
          onClick={() => dispatch({ type: 'deleteClip', clipId: clip.id })}
        >
          <Trash2 size={14} />
        </button>
      </div>
      <div className="cs-audio-preview">
        <AudioWaveform
          blobId={asset.source.blobId}
          sourceRange={settings.sourceRange}
        />
      </div>
      <fieldset disabled={locked} className="cs-audio-properties">
        <PropertySection title="Clip timing">
          <NumericScrubInput
            label="Scene start"
            value={clip.range.startMs}
            min={0}
            unit="ms"
            onChange={(startMs) =>
              dispatch({ type: 'moveClip', clipId: clip.id, startMs })
            }
          />
          <NumericScrubInput
            label="Source in"
            value={settings.sourceRange.startMs}
            min={0}
            max={settings.sourceRange.endMs - 1}
            unit="ms"
            onChange={(startMs) =>
              patch({
                sourceRange: {
                  ...settings.sourceRange,
                  startMs: Math.round(startMs),
                },
              })
            }
          />
          <NumericScrubInput
            label="Source out"
            value={settings.sourceRange.endMs}
            min={settings.sourceRange.startMs + 1}
            max={asset.durationMs}
            unit="ms"
            onChange={(endMs) =>
              patch({
                sourceRange: {
                  ...settings.sourceRange,
                  endMs: Math.round(endMs),
                },
              })
            }
          />
          <button
            className="cs-btn cs-btn--sm"
            disabled={
              settings.loop ||
              playhead <= clip.range.startMs ||
              playhead >= clip.range.endMs
            }
            onClick={() =>
              dispatch({
                type: 'splitAudioClip',
                clipId: clip.id,
                splitAtMs: playhead,
              })
            }
          >
            <Scissors size={13} />
            Split at playhead
          </button>
        </PropertySection>
        <PropertySection title="Mix">
          <SliderValue
            label="Volume"
            value={Math.round(settings.volume * 100)}
            min={0}
            max={100}
            unit="%"
            onChange={(v) => patch({ volume: v / 100 })}
          />
          <NumericScrubInput
            label="Fade in"
            value={settings.fadeInMs}
            min={0}
            max={duration}
            unit="ms"
            onChange={(fadeInMs) => patch({ fadeInMs })}
          />
          <NumericScrubInput
            label="Fade out"
            value={settings.fadeOutMs}
            min={0}
            max={duration}
            unit="ms"
            onChange={(fadeOutMs) => patch({ fadeOutMs })}
          />
          <Toggle
            label="Mute clip"
            checked={settings.muted}
            onChange={(muted) => patch({ muted })}
          />
        </PropertySection>
      </fieldset>
    </div>
  );
}
