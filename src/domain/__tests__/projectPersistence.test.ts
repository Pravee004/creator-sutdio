import { describe, expect, it, beforeEach } from 'vitest';
import { createBlankProject, createNumberWorkshopProject } from '../fixtures';
import { validateProjectDocument } from '../schemas';
import { migrateProjectDocument } from '../migrations';
import { useProjectStore } from '../../application/projectStore';
import { AutosaveCoordinator, ensureSampleProjectSeeded, useSaveStore } from '../../application/autosave';
import { MemoryProjectRepository } from '../../adapters/storage/memoryRepo';
import { asId } from '../ids';

describe('Phase 1: Canonical Domain, Commands, History & Persistence', () => {
  beforeEach(() => {
    useProjectStore.getState().closeProject();
    useSaveStore.getState().setSaveState(null);
  });

  it('validates the golden Number Workshop fixture and blank project cleanly', () => {
    const workshop = createNumberWorkshopProject();
    const blank = createBlankProject('Test Lesson');
    expect(validateProjectDocument(workshop).filter((d) => d.severity === 'error')).toHaveLength(0);
    expect(validateProjectDocument(blank).filter((d) => d.severity === 'error')).toHaveLength(0);
  });

  it('rejects malformed nested timeline records with a field diagnostic', () => {
    const project = createNumberWorkshopProject();
    const sceneId = project.sceneOrder[0]!;
    const result = migrateProjectDocument({ ...project, scenes: { ...project.scenes, [sceneId]: { id: sceneId } } });
    expect(result.ok).toBe(false);
    expect(result.diagnostics.some(d => d.fieldPath === 'scenes.' + sceneId + '.trackOrder')).toBe(true);
  });

  it('migrates legacy schemaVersion 0 payloads deterministically', () => {
    const blank = createBlankProject('Legacy');
    const legacy = { ...blank, schemaVersion: 0 };
    const result = migrateProjectDocument(legacy);
    expect(result.ok).toBe(true);
    expect(result.migratedFrom).toBe(0);
    expect(result.document?.schemaVersion).toBe(1);
  });

  it('executes commands atomically, increments revision monotonically, and supports undo/redo', () => {
    const doc = createNumberWorkshopProject();
    useProjectStore.getState().openProject(doc);
    expect(useProjectStore.getState().document?.revision).toBe(1);

    const res1 = useProjectStore.getState().dispatch({ type: 'renameProject', name: 'Renamed Workshop' });
    expect(res1.ok).toBe(true);
    expect(useProjectStore.getState().document?.name).toBe('Renamed Workshop');
    expect(useProjectStore.getState().document?.revision).toBe(2);

    const undoRes = useProjectStore.getState().undo();
    expect(undoRes.ok).toBe(true);
    expect(useProjectStore.getState().document?.name).toBe('The Number Workshop');
    // Undo increments revision monotonically per 04-STATE-AND-PERSISTENCE
    expect(useProjectStore.getState().document?.revision).toBe(3);

    const redoRes = useProjectStore.getState().redo();
    expect(redoRes.ok).toBe(true);
    expect(useProjectStore.getState().document?.name).toBe('Renamed Workshop');
    expect(useProjectStore.getState().document?.revision).toBe(4);
  });

  it('blocks deletion of referenced scenes, objects, and variables unless explicit cascade', () => {
    const doc = createNumberWorkshopProject();
    useProjectStore.getState().openProject(doc);

    // Scene 2 is referenced by Scene 1 nextSceneId
    const delScene2 = useProjectStore.getState().dispatch({
      type: 'deleteScene',
      sceneId: asId('scene_celebration'),
    });
    expect(delScene2.ok).toBe(false);

    // Apple is referenced by Tap/Click activity & Highlight action
    const delApple = useProjectStore.getState().dispatch({
      type: 'deleteObjects',
      objectIds: [asId('obj_apple')],
    });
    expect(delApple.ok).toBe(false);

    // Score variable is referenced by Score Display & Score +10 action
    const delScore = useProjectStore.getState().dispatch({
      type: 'deleteVariable',
      variableId: asId('var_score'),
    });
    expect(delScore.ok).toBe(false);
  });

  it('persists via AutosaveCoordinator, detects revision conflicts, and seeds sample only once', async () => {
    const repo = new MemoryProjectRepository();
    await ensureSampleProjectSeeded(repo);
    const list1 = await repo.list();
    expect(list1).toHaveLength(1);

    // Delete seeded sample and re-run seed -> should NOT re-seed
    await repo.remove(list1[0]!.id);
    await ensureSampleProjectSeeded(repo);
    expect(await repo.list()).toHaveLength(0);

    // Save & reload roundtrip
    const doc = createBlankProject('Persisted Lesson');
    const coordinator = new AutosaveCoordinator(repo, 10);
    coordinator.initProject(doc, false);
    const ok = await coordinator.flush(doc.id);
    expect(ok).toBe(true);

    const loaded = await repo.load(doc.id);
    expect(loaded?.name).toBe('Persisted Lesson');
    expect(loaded?.revision).toBe(1);

    // Simulate external revision bump -> conflict
    await repo.save({ ...doc, revision: 99 }, 1);
    coordinator.scheduleSave({ ...doc, revision: 2 });
    const conflictOk = await coordinator.flush(doc.id);
    expect(conflictOk).toBe(false);
    expect(useSaveStore.getState().saveState?.phase).toBe('conflict');
    coordinator.dispose();
  });
});

