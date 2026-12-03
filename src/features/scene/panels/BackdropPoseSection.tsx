import React, { useContext, useRef, useState } from 'react';
import { Film, Minus, Play, Plus, Upload } from 'lucide-react';
import { createId } from '../../../domain/ids';
import type { CharacterAnimation, ProjectDocument, Scene } from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { POSE_RATE_PER_SEC } from '../../../engines/actions';
import { PropertySection } from '../../../components/ui/PropertySection';
import { PoseThumbnail } from '../../../components/render/PoseThumbnail';
import { MediaRepository } from '../../../components/render/useMediaSource';
import { PoseSequenceEditor } from './PoseSequenceEditor';
import { getAssetPoses, isPoseCapableAsset, uploadPoseFilesToAsset } from './poseUpload';
import type { BlobRepository } from '../../../ports/storage';

export const BackdropPoseSection: React.FC<{
  doc: ProjectDocument;
  scene: Scene;
}> = ({ doc, scene }) => {
  const dispatch = useProjectStore((s) => s.dispatch);
  const playheadMs = useEditorStore((s) => s.playheadMs);
  const mediaRepo = useContext(MediaRepository);
  const uploadInputRef = useRef<HTMLInputElement>(null);
  const createAnimAnchorRef = useRef<HTMLButtonElement>(null);
  const [creatingAnim, setCreatingAnim] = useState(false);
  const [editingAnimId, setEditingAnimId] = useState<CharacterAnimation['id'] | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  if (scene.background.kind !== 'asset') return null;
  const bgConfig = scene.background;
  const rawAsset = doc.assets[bgConfig.assetId];
  if (!isPoseCapableAsset(rawAsset)) return null;

  const poses = getAssetPoses(doc, rawAsset);
  const anims = (rawAsset.animationIds ?? [])
    .map((id) => doc.animations[id])
    .filter((a): a is CharacterAnimation => Boolean(a));
  const activePoseId = bgConfig.poseOverrideId ?? rawAsset.defaultPoseId ?? poses[0]?.id;

  const applyBackdropAnim = (anim: CharacterAnimation) => {
    const rate = POSE_RATE_PER_SEC[anim.speed] ?? 8;
    const cycleMs = Math.max(1000, Math.round((anim.sequence.length * 1000) / Math.max(1, rate)));
    const startMs = Math.max(0, Math.round(playheadMs));
    dispatch(
      {
        type: 'addAction',
        action: {
          id: createId<'action'>('actn'),
          sceneId: scene.id,
          name: `Play ${anim.name}`,
          enabled: true,
          target: { kind: 'scene', sceneId: scene.id },
          schedule: {
            kind: 'sceneTime',
            timing: { kind: 'range', range: { startMs, endMs: startMs + cycleMs }, easing: 'linear' },
          },
          channelTracks: [],
          endBehavior: 'restore',
          category: 'character',
          spec: { type: 'playAnimation', animationId: anim.id },
        },
      },
      `Apply ${anim.name} to backdrop`
    );
  };

  return (
    <>
      <PropertySection
        title="Pose"
        headerActions={
          <div className="property-field__header-actions">
            <input
              ref={uploadInputRef}
              type="file"
              multiple
              accept=".svg,image/*"
              className="cs-sr-only"
              onChange={(e) => {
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
                void uploadPoseFilesToAsset(files, rawAsset.id, repo, dispatch).then((res) => {
                  setStatus(res.errors.length > 0 ? res.errors.join(' · ') : null);
                });
              }}
            />
            <button
              type="button"
              className="cs-prop-section__add"
              title="Upload poses"
              aria-label="Upload poses"
              onClick={() => uploadInputRef.current?.click()}
            >
              <Upload size={13} />
            </button>
          </div>
        }
      >
        {status && <div className="property-field__empty">{status}</div>}
        <div className="property-field__pose-grid" role="group" aria-label="Backdrop poses">
          {poses.map((pose) => (
            <button
              key={pose.id}
              type="button"
              className="property-field__pose-card"
              aria-pressed={activePoseId === pose.id}
              title={pose.name}
              onClick={() => {
                if (!doc.poses[pose.id]) return;
                dispatch({
                  type: 'setSceneBackground',
                  sceneId: scene.id,
                  background: { ...bgConfig, poseOverrideId: pose.id },
                });
              }}
            >
              <PoseThumbnail pose={pose} doc={doc} />
              <span>{pose.name}</span>
            </button>
          ))}
        </div>
      </PropertySection>

      <PropertySection
        title="Animations"
        headerActions={
          <button
            ref={createAnimAnchorRef}
            type="button"
            className="cs-prop-section__add"
            title="Create character animation"
            aria-label="Create character animation"
            onClick={() => {
              setEditingAnimId(null);
              setCreatingAnim((v) => !v);
            }}
          >
            <Film size={13} />
          </button>
        }
      >
        {anims.length === 0 ? (
          <div className="property-field__empty">No animations</div>
        ) : (
          anims.map((anim) => (
            <div key={anim.id} className="property-field__action-row">
              <button
                type="button"
                className="property-field__action-main"
                onClick={() => {
                  setEditingAnimId(anim.id);
                  setCreatingAnim(true);
                }}
              >
                <Film size={13} />
                <span>{anim.name}</span>
                <small>{anim.sequence.length}f</small>
              </button>
              <button
                type="button"
                className="property-field__icon-btn"
                title={`Apply ${anim.name}`}
                aria-label={`Apply ${anim.name}`}
                onClick={() => applyBackdropAnim(anim)}
              >
                <Play size={12} />
              </button>
              <button
                type="button"
                className="property-field__icon-btn"
                title={`Duplicate ${anim.name}`}
                aria-label={`Duplicate ${anim.name}`}
                onClick={() => dispatch({ type: 'duplicateAnimation', animationId: anim.id })}
              >
                <Plus size={12} />
              </button>
              <button
                type="button"
                className="property-field__icon-btn"
                title={`Delete ${anim.name}`}
                aria-label={`Delete ${anim.name}`}
                onClick={() => {
                  const res = dispatch({ type: 'deleteAnimation', animationId: anim.id });
                  if (!res.ok) setStatus(`${anim.name} is applied on the timeline.`);
                }}
              >
                <Minus size={12} />
              </button>
            </div>
          ))
        )}
        {creatingAnim && (
          <PoseSequenceEditor
            key={rawAsset.id + (editingAnimId ?? 'new')}
            open={creatingAnim}
            anchorEl={createAnimAnchorRef.current}
            asset={rawAsset}
            project={doc}
            animation={editingAnimId ? doc.animations[editingAnimId] : undefined}
            close={() => {
              setCreatingAnim(false);
              setEditingAnimId(null);
            }}
          />
        )}
      </PropertySection>
    </>
  );
};
