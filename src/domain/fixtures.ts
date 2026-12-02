import { asId, createId, nowIso } from './ids';
import {
  CURRENT_SCHEMA_VERSION,
  type ActionId,
  type ActivityId,
  type AnimationId,
  type ArtworkDocument,
  type ArtworkNode,
  type AssetId,
  type CharacterAnimation,
  type CharacterAsset,
  type CharacterPose,
  type ClipId,
  type NodeId,
  type ObjectId,
  type PoseId,
  type ProjectDocument,
  type ProjectId,
  type RuleId,
  type SceneId,
  type TrackId,
  type VariableId,
} from './models';

function defaultAppearance(fillColor: string, strokeColor?: string, strokeWidth = 0) {
  return {
    opacity: 1,
    fills: [{ id: 'fill_1', paint: { kind: 'solid' as const, color: fillColor, opacity: 1 }, enabled: true }],
    strokes: strokeColor
      ? [
          {
            id: 'stroke_1',
            paint: { kind: 'solid' as const, color: strokeColor, opacity: 1 },
            width: strokeWidth,
            cap: 'round' as const,
            join: 'round' as const,
            enabled: true,
          },
        ]
      : [],
    effects: [],
  };
}

function makeShapeNode(
  id: NodeId,
  name: string,
  x: number,
  y: number,
  w: number,
  h: number,
  geometry: ArtworkNode extends infer U ? (U extends { kind: 'shape'; geometry: infer G } ? G : never) : never,
  fill: string,
  stroke?: string,
  strokeWidth = 0,
  rotationDeg = 0
): ArtworkNode {
  return {
    id,
    name,
    kind: 'shape',
    transform: {
      position: { x, y },
      size: { width: w, height: h },
      rotationDeg,
      flipX: false,
      flipY: false,
      anchor: { x: 0.5, y: 0.5 },
    },
    appearance: defaultAppearance(fill, stroke, strokeWidth),
    visible: true,
    locked: false,
    geometry,
  };
}

function buildHenPoseArtwork(artworkId: string, poseKind: 'idle' | 'speak' | 'clap'): ArtworkDocument {
  const bodyId = asId<'artworkNode'>(`${artworkId}_body`);
  const wingId = asId<'artworkNode'>(`${artworkId}_wing`);
  const combId = asId<'artworkNode'>(`${artworkId}_comb`);
  const eyeId = asId<'artworkNode'>(`${artworkId}_eye`);
  const beakId = asId<'artworkNode'>(`${artworkId}_beak`);
  const beakLowerId = asId<'artworkNode'>(`${artworkId}_beak_lower`);

  const wingRotation = poseKind === 'clap' ? -38 : poseKind === 'speak' ? -10 : 0;
  const wingY = poseKind === 'clap' ? 235 : 270;

  const nodes: Record<string, ArtworkNode> = {
    [combId]: makeShapeNode(combId, 'Comb', 210, 82, 70, 52, { kind: 'ellipse' }, '#E84A5F', '#B32E40', 4),
    [bodyId]: makeShapeNode(bodyId, 'Body', 136, 120, 240, 260, { kind: 'ellipse' }, '#FFF3D6', '#D9B98A', 5),
    [wingId]: makeShapeNode(
      wingId,
      'Wing',
      175,
      wingY,
      125,
      86,
      { kind: 'ellipse' },
      '#F7D99C',
      '#D9B98A',
      4,
      wingRotation
    ),
    [eyeId]: makeShapeNode(eyeId, 'Eye', 295, 175, 24, 24, { kind: 'ellipse' }, '#242430'),
    [beakId]: makeShapeNode(
      beakId,
      'Beak',
      350,
      192,
      58,
      28,
      {
        kind: 'polygon',
        points: [
          { x: 0, y: 0 },
          { x: 58, y: 14 },
          { x: 0, y: 28 },
        ],
      },
      '#F59E0B',
      '#B45309',
      3
    ),
  };

  const rootNodeIds: NodeId[] = [combId, bodyId, wingId, eyeId, beakId];

  if (poseKind === 'speak') {
    nodes[beakLowerId] = makeShapeNode(
      beakLowerId,
      'Lower Beak',
      348,
      218,
      46,
      20,
      {
        kind: 'polygon',
        points: [
          { x: 0, y: 0 },
          { x: 46, y: 12 },
          { x: 0, y: 20 },
        ],
      },
      '#D97706',
      '#B45309',
      3,
      18
    );
    rootNodeIds.push(beakLowerId);
  }

  return {
    id: asId<'artwork'>(artworkId),
    name: `Hen (${poseKind})`,
    revision: 1,
    artboard: { width: 512, height: 512 },
    registration: { x: 0.5, y: 0.5 },
    rootNodeIds,
    nodes,
    documentColors: [
      { id: 'c1', name: 'Cream', color: '#FFF3D6' },
      { id: 'c2', name: 'Wing Gold', color: '#F7D99C' },
      { id: 'c3', name: 'Comb Red', color: '#E84A5F' },
      { id: 'c4', name: 'Beak Amber', color: '#F59E0B' },
    ],
  };
}

