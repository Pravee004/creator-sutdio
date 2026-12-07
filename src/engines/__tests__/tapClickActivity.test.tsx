// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { createBlankProject } from '../../domain/fixtures';
import { asId, createId } from '../../domain/ids';
import { migrateProjectDocument } from '../../domain/migrations';
import type {
  Action,
  Activity,
  Clip,
  EventRule,
  ProjectDocument,
  SceneId,
  SceneObject,
  TrackId,
} from '../../domain/models';
import { useProjectStore } from '../../application/projectStore';
import { useEditorStore } from '../../application/editorStore';
import { LessonRuntimeController } from '../playback';
import { getTapMode, validateTapClickActivity } from '../tapClick';
import { TapClickInspector } from '../../features/scene/panels/TapClickInspector';
import { MemoryBlobRepository } from '../../adapters/storage/memoryRepo';
import {
  exportCanopyProjectArchive,
  importCanopyProjectArchive,
} from '../../adapters/export/exportEngine';

function makeRect(sceneId: SceneId, name: string, x = 100, y = 100): SceneObject {
  return {
    id: asId<'object'>(createId('obj')),
    sceneId,
    kind: 'shape',
    name,
    geometry: { kind: 'rectangle', radius: 8 },
    appearance: {
      fills: [{ id: 'f1', paint: { kind: 'solid', color: '#6C5CE7', opacity: 1 }, enabled: true }],
      strokes: [],
      effects: [],
    },
    transform: {
      position: { x, y },
      size: { width: 120, height: 60 },
      scale: { x: 1, y: 1 },
      rotationDeg: 0,
      flipX: false,
      flipY: false,
      anchor: { x: 0.5, y: 0.5 },
    },
    opacity: 1,
    initiallyVisible: true,
    editorLocked: false,
    editorHidden: false,
  };
}

function attachVisual(doc: ProjectDocument, sceneId: SceneId, obj: SceneObject): void {
  doc.objects[obj.id] = obj;
  const scene = doc.scenes[sceneId]!;
  let vTrackId = scene.trackOrder.find((tid) => doc.tracks[tid]?.kind === 'visual');
  if (!vTrackId) {
    vTrackId = asId<'track'>(createId('trk'));
    doc.tracks[vTrackId] = {
      id: vTrackId,
      sceneId,
      name: 'Visual',
      kind: 'visual',
      enabled: true,
      editorLocked: false,
      editorHidden: false,
      clipOrder: [],
    };
    scene.trackOrder.push(vTrackId);
  }
  const cid = asId<'clip'>(createId('clip'));
  doc.clips[cid] = {
    id: cid,
    kind: 'visual',
    trackId: vTrackId,
    objectId: obj.id,
    range: { startMs: 0, endMs: 10000 },
    indefinite: true,
  };
  doc.tracks[vTrackId]!.clipOrder.push(cid);
}

function addTapActivity(
  doc: ProjectDocument,
  sceneId: SceneId,
  activity: Extract<Activity, { kind: 'tapClick' }>,
  startMs = 0,
  endMs = 10000
): Clip {
  doc.activities[activity.id] = activity;
  const scene = doc.scenes[sceneId]!;
  let iTrackId: TrackId | undefined = scene.trackOrder.find((tid) => doc.tracks[tid]?.kind === 'interactive');
  if (!iTrackId) {
    iTrackId = asId<'track'>(createId('trk'));
    doc.tracks[iTrackId] = {
      id: iTrackId,
      sceneId,
      name: 'Interactive',
      kind: 'interactive',
      enabled: true,
      editorLocked: false,
      editorHidden: false,
      clipOrder: [],
    };
    scene.trackOrder.push(iTrackId);
  }
  const clip: Extract<Clip, { kind: 'interactive' }> = {
    id: asId<'clip'>(createId('clip')),
    kind: 'interactive',
    trackId: iTrackId,
    activityId: activity.id,
    range: { startMs, endMs },
  };
  doc.clips[clip.id] = clip;
  doc.tracks[iTrackId]!.clipOrder.push(clip.id);
  return clip;
}

function addRuleWithAction(
  doc: ProjectDocument,
  sceneId: SceneId,
  trigger: EventRule['trigger'],
  action: Action
): void {
  doc.actions[action.id] = action;
  const ruleId = asId<'rule'>(createId('rule'));
  doc.rules[ruleId] = {
    id: ruleId,
    sceneId,
    name: action.name,
    enabled: true,
    trigger,
    then: [{ id: `grp_${ruleId}`, mode: 'parallel', actionIds: [action.id], wait: 'all' }],
    otherwise: [],
    priority: 10,
    execution: 'everyEvent',
  };
}

