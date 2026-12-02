import { useId } from 'react';
import type { EvaluatedHighlight } from '../../engines/actions';
import type { Transform } from '../../domain/models';

export function ObjectHighlight({effect,transform}:{effect:EvaluatedHighlight;transform:Transform}) {
  const glowId=useId();
  if(effect.style==='spotlight')return null;
  const {x,y}=transform.position, {width,height}=transform.size;
  const pad=Math.max(3,effect.width);
  const box={x:x-pad,y:y-pad,width:width+2*pad,height:height+2*pad};
  const round=<rect {...box} rx={Math.min(pad*2,width/4,height/4)}/>;
  return <g data-highlight={effect.style} pointerEvents="none" aria-hidden="true" opacity={effect.intensity} stroke={effect.color} strokeWidth={effect.width} fill="none">
    {effect.style==='circle' ? <ellipse cx={x+width/2} cy={y+height/2} rx={width/2+pad} ry={height/2+pad}/> :
     effect.style==='underline' ? <path d={`M ${x} ${y+height+pad} h ${width}`} strokeLinecap="round"/> :
     effect.style==='fill' ? <rect {...box} rx={pad} stroke="none" fill={effect.color} fillOpacity={0.38}/> :
     effect.style==='glow' ? <><defs><filter id={glowId} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={pad}/></filter></defs>
       <g strokeWidth={effect.width*2} filter={'url(#'+glowId+')'}>{round}</g>{round}</> :
     effect.style==='box' ? <rect {...box}/> : round}
  </g>;
}
