import type { ProjectDocument, SceneObject } from '../../../domain/models';

export interface ObjectCapabilities {
  isMulti: boolean;
  transform: boolean;
  layout: boolean;
  appearance: boolean;
  cornerRadius: boolean;
  typography: boolean;
  fill: boolean;
  stroke: boolean;
  vector: boolean;
  effects: boolean;
  animations: boolean;
  pose: boolean;
}

/**
 * Resolves which inspector sections are supported by the current selection
 * based on actual object schemas rather than hard-coded type labels alone.
 */
export function resolveObjectCapabilities(
  objects: readonly SceneObject[],
  doc: ProjectDocument
): ObjectCapabilities {
  if (objects.length === 0) {
    return {
      isMulti: false,
      transform: false,
      layout: false,
      appearance: false,
      cornerRadius: false,
      typography: false,
      fill: false,
      stroke: false,
      vector: false,
      effects: false,
      animations: false,
      pose: false,
    };
  }

  const isMulti = objects.length > 1;
  const allShapes = objects.every((o) => o.kind === 'shape');
  const allRectangles = objects.every(
    (o) => o.kind === 'shape' && o.geometry.kind === 'rectangle'
  );
  const allTextCapable = objects.every(
    (o) => o.kind === 'text' || o.kind === 'dataDisplay'
  );
  const allFillCapable = objects.every(
    (o) => o.kind === 'shape' || o.kind === 'text' || o.kind === 'dataDisplay'
  );
  const allEffectCapable = objects.every((o) => o.kind !== 'video');

  const single = !isMulti ? objects[0] : undefined;
  const ownerAsset =
    single && (single.kind === 'character' || single.kind === 'artwork' || single.kind === 'image')
      ? doc.assets[single.assetId]
      : undefined;
  const isPoseCapable = Boolean(
    (ownerAsset &&
      (ownerAsset.kind === 'character' ||
        ownerAsset.kind === 'artwork' ||
        ownerAsset.kind === 'image')) ||
      single?.kind === 'button'
  );

  return {
    isMulti,
    transform: true,
    layout: true,
    appearance: true,
    cornerRadius: allRectangles,
    typography: allTextCapable,
    fill: allFillCapable,
    stroke: allShapes,
    // Vector node editing is only active in Design mode's node context
    vector: false,
    effects: allEffectCapable,
    // Do not show fake shared animations or poses on multi-selection
    animations: !isMulti,
    pose: Boolean(!isMulti && isPoseCapable),
  };
}