function buildAppleArtwork(artworkId: string): ArtworkDocument {
  const leafId = asId<'artworkNode'>(`${artworkId}_leaf`);
  const stemId = asId<'artworkNode'>(`${artworkId}_stem`);
  const bodyId = asId<'artworkNode'>(`${artworkId}_body`);
  const shineId = asId<'artworkNode'>(`${artworkId}_shine`);

  return {
    id: asId<'artwork'>(artworkId),
    name: 'Apple',
    revision: 1,
    artboard: { width: 256, height: 256 },
    registration: { x: 0.5, y: 0.5 },
    rootNodeIds: [stemId, leafId, bodyId, shineId],
    nodes: {
      [stemId]: makeShapeNode(stemId, 'Stem', 120, 24, 16, 48, { kind: 'rectangle', radius: 6 }, '#784A2A'),
      [leafId]: makeShapeNode(leafId, 'Leaf', 136, 30, 52, 28, { kind: 'ellipse' }, '#4ADE80', '#16A34A', 3, -24),
      [bodyId]: makeShapeNode(bodyId, 'Apple Body', 38, 62, 180, 172, { kind: 'ellipse' }, '#EF4444', '#B91C1C', 5),
      [shineId]: makeShapeNode(shineId, 'Highlight', 72, 92, 34, 54, { kind: 'ellipse' }, '#FCA5A5', undefined, 0, -18),
    },
    documentColors: [
      { id: 'c1', name: 'Apple Red', color: '#EF4444' },
      { id: 'c2', name: 'Leaf Green', color: '#4ADE80' },
    ],
  };
}

function buildBananaArtwork(artworkId: string): ArtworkDocument {
  const bodyId = asId<'artworkNode'>(`${artworkId}_body`);
  return {
    id: asId<'artwork'>(artworkId),
    name: 'Banana',
    revision: 1,
    artboard: { width: 256, height: 256 },
    registration: { x: 0.5, y: 0.5 },
    rootNodeIds: [bodyId],
    nodes: {
      [bodyId]: makeShapeNode(
        bodyId,
        'Banana Curve',
        36,
        66,
        184,
        118,
        {
          kind: 'path',
          fillRule: 'nonzero',
          segments: [
            { id: 's1', command: { kind: 'M', to: { x: 18, y: 110 } } },
            { id: 's2', command: { kind: 'Q', control: { x: 96, y: 158 }, to: { x: 176, y: 42 } } },
            { id: 's3', command: { kind: 'Q', control: { x: 110, y: 112 }, to: { x: 18, y: 110 } } },
            { id: 's4', command: { kind: 'Z' } },
          ],
        },
        '#FACC15',
        '#CA8A04',
        5
      ),
    },
    documentColors: [{ id: 'c1', name: 'Banana Yellow', color: '#FACC15' }],
  };
}

function buildGrapesArtwork(artworkId: string): ArtworkDocument {
  const stemId = asId<'artworkNode'>(`${artworkId}_stem`);
  const g1 = asId<'artworkNode'>(`${artworkId}_g1`);
  const g2 = asId<'artworkNode'>(`${artworkId}_g2`);
  const g3 = asId<'artworkNode'>(`${artworkId}_g3`);
  const g4 = asId<'artworkNode'>(`${artworkId}_g4`);
  const g5 = asId<'artworkNode'>(`${artworkId}_g5`);

  return {
    id: asId<'artwork'>(artworkId),
    name: 'Grapes',
    revision: 1,
    artboard: { width: 256, height: 256 },
    registration: { x: 0.5, y: 0.5 },
    rootNodeIds: [stemId, g1, g2, g3, g4, g5],
    nodes: {
      [stemId]: makeShapeNode(stemId, 'Stem', 120, 22, 16, 44, { kind: 'rectangle', radius: 6 }, '#15803D'),
      [g1]: makeShapeNode(g1, 'Grape 1', 72, 62, 56, 56, { kind: 'ellipse' }, '#9333EA', '#6B21A8', 4),
      [g2]: makeShapeNode(g2, 'Grape 2', 128, 62, 56, 56, { kind: 'ellipse' }, '#A855F7', '#6B21A8', 4),
      [g3]: makeShapeNode(g3, 'Grape 3', 84, 110, 56, 56, { kind: 'ellipse' }, '#A855F7', '#6B21A8', 4),
      [g4]: makeShapeNode(g4, 'Grape 4', 124, 110, 56, 56, { kind: 'ellipse' }, '#9333EA', '#6B21A8', 4),
      [g5]: makeShapeNode(g5, 'Grape 5', 102, 156, 56, 56, { kind: 'ellipse' }, '#7E22CE', '#581C87', 4),
    },
    documentColors: [{ id: 'c1', name: 'Grape Purple', color: '#9333EA' }],
  };
}

