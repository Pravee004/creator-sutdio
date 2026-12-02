import { SceneSpotlight } from './SceneSpotlight';
import { ObjectHighlight } from './ObjectHighlight';
import { compileScene } from '../../engines/timeline';
import { evaluateSceneVisualState } from '../../engines/actions';
import type { ProjectDocument, Scene } from '../../domain/models';
import { ArtworkSvgNodes } from './ArtworkRenderer';
import { SceneObjectContent } from './SceneObjectContent';

export function SceneFrame({
  project,
  scene,
  timeMs,
  className,
}: {
  project: ProjectDocument;
  scene: Scene;
  timeMs: number;
  className?: string;
}) {
  const states = evaluateSceneVisualState(project, scene.id, timeMs);
  const { width, height } = project.settings.canvas;
  const visualItems=compileScene(project,scene.id)?.visualItems??[];
  const background = scene.background;
  const asset =
    background.kind === 'asset' && project.assets[background.assetId];
  const art =
    asset && asset.kind === 'artwork' && project.artworks[asset.artworkId];
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
    >
      <rect
        width={width}
        height={height}
        fill={background.kind === 'solid' ? background.color : 'white'}
      />
      {art && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${art.artboard.width} ${art.artboard.height}`}
          preserveAspectRatio="xMidYMid slice"
        >
          <ArtworkSvgNodes artwork={art} />
        </svg>
      )}
      {visualItems.map(
        ({ objectId, clipId }) => {
          const obj = project.objects[objectId],
            ev = states[objectId];
          if (!obj || !ev?.visible) return null;
          const t = ev.transform,
            cx = t.position.x + t.size.width / 2,
            cy = t.position.y + t.size.height / 2;
          const transform = `translate(${ev.offsetX} ${ev.offsetY}) rotate(${t.rotationDeg + ev.offsetRotationDeg} ${cx} ${cy}) translate(${cx} ${cy}) scale(${(t.flipX ? -1 : 1) * ev.squashX} ${(t.flipY ? -1 : 1) * ev.squashY}) translate(${-cx} ${-cy})`;
          return (
            <g key={clipId} opacity={ev.opacity} transform={transform}>
              <SceneObjectContent
                doc={project}
                obj={obj}
                ev={ev}
                transform={t}
              />
              {ev.highlight && <ObjectHighlight effect={ev.highlight} transform={t}/>}
            </g>
          );
        },
      )}
      <SceneSpotlight states={states} width={width} height={height} included={visualItems.map(i=>i.objectId)}/>
    </svg>
  );
}
