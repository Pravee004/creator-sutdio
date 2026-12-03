import { z } from 'zod';
import { CURRENT_SCHEMA_VERSION, type Diagnostic, type ProjectDocument } from './models';

export const nonNegIntMsSchema = z.number().int().nonnegative().finite();

export const pointSchema = z.object({
  x: z.number().finite(),
  y: z.number().finite(),
});

export const sizeSchema = z.object({
  width: z.number().positive().finite(),
  height: z.number().positive().finite(),
});

export const timeRangeSchema = z
  .object({
    startMs: nonNegIntMsSchema,
    endMs: nonNegIntMsSchema,
  })
  .refine((r) => r.endMs > r.startMs, {
    message: 'TimeRange endMs must be strictly greater than startMs',
  });

export const transformSchema = z.object({
  position: pointSchema,
  size: sizeSchema,
  scale: pointSchema.optional(),
  rotationDeg: z.number().finite(),
  flipX: z.boolean(),
  flipY: z.boolean(),
  anchor: pointSchema,
});

export const projectSettingsSchema = z.object({
  canvas: sizeSchema,
  frameRate: z.object({
    numerator: z.number().int().positive(),
    denominator: z.number().int().positive(),
  }),
  language: z.string().min(1),
  titleSafeGuides: z.boolean(),
});

const id = z.string().min(1);
const entity = z.object({ id });
const namedEntity = entity.extend({ name: z.string() });
const order = z.array(id);
const trackKind = z.enum(['visual', 'interactive', 'audio']);
const scene = namedEntity.extend({
  duration: z.discriminatedUnion('mode', [z.object({ mode: z.literal('auto') }),
    z.object({ mode: z.literal('fixed'), endMs: nonNegIntMsSchema.gt(0) })]),
  background: z.discriminatedUnion('kind', [z.object({ kind: z.literal('solid'), color: z.string() }),
    z.object({ kind: z.literal('asset'), assetId: id, fit: z.enum(['fit','fill','stretch']) })]),
  trackOrder: order, scheduledActionOrder: order, markers: z.array(entity),
});
const clip = z.discriminatedUnion('kind', [
  entity.extend({ kind: z.literal('visual'), trackId: id, objectId: id, range: timeRangeSchema, indefinite: z.boolean().optional() }),
  entity.extend({ kind: z.literal('interactive'), trackId: id, activityId: id, range: timeRangeSchema }),
  entity.extend({ kind: z.literal('audio'), trackId: id, assetId: id, range: timeRangeSchema,
    settings: z.object({ sourceRange: timeRangeSchema, playbackRate: z.number().positive().finite(),
      volume: z.number().finite(), muted: z.boolean(), loop: z.boolean(), fadeInMs: nonNegIntMsSchema, fadeOutMs: nonNegIntMsSchema }) }),
]);
const ruleGroup = entity.extend({ mode: z.enum(['sequence','parallel']), actionIds: order, wait: z.enum(['none','all']) });

export const projectDocumentEnvelopeSchema = z.object({
  schemaVersion: z.number().int().positive(),
  id: z.string().min(1),
  revision: z.number().int().nonnegative(),
  name: z.string().min(1).max(120),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
  settings: projectSettingsSchema,
  sceneOrder: z.array(z.string()),
  scenes: z.record(scene),
  assets: z.record(entity),
  artworks: z.record(entity),
  poses: z.record(entity),
  animations: z.record(entity),
  objects: z.record(namedEntity.extend({ sceneId: id, transform: transformSchema, kind: id })),
  tracks: z.record(namedEntity.extend({ sceneId: id, kind: trackKind, clipOrder: order })),
  clips: z.record(clip),
  activities: z.record(entity),
  actions: z.record(entity),
  rules: z.record(namedEntity.extend({ sceneId: id, trigger: z.object({kind: id}), then: z.array(ruleGroup), otherwise: z.array(ruleGroup) })),
  variables: z.record(entity),
  lists: z.record(entity),
  timers: z.record(entity),
});

