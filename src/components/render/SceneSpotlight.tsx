import { useId } from 'react';
import type { EvaluatedObjectState } from '../../engines/actions';
import type { ObjectId } from '../../domain/models';

export function SceneSpotlight({states,width,height,included}:{states:Partial<Record<ObjectId,EvaluatedObjectState>>;width:number;height:number;included:readonly ObjectId[]}) {
  const id=useId();
  let owner:EvaluatedObjectState|undefined;
  for(const objectId of included){
    const ev=states[objectId];
    if(ev?.highlight?.style==='spotlight' && ev.visible && ev.inClipLifetime && ev.opacity>0 && ev.highlight.priority>(owner?.highlight?.priority??-1))owner=ev;
  }
  if(!owner?.highlight)return null;
  const {transform:t,highlight:h}=owner,{x,y}=t.position,w=t.size.width,ht=t.size.height;
  const cx=x+w/2,cy=y+ht/2;
  const transform=`translate(${owner.offsetX} ${owner.offsetY}) rotate(${t.rotationDeg+owner.offsetRotationDeg} ${cx} ${cy}) translate(${cx} ${cy}) scale(${owner.squashX} ${owner.squashY}) translate(${-cx} ${-cy})`;
  return <g data-highlight="spotlight" pointerEvents="none" aria-hidden="true"><defs>
    <mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={width} height={height}>
      <rect width={width} height={height} fill="white"/><rect x={x-h.width} y={y-h.width} width={w+2*h.width} height={ht+2*h.width}
        rx={h.width} transform={transform} fill="black"/>
    </mask></defs><rect width={width} height={height} fill={h.color} opacity={h.intensity} mask={'url(#'+id+')'}/></g>;
}
