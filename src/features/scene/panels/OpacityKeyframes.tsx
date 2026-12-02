import { useState } from 'react';
import { Diamond, Plus, Trash2 } from 'lucide-react';
import { useEditorStore } from '../../../application/editorStore';
import { useProjectStore } from '../../../application/projectStore';
import { createId } from '../../../domain/ids';
import type { Action, AnimationChannel, Easing, Keyframe, ProjectDocument } from '../../../domain/models';
import { evaluateSceneVisualState, numericChannelValue } from '../../../engines/actions';
import { getObjectClip } from '../../../engines/timeline';
import { NumericScrubInput } from '../../../components/ui/NumericScrubInput';

export function OpacityKeyframes({action,doc}:{action:Action;doc:ProjectDocument}) {
  const cursor=useEditorStore(s=>s.playheadMs), seek=useEditorStore(s=>s.setPlayheadMs);
  const dispatch=useProjectStore(s=>s.dispatch);
  const [selected,setSelected]=useState('');
  const {schedule}=action;
  if(action.category!=='appearance'||action.spec.type!=='changeOpacity'||action.target.kind!=='object'||schedule.kind==='event'||schedule.timing.kind!=='range')return null;
  const channel=action.channelTracks.find(c=>c.property==='opacity'),keys=channel?.keyframes??[];
  const obj=doc.objects[action.target.objectId], scene=doc.scenes[action.sceneId];if(!obj||!scene)return null;
  const origin=schedule.kind==='objectTime'?(getObjectClip(doc,schedule.ownerObjectId)?.range.startMs??0):0;
  const {range,easing}=schedule.timing;
  const local=cursor-origin,inside=local>=range.startMs && local<=range.endMs;
  const current=keys.find(k=>k.timeMs===local)??keys.find(k=>k.id===selected);
  function save(next:Keyframe<number|string>[]) {
    const replacement:AnimationChannel={id:channel?.id??createId('channel'),property:'opacity',keyframes:[...next].sort((a,b)=>a.timeMs-b.timeMs)};
    dispatch({type:'replaceAction',actionId:action.id,next:{...action,channelTracks:[...action.channelTracks.filter(c=>c!==channel),...(next.length?[replacement]:[])]}});
  }
  function add(){
    if(!inside||action.category!=='appearance'||action.spec.type!=='changeOpacity'||!scene||!obj)return;
    let next=[...keys];
    if(!next.length){
      const previousScene={...scene,scheduledActionOrder:scene.scheduledActionOrder.slice(0,scene.scheduledActionOrder.indexOf(action.id))};
      const base=evaluateSceneVisualState({...doc,scenes:{...doc.scenes,[scene.id]:previousScene}},scene.id,origin+range.startMs)[obj.id]?.opacity??obj.opacity;
      next=[{id:createId('key'),timeMs:range.startMs,value:action.spec.transition.kind==='instant'?action.spec.opacity:base,easingToNext:easing},
        {id:createId('key'),timeMs:range.endMs,value:action.spec.opacity,easingToNext:easing}];
    }
    let key=next.find(k=>k.timeMs===local);
    if(!key){key={id:createId('key'),timeMs:local,value:numericChannelValue(next,local)??action.spec.opacity,easingToNext:easing};next.push(key);}
    if(!channel || next.length!==keys.length)save(next);setSelected(key.id);
  }
  return <div className="cs-key-editor">
    <div className="cs-key-editor__header"><span>Opacity keyframes</span><button type="button" className="cs-tool-btn" aria-label="Add opacity keyframe" disabled={!inside}
      title={inside?'Add key at playhead':'Move the playhead into the action range'} onClick={add}><Plus size={13}/></button></div>
    {keys.length>0 && <>
      <div className="cs-key-editor__strip" aria-label="Opacity keys">{keys.map(key=><button type="button" key={key.id} aria-label={'Opacity key at '+key.timeMs+' ms'}
        aria-pressed={current?.id===key.id} className="cs-key-editor__key" onClick={()=>{setSelected(key.id);seek(origin+key.timeMs);}}>
        <Diamond size={10}/>{(key.timeMs/1000).toFixed(2)}s</button>)}</div>
      {current && <>
        <div className="cs-prop-row__grid-2">
          <NumericScrubInput label="Time" ariaLabel="Opacity key time" value={current.timeMs} min={0} unit="ms" step={50}
            onChange={ms=>{const timeMs=Math.round(ms);if(keys.some(k=>k!==current&&k.timeMs===timeMs))return;
              save(keys.map(k=>k===current?{...k,timeMs}:k));seek(origin+timeMs);}}/>
          <NumericScrubInput label="Value" ariaLabel="Opacity key value" value={Number(current.value)*100} min={0} max={100} unit="%"
            onChange={pct=>save(keys.map(k=>k===current?{...k,value:pct/100}:k))}/>
        </div>
        <div className="cs-key-editor__header"><select aria-label="Key interpolation" value={typeof current.easingToNext === 'string' ? current.easingToNext : 'easeInOut'} className="cs-canvas-toolbar__select"
          onChange={e=>save(keys.map(k=>k===current?{...k,easingToNext:e.target.value as Easing}:k))}>
          {Object.entries({hold:'Hold',linear:'Linear',easeIn:'Ease in',easeOut:'Ease out',easeInOut:'Ease in and out'}).map(([v,label])=><option key={v} value={v}>{label}</option>)}
        </select><button type="button" className="cs-tool-btn" aria-label="Delete opacity key" onClick={()=>{save(keys.filter(k=>k!==current));setSelected('');}}><Trash2 size={13}/></button></div>
      </>}
    </>}
  </div>;
}