export function validateProjectDocument(doc: ProjectDocument): Diagnostic[] {
  const diagnostics: Diagnostic[] = [];

  const envelope = projectDocumentEnvelopeSchema.safeParse(doc);
  if (!envelope.success) {
    for (const issue of envelope.error.issues) {
      diagnostics.push({
        code: 'SCHEMA_ENVELOPE_INVALID',
        severity: 'error',
        message: issue.message,
        fieldPath: issue.path.join('.'),
      });
    }
    return diagnostics;
  }

  if (doc.schemaVersion > CURRENT_SCHEMA_VERSION) {
    diagnostics.push({
      code: 'UNSUPPORTED_FUTURE_SCHEMA',
      severity: 'error',
      message: `Schema version ${doc.schemaVersion} is newer than supported version ${CURRENT_SCHEMA_VERSION}`,
    });
  }

  // Validate sceneOrder & scene references
  for (const sceneId of doc.sceneOrder) {
    const scene = doc.scenes[sceneId];
    if (!scene) {
      diagnostics.push({
        code: 'MISSING_SCENE',
        severity: 'error',
        message: `Scene ${sceneId} in sceneOrder does not exist in scenes map`,
        entityId: sceneId,
      });
      continue;
    }
    if (scene.duration.mode === 'fixed' && (!Number.isInteger(scene.duration.endMs) || scene.duration.endMs <= 0)) {
      diagnostics.push({
        code: 'INVALID_SCENE_DURATION',
        severity: 'error',
        message: `Scene "${scene.name}" has invalid fixed duration`,
        entityId: sceneId,
      });
    }
    for (const trackId of scene.trackOrder) {
      const track = doc.tracks[trackId];
      if (!track) {
        diagnostics.push({
          code: 'MISSING_TRACK',
          severity: 'error',
          message: `Track ${trackId} missing in scene "${scene.name}"`,
          entityId: trackId,
        });
        continue;
      }
      for (const clipId of track.clipOrder) {
        const clip = doc.clips[clipId];
        if (!clip) {
          diagnostics.push({
            code: 'MISSING_CLIP',
            severity: 'error',
            message: `Clip ${clipId} missing in track "${track.name}"`,
            entityId: clipId,
          });
          continue;
        }
        if (clip.kind !== track.kind) {
          diagnostics.push({
            code: 'TRACK_CLIP_KIND_MISMATCH',
            severity: 'error',
            message: `Clip ${clipId} (${clip.kind}) does not match track ${trackId} (${track.kind})`,
            entityId: clipId,
          });
        }
        if (!Number.isInteger(clip.range.startMs) || !Number.isInteger(clip.range.endMs) || clip.range.endMs <= clip.range.startMs) {
          diagnostics.push({
            code: 'INVALID_CLIP_RANGE',
            severity: 'error',
            message: `Clip ${clipId} has invalid range [${clip.range.startMs}, ${clip.range.endMs})`,
            entityId: clipId,
          });
        }
      }
    }
  }

  // Validate EntityMap keys match record IDs
  const checkMap = (map: Record<string, { id?: string } | undefined>, label: string) => {
    for (const [key, val] of Object.entries(map)) {
      if (val && val.id !== key) {
        diagnostics.push({
          code: 'ENTITY_KEY_MISMATCH',
          severity: 'error',
          message: `${label} key ${key} does not match record id ${val.id}`,
          entityId: key,
        });
      }
    }
  };

  checkMap(doc.scenes, 'Scene');
  checkMap(doc.assets, 'Asset');
  checkMap(doc.artworks, 'Artwork');
  checkMap(doc.poses, 'Pose');
  checkMap(doc.animations, 'Animation');
  checkMap(doc.objects, 'Object');
  checkMap(doc.tracks, 'Track');
  checkMap(doc.clips, 'Clip');
  checkMap(doc.activities, 'Activity');
  checkMap(doc.actions, 'Action');
  checkMap(doc.rules, 'Rule');
  checkMap(doc.variables, 'Variable');
  checkMap(doc.lists, 'List');
  checkMap(doc.timers, 'Timer');

  return diagnostics;
}
