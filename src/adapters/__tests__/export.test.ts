import { describe, expect, it } from 'vitest';
import { createNumberWorkshopProject } from '../../domain/fixtures';
import { MemoryBlobRepository } from '../storage/memoryRepo';
import {
  exportCanopyProjectArchive,
  exportInteractiveLessonZip,
  importCanopyProjectArchive,
  renderArtworkToSvgString,
} from '../export/exportEngine';
import { migrateProjectDocument } from '../../domain/migrations';

describe('Export & Archive Round-Trip', () => {
  it('exports and re-imports a .canopy project archive without losing scenes, rules, or variables', async () => {
    const project = createNumberWorkshopProject();
    const blobRepo = new MemoryBlobRepository();

    const archive = await exportCanopyProjectArchive(project, blobRepo);
    expect(archive.size).toBeGreaterThan(500);

    const imported = await importCanopyProjectArchive(archive, blobRepo);
    expect(imported.ok).toBe(true);
    if (!imported.ok) return;

    const migrated = migrateProjectDocument(imported.document);
    expect(migrated.ok).toBe(true);
    expect(migrated.document?.name).toBe('The Number Workshop');
    expect(migrated.document?.sceneOrder).toHaveLength(2);
    expect(Object.keys(migrated.document?.rules ?? {})).toHaveLength(2);
  });

  it('exports an interactive HTML lesson ZIP package', async () => {
    const project = createNumberWorkshopProject();
    const blobRepo = new MemoryBlobRepository();
    const zipBlob = await exportInteractiveLessonZip(project, blobRepo);
    expect(zipBlob.size).toBeGreaterThan(500);
  });

  it('renders sanitized SVG artwork output', () => {
    const project = createNumberWorkshopProject();
    const art = Object.values(project.artworks)[0]!;
    const svg = renderArtworkToSvgString(art);
    expect(svg).toContain('<svg');
    expect(svg).not.toContain('<script');
  });
});

it('restores shared binary assets in a clean repository with their real content and MIME type', async () => {
  const doc=createNumberWorkshopProject();
  const sourceRepo=new MemoryBlobRepository(), targetRepo=new MemoryBlobRepository();
  const source=await sourceRepo.put(new Blob(['audio-test'],{type:'audio/wav'}));
  const {createId}=await import('../../domain/ids');
  const ids=[createId<'asset'>('asset'),createId<'asset'>('asset')];
  for(const id of ids)doc.assets[id]={id,name:'Tone',kind:'audio',source,category:'effect',durationMs:250,origin:'uploaded',tags:[],createdAt:doc.createdAt,updatedAt:doc.updatedAt};
  const imported=await importCanopyProjectArchive(await exportCanopyProjectArchive(doc,sourceRepo),targetRepo);
  expect(imported.ok).toBe(true);
  if(!imported.ok)return;
  const first=imported.document.assets[ids[0]!]!,second=imported.document.assets[ids[1]!]!;
  if(first.kind!=='audio'||second.kind!=='audio')throw Error('Audio assets missing');
  expect(first.source.blobId).toBe(second.source.blobId);
  const restored=await targetRepo.get(first.source.blobId);
  expect(restored?.type).toBe('audio/wav');
  expect(await restored?.text()).toBe('audio-test');
  await sourceRepo.remove(source.blobId);
  await expect(exportCanopyProjectArchive(doc,sourceRepo)).rejects.toThrow('Missing media');
});
