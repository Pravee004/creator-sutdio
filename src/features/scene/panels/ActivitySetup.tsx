import { useState } from 'react';
import { Crosshair, X } from 'lucide-react';
import { useEditorStore } from '../../../application/editorStore';
import { useProjectStore } from '../../../application/projectStore';
import type {
  Activity,
  ObjectId,
  ProjectDocument,
} from '../../../domain/models';
import { createId } from '../../../domain/ids';
import { NumericScrubInput } from '../../../components/ui/NumericScrubInput';
import { Toggle } from '../../../components/ui/Toggle';

export function ActivitySetup({
  activity,
  project,
}: {
  activity: Activity;
  project: ProjectDocument;
}) {
  const dispatch = useProjectStore((s) => s.dispatch);
  const startPick = useEditorStore((s) => s.startCanvasPick);
  const [source, setSource] = useState<ObjectId>();
  const objects = Object.values(project.objects).filter(
    (o) => o?.sceneId === activity.sceneId,
  );
  const name = (id: ObjectId) => project.objects[id]?.name ?? 'Missing object';
  const save = (next: Activity) =>
    dispatch({ type: 'replaceActivity', activityId: activity.id, next });
  const pick = (label: string, onPickObject: (id: ObjectId) => void) => (
    <div className="cs-role-picker">
      <select
        className="cs-canvas-toolbar__select"
        aria-label={label}
        value=""
        onChange={(e) => {
          const obj = objects.find((o) => o?.id === e.target.value);
          if (obj) onPickObject(obj.id);
        }}
      >
        <option value="">{label}…</option>
        {objects.map(
          (o) =>
            o && (
              <option key={o.id} value={o.id}>
                {o.name}
              </option>
            ),
        )}
      </select>
      <button
        type="button"
        className="cs-tool-btn"
        aria-label={label + ' on canvas'}
        onClick={() => startPick({ label, onPickObject })}
      >
        <Crosshair size={14} />
      </button>
    </div>
  );
  const row = (key: string, label: string, remove: () => void) => (
    <div className="cs-role-row" key={key}>
      <span>{label}</span>
      <button
        type="button"
        className="cs-tool-btn"
        aria-label={'Remove ' + label}
        onClick={remove}
      >
        <X size={12} />
      </button>
    </div>
  );
  const add = (ids: ObjectId[], id: ObjectId) => [...new Set([...ids, id])];
  switch (activity.kind) {
    case 'counting': {
      const c = activity.config;
      return (
        <>
          {pick('Add countable object', (id) =>
            save({
              ...activity,
              config: { ...c, countableIds: add(c.countableIds, id) },
            }),
          )}
          {c.countableIds.map((id) =>
            row(id, name(id), () =>
              save({
                ...activity,
                config: {
                  ...c,
                  countableIds: c.countableIds.filter((o) => o !== id),
                },
              }),
            ),
          )}
          <NumericScrubInput
            label="Target count"
            value={c.targetCount}
            min={1}
            onChange={(targetCount) =>
              save({ ...activity, config: { ...c, targetCount } })
            }
          />
          <NumericScrubInput
            label="Count per tap"
            value={c.step}
            min={1}
            onChange={(step) => save({ ...activity, config: { ...c, step } })}
          />
          <Toggle
            label="Count each object once"
            checked={c.preventDuplicates}
            onChange={(preventDuplicates) =>
              save({ ...activity, config: { ...c, preventDuplicates } })
            }
          />
        </>
      );
    }
    case 'multipleChoice': {
      const c = activity.config;
      const correct =
        c.grading.kind === 'graded' ? c.grading.correctOptionIds : [];
      return (
        <>
          {pick('Add option', (id) => {
            if (!c.options.some((o) => o.objectId === id))
              save({
                ...activity,
                config: {
                  ...c,
                  options: [
                    ...c.options,
                    { id: createId('option'), objectId: id },
                  ],
                },
              });
          })}
          {c.options.map((o) => (
            <Toggle
              key={o.id}
              label={name(o.objectId) + ' · correct'}
              checked={correct.includes(o.id)}
              onChange={(yes) =>
                save({
                  ...activity,
                  config: {
                    ...c,
                    grading: {
                      kind: 'graded',
                      correctOptionIds: yes
                        ? [...correct, o.id]
                        : correct.filter((id) => id !== o.id),
                    },
                  },
                })
              }
            />
          ))}
          <Toggle
            label="Shuffle options"
            checked={c.shuffle}
            onChange={(shuffle) =>
              save({ ...activity, config: { ...c, shuffle } })
            }
          />
        </>
      );
    }
    case 'dragDrop':
    case 'matchPairs': {
      const pairs =
        activity.kind === 'matchPairs'
          ? activity.config.correctPairs
          : activity.config.targets.flatMap((t) =>
              t.acceptedObjectIds.map((sourceId) => ({
                sourceId,
                targetId: t.objectId,
              })),
            );
      const update = (next: typeof pairs) => {
        const sourceIds = [...new Set(next.map((p) => p.sourceId))],
          targetIds = [...new Set(next.map((p) => p.targetId))];
        if (activity.kind === 'matchPairs')
          save({
            ...activity,
            config: {
              ...activity.config,
              sourceIds,
              targetIds,
              correctPairs: next,
              requiredPairs: next.length,
            },
          });
        else
          save({
            ...activity,
            config: {
              ...activity.config,
              draggableIds: sourceIds,
              targets: targetIds.map((objectId) => ({
                ...activity.config.targets.find((t) => t.objectId === objectId),
                objectId,
                acceptedObjectIds: next
                  .filter((p) => p.targetId === objectId)
                  .map((p) => p.sourceId),
              })),
              requiredPlacements: sourceIds.length,
            },
          });
      };
      return (
        <>
          {pick('Choose source', setSource)}
          {source &&
            pick('Target for ' + name(source), (targetId) => {
              if (
                targetId !== source &&
                !pairs.some(
                  (p) => p.sourceId === source && p.targetId === targetId,
                )
              )
                update([...pairs, { sourceId: source, targetId }]);
              setSource(undefined);
            })}
          {pairs.map((p, i) =>
            row(
              p.sourceId + p.targetId,
              name(p.sourceId) + ' → ' + name(p.targetId),
              () => update(pairs.filter((_, j) => j !== i)),
            ),
          )}
        </>
      );
    }
    case 'arrangeOrder': {
      const c = activity.config;
      const update = (ids: ObjectId[]) =>
        save({
          ...activity,
          config: { ...c, itemIds: ids, correctOrder: ids },
        });
      return (
        <>
          {pick('Append to correct order', (id) =>
            update(add(c.correctOrder, id)),
          )}
          {c.correctOrder.map((id, i) =>
            row(id, i + 1 + '. ' + name(id), () =>
              update(c.correctOrder.filter((o) => o !== id)),
            ),
          )}
        </>
      );
    }
    case 'fillBlanks': {
      const c = activity.config;
      return (
        <>
          {pick('Add answer field', (id) =>
            save({
              ...activity,
              config: {
                ...c,
                blanks: [
                  ...c.blanks,
                  {
                    id: createId('blank'),
                    objectId: id,
                    placeholder: name(id),
                    acceptedAnswers: [],
                    inputType: 'text',
                  },
                ],
              },
            }),
          )}
          {c.blanks.map((b) => (
            <label key={b.id} className="cs-role-field">
              {name(b.objectId)} · accepted answers
              <input
                defaultValue={b.acceptedAnswers.map((a) => a.value).join(' | ')}
                placeholder="Separate alternatives with |"
                onBlur={(e) =>
                  save({
                    ...activity,
                    config: {
                      ...c,
                      blanks: c.blanks.map((item) =>
                        item.id === b.id
                          ? {
                              ...item,
                              acceptedAnswers: e.target.value
                                .split('|')
                                .map((v) => v.trim())
                                .filter(Boolean)
                                .map((value) => ({ kind: 'text', value })),
                            }
                          : item,
                      ),
                    },
                  })
                }
              />
            </label>
          ))}
        </>
      );
    }
    case 'drawingTracing':
      return (
        <>
          {pick('Set drawing area', (id) =>
            save({
              ...activity,
              config: { ...activity.config, regionObjectId: id },
            }),
          )}
          <span>{project.objects[activity.config.regionObjectId]?.name}</span>
        </>
      );
    case 'voiceAnswer':
      return (
        <>
          {pick('Set microphone object', (id) =>
            save({
              ...activity,
              config: { ...activity.config, microphoneObjectId: id },
            }),
          )}
          <label className="cs-role-field">
            Accepted transcripts
            <input
              defaultValue={activity.config.acceptedAnswers
                .map((a) => a.value)
                .join(' | ')}
              onBlur={(e) =>
                save({
                  ...activity,
                  config: {
                    ...activity.config,
                    acceptedAnswers: e.target.value
                      .split('|')
                      .map((v) => v.trim())
                      .filter(Boolean)
                      .map((value) => ({ kind: 'text', value })),
                  },
                })
              }
            />
          </label>
        </>
      );
    case 'coloring': {
      const c = activity.config;
      return (
        <>
          {pick('Add color region', (id) => {
            if (!c.regions.some((r) => r.objectId === id))
              save({
                ...activity,
                config: {
                  ...c,
                  regions: [
                    ...c.regions,
                    {
                      id: createId('region'),
                      objectId: id,
                      expectedColors: [c.palette[0] ?? '#ffffff'],
                    },
                  ],
                },
              });
          })}
          <Toggle
            label="Grade region colors"
            checked={c.mode === 'graded'}
            onChange={(yes) =>
              save({
                ...activity,
                config: { ...c, mode: yes ? 'graded' : 'free' },
              })
            }
          />
          {c.regions.map((region) => (
            <label className="cs-role-field" key={region.id}>
              {name(region.objectId)}
              <select
                value={region.expectedColors[0]}
                onChange={(e) =>
                  save({
                    ...activity,
                    config: {
                      ...c,
                      regions: c.regions.map((r) =>
                        r.id === region.id
                          ? { ...r, expectedColors: [e.target.value] }
                          : r,
                      ),
                    },
                  })
                }
              >
                {c.palette.map((color) => (
                  <option key={color}>{color}</option>
                ))}
              </select>
            </label>
          ))}
        </>
      );
    }
    case 'puzzle': {
      const c = activity.config;
      return (
        <>
          {pick('Use object as puzzle piece', (id) => {
            const o = project.objects[id];
            if (o && !c.pieces.some((p) => p.objectId === id))
              save({
                ...activity,
                config: {
                  ...c,
                  pieces: [
                    ...c.pieces,
                    {
                      objectId: id,
                      targetPosition: o.transform.position,
                      targetRotationDeg: o.transform.rotationDeg,
                    },
                  ],
                },
              });
          })}
          {c.pieces.map((p) =>
            row(
              p.objectId,
              name(p.objectId) +
                ' · ' +
                p.targetPosition.x +
                ', ' +
                p.targetPosition.y,
              () =>
                save({
                  ...activity,
                  config: { ...c, pieces: c.pieces.filter((v) => v !== p) },
                }),
            ),
          )}
        </>
      );
    }
    case 'interactiveStory': {
      const c = activity.config;
      return (
        <>
          {pick('Add story choice', (id) =>
            save({
              ...activity,
              config: {
                ...c,
                choices: [
                  ...c.choices,
                  {
                    id: createId('choice'),
                    objectId: id,
                    destinationSceneId:
                      project.sceneOrder.find((s) => s !== activity.sceneId) ??
                      activity.sceneId,
                  },
                ],
              },
            }),
          )}
          {c.choices.map((ch) => (
            <label key={ch.id} className="cs-role-field">
              {name(ch.objectId)}
              <select
                value={ch.destinationSceneId}
                onChange={(e) => {
                  const dest = project.sceneOrder.find(
                    (id) => id === e.target.value,
                  );
                  if (dest)
                    save({
                      ...activity,
                      config: {
                        ...c,
                        choices: c.choices.map((v) =>
                          v.id === ch.id
                            ? { ...v, destinationSceneId: dest }
                            : v,
                        ),
                      },
                    });
                }}
              >
                {project.sceneOrder.map((id) => (
                  <option key={id} value={id}>
                    {project.scenes[id]?.name}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </>
      );
    }
    default:
      return null;
  }
}