function buildFarmBackdropArtwork(artworkId: string): ArtworkDocument {
  const skyId = asId<'artworkNode'>(`${artworkId}_sky`);
  const sunId = asId<'artworkNode'>(`${artworkId}_sun`);
  const hillId = asId<'artworkNode'>(`${artworkId}_hill`);

  return {
    id: asId<'artwork'>(artworkId),
    name: 'Sunny Farm Backdrop',
    revision: 1,
    artboard: { width: 1920, height: 1080 },
    registration: { x: 0.5, y: 0.5 },
    rootNodeIds: [skyId, sunId, hillId],
    nodes: {
      [skyId]: makeShapeNode(skyId, 'Sky', 0, 0, 1920, 1080, { kind: 'rectangle', radius: 0 }, '#BAE6FD'),
      [sunId]: makeShapeNode(sunId, 'Sun', 1580, 90, 180, 180, { kind: 'ellipse' }, '#FDE047', '#FACC15', 8),
      [hillId]: makeShapeNode(hillId, 'Meadow', -120, 680, 2160, 540, { kind: 'ellipse' }, '#86EFAC', '#4ADE80', 6),
    },
    documentColors: [
      { id: 'c1', name: 'Sky Blue', color: '#BAE6FD' },
      { id: 'c2', name: 'Meadow Green', color: '#86EFAC' },
    ],
  };
}

// Stable IDs let lessons share the built-in library.
const henAssetId: AssetId = asId('asset_hen');
const henIdlePoseId: PoseId = asId('pose_hen_idle');
const henSpeakPoseId: PoseId = asId('pose_hen_speak');
const henClapPoseId: PoseId = asId('pose_hen_clap');
const henSpeakAnimId: AnimationId = asId('anim_hen_speak');
const henClapAnimId: AnimationId = asId('anim_hen_clap');

const appleAssetId: AssetId = asId('asset_apple');
const bananaAssetId: AssetId = asId('asset_banana');
const grapesAssetId: AssetId = asId('asset_grapes');
const farmBgAssetId: AssetId = asId('asset_farm_bg');


