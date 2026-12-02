import { describe, expect, it } from 'vitest';
import { createNewArtworkNode } from '../../application/designDraftStore';
import type { ArtworkNode, PathSegment } from '../models';
import { fitEditedPath, resizeArtworkNode } from '../pathGeometry';

const segments:PathSegment[]=[
  {id:'a',command:{kind:'M',to:{x:10,y:10}}},
  {id:'b',command:{kind:'Q',control:{x:20,y:40},to:{x:50,y:30}}},
];
function sample():Extract<ArtworkNode,{kind:'shape'}> {
  return {...createNewArtworkNode('rectangle',100,60,80,100,'#fff','#000',2),
    kind:'shape',geometry:{kind:'path',fillRule:'nonzero',segments}};
}
describe('Editable curve geometry',()=>{
  it('scales endpoints and handles together during a nonuniform resize',()=>{
    const node=resizeArtworkNode(sample(),{width:160,height:50});
    expect(node.kind==='shape' && node.geometry.kind==='path' && node.geometry.segments[1]?.command).toEqual({
      kind:'Q',control:{x:40,y:20},to:{x:100,y:15}});
  });
  it('keeps the curve in the same world position when rebounding a rotated flipped node',()=>{
    const node=sample();
    node.transform={...node.transform,flipX:true,rotationDeg:90};
    const changed=fitEditedPath(node,segments);
    expect(changed.transform.size).toEqual({width:40,height:30});
    const pointInScene=(n:ArtworkNode,x:number,y:number)=>{
      const t=n.transform, cx=t.size.width/2, cy=t.size.height/2;
      return {x:t.position.x+cx-(y-cy),y:t.position.y+cy-(x-cx)};
    };
    expect(pointInScene(changed,0,0)).toEqual(pointInScene(node,10,10));
  });
});
