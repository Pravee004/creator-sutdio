import { createId, type Id } from './ids';
import type { ProjectDocument, Scene, Scope } from './models';

/** Copy scene-owned records as a unit. Project assets and project-scoped data stay shared. */
export function duplicateScene(project: ProjectDocument, scene: Scene): Scene {
  const replacements = new Map<string, string>();
  const operations: Array<() => void> = [];
  function allocate<K extends string>(id: Id<K>, prefix: string) {
    const next = createId<K>(prefix);
    replacements.set(id, next);
    return next;
  }

  // Only identity fields participate: authored text, answers and labels can equal an ID.
  function copy<T>(record: T): T {
    const referenceField =
      /(?:Id|Ids)$|^(id|bounds|correctOrder|trackOrder|clipOrder|scheduledActionOrder)$/;
    return JSON.parse(
      JSON.stringify(record, (key, value: unknown) => {
        if (!referenceField.test(key)) return value;
        if (typeof value === 'string') return replacements.get(value) ?? value;
        if (Array.isArray(value))
          return value.map((id) => replacements.get(id) ?? id);
        return value;
      }),
    );
  }

  function collect<K extends string, T extends { id: Id<K> }>(
    records: Partial<Record<Id<K>, T>>,
    prefix: string,
    owned: (record: T) => boolean,
  ) {
    for (const key of Object.keys(records) as Id<K>[]) {
      const record = records[key];
      if (!record || !owned(record)) continue;
      const id = allocate(record.id, prefix);
      operations.push(() => {
        records[id] = copy(record);
      });
    }
  }

  allocate(scene.id, 'scene');
  const belongs = (record: { sceneId: string }) => record.sceneId === scene.id;
  collect(project.objects, 'obj', belongs);
  collect(project.tracks, 'trk', belongs);
  collect(
    project.clips,
    'clip',
    (clip) => project.tracks[clip.trackId]?.sceneId === scene.id,
  );
  collect(project.activities, 'act', belongs);
  collect(project.actions, 'actn', belongs);
  collect(project.rules, 'rule', belongs);
  const scoped = ({ scope }: { scope: Scope }) =>
    scope.kind === 'scene'
      ? scope.sceneId === scene.id
      : scope.kind === 'activity' &&
        project.activities[scope.activityId]?.sceneId === scene.id;
  collect(project.variables, 'var', scoped);
  collect(project.lists, 'list', scoped);
  collect(project.timers, 'timer', scoped);
  for (const operation of operations) operation();

  const result = copy(scene);
  result.name = scene.name + ' (Copy)';
  result.markers.forEach((marker) => {
    marker.id = createId('marker');
  });
  project.scenes[result.id] = result;
  project.sceneOrder.splice(
    project.sceneOrder.indexOf(scene.id) + 1,
    0,
    result.id,
  );
  return result;
}
