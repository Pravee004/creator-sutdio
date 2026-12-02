import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { ArtworkSvgNodes } from '../../components/render/ArtworkRenderer';
import { migrateProjectDocument } from '../../domain/migrations';
import JSZip from 'jszip';
import { collectProjectBlobIds } from '../../domain/references';
import type { ArtworkDocument, BlobRef, ProjectDocument } from '../../domain/models';
import type { BlobRepository } from '../../ports/storage';
import { sanitizeSvgMarkup } from '../svg/svgSanitizer';

export interface ExportCapabilities {
  canopyArchive: boolean;
  interactiveZip: boolean;
  svgArtwork: boolean;
  pngArtwork: boolean;
  webmVideo: boolean;
}

export function probeExportCapabilities(): ExportCapabilities {
  const hasRecorder = typeof window !== 'undefined' && 'MediaRecorder' in window;
  const webmVideo =
    hasRecorder &&
    (MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ||
      MediaRecorder.isTypeSupported('video/webm;codecs=vp8') ||
      MediaRecorder.isTypeSupported('video/webm'));

  return {
    canopyArchive: true,
    interactiveZip: true,
    svgArtwork: true,
    pngArtwork: true,
    webmVideo,
  };
}

export async function exportCanopyProjectArchive(
  doc: ProjectDocument,
  blobRepo: BlobRepository
): Promise<Blob> {
  const zip = new JSZip();
  const cleanDoc = structuredClone(doc);

  const manifest = {
    format: 'canopy-project',
    version: 1,
    schemaVersion: cleanDoc.schemaVersion,
    projectId: cleanDoc.id,
    name: cleanDoc.name,
    exportedAt: new Date().toISOString(),
  };

  zip.file('manifest.json', JSON.stringify(manifest, null, 2));
  zip.file('project.json', JSON.stringify(cleanDoc, null, 2));

  const blobIds = collectProjectBlobIds(cleanDoc);
  const assetsFolder = zip.folder('assets');
  for (const blobId of blobIds) {
    const blob = await blobRepo.get(blobId);
    if (!blob || !assetsFolder) throw new Error('Missing media: ' + blobId);
    assetsFolder.file(blobId, blob);
  }

  return zip.generateAsync({ type: 'blob' });
}

export async function importCanopyProjectArchive(
  archiveBlob: Blob,
  blobRepo: BlobRepository
): Promise<{ ok: true; document: ProjectDocument } | { ok: false; error: string }> {
  try {
    const zip = await JSZip.loadAsync(archiveBlob);
    const projectFile = zip.file('project.json');
    if (!projectFile) {
      return { ok: false, error: 'Archive missing project.json' };
    }
    const jsonText = await projectFile.async('string');
    const migrated = migrateProjectDocument(JSON.parse(jsonText));
    if (!migrated.ok || !migrated.document) throw new Error('Invalid project document');
    const parsed = migrated.document;
    const imported = new Map<string, BlobRef>();
    try {
      for (const asset of Object.values(parsed.assets)) {
        if (!asset || !('source' in asset)) continue;
        const source = asset.source;
        let restored = imported.get(source.blobId);
        if (!restored) {
          if (!/^[a-zA-Z0-9_-]+$/.test(source.blobId)) throw new Error('Invalid media ID');
          const file = zip.file('assets/' + source.blobId);
          if (!file) throw new Error('Archive missing media for ' + asset.name);
          const bytes = await file.async('arraybuffer');
          if (bytes.byteLength !== source.byteLength) throw new Error('Media size mismatch for ' + asset.name);
          restored = await blobRepo.put(new Blob([bytes], { type: source.mimeType }));
          imported.set(source.blobId, restored);
        }
        asset.source = restored;
      }
    } catch (error) {
      await Promise.all([...imported.values()].map(ref => blobRepo.remove(ref.blobId)));
      throw error;
    }

    return { ok: true, document: parsed };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Invalid .canopy archive',
    };
  }
}

export async function exportInteractiveLessonZip(
  doc: ProjectDocument,
  blobRepo: BlobRepository
): Promise<Blob> {
  const zip = new JSZip();
  const lessonJson = JSON.stringify(doc);

  const manifest = {
    format: 'canopy-interactive-lesson',
    version: 1,
    projectId: doc.id,
    title: doc.name,
    exportedAt: new Date().toISOString(),
  };

  const { javascript, stylesheet } = await import('virtual:canopy-player');
  zip.file('player.js', javascript);
  zip.file('player.css', stylesheet);
  const indexHtml = `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Canopy Lesson</title><link rel="stylesheet" href="./player.css"></head>
<body><div id="root"></div><script type="module" src="./player.js"></script></body></html>`;

  zip.file('manifest.json', JSON.stringify(manifest, null, 2));
  zip.file('lesson.json', lessonJson);
  zip.file('index.html', indexHtml);
  zip.file(
    'README.txt',
    `Canopy Studio Interactive Lesson Package\nServe this folder over any static HTTP(S) server (e.g. npx serve .).\n`
  );

  const blobIds = collectProjectBlobIds(doc);
  const assetsFolder = zip.folder('assets');
  for (const blobId of blobIds) {
    const blob = await blobRepo.get(blobId);
    if (!blob || !assetsFolder) throw new Error('Missing media: ' + blobId);
    assetsFolder.file(blobId, blob);
  }

  return zip.generateAsync({ type: 'blob' });
}

export function renderArtworkToSvgString(artwork: ArtworkDocument): string {
  const { width, height } = artwork.artboard;
  const raw = renderToStaticMarkup(createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg', width, height, viewBox: `0 0 ${width} ${height}`,
  }, createElement(ArtworkSvgNodes, { artwork })));
  const sanitized = sanitizeSvgMarkup(raw);
  if (!sanitized.ok) throw new Error(sanitized.error);
  return sanitized.svg;
}

export async function exportArtworkPng(artwork: ArtworkDocument, scale = 1): Promise<Blob> {
  const svgStr = renderArtworkToSvgString(artwork);
  const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Failed to rasterize SVG'));
      img.src = url;
    });
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(artwork.artboard.width * scale);
    canvas.height = Math.round(artwork.artboard.height * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D canvas unavailable');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG encode failed'))), 'image/png');
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