it('duplicates a playable scene with independent activities, scheduled actions and feedback rules', () => {
  const doc = createNumberWorkshopProject();
  const source = doc.sceneOrder[0]!;
  useProjectStore.getState().openProject(doc);
  const result = useProjectStore.getState().dispatch({ type: 'duplicateScene', sceneId: source });
  expect(result).toMatchObject({ ok: true });
  const next = useProjectStore.getState().document!;
  const copyId = next.sceneOrder[1]!;
  const activity = Object.values(next.activities).find(a => a?.sceneId === copyId);
  expect(activity?.kind).toBe('tapClick');
  if (activity?.kind === 'tapClick') {
    expect(activity.config.objectIds.every(id => next.objects[id]?.sceneId === copyId)).toBe(true);
  }
  const rules = Object.values(next.rules).filter(rule => rule?.sceneId === copyId);
  expect(rules).toHaveLength(2);
  for (const rule of rules) {
    expect(rule?.trigger).toMatchObject({activityId: activity?.id});
    expect(rule?.then.flatMap(group => group.actionIds).every(id => next.actions[id]?.sceneId === copyId)).toBe(true);
  }
  expect(validateProjectDocument(next).filter(d => d.severity === 'error')).toEqual([]);
});

it('retains a failed save for retry and waits for the latest revision during overlapping flushes', async () => {
  const repo = new MemoryProjectRepository();
  const doc = createBlankProject('Revisions');
  await repo.save(doc, null);
  const coordinator = new AutosaveCoordinator(repo, 1000);
  coordinator.initProject(doc, true);
  const save = repo.save.bind(repo);
  repo.save = async () => { throw Error('Storage unavailable'); };
  coordinator.scheduleSave({ ...doc, revision: 2 });
  expect(await coordinator.flush()).toBe(false);
  repo.save = save;
  expect(await coordinator.flush()).toBe(true);
  expect((await repo.load(doc.id))?.revision).toBe(2);
  let release!: () => void;
  const pause = new Promise<void>(resolve => { release = resolve; });
  repo.save = async (...args) => { await pause; return save(...args); };
  coordinator.scheduleSave({ ...doc, revision: 3 });
  const first = coordinator.flush();
  coordinator.scheduleSave({ ...doc, revision: 4 });
  const second = coordinator.flush();
  release();
  expect(await Promise.all([first,second])).toEqual([true,true]);
  expect((await repo.load(doc.id))?.revision).toBe(4);
  coordinator.dispose();
});
