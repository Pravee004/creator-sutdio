export type Id<K extends string> = string & { readonly __kind: K };

export type ProjectId = Id<'project'>;
export type SceneId = Id<'scene'>;
export type AssetId = Id<'asset'>;
export type BlobId = Id<'blob'>;
export type ArtworkId = Id<'artwork'>;
export type NodeId = Id<'artworkNode'>;
export type PoseId = Id<'pose'>;
export type AnimationId = Id<'animation'>;
export type ObjectId = Id<'object'>;
export type TrackId = Id<'track'>;
export type ClipId = Id<'clip'>;
export type ActivityId = Id<'activity'>;
export type ActionId = Id<'action'>;
export type RuleId = Id<'rule'>;
export type KeyframeId = Id<'keyframe'>;
export type VariableId = Id<'variable'>;
export type ListId = Id<'list'>;
export type TimerId = Id<'timer'>;
export type MarkerId = Id<'marker'>;
export type RegionId = Id<'region'>;
export type StrokeId = Id<'stroke'>;

export type ISODate = string;
export type Ms = number;

export function createId<K extends string>(prefix: string): Id<K> {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}` as Id<K>;
  }
  const rand = Math.random().toString(36).slice(2, 10);
  const time = Date.now().toString(36);
  return `${prefix}_${time}${rand}` as Id<K>;
}

export function asId<K extends string>(raw: string): Id<K> {
  return raw as Id<K>;
}

export function nowIso(): ISODate {
  return new Date().toISOString();
}
