import type {
  Action,
  ActionId,
  ActivityId,
  AssetId,
  ClipId,
  Easing,
  EventRule,
  KeyframeId,
  Ms,
  ObjectId,
  ProjectDocument,
  RuleId,
  SceneId,
  SceneObject,
  TrackId,
} from '../../../domain/models';
import { EFFECT_LABELS, getObjectEffects } from '../../../engines/effectRegistry';
import { getObjectLocalActions } from '../../../engines/timeline';

export interface TimelineKeyMarker {
  actionId: ActionId;
  property: string;
  keyId: KeyframeId;
  timeMs: Ms;
  sceneTimeMs: Ms;
  value: number | string;
  easingToNext: Easing;
  outOfRange: boolean;
}

export interface TimelinePropertyChildRow {
  id: string;
  kind: 'property';
  ownerId: ObjectId;
  property: string;
  label: string;
  keyframes: TimelineKeyMarker[];
}

export interface TimelinePresetChildRow {
  id: string;
  kind: 'preset';
  ownerId: ObjectId;
  actionId: ActionId;
  action: Action;
  label: string;
  startSceneMs: Ms;
  endSceneMs: Ms;
  clipStartMs: Ms;
  clipEndMs: Ms;
  enabled: boolean;
}

export interface TimelineInteractionChildRow {
  id: string;
  kind: 'interaction';
  ownerId: ObjectId;
  ruleId: RuleId;
  label: string;
}

export type TimelineChildRow =
  | TimelinePropertyChildRow
  | TimelinePresetChildRow
  | TimelineInteractionChildRow;

export interface TimelineLayerRow {
  id: string;
  kind: 'layer';
  objectId: ObjectId;
  objectKind: SceneObject['kind'];
  clipId: ClipId;
  trackId: TrackId;
  label: string;
  startMs: Ms;
  endMs: Ms;
  animStartMs: Ms | null;
  animEndMs: Ms | null;
  indefinite: boolean;
  locked: boolean;
  hidden: boolean;
  expanded: boolean;
  depth: number;
  summaryKeySceneTimes: Ms[];
  children: TimelineChildRow[];
  nestedLayers: TimelineLayerRow[];
}

export interface TimelineAudioRow {
  id: string;
  kind: 'audio';
  clipId: ClipId;
  trackId: TrackId;
  assetId: AssetId;
  label: string;
  startMs: Ms;
  endMs: Ms;
  locked: boolean;
  muted: boolean;
}

export interface TimelineActivityRow {
  id: string;
  kind: 'activity';
  activityId: ActivityId;
  clipId: ClipId;
  trackId: TrackId;
  label: string;
  startMs: Ms;
  endMs: Ms;
  blocking: boolean;
}

export type TimelineRootRow = TimelineLayerRow | TimelineAudioRow | TimelineActivityRow;

const PROPERTY_DISPLAY_NAMES: Record<string, string> = {
  position: 'Position',
  scale: 'Scale',
  rotation: 'Rotation',
  width: 'Width',
  height: 'Height',
  opacity: 'Opacity',
  cornerRadius: 'Corner radius',
  fill: 'Fill',
  stroke: 'Stroke',
  pose: 'Pose',
  x: 'X',
  y: 'Y',
  scaleX: 'Scale X',
  scaleY: 'Scale Y',
};

function resolvePropertyLabel(
  property: string,
  objEffects: ReturnType<typeof getObjectEffects>
): string {
  if (PROPERTY_DISPLAY_NAMES[property]) return PROPERTY_DISPLAY_NAMES[property]!;
  if (property.startsWith('effect:')) {
    const effId = property.slice('effect:'.length);
    const eff = objEffects.find((e) => e.id === effId);
    if (!eff) return 'Effect';
    const sameKind = objEffects.filter((e) => e.kind === eff.kind);
    const baseLabel = EFFECT_LABELS[eff.kind];
    if (sameKind.length > 1) {
      const idx = sameKind.findIndex((e) => e.id === eff.id) + 1;
      return `${baseLabel} #${idx}`;
    }
    return baseLabel;
  }
  return property;
}

