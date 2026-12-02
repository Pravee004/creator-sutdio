import { createId } from '../domain/ids';
import type { CharacterAnimation, SceneObject } from '../domain/models';
import { getObjectClip } from '../engines/timeline';
import { useProjectStore } from './projectStore';
import { useEditorStore } from './editorStore';

export function assignAnimation(object:SceneObject, animation:CharacterAnimation) {
  const store=useProjectStore.getState();
  if(!store.document||object.kind!=='character'||object.assetId!==animation.characterAssetId)return;
  const clip=getObjectClip(store.document,object.id);
  if(!clip)return;
  const id=createId<'action'>('actn');
  const result=store.dispatch({type:'addAction',action:{id,sceneId:object.sceneId,name:'Play '+animation.name,
    enabled:true,target:{kind:'object',objectId:object.id},schedule:{kind:'objectTime',ownerObjectId:object.id,
    timing:{kind:'range',range:{startMs:0,endMs:Math.min(2000,clip.range.endMs-clip.range.startMs)},easing:'linear'}},
    channelTracks:[],endBehavior:'restore',category:'character',spec:{type:'playAnimation',animationId:animation.id}}});
  if(result.ok){const editor=useEditorStore.getState();editor.selectAction(id);editor.openObjectTimeline(object.id);}
}
