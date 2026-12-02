import { ScanEye, Box, Circle, Square, Highlighter, Sun, Underline, Activity, Eye, Droplet, Scaling, ArrowRight, Sparkles } from 'lucide-react';
import type { Action } from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { VisualPresetPicker } from '../../../components/ui/VisualPresetPicker';
import { NumericScrubInput } from '../../../components/ui/NumericScrubInput';
import { SegmentedControl } from '../../../components/ui/SegmentedControl';

const highlights=[
  ['outline','Outline',Square],['glow','Glow',Sun],['pulse','Pulse',Activity],['circle','Circle',Circle],
  ['spotlight','Spotlight',ScanEye],['box','Box',Box],['underline','Underline',Underline],['fill','Tint',Highlighter]
] as const;
const transitions=[['instant','Cut',Eye],['fade','Fade',Droplet],['scale','Scale',Scaling],['pop','Pop',Sparkles],['slide','Slide',ArrowRight]] as const;

export function AppearancePresets({action}:{action:Extract<Action,{category:'appearance'}>}) {
  const dispatch=useProjectStore(s=>s.dispatch);
  const spec=action.spec;
  const replace=(next:typeof spec)=>dispatch({type:'replaceAction',actionId:action.id,next:{...action,spec:next}});
  if(spec.type==='highlight')return <>
    <VisualPresetPicker label="Highlight style" value={spec.style} columns={4} options={highlights.map(([value,label,Icon])=>({value,label,preview:<Icon size={16}/>}))}
      onChange={style=>replace({...spec,style,...(style==='spotlight' ? {color:'#171923',intensity:0.55,width:12} : {})})}/>
    <NumericScrubInput label={spec.style==='spotlight'?'Padding':'Width'} unit="px" min={1} max={100} value={spec.width??4} onChange={width=>replace({...spec,width})}/>
  </>;
  if(spec.type==='show'||spec.type==='hide')return <>
    <VisualPresetPicker label="Transition" value={spec.transition.kind} columns={3} options={transitions.map(([value,label,Icon])=>({value,label,preview:<Icon size={16}/>}))}
      onChange={kind=>replace({...spec,transition:kind==='slide'?{kind,direction:'left'}:{kind}})}/>
    {spec.transition.kind==='slide'&&<SegmentedControl ariaLabel="Slide direction" value={spec.transition.direction}
      options={(['left','right','up','down'] as const).map(value=>({value,label:value[0]!.toUpperCase()+value.slice(1)}))}
      onChange={direction=>replace({...spec,transition:{kind:'slide',direction}})}/>}
  </>;
  if(spec.type==='changeText')return <SegmentedControl ariaLabel="Text transition" value={spec.transition.kind==='reveal'?'reveal':'instant'}
    options={[{value:'instant',label:'Cut'},{value:'reveal',label:'Type on'}]} onChange={kind=>replace({...spec,transition:{kind}})}/>;
  if(spec.type==='changeColor'||spec.type==='changeOpacity'||spec.type==='changeImage'||spec.type==='changePose')return <SegmentedControl
    ariaLabel="Appearance transition" value={spec.transition.kind==='fade'?'fade':'instant'} options={[{value:'instant',label:'Cut'},
      {value:'fade',label:spec.type==='changePose'||spec.type==='changeImage'?'Crossfade':'Fade'}]}
    onChange={kind=>replace({...spec,transition:{kind}})}/>;
  return null;
}