function buildObjectLayerRow(
  doc: ProjectDocument,
  sceneId: SceneId,
  obj: SceneObject,
  clipId: ClipId,
  trackId: TrackId,
  clipStartMs: Ms,
  clipEndMs: Ms,
  indefinite: boolean,
  trackLocked: boolean,
  trackHidden: boolean,
  sceneRules: (EventRule | undefined)[],
  expandedLayerIds: Record<string, boolean>,
  depth: number
): TimelineLayerRow {
  const objEffects = getObjectEffects(obj);
  const localActions = getObjectLocalActions(doc, sceneId, obj.id);
  const propMap = new Map<string, TimelinePropertyChildRow>();
  const presetRows: TimelinePresetChildRow[] = [];
  const summaryTimeSet = new Set<Ms>();

  for (const action of localActions) {
    // Collect keyframe property rows from channelTracks
    for (const ch of action.channelTracks) {
      if (ch.keyframes.length === 0) continue;
      let row = propMap.get(ch.property);
      if (!row) {
        row = {
          id: `row_prop_${obj.id}_${ch.property}`,
          kind: 'property',
          ownerId: obj.id,
          property: ch.property,
          label: resolvePropertyLabel(ch.property, objEffects),
          keyframes: [],
        };
        propMap.set(ch.property, row);
      }
      for (const key of ch.keyframes) {
        const sceneTimeMs = clipStartMs + key.timeMs;
        summaryTimeSet.add(sceneTimeMs);
        row.keyframes.push({
          actionId: action.id,
          property: ch.property,
          keyId: key.id,
          timeMs: key.timeMs,
          sceneTimeMs,
          value: key.value,
          easingToNext: key.easingToNext,
          outOfRange: indefinite ? sceneTimeMs < clipStartMs : sceneTimeMs > clipEndMs,
        });
      }
    }

    // Collect preset animation interval rows (excluding pure keyframe container actions)
    const isPureKeyframeContainer =
      action.name.startsWith('Property:') ||
      action.name.startsWith('Effect:') ||
      (action.category === 'appearance' &&
        action.spec.type === 'changePose' &&
        action.channelTracks.some((c) => c.property === 'pose'));

    if (!isPureKeyframeContainer && action.schedule.timing.kind === 'range') {
      const { startMs, endMs } = action.schedule.timing.range;
      presetRows.push({
        id: `row_preset_${action.id}`,
        kind: 'preset',
        ownerId: obj.id,
        actionId: action.id,
        action,
        label: action.name,
        startSceneMs: clipStartMs + startMs,
        endSceneMs: clipStartMs + endMs,
        clipStartMs,
        clipEndMs,
        enabled: action.enabled,
      });
    }
  }

  for (const propRow of propMap.values()) {
    propRow.keyframes.sort((a, b) => a.sceneTimeMs - b.sceneTimeMs);
  }

  const interactionRows: TimelineInteractionChildRow[] = [];
  for (const rule of sceneRules) {
    if (rule && rule.trigger.kind === 'objectTapped' && rule.trigger.objectId === obj.id) {
      interactionRows.push({
        id: `row_int_${rule.id}`,
        kind: 'interaction',
        ownerId: obj.id,
        ruleId: rule.id,
        label: `On tap · ${rule.name}`,
      });
    }
  }

  const children: TimelineChildRow[] = [
    ...Array.from(propMap.values()),
    ...presetRows,
    ...interactionRows,
  ];

  const nestedLayers: TimelineLayerRow[] = [];
  if (obj.kind === 'group') {
    for (const childId of obj.childIds) {
      const childObj = doc.objects[childId];
      if (!childObj) continue;
      nestedLayers.push(
        buildObjectLayerRow(
          doc,
          sceneId,
          childObj,
          clipId,
          trackId,
          0,
          clipEndMs,
          true,
          trackLocked,
          trackHidden,
          sceneRules,
          expandedLayerIds,
          depth + 1
        )
      );
    }
  }

  let animStartMs: Ms | null = null;
  let animEndMs: Ms | null = null;
  const includeAnimTime = (t: Ms) => {
    if (animStartMs === null || t < animStartMs) animStartMs = t;
    if (animEndMs === null || t > animEndMs) animEndMs = t;
  };
  for (const t of summaryTimeSet) includeAnimTime(t);
  for (const p of presetRows) {
    includeAnimTime(p.startSceneMs);
    includeAnimTime(p.endSceneMs);
  }
  for (const nested of nestedLayers) {
    if (nested.animStartMs !== null) includeAnimTime(nested.animStartMs);
    if (nested.animEndMs !== null) includeAnimTime(nested.animEndMs);
    for (const t of nested.summaryKeySceneTimes) summaryTimeSet.add(t);
  }

  const hasExpandable = children.length > 0 || nestedLayers.length > 0;
  return {
    id: `row_layer_${obj.id}`,
    kind: 'layer',
    objectId: obj.id,
    objectKind: obj.kind,
    clipId,
    trackId,
    label: obj.name,
    startMs: clipStartMs,
    endMs: clipEndMs,
    animStartMs,
    animEndMs,
    indefinite,
    locked: obj.editorLocked || trackLocked,
    hidden: obj.editorHidden || trackHidden,
    expanded: Boolean(expandedLayerIds[obj.id]) && hasExpandable,
    depth,
    summaryKeySceneTimes: Array.from(summaryTimeSet).sort((a, b) => a - b),
    children,
    nestedLayers,
  };
}

