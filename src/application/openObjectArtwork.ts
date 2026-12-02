import type {
  ArtworkDocument,
  ProjectDocument,
  SceneObject,
} from '../domain/models';
import { useDesignDraftStore } from './designDraftStore';

export function openObjectArtwork(doc: ProjectDocument, obj: SceneObject) {
  if (obj.kind === 'character') {
    const charAsset = doc.assets[obj.assetId];
    if (charAsset?.kind === 'character') {
      const poses = charAsset.poseIds
        .map((pid) => doc.poses[pid])
        .filter((p): p is NonNullable<typeof p> => Boolean(p));
      const poseArtworks: Record<string, ArtworkDocument> = {};
      for (const p of poses) {
        const art = doc.artworks[p.artworkId];
        if (art) poseArtworks[p.id] = art;
      }
      const activePoseId = obj.poseOverrideId ?? charAsset.defaultPoseId;
      const activeArt =
        poseArtworks[activePoseId] ?? doc.artworks[charAsset.originalArtworkId];
      if (activeArt) {
        useDesignDraftStore.getState().openExistingDraft({
          assetId: charAsset.id,
          artwork: activeArt,
          poses,
          poseArtworks,
          activePoseId,
          sceneObjectId: obj.id,
          isStudioAsset: charAsset.origin === 'studio',
        });
      }
    }
  } else if (obj.kind === 'artwork') {
    const artAsset = doc.assets[obj.assetId];
    if (artAsset?.kind === 'artwork') {
      const art = doc.artworks[artAsset.artworkId];
      if (art) {
        useDesignDraftStore.getState().openExistingDraft({
          assetId: artAsset.id,
          artwork: art,
          sceneObjectId: obj.id,
          isStudioAsset: artAsset.origin === 'studio',
        });
      }
    }
  }
}
