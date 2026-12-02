import { ImageThumbnail } from '../../../components/render/ImageThumbnail';
import React, { useEffect, useRef, useState } from 'react';
import { Mic, Music, Plus, Square, Upload } from 'lucide-react';
import { createId, nowIso } from '../../../domain/ids';
import type { Asset, AudioAsset, SceneObject } from '../../../domain/models';
import type { BlobRepository } from '../../../ports/storage';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { ArtworkThumbnail } from '../../../components/render/ArtworkRenderer';
import { parseSvgToArtworkDocument, sanitizeSvgMarkup } from '../../../adapters/svg/svgSanitizer';
import { createMockBeepWavBlob, probeAudioSpeechCapabilities } from '../../../adapters/audio/webAudioAdapter';
import './Panels.scss';

async function audioDuration(blob: Blob) {
  const context = new AudioContext();
  try {
    const buffer = await context.decodeAudioData(await blob.arrayBuffer());
    return Math.max(1, Math.round(buffer.duration * 1000));
  } finally {
    await context.close();
  }
}

export interface AssetsPanelProps {
  blobRepo: BlobRepository;
}

export const AssetsPanel: React.FC<AssetsPanelProps> = ({ blobRepo }) => {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);
  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const selectObjects = useEditorStore((s) => s.selectObjects);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | 'character' | 'object' | 'background' | 'audio'>('all');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      const recorder = recorderRef.current;
      if (!recorder) return;
      recorder.onstop = null;
      if (recorder.state !== 'inactive') recorder.stop();
      recorder.stream.getTracks().forEach(track => track.stop());
    };
  }, []);

  if (!doc || !activeSceneId) return null;

  const assets = Object.values(doc.assets).filter((a): a is Asset => {
    if (!a) return false;
    if (query && !a.name.toLowerCase().includes(query.toLowerCase())) return false;
    if (category === 'character') return a.kind === 'character';
    if (category === 'object') return (a.kind === 'artwork' && a.role === 'object') || a.kind === 'image';
    if (category === 'background') return a.kind === 'artwork' && a.role === 'background';
    if (category === 'audio') return a.kind === 'audio';
    return true;
  });

  const handleInsertAsset = (asset: Asset) => {
    if (asset.kind === 'artwork' && asset.role === 'background') {
      dispatch({
        type: 'setSceneBackground',
        sceneId: activeSceneId,
        background: { kind: 'asset', assetId: asset.id, fit: 'fill' },
      });
      return;
    }

    if (asset.kind === 'audio') {
      const scene = doc.scenes[activeSceneId];
      const aTrackId = scene?.trackOrder.find((tid) => doc.tracks[tid]?.kind === 'audio');
      if (!aTrackId) { setStatusMsg('Add an audio track first.'); return; }
      const result = dispatch({ type: 'insertAudioClip', assetId: asset.id, trackId: aTrackId, startMs: useEditorStore.getState().playheadMs });
      setStatusMsg(result.ok ? 'Added ' + asset.name + ' at the playhead.' : result.diagnostics[0]?.message ?? 'Could not insert audio.');
      return;
    }

    const objId = createId<'object'>('obj');
    const obj: SceneObject =
      asset.kind === 'character'
        ? {
            id: objId,
            sceneId: activeSceneId,
            name: asset.name,
            kind: 'character',
            assetId: asset.id,
            transform: {
              position: { x: 420, y: 360 },
              size: { width: 280, height: 280 },
              rotationDeg: 0,
              flipX: false,
              flipY: false,
              anchor: { x: 0.5, y: 0.5 },
            },
            opacity: 1,
            editorLocked: false,
            editorHidden: false,
            initiallyVisible: true,
          }
        : asset.kind === 'artwork'
        ? {
            id: objId,
            sceneId: activeSceneId,
            name: asset.name,
            kind: 'artwork',
            assetId: asset.id,
            transform: {
              position: { x: 800, y: 400 },
              size: { width: 220, height: 220 },
              rotationDeg: 0,
              flipX: false,
              flipY: false,
              anchor: { x: 0.5, y: 0.5 },
            },
            opacity: 1,
            editorLocked: false,
            editorHidden: false,
            initiallyVisible: true,
          }
        : {
            id: objId,
            sceneId: activeSceneId,
            name: asset.name,
            kind: 'image',
            assetId: asset.id,
            fit: 'fit',
            transform: {
              position: { x: 700, y: 360 },
              size: { width: 320, height: 240 },
              rotationDeg: 0,
              flipX: false,
              flipY: false,
              anchor: { x: 0.5, y: 0.5 },
            },
            opacity: 1,
            editorLocked: false,
            editorHidden: false,
            initiallyVisible: true,
          };

    dispatch({ type: 'addSceneObject', sceneId: activeSceneId, object: obj });
    selectObjects([objId]);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatusMsg(null);

    if (file.type === 'image/svg+xml' || file.name.endsWith('.svg')) {
      const text = await file.text();
      const sanitized = sanitizeSvgMarkup(text);
      if (!sanitized.ok) {
        setStatusMsg(sanitized.error);
        return;
      }
      const name = file.name.replace(/\.svg$/i, '');
      const artwork = parseSvgToArtworkDocument(sanitized.svg, name);
      const assetId = createId<'asset'>('asset');
      const now = nowIso();
      dispatch({
        type: 'addAsset',
        asset: {
          id: assetId,
          name,
          origin: 'uploaded',
          tags: ['svg'],
          createdAt: now,
          updatedAt: now,
          kind: 'artwork',
          role: 'object',
          artworkId: artwork.id,
        },
        artwork,
      });
      return;
    }

    if (file.type.startsWith('audio/')) {
      const durationMs = await audioDuration(file);
      const blobRef = await blobRepo.put(file);
      const now = nowIso();
      const asset: AudioAsset = {
        id: createId<'asset'>('asset'),
        name: file.name,
        origin: 'uploaded',
        tags: ['audio'],
        createdAt: now,
        updatedAt: now,
        kind: 'audio',
        source: blobRef,
        durationMs,
        category: 'voice',
      };
      dispatch({ type: 'addAsset', asset });
      return;
    }

    if (file.type.startsWith('image/')) {
      const image = await createImageBitmap(file);
      const intrinsicSize = {width: image.width, height: image.height};
      image.close();
      const blobRef = await blobRepo.put(file);
      const now = nowIso();
      dispatch({
        type: 'addAsset',
        asset: {
          id: createId<'asset'>('asset'),
          name: file.name,
          origin: 'uploaded',
          tags: ['image'],
          createdAt: now,
          updatedAt: now,
          kind: 'image',
          source: blobRef,
          intrinsicSize,
        },
      });
    }
  };

  const handleToggleRecord = async () => {
    if (recording && recorderRef.current) {
      recorderRef.current.stop();
      setRecording(false);
      return;
    }

    const caps = probeAudioSpeechCapabilities();
    if (!caps.recorderSupported) {
      setStatusMsg('Microphone recording unavailable in this browser.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mounted.current) { stream.getTracks().forEach(track => track.stop()); return; }
      const chunks: Blob[] = [];
      const rec = new MediaRecorder(stream);
      recorderRef.current = rec;
      rec.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };
      const saveRecording = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
        const durationMs = await audioDuration(blob);
        if (!mounted.current) return;
        const blobRef = await blobRepo.put(blob);
        const now = nowIso();
        dispatch({
          type: 'addAsset',
          asset: {
            id: createId<'asset'>('asset'),
            name: `Narration ${new Date().toLocaleTimeString()}`,
            origin: 'created',
            tags: ['voice', 'recording'],
            createdAt: now,
            updatedAt: now,
            kind: 'audio',
            source: blobRef,
            durationMs,
            category: 'voice',
          },
        });
      };
      rec.onstop = () => { void saveRecording().catch(error => setStatusMsg(String(error))); };
      rec.start();
      setRecording(true);
    } catch {
      setStatusMsg('Microphone permission denied or unavailable.');
    }
  };

  const handleAddSampleChime = async () => {
    const blob = createMockBeepWavBlob(550, 587);
    const blobRef = await blobRepo.put(blob);
    const now = nowIso();
    dispatch({
      type: 'addAsset',
      asset: {
        id: createId<'asset'>('asset'),
        name: 'Success Chime (Mock)',
        origin: 'generated',
        tags: ['effect', 'mock'],
        createdAt: now,
        updatedAt: now,
        kind: 'audio',
        source: blobRef,
        durationMs: 550,
        category: 'effect',
        generation: { provider: 'mock-synth', language: 'en-IN', voiceId: 'chime', mock: true },
      },
    });
  };

  return (
    <div className="cs-panel-content">
      <div className="cs-panel-content__header">
        <h2 className="cs-panel-content__title">Assets</h2>
        <div className="cs-list-item__actions">
          <input
            ref={fileInputRef}
            type="file"
            accept=".svg,image/*,audio/*"
            className="cs-sr-only"
            onChange={(e) => void handleUpload(e).catch(error => setStatusMsg(String(error)))}
          />
          <button
            type="button"
            className="cs-tool-btn"
            title="Upload SVG, Image, or Audio"
            aria-label="Upload asset"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={14} />
          </button>
          <button
            type="button"
            className={`cs-tool-btn ${recording ? 'cs-tool-btn--active' : ''}`}
            title={recording ? 'Stop Recording' : 'Record Voice Narration'}
            aria-label={recording ? 'Stop Recording' : 'Record Voice Narration'}
            onClick={() => void handleToggleRecord()}
          >
            {recording ? <Square size={14} color="#E57373" /> : <Mic size={14} />}
          </button>
          <button
            type="button"
            className="cs-tool-btn"
            title="Create Sample Chime (Mock)"
            aria-label="Create Sample Chime"
            onClick={() => void handleAddSampleChime()}
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      <div className="cs-panel-content__search">
        <input
          type="search"
          className="cs-panel-content__search-input"
          placeholder="Search assets…"
          aria-label="Search assets"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="cs-panel-content__pills">
          {(['all', 'character', 'object', 'background', 'audio'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              className={`cs-panel-content__pill ${category === cat ? 'cs-panel-content__pill--active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {statusMsg && <div className="cs-list-item__meta">{statusMsg}</div>}

      <div className="cs-panel-content__grid">
        {assets.map((asset) => {
          const art =
            asset.kind === 'character'
              ? doc.artworks[asset.originalArtworkId]
              : asset.kind === 'artwork'
              ? doc.artworks[asset.artworkId]
              : undefined;

          return (
            <button
              key={asset.id}
              type="button"
              className="cs-asset-card"
              onClick={() => handleInsertAsset(asset)}
            >
              <div className="cs-asset-card__thumb">
                {art ? (
                  <ArtworkThumbnail artwork={art} />
                ) : asset.kind === 'image' ? (<ImageThumbnail asset={asset}/>) : asset.kind === 'audio' ? (
                  <Music size={22} color="#56B89D" />
                ) : (
                  <span className="cs-list-item__meta">{asset.kind}</span>
                )}
              </div>
              <div className="cs-asset-card__name">{asset.name}</div>
              <div className="cs-asset-card__tag">
                {asset.kind === 'artwork' ? asset.role : asset.kind}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
