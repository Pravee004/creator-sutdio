import type {
  ArtworkDocument,
  Asset,
  BlobRef,
  CharacterAnimation,
  CharacterPose,
  ObjectId,
  PoseId,
  ProjectDocument,
  SceneObject,
  Size,
} from '../../domain/models';
import type { EvaluatedObjectState } from '../../engines/actions';
import type { BlobRepository } from '../../ports/storage';
import { extractScopedSvgContent } from '../../adapters/svg/svgSanitizer';
import { preloadMediaSource } from './useMediaSource';

const scopedSvgCache = new Map<
  string,
  ReturnType<typeof extractScopedSvgContent>
>();

export function getCachedScopedSvgContent(
  artwork: ArtworkDocument,
  scopePrefix: string
) {
  if (!artwork.sourceSvg) return null;
  const cacheKey = `${artwork.id}:${artwork.revision}:${scopePrefix}`;
  if (scopedSvgCache.has(cacheKey)) {
    return scopedSvgCache.get(cacheKey) ?? null;
  }
  const parsed = extractScopedSvgContent(artwork.sourceSvg, scopePrefix);
  if (scopedSvgCache.size > 400) scopedSvgCache.clear();
  scopedSvgCache.set(cacheKey, parsed);
  return parsed;
}

export function resolveActivePoseId(
  doc: ProjectDocument,
  obj: SceneObject,
  ev?: EvaluatedObjectState,
  manualInspection?: { objectId: ObjectId; poseId: PoseId } | null
): PoseId | undefined {
  if (obj.kind !== 'character' && obj.kind !== 'artwork' && obj.kind !== 'image') {
    return undefined;
  }
  if (manualInspection && manualInspection.objectId === obj.id && doc.poses[manualInspection.poseId]) {
    return manualInspection.poseId;
  }
  if (ev?.poseId && doc.poses[ev.poseId]) {
    return ev.poseId;
  }
  if ('poseOverrideId' in obj && obj.poseOverrideId && doc.poses[obj.poseOverrideId]) {
    return obj.poseOverrideId;
  }
  const ownerAsset = doc.assets[ev?.overrideAssetId ?? obj.assetId];
  if (
    ownerAsset &&
    (ownerAsset.kind === 'character' || ownerAsset.kind === 'artwork' || ownerAsset.kind === 'image')
  ) {
    return ownerAsset.defaultPoseId;
  }
  return undefined;
}

export type ResolvedPoseArtwork =
  | { kind: 'artwork'; artwork: ArtworkDocument; pose?: CharacterPose }
  | { kind: 'image'; source: BlobRef; intrinsicSize?: Size; pose?: CharacterPose }
  | { kind: 'missing'; reason: string };

export function resolvePoseArtwork(
  doc: ProjectDocument,
  asset: Asset | undefined,
  pose: CharacterPose | undefined
): ResolvedPoseArtwork {
  if (pose) {
    if (pose.artworkId) {
      const art = doc.artworks[pose.artworkId];
      if (art) return { kind: 'artwork', artwork: art, pose };
      return { kind: 'missing', reason: `Missing artwork for pose "${pose.name}"` };
    }
    if (pose.imageSource) {
      return {
        kind: 'image',
        source: pose.imageSource,
        intrinsicSize: pose.intrinsicSize,
        pose,
      };
    }
    return { kind: 'missing', reason: `Pose "${pose.name}" has no artwork source` };
  }

  if (asset?.kind === 'character') {
    const art = doc.artworks[asset.originalArtworkId];
    return art
      ? { kind: 'artwork', artwork: art }
      : { kind: 'missing', reason: `Missing original artwork for ${asset.name}` };
  }
  if (asset?.kind === 'artwork') {
    const art = doc.artworks[asset.artworkId];
    return art
      ? { kind: 'artwork', artwork: art }
      : { kind: 'missing', reason: `Missing artwork for ${asset.name}` };
  }
  if (asset?.kind === 'image') {
    return {
      kind: 'image',
      source: asset.source,
      intrinsicSize: asset.intrinsicSize,
    };
  }
  return { kind: 'missing', reason: 'Missing asset' };
}

export function preloadAnimationPoses(
  doc: ProjectDocument,
  anim: CharacterAnimation,
  repository: Pick<BlobRepository, 'get'> | null
): void {
  const seen = new Set<PoseId>();
  for (const pid of anim.sequence) {
    if (seen.has(pid)) continue;
    seen.add(pid);
    const pose = doc.poses[pid];
    if (!pose) continue;
    if (pose.artworkId) {
      const art = doc.artworks[pose.artworkId];
      if (art?.sourceSvg) {
        getCachedScopedSvgContent(art, 'preload');
      }
    }
    if (pose.imageSource) {
      void preloadMediaSource(pose.imageSource.blobId, repository);
    }
  }
}
