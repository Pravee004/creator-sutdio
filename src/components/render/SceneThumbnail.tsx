import { memo } from 'react';
import type { ProjectDocument, Scene } from '../../domain/models';
import { SceneFrame } from './SceneFrame';

export const SceneThumbnail = memo(function SceneThumbnail({
  project,
  scene,
}: {
  project: ProjectDocument;
  scene: Scene;
}) {
  return (
    <SceneFrame
      project={project}
      scene={scene}
      timeMs={0}
      className="cs-scene-row__thumbnail"
    />
  );
});