function createStudioLibrary(now: string): Pick<ProjectDocument, 'assets' | 'artworks' | 'poses' | 'animations'> {
  const henIdleArt = buildHenPoseArtwork('art_hen_idle', 'idle');
  const henSpeakArt = buildHenPoseArtwork('art_hen_speak', 'speak');
  const henClapArt = buildHenPoseArtwork('art_hen_clap', 'clap');
  const appleArt = buildAppleArtwork('art_apple');
  const bananaArt = buildBananaArtwork('art_banana');
  const grapesArt = buildGrapesArtwork('art_grapes');
  const farmBgArt = buildFarmBackdropArtwork('art_farm_bg');

  const henCharacter: CharacterAsset = {
    id: henAssetId,
    name: 'Ruby the Hen',
    origin: 'studio',
    tags: ['character', 'animal', 'farm'],
    createdAt: now,
    updatedAt: now,
    kind: 'character',
    originalArtworkId: henIdleArt.id,
    defaultPoseId: henIdlePoseId,
    poseIds: [henIdlePoseId, henSpeakPoseId, henClapPoseId],
    animationIds: [henSpeakAnimId, henClapAnimId],
  };

  const poses: Record<string, CharacterPose> = {
    [henIdlePoseId]: { id: henIdlePoseId, characterAssetId: henAssetId, name: 'Idle', artworkId: henIdleArt.id, origin: 'studio' },
    [henSpeakPoseId]: { id: henSpeakPoseId, characterAssetId: henAssetId, name: 'Speak', artworkId: henSpeakArt.id, origin: 'studio' },
    [henClapPoseId]: { id: henClapPoseId, characterAssetId: henAssetId, name: 'Clap', artworkId: henClapArt.id, origin: 'studio' },
  };

  const animations: Record<string, CharacterAnimation> = {
    [henSpeakAnimId]: { id: henSpeakAnimId, characterAssetId: henAssetId, name: 'Speak', origin: 'studio', sequence: [henIdlePoseId, henSpeakPoseId], speed: 'normal' },
    [henClapAnimId]: { id: henClapAnimId, characterAssetId: henAssetId, name: 'Clap', origin: 'studio', sequence: [henIdlePoseId, henClapPoseId], speed: 'fast' },
  };

  return {
    assets: {
      [henAssetId]: henCharacter,
      [appleAssetId]: { id: appleAssetId, name: 'Apple', origin: 'studio', tags: ['fruit'], createdAt: now, updatedAt: now, kind: 'artwork', role: 'object', artworkId: appleArt.id },
      [bananaAssetId]: { id: bananaAssetId, name: 'Banana', origin: 'studio', tags: ['fruit'], createdAt: now, updatedAt: now, kind: 'artwork', role: 'object', artworkId: bananaArt.id },
      [grapesAssetId]: { id: grapesAssetId, name: 'Grapes', origin: 'studio', tags: ['fruit'], createdAt: now, updatedAt: now, kind: 'artwork', role: 'object', artworkId: grapesArt.id },
      [farmBgAssetId]: { id: farmBgAssetId, name: 'Sunny Farm', origin: 'studio', tags: ['background', 'farm'], createdAt: now, updatedAt: now, kind: 'artwork', role: 'background', artworkId: farmBgArt.id },
    },
    artworks: {
      [henIdleArt.id]: henIdleArt,
      [henSpeakArt.id]: henSpeakArt,
      [henClapArt.id]: henClapArt,
      [appleArt.id]: appleArt,
      [bananaArt.id]: bananaArt,
      [grapesArt.id]: grapesArt,
      [farmBgArt.id]: farmBgArt,
    },
    poses,
    animations,
  };
}

export function createBlankProject(name = 'Untitled Lesson'): ProjectDocument {
  const now = nowIso();
  const projectId = createId<'project'>('proj');
  const sceneId = createId<'scene'>('scene');
  const v1 = createId<'track'>('trk');
  const i1 = createId<'track'>('trk');
  const a1 = createId<'track'>('trk');

  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    id: projectId,
    revision: 1,
    name,
    createdAt: now,
    updatedAt: now,
    settings: {
      canvas: { width: 1920, height: 1080 },
      frameRate: { numerator: 30, denominator: 1 },
      language: 'en-IN',
      titleSafeGuides: false,
    },
    sceneOrder: [sceneId],
    scenes: {
      [sceneId]: {
        id: sceneId,
        name: 'Scene 01',
        background: { kind: 'solid', color: '#F8FAFC' },
        duration: { mode: 'auto' },
        trackOrder: [v1, i1, a1],
        scheduledActionOrder: [],
        markers: [],
      },
    },
    ...createStudioLibrary(now),
    objects: {},
    tracks: {
      [v1]: { id: v1, sceneId, name: 'V1', kind: 'visual', clipOrder: [], editorLocked: false, editorHidden: false, enabled: true },
      [i1]: { id: i1, sceneId, name: 'I1', kind: 'interactive', clipOrder: [], editorLocked: false, editorHidden: false, enabled: true },
      [a1]: { id: a1, sceneId, name: 'A1', kind: 'audio', clipOrder: [], editorLocked: false, editorHidden: false, enabled: true, audio: { muted: false, solo: false } },
    },
    clips: {},
    activities: {},
    actions: {},
    rules: {},
    variables: {},
    lists: {},
    timers: {},
    mappingLayouts: {},
  };
}

