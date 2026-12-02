import type {
  Action,
  Activity,
  AssetId,
  BlobId,
  ObjectId,
  ProjectDocument,
  SceneId,
  VariableId,
} from './models';

export interface ReferenceUsage {
  entityId: string;
  entityType: 'scene' | 'object' | 'clip' | 'activity' | 'action' | 'rule' | 'asset' | 'pose' | 'animation';
  description: string;
}

export function findSceneReferences(doc: ProjectDocument, targetSceneId: SceneId): ReferenceUsage[] {
  const usages: ReferenceUsage[] = [];
  for (const scene of Object.values(doc.scenes)) {
    if (!scene || scene.id === targetSceneId) continue;
    if (scene.nextSceneId === targetSceneId) {
      usages.push({
        entityId: scene.id,
        entityType: 'scene',
        description: `Scene "${scene.name}" transitions to this scene`,
      });
    }
  }
  for (const action of Object.values(doc.actions)) {
    if (!action) continue;
    if (action.category === 'navigation' && action.spec.type === 'goToScene' && action.spec.sceneId === targetSceneId) {
      usages.push({
        entityId: action.id,
        entityType: 'action',
        description: `Action "${action.name}" navigates to this scene`,
      });
    }
  }
  for (const act of Object.values(doc.activities)) {
    if (!act) continue;
    if (act.kind === 'interactiveStory') {
      if (act.config.fallbackSceneId === targetSceneId || act.config.choices.some((c) => c.destinationSceneId === targetSceneId)) {
        usages.push({
          entityId: act.id,
          entityType: 'activity',
          description: `Story activity "${act.name}" routes to this scene`,
        });
      }
    }
  }
  return usages;
}

export function findAssetReferences(doc: ProjectDocument, targetAssetId: AssetId): ReferenceUsage[] {
  const usages: ReferenceUsage[] = [];
  for (const scene of Object.values(doc.scenes)) {
    if (!scene) continue;
    if (scene.background.kind === 'asset' && scene.background.assetId === targetAssetId) {
      usages.push({
        entityId: scene.id,
        entityType: 'scene',
        description: `Scene "${scene.name}" uses this asset as backdrop`,
      });
    }
  }
  for (const obj of Object.values(doc.objects)) {
    if (!obj) continue;
    if (
      (obj.kind === 'character' || obj.kind === 'artwork' || obj.kind === 'image' || obj.kind === 'video') &&
      obj.assetId === targetAssetId
    ) {
      usages.push({
        entityId: obj.id,
        entityType: 'object',
        description: `Object "${obj.name}" uses this asset`,
      });
    }
  }
  for (const clip of Object.values(doc.clips)) {
    if (!clip) continue;
    if (clip.kind === 'audio' && clip.assetId === targetAssetId) {
      usages.push({
        entityId: clip.id,
        entityType: 'clip',
        description: `Audio clip uses this asset`,
      });
    }
  }
  for (const action of Object.values(doc.actions)) {
    if (!action) continue;
    if (
      (action.category === 'audio' && (action.spec.type === 'playSound' || action.spec.type === 'playVoice') && action.spec.assetId === targetAssetId) ||
      (action.category === 'appearance' && action.spec.type === 'changeImage' && action.spec.assetId === targetAssetId)
    ) {
      usages.push({
        entityId: action.id,
        entityType: 'action',
        description: `Action "${action.name}" references this asset`,
      });
    }
  }
  return usages;
}

export function findObjectReferences(doc: ProjectDocument, targetObjectId: ObjectId): ReferenceUsage[] {
  const usages: ReferenceUsage[] = [];
  for (const action of Object.values(doc.actions)) {
    if (!action) continue;
    if (action.target.kind === 'object' && action.target.objectId === targetObjectId) {
      usages.push({
        entityId: action.id,
        entityType: 'action',
        description: `Action "${action.name}" targets this object`,
      });
    }
  }
  for (const act of Object.values(doc.activities)) {
    if (!act) continue;
    if (act.questionObjectIds.includes(targetObjectId) || activityReferencesObject(act, targetObjectId)) {
      usages.push({
        entityId: act.id,
        entityType: 'activity',
        description: `Activity "${act.name}" uses this object`,
      });
    }
  }
  for (const rule of Object.values(doc.rules)) {
    if (!rule) continue;
    if (rule.trigger.kind === 'objectTapped' && rule.trigger.objectId === targetObjectId) {
      usages.push({
        entityId: rule.id,
        entityType: 'rule',
        description: `Rule "${rule.name}" triggers on tapping this object`,
      });
    }
  }
  return usages;
}

function activityReferencesObject(act: Activity, objectId: ObjectId): boolean {
  switch (act.kind) {
    case 'tapClick':
      return act.config.objectIds.includes(objectId);
    case 'multipleChoice':
      return act.config.options.some((o) => o.objectId === objectId);
    case 'dragDrop':
      return act.config.draggableIds.includes(objectId) || act.config.targets.some((t) => t.objectId === objectId);
    case 'matchPairs':
      return act.config.sourceIds.includes(objectId) || act.config.targetIds.includes(objectId);
    case 'arrangeOrder':
      return act.config.itemIds.includes(objectId) || (act.config.slotIds?.includes(objectId) ?? false);
    case 'fillBlanks':
      return act.config.blanks.some((b) => b.objectId === objectId);
    case 'counting':
      return (
        act.config.countableIds.includes(objectId) ||
        act.config.counterObjectId === objectId ||
        act.config.destinationObjectId === objectId
      );
    case 'drawingTracing':
      return act.config.regionObjectId === objectId;
    case 'coloring':
      return act.config.regions.some((r) => r.objectId === objectId);
    case 'voiceAnswer':
      return act.config.microphoneObjectId === objectId;
    case 'puzzle':
      return act.config.pieces.some((p) => p.objectId === objectId || p.slotObjectId === objectId);
    case 'interactiveStory':
      return act.config.choices.some((c) => c.objectId === objectId);
  }
}

export function findVariableReferences(doc: ProjectDocument, variableId: VariableId): ReferenceUsage[] {
  const usages: ReferenceUsage[] = [];
  for (const obj of Object.values(doc.objects)) {
    if (obj?.kind === 'dataDisplay' && obj.binding.kind === 'variable' && obj.binding.variableId === variableId) {
      usages.push({
        entityId: obj.id,
        entityType: 'object',
        description: `Dynamic display "${obj.name}" is bound to this variable`,
      });
    }
  }
  for (const action of Object.values(doc.actions)) {
    if (!action) continue;
    if (actionReferencesVariable(action, variableId)) {
      usages.push({
        entityId: action.id,
        entityType: 'action',
        description: `Action "${action.name}" reads or modifies this variable`,
      });
    }
  }
  return usages;
}

function actionReferencesVariable(action: Action, variableId: VariableId): boolean {
  if (action.category !== 'data') return false;
  if (action.spec.type === 'modifyVariable' || action.spec.type === 'resetVariable' || action.spec.type === 'toggleVariable') {
    return action.spec.variableId === variableId;
  }
  return false;
}

export function collectProjectBlobIds(doc: ProjectDocument): Set<BlobId> {
  const ids = new Set<BlobId>();
  for (const asset of Object.values(doc.assets)) {
    if (!asset) continue;
    if (asset.kind === 'image' || asset.kind === 'audio' || asset.kind === 'video') {
      ids.add(asset.source.blobId);
    }
  }
  return ids;
}