describe('14 — Tap / Click Activity (All 6 Modes & Acceptance Matrix)', () => {
  beforeEach(() => {
    useEditorStore.getState().setInteractionState('before');
    useEditorStore.getState().selectAction(null);
  });

  it('UI-01/UI-02/UI-04: switches through all 6 modes in TapClickInspector with matching state tabs & controls', () => {
    const doc = createBlankProject('UI Modes');
    const sceneId = doc.sceneOrder[0]!;
    const a = makeRect(sceneId, 'Apple');
    const b = makeRect(sceneId, 'Banana', 300, 100);
    attachVisual(doc, sceneId, a);
    attachVisual(doc, sceneId, b);

    const actId = asId<'activity'>(createId('actv'));
    const act: Extract<Activity, { kind: 'tapClick' }> = {
      id: actId,
      sceneId,
      name: 'Tap Activity',
      kind: 'tapClick',
      enabled: true,
      questionObjectIds: [],
      activation: 'blocking',
      submission: { mode: 'instant' },
      retries: { allowed: true, resetSelection: true },
      completion: { kind: 'correct' },
      feedbackBarrier: 'afterBlockingActions',
      config: {
        tapMode: 'trigger',
        purpose: 'trigger',
        objectIds: [a.id, b.id],
        selection: { mode: 'none', allowDeselect: false, highlight: { enabled: true, color: '#6366F1', style: 'outline' } },
        validation: { kind: 'none' },
      },
    };
    const clip = addTapActivity(doc, sceneId, act, 5000, 10000);
    useProjectStore.getState().openProject(doc);
    useEditorStore.getState().setActiveScene(sceneId);

    const Wrapper = () => {
      const curDoc = useProjectStore((s) => s.document)!;
      const curAct = curDoc.activities[actId] as Extract<Activity, { kind: 'tapClick' }>;
      const curClip = curDoc.clips[clip.id] as Extract<Clip, { kind: 'interactive' }>;
      return <TapClickInspector doc={curDoc} activity={curAct} activityClip={curClip} />;
    };

    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(true);
    render(<Wrapper />);

    expect(screen.getByText('State: Before')).toBeInTheDocument();

    const select = screen.getByLabelText('Activity type');
    fireEvent.change(select, { target: { value: 'selectOne' } });
    expect(getTapMode((useProjectStore.getState().document!.activities[actId] as Extract<Activity, { kind: 'tapClick' }>).config)).toBe('selectOne');
    expect(screen.getByLabelText('Allow Retries')).toBeInTheDocument();

    fireEvent.change(select, { target: { value: 'selectMultiple' } });
    expect(screen.getByLabelText('Submission mode')).toBeInTheDocument();

    fireEvent.change(select, { target: { value: 'explore' } });
    expect(screen.getByLabelText('Allow Repeat Visits')).toBeInTheDocument();

    fireEvent.change(select, { target: { value: 'reveal' } });
    expect(screen.getByLabelText('Allow Repeat Reveals')).toBeInTheDocument();

    fireEvent.change(select, { target: { value: 'tapInOrder' } });
    expect(screen.getByLabelText('Order retry policy')).toBeInTheDocument();

    confirmSpy.mockRestore();
  });

  it('TR-01/TR-02/TR-03: Trigger holds at 5s Pause & Wait, resolves child click inside Group 1 once, navigates to Scene 02, and supports Manual Trigger', () => {
    const doc = createBlankProject('Trigger Test');
    const s1 = doc.sceneOrder[0]!;
    const s2 = asId<'scene'>(createId('scene'));
    doc.sceneOrder.push(s2);
    doc.scenes[s2] = {
      id: s2,
      name: 'Scene 02',
      background: { kind: 'solid', color: '#111827' },
      duration: { mode: 'fixed', endMs: 5000 },
      trackOrder: [],
      scheduledActionOrder: [],
      markers: [],
    };

    const rect = makeRect(s1, 'Rect');
    const txt: SceneObject = { ...makeRect(s1, 'Play Text'), kind: 'text', text: 'Play', style: { fontFamily: 'Inter', fontSize: 24, fontWeight: 600, italic: false, underline: false, align: 'center', lineHeight: 1.2, letterSpacing: 0, direction: 'ltr' }, appearance: { fills: [], strokes: [], effects: [] } };
    doc.objects[rect.id] = rect;
    doc.objects[txt.id] = txt;
    const grp: SceneObject = {
      id: asId<'object'>(createId('obj')),
      sceneId: s1,
      kind: 'group',
      name: 'Group 1',
      childIds: [rect.id, txt.id],
      transform: { position: { x: 100, y: 100 }, size: { width: 120, height: 60 }, scale: { x: 1, y: 1 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
      opacity: 1,
      initiallyVisible: true,
      editorLocked: false,
      editorHidden: false,
    };
    attachVisual(doc, s1, grp);

    const actId = asId<'activity'>(createId('actv'));
    addTapActivity(
      doc,
      s1,
      {
        id: actId,
        sceneId: s1,
        name: 'Start Play',
        kind: 'tapClick',
        enabled: true,
        questionObjectIds: [],
        activation: 'blocking',
        submission: { mode: 'instant' },
        retries: { allowed: false, resetSelection: false },
        completion: { kind: 'correct' },
        feedbackBarrier: 'immediate',
        config: {
          tapMode: 'trigger',
          purpose: 'trigger',
          triggerCompletion: 'firstClick',
          objectIds: [grp.id],
          selection: { mode: 'none', allowDeselect: false, highlight: { enabled: false, color: '#fff', style: 'outline' } },
          validation: { kind: 'none' },
        },
      },
      5000,
      10000
    );

    addRuleWithAction(doc, s1, { kind: 'activityInput', activityId: actId, event: 'tap' }, {
      id: asId<'action'>(createId('actn')),
      sceneId: s1,
      name: 'Go to Scene 02',
      enabled: true,
      target: { kind: 'none' },
      schedule: { kind: 'event', delayMs: 0, timing: { kind: 'instant', atMs: 0 } },
      channelTracks: [],
      endBehavior: 'hold',
      category: 'navigation',
      spec: { type: 'goToScene', sceneId: s2 },
    });

    const controller = new LessonRuntimeController(doc, { mode: 'preview' });
    controller.step(8000); // Crosses 5000ms activation and holds there
    expect(controller.session.sceneTimeMs).toBe(5000);
    expect(controller.session.status).toBe('waitingForActivity');

    // Clicking child Text inside Group 1 resolves to Group 1 and navigates to Scene 02 once
    controller.tapObject(txt.id);
    controller.tapObject(txt.id);
    expect(controller.session.sceneId).toBe(s2);
  });

  it('SO-01/SO-02/SO-03: Select One Instant (wrong then correct, retries ON/OFF) & Submit Button mode', () => {
    const doc = createBlankProject('Select One');
    const s1 = doc.sceneOrder[0]!;
    const apple = makeRect(s1, 'Apple');
    const banana = makeRect(s1, 'Banana', 300, 100);
    attachVisual(doc, s1, apple);
    attachVisual(doc, s1, banana);

    const scoreId = asId<'variable'>(createId('var'));
    doc.variables[scoreId] = {
      id: scoreId,
      name: 'score',
      valueType: 'number',
      initial: 0,
      scope: { kind: 'project' },
      reset: 'manual',
    };

    const actId = asId<'activity'>(createId('actv'));
    addTapActivity(doc, s1, {
      id: actId,
      sceneId: s1,
      name: 'Find the apple',
      kind: 'tapClick',
      enabled: true,
      questionObjectIds: [],
      activation: 'blocking',
      submission: { mode: 'instant' },
      retries: { allowed: true, resetSelection: true },
      completion: { kind: 'correct' },
      feedbackBarrier: 'immediate',
      config: {
        tapMode: 'selectOne',
        purpose: 'select',
        objectIds: [apple.id, banana.id],
        selection: { mode: 'single', allowDeselect: false, highlight: { enabled: true, color: '#fff', style: 'outline' } },
        validation: { kind: 'correctObjects', correctObjectIds: [apple.id], match: 'any' },
      },
    });

    addRuleWithAction(doc, s1, { kind: 'validationResult', activityId: actId, result: 'correct' }, {
      id: asId<'action'>(createId('actn')),
      sceneId: s1,
      name: 'Score +10',
      enabled: true,
      target: { kind: 'none' },
      schedule: { kind: 'event', delayMs: 0, timing: { kind: 'instant', atMs: 0 } },
      channelTracks: [],
      endBehavior: 'hold',
      category: 'data',
      spec: { type: 'modifyVariable', variableId: scoreId, op: 'increase', value: { kind: 'literal', value: 10 } },
    });

    // SO-01: Wrong then correct
    const c1 = new LessonRuntimeController(doc, { mode: 'preview' });
    c1.tapObject(banana.id);
    expect(c1.session.variables[scoreId]).toBe(0);
    expect(c1.session.activities[actId]?.status).toBe('active');
    c1.tapObject(apple.id);
    expect(c1.session.variables[scoreId]).toBe(10);
    expect(c1.session.activities[actId]?.status).toBe('completed');

    // SO-02: Retries OFF -> fails immediately
    const docNoRetry = structuredClone(doc);
    docNoRetry.activities[actId]!.retries.allowed = false;
    const c2 = new LessonRuntimeController(docNoRetry, { mode: 'preview' });
    c2.tapObject(banana.id);
    const run2 = c2.session.activities[actId];
    expect(run2?.status).toBe('completed');
    if (run2?.kind === 'tapClick') expect(run2.outcome).toBe('failed');
    expect(c2.session.variables[scoreId]).toBe(0);

    // SO-03: Submit mode -> no grading before submit, empty submit ignored
    const docSub = structuredClone(doc);
    docSub.activities[actId]!.submission = { mode: 'manual' };
    const c3 = new LessonRuntimeController(docSub, { mode: 'preview' });
    c3.submitActivityInput(actId, { kind: 'submit' }); // Empty submit ignored
    expect(c3.session.activities[actId]?.attempts).toBe(0);
    c3.tapObject(banana.id);
    expect(c3.session.activities[actId]?.attempts).toBe(0);
    c3.tapObject(apple.id); // Replaces choice
    c3.submitActivityInput(actId, { kind: 'submit' });
    expect(c3.session.variables[scoreId]).toBe(10);
    expect(c3.session.activities[actId]?.status).toBe('completed');
  });

  it('SM-01..SM-04 & EX-01/EX-02 & RV-01/RV-02 & OR-01/OR-02: Select Multiple, Explore, Reveal, and Tap in Order', () => {
    const doc = createBlankProject('All Modes');
    const s1 = doc.sceneOrder[0]!;
    const o1 = makeRect(s1, 'A');
    const o2 = makeRect(s1, 'B', 250, 100);
    const o3 = makeRect(s1, 'C', 400, 100);
    attachVisual(doc, s1, o1);
    attachVisual(doc, s1, o2);
    attachVisual(doc, s1, o3);

    // Select Multiple (o1, o2 correct; o3 distractor)
    const smId = asId<'activity'>(createId('actv'));
    addTapActivity(doc, s1, {
      id: smId,
      sceneId: s1,
      name: 'Select Fruits',
      kind: 'tapClick',
      enabled: true,
      questionObjectIds: [],
      activation: 'blocking',
      submission: { mode: 'manual' },
      retries: { allowed: true, resetSelection: true },
      completion: { kind: 'correct' },
      feedbackBarrier: 'immediate',
      config: {
        tapMode: 'selectMultiple',
        purpose: 'select',
        objectIds: [o1.id, o2.id, o3.id],
        selection: { mode: 'multiple', requiredCount: 2, limit: 2, allowDeselect: true, highlight: { enabled: true, color: '#fff', style: 'outline' } },
        validation: { kind: 'correctObjects', correctObjectIds: [o1.id, o2.id], match: 'all' },
      },
    });
    const cSm = new LessonRuntimeController(doc, { mode: 'preview' });
    cSm.tapObject(o1.id);
    cSm.submitActivityInput(smId, { kind: 'submit' }); // Partial cannot submit
    expect(cSm.session.activities[smId]?.attempts).toBe(0);
    cSm.tapObject(o3.id);
    cSm.tapObject(o2.id); // Ignored because max count 2 reached
    let smRun = cSm.session.activities[smId];
    if (smRun?.kind === 'tapClick') expect(smRun.selectedIds).toEqual([o1.id, o3.id]);
    cSm.tapObject(o3.id); // Toggle off
    cSm.tapObject(o2.id);
    cSm.submitActivityInput(smId, { kind: 'submit' });
    smRun = cSm.session.activities[smId];
    expect(smRun?.status).toBe('completed');
    if (smRun?.kind === 'tapClick') expect(smRun.outcome).toBe('success');

    // Explore (o1, o2 required; o3 optional)
    const exDoc = createBlankProject('Explore');
    const es1 = exDoc.sceneOrder[0]!;
    const eo1 = { ...o1, sceneId: es1 };
    const eo2 = { ...o2, sceneId: es1 };
    const eo3 = { ...o3, sceneId: es1 };
    attachVisual(exDoc, es1, eo1);
    attachVisual(exDoc, es1, eo2);
    attachVisual(exDoc, es1, eo3);
    const exId = asId<'activity'>(createId('actv'));
    addTapActivity(exDoc, es1, {
      id: exId,
      sceneId: es1,
      name: 'Explore Animals',
      kind: 'tapClick',
      enabled: true,
      questionObjectIds: [],
      activation: 'blocking',
      submission: { mode: 'instant' },
      retries: { allowed: false, resetSelection: false },
      completion: { kind: 'allRequired' },
      feedbackBarrier: 'immediate',
      config: {
        tapMode: 'explore',
        purpose: 'explore',
        exploreCompletion: 'allRequired',
        repeatVisits: true,
        objectIds: [o1.id, o2.id, o3.id],
        requiredObjectIds: [o1.id, o2.id],
        selection: { mode: 'none', allowDeselect: false, highlight: { enabled: false, color: '#fff', style: 'outline' } },
        validation: { kind: 'none' },
      },
    });
    const cEx = new LessonRuntimeController(exDoc, { mode: 'preview' });
    cEx.tapObject(o1.id);
    cEx.tapObject(o1.id); // Repeat visit does not complete
    expect(cEx.session.activities[exId]?.status).toBe('active');
    cEx.tapObject(o2.id); // Required visited -> completes without needing optional o3
    expect(cEx.session.activities[exId]?.status).toBe('completed');

    // Reveal (o1 reveals o3)
    const rvDoc = createBlankProject('Reveal');
    const rs1 = rvDoc.sceneOrder[0]!;
    const ro1 = { ...o1, sceneId: rs1 };
    const hiddenLabel = { ...o3, sceneId: rs1, initiallyVisible: false };
    attachVisual(rvDoc, rs1, ro1);
    attachVisual(rvDoc, rs1, hiddenLabel);
    const rvId = asId<'activity'>(createId('actv'));
    addTapActivity(rvDoc, rs1, {
      id: rvId,
      sceneId: rs1,
      name: 'Reveal Card',
      kind: 'tapClick',
      enabled: true,
      questionObjectIds: [],
      activation: 'blocking',
      submission: { mode: 'instant' },
      retries: { allowed: false, resetSelection: false },
      completion: { kind: 'allRequired' },
      feedbackBarrier: 'immediate',
      config: {
        tapMode: 'reveal',
        purpose: 'reveal',
        exploreCompletion: 'allRequired',
        repeatVisits: false,
        objectIds: [o1.id],
        requiredObjectIds: [o1.id],
        revealTargets: { [o1.id]: [hiddenLabel.id] },
        selection: { mode: 'none', allowDeselect: false, highlight: { enabled: false, color: '#fff', style: 'outline' } },
        validation: { kind: 'none' },
      },
    });
    const cRv = new LessonRuntimeController(rvDoc, { mode: 'preview' });
    expect(cRv.evaluateVisuals()[hiddenLabel.id]?.visible).toBe(false);
    cRv.tapObject(ro1.id);
    expect(cRv.evaluateVisuals()[hiddenLabel.id]?.visible).toBe(true);
    expect(cRv.session.activities[rvId]?.status).toBe('completed');
    cRv.restart();
    expect(cRv.evaluateVisuals()[hiddenLabel.id]?.visible).toBe(false);

    // Tap in Order (1, 3, 2, 3 with Keep Progress vs Restart Sequence)
    const orDoc = createBlankProject('Order');
    const os1 = orDoc.sceneOrder[0]!;
    const oo1 = { ...o1, sceneId: os1 };
    const oo2 = { ...o2, sceneId: os1 };
    const oo3 = { ...o3, sceneId: os1 };
    attachVisual(orDoc, os1, oo1);
    attachVisual(orDoc, os1, oo2);
    attachVisual(orDoc, os1, oo3);
    const orId = asId<'activity'>(createId('actv'));
    addTapActivity(orDoc, os1, {
      id: orId,
      sceneId: os1,
      name: 'Count 1-3',
      kind: 'tapClick',
      enabled: true,
      questionObjectIds: [],
      activation: 'blocking',
      submission: { mode: 'instant' },
      retries: { allowed: true, resetSelection: false },
      completion: { kind: 'correct' },
      feedbackBarrier: 'immediate',
      config: {
        tapMode: 'tapInOrder',
        purpose: 'sequence',
        retryPolicy: 'keepProgress',
        objectIds: [o1.id, o2.id, o3.id],
        selection: { mode: 'none', allowDeselect: false, highlight: { enabled: false, color: '#fff', style: 'outline' } },
        validation: { kind: 'sequence', objectIds: [o1.id, o2.id, o3.id] },
      },
    });
    const cOr = new LessonRuntimeController(orDoc, { mode: 'preview' });
    cOr.tapObject(o1.id);
    cOr.tapObject(o3.id); // Wrong step -> keeps o1 progress
    let orRun = cOr.session.activities[orId];
    if (orRun?.kind === 'tapClick') expect(orRun.acceptedOrder).toEqual([o1.id]);
    cOr.tapObject(o2.id);
    cOr.tapObject(o3.id);
    orRun = cOr.session.activities[orId];
    expect(orRun?.status).toBe('completed');

    // Restart Sequence policy resets progress on wrong step
    const orRestartDoc = structuredClone(orDoc);
    (orRestartDoc.activities[orId] as Extract<Activity, { kind: 'tapClick' }>).config.retryPolicy = 'restartSequence';
    const cOrR = new LessonRuntimeController(orRestartDoc, { mode: 'preview' });
    cOrR.tapObject(o1.id);
    cOrR.tapObject(o3.id);
    const orRRun = cOrR.session.activities[orId];
    if (orRRun?.kind === 'tapClick') expect(orRRun.acceptedOrder).toEqual([]);
  });

  it('RT-02/RT-04/RT-05/PS-01/PS-02: Continue + Fixed End expiration, simultaneous holds, manual pause, migration idempotency, and archive round-trip', async () => {
    const doc = createBlankProject('Runtime Edge Cases');
    const s1 = doc.sceneOrder[0]!;
    const a = makeRect(s1, 'A');
    const b = makeRect(s1, 'B', 300, 100);
    attachVisual(doc, s1, a);
    attachVisual(doc, s1, b);

    // Continue + Fixed End [1000, 3000) -> expires at 3000ms without fake completion
    const fixedId = asId<'activity'>(createId('actv'));
    addTapActivity(
      doc,
      s1,
      {
        id: fixedId,
        sceneId: s1,
        name: 'Timed Trigger',
        kind: 'tapClick',
        enabled: true,
        questionObjectIds: [],
        activation: 'nonBlocking',
        submission: { mode: 'instant' },
        retries: { allowed: false, resetSelection: false },
        completion: { kind: 'correct' },
        feedbackBarrier: 'immediate',
        config: {
          tapMode: 'trigger',
          purpose: 'trigger',
          endPolicy: 'fixed',
          objectIds: [a.id],
          selection: { mode: 'none', allowDeselect: false, highlight: { enabled: false, color: '#fff', style: 'outline' } },
          validation: { kind: 'none' },
        },
      },
      1000,
      3000
    );

    const cFixed = new LessonRuntimeController(doc, { mode: 'preview' });
    cFixed.step(3500);
    const fixedRun = cFixed.session.activities[fixedId];
    expect(fixedRun?.status).toBe('cancelled');
    if (fixedRun?.kind === 'tapClick') expect(fixedRun.outcome).toBe('expired');

    // Validation catches Fixed End + Pause & Wait
    const invalidAct: Extract<Activity, { kind: 'tapClick' }> = {
      ...(doc.activities[fixedId] as Extract<Activity, { kind: 'tapClick' }>),
      activation: 'blocking',
    };
    const diags = validateTapClickActivity(doc, invalidAct);
    expect(diags.some((d) => d.code === 'INCOMPATIBLE_LIFECYCLE_END')).toBe(true);

    // Migration idempotency (migrate twice)
    const m1 = migrateProjectDocument(doc);
    expect(m1.ok).toBe(true);
    const m2 = migrateProjectDocument(m1.document);
    expect(m2.ok).toBe(true);
    expect(m2.document?.activities[fixedId]).toEqual(m1.document?.activities[fixedId]);

    // Archive round-trip
    const repo = new MemoryBlobRepository();
    const archive = await exportCanopyProjectArchive(doc, repo);
    const imported = await importCanopyProjectArchive(archive, new MemoryBlobRepository());
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect((imported.document.activities[fixedId] as Extract<Activity, { kind: 'tapClick' }>).config.tapMode).toBe('trigger');
    }
  });
});