export function createNumberWorkshopProject(): ProjectDocument {
  const now = nowIso();
  const projectId: ProjectId = asId('proj_number_workshop');
  const scene1Id: SceneId = asId('scene_find_apple');
  const scene2Id: SceneId = asId('scene_celebration');

  // Tracks for Scene 1
  const s1V1: TrackId = asId('trk_s1_v1');
  const s1V2: TrackId = asId('trk_s1_v2');
  const s1I1: TrackId = asId('trk_s1_i1');
  const s1A1: TrackId = asId('trk_s1_a1');

  // Tracks for Scene 2
  const s2V1: TrackId = asId('trk_s2_v1');
  const s2I1: TrackId = asId('trk_s2_i1');
  const s2A1: TrackId = asId('trk_s2_a1');

  // Scene 1 Objects
  const objHenId: ObjectId = asId('obj_hen');
  const objAppleId: ObjectId = asId('obj_apple');
  const objBananaId: ObjectId = asId('obj_banana');
  const objGrapesId: ObjectId = asId('obj_grapes');
  const objPromptId: ObjectId = asId('obj_prompt');
  const objScoreDisplayId: ObjectId = asId('obj_score_display');
  const objFeedbackTextId: ObjectId = asId('obj_feedback_text');

  // Scene 2 Objects
  const objCongratsTextId: ObjectId = asId('obj_congrats_text');
  const objS2ScoreId: ObjectId = asId('obj_s2_score');

  // Clips
  const clipHenId: ClipId = asId('clip_hen');
  const clipPromptId: ClipId = asId('clip_prompt');
  const clipScoreId: ClipId = asId('clip_score');
  const clipFeedbackId: ClipId = asId('clip_feedback');
  const clipAppleId: ClipId = asId('clip_apple');
  const clipBananaId: ClipId = asId('clip_banana');
  const clipGrapesId: ClipId = asId('clip_grapes');
  const clipTapActId: ClipId = asId('clip_tap_act');

  const clipS2CongratsId: ClipId = asId('clip_s2_congrats');
  const clipS2ScoreId: ClipId = asId('clip_s2_score');

  // Variables & Activities & Actions & Rules
  const varScoreId: VariableId = asId('var_score');
  const actTapAppleId: ActivityId = asId('act_tap_apple');

  const actHenMoveId: ActionId = asId('actn_hen_move');
  const actHenSpeakId: ActionId = asId('actn_hen_speak');
  const actScorePlus10Id: ActionId = asId('actn_score_plus_10');
  const actHighlightAppleId: ActionId = asId('actn_highlight_apple');
  const actHenClapId: ActionId = asId('actn_hen_clap');
  const actCorrectTextId: ActionId = asId('actn_correct_text');
  const actIncorrectShakeId: ActionId = asId('actn_incorrect_shake');
  const actIncorrectTextId: ActionId = asId('actn_incorrect_text');

  const ruleCorrectId: RuleId = asId('rule_correct');
  const ruleIncorrectId: RuleId = asId('rule_incorrect');

  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    id: projectId,
    revision: 1,
    name: 'The Number Workshop',
    createdAt: now,
    updatedAt: now,
    settings: {
      canvas: { width: 1920, height: 1080 },
      frameRate: { numerator: 30, denominator: 1 },
      language: 'en-IN',
      titleSafeGuides: false,
    },
    sceneOrder: [scene1Id, scene2Id],
    scenes: {
      [scene1Id]: {
        id: scene1Id,
        name: 'Find the Apple',
        background: { kind: 'asset', assetId: farmBgAssetId, fit: 'fill' },
        duration: { mode: 'fixed', endMs: 10000 },
        trackOrder: [s1V1, s1V2, s1I1, s1A1],
        scheduledActionOrder: [actHenMoveId, actHenSpeakId],
        markers: [{ id: asId('mkr_1'), timeMs: 6000, label: 'Question' }],
        nextSceneId: scene2Id,
      },
      [scene2Id]: {
        id: scene2Id,
        name: 'Great Job!',
        background: { kind: 'solid', color: '#FEF3C7' },
        duration: { mode: 'fixed', endMs: 4000 },
        trackOrder: [s2V1, s2I1, s2A1],
        scheduledActionOrder: [],
        markers: [],
      },
    },
    ...createStudioLibrary(now),
    objects: {
      [objHenId]: {
        id: objHenId,
        sceneId: scene1Id,
        name: 'Ruby Hen',
        kind: 'character',
        assetId: henAssetId,
        transform: { position: { x: 180, y: 480 }, size: { width: 320, height: 320 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      },
      [objPromptId]: {
        id: objPromptId,
        sceneId: scene1Id,
        name: 'Question Prompt',
        kind: 'text',
        text: 'Tap the Apple! (ஆப்பிளைத் தட்டுங்கள்)',
        style: { fontFamily: 'Inter', fontSize: 48, fontWeight: 700, italic: false, underline: false, lineHeight: 1.25, letterSpacing: 0, align: 'center', direction: 'auto' },
        appearance: defaultAppearance('#1E293B'),
        transform: { position: { x: 460, y: 80 }, size: { width: 1000, height: 100 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      },
      [objScoreDisplayId]: {
        id: objScoreDisplayId,
        sceneId: scene1Id,
        name: 'Score Display',
        kind: 'dataDisplay',
        binding: { kind: 'variable', variableId: varScoreId },
        format: { kind: 'score', prefix: 'Score: ' },
        style: { fontFamily: 'Inter', fontSize: 38, fontWeight: 700, italic: false, underline: false, lineHeight: 1.2, letterSpacing: 0, align: 'right', direction: 'ltr' },
        appearance: defaultAppearance('#312E81'),
        transform: { position: { x: 1580, y: 44 }, size: { width: 280, height: 64 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      },
      [objFeedbackTextId]: {
        id: objFeedbackTextId,
        sceneId: scene1Id,
        name: 'Feedback Banner',
        kind: 'text',
        text: '',
        style: { fontFamily: 'Inter', fontSize: 40, fontWeight: 700, italic: false, underline: false, lineHeight: 1.2, letterSpacing: 0, align: 'center', direction: 'auto' },
        appearance: defaultAppearance('#047857'),
        transform: { position: { x: 560, y: 880 }, size: { width: 800, height: 80 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      },
      [objAppleId]: {
        id: objAppleId,
        sceneId: scene1Id,
        name: 'Apple',
        kind: 'artwork',
        assetId: appleAssetId,
        transform: { position: { x: 640, y: 520 }, size: { width: 220, height: 220 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      },
      [objBananaId]: {
        id: objBananaId,
        sceneId: scene1Id,
        name: 'Banana',
        kind: 'artwork',
        assetId: bananaAssetId,
        transform: { position: { x: 1020, y: 520 }, size: { width: 220, height: 220 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      },
      [objGrapesId]: {
        id: objGrapesId,
        sceneId: scene1Id,
        name: 'Grapes',
        kind: 'artwork',
        assetId: grapesAssetId,
        transform: { position: { x: 1400, y: 520 }, size: { width: 220, height: 220 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      },
      [objCongratsTextId]: {
        id: objCongratsTextId,
        sceneId: scene2Id,
        name: 'Congratulations',
        kind: 'text',
        text: 'Well done! You found the Apple!',
        style: { fontFamily: 'Inter', fontSize: 64, fontWeight: 700, italic: false, underline: false, lineHeight: 1.25, letterSpacing: 0, align: 'center', direction: 'ltr' },
        appearance: defaultAppearance('#92400E'),
        transform: { position: { x: 360, y: 400 }, size: { width: 1200, height: 120 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      },
      [objS2ScoreId]: {
        id: objS2ScoreId,
        sceneId: scene2Id,
        name: 'Final Score',
        kind: 'dataDisplay',
        binding: { kind: 'variable', variableId: varScoreId },
        format: { kind: 'score', prefix: 'Final Score: ' },
        style: { fontFamily: 'Inter', fontSize: 48, fontWeight: 700, italic: false, underline: false, lineHeight: 1.2, letterSpacing: 0, align: 'center', direction: 'ltr' },
        appearance: defaultAppearance('#1E293B'),
        transform: { position: { x: 660, y: 560 }, size: { width: 600, height: 80 }, rotationDeg: 0, flipX: false, flipY: false, anchor: { x: 0.5, y: 0.5 } },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      },
    },
    tracks: {
      [s1V1]: { id: s1V1, sceneId: scene1Id, name: 'V1', kind: 'visual', clipOrder: [clipHenId, clipPromptId, clipScoreId, clipFeedbackId], editorLocked: false, editorHidden: false, enabled: true },
      [s1V2]: { id: s1V2, sceneId: scene1Id, name: 'V2', kind: 'visual', clipOrder: [clipAppleId, clipBananaId, clipGrapesId], editorLocked: false, editorHidden: false, enabled: true },
      [s1I1]: { id: s1I1, sceneId: scene1Id, name: 'I1', kind: 'interactive', clipOrder: [clipTapActId], editorLocked: false, editorHidden: false, enabled: true },
      [s1A1]: { id: s1A1, sceneId: scene1Id, name: 'A1', kind: 'audio', clipOrder: [], editorLocked: false, editorHidden: false, enabled: true, audio: { muted: false, solo: false } },
      [s2V1]: { id: s2V1, sceneId: scene2Id, name: 'V1', kind: 'visual', clipOrder: [clipS2CongratsId, clipS2ScoreId], editorLocked: false, editorHidden: false, enabled: true },
      [s2I1]: { id: s2I1, sceneId: scene2Id, name: 'I1', kind: 'interactive', clipOrder: [], editorLocked: false, editorHidden: false, enabled: true },
      [s2A1]: { id: s2A1, sceneId: scene2Id, name: 'A1', kind: 'audio', clipOrder: [], editorLocked: false, editorHidden: false, enabled: true, audio: { muted: false, solo: false } },
    },
    clips: {
      [clipHenId]: { id: clipHenId, trackId: s1V1, kind: 'visual', objectId: objHenId, range: { startMs: 0, endMs: 10000 } },
      [clipPromptId]: { id: clipPromptId, trackId: s1V1, kind: 'visual', objectId: objPromptId, range: { startMs: 0, endMs: 10000 } },
      [clipScoreId]: { id: clipScoreId, trackId: s1V1, kind: 'visual', objectId: objScoreDisplayId, range: { startMs: 0, endMs: 10000 } },
      [clipFeedbackId]: { id: clipFeedbackId, trackId: s1V1, kind: 'visual', objectId: objFeedbackTextId, range: { startMs: 0, endMs: 10000 } },
      [clipAppleId]: { id: clipAppleId, trackId: s1V2, kind: 'visual', objectId: objAppleId, range: { startMs: 3000, endMs: 10000 } },
      [clipBananaId]: { id: clipBananaId, trackId: s1V2, kind: 'visual', objectId: objBananaId, range: { startMs: 3000, endMs: 10000 } },
      [clipGrapesId]: { id: clipGrapesId, trackId: s1V2, kind: 'visual', objectId: objGrapesId, range: { startMs: 3000, endMs: 10000 } },
      [clipTapActId]: { id: clipTapActId, trackId: s1I1, kind: 'interactive', activityId: actTapAppleId, range: { startMs: 6000, endMs: 6033 } },
      [clipS2CongratsId]: { id: clipS2CongratsId, trackId: s2V1, kind: 'visual', objectId: objCongratsTextId, range: { startMs: 0, endMs: 4000 } },
      [clipS2ScoreId]: { id: clipS2ScoreId, trackId: s2V1, kind: 'visual', objectId: objS2ScoreId, range: { startMs: 0, endMs: 4000 } },
    },
    activities: {
      [actTapAppleId]: {
        id: actTapAppleId,
        sceneId: scene1Id,
        name: 'Tap the Apple',
        enabled: true,
        templateId: 'selectOne',
        questionObjectIds: [objPromptId],
        activation: 'blocking',
        submission: { mode: 'instant' },
        retries: { allowed: true, maximumAttempts: 5, resetSelection: true },
        completion: { kind: 'correct' },
        feedbackBarrier: 'afterBlockingActions',
        kind: 'tapClick',
        config: {
          objectIds: [objAppleId, objBananaId, objGrapesId],
          selection: {
            mode: 'single',
            allowDeselect: false,
            highlight: { enabled: true, color: '#8B7CF6', style: 'outline' },
          },
          validation: {
            kind: 'correctObjects',
            correctObjectIds: [objAppleId],
            match: 'any',
          },
          purpose: 'select',
        },
      },
    },
    actions: {
      [actHenMoveId]: {
        id: actHenMoveId,
        sceneId: scene1Id,
        name: 'Hen Enters',
        enabled: true,
        target: { kind: 'object', objectId: objHenId },
        schedule: { kind: 'objectTime', ownerObjectId: objHenId, timing: { kind: 'range', range: { startMs: 0, endMs: 2500 }, easing: 'easeOut' } },
        channelTracks: [],
        endBehavior: 'hold',
        category: 'motion',
        spec: { type: 'move', destination: { kind: 'point', position: { x: 240, y: 480 } }, animationId: henSpeakAnimId, facing: 'fixed' },
      },
      [actHenSpeakId]: {
        id: actHenSpeakId,
        sceneId: scene1Id,
        name: 'Hen Speaks Intro',
        enabled: true,
        target: { kind: 'object', objectId: objHenId },
        schedule: { kind: 'objectTime', ownerObjectId: objHenId, timing: { kind: 'range', range: { startMs: 2500, endMs: 5500 }, easing: 'linear' } },
        channelTracks: [],
        endBehavior: 'restore',
        category: 'character',
        spec: { type: 'playAnimation', animationId: henSpeakAnimId },
      },
      [actScorePlus10Id]: {
        id: actScorePlus10Id,
        sceneId: scene1Id,
        name: 'Score +10',
        enabled: true,
        target: { kind: 'none' },
        schedule: { kind: 'event', delayMs: 0, timing: { kind: 'instant', atMs: 0 } },
        channelTracks: [],
        endBehavior: 'hold',
        category: 'data',
        spec: { type: 'modifyVariable', variableId: varScoreId, op: 'increase', value: { kind: 'literal', value: 10 } },
      },
      [actHighlightAppleId]: {
        id: actHighlightAppleId,
        sceneId: scene1Id,
        name: 'Highlight Apple',
        enabled: true,
        target: { kind: 'object', objectId: objAppleId },
        schedule: { kind: 'event', delayMs: 0, timing: { kind: 'range', range: { startMs: 0, endMs: 1200 }, easing: 'easeOut' } },
        channelTracks: [],
        endBehavior: 'restore',
        category: 'appearance',
        spec: { type: 'highlight', style: 'glow', color: '#56B89D', intensity: 0.9, width: 8 },
      },
      [actHenClapId]: {
        id: actHenClapId,
        sceneId: scene1Id,
        name: 'Hen Claps',
        enabled: true,
        target: { kind: 'object', objectId: objHenId },
        schedule: { kind: 'event', delayMs: 0, timing: { kind: 'range', range: { startMs: 0, endMs: 1200 }, easing: 'linear' } },
        channelTracks: [],
        endBehavior: 'restore',
        category: 'character',
        spec: { type: 'playAnimation', animationId: henClapAnimId },
      },
      [actCorrectTextId]: {
        id: actCorrectTextId,
        sceneId: scene1Id,
        name: 'Show Correct Message',
        enabled: true,
        target: { kind: 'object', objectId: objFeedbackTextId },
        schedule: { kind: 'event', delayMs: 0, timing: { kind: 'range', range: { startMs: 0, endMs: 1400 }, easing: 'linear' } },
        channelTracks: [],
        endBehavior: 'hold',
        category: 'appearance',
        spec: { type: 'changeText', text: 'Great job! +10 points!', transition: { kind: 'instant' } },
      },
      [actIncorrectShakeId]: {
        id: actIncorrectShakeId,
        sceneId: scene1Id,
        name: 'Shake Wrong Fruit',
        enabled: true,
        target: { kind: 'eventObject' },
        schedule: { kind: 'event', delayMs: 0, timing: { kind: 'range', range: { startMs: 0, endMs: 600 }, easing: 'linear' } },
        channelTracks: [],
        endBehavior: 'restore',
        category: 'motion',
        spec: { type: 'shake', axis: 'horizontal', distance: 18, speed: 'fast' },
      },
      [actIncorrectTextId]: {
        id: actIncorrectTextId,
        sceneId: scene1Id,
        name: 'Show Try Again',
        enabled: true,
        target: { kind: 'object', objectId: objFeedbackTextId },
        schedule: { kind: 'event', delayMs: 0, timing: { kind: 'range', range: { startMs: 0, endMs: 900 }, easing: 'linear' } },
        channelTracks: [],
        endBehavior: 'restore',
        category: 'appearance',
        spec: { type: 'changeText', text: 'Oops! Try finding the red apple.', transition: { kind: 'instant' } },
      },
    },
    rules: {
      [ruleCorrectId]: {
        id: ruleCorrectId,
        sceneId: scene1Id,
        name: 'On Correct Apple',
        enabled: true,
        trigger: { kind: 'validationResult', activityId: actTapAppleId, result: 'correct' },
        then: [
          {
            id: 'grp_correct',
            mode: 'parallel',
            actionIds: [actScorePlus10Id, actHighlightAppleId, actHenClapId, actCorrectTextId],
            wait: 'all',
          },
        ],
        otherwise: [],
        priority: 10,
        execution: 'oncePerActivation',
      },
      [ruleIncorrectId]: {
        id: ruleIncorrectId,
        sceneId: scene1Id,
        name: 'On Wrong Fruit',
        enabled: true,
        trigger: { kind: 'validationResult', activityId: actTapAppleId, result: 'incorrect' },
        then: [
          {
            id: 'grp_incorrect',
            mode: 'parallel',
            actionIds: [actIncorrectShakeId, actIncorrectTextId],
            wait: 'all',
          },
        ],
        otherwise: [],
        priority: 10,
        execution: 'everyEvent',
      },
    },
    variables: {
      [varScoreId]: {
        id: varScoreId,
        name: 'Score',
        scope: { kind: 'project' },
        reset: 'session',
        valueType: 'number',
        initial: 0,
        min: 0,
      },
    },
    lists: {},
    timers: {},
    mappingLayouts: {},
  };
}
