import { POSE_RATE_PER_SEC } from '../../../engines/actions';
import { useEffect, useState } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight, Trash2, Check, X } from 'lucide-react';
import type {
  CharacterAnimation,
  CharacterAsset,
  CharacterPose,
  ProjectDocument,
} from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { createId } from '../../../domain/ids';
import { ArtworkThumbnail } from '../../../components/render/ArtworkRenderer';
import { SegmentedControl } from '../../../components/ui/SegmentedControl';

export function PoseSequenceEditor({
  asset,
  poses,
  project,
  animation,
  close,
}: {
  asset: CharacterAsset;
  poses: CharacterPose[];
  project: ProjectDocument;
  animation?: CharacterAnimation;
  close: () => void;
}) {
  const dispatch = useProjectStore((s) => s.dispatch);
  const [sequence, setSequence] = useState(
    animation?.sequence ?? poses.slice(0, 2).map((p) => p.id),
  );
  const [name, setName] = useState(animation?.name ?? 'Pose sequence');
  const [speed, setSpeed] = useState<CharacterAnimation['speed']>(
    animation?.speed ?? 'normal',
  );
  const [active, setActive] = useState(0);
  const [error, setError] = useState('');
  const [playing,setPlaying]=useState(false);
  const [frame,setFrame]=useState(0);
  const rate=POSE_RATE_PER_SEC[speed];
  useEffect(()=>{
    if(!playing||sequence.length<2)return;
    const start=performance.now();
    let raf=0;
    const tick=(now:number)=>{setFrame(Math.floor((now-start)*rate/1000)%sequence.length);raf=requestAnimationFrame(tick);};
    raf=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(raf);
  },[playing,rate,sequence.length]);
  const cursor=playing?frame%Math.max(1,sequence.length):active;
  const poseId=sequence[cursor],pose=poseId&&project.poses[poseId];
  function shift(delta: number) {
    const target = active + delta;
    if (target < 0 || target >= sequence.length) return;
    const next = [...sequence];
    [next[active], next[target]] = [next[target]!, next[active]!];
    setSequence(next);
    setActive(target);
  }
  return (
    <div
      className="cs-pose-sequence"
      role="group"
      aria-label="Pose sequence editor"
    >
      <input
        className="cs-panel-content__search-input"
        aria-label="Animation name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <div className="cs-pose-sequence__monitor" aria-label="Sequence preview" data-frame={cursor+1}>
        <ArtworkThumbnail artwork={pose?project.artworks[pose.artworkId]:undefined}/>
        <div className="cs-pose-sequence__transport">
          <button type="button" className="cs-tool-btn" disabled={sequence.length<2} aria-label={playing?'Pause sequence preview':'Play sequence preview'}
            onClick={()=>{if(playing)setActive(cursor);else setFrame(0);setPlaying(!playing);}}>{playing?<Pause size={14}/>:<Play size={14}/>}</button>
          <span>{pose?.name}</span><small>{rate} fps · {cursor+1}/{sequence.length}</small>
        </div>
      </div>
      <div className="cs-pose-sequence__frames" aria-label="Sequence frames">
        {sequence.map((id, index) => {
          const pose = project.poses[id];
          return (
            <button
              key={index}
              type="button"
              className="cs-pose-sequence__frame"
              aria-pressed={cursor === index}
              aria-label={
                'Frame ' + (index + 1) + ' ' + (pose?.name ?? 'Missing pose')
              }
              onClick={() => {setPlaying(false);setActive(index);}}
            >
              <ArtworkThumbnail
                artwork={pose && project.artworks[pose.artworkId]}
              />
              <small>{index + 1}</small>
            </button>
          );
        })}
      </div>
      <div className="cs-pose-sequence__bar">
        <select
          aria-label="Append pose"
          className="cs-canvas-toolbar__select"
          value=""
          onChange={(e) => {
            const pose = poses.find((p) => p.id === e.target.value);
            if (pose) {
              setSequence([...sequence, pose.id]);
              setActive(sequence.length);
            }
          }}
        >
          <option value="">Add pose…</option>
          {poses.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="cs-tool-btn"
          aria-label="Move frame earlier"
          disabled={active <= 0}
          onClick={() => shift(-1)}
        >
          <ChevronLeft size={14} />
        </button>
        <button
          type="button"
          className="cs-tool-btn"
          aria-label="Move frame later"
          disabled={active >= sequence.length - 1}
          onClick={() => shift(1)}
        >
          <ChevronRight size={14} />
        </button>
        <button
          type="button"
          className="cs-tool-btn"
          aria-label="Remove frame"
          disabled={!sequence.length}
          onClick={() => {
            setSequence(sequence.filter((_, i) => i !== active));
            setActive(Math.max(0, active - 1));
          }}
        >
          <Trash2 size={13} />
        </button>
      </div>
      <SegmentedControl
        ariaLabel="Sequence speed"
        value={speed}
        onChange={setSpeed}
        options={[
          { value: 'slow', label: 'Slow' },
          { value: 'normal', label: 'Normal' },
          { value: 'fast', label: 'Fast' },
        ]}
      />
      <div className="cs-pose-sequence__bar">
        <button
          type="button"
          className="cs-btn cs-btn--sm cs-btn--primary"
          disabled={!name.trim() || sequence.length < 2}
          onClick={() => {
            const patch = { name: name.trim(), speed, sequence };
            const result =
              animation?.origin === 'custom'
                ? dispatch({
                    type: 'updateAnimation',
                    animationId: animation.id,
                    patch,
                  })
                : dispatch({
                    type: 'addAnimation',
                    animation: {
                      ...patch,
                      id: createId('anim'),
                      characterAssetId: asset.id,
                      origin: 'custom',
                    },
                  });
            if (result.ok) close();
            else
              setError(
                result.diagnostics[0]?.message ?? 'Could not save sequence.',
              );
          }}
        >
          <Check size={13} />
          Save sequence
        </button>
        <button
          type="button"
          className="cs-tool-btn"
          aria-label="Cancel sequence edit"
          onClick={close}
        >
          <X size={13} />
        </button>
      </div>
      {error && <small role="alert">{error}</small>}
    </div>
  );
}
