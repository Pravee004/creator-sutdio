import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Copy,
  Eye,
  EyeOff,
  Film,
  FlipHorizontal2,
  FlipVertical2,
  Italic,
  Minus,
  MoreHorizontal,
  MoveHorizontal,
  MoveRight,
  MoveVertical,
  Play,
  Plus,
  RotateCcw,
  Square,
  Underline,
  Upload,
} from 'lucide-react';
import { createId } from '../../../domain/ids';
import type {
  Action,
  ActionId,
  AnimationId,
  CharacterAnimation,
  NewEffectKind,
  PoseId,
  ProjectDocument,
  SceneId,
  SceneObject,
  Stroke,
  TextStyle,
  VisualEffect,
} from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { assignAnimation } from '../../../application/assignAnimation';
import { createDefaultStyleSpec, type PresetDefinition } from '../../../engines/animationRegistry';
import {
  EFFECT_LABELS,
  buildEffectsPatch,
  createDefaultEffect,
  getObjectEffects,
} from '../../../engines/effectRegistry';
import { evaluatePoseSequenceFrame, evaluateSceneVisualState } from '../../../engines/actions';
import { getObjectClip, getObjectLocalActions } from '../../../engines/timeline';
import { PropertySection } from '../../../components/ui/PropertySection';
import { NumericScrubInput } from '../../../components/ui/NumericScrubInput';
import { KeyframeButton } from '../../../components/ui/KeyframeButton';
import { RatioLockButton } from '../../../components/ui/RatioLockButton';
import { PropertyPopover } from '../../../components/ui/PropertyPopover';
import { ColorPicker } from '../../../components/ui/ColorPicker';
import { SegmentedControl } from '../../../components/ui/SegmentedControl';
import { actionPresets } from './ActionShelf';
import { AnimationPickerPopover } from './AnimationPickerPopover';
import { StyleEditorPopover } from './StyleEditorPopover';
import { EffectPickerPopover } from './EffectPickerPopover';
import { EffectEditorPopover } from './EffectEditorPopover';
import {
  commitEffectInstanceUpdate,
  getEffectInstanceKeyframeContext,
  toggleEffectInstanceKeyframe,
} from './effectKeyframeAdapter';
import {
  commitPropertyValue,
  commitTransformProperties,
  getPropertyKeyframeContext,
  togglePropertyKeyframe,
} from './propertyKeyframeAdapter';
import { PoseSequenceEditor } from './PoseSequenceEditor';
import { resolveObjectCapabilities } from './objectCapabilities';
import {
  BUTTON_STYLE_PRESETS,
  resetButtonStyleConfig,
  resolveButtonVisualStyle,
} from '../../../domain/buttonStyles';
import { MediaRepository } from '../../../components/render/useMediaSource';
import { PoseThumbnail } from '../../../components/render/PoseThumbnail';
import { getAssetPoses, isPoseCapableAsset, uploadPoseFilesToAsset } from './poseUpload';
import { preloadAnimationPoses } from '../../../components/render/poseArtworkResolver';
import type { BlobRepository } from '../../../ports/storage';
import {
  commitOpacityValue,
  commitPoseSelection,
  getOpacityKeyframeContext,
  getPoseKeyframeContext,
  toggleOpacityKeyframe,
  togglePoseKeyframe,
} from './keyframeAdapter';
import './ObjectInspector.scss';

export interface ObjectInspectorProps {
  doc: ProjectDocument;
  sceneId: SceneId;
  objects: SceneObject[];
}

const SIZE_PRESETS: { label: string; size: number }[] = [
  { label: 'XS · 96 × 96', size: 96 },
  { label: 'S · 160 × 160', size: 160 },
  { label: 'M · 240 × 240', size: 240 },
  { label: 'L · 360 × 360', size: 360 },
  { label: 'XL · 520 × 520', size: 520 },
];

const FONT_FAMILIES = ['Inter', 'system-ui', 'Georgia', 'ui-monospace'];

const FONT_WEIGHTS = [
  { value: 400, label: 'Regular' },
  { value: 500, label: 'Medium' },
  { value: 600, label: 'Semibold' },
  { value: 700, label: 'Bold' },
];

function commonNumber(
  objects: readonly SceneObject[],
  getter: (o: SceneObject) => number
): number | 'mixed' {
  if (objects.length === 0) return 'mixed';
  const first = getter(objects[0]!);
  for (let i = 1; i < objects.length; i++) {
    if (Math.abs(getter(objects[i]!) - first) > 0.001) return 'mixed';
  }
  return first;
}

function commonBoolean(
  objects: readonly SceneObject[],
  getter: (o: SceneObject) => boolean
): boolean | 'mixed' {
  if (objects.length === 0) return 'mixed';
  const first = getter(objects[0]!);
  for (let i = 1; i < objects.length; i++) {
    if (getter(objects[i]!) !== first) return 'mixed';
  }
  return first;
}

function roundTo(val: number, decimals = 1): number {
  const factor = 10 ** decimals;
  return Math.round(val * factor) / factor;
}