/**
 * Derives the dynamic layer-based timeline hierarchy from existing scene tracks,
 * clips, actions, keyframe channels, audio, and interactions without modifying persisted data.
 */
export function buildTimelineRows(
  doc: ProjectDocument,
  sceneId: SceneId,
  expandedLayerIds: Record<string, boolean>
): TimelineRootRow[] {
  const scene = doc.scenes[sceneId];
  if (!scene) return [];

  const rootRows: TimelineRootRow[] = [];
  const sceneRules = Object.values(doc.rules).filter((r) => r && r.sceneId === sceneId);

  for (const tid of scene.trackOrder) {
    const trk = doc.tracks[tid];
    if (!trk) continue;

    for (const cid of trk.clipOrder) {
      const clip = doc.clips[cid];
      if (!clip) continue;

      if (clip.kind === 'visual') {
        const obj = doc.objects[clip.objectId];
        if (!obj) continue;
        rootRows.push(
          buildObjectLayerRow(
            doc,
            sceneId,
            obj,
            clip.id,
            trk.id,
            clip.range.startMs,
            clip.range.endMs,
            Boolean(clip.indefinite),
            trk.editorLocked,
            trk.editorHidden,
            sceneRules,
            expandedLayerIds,
            0
          )
        );
      } else if (clip.kind === 'audio') {
        const asset = doc.assets[clip.assetId];
        rootRows.push({
          id: `row_audio_${clip.id}`,
          kind: 'audio',
          clipId: clip.id,
          trackId: trk.id,
          assetId: clip.assetId,
          label: asset?.name ?? 'Audio',
          startMs: clip.range.startMs,
          endMs: clip.range.endMs,
          locked: trk.editorLocked,
          muted: Boolean(trk.audio?.muted || clip.settings.muted),
        });
      } else if (clip.kind === 'interactive') {
        const activity = doc.activities[clip.activityId];
        if (!activity) continue;
        rootRows.push({
          id: `row_activity_${activity.id}`,
          kind: 'activity',
          activityId: activity.id,
          clipId: clip.id,
          trackId: trk.id,
          label: activity.name,
          startMs: clip.range.startMs,
          endMs: clip.range.endMs,
          blocking: activity.activation === 'blocking',
        });
      }
    }
  }

  return rootRows;
}
