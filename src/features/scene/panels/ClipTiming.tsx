import type { Clip } from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { NumericScrubInput } from '../../../components/ui/NumericScrubInput';
import { PropertySection } from '../../../components/ui/PropertySection';

export function ClipTiming({clip,blocking=false}:{clip:Clip;blocking?:boolean}) {
  const dispatch=useProjectStore(s=>s.dispatch);
  const locked=useProjectStore(s=>s.document?.tracks[clip.trackId]?.editorLocked);
  const isIndefinite = clip.kind === 'visual' && Boolean(clip.indefinite);
  return <PropertySection title={blocking ? 'Activation time' : 'Clip timing'} defaultOpen={false}>
    <fieldset disabled={locked} className="cs-audio-properties cs-prop-row__grid-2">
      <NumericScrubInput label="Start" ariaLabel="Clip start" unit="s" value={clip.range.startMs/1000} min={0} step={.05}
        onChange={sec=>dispatch({type:'moveClip',clipId:clip.id,startMs:Math.round(sec*1000)})}/>
      {!blocking && !isIndefinite && <NumericScrubInput label="End" ariaLabel="Clip end" unit="s" min={(clip.range.startMs+33)/1000} step={.05}
        value={clip.range.endMs/1000} onChange={sec=>dispatch({type:'trimClip',clipId:clip.id,range:{...clip.range,endMs:Math.round(sec*1000)},indefinite:false})}/>}
    </fieldset>
    {!blocking && clip.kind === 'visual' && (
      <div className="cs-prop-row">
        <span className="cs-list-item__meta">{isIndefinite ? 'Visible indefinitely' : 'Explicit end time'}</span>
        <button
          type="button"
          className="cs-btn cs-btn--sm"
          disabled={locked}
          onClick={() =>
            dispatch({
              type: 'trimClip',
              clipId: clip.id,
              range: clip.range,
              indefinite: !isIndefinite,
            })
          }
        >
          {isIndefinite ? 'Set end time' : 'Make indefinite'}
        </button>
      </div>
    )}
  </PropertySection>;
}