export const ObjectInspector: React.FC<ObjectInspectorProps> = ({
  doc,
  sceneId,
  objects,
}) => {
  const dispatch = useProjectStore((s) => s.dispatch);
  const playheadMs = useEditorStore((s) => s.playheadMs);
  const autoKeyframe = useEditorStore((s) => s.autoKeyframe);
  const selectAction = useEditorStore((s) => s.selectAction);
  const openObjectTimeline = useEditorStore((s) => s.openObjectTimeline);
  const setTransientTransform = useEditorStore((s) => s.setTransientTransform);
  const clearTransientTransforms = useEditorStore((s) => s.clearTransientTransforms);
  const transientTransforms = useEditorStore((s) => s.transientTransforms);
  const setHoverPreview = useEditorStore((s) => s.setHoverPreview);
  const manualPoseInspection = useEditorStore((s) => s.manualPoseInspection);
  const setManualPoseInspection = useEditorStore((s) => s.setManualPoseInspection);
  const inlineTextDraft = useEditorStore((s) => s.inlineTextDraft);

  const scaleLinked = useEditorStore((s) => s.scaleLinked);
  const setScaleLinked = useEditorStore((s) => s.setScaleLinked);
  const dimLinked = useEditorStore((s) => s.dimLinked);
  const setDimLinked = useEditorStore((s) => s.setDimLinked);

  const [layoutMenuOpen, setLayoutMenuOpen] = useState(false);
  const layoutMenuAnchorRef = useRef<HTMLButtonElement>(null);

  const [fillPopoverOpen, setFillPopoverOpen] = useState(false);
  const fillAnchorRef = useRef<HTMLButtonElement>(null);

  const [strokePopoverOpen, setStrokePopoverOpen] = useState(false);
  const strokeAnchorRef = useRef<HTMLButtonElement>(null);

  const [animMenuOpen, setAnimMenuOpen] = useState(false);
  const animAnchorRef = useRef<HTMLButtonElement>(null);
  const [editingStyleActionId, setEditingStyleActionId] = useState<ActionId | null>(null);
  const [styleAnchorEl, setStyleAnchorEl] = useState<HTMLElement | null>(null);
  const [animError, setAnimError] = useState<string | null>(null);

  const [effectPickerOpen, setEffectPickerOpen] = useState(false);
  const effectPickerAnchorRef = useRef<HTMLButtonElement>(null);
  const [editingEffectId, setEditingEffectId] = useState<string | null>(null);
  const [effectEditorAnchorEl, setEffectEditorAnchorEl] = useState<HTMLElement | null>(null);

  const [creatingAnim, setCreatingAnim] = useState(false);
  const [editingAnimation, setEditingAnimation] = useState<CharacterAnimation['id'] | null>(null);
  const [previewingAnimId, setPreviewingAnimId] = useState<AnimationId | null>(null);
  const createAnimAnchorRef = useRef<HTMLButtonElement>(null);
  const poseUploadInputRef = useRef<HTMLInputElement>(null);
  const [poseStatus, setPoseStatus] = useState<string | null>(null);
  const [poseMenuId, setPoseMenuId] = useState<PoseId | null>(null);
  const [poseMenuAnchorEl, setPoseMenuAnchorEl] = useState<HTMLElement | null>(null);
  const [renamingPoseId, setRenamingPoseId] = useState<PoseId | null>(null);
  const [poseRenameDraft, setPoseRenameDraft] = useState('');
  const [aligningPoseId, setAligningPoseId] = useState<PoseId | null>(null);
  const [deletingPoseId, setDeletingPoseId] = useState<PoseId | null>(null);
  const [replacementPoseId, setReplacementPoseId] = useState<string>('');
  const mediaRepo = useContext(MediaRepository);

  const primary = objects[0];
  const caps = useMemo(() => resolveObjectCapabilities(objects, doc), [objects, doc]);

  useEffect(() => {
    if (!previewingAnimId || !primary || caps.isMulti) return;
    const anim = doc.animations[previewingAnimId];
    if (!anim || anim.sequence.length < 2) {
      setPreviewingAnimId(null);
      return;
    }
    const repo = mediaRepo && 'get' in mediaRepo ? mediaRepo : null;
    preloadAnimationPoses(doc, anim, repo);
    const baseEval = evaluateSceneVisualState(doc, sceneId, playheadMs)[primary.id];
    if (!baseEval) return;

    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const poseId = evaluatePoseSequenceFrame(anim, now - start);
      if (poseId) {
        setHoverPreview({
          objectId: primary.id,
          evaluated: { ...baseEval, appearanceBlend: undefined, poseId },
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      setHoverPreview(null);
    };
  }, [previewingAnimId, primary, caps.isMulti, doc, sceneId, playheadMs, mediaRepo, setHoverPreview]);

  if (!primary) return null;

  const canvasW = doc.settings.canvas.width;
  const canvasH = doc.settings.canvas.height;
  const objectIds = objects.map((o) => o.id);

  const commitTransforms = (
    updater: (o: SceneObject) => SceneObject['transform'],
    label: string
  ) => {
    clearTransientTransforms();
    dispatch(
      {
        type: 'transformObjects',
        objectIds,
        transforms: objects.map(updater),
      },
      label
    );
  };

  const previewTransforms = (updater: (o: SceneObject) => SceneObject['transform']) => {
    for (const o of objects) {
      setTransientTransform(o.id, updater(o));
    }
  };

  const evaluatedSingle = !caps.isMulti
    ? evaluateSceneVisualState(doc, sceneId, playheadMs)[primary.id]
    : undefined;
  const liveTransform = !caps.isMulti
    ? (transientTransforms[primary.id] ?? evaluatedSingle?.transform ?? primary.transform)
    : undefined;

  // --- Transform values ---
  const xPct = liveTransform
    ? roundTo((liveTransform.position.x / canvasW) * 100)
    : commonNumber(objects, (o) => roundTo((o.transform.position.x / canvasW) * 100));
  const yPct = liveTransform
    ? roundTo((liveTransform.position.y / canvasH) * 100)
    : commonNumber(objects, (o) => roundTo((o.transform.position.y / canvasH) * 100));
  const scaleXPct = liveTransform
    ? roundTo((liveTransform.scale?.x ?? 1) * 100)
    : commonNumber(objects, (o) => roundTo((o.transform.scale?.x ?? 1) * 100));
  const scaleYPct = liveTransform
    ? roundTo((liveTransform.scale?.y ?? 1) * 100)
    : commonNumber(objects, (o) => roundTo((o.transform.scale?.y ?? 1) * 100));
  const rotationDeg = liveTransform
    ? roundTo(liveTransform.rotationDeg)
    : commonNumber(objects, (o) => roundTo(o.transform.rotationDeg));

  // --- Layout values ---
  const widthPx = liveTransform
    ? roundTo(liveTransform.size.width)
    : commonNumber(objects, (o) => roundTo(o.transform.size.width));
  const heightPx = liveTransform
    ? roundTo(liveTransform.size.height)
    : commonNumber(objects, (o) => roundTo(o.transform.size.height));

  // --- Appearance values ---
  const initiallyVisible = commonBoolean(objects, (o) => o.initiallyVisible);
  const opacityCtx = !caps.isMulti
    ? getOpacityKeyframeContext(doc, sceneId, primary, playheadMs)
    : undefined;
  const displayOpacityPct = !caps.isMulti && opacityCtx
    ? Math.round(opacityCtx.evaluatedOpacity * 100)
    : commonNumber(objects, (o) => Math.round(o.opacity * 100));

  const cornerRadius = caps.cornerRadius
    ? !caps.isMulti && evaluatedSingle?.overrideCornerRadius !== undefined
      ? roundTo(evaluatedSingle.overrideCornerRadius)
      : commonNumber(objects, (o) =>
          o.kind === 'shape' && o.geometry.kind === 'rectangle' ? o.geometry.radius : 0
        )
    : 0;

  const posKf = !caps.isMulti
    ? getPropertyKeyframeContext(doc, sceneId, primary, 'position', playheadMs)
    : undefined;
  const scaleKf = !caps.isMulti
    ? getPropertyKeyframeContext(doc, sceneId, primary, 'scale', playheadMs)
    : undefined;
  const rotKf = !caps.isMulti
    ? getPropertyKeyframeContext(doc, sceneId, primary, 'rotation', playheadMs)
    : undefined;
  const widthKf = !caps.isMulti
    ? getPropertyKeyframeContext(doc, sceneId, primary, 'width', playheadMs)
    : undefined;
  const heightKf = !caps.isMulti
    ? getPropertyKeyframeContext(doc, sceneId, primary, 'height', playheadMs)
    : undefined;
  const cornerKf =
    !caps.isMulti && caps.cornerRadius
      ? getPropertyKeyframeContext(doc, sceneId, primary, 'cornerRadius', playheadMs)
      : undefined;
  const fillKf =
    !caps.isMulti && caps.fill
      ? getPropertyKeyframeContext(doc, sceneId, primary, 'fill', playheadMs)
      : undefined;
  const strokeKf =
    !caps.isMulti && caps.stroke
      ? getPropertyKeyframeContext(doc, sceneId, primary, 'stroke', playheadMs)
      : undefined;

  // --- Character & Animations ---
  const localActions = !caps.isMulti
    ? getObjectLocalActions(doc, sceneId, primary.id).filter(
        (a) =>
          !(
            a.category === 'appearance' &&
            a.spec.type === 'changePose' &&
            a.channelTracks.some((c) => c.property === 'pose')
          )
      )
    : [];
  const isPoseCapableObj =
    !caps.isMulti &&
    (primary.kind === 'character' || primary.kind === 'artwork' || primary.kind === 'image');
  const poseCtx = isPoseCapableObj
    ? getPoseKeyframeContext(doc, sceneId, primary, playheadMs)
    : undefined;
  const rawAsset = isPoseCapableObj ? doc.assets[primary.assetId] : undefined;
  const poseOwnerAsset = isPoseCapableAsset(rawAsset) ? rawAsset : undefined;
  const charPoses = getAssetPoses(doc, poseOwnerAsset);
  const charAnims = poseOwnerAsset
    ? (poseOwnerAsset.animationIds ?? [])
        .map((aid) => doc.animations[aid])
        .filter((a): a is NonNullable<typeof a> => Boolean(a))
    : [];

  // --- Typography (single or shared text/dataDisplay) ---
  const textObj =
    caps.typography && !caps.isMulti && (primary.kind === 'text' || primary.kind === 'dataDisplay')
      ? primary
      : undefined;

  const updateTextStyle = (patch: Partial<TextStyle>) => {
    for (const o of objects) {
      if (o.kind === 'text' || o.kind === 'dataDisplay') {
        dispatch({
          type: 'updateSceneObject',
          objectId: o.id,
          patch: { style: { ...o.style, ...patch } } as Partial<SceneObject>,
        });
      }
    }
  };

  // --- Fill & Stroke (single fill/stroke-capable object) ---
  const paintObj =
    caps.fill && !caps.isMulti && (primary.kind === 'shape' || primary.kind === 'text' || primary.kind === 'dataDisplay')
      ? primary
      : undefined;
  const firstFill = paintObj?.appearance.fills[0];
  const firstFillColor =
    firstFill?.paint.kind === 'solid' ? firstFill.paint.color.toUpperCase() : '#8B7CF6';
  const firstFillOpacity = Math.round((firstFill?.paint.opacity ?? 1) * 100);

  const strokeObj = caps.stroke && !caps.isMulti && primary.kind === 'shape' ? primary : undefined;
  const firstStroke = strokeObj?.appearance.strokes[0];
  const firstStrokeColor =
    firstStroke?.paint.kind === 'solid' ? firstStroke.paint.color.toUpperCase() : '#1E293B';
  const firstStrokeOpacity = Math.round((firstStroke?.paint.opacity ?? 1) * 100);

  const effectsList = !caps.isMulti ? getObjectEffects(primary) : [];
  const editingEffect = effectsList.find((e) => e.id === editingEffectId);

  const updateScaleAxis = (axis: 'x' | 'y', pct: number, previewOnly: boolean) => {
    const nextRatio = Math.max(0.01, pct / 100);
    const computeScale = (o: SceneObject, curBase?: { x: number; y: number }) => {
      const curX = curBase?.x ?? o.transform.scale?.x ?? 1;
      const curY = curBase?.y ?? o.transform.scale?.y ?? 1;
      if (scaleLinked) {
        const prev = axis === 'x' ? curX : curY;
        const factor = prev > 0 ? nextRatio / prev : 1;
        return {
          x: axis === 'x' ? nextRatio : roundTo(Math.max(0.01, curX * factor), 3),
          y: axis === 'y' ? nextRatio : roundTo(Math.max(0.01, curY * factor), 3),
        };
      }
      return {
        x: axis === 'x' ? nextRatio : curX,
        y: axis === 'y' ? nextRatio : curY,
      };
    };

    if (previewOnly) {
      previewTransforms((o) => {
        const base = !caps.isMulti && o.id === primary.id && evaluatedSingle ? evaluatedSingle.transform : o.transform;
        return { ...base, scale: computeScale(o, base.scale) };
      });
      return;
    }

    clearTransientTransforms();
    if (!caps.isMulti) {
      const preT = evaluatedSingle?.transform ?? primary.transform;
      const nextScale = computeScale(primary, preT.scale);
      commitTransformProperties(
        doc,
        sceneId,
        [
          {
            obj: primary,
            preTransform: preT,
            nextTransform: { ...preT, scale: nextScale },
            changedProps: { scale: true },
          },
        ],
        playheadMs,
        autoKeyframe,
        dispatch,
        'Scale objects'
      );
      return;
    }

    commitTransforms((o) => ({ ...o.transform, scale: computeScale(o) }), 'Scale objects');
  };

  const updateDimensionAxis = (axis: 'width' | 'height', px: number, previewOnly: boolean) => {
    const clamped = Math.max(16, px);
    const computeSize = (o: SceneObject, baseSize?: { width: number; height: number }) => {
      const { width, height } = baseSize ?? o.transform.size;
      if (dimLinked) {
        const ratio = axis === 'width' ? (width > 0 ? height / width : 1) : height > 0 ? width / height : 1;
        return {
          width: axis === 'width' ? clamped : Math.max(16, Math.round(clamped * ratio)),
          height: axis === 'height' ? clamped : Math.max(16, Math.round(clamped * ratio)),
        };
      }
      return {
        width: axis === 'width' ? clamped : width,
        height: axis === 'height' ? clamped : height,
      };
    };
    const updater = (o: SceneObject) => ({
      ...o.transform,
      size: computeSize(o),
    });
    if (previewOnly) {
      previewTransforms((o) => {
        const base = !caps.isMulti && o.id === primary.id && evaluatedSingle ? evaluatedSingle.transform : o.transform;
        return { ...base, size: computeSize(o, base.size) };
      });
      return;
    }

    clearTransientTransforms();
    if (!caps.isMulti) {
      const preT = evaluatedSingle?.transform ?? primary.transform;
      const nextSize = computeSize(primary, preT.size);
      commitTransformProperties(
        doc,
        sceneId,
        [
          {
            obj: primary,
            preTransform: preT,
            nextTransform: { ...preT, size: nextSize },
            changedProps: dimLinked ? { width: true, height: true } : { [axis]: true },
          },
        ],
        playheadMs,
        autoKeyframe,
        dispatch,
        'Resize objects'
      );
      return;
    }

    commitTransforms(updater, 'Resize objects');
  };

  return (
    <div className="property-panel">
      {/* Header */}
      <div className="property-panel__header">
        {caps.isMulti ? (
          <>
            <span className="property-panel__multi-title" title={`${objects.length} objects selected`}>
              {objects.length} objects selected
            </span>
            <span className="property-panel__type-badge">multi</span>
          </>
        ) : (
          <>
            <input
              key={primary.id + primary.name}
              className="property-panel__name"
              aria-label="Object name"
              title={primary.name}
              defaultValue={primary.name}
              maxLength={120}
              onBlur={(e) => {
                const name = e.target.value.trim();
                if (name && name !== primary.name) {
                  dispatch({ type: 'updateSceneObject', objectId: primary.id, patch: { name } });
                } else {
                  e.target.value = primary.name;
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing) e.currentTarget.blur();
                if (e.key === 'Escape') {
                  e.currentTarget.value = primary.name;
                  e.currentTarget.blur();
                }
              }}
            />
            <span className="property-panel__type-badge">{primary.kind}</span>
          </>
        )}
      </div>

      {/* 1. Transform */}
      {caps.transform && (
        <PropertySection title="Transform">
          <div className="property-field__group">
            <span className="property-field__sublabel">Position</span>
            <div className="property-field__pair-key">
              <NumericScrubInput
                label="X"
                ariaLabel="Position X"
                value={xPct}
                unit="%"
                step={0.5}
                onPreview={(pct) =>
                  previewTransforms((o) => {
                    const base = !caps.isMulti && o.id === primary.id && evaluatedSingle ? evaluatedSingle.transform : o.transform;
                    return {
                      ...base,
                      position: { ...base.position, x: Math.round((pct / 100) * canvasW) },
                    };
                  })
                }
                onChange={(pct) => {
                  const nextX = Math.round((pct / 100) * canvasW);
                  clearTransientTransforms();
                  if (!caps.isMulti) {
                    const preT = evaluatedSingle?.transform ?? primary.transform;
                    const nextPos = { x: nextX, y: preT.position.y };
                    commitTransformProperties(
                      doc,
                      sceneId,
                      [
                        {
                          obj: primary,
                          preTransform: preT,
                          nextTransform: { ...preT, position: nextPos },
                          changedProps: { position: true },
                        },
                      ],
                      playheadMs,
                      autoKeyframe,
                      dispatch,
                      'Move X'
                    );
                  } else {
                    commitTransforms(
                      (o) => ({
                        ...o.transform,
                        position: { ...o.transform.position, x: nextX },
                      }),
                      'Move X'
                    );
                  }
                }}
              />
              <NumericScrubInput
                label="Y"
                ariaLabel="Position Y"
                value={yPct}
                unit="%"
                step={0.5}
                onPreview={(pct) =>
                  previewTransforms((o) => {
                    const base = !caps.isMulti && o.id === primary.id && evaluatedSingle ? evaluatedSingle.transform : o.transform;
                    return {
                      ...base,
                      position: { ...base.position, y: Math.round((pct / 100) * canvasH) },
                    };
                  })
                }
                onChange={(pct) => {
                  const nextY = Math.round((pct / 100) * canvasH);
                  clearTransientTransforms();
                  if (!caps.isMulti) {
                    const preT = evaluatedSingle?.transform ?? primary.transform;
                    const nextPos = { x: preT.position.x, y: nextY };
                    commitTransformProperties(
                      doc,
                      sceneId,
                      [
                        {
                          obj: primary,
                          preTransform: preT,
                          nextTransform: { ...preT, position: nextPos },
                          changedProps: { position: true },
                        },
                      ],
                      playheadMs,
                      autoKeyframe,
                      dispatch,
                      'Move Y'
                    );
                  } else {
                    commitTransforms(
                      (o) => ({
                        ...o.transform,
                        position: { ...o.transform.position, y: nextY },
                      }),
                      'Move Y'
                    );
                  }
                }}
              />
              <KeyframeButton
                state={caps.isMulti ? 'unavailable' : (posKf?.state ?? 'unavailable')}
                label="Position"
                tooltip={caps.isMulti ? 'Batch keyframing is not supported' : posKf?.tooltip}
                onClick={() => {
                  if (!caps.isMulti) {
                    const curPos = evaluatedSingle?.transform.position ?? primary.transform.position;
                    togglePropertyKeyframe(
                      doc,
                      sceneId,
                      primary,
                      'position',
                      JSON.stringify(curPos),
                      playheadMs,
                      dispatch
                    );
                  }
                }}
              />
            </div>
          </div>

          <div className="property-field__group">
            <span className="property-field__sublabel">Scale</span>
            <div className="property-field__pair-key-lock">
              <NumericScrubInput
                label="Scale X"
                icon={<MoveHorizontal size={12} />}
                ariaLabel="Scale X"
                value={scaleXPct}
                min={1}
                max={1000}
                unit="%"
                onPreview={(pct) => updateScaleAxis('x', pct, true)}
                onChange={(pct) => updateScaleAxis('x', pct, false)}
              />
              <NumericScrubInput
                label="Scale Y"
                icon={<MoveVertical size={12} />}
                ariaLabel="Scale Y"
                value={scaleYPct}
                min={1}
                max={1000}
                unit="%"
                onPreview={(pct) => updateScaleAxis('y', pct, true)}
                onChange={(pct) => updateScaleAxis('y', pct, false)}
              />
              <KeyframeButton
                state={caps.isMulti ? 'unavailable' : (scaleKf?.state ?? 'unavailable')}
                label="Scale"
                tooltip={caps.isMulti ? 'Batch keyframing is not supported' : scaleKf?.tooltip}
                onClick={() => {
                  if (!caps.isMulti) {
                    const curScale =
                      evaluatedSingle?.transform.scale ?? primary.transform.scale ?? { x: 1, y: 1 };
                    togglePropertyKeyframe(
                      doc,
                      sceneId,
                      primary,
                      'scale',
                      JSON.stringify(curScale),
                      playheadMs,
                      dispatch
                    );
                  }
                }}
              />
              <RatioLockButton
                locked={scaleLinked}
                label="Link scale proportions"
                onToggle={() => setScaleLinked(!scaleLinked)}
              />
            </div>
          </div>

          <div className="property-field__group">
            <span className="property-field__sublabel">Rotation</span>
            <div className="property-field__rot-row">
              <NumericScrubInput
                label="∠"
                ariaLabel="Rotation"
                value={rotationDeg}
                unit="°"
                onPreview={(deg) =>
                  previewTransforms((o) => {
                    const base = !caps.isMulti && o.id === primary.id && evaluatedSingle ? evaluatedSingle.transform : o.transform;
                    return { ...base, rotationDeg: deg };
                  })
                }
                onChange={(deg) => {
                  clearTransientTransforms();
                  if (!caps.isMulti) {
                    const preT = evaluatedSingle?.transform ?? primary.transform;
                    commitTransformProperties(
                      doc,
                      sceneId,
                      [
                        {
                          obj: primary,
                          preTransform: preT,
                          nextTransform: { ...preT, rotationDeg: deg },
                          changedProps: { rotation: true },
                        },
                      ],
                      playheadMs,
                      autoKeyframe,
                      dispatch,
                      'Rotate'
                    );
                  } else {
                    commitTransforms((o) => ({ ...o.transform, rotationDeg: deg }), 'Rotate');
                  }
                }}
              />
              <KeyframeButton
                state={caps.isMulti ? 'unavailable' : (rotKf?.state ?? 'unavailable')}
                label="Rotation"
                tooltip={caps.isMulti ? 'Batch keyframing is not supported' : rotKf?.tooltip}
                onClick={() => {
                  if (!caps.isMulti) {
                    const curRot =
                      evaluatedSingle?.transform.rotationDeg ?? primary.transform.rotationDeg;
                    togglePropertyKeyframe(
                      doc,
                      sceneId,
                      primary,
                      'rotation',
                      curRot,
                      playheadMs,
                      dispatch
                    );
                  }
                }}
              />
              <div className="property-field__icon-group">
                <button
                  type="button"
                  className="property-field__icon-btn"
                  title="Reset rotation"
                  aria-label="Reset rotation"
                  onClick={() =>
                    commitTransforms((o) => ({ ...o.transform, rotationDeg: 0 }), 'Reset rotation')
                  }
                >
                  <RotateCcw size={13} />
                </button>
                <button
                  type="button"
                  className={`property-field__icon-btn ${
                    !caps.isMulti && primary.transform.flipX ? 'property-field__icon-btn--active' : ''
                  }`}
                  title="Flip Horizontal"
                  aria-label="Flip Horizontal"
                  aria-pressed={!caps.isMulti ? primary.transform.flipX : undefined}
                  onClick={() =>
                    commitTransforms(
                      (o) => ({ ...o.transform, flipX: !o.transform.flipX }),
                      'Flip Horizontal'
                    )
                  }
                >
                  <FlipHorizontal2 size={13} />
                </button>
                <button
                  type="button"
                  className={`property-field__icon-btn ${
                    !caps.isMulti && primary.transform.flipY ? 'property-field__icon-btn--active' : ''
                  }`}
                  title="Flip Vertical"
                  aria-label="Flip Vertical"
                  aria-pressed={!caps.isMulti ? primary.transform.flipY : undefined}
                  onClick={() =>
                    commitTransforms(
                      (o) => ({ ...o.transform, flipY: !o.transform.flipY }),
                      'Flip Vertical'
                    )
                  }
                >
                  <FlipVertical2 size={13} />
                </button>
              </div>
            </div>
          </div>
        </PropertySection>
      )}

      {/* 2. Layout */}
      {caps.layout && (
        <PropertySection
          title="Layout"
          headerActions={
            <button
              ref={layoutMenuAnchorRef}
              type="button"
              className="cs-prop-section__add"
              title="Size presets"
              aria-label="Size presets"
              aria-expanded={layoutMenuOpen}
              onClick={(e) => {
                e.stopPropagation();
                setLayoutMenuOpen((v) => !v);
              }}
            >
              <MoreHorizontal size={14} />
            </button>
          }
        >
          <div className="property-field__group">
            <span className="property-field__sublabel">Dimensions</span>
            <div className="property-field__dim-row">
              <NumericScrubInput
                label="W"
                ariaLabel="Width"
                value={widthPx}
                min={16}
                unit="px"
                onPreview={(w) => updateDimensionAxis('width', w, true)}
                onChange={(w) => updateDimensionAxis('width', w, false)}
              />
              <KeyframeButton
                state={caps.isMulti ? 'unavailable' : (widthKf?.state ?? 'unavailable')}
                label="Width"
                tooltip={caps.isMulti ? 'Batch keyframing is not supported' : widthKf?.tooltip}
                onClick={() => {
                  if (!caps.isMulti) {
                    const curW =
                      evaluatedSingle?.transform.size.width ?? primary.transform.size.width;
                    togglePropertyKeyframe(doc, sceneId, primary, 'width', curW, playheadMs, dispatch);
                  }
                }}
              />
              <NumericScrubInput
                label="H"
                ariaLabel="Height"
                value={heightPx}
                min={16}
                unit="px"
                onPreview={(h) => updateDimensionAxis('height', h, true)}
                onChange={(h) => updateDimensionAxis('height', h, false)}
              />
              <KeyframeButton
                state={caps.isMulti ? 'unavailable' : (heightKf?.state ?? 'unavailable')}
                label="Height"
                tooltip={caps.isMulti ? 'Batch keyframing is not supported' : heightKf?.tooltip}
                onClick={() => {
                  if (!caps.isMulti) {
                    const curH =
                      evaluatedSingle?.transform.size.height ?? primary.transform.size.height;
                    togglePropertyKeyframe(doc, sceneId, primary, 'height', curH, playheadMs, dispatch);
                  }
                }}
              />
              <RatioLockButton
                locked={dimLinked}
                label="Lock aspect ratio"
                onToggle={() => setDimLinked(!dimLinked)}
              />
            </div>
          </div>

          <PropertyPopover
            open={layoutMenuOpen}
            anchorEl={layoutMenuAnchorRef.current}
            title="Size presets"
            onClose={() => setLayoutMenuOpen(false)}
            width={180}
          >
            <div className="property-field__presets-list">
              {SIZE_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  className="property-field__menu-item"
                  onClick={() => {
                    commitTransforms(
                      (o) => ({
                        ...o.transform,
                        size: { width: preset.size, height: preset.size },
                      }),
                      `Resize to ${preset.label}`
                    );
                    setLayoutMenuOpen(false);
                  }}
                >
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </PropertyPopover>
        </PropertySection>
      )}

      {/* 3. Appearance */}
      {caps.appearance && (
        <PropertySection
          title="Appearance"
          headerActions={
            <button
              type="button"
              className="cs-prop-section__add"
              title={
                initiallyVisible === false ? 'Initially Hidden (click to show)' : 'Initially Visible'
              }
              aria-label="Initially Visible"
              aria-pressed={initiallyVisible === true}
              onClick={(e) => {
                e.stopPropagation();
                const nextVis = initiallyVisible !== true;
                for (const o of objects) {
                  dispatch(
                    { type: 'updateSceneObject', objectId: o.id, patch: { initiallyVisible: nextVis } },
                    'Toggle visibility'
                  );
                }
              }}
            >
              {initiallyVisible === false ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          }
        >
          <div className={caps.cornerRadius ? 'property-field__pair' : 'property-field__group'}>
            <div className="property-field__group">
              <span className="property-field__sublabel">Opacity</span>
              <div className="property-field__rot-row">
                <NumericScrubInput
                  label="α"
                  ariaLabel="Opacity"
                  value={displayOpacityPct}
                  min={0}
                  max={100}
                  unit="%"
                  onChange={(pct) => {
                    const opacity = Math.max(0, Math.min(1, pct / 100));
                    if (!caps.isMulti) {
                      commitOpacityValue(
                        doc,
                        sceneId,
                        primary,
                        playheadMs,
                        opacity,
                        dispatch,
                        autoKeyframe
                      );
                    } else {
                      for (const o of objects) {
                        dispatch({
                          type: 'updateSceneObject',
                          objectId: o.id,
                          patch: { opacity },
                        });
                      }
                    }
                  }}
                />
                <KeyframeButton
                  state={caps.isMulti ? 'unavailable' : (opacityCtx?.state ?? 'unavailable')}
                  label="Opacity"
                  tooltip={
                    caps.isMulti
                      ? 'Batch keyframing is not supported'
                      : opacityCtx?.tooltip
                  }
                  onClick={() => {
                    if (!caps.isMulti) {
                      toggleOpacityKeyframe(doc, sceneId, primary, playheadMs, dispatch);
                    }
                  }}
                />
              </div>
            </div>

            {caps.cornerRadius && (
              <div className="property-field__group">
                <span className="property-field__sublabel">Corner radius</span>
                <div className="property-field__rot-row">
                  <NumericScrubInput
                    label="R"
                    ariaLabel="Corner radius"
                    value={cornerRadius}
                    min={0}
                    unit="px"
                    onChange={(radius) => {
                      if (!caps.isMulti && primary.kind === 'shape' && primary.geometry.kind === 'rectangle') {
                        const preCr =
                          evaluatedSingle?.overrideCornerRadius ?? primary.geometry.radius;
                        commitPropertyValue(
                          doc,
                          sceneId,
                          primary,
                          'cornerRadius',
                          radius,
                          preCr,
                          playheadMs,
                          autoKeyframe,
                          () =>
                            dispatch({
                              type: 'updateSceneObject',
                              objectId: primary.id,
                              patch: {
                                geometry: { ...primary.geometry, radius },
                              } as Partial<SceneObject>,
                            }),
                          dispatch
                        );
                      } else {
                        for (const o of objects) {
                          if (o.kind === 'shape' && o.geometry.kind === 'rectangle') {
                            dispatch({
                              type: 'updateSceneObject',
                              objectId: o.id,
                              patch: { geometry: { ...o.geometry, radius } } as Partial<SceneObject>,
                            });
                          }
                        }
                      }
                    }}
                  />
                  <KeyframeButton
                    state={caps.isMulti ? 'unavailable' : (cornerKf?.state ?? 'unavailable')}
                    label="Corner radius"
                    tooltip={caps.isMulti ? 'Batch keyframing is not supported' : cornerKf?.tooltip}
                    onClick={() => {
                      if (!caps.isMulti && primary.kind === 'shape' && primary.geometry.kind === 'rectangle') {
                        const curCr =
                          evaluatedSingle?.overrideCornerRadius ?? primary.geometry.radius;
                        togglePropertyKeyframe(
                          doc,
                          sceneId,
                          primary,
                          'cornerRadius',
                          curCr,
                          playheadMs,
                          dispatch
                        );
                      }
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </PropertySection>
      )}

      {/* 4. Typography */}
      {caps.typography && textObj && (
        <PropertySection title="Typography">
          {textObj.kind === 'text' ? (
            <textarea
              className="property-field__textarea"
              aria-label="Text content"
              rows={2}
              value={
                inlineTextDraft && inlineTextDraft.targetId === primary.id
                  ? inlineTextDraft.text
                  : textObj.text
              }
              onChange={(e) =>
                dispatch({
                  type: 'updateSceneObject',
                  objectId: textObj.id,
                  patch: { text: e.target.value } as Partial<SceneObject>,
                })
              }
            />
          ) : (
            <div className="property-field__binding-pill">
              <span>Data binding</span>
              <span>
                {textObj.binding.kind === 'variable'
                  ? doc.variables[textObj.binding.variableId]?.name ?? 'Variable'
                  : textObj.format.kind}
              </span>
            </div>
          )}

          <select
            className="property-field__select"
            aria-label="Font family"
            value={textObj.style.fontFamily}
            onChange={(e) => updateTextStyle({ fontFamily: e.target.value })}
          >
            {!FONT_FAMILIES.includes(textObj.style.fontFamily) && (
              <option value={textObj.style.fontFamily}>{textObj.style.fontFamily}</option>
            )}
            {FONT_FAMILIES.map((ff) => (
              <option key={ff} value={ff}>
                {ff}
              </option>
            ))}
          </select>

          <div className="property-field__pair">
            <select
              className="property-field__select"
              aria-label="Font weight"
              value={textObj.style.fontWeight}
              onChange={(e) => updateTextStyle({ fontWeight: Number(e.target.value) })}
            >
              {FONT_WEIGHTS.map((fw) => (
                <option key={fw.value} value={fw.value}>
                  {fw.label}
                </option>
              ))}
            </select>
            <NumericScrubInput
              label="Size"
              ariaLabel="Font size"
              value={textObj.style.fontSize}
              min={8}
              max={240}
              unit="px"
              onChange={(fontSize) => updateTextStyle({ fontSize })}
            />
          </div>

          <div className="property-field__pair">
            <NumericScrubInput
              label="LH"
              ariaLabel="Line height"
              value={textObj.style.lineHeight}
              min={0.6}
              max={4}
              step={0.05}
              onChange={(lineHeight) => updateTextStyle({ lineHeight })}
            />
            <NumericScrubInput
              label="LS"
              ariaLabel="Letter spacing"
              value={textObj.style.letterSpacing}
              min={-10}
              max={40}
              step={0.5}
              unit="px"
              onChange={(letterSpacing) => updateTextStyle({ letterSpacing })}
            />
          </div>

          <div className="property-field__rot-row">
            <SegmentedControl
              ariaLabel="Text alignment"
              value={textObj.style.align}
              options={[
                { value: 'left', label: 'Left', icon: <AlignLeft size={13} /> },
                { value: 'center', label: 'Center', icon: <AlignCenter size={13} /> },
                { value: 'right', label: 'Right', icon: <AlignRight size={13} /> },
                { value: 'justify', label: 'Justify', icon: <AlignJustify size={13} /> },
              ]}
              onChange={(align) => updateTextStyle({ align })}
            />
            <div className="property-field__icon-group">
              <button
                type="button"
                className={`property-field__icon-btn ${
                  textObj.style.italic ? 'property-field__icon-btn--active' : ''
                }`}
                title="Italic"
                aria-label="Italic"
                aria-pressed={textObj.style.italic}
                onClick={() => updateTextStyle({ italic: !textObj.style.italic })}
              >
                <Italic size={13} />
              </button>
              <button
                type="button"
                className={`property-field__icon-btn ${
                  textObj.style.underline ? 'property-field__icon-btn--active' : ''
                }`}
                title="Underline"
                aria-label="Underline"
                aria-pressed={textObj.style.underline}
                onClick={() => updateTextStyle({ underline: !textObj.style.underline })}
              >
                <Underline size={13} />
              </button>
            </div>
          </div>
        </PropertySection>
      )}

      {/* 5. Fill */}
      {caps.fill && paintObj && (
        <PropertySection
          title="Fill"
          onAdd={() => {
            if (paintObj.appearance.fills.length > 0) return;
            dispatch({
              type: 'updateSceneObject',
              objectId: paintObj.id,
              patch: {
                appearance: {
                  ...paintObj.appearance,
                  fills: [{ id: 'f1', paint: { kind: 'solid', color: '#8B7CF6', opacity: 1 }, enabled: true }],
                },
              } as Partial<SceneObject>,
            });
          }}
          addDisabled={paintObj.appearance.fills.length >= 1}
          addLabel="Add fill"
          addTitle={
            paintObj.appearance.fills.length >= 1
              ? 'Renderer supports a single fill per object'
              : 'Add fill'
          }
        >
          {!firstFill ? (
            <div className="property-field__empty">No fill</div>
          ) : (
            <>
              <div className="property-field__paint-row">
                <div className="property-field__paint-box">
                  <button
                    ref={fillAnchorRef}
                    type="button"
                    className="property-field__swatch"
                    aria-label="Edit fill color"
                    aria-expanded={fillPopoverOpen}
                    onClick={() => setFillPopoverOpen((v) => !v)}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                      <rect x="0" y="0" width="16" height="16" fill={firstFillColor} />
                    </svg>
                  </button>
                  <input
                    type="text"
                    className="property-field__hex"
                    aria-label="Fill hex"
                    value={firstFillColor}
                    onChange={(e) => {
                      const val = e.target.value.trim().replace(/^#?/, '#').toUpperCase();
                      if (/^#[0-9A-F]{6}$/.test(val)) {
                        dispatch({
                          type: 'updateSceneObject',
                          objectId: paintObj.id,
                          patch: {
                            appearance: {
                              ...paintObj.appearance,
                              fills: [
                                {
                                  ...firstFill,
                                  paint: { kind: 'solid', color: val, opacity: firstFill.paint.opacity },
                                },
                              ],
                            },
                          } as Partial<SceneObject>,
                        });
                      }
                    }}
                  />
                  <input
                    type="number"
                    className="property-field__opacity-inline tabular-nums"
                    aria-label="Fill opacity"
                    min={0}
                    max={100}
                    value={firstFillOpacity}
                    onChange={(e) => {
                      const pct = Math.max(0, Math.min(100, Number(e.target.value) || 0));
                      dispatch({
                        type: 'updateSceneObject',
                        objectId: paintObj.id,
                        patch: {
                          appearance: {
                            ...paintObj.appearance,
                            fills: [
                              {
                                ...firstFill,
                                paint: { ...firstFill.paint, opacity: pct / 100 },
                              },
                            ],
                          },
                        } as Partial<SceneObject>,
                      });
                    }}
                  />
                </div>
                <KeyframeButton
                  state={fillKf?.state ?? 'unavailable'}
                  label="Fill"
                  tooltip={fillKf?.tooltip}
                  onClick={() => {
                    const curColor = evaluatedSingle?.overrideColor ?? firstFillColor;
                    togglePropertyKeyframe(
                      doc,
                      sceneId,
                      paintObj,
                      'fill',
                      JSON.stringify({ color: curColor, opacity: firstFillOpacity / 100 }),
                      playheadMs,
                      dispatch
                    );
                  }}
                />
                <button
                  type="button"
                  className="property-field__icon-btn"
                  aria-label={firstFill.enabled ? 'Hide fill' : 'Show fill'}
                  title={firstFill.enabled ? 'Hide fill' : 'Show fill'}
                  onClick={() =>
                    dispatch({
                      type: 'updateSceneObject',
                      objectId: paintObj.id,
                      patch: {
                        appearance: {
                          ...paintObj.appearance,
                          fills: [{ ...firstFill, enabled: !firstFill.enabled }],
                        },
                      } as Partial<SceneObject>,
                    })
                  }
                >
                  {firstFill.enabled ? <Eye size={13} /> : <EyeOff size={13} />}
                </button>
                <button
                  type="button"
                  className="property-field__icon-btn"
                  aria-label="Remove fill"
                  title="Remove fill"
                  onClick={() =>
                    dispatch({
                      type: 'updateSceneObject',
                      objectId: paintObj.id,
                      patch: {
                        appearance: { ...paintObj.appearance, fills: [] },
                      } as Partial<SceneObject>,
                    })
                  }
                >
                  <Minus size={13} />
                </button>
              </div>

              <PropertyPopover
                open={fillPopoverOpen}
                anchorEl={fillAnchorRef.current}
                title="Fill color"
                onClose={() => setFillPopoverOpen(false)}
              >
                <ColorPicker
                  label="Color"
                  value={firstFillColor}
                  onChange={(color) =>
                    dispatch({
                      type: 'updateSceneObject',
                      objectId: paintObj.id,
                      patch: {
                        appearance: {
                          ...paintObj.appearance,
                          fills: [
                            {
                              ...firstFill,
                              paint: { kind: 'solid', color, opacity: firstFill.paint.opacity },
                            },
                          ],
                        },
                      } as Partial<SceneObject>,
                    })
                  }
                />
              </PropertyPopover>
            </>
          )}
        </PropertySection>
      )}

      {/* 6. Stroke */}
      {caps.stroke && strokeObj && (
        <PropertySection
          title="Stroke"
          onAdd={() => {
            if (strokeObj.appearance.strokes.length > 0) return;
            const nextStroke: Stroke = {
              id: 's1',
              paint: { kind: 'solid', color: '#1E293B', opacity: 1 },
              width: 2,
              cap: 'round',
              join: 'round',
              enabled: true,
            };
            dispatch({
              type: 'updateSceneObject',
              objectId: strokeObj.id,
              patch: {
                appearance: { ...strokeObj.appearance, strokes: [nextStroke] },
              } as Partial<SceneObject>,
            });
          }}
          addDisabled={strokeObj.appearance.strokes.length >= 1}
          addLabel="Add stroke"
          addTitle={
            strokeObj.appearance.strokes.length >= 1
              ? 'Renderer supports a single stroke per shape'
              : 'Add stroke'
          }
        >
          {!firstStroke ? (
            <div className="property-field__empty">No stroke</div>
          ) : (
            <>
              <div className="property-field__paint-row">
                <div className="property-field__paint-box">
                  <button
                    ref={strokeAnchorRef}
                    type="button"
                    className="property-field__swatch"
                    aria-label="Edit stroke color"
                    aria-expanded={strokePopoverOpen}
                    onClick={() => setStrokePopoverOpen((v) => !v)}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                      <rect x="0" y="0" width="16" height="16" fill={firstStrokeColor} />
                    </svg>
                  </button>
                  <input
                    type="text"
                    className="property-field__hex"
                    aria-label="Stroke hex"
                    value={firstStrokeColor}
                    onChange={(e) => {
                      const val = e.target.value.trim().replace(/^#?/, '#').toUpperCase();
                      if (/^#[0-9A-F]{6}$/.test(val)) {
                        dispatch({
                          type: 'updateSceneObject',
                          objectId: strokeObj.id,
                          patch: {
                            appearance: {
                              ...strokeObj.appearance,
                              strokes: [
                                {
                                  ...firstStroke,
                                  paint: { kind: 'solid', color: val, opacity: firstStroke.paint.opacity },
                                },
                              ],
                            },
                          } as Partial<SceneObject>,
                        });
                      }
                    }}
                  />
                  <input
                    type="number"
                    className="property-field__opacity-inline tabular-nums"
                    aria-label="Stroke opacity"
                    min={0}
                    max={100}
                    value={firstStrokeOpacity}
                    onChange={(e) => {
                      const pct = Math.max(0, Math.min(100, Number(e.target.value) || 0));
                      dispatch({
                        type: 'updateSceneObject',
                        objectId: strokeObj.id,
                        patch: {
                          appearance: {
                            ...strokeObj.appearance,
                            strokes: [
                              {
                                ...firstStroke,
                                paint: { ...firstStroke.paint, opacity: pct / 100 },
                              },
                            ],
                          },
                        } as Partial<SceneObject>,
                      });
                    }}
                  />
                </div>
                <KeyframeButton
                  state={strokeKf?.state ?? 'unavailable'}
                  label="Stroke"
                  tooltip={strokeKf?.tooltip}
                  onClick={() => {
                    const curColor = evaluatedSingle?.overrideStrokeColor ?? firstStrokeColor;
                    const curW = evaluatedSingle?.overrideStrokeWidth ?? firstStroke.width;
                    togglePropertyKeyframe(
                      doc,
                      sceneId,
                      strokeObj,
                      'stroke',
                      JSON.stringify({
                        color: curColor,
                        opacity: firstStrokeOpacity / 100,
                        width: curW,
                      }),
                      playheadMs,
                      dispatch
                    );
                  }}
                />
                <button
                  type="button"
                  className="property-field__icon-btn"
                  aria-label={firstStroke.enabled !== false ? 'Hide stroke' : 'Show stroke'}
                  onClick={() =>
                    dispatch({
                      type: 'updateSceneObject',
                      objectId: strokeObj.id,
                      patch: {
                        appearance: {
                          ...strokeObj.appearance,
                          strokes: [{ ...firstStroke, enabled: firstStroke.enabled === false }],
                        },
                      } as Partial<SceneObject>,
                    })
                  }
                >
                  {firstStroke.enabled !== false ? <Eye size={13} /> : <EyeOff size={13} />}
                </button>
                <button
                  type="button"
                  className="property-field__icon-btn"
                  aria-label="Remove stroke"
                  onClick={() =>
                    dispatch({
                      type: 'updateSceneObject',
                      objectId: strokeObj.id,
                      patch: {
                        appearance: { ...strokeObj.appearance, strokes: [] },
                      } as Partial<SceneObject>,
                    })
                  }
                >
                  <Minus size={13} />
                </button>
              </div>

              <div className="property-field__pair">
                <NumericScrubInput
                  label="Weight"
                  ariaLabel="Stroke weight"
                  value={firstStroke.width}
                  min={0}
                  max={64}
                  unit="px"
                  onChange={(width) =>
                    dispatch({
                      type: 'updateSceneObject',
                      objectId: strokeObj.id,
                      patch: {
                        appearance: {
                          ...strokeObj.appearance,
                          strokes: [{ ...firstStroke, width }],
                        },
                      } as Partial<SceneObject>,
                    })
                  }
                />
                <select
                  className="property-field__select"
                  aria-label="Stroke cap"
                  value={firstStroke.cap}
                  onChange={(e) =>
                    dispatch({
                      type: 'updateSceneObject',
                      objectId: strokeObj.id,
                      patch: {
                        appearance: {
                          ...strokeObj.appearance,
                          strokes: [{ ...firstStroke, cap: e.target.value as Stroke['cap'] }],
                        },
                      } as Partial<SceneObject>,
                    })
                  }
                >
                  <option value="butt">Cap: Butt</option>
                  <option value="round">Cap: Round</option>
                  <option value="square">Cap: Square</option>
                </select>
              </div>

              <PropertyPopover
                open={strokePopoverOpen}
                anchorEl={strokeAnchorRef.current}
                title="Stroke color"
                onClose={() => setStrokePopoverOpen(false)}
              >
                <ColorPicker
                  label="Stroke"
                  value={firstStrokeColor}
                  onChange={(color) =>
                    dispatch({
                      type: 'updateSceneObject',
                      objectId: strokeObj.id,
                      patch: {
                        appearance: {
                          ...strokeObj.appearance,
                          strokes: [
                            {
                              ...firstStroke,
                              paint: { kind: 'solid', color, opacity: firstStroke.paint.opacity },
                            },
                          ],
                        },
                      } as Partial<SceneObject>,
                    })
                  }
                />
              </PropertyPopover>
            </>
          )}
        </PropertySection>
      )}

      {/* 7. Vector (omitted outside node editing context) */}

      {/* 8. Effects */}
      {caps.effects && (
        <PropertySection
          title="Effects"
          badge={effectsList.length || undefined}
          headerActions={
            !caps.isMulti ? (
              <button
                ref={effectPickerAnchorRef}
                type="button"
                className="cs-prop-section__add"
                title="Add effect"
                aria-label="Add effect"
                aria-expanded={effectPickerOpen}
                onClick={(e) => {
                  e.stopPropagation();
                  setEffectPickerOpen((v) => !v);
                }}
              >
                <Plus size={14} />
              </button>
            ) : undefined
          }
        >
          {caps.isMulti ? (
            <div className="property-field__empty">
              Multi-selection effect editing is disabled
            </div>
          ) : effectsList.length === 0 ? (
            <div className="property-field__empty">No effects</div>
          ) : (
            effectsList.map((eff) => {
              const effCtx = getEffectInstanceKeyframeContext(doc, sceneId, primary, eff, playheadMs);
              const isEnabled = eff.enabled !== false;
              return (
                <div key={eff.id} className="property-field__action-row">
                  <button
                    type="button"
                    className="property-field__action-main"
                    onClick={(e) => {
                      setEffectEditorAnchorEl(e.currentTarget);
                      setEditingEffectId((cur) => (cur === eff.id ? null : eff.id));
                    }}
                  >
                    <span>{EFFECT_LABELS[eff.kind]}</span>
                  </button>
                  <KeyframeButton
                    state={effCtx.state}
                    label={EFFECT_LABELS[eff.kind]}
                    tooltip={effCtx.tooltip}
                    onClick={() =>
                      toggleEffectInstanceKeyframe(doc, sceneId, primary, eff, playheadMs, dispatch)
                    }
                  />
                  <button
                    type="button"
                    className="property-field__icon-btn"
                    aria-label={isEnabled ? `Disable ${EFFECT_LABELS[eff.kind]}` : `Enable ${EFFECT_LABELS[eff.kind]}`}
                    title={isEnabled ? 'Disable effect' : 'Enable effect'}
                    onClick={() => {
                      const nextList: VisualEffect[] = effectsList.map((item) =>
                        item.id === eff.id ? { ...item, enabled: !isEnabled } : item
                      );
                      dispatch(
                        {
                          type: 'updateSceneObject',
                          objectId: primary.id,
                          patch: buildEffectsPatch(primary, nextList),
                        },
                        isEnabled ? 'Disable effect' : 'Enable effect'
                      );
                    }}
                  >
                    {isEnabled ? <Eye size={12} /> : <EyeOff size={12} />}
                  </button>
                  <button
                    type="button"
                    className="property-field__icon-btn"
                    aria-label={`Remove ${EFFECT_LABELS[eff.kind]}`}
                    title="Remove effect"
                    onClick={() => {
                      if (editingEffectId === eff.id) setEditingEffectId(null);
                      dispatch(
                        { type: 'removeObjectEffect', objectId: primary.id, effectId: eff.id },
                        `Remove ${EFFECT_LABELS[eff.kind]}`
                      );
                    }}
                  >
                    <Minus size={12} />
                  </button>
                </div>
              );
            })
          )}

          {!caps.isMulti && (
            <EffectPickerPopover
              open={effectPickerOpen}
              anchorEl={effectPickerAnchorRef.current}
              onClose={() => setEffectPickerOpen(false)}
              onSelect={(kind: NewEffectKind) => {
                setEffectPickerOpen(false);
                if (kind === 'transform3d') {
                  const existing = effectsList.find((e) => e.kind === 'transform3d');
                  if (existing) {
                    setEffectEditorAnchorEl(effectPickerAnchorRef.current);
                    setEditingEffectId(existing.id);
                    return;
                  }
                }
                const newEff = createDefaultEffect(kind, createId('eff'));
                const nextList = [...effectsList, newEff];
                dispatch(
                  {
                    type: 'updateSceneObject',
                    objectId: primary.id,
                    patch: buildEffectsPatch(primary, nextList),
                  },
                  `Add ${EFFECT_LABELS[kind]}`
                );
                setEffectEditorAnchorEl(effectPickerAnchorRef.current);
                setEditingEffectId(newEff.id);
              }}
            />
          )}

          {!caps.isMulti && editingEffect && (
            <EffectEditorPopover
              open={true}
              anchorEl={effectEditorAnchorEl ?? effectPickerAnchorRef.current}
              effect={
                getEffectInstanceKeyframeContext(doc, sceneId, primary, editingEffect, playheadMs)
                  .evaluatedEffect
              }
              onUpdateEffect={(nextEff) => {
                commitEffectInstanceUpdate(
                  doc,
                  sceneId,
                  primary,
                  nextEff,
                  playheadMs,
                  (updated) => {
                    const nextList = effectsList.map((item) =>
                      item.id === updated.id ? updated : item
                    );
                    dispatch(
                      {
                        type: 'updateSceneObject',
                        objectId: primary.id,
                        patch: buildEffectsPatch(primary, nextList),
                      },
                      `Edit ${EFFECT_LABELS[updated.kind]}`
                    );
                  },
                  dispatch,
                  autoKeyframe
                );
              }}
              onClose={() => setEditingEffectId(null)}
            />
          )}
        </PropertySection>
      )}

      {/* 9. Animations (unified Motion + Appearance + Character actions) */}
      {caps.animations && (
        <PropertySection
          title="Animations"
          badge={localActions.length || undefined}
          headerActions={
            <div className="property-field__header-actions">
              {poseOwnerAsset && (
                <button
                  ref={createAnimAnchorRef}
                  type="button"
                  className="cs-prop-section__add"
                  title="Create character animation"
                  aria-label="Create character animation"
                  aria-expanded={creatingAnim}
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingAnimation(null);
                    setCreatingAnim((v) => !v);
                  }}
                >
                  <Film size={13} />
                </button>
              )}
              <button
                ref={animAnchorRef}
                type="button"
                className="cs-prop-section__add"
                title="Add animation"
                aria-label="Add animation"
                aria-expanded={animMenuOpen}
                onClick={(e) => {
                  e.stopPropagation();
                  setAnimMenuOpen((v) => !v);
                }}
              >
                <Plus size={14} />
              </button>
            </div>
          }
        >
          {animError && <div className="property-field__empty">{animError}</div>}
          {localActions.length === 0 ? (
            <div className="property-field__empty">No animations</div>
          ) : (
            localActions.map((action: Action) => {
              const iconKey =
                action.category === 'style'
                  ? action.spec.kind === 'basic'
                    ? action.spec.channel === 'position'
                      ? 'move'
                      : action.spec.channel === 'rotation'
                        ? 'rotate'
                        : action.spec.channel === 'opacity'
                          ? 'changeOpacity'
                          : 'scale'
                    : 'highlight'
                  : 'type' in action.spec
                    ? action.spec.type
                    : 'move';
              const [Icon] = actionPresets[
                iconKey as keyof typeof actionPresets
              ] ?? [MoveRight];
              const timing = action.schedule.timing;
              const duration =
                timing.kind === 'range' ? timing.range.endMs - timing.range.startMs : 0;

              return (
                <div key={action.id} className="property-field__action-row">
                  <button
                    type="button"
                    className="property-field__action-main"
                    onClick={(e) => {
                      if (action.category === 'style') {
                        setStyleAnchorEl(e.currentTarget);
                        setEditingStyleActionId((cur) => (cur === action.id ? null : action.id));
                        openObjectTimeline(primary.id);
                      } else {
                        selectAction(action.id);
                        openObjectTimeline(primary.id);
                      }
                    }}
                  >
                    <Icon size={13} />
                    <span>{action.name}</span>
                    <small>{(duration / 1000).toFixed(2)}s</small>
                  </button>
                  <button
                    type="button"
                    className="property-field__icon-btn"
                    aria-label={action.enabled ? `Disable ${action.name}` : `Enable ${action.name}`}
                    title={action.enabled ? 'Disable animation' : 'Enable animation'}
                    onClick={() =>
                      dispatch({
                        type: 'replaceAction',
                        actionId: action.id,
                        next: { ...action, enabled: !action.enabled },
                      })
                    }
                  >
                    {action.enabled ? <Eye size={12} /> : <EyeOff size={12} />}
                  </button>
                  <button
                    type="button"
                    className="property-field__icon-btn"
                    aria-label={`Remove ${action.name}`}
                    title="Remove animation"
                    onClick={() => {
                      if (editingStyleActionId === action.id) setEditingStyleActionId(null);
                      dispatch({ type: 'deleteAction', actionId: action.id });
                    }}
                  >
                    <Minus size={12} />
                  </button>
                </div>
              );
            })
          )}

          {poseOwnerAsset && charAnims.length > 0 && (
            <div className="property-field__available-anims" role="group" aria-label="Available animations">
              <div className="property-field__sublabel">Available animations</div>
              {charAnims.map((anim) => {
                const isPreviewing = previewingAnimId === anim.id;
                return (
                <div key={anim.id} className="property-field__action-row">
                  <button
                    type="button"
                    className="property-field__action-main"
                    title={`Edit ${anim.name}`}
                    onClick={() => {
                      setPreviewingAnimId(null);
                      setEditingAnimation(anim.id);
                      setCreatingAnim(true);
                    }}
                  >
                    <Film size={13} />
                    <span>{anim.name}</span>
                    <small>{anim.sequence.length}f</small>
                  </button>
                  <button
                    type="button"
                    className={`property-field__icon-btn ${isPreviewing ? 'property-field__icon-btn--active' : ''}`}
                    title={isPreviewing ? `Stop ${anim.name} preview` : `Preview ${anim.name} on canvas`}
                    aria-label={isPreviewing ? `Stop ${anim.name}` : `Preview ${anim.name}`}
                    onClick={() =>
                      setPreviewingAnimId((cur) => (cur === anim.id ? null : anim.id))
                    }
                  >
                    {isPreviewing ? <Square size={11} /> : <Play size={12} />}
                  </button>
                  <button
                    type="button"
                    className="property-field__icon-btn"
                    title={`Apply ${anim.name} to timeline`}
                    aria-label={`Apply ${anim.name}`}
                    onClick={() => {
                      setPreviewingAnimId(null);
                      assignAnimation(primary, anim);
                    }}
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    type="button"
                    className="property-field__icon-btn"
                    title={`Duplicate ${anim.name}`}
                    aria-label={`Duplicate ${anim.name}`}
                    onClick={() =>
                      dispatch({ type: 'duplicateAnimation', animationId: anim.id }, `Duplicate ${anim.name}`)
                    }
                  >
                    <Copy size={12} />
                  </button>
                  <button
                    type="button"
                    className="property-field__icon-btn"
                    title={`Delete ${anim.name}`}
                    aria-label={`Delete ${anim.name}`}
                    onClick={() => {
                      if (isPreviewing) setPreviewingAnimId(null);
                      const res = dispatch({ type: 'deleteAnimation', animationId: anim.id }, `Delete ${anim.name}`);
                      if (!res.ok) {
                        setAnimError(
                          `${anim.name} is applied on the timeline. Remove its timeline instances first.`
                        );
                      } else {
                        setAnimError(null);
                      }
                    }}
                  >
                    <Minus size={12} />
                  </button>
                </div>
                );
              })}
            </div>
          )}

          {creatingAnim && poseOwnerAsset && (
            <PoseSequenceEditor
              key={primary.id + (editingAnimation ?? 'new')}
              open={creatingAnim}
              anchorEl={createAnimAnchorRef.current ?? animAnchorRef.current}
              asset={poseOwnerAsset}
              project={doc}
              animation={editingAnimation ? doc.animations[editingAnimation] : undefined}
              close={() => {
                setCreatingAnim(false);
                setEditingAnimation(null);
              }}
            />
          )}

          <AnimationPickerPopover
            open={animMenuOpen}
            anchorEl={animAnchorRef.current}
            doc={doc}
            sceneId={sceneId}
            object={primary}
            charAnims={charAnims}
            onClose={() => setAnimMenuOpen(false)}
            onSelectPreset={(preset: PresetDefinition) => {
              const clip = getObjectClip(doc, primary.id);
              const clipStart = clip?.range.startMs ?? 0;
              const clipLen = clip ? clip.range.endMs - clip.range.startMs : 5000;
              if (clipLen < 50) {
                setAnimError('Clip is too short to add an animation.');
                setAnimMenuOpen(false);
                return;
              }
              const localPlayhead = Math.max(0, Math.min(clipLen - 50, playheadMs - clipStart));
              const endMs = Math.min(clipLen, localPlayhead + preset.defaultDurationMs);
              const actionId = createId<'action'>('actn');
              const newAction: Extract<Action, { category: 'style' }> = {
                id: actionId,
                sceneId,
                name: preset.label,
                enabled: true,
                target: { kind: 'object', objectId: primary.id },
                schedule: {
                  kind: 'objectTime',
                  ownerObjectId: primary.id,
                  timing: {
                    kind: 'range',
                    range: { startMs: localPlayhead, endMs },
                    easing: preset.defaultEasing,
                  },
                },
                channelTracks: [],
                endBehavior:
                  preset.category === 'exit' || preset.category === 'text-exit' ? 'hold' : 'restore',
                category: 'style',
                spec: createDefaultStyleSpec(preset, primary),
              };
              setAnimError(null);
              dispatch({ type: 'addAction', action: newAction }, `Add ${preset.label}`);
              setAnimMenuOpen(false);
              setStyleAnchorEl(animAnchorRef.current);
              setEditingStyleActionId(actionId);
              openObjectTimeline(primary.id);
            }}
            onAssignCharacterAnim={(anim) => {
              assignAnimation(primary, anim);
              setAnimMenuOpen(false);
            }}
            onCreatePoseSequence={() => {
              setEditingAnimation(null);
              setCreatingAnim(true);
              setAnimMenuOpen(false);
            }}
          />

          {editingStyleActionId &&
            doc.actions[editingStyleActionId]?.category === 'style' && (
              <StyleEditorPopover
                open={true}
                anchorEl={styleAnchorEl ?? animAnchorRef.current}
                action={doc.actions[editingStyleActionId] as Extract<Action, { category: 'style' }>}
                onClose={() => setEditingStyleActionId(null)}
                onUpdate={(next) =>
                  dispatch({ type: 'replaceAction', actionId: next.id, next }, `Edit ${next.name}`)
                }
              />
            )}
        </PropertySection>
      )}

      {/* 9b. Button Style Poses & Properties */}
      {primary.kind === 'button' && !caps.isMulti && (() => {
        const btn = primary.button;
        const btnPoseCtx = getPoseKeyframeContext(doc, sceneId, primary, playheadMs);
        const btnStyle = resolveButtonVisualStyle(
          btn,
          btnPoseCtx.evaluatedPoseId as unknown as typeof btn.styleId | undefined
        );
        const updateBtn = (patch: Partial<typeof btn>) => {
          dispatch(
            {
              type: 'updateSceneObject',
              objectId: primary.id,
              patch: { button: { ...btn, ...patch } } as Partial<SceneObject>,
            },
            'Update button'
          );
        };
        return (
          <>
            <PropertySection
              title="Button Style Poses"
              headerActions={
                <div className="property-field__header-actions">
                  <button
                    type="button"
                    className="cs-icon-btn"
                    title="Reset Style"
                    aria-label="Reset Style"
                    onClick={() => updateBtn(resetButtonStyleConfig(btn, btn.styleId))}
                  >
                    <RotateCcw size={13} />
                  </button>
                  <KeyframeButton
                    label="Button style pose"
                    state={btnPoseCtx.state}
                    tooltip={btnPoseCtx.tooltip}
                    onClick={() =>
                      togglePoseKeyframe(doc, sceneId, primary, playheadMs, dispatch)
                    }
                  />
                </div>
              }
            >
              <div className="cs-pose-grid">
                {BUTTON_STYLE_PRESETS.map((preset) => {
                  const isActive = btnStyle.styleId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className={`cs-pose-card ${isActive ? 'cs-pose-card--active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => {
                        if (btnPoseCtx.state === 'active' || btnPoseCtx.state === 'track') {
                          commitPoseSelection(
                            doc,
                            sceneId,
                            primary,
                            playheadMs,
                            preset.id as unknown as PoseId,
                            dispatch,
                            true
                          );
                        } else {
                          updateBtn(resetButtonStyleConfig(btn, preset.id));
                        }
                      }}
                    >
                      <svg width="64" height="24" viewBox="0 0 64 24" aria-hidden="true">
                        <rect
                          x="2"
                          y="2"
                          width="60"
                          height="20"
                          rx={Math.min(preset.cornerRadius, 10)}
                          fill={preset.fill}
                          stroke={preset.stroke}
                          strokeWidth={Math.min(preset.strokeWidth, 2)}
                        />
                        <text
                          x="32"
                          y="12"
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill={preset.textColor}
                          fontSize="8"
                          fontWeight={preset.fontWeight}
                        >
                          {preset.name.split(' ')[0]}
                        </text>
                      </svg>
                      <span className="cs-pose-card__name">{preset.name}</span>
                    </button>
                  );
                })}
              </div>
            </PropertySection>

            <PropertySection title="Button">
              <div className="cs-prop-row">
                <label className="cs-prop-row__label" htmlFor="cs-btn-label">Label</label>
                <input
                  id="cs-btn-label"
                  type="text"
                  className="cs-input"
                  value={btn.label}
                  onChange={(e) => updateBtn({ label: e.target.value })}
                />
              </div>
              <ColorPicker
                label="Fill"
                value={btnStyle.fill}
                onChange={(fill) => updateBtn({ fill })}
              />
              {btnStyle.gradientTo && (
                <ColorPicker
                  label="Gradient To"
                  value={btnStyle.gradientTo}
                  onChange={(gradientTo) => updateBtn({ gradientTo })}
                />
              )}
              <ColorPicker
                label="Stroke"
                value={btnStyle.stroke === 'transparent' ? '#000000' : btnStyle.stroke}
                onChange={(stroke) => updateBtn({ stroke })}
              />
              <NumericScrubInput
                label="Stroke W"
                value={btnStyle.strokeWidth}
                min={0}
                max={20}
                step={1}
                onChange={(strokeWidth) => updateBtn({ strokeWidth })}
              />
              <ColorPicker
                label="Text Color"
                value={btnStyle.textColor}
                onChange={(textColor) => updateBtn({ textColor })}
              />
              <NumericScrubInput
                label="Font Size"
                value={btnStyle.fontSize}
                min={8}
                max={140}
                step={1}
                onChange={(fontSize) => updateBtn({ fontSize })}
              />
              <div className="cs-prop-row">
                <label className="cs-prop-row__label" htmlFor="cs-btn-weight">Weight</label>
                <select
                  id="cs-btn-weight"
                  className="cs-select"
                  value={btnStyle.fontWeight}
                  onChange={(e) => updateBtn({ fontWeight: Number(e.target.value) })}
                >
                  <option value={400}>Regular (400)</option>
                  <option value={500}>Medium (500)</option>
                  <option value={600}>SemiBold (600)</option>
                  <option value={700}>Bold (700)</option>
                  <option value={800}>ExtraBold (800)</option>
                </select>
              </div>
              <NumericScrubInput
                label="Radius"
                value={btnStyle.cornerRadius}
                min={0}
                max={999}
                step={1}
                onChange={(cornerRadius) => updateBtn({ cornerRadius })}
              />
              <div className="cs-prop-row">
                <span className="cs-prop-row__label">Shadow</span>
                <SegmentedControl
                  ariaLabel="Button shadow"
                  value={btnStyle.shadowEnabled ? 'on' : 'off'}
                  options={[
                    { value: 'on', label: 'On' },
                    { value: 'off', label: 'Off' },
                  ]}
                  onChange={(v) => updateBtn({ shadowEnabled: v === 'on' })}
                />
              </div>
              <NumericScrubInput
                label="Pad X"
                value={btnStyle.paddingX}
                min={0}
                max={120}
                step={1}
                onChange={(paddingX) => updateBtn({ paddingX })}
              />
              <NumericScrubInput
                label="Pad Y"
                value={btnStyle.paddingY}
                min={0}
                max={120}
                step={1}
                onChange={(paddingY) => updateBtn({ paddingY })}
              />
            </PropertySection>
          </>
        );
      })()}

      {/* 10. Pose */}
      {caps.pose && isPoseCapableObj && poseOwnerAsset && (
        <PropertySection
          title="Pose"
          headerActions={
            <div className="property-field__header-actions">
              <input
                ref={poseUploadInputRef}
                type="file"
                multiple
                accept=".svg,image/*"
                className="cs-sr-only"
                onChange={(e) => {
                  const files = Array.from(e.target.files ?? []);
                  e.target.value = '';
                  if (files.length === 0) return;
                  const repo: BlobRepository =
                    mediaRepo && 'put' in mediaRepo
                      ? mediaRepo
                      : {
                          put: async () => {
                            throw new Error('Blob storage unavailable');
                          },
                          get: async () => null,
                          has: async () => false,
                          remove: async () => {},
                        };
                  void uploadPoseFilesToAsset(files, poseOwnerAsset.id, repo, dispatch).then(
                    (res) => {
                      if (res.errors.length > 0) setPoseStatus(res.errors.join(' · '));
                      else setPoseStatus(null);
                    }
                  );
                }}
              />
              <button
                type="button"
                className="cs-prop-section__add"
                title="Upload poses"
                aria-label="Upload poses"
                onClick={(e) => {
                  e.stopPropagation();
                  poseUploadInputRef.current?.click();
                }}
              >
                <Upload size={13} />
              </button>
              <KeyframeButton
                state={poseCtx?.state ?? 'unavailable'}
                label="Pose"
                tooltip={poseCtx?.tooltip}
                onClick={() => togglePoseKeyframe(doc, sceneId, primary, playheadMs, dispatch)}
              />
            </div>
          }
        >
          {poseStatus && <div className="property-field__empty">{poseStatus}</div>}
          <div className="property-field__pose-grid" role="group" aria-label="Character poses">
            {charPoses.map((pose) => {
              const inspectionPoseId =
                manualPoseInspection?.objectId === primary.id
                  ? manualPoseInspection.poseId
                  : undefined;
              const activePoseId =
                inspectionPoseId ??
                poseCtx?.evaluatedPoseId ??
                ('poseOverrideId' in primary ? primary.poseOverrideId : undefined) ??
                poseOwnerAsset.defaultPoseId ??
                charPoses[0]?.id;
              const isSelectedPose = activePoseId === pose.id;
              const isStoredPose = Boolean(doc.poses[pose.id]);

              return (
                <div key={pose.id} className="property-field__pose-wrap">
                  <button
                    type="button"
                    className="property-field__pose-card"
                    aria-pressed={isSelectedPose}
                    title={pose.name}
                    onClick={() => {
                      if (!isStoredPose) return;
                      setPreviewingAnimId(null);
                      const hasActiveSequenceAtPlayhead = localActions.some(
                        (a) =>
                          a.enabled &&
                          a.category === 'character' &&
                          a.schedule.timing.kind === 'range' &&
                          playheadMs >= a.schedule.timing.range.startMs &&
                          playheadMs < a.schedule.timing.range.endMs
                      );
                      if (!autoKeyframe && poseCtx?.state !== 'active' && hasActiveSequenceAtPlayhead) {
                        setManualPoseInspection({ objectId: primary.id, poseId: pose.id });
                        return;
                      }
                      setManualPoseInspection(null);
                      commitPoseSelection(
                        doc,
                        sceneId,
                        primary,
                        playheadMs,
                        pose.id,
                        dispatch,
                        autoKeyframe
                      );
                    }}
                  >
                    <PoseThumbnail pose={pose} doc={doc} />
                    {renamingPoseId === pose.id ? (
                      <input
                        type="text"
                        className="cs-panel-content__search-input cs-asset-card__rename"
                        aria-label={`Rename pose ${pose.name}`}
                        value={poseRenameDraft}
                        autoFocus
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => setPoseRenameDraft(e.target.value)}
                        onBlur={() => {
                          const trimmed = poseRenameDraft.trim();
                          if (trimmed && trimmed !== pose.name) {
                            dispatch({ type: 'updatePose', poseId: pose.id, patch: { name: trimmed } });
                          }
                          setRenamingPoseId(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.nativeEvent.isComposing) e.currentTarget.blur();
                          if (e.key === 'Escape') setRenamingPoseId(null);
                        }}
                      />
                    ) : (
                      <span>{pose.name}</span>
                    )}
                  </button>
                  {isStoredPose && (
                    <button
                      type="button"
                      className="cs-tool-btn property-field__pose-menu-btn"
                      title={`Options for ${pose.name}`}
                      aria-label={`Pose options for ${pose.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setPoseMenuAnchorEl(e.currentTarget);
                        setPoseMenuId((cur) => (cur === pose.id ? null : pose.id));
                      }}
                    >
                      <MoreHorizontal size={12} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {poseMenuId && doc.poses[poseMenuId] && (
            <PropertyPopover
              open={true}
              anchorEl={poseMenuAnchorEl}
              title={doc.poses[poseMenuId]!.name}
              width={180}
              onClose={() => setPoseMenuId(null)}
            >
              {(() => {
                const targetPose = doc.poses[poseMenuId]!;
                const idx = charPoses.findIndex((p) => p.id === targetPose.id);
                const isDefault = poseOwnerAsset.defaultPoseId === targetPose.id;
                return (
                  <div className="cs-asset-menu">
                    <button
                      type="button"
                      className="cs-asset-menu__item"
                      onClick={() => {
                        setRenamingPoseId(targetPose.id);
                        setPoseRenameDraft(targetPose.name);
                        setPoseMenuId(null);
                      }}
                    >
                      Rename
                    </button>
                    <button
                      type="button"
                      className="cs-asset-menu__item"
                      onClick={() => {
                        setAligningPoseId(targetPose.id);
                        setPoseMenuId(null);
                      }}
                    >
                      Align pose…
                    </button>
                    {idx > 0 && (
                      <button
                        type="button"
                        className="cs-asset-menu__item"
                        onClick={() => {
                          const ids = charPoses.map((p) => p.id);
                          [ids[idx - 1], ids[idx]] = [ids[idx]!, ids[idx - 1]!];
                          dispatch({ type: 'reorderPoses', assetId: poseOwnerAsset.id, poseIds: ids });
                          setPoseMenuId(null);
                        }}
                      >
                        Move earlier
                      </button>
                    )}
                    {idx >= 0 && idx < charPoses.length - 1 && (
                      <button
                        type="button"
                        className="cs-asset-menu__item"
                        onClick={() => {
                          const ids = charPoses.map((p) => p.id);
                          [ids[idx], ids[idx + 1]] = [ids[idx + 1]!, ids[idx]!];
                          dispatch({ type: 'reorderPoses', assetId: poseOwnerAsset.id, poseIds: ids });
                          setPoseMenuId(null);
                        }}
                      >
                        Move later
                      </button>
                    )}
                    {!isDefault && (
                      <button
                        type="button"
                        className="cs-asset-menu__item cs-asset-menu__item--danger"
                        onClick={() => {
                          const res = dispatch({
                            type: 'deletePose',
                            assetId: poseOwnerAsset.id,
                            poseId: targetPose.id,
                          });
                          if (!res.ok) {
                            setDeletingPoseId(targetPose.id);
                            setReplacementPoseId(
                              poseOwnerAsset.defaultPoseId ??
                                charPoses.find((p) => p.id !== targetPose.id)?.id ??
                                ''
                            );
                          }
                          setPoseMenuId(null);
                        }}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                );
              })()}
            </PropertyPopover>
          )}

          {aligningPoseId && doc.poses[aligningPoseId] && (
            <PropertyPopover
              open={true}
              anchorEl={poseMenuAnchorEl}
              title={`Align ${doc.poses[aligningPoseId]!.name}`}
              width={240}
              onClose={() => setAligningPoseId(null)}
            >
              {(() => {
                const p = doc.poses[aligningPoseId]!;
                const defaultPose = poseOwnerAsset.defaultPoseId
                  ? doc.poses[poseOwnerAsset.defaultPoseId]
                  : undefined;
                const off = p.offset ?? { x: 0, y: 0 };
                const sc = p.scale ?? 1;
                return (
                  <div className="cs-pose-align">
                    <div className="cs-pose-align__preview">
                      {defaultPose && defaultPose.id !== p.id && (
                        <div className="cs-pose-align__ghost" aria-hidden="true">
                          <PoseThumbnail pose={defaultPose} doc={doc} />
                        </div>
                      )}
                      <div className="cs-pose-align__current">
                        <PoseThumbnail pose={p} doc={doc} />
                      </div>
                      <div className="cs-pose-align__baseline" />
                    </div>
                    <label className="cs-role-field">
                      <span>Offset X ({off.x}px)</span>
                      <input
                        type="range"
                        min={-80}
                        max={80}
                        value={off.x}
                        onChange={(e) =>
                          dispatch({
                            type: 'updatePose',
                            poseId: p.id,
                            patch: { offset: { x: Number(e.target.value), y: off.y } },
                          })
                        }
                      />
                    </label>
                    <label className="cs-role-field">
                      <span>Offset Y ({off.y}px)</span>
                      <input
                        type="range"
                        min={-80}
                        max={80}
                        value={off.y}
                        onChange={(e) =>
                          dispatch({
                            type: 'updatePose',
                            poseId: p.id,
                            patch: { offset: { x: off.x, y: Number(e.target.value) } },
                          })
                        }
                      />
                    </label>
                    <label className="cs-role-field">
                      <span>Scale ({Math.round(sc * 100)}%)</span>
                      <input
                        type="range"
                        min={0.5}
                        max={1.5}
                        step={0.05}
                        value={sc}
                        onChange={(e) =>
                          dispatch({
                            type: 'updatePose',
                            poseId: p.id,
                            patch: { scale: Number(e.target.value) },
                          })
                        }
                      />
                    </label>
                  </div>
                );
              })()}
            </PropertyPopover>
          )}

          {deletingPoseId && doc.poses[deletingPoseId] && (
            <div className="cs-pose-delete-guard">
              <div className="property-field__empty">
                "{doc.poses[deletingPoseId]!.name}" is used in animations or keyframes. Replace with:
              </div>
              <div className="cs-role-row">
                <select
                  aria-label="Replacement pose"
                  className="cs-canvas-toolbar__select"
                  value={replacementPoseId}
                  onChange={(e) => setReplacementPoseId(e.target.value)}
                >
                  {charPoses
                    .filter((p) => p.id !== deletingPoseId)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                </select>
                <button
                  type="button"
                  className="cs-tool-btn"
                  onClick={() => setDeletingPoseId(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="cs-btn-primary"
                  disabled={!replacementPoseId}
                  onClick={() => {
                    dispatch({
                      type: 'deletePose',
                      assetId: poseOwnerAsset.id,
                      poseId: deletingPoseId as typeof poseOwnerAsset.defaultPoseId & string,
                      replacementPoseId: replacementPoseId as typeof poseOwnerAsset.defaultPoseId & string,
                    });
                    setDeletingPoseId(null);
                  }}
                >
                  Replace & Delete
                </button>
              </div>
            </div>
          )}
        </PropertySection>
      )}
    </div>
  );
};
