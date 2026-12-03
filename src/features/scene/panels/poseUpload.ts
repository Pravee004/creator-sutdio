import type {
  ArtworkDocument,
  ArtworkId,
  Asset,
  AssetId,
  CharacterPose,
  ProjectDocument,
} from '../../../domain/models';
import type { EditorCommand } from '../../../application/commands';
import type { BlobRepository } from '../../../ports/storage';
import { createId } from '../../../domain/ids';
import { parseSvgToArtworkDocument, sanitizeSvgMarkup } from '../../../adapters/svg/svgSanitizer';

export function isPoseCapableAsset(asset: Asset | undefined): asset is Extract<
  Asset,
  { kind: 'character' | 'artwork' | 'image' }
> {
  if (!asset) return false;
  return asset.kind === 'character' || asset.kind === 'artwork' || asset.kind === 'image';
}

export function getAssetPoses(doc: ProjectDocument, asset: Asset | undefined): CharacterPose[] {
  if (!isPoseCapableAsset(asset)) return [];
  const stored = (asset.poseIds ?? [])
    .map((pid) => doc.poses[pid])
    .filter((p): p is CharacterPose => Boolean(p));
  if (stored.length > 0) return stored;

  // Original artwork/image acts as the default pose before extra poses are uploaded
  if (asset.kind === 'character') {
    return [
      {
        id: asset.defaultPoseId,
        characterAssetId: asset.id,
        name: 'Idle',
        artworkId: asset.originalArtworkId,
        origin: asset.origin === 'studio' ? 'studio' : 'custom',
        registration: { x: 0.5, y: 1 },
      },
    ];
  }
  if (asset.kind === 'artwork') {
    return [
      {
        id: asset.defaultPoseId ?? (asset.id as unknown as CharacterPose['id']),
        characterAssetId: asset.id,
        name: 'Idle',
        artworkId: asset.artworkId,
        origin: asset.origin === 'studio' ? 'studio' : 'custom',
        registration: { x: 0.5, y: 1 },
      },
    ];
  }
  return [
    {
      id: asset.defaultPoseId ?? (asset.id as unknown as CharacterPose['id']),
      characterAssetId: asset.id,
      name: 'Idle',
      artworkId: '' as ArtworkId,
      imageSource: asset.source,
      intrinsicSize: asset.intrinsicSize,
      origin: 'custom',
      registration: { x: 0.5, y: 1 },
    },
  ];
}

export async function uploadPoseFilesToAsset(
  files: File[],
  assetId: AssetId,
  blobRepo: BlobRepository,
  dispatch: (cmd: EditorCommand, label?: string) => void
): Promise<{ poses: CharacterPose[]; errors: string[] }> {
  const poses: CharacterPose[] = [];
  const artworks: ArtworkDocument[] = [];
  const errors: string[] = [];

  for (const file of files) {
    const cleanName = file.name.replace(/\.[^.]+$/, '') || file.name;
    if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
      const text = await file.text();
      const sanitized = sanitizeSvgMarkup(text);
      if (!sanitized.ok) {
        errors.push(`${file.name}: ${sanitized.error}`);
        continue;
      }
      const artwork = parseSvgToArtworkDocument(sanitized.svg, cleanName);
      artworks.push(artwork);
      poses.push({
        id: createId<'pose'>('pose'),
        characterAssetId: assetId,
        name: cleanName,
        artworkId: artwork.id,
        origin: 'custom',
        registration: { x: 0.5, y: 1 },
      });
      continue;
    }

    if (file.type.startsWith('image/')) {
      try {
        const bitmap = await createImageBitmap(file);
        const intrinsicSize = { width: bitmap.width, height: bitmap.height };
        bitmap.close();
        const blobRef = await blobRepo.put(file);
        poses.push({
          id: createId<'pose'>('pose'),
          characterAssetId: assetId,
          name: cleanName,
          artworkId: '' as ArtworkId,
          imageSource: blobRef,
          intrinsicSize,
          origin: 'custom',
          registration: { x: 0.5, y: 1 },
        });
      } catch {
        errors.push(`${file.name}: Failed to decode image`);
      }
      continue;
    }

    errors.push(`${file.name}: Unsupported pose format (use SVG, PNG, JPEG, or WebP)`);
  }

  if (poses.length > 0) {
    dispatch(
      { type: 'addPosesToAsset', assetId, poses, artworks },
      `Upload ${poses.length} pose${poses.length > 1 ? 's' : ''}`
    );
  }

  return { poses, errors };
}
