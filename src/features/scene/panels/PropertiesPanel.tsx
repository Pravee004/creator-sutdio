import { OpacityKeyframes } from './OpacityKeyframes';
import { ImageThumbnail } from '../../../components/render/ImageThumbnail';
import { assignAnimation } from '../../../application/assignAnimation';
import { AppearancePresets } from './AppearancePresets';
import { addObjectAction } from '../../../application/addObjectAction';
import { PoseSequenceEditor } from './PoseSequenceEditor';
import { ArtworkThumbnail } from '../../../components/render/ArtworkRenderer';
import { ActionAudition } from './ActionAudition';
import { ActionShelf } from './ActionShelf';
import { ClipTiming } from './ClipTiming';
import { AudioProperties } from './AudioProperties';
import { ActivitySetup } from './ActivitySetup';
import React, { useState } from 'react';
import {
  ChevronLeft,
  Crosshair,
  FlipHorizontal2,
  FlipVertical2,
  Play,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { createId } from '../../../domain/ids';
import type {
  Action,
  Activity,
  CharacterAnimation,
  Easing,
  SceneId,
  SceneObject,
} from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { PropertySection } from '../../../components/ui/PropertySection';
import { NumericScrubInput } from '../../../components/ui/NumericScrubInput';
import { SliderValue } from '../../../components/ui/SliderValue';
import { SegmentedControl } from '../../../components/ui/SegmentedControl';
import { ColorPicker } from '../../../components/ui/ColorPicker';
import { Toggle } from '../../../components/ui/Toggle';
import { VisualPresetPicker } from '../../../components/ui/VisualPresetPicker';
import { createRuleForActivityState, getRulesForActivity } from '../../../engines/events';
import { getObjectClip, getObjectLocalActions } from '../../../engines/timeline';
import './Panels.scss';

export interface PropertiesPanelProps {
  onOpenPreview?: (mode: 'scene' | 'project' | 'test', activityId?: Activity['id']) => void;
}

const EASING_PRESETS: { value: Easing; label: string }[] = [
  { value: 'linear', label: 'Linear' },
  { value: 'easeIn', label: 'Ease In' },
  { value: 'easeOut', label: 'Ease Out' },
  { value: 'easeInOut', label: 'Ease InOut' },
];

const SIZE_PRESETS: { label: string; size: number }[] = [
  { label: 'XS', size: 96 },
  { label: 'S', size: 160 },
  { label: 'M', size: 240 },
  { label: 'L', size: 360 },
  { label: 'XL', size: 520 },
];

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({ onOpenPreview }) => {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);

  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const selectedObjectIds = useEditorStore((s) => s.selectedObjectIds);
  const selectedActivityId = useEditorStore((s) => s.selectedActivityId);
  const selectedClipId = useEditorStore(s => s.selectedClipId);
  const selectedActionId = useEditorStore((s) => s.selectedActionId);
  const selectedInteractionState = useEditorStore((s) => s.selectedInteractionState);
  const selectAction = useEditorStore((s) => s.selectAction);
  const startCanvasPick = useEditorStore((s) => s.startCanvasPick);

  const [addActionKind, setAddActionKind] = useState<'none' | 'motion' | 'appearance' | 'feedback'>('none');
  const [creatingAnim, setCreatingAnim] = useState(false);
  const [editingAnimation,setEditingAnimation] = useState<CharacterAnimation['id'] | null>(null);

  if (!doc || !activeSceneId || !doc.scenes[activeSceneId]) return null;
  const scene = doc.scenes[activeSceneId]!;

  const audio = selectedClipId && doc.clips[selectedClipId];
  if (audio && audio.kind === 'audio' && !selectedObjectIds.length && !selectedActivityId) {
    const asset = doc.assets[audio.assetId];
    if (asset?.kind === 'audio') return <AudioProperties clip={audio} asset={asset} locked={Boolean(doc.tracks[audio.trackId]?.editorLocked)}/>;
  }

  // 1. Focused Action Editor (when an ActionCard is clicked)
  if (selectedActionId && doc.actions[selectedActionId]) {
    const action = doc.actions[selectedActionId]!;
    const timing = action.schedule.timing;
    const startMs = timing.kind === 'range' ? timing.range.startMs : timing.atMs;
    const endMs = timing.kind === 'range' ? timing.range.endMs : timing.atMs;

    return (
      <div className="cs-panel-content">
        <div className="cs-panel-content__header">
          <button type="button" className="cs-btn cs-btn--sm" onClick={() => selectAction(null)}>
            <ChevronLeft size={14} />
            <span>Back</span>
          </button>
          <h2 className="cs-panel-content__title">{action.name}</h2>
          <button
            type="button"
            className="cs-tool-btn cs-tool-btn--danger"
            aria-label="Delete action"
            onClick={() => {
              dispatch({ type: 'deleteAction', actionId: action.id });
              selectAction(null);
            }}
          >
            <Trash2 size={14} />
          </button>
        </div>

        <ActionAudition key={action.id + ':' + startMs + ':' + endMs} action={action} project={doc}/>
        <PropertySection title={action.category === 'motion' ? 'Motion controls' : action.category === 'appearance' ? 'Appearance controls' : action.category === 'character' ? 'Animation controls' : 'Action controls'}>
          <Toggle
            label="Enabled"
            checked={action.enabled}
            onChange={(enabled) =>
              dispatch({ type: 'replaceAction', actionId: action.id, next: { ...action, enabled } })
            }
          />
          <SegmentedControl
            ariaLabel="End behavior"
            value={action.endBehavior}
            options={[
              { value: 'hold', label: 'Hold' },
              { value: 'restore', label: 'Restore' },
            ]}
            onChange={(endBehavior) =>
              dispatch({ type: 'replaceAction', actionId: action.id, next: { ...action, endBehavior } })
            }
          />

          {action.category === 'motion' && action.spec.type === 'move' && (
            <>
              <div className="cs-prop-row">
                <span className="cs-prop-row__label">Destination</span>
                <button
                  type="button"
                  className="cs-btn cs-btn--sm"
                  onClick={() =>
                    startCanvasPick({
                      label: 'Click a destination point on canvas',
                      onPickPoint: (x, y) => {
                        if (action.category === 'motion' && action.spec.type === 'move') {
                          dispatch({
                            type: 'replaceAction',
                            actionId: action.id,
                            next: {
                              ...action,
                              spec: { ...action.spec, destination: { kind: 'point', position: { x, y } } },
                            },
                          });
                        }
                      },
                    })
                  }
                >
                  <Crosshair size={13} />
                  <span>Pick on Canvas</span>
                </button>
              </div>
              {action.spec.destination.kind === 'point' && (
                <div className="cs-prop-row__grid-2">
                  <NumericScrubInput
                    label="X"
                    value={action.spec.destination.position.x}
                    onChange={(x) => {
                      if (action.category === 'motion' && action.spec.type === 'move' && action.spec.destination.kind === 'point') {
                        dispatch({
                          type: 'replaceAction',
                          actionId: action.id,
                          next: {
                            ...action,
                            spec: { ...action.spec, destination: { kind: 'point', position: { ...action.spec.destination.position, x } } },
                          },
                        });
                      }
                    }}
                  />
                  <NumericScrubInput
                    label="Y"
                    value={action.spec.destination.position.y}
                    onChange={(y) => {
                      if (action.category === 'motion' && action.spec.type === 'move' && action.spec.destination.kind === 'point') {
                        dispatch({
                          type: 'replaceAction',
                          actionId: action.id,
                          next: {
                            ...action,
                            spec: { ...action.spec, destination: { kind: 'point', position: { ...action.spec.destination.position, y } } },
                          },
                        });
                      }
                    }}
                  />
                </div>
              )}
            </>
          )}

          {action.category === 'motion' && action.spec.type === 'rotate' && (
            <>
              <SegmentedControl
                ariaLabel="Rotate mode"
                value={action.spec.mode}
                options={[
                  { value: 'by', label: 'By' },
                  { value: 'to', label: 'To' },
                ]}
                onChange={(mode) => {
                  if (action.category === 'motion' && action.spec.type === 'rotate') {
                    dispatch({ type: 'replaceAction', actionId: action.id, next: { ...action, spec: { ...action.spec, mode } } });
                  }
                }}
              />
              <NumericScrubInput
                label="Angle"
                value={action.spec.angleDeg}
                unit="°"
                onChange={(angleDeg) => {
                  if (action.category === 'motion' && action.spec.type === 'rotate') {
                    dispatch({ type: 'replaceAction', actionId: action.id, next: { ...action, spec: { ...action.spec, angleDeg } } });
                  }
                }}
              />
            </>
          )}

          {action.category === 'motion' && (action.spec.type === 'bounce' || action.spec.type === 'shake') && (
            <>
              <SegmentedControl
                ariaLabel="Speed"
                value={action.spec.speed}
                options={[
                  { value: 'slow', label: 'Slow' },
                  { value: 'normal', label: 'Normal' },
                  { value: 'fast', label: 'Fast' },
                ]}
                onChange={(speed) => {
                  if (action.category === 'motion' && (action.spec.type === 'bounce' || action.spec.type === 'shake')) {
                    dispatch({ type: 'replaceAction', actionId: action.id, next: { ...action, spec: { ...action.spec, speed } } });
                  }
                }}
              />
              <SliderValue
                label="Distance"
                value={action.spec.distance}
                min={4}
                max={120}
                unit="px"
                onChange={(distance) => {
                  if (action.category === 'motion' && (action.spec.type === 'bounce' || action.spec.type === 'shake')) {
                    dispatch({ type: 'replaceAction', actionId: action.id, next: { ...action, spec: { ...action.spec, distance } } });
                  }
                }}
              />
            </>
          )}

          {action.category === 'motion' && action.spec.type === 'moveAlongPath' && <Toggle label="Orient to path"
            checked={action.spec.orientToPath} onChange={orientToPath=>{if(action.spec.type==='moveAlongPath')dispatch({type:'replaceAction',actionId:action.id,next:{...action,spec:{...action.spec,orientToPath}}});}}/>}
          {action.category === 'motion' && action.spec.type === 'scale' && (
            <div className="cs-prop-row__grid-2">{(['scaleX','scaleY'] as const).map(axis =>
              <NumericScrubInput key={axis} label={axis === 'scaleX' ? 'Width' : 'Height'} unit="%" min={1}
                value={action.spec.type === 'scale' ? action.spec[axis] * 100 : 100} onChange={pct => {
                  if(action.spec.type === 'scale') dispatch({type:'replaceAction',actionId:action.id,next:{...action,spec:{...action.spec,[axis]:pct/100}}});
                }}/>)}</div>
          )}
          {action.category === 'motion' && action.spec.type === 'flip' && <SegmentedControl ariaLabel="Flip axis" value={action.spec.axis}
            options={[{value:'horizontal',label:'Horizontal',icon:<FlipHorizontal2 size={13}/>},{value:'vertical',label:'Vertical',icon:<FlipVertical2 size={13}/>}]} onChange={axis => {
              if(action.spec.type === 'flip') dispatch({type:'replaceAction',actionId:action.id,next:{...action,spec:{...action.spec,axis}}});
            }}/>}
          {action.category === 'motion' && action.spec.type === 'bounce' && <>
            <SegmentedControl ariaLabel="Bounce direction" value={action.spec.direction} options={[
              {value:'up',label:'Up'},{value:'down',label:'Down'},{value:'horizontal',label:'Sideways'}]}
              onChange={direction => { if(action.spec.type === 'bounce') dispatch({type:'replaceAction',actionId:action.id,next:{...action,spec:{...action.spec,direction}}}); }}/>
            <Toggle label="Squash and stretch" checked={action.spec.squashStretch} onChange={squashStretch => {
              if(action.spec.type === 'bounce') dispatch({type:'replaceAction',actionId:action.id,next:{...action,spec:{...action.spec,squashStretch}}});
            }}/></>}
          {action.category === 'motion' && action.spec.type === 'shake' && <SegmentedControl ariaLabel="Shake axis" value={action.spec.axis}
            options={[{value:'horizontal',label:'X'},{value:'vertical',label:'Y'},{value:'both',label:'XY'},{value:'rotation',label:'Rotate'}]} onChange={axis => {
              if(action.spec.type === 'shake') dispatch({type:'replaceAction',actionId:action.id,next:{...action,spec:{...action.spec,axis}}});
            }}/>}
          {action.category==='character' && action.spec.type==='playAnimation' && <label className="cs-role-field">Sequence
            <select aria-label="Assigned animation" value={action.spec.animationId} onChange={e=>{const anim=Object.values(doc.animations).find(a=>a?.id===e.target.value);
              if(anim)dispatch({type:'replaceAction',actionId:action.id,next:{...action,name:'Play '+anim.name,spec:{type:'playAnimation',animationId:anim.id}}});}}>
              {Object.values(doc.animations).filter(a=>{const obj=action.target.kind==='object'?doc.objects[action.target.objectId]:undefined;
                return a && obj?.kind==='character' && a.characterAssetId===obj.assetId;}).map(a=>a&&<option key={a.id} value={a.id}>{a.name}</option>)}
            </select></label>}
          <OpacityKeyframes key={action.id} action={action} doc={doc}/>
          {action.category === 'appearance' && !action.channelTracks.some(c=>c.property==='opacity' && c.keyframes.length) && <AppearancePresets action={action}/>}
          {action.category === 'appearance' && action.spec.type === 'changeColor' && <ColorPicker label="Target color" value={action.spec.color}
            onChange={color=>{if(action.spec.type==='changeColor')dispatch({type:'replaceAction',actionId:action.id,next:{...action,spec:{...action.spec,color}}});}}/>}
          {action.category === 'appearance' && action.spec.type === 'changeText' && <label className="cs-role-field">Replacement text
            <textarea aria-label="Replacement text" key={action.id+action.spec.text} className="cs-design-panel__text" defaultValue={action.spec.text} onBlur={e=>{
              if(action.spec.type==='changeText' && e.target.value!==action.spec.text)dispatch({type:'replaceAction',actionId:action.id,next:{...action,spec:{...action.spec,text:e.target.value}}});
            }}/></label>}
          {action.category === 'appearance' && action.spec.type === 'changeImage' && <div className="cs-image-choices" role="group" aria-label="Replacement image">
            {Object.values(doc.assets).filter(asset=>asset?.kind==='image').map(asset=>asset?.kind==='image' && <button key={asset.id} type="button"
              className="cs-image-choices__item" aria-pressed={action.spec.type==='changeImage' && action.spec.assetId===asset.id}
              onClick={()=>{if(action.spec.type==='changeImage')dispatch({type:'replaceAction',actionId:action.id,next:{...action,spec:{...action.spec,assetId:asset.id}}});}}>
              <ImageThumbnail asset={asset}/><span>{asset.name}</span></button>)}
          </div>}
          {action.category === 'appearance' && action.spec.type === 'changePose' && <div className="cs-pose-sequence__frames">
            {Object.values(doc.poses).filter(p=>{const obj=action.target.kind==='object'?doc.objects[action.target.objectId]:undefined;return p && obj?.kind==='character' && p.characterAssetId===obj.assetId;})
              .map(p=>p && <button type="button" key={p.id} className="cs-pose-sequence__frame" aria-pressed={action.spec.type==='changePose'&&p.id===action.spec.poseId}
              onClick={()=>{if(action.spec.type==='changePose')dispatch({type:'replaceAction',actionId:action.id,next:{...action,spec:{...action.spec,poseId:p.id}}});}}>
              <ArtworkThumbnail artwork={doc.artworks[p.artworkId]}/><span>{p.name}</span></button>)}
          </div>}
          {action.category === 'appearance' && action.spec.type === 'changeOpacity' && !action.channelTracks.some(c=>c.property==='opacity' && c.keyframes.length) && <SliderValue label="Target opacity" unit="%" min={0} max={100}
            value={action.spec.opacity * 100} onChange={pct => {
              if(action.spec.type === 'changeOpacity') dispatch({type:'replaceAction',actionId:action.id,next:{...action,spec:{...action.spec,opacity:pct/100}}});
            }}/>}
          {action.category === 'appearance' && action.spec.type === 'highlight' && (
            <>
              <ColorPicker
                label="Color"
                value={action.spec.color}
                onChange={(color) => {
                  if (action.category === 'appearance' && action.spec.type === 'highlight') {
                    dispatch({ type: 'replaceAction', actionId: action.id, next: { ...action, spec: { ...action.spec, color } } });
                  }
                }}
              />
              <SliderValue
                label="Intensity"
                value={Math.round(action.spec.intensity * 100)}
                min={10}
                max={100}
                unit="%"
                onChange={(pct) => {
                  if (action.category === 'appearance' && action.spec.type === 'highlight') {
                    dispatch({ type: 'replaceAction', actionId: action.id, next: { ...action, spec: { ...action.spec, intensity: pct / 100 } } });
                  }
                }}
              />
            </>
          )}

          {action.category === 'data' && action.spec.type === 'modifyVariable' && (
            <NumericScrubInput
              label="Delta"
              value={action.spec.value.kind === 'literal' && typeof action.spec.value.value === 'number' ? action.spec.value.value : 10}
              onChange={(val) => {
                if (action.category === 'data' && action.spec.type === 'modifyVariable') {
                  dispatch({
                    type: 'replaceAction',
                    actionId: action.id,
                    next: { ...action, spec: { ...action.spec, value: { kind: 'literal', value: val } } },
                  });
                }
              }}
            />
          )}

          {timing.kind === 'range' && !action.channelTracks.some(c=>c.property==='opacity' && c.keyframes.length) && (
            <VisualPresetPicker
              label="Easing"
              value={timing.easing}
              options={EASING_PRESETS.map(preset => ({ ...preset, preview: <svg className="cs-easing-curve" viewBox="0 0 36 18" aria-hidden="true">
                <path d={{linear:'M2 16L34 2',easeIn:'M2 16Q26 16 34 2',easeOut:'M2 16Q10 2 34 2',easeInOut:'M2 16C22 16 14 2 34 2'}[preset.value as 'linear' | 'easeIn' | 'easeOut' | 'easeInOut']}/>
              </svg> }))}
              columns={2}
              onChange={(easing) =>
                dispatch({
                  type: 'replaceAction',
                  actionId: action.id,
                  next: {
                    ...action,
                    schedule: {
                      ...action.schedule,
                      timing: { ...timing, easing },
                    },
                  },
                })
              }
            />
          )}
        </PropertySection>

        <PropertySection title="Timing (Synchronized with Timeline)">
          <div className="cs-prop-row__grid-2">
            <NumericScrubInput
              label="Start"
              value={startMs}
              min={0}
              step={100}
              unit="ms"
              onChange={(s) => {
                if (timing.kind === 'instant') {
                  dispatch({type:'replaceAction',actionId:action.id,next:{...action,schedule:{...action.schedule,timing:{...timing,atMs:Math.round(s)}}}});
                } else {
                  dispatch({
                    type: 'replaceAction',
                    actionId: action.id,
                    next: {
                      ...action,
                      schedule: {
                        ...action.schedule,
                        timing: { ...timing, range: { startMs: s, endMs: Math.max(s + 100, endMs) } },
                      },
                    },
                  });
                }
              }}
            />
            {timing.kind === 'range' && (
              <NumericScrubInput
                label="End"
                value={endMs}
                min={startMs + 100}
                step={100}
                unit="ms"
                onChange={(e) =>
                  dispatch({
                    type: 'replaceAction',
                    actionId: action.id,
                    next: {
                      ...action,
                      schedule: {
                        ...action.schedule,
                        timing: { ...timing, range: { startMs, endMs: Math.max(startMs + 100, e) } },
                      },
                    },
                  })
                }
              />
            )}
          </div>
        </PropertySection>
      </div>
    );
  }

  // 2. Activity Inspector (when an Activity is selected)
  if (selectedActivityId && doc.activities[selectedActivityId]) {
    const activity = doc.activities[selectedActivityId]!;
    const activityClip = Object.values(doc.clips).find(clip => clip?.kind === 'interactive' && clip.activityId === activity.id);
    const stateBuckets = getRulesForActivity(doc, activity.id);
    const activeStateRules = stateBuckets[selectedInteractionState] ?? [];
    const sceneObjects = Object.values(doc.objects).filter((o): o is SceneObject => Boolean(o && o.sceneId === activeSceneId));

    const addFeedbackAction = (kind: 'score10' | 'highlight' | 'shake' | 'clap') => {
      let rule = activeStateRules[0];
      if (!rule) {
        const ruleId = createId<'rule'>('rule');
        rule = createRuleForActivityState(activeSceneId, activity.id, selectedInteractionState, ruleId);
        dispatch({ type: 'addRule', rule });
      }
      const actionId = createId<'action'>('actn');
      let action: Action;
      const scoreVar = Object.values(doc.variables).find((v) => v?.valueType === 'number');
      const firstObj = sceneObjects[0];

      if (kind === 'score10' && scoreVar) {
        action = {
          id: actionId,
          sceneId: activeSceneId,
          name: `${scoreVar.name} + 10`,
          enabled: true,
          target: { kind: 'none' },
          schedule: { kind: 'event', delayMs: 0, timing: { kind: 'instant', atMs: 0 } },
          channelTracks: [],
          endBehavior: 'hold',
          category: 'data',
          spec: { type: 'modifyVariable', variableId: scoreVar.id, op: 'increase', value: { kind: 'literal', value: 10 } },
        };
      } else if (kind === 'shake') {
        action = {
          id: actionId,
          sceneId: activeSceneId,
          name: 'Shake Object',
          enabled: true,
          target: { kind: 'eventObject' },
          schedule: { kind: 'event', delayMs: 0, timing: { kind: 'range', range: { startMs: 0, endMs: 600 }, easing: 'linear' } },
          channelTracks: [],
          endBehavior: 'restore',
          category: 'motion',
          spec: { type: 'shake', axis: 'horizontal', distance: 16, speed: 'fast' },
        };
      } else {
        action = {
          id: actionId,
          sceneId: activeSceneId,
          name: 'Highlight Target',
          enabled: true,
          target: firstObj ? { kind: 'object', objectId: firstObj.id } : { kind: 'eventObject' },
          schedule: { kind: 'event', delayMs: 0, timing: { kind: 'range', range: { startMs: 0, endMs: 1000 }, easing: 'easeOut' } },
          channelTracks: [],
          endBehavior: 'restore',
          category: 'appearance',
          spec: { type: 'highlight', style: 'glow', color: '#56B89D', intensity: 0.85, width: 6 },
        };
      }

      dispatch({ type: 'addAction', action });
      const nextRule = structuredClone(rule);
      if (!nextRule.then[0]) {
        nextRule.then.push({ id: `grp_${rule.id}`, mode: 'parallel', actionIds: [actionId], wait: 'all' });
      } else {
        nextRule.then[0].actionIds.push(actionId);
      }
      dispatch({ type: 'replaceRule', ruleId: rule.id, next: nextRule });
      setAddActionKind('none');
    };

    return (
      <div className="cs-panel-content">
        <div className="cs-panel-content__header">
          <div>
            <h2 className="cs-panel-content__title">{activity.name}</h2>
            <div className="cs-list-item__meta">{activity.kind}</div>
          </div>
          {onOpenPreview && (
            <button
              type="button"
              className="cs-btn cs-btn--sm cs-btn--primary"
              onClick={() => onOpenPreview('test', activity.id)}
            >
              <Play size={13} />
              <span>Test</span>
            </button>
          )}
        </div>

        <PropertySection title="Participants & Roles">
          {activity.kind === 'tapClick' && (
            <>
              <div className="cs-prop-row">
                <span className="cs-prop-row__label">Interactive Objects</span>
                <button
                  type="button"
                  className="cs-btn cs-btn--sm"
                  onClick={() =>
                    startCanvasPick({
                      label: 'Click an object on canvas to add to Tap/Click',
                      onPickObject: (oid) => {
                        const next = structuredClone(activity);
                        if (next.kind === 'tapClick' && !next.config.objectIds.includes(oid)) {
                          next.config.objectIds.push(oid);
                          dispatch({ type: 'replaceActivity', activityId: activity.id, next });
                        }
                      },
                    })
                  }
                >
                  <Crosshair size={13} />
                  <span>Pick Object</span>
                </button>
              </div>
              {activity.config.objectIds.map((oid) => {
                const obj = doc.objects[oid];
                if (!obj) return null;
                const isCorrect =
                  activity.config.validation.kind === 'correctObjects' &&
                  activity.config.validation.correctObjectIds.includes(oid);
                return (
                  <div key={oid} className="cs-list-item">
                    <span className="cs-list-item__name">{obj.name}</span>
                    <button
                      type="button"
                      className={`cs-btn cs-btn--sm ${isCorrect ? 'cs-btn--primary' : ''}`}
                      onClick={() => {
                        const next = structuredClone(activity);
                        if (next.kind === 'tapClick' && next.config.validation.kind === 'correctObjects') {
                          const list = next.config.validation.correctObjectIds;
                          const idx = list.indexOf(oid);
                          if (idx >= 0) list.splice(idx, 1);
                          else list.push(oid);
                          dispatch({ type: 'replaceActivity', activityId: activity.id, next });
                        }
                      }}
                    >
                      {isCorrect ? 'Correct' : 'Distractor'}
                    </button>
                  </div>
                );
              })}
            </>
          )}

          <ActivitySetup key={activity.id} activity={activity} project={doc} />
        </PropertySection>

        {activityClip && <ClipTiming clip={activityClip} blocking={activity.activation === 'blocking'} />}
        <PropertySection title="Lifecycle & Grading">
          <SegmentedControl
            ariaLabel="Activation mode"
            value={activity.activation}
            options={[
              { value: 'blocking', label: 'Pause & Wait' },
              { value: 'nonBlocking', label: 'Continue' },
            ]}
            onChange={(activation) =>
              dispatch({ type: 'replaceActivity', activityId: activity.id, next: { ...activity, activation } })
            }
          />
          <SegmentedControl
            ariaLabel="Submission mode"
            value={activity.submission.mode}
            options={[
              { value: 'instant', label: 'Instant' },
              { value: 'manual', label: 'Submit Button' },
            ]}
            onChange={(mode) =>
              dispatch({
                type: 'replaceActivity',
                activityId: activity.id,
                next: { ...activity, submission: { ...activity.submission, mode } },
              })
            }
          />
          <Toggle
            label="Allow Retries"
            checked={activity.retries.allowed}
            onChange={(allowed) =>
              dispatch({
                type: 'replaceActivity',
                activityId: activity.id,
                next: { ...activity, retries: { ...activity.retries, allowed } },
              })
            }
          />
        </PropertySection>

        <PropertySection
          title={`State: ${selectedInteractionState.toUpperCase()}`}
          onAdd={() => setAddActionKind(addActionKind === 'feedback' ? 'none' : 'feedback')}
          addLabel="Add feedback action"
        >
          {addActionKind === 'feedback' && (
            <div className="cs-panel-content__pills">
              <button type="button" className="cs-panel-content__pill" disabled={!Object.values(doc.variables).some(v => v?.valueType === 'number')} title="Requires a number variable" onClick={() => addFeedbackAction('score10')}>
                + Score +10
              </button>
              <button type="button" className="cs-panel-content__pill" onClick={() => addFeedbackAction('highlight')}>
                + Highlight
              </button>
              <button type="button" className="cs-panel-content__pill" onClick={() => addFeedbackAction('shake')}>
                + Shake Wrong
              </button>
            </div>
          )}
          {activeStateRules.length === 0 ? (
            <div className="cs-list-item__meta">No actions for {selectedInteractionState}. Click + to add.</div>
          ) : (
            activeStateRules.flatMap((r) =>
              r.then.flatMap((g) =>
                g.actionIds.map((aid) => {
                  const actn = doc.actions[aid];
                  if (!actn) return null;
                  return (
                    <div
                      key={aid}
                      className="cs-list-item"
                      role="button"
                      tabIndex={0}
                      onClick={() => selectAction(aid)}
                    >
                      <span className="cs-list-item__name">{actn.name}</span>
                      <span className="cs-list-item__meta">{actn.category}</span>
                    </div>
                  );
                })
              )
            )
          )}
        </PropertySection>
      </div>
    );
  }

  // 3. Object Inspector (when SceneObject(s) selected)
  if (selectedObjectIds.length > 0) {
    const primary = doc.objects[selectedObjectIds[0]!];
    if (!primary) return null;

    const canvasW = doc.settings.canvas.width;
    const canvasH = doc.settings.canvas.height;
    const xPct = Math.round((primary.transform.position.x / canvasW) * 1000) / 10;
    const yPct = Math.round((primary.transform.position.y / canvasH) * 1000) / 10;

    const localActions = getObjectLocalActions(doc, activeSceneId, primary.id);
    const motionActions = localActions.filter((a) => a.category === 'motion');
    const appearanceActions = localActions.filter((a) => a.category === 'appearance' || a.category === 'character');
    const clip = getObjectClip(doc, primary.id);

    const charAsset = primary.kind === 'character' ? doc.assets[primary.assetId] : undefined;
    const charPoses =
      charAsset?.kind === 'character'
        ? charAsset.poseIds.map((pid) => doc.poses[pid]).filter((p): p is NonNullable<typeof p> => Boolean(p))
        : [];
    const charAnims =
      charAsset?.kind === 'character'
        ? charAsset.animationIds.map((aid) => doc.animations[aid]).filter((a): a is NonNullable<typeof a> => Boolean(a))
        : [];

    return (
      <div className="cs-panel-content">
        <div className="cs-panel-content__header">
          <input key={primary.id + primary.name} className="cs-inspector-title" aria-label="Object name" defaultValue={primary.name} maxLength={120}
            onBlur={e=>{const name=e.target.value.trim();if(name && name!==primary.name)dispatch({type:'updateSceneObject',objectId:primary.id,patch:{name}});else e.target.value=primary.name;}}
            onKeyDown={e=>{if(e.key==='Enter'&&!e.nativeEvent.isComposing)e.currentTarget.blur();if(e.key==='Escape'){e.currentTarget.value=primary.name;e.currentTarget.blur();}}}/>
          <span className="cs-list-item__meta">{primary.kind}</span>
        </div>

        {(['motion','appearance'] as const).map(category => {
          const actions = category === 'motion' ? motionActions : appearanceActions;
          return <PropertySection key={category} title={category === 'motion' ? 'Motion' : 'Appearance actions'}
            badge={actions.length} addLabel={'Add ' + category + ' action'}
            onAdd={() => setAddActionKind(addActionKind === category ? 'none' : category)}>
            <ActionShelf object={primary} category={category} actions={actions} adding={addActionKind === category}
              onAdd={type => {addObjectAction(doc,primary,category,type);setAddActionKind('none');}} onSelect={id=>{selectAction(id);useEditorStore.getState().openObjectTimeline(primary.id);}}/>
          </PropertySection>;
        })}
        {primary.kind === 'character' && charAsset?.kind === 'character' && (
          <PropertySection
            title="Poses & Animations"
            onAdd={() => {setEditingAnimation(null);setCreatingAnim(v=>!v);}}
            addLabel="Create Pose Animation"
          >
            <div className="cs-pose-sequence__frames">
              {charPoses.map((p) => {
                const isSelectedPose = (primary.poseOverrideId ?? charAsset.defaultPoseId) === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    className="cs-pose-sequence__frame" aria-pressed={isSelectedPose}
                    onClick={() =>
                      dispatch({
                        type: 'updateSceneObject',
                        objectId: primary.id,
                        patch: { poseOverrideId: p.id } as Partial<SceneObject>,
                      })
                    }
                  >
                    <ArtworkThumbnail artwork={doc.artworks[p.artworkId]}/><span>{p.name}</span>
                  </button>
                );
              })}
            </div>

            {creatingAnim && <PoseSequenceEditor key={primary.id + (editingAnimation??'new')} asset={charAsset} poses={charPoses}
              project={doc} animation={editingAnimation?doc.animations[editingAnimation]:undefined} close={()=>{setCreatingAnim(false);setEditingAnimation(null);}}/>}

            {charAnims.map((anim) => (
              <div key={anim.id} className="cs-list-item">
                <button type="button" className="cs-btn cs-btn--sm" title={anim.origin==='custom'?'Edit sequence':'Use sequence as a new copy'}
                  onClick={()=>{setEditingAnimation(anim.id);setCreatingAnim(true);}}>{anim.name}</button>
                <button
                  type="button"
                  className="cs-btn cs-btn--sm"
                  aria-label={'Assign '+anim.name+' animation'}
                  onClick={()=>assignAnimation(primary,anim)}
                >
                  <Plus size={12} /> Assign
                </button>
              </div>
            ))}
          </PropertySection>
        )}
        {clip && <ClipTiming clip={clip}/>}
        <PropertySection title="Position & Size">
          <div className="cs-prop-row__grid-2">
            <NumericScrubInput
              label="X"
              value={xPct}
              unit="%"
              onChange={(pct) =>
                dispatch({
                  type: 'transformObjects',
                  objectIds: [primary.id],
                  transforms: [{ ...primary.transform, position: { ...primary.transform.position, x: Math.round((pct / 100) * canvasW) } }],
                })
              }
            />
            <NumericScrubInput
              label="Y"
              value={yPct}
              unit="%"
              onChange={(pct) =>
                dispatch({
                  type: 'transformObjects',
                  objectIds: [primary.id],
                  transforms: [{ ...primary.transform, position: { ...primary.transform.position, y: Math.round((pct / 100) * canvasH) } }],
                })
              }
            />
            <NumericScrubInput
              label="W"
              value={primary.transform.size.width}
              min={16}
              unit="px"
              onChange={(width) =>
                dispatch({
                  type: 'transformObjects',
                  objectIds: [primary.id],
                  transforms: [{ ...primary.transform, size: { ...primary.transform.size, width } }],
                })
              }
            />
            <NumericScrubInput
              label="H"
              value={primary.transform.size.height}
              min={16}
              unit="px"
              onChange={(height) =>
                dispatch({
                  type: 'transformObjects',
                  objectIds: [primary.id],
                  transforms: [{ ...primary.transform, size: { ...primary.transform.size, height } }],
                })
              }
            />
          </div>
          <div className="cs-panel-content__pills">
            {SIZE_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                className="cs-panel-content__pill"
                onClick={() =>
                  dispatch({
                    type: 'transformObjects',
                    objectIds: [primary.id],
                    transforms: [{ ...primary.transform, size: { width: p.size, height: p.size } }],
                  })
                }
              >
                {p.label}
              </button>
            ))}
          </div>
        </PropertySection>

        <PropertySection title="Transform">
          <div className="cs-prop-row">
            <NumericScrubInput
              label="Rot"
              value={primary.transform.rotationDeg}
              unit="°"
              onChange={(rotationDeg) =>
                dispatch({
                  type: 'transformObjects',
                  objectIds: [primary.id],
                  transforms: [{ ...primary.transform, rotationDeg }],
                })
              }
            />
            <button
              type="button"
              className="cs-tool-btn"
              title="Reset rotation"
              onClick={() =>
                dispatch({
                  type: 'transformObjects',
                  objectIds: [primary.id],
                  transforms: [{ ...primary.transform, rotationDeg: 0 }],
                })
              }
            >
              <RotateCcw size={13} />
            </button>
            <button
              type="button"
              className={`cs-tool-btn ${primary.transform.flipX ? 'cs-tool-btn--active' : ''}`}
              title="Flip Horizontal"
              onClick={() =>
                dispatch({
                  type: 'transformObjects',
                  objectIds: [primary.id],
                  transforms: [{ ...primary.transform, flipX: !primary.transform.flipX }],
                })
              }
            >
              <FlipHorizontal2 size={13} />
            </button>
            <button
              type="button"
              className={`cs-tool-btn ${primary.transform.flipY ? 'cs-tool-btn--active' : ''}`}
              title="Flip Vertical"
              onClick={() =>
                dispatch({
                  type: 'transformObjects',
                  objectIds: [primary.id],
                  transforms: [{ ...primary.transform, flipY: !primary.transform.flipY }],
                })
              }
            >
              <FlipVertical2 size={13} />
            </button>
          </div>
        </PropertySection>

        <PropertySection title="Appearance">
          <SliderValue
            label="Opacity"
            value={Math.round(primary.opacity * 100)}
            min={0}
            max={100}
            unit="%"
            onChange={(pct) =>
              dispatch({ type: 'updateSceneObject', objectId: primary.id, patch: { opacity: pct / 100 } })
            }
          />
          <Toggle
            label="Initially Visible"
            checked={primary.initiallyVisible}
            onChange={(initiallyVisible) =>
              dispatch({ type: 'updateSceneObject', objectId: primary.id, patch: { initiallyVisible } })
            }
          />
        </PropertySection>

        {(primary.kind === 'shape' || primary.kind === 'text') && (
          <PropertySection title="Fill & Content">
            {primary.kind === 'text' && (
              <textarea
                className="cs-panel-content__search-input"
                aria-label="Text content"
                rows={2}
                value={primary.text}
                onChange={(e) =>
                  dispatch({ type: 'updateSceneObject', objectId: primary.id, patch: { text: e.target.value } as Partial<SceneObject> })
                }
              />
            )}
            <ColorPicker
              label="Fill"
              value={
                primary.appearance.fills[0]?.paint.kind === 'solid'
                  ? primary.appearance.fills[0].paint.color
                  : '#8B7CF6'
              }
              onChange={(color) =>
                dispatch({
                  type: 'updateSceneObject',
                  objectId: primary.id,
                  patch: {
                    appearance: {
                      ...primary.appearance,
                      fills: [{ id: 'f1', paint: { kind: 'solid', color, opacity: 1 }, enabled: true }],
                    },
                  } as Partial<SceneObject>,
                })
              }
            />
          </PropertySection>
        )}




      </div>
    );
  }

  // 4. Scene Properties (default when nothing is selected)
  return (
    <div className="cs-panel-content">
      <div className="cs-panel-content__header">
        <h2 className="cs-panel-content__title">Scene Properties</h2>
      </div>

      <PropertySection title="Scene Identity">
        <input
          type="text"
          className="cs-panel-content__search-input"
          aria-label="Scene name"
          value={scene.name}
          onChange={(e) => dispatch({ type: 'renameScene', sceneId: scene.id, name: e.target.value })}
        />
        <SegmentedControl
          ariaLabel="Duration mode"
          value={scene.duration.mode}
          options={[
            { value: 'auto', label: 'Auto Duration' },
            { value: 'fixed', label: 'Fixed' },
          ]}
          onChange={(mode) =>
            dispatch({
              type: 'updateScene',
              sceneId: scene.id,
              patch: {
                duration: mode === 'auto' ? { mode: 'auto' } : { mode: 'fixed', endMs: 10000 },
              },
            })
          }
        />
        {scene.duration.mode === 'fixed' && (
          <NumericScrubInput
            label="Length"
            value={scene.duration.endMs / 1000}
            min={1}
            max={300}
            step={0.5}
            unit="s"
            onChange={(sec) =>
              dispatch({
                type: 'updateScene',
                sceneId: scene.id,
                patch: { duration: { mode: 'fixed', endMs: Math.round(sec * 1000) } },
              })
            }
          />
        )}
      </PropertySection>

      <PropertySection title="Backdrop">
        {scene.background.kind === 'solid' ? (
          <ColorPicker
            label="Color"
            value={scene.background.color}
            onChange={(color) =>
              dispatch({ type: 'setSceneBackground', sceneId: scene.id, background: { kind: 'solid', color } })
            }
          />
        ) : (
          <div className="cs-prop-row">
            <span className="cs-list-item__name">Artwork Backdrop</span>
            <button
              type="button"
              className="cs-btn cs-btn--sm"
              onClick={() =>
                dispatch({
                  type: 'setSceneBackground',
                  sceneId: scene.id,
                  background: { kind: 'solid', color: '#F8FAFC' },
                })
              }
            >
              Reset to Solid
            </button>
          </div>
        )}
      </PropertySection>

      <PropertySection title="Navigation">
        <div className="cs-prop-row">
          <span className="cs-prop-row__label">Next Scene</span>
          <select
            className="cs-canvas-toolbar__select"
            aria-label="Next Scene"
            value={scene.nextSceneId ?? ''}
            onChange={(e) =>
              dispatch({
                type: 'updateScene',
                sceneId: scene.id,
                patch: { nextSceneId: e.target.value ? (e.target.value as SceneId) : undefined },
              })
            }
          >
            <option value="">Sequential / End</option>
            {doc.sceneOrder
              .filter((id) => id !== scene.id)
              .map((id) => (
                <option key={id} value={id}>
                  {doc.scenes[id]?.name}
                </option>
              ))}
          </select>
        </div>
      </PropertySection>
    </div>
  );
};
