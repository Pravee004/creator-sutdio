import { useEffect, useRef, useState } from 'react';
import { Film } from 'lucide-react';
import type { ProjectDocument, ProjectId } from '../../domain/models';
import { migrateProjectDocument } from '../../domain/migrations';
import type { ProjectRepository } from '../../ports/storage';
import { SceneFrame } from '../../components/render/SceneFrame';

export function ProjectCover({id,repository}:{id:ProjectId;repository:ProjectRepository}) {
  const cover = useRef<HTMLDivElement>(null);
  const [doc,setDoc] = useState<ProjectDocument>();
  useEffect(()=>{
    let live=true;
    const observer=new IntersectionObserver(entries=>{
      if(!entries.some(e=>e.isIntersecting))return;
      observer.disconnect();
      void repository.load(id).then(raw=>{
        if(!raw||!live)return;
        const result=migrateProjectDocument(raw);
        if(result.ok)setDoc(result.document);
      }).catch(()=>{if(live)setDoc(undefined);});
    });
    if(cover.current)observer.observe(cover.current);
    return()=>{live=false;observer.disconnect();};
  },[id,repository]);
  const scene=doc?.sceneOrder[0]&&doc.scenes[doc.sceneOrder[0]];
  return <div ref={cover} className="cs-project-card__cover">{scene&&doc?<SceneFrame project={doc} scene={scene} timeMs={0}/>:<Film size={20}/>}</div>;
}
