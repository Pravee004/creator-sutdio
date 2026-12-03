import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Pause,
  Play,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  Asset,
  CharacterAnimation,
  CharacterPose,
  PoseId,
  PoseSequenceFrame,
  ProjectDocument,
} from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { createId } from '../../../domain/ids';
import { POSE_RATE_PER_SEC } from '../../../engines/actions';
import { PropertyPopover } from '../../../components/ui/PropertyPopover';
import { PoseThumbnail } from '../../../components/render/PoseThumbnail';
import { MediaRepository } from '../../../components/render/useMediaSource';
import { getAssetPoses, uploadPoseFilesToAsset } from './poseUpload';
import type { BlobRepository } from '../../../ports/storage';

const SUGGESTED_ANIM_NAMES = ['Walk', 'Speak', 'Run', 'Jump', 'Clap', 'Wave'];

export interface PoseSequenceEditorProps {
  open: boolean;
  anchorEl: HTMLElement | null;
  asset: Extract<Asset, { kind: 'character' | 'artwork' | 'image' }>;
  project: ProjectDocument;
  animation?: CharacterAnimation;
  close: () => void;
}

export const PoseSequenceEditor: React.FC<PoseSequenceEditorProps> = ({
  open,
  anchorEl,
  asset,
  project,
  animation,
  close,
}) => {
  const dispatch = useProjectStore((s) => s.dispatch);
  const mediaRepo = useContext(MediaRepository);
  const uploadInputRef = useRef<HTMLInputElement>(null);

  const poses = getAssetPoses(project, asset);
  const initialFrames: PoseSequenceFrame[] = animation?.frames?.length
    ? animation.frames.map((f) => ({ ...f }))
    : animation?.sequence.length
      ? animation.sequence.map((poseId) => ({ id: createId('frame'), poseId, weight: 1 }))
      : poses.slice(0, 2).map((p) => ({ id: createId('frame'), poseId: p.id, weight: 1 }));

  const [frames, setFrames] = useState<PoseSequenceFrame[]>(initialFrames);
  const [name, setName] = useState(animation?.name ?? '');
  const [active, setActive] = useState(0);
  const [error, setError] = useState('');
  const [playing, setPlaying] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);

  const rate = POSE_RATE_PER_SEC[animation?.speed ?? 'normal'];

  // Isolated transient preview playback — repeat always enabled, stops on pause/close/unmount
  useEffect(() => {
    if (!open || !playing || frames.length < 2) return;
    const totalWeight = frames.reduce((s, f) => s + Math.max(0.1, f.weight), 0);
    const cycleMs = Math.max(200, (frames.length * 1000) / rate);
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - start);
      const cyclePos = ((elapsed % cycleMs) / cycleMs) * totalWeight;
      let acc = 0;
      let idx = 0;
      for (let i = 0; i < frames.length; i++) {
        acc += Math.max(0.1, frames[i]!.weight);
        if (cyclePos < acc) {
          idx = i;
          break;
        }
      }
      setPreviewIndex(idx);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open, playing, frames, rate]);

  useEffect(() => {
    if (!open) setPlaying(false);
  }, [open]);

  if (!open) return null;

  const safeActive = Math.min(active, Math.max(0, frames.length - 1));
  const cursor = playing ? previewIndex % Math.max(1, frames.length) : safeActive;
  const activeFrame = frames[cursor];
  const activePose: CharacterPose | undefined =
    (activeFrame && (project.poses[activeFrame.poseId] ?? poses.find((p) => p.id === activeFrame.poseId))) ??
    poses[0];

  const distinctPoseCount = new Set(frames.map((f) => f.poseId)).size;
  const isValid = name.trim().length > 0 && frames.length >= 2 && distinctPoseCount >= 2;

  const shiftFrame = (delta: number) => {
    const target = safeActive + delta;
    if (target < 0 || target >= frames.length) return;
    const next = [...frames];
    [next[safeActive], next[target]] = [next[target]!, next[safeActive]!];
    setFrames(next);
    setActive(target);
    setError('');
  };

  const appendPose = (poseId: PoseId) => {
    setPlaying(false);
    setFrames((prev) => {
      const next = [...prev, { id: createId('frame'), poseId, weight: 1 }];
      setActive(next.length - 1);
      return next;
    });
    setError('');
  };

  const handleUploadPoses = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;
    const repo: BlobRepository =
      mediaRepo && 'put' in mediaRepo
        ? mediaRepo
        : {
            put: async () => {
              throw new Error('Blob storage unavailable');
            },
            get: async () => null,
            has: async () => false,
            remove: async () => {},
          };
    const res = await uploadPoseFilesToAsset(files, asset.id, repo, dispatch);
    if (res.errors.length > 0) {
      setError(res.errors.join(' · '));
    } else if (res.poses.length > 0) {
      setError('');
    }
  };

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Enter an animation name.');
      return;
    }
    if (frames.length < 2 || distinctPoseCount < 2) {
      setError('Add at least 2 frames using at least 2 distinct poses.');
      return;
    }
    const sequence = frames.map((f) => f.poseId);
    if (animation) {
      dispatch(
        {
          type: 'updateAnimation',
          animationId: animation.id,
          patch: {
            name: trimmed,
            sequence,
            frames,
            playback: 'repeat',
          },
        },
        `Edit ${trimmed}`
      );
    } else {
      dispatch(
        {
          type: 'addAnimation',
          animation: {
            id: createId<'animation'>('anim'),
            characterAssetId: asset.id,
            name: trimmed,
            origin: 'custom',
            sequence,
            frames,
            speed: 'normal',
            playback: 'repeat',
          },
        },
        `Create ${trimmed}`
      );
    }
    setPlaying(false);
    close();
  };

  return (
    <PropertyPopover
      open={open}
      anchorEl={anchorEl}
      title={animation ? 'Edit animation' : 'Create animation'}
      width={316}
      onClose={() => {
        setPlaying(false);
        close();
      }}
    >
      <div className="cs-pose-sequence" role="group" aria-label="Create animation">

        <div className="cs-pose-sequence__body">
          <div className="cs-pose-sequence__name-row">
            <label className="cs-pose-sequence__label" htmlFor="cs-anim-name-input">
              Name
            </label>
            <input
              id="cs-anim-name-input"
              className="cs-panel-content__search-input"
              aria-label="Animation name"
              placeholder="e.g. Walk, Speak, Clap"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
            />
          </div>
          <div className="cs-pose-sequence__suggestions">
            {SUGGESTED_ANIM_NAMES.map((s) => (
              <button
                key={s}
                type="button"
                className={`cs-panel-content__pill ${name.trim().toLowerCase() === s.toLowerCase() ? 'cs-panel-content__pill--active' : ''}`}
                onClick={() => {
                  setName(s);
                  setError('');
                }}
              >
                {s}
              </button>
            ))}
          </div>

          <div
            className="cs-pose-sequence__monitor"
            aria-label="Sequence preview"
            data-frame={cursor + 1}
          >
            <div className="cs-pose-sequence__stage">
              <PoseThumbnail pose={activePose} doc={project} className="cs-pose-sequence__monitor-art" />
            </div>
            <div className="cs-pose-sequence__transport">
              <button
                type="button"
                className="cs-tool-btn"
                disabled={frames.length < 2}
                aria-label={playing ? 'Pause sequence preview' : 'Play sequence preview'}
                title={playing ? 'Pause preview' : 'Play preview'}
                onClick={() => {
                  if (playing) {
                    setActive(cursor);
                    setPlaying(false);
                  } else {
                    setPreviewIndex(0);
                    setPlaying(true);
                  }
                }}
              >
                {playing ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <button
                type="button"
                className="cs-tool-btn"
                disabled={frames.length < 2}
                aria-label="Restart sequence preview"
                title="Restart preview"
                onClick={() => {
                  setPreviewIndex(0);
                  setActive(0);
                }}
              >
                <RotateCcw size={13} />
              </button>
              <span className="cs-pose-sequence__preview-name">{activePose?.name ?? 'No pose'}</span>
              <small>
                {frames.length > 0 ? `${cursor + 1}/${frames.length}` : '0/0'}
              </small>
            </div>
          </div>

          <div className="cs-pose-sequence__section-head">
            <span>Available poses</span>
            <input
              ref={uploadInputRef}
              type="file"
              multiple
              accept=".svg,image/*"
              className="cs-sr-only"
              onChange={(e) => void handleUploadPoses(e)}
            />
            <button
              type="button"
              className="cs-pose-sequence__upload-link"
              onClick={() => uploadInputRef.current?.click()}
            >
              <Upload size={12} />
              <span>Upload poses</span>
            </button>
          </div>
          <div className="cs-pose-sequence__palette" role="group" aria-label="Available poses">
            {poses.map((p) => (
              <button
                key={p.id}
                type="button"
                className="cs-pose-sequence__palette-item"
                title={`Add ${p.name} frame`}
                aria-label={`Add pose ${p.name}`}
                onClick={() => appendPose(p.id)}
              >
                <PoseThumbnail pose={p} doc={project} />
                <span>{p.name}</span>
              </button>
            ))}
          </div>

          <div className="cs-pose-sequence__section-head">
            <span>Sequence</span>
            <small>{frames.length} frame{frames.length === 1 ? '' : 's'}</small>
          </div>
          <div className="cs-pose-sequence__frames" aria-label="Sequence frames">
            {frames.map((frameItem, index) => {
              const pose =
                project.poses[frameItem.poseId] ?? poses.find((p) => p.id === frameItem.poseId);
              const badge =
                index === 0
                  ? 'Start'
                  : index === frames.length - 1
                    ? 'End'
                    : `${index + 1}`;
              return (
                <button
                  key={frameItem.id}
                  type="button"
                  className="cs-pose-sequence__frame"
                  aria-pressed={cursor === index}
                  aria-label={`Frame ${index + 1} ${pose?.name ?? 'Missing pose'}`}
                  onClick={() => {
                    setPlaying(false);
                    setActive(index);
                  }}
                >
                  <PoseThumbnail pose={pose} doc={project} />
                  <small>{badge}</small>
                </button>
              );
            })}
          </div>

          <div className="cs-pose-sequence__bar">
            <button
              type="button"
              className="cs-tool-btn"
              aria-label="Move frame earlier"
              title="Move frame earlier"
              disabled={safeActive <= 0}
              onClick={() => shiftFrame(-1)}
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              className="cs-tool-btn"
              aria-label="Move frame later"
              title="Move frame later"
              disabled={safeActive >= frames.length - 1}
              onClick={() => shiftFrame(1)}
            >
              <ChevronRight size={14} />
            </button>
            <button
              type="button"
              className="cs-tool-btn"
              aria-label="Duplicate frame"
              title="Duplicate frame"
              disabled={!activeFrame}
              onClick={() => {
                if (!activeFrame) return;
                setPlaying(false);
                const copy: PoseSequenceFrame = {
                  id: createId('frame'),
                  poseId: activeFrame.poseId,
                  weight: activeFrame.weight,
                };
                const next = [...frames];
                next.splice(safeActive + 1, 0, copy);
                setFrames(next);
                setActive(safeActive + 1);
              }}
            >
              <Copy size={13} />
            </button>
            <button
              type="button"
              className="cs-tool-btn"
              aria-label="Remove frame"
              title="Remove frame"
              disabled={frames.length === 0}
              onClick={() => {
                setPlaying(false);
                setFrames(frames.filter((_, i) => i !== safeActive));
                setActive(Math.max(0, safeActive - 1));
              }}
            >
              <Trash2 size={13} />
            </button>
          </div>

          {error && <div className="property-field__empty">{error}</div>}
          {!error && frames.length >= 2 && distinctPoseCount < 2 && (
            <div className="property-field__empty">
              Select at least 2 different poses to create an animation.
            </div>
          )}
        </div>

        <div className="cs-pose-sequence__footer">
          <button
            type="button"
            className="cs-pose-sequence__cancel-btn"
            onClick={() => {
              setPlaying(false);
              close();
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            className="cs-btn-primary cs-pose-sequence__create-btn"
            disabled={!isValid}
            onClick={handleSave}
          >
            {animation ? 'Save' : 'Create'}
          </button>
        </div>
      </div>
    </PropertyPopover>
  );
};
