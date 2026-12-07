import { ImageThumbnail } from '../../../components/render/ImageThumbnail';
import React, { useEffect, useRef, useState } from 'react';
import { Mic, MoreHorizontal, Music, Play, Plus, Square, Upload } from 'lucide-react';
import { createId, nowIso } from '../../../domain/ids';
import type { Asset, AudioAsset, SceneObject } from '../../../domain/models';
import { resetButtonStyleConfig } from '../../../domain/buttonStyles';
import type { BlobRepository } from '../../../ports/storage';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { ArtworkThumbnail } from '../../../components/render/ArtworkRenderer';
import { PropertyPopover } from '../../../components/ui/PropertyPopover';
import { parseSvgToArtworkDocument, sanitizeSvgMarkup } from '../../../adapters/svg/svgSanitizer';
import { createMockBeepWavBlob, probeAudioSpeechCapabilities, sharedAudioEngine } from '../../../adapters/audio/webAudioAdapter';
import { loadPublicAssetLibrary, type LoadedLibraryAsset } from './assetLibrary';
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
  const [category, setCategory] = useState<'all' | 'character' | 'object' | 'background' | 'audio' | 'library'>('all');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [libraryAssets, setLibraryAssets] = useState<LoadedLibraryAsset[]>([]);
  const [recording, setRecording] = useState(false);
  const [menuAssetId, setMenuAssetId] = useState<Asset['id'] | null>(null);
  const [menuAnchorEl, setMenuAnchorEl] = useState<HTMLElement | null>(null);
  const [renamingAssetId, setRenamingAssetId] = useState<Asset['id'] | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const [previewingAudioId, setPreviewingAudioId] = useState<Asset['id'] | null>(null);
  const previewReqRef = useRef(0);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    void loadPublicAssetLibrary().then((items) => {
      if (mounted.current) setLibraryAssets(items);
    });
    return () => {
      mounted.current = false;
      sharedAudioEngine.stopChannel('asset-preview');
      const recorder = recorderRef.current;
      if (!recorder) return;
      recorder.onstop = null;
      if (recorder.state !== 'inactive') recorder.stop();
      recorder.stream.getTracks().forEach(track => track.stop());
    };
  }, []);

  if (!doc || !activeSceneId) return null;

  const assets = Object.values(doc.assets).filter((a): a is Asset => {
    if (!a || a.origin === 'generated') return false;
    if (query && !a.name.toLowerCase().includes(query.toLowerCase())) return false;
    if (category === 'library') return a.origin === 'uploaded';
    if (category === 'character') return a.kind === 'character' || (a.kind === 'image' && a.role === 'character');
    if (category === 'object') return (a.kind === 'artwork' && a.role === 'object') || (a.kind === 'image' && (!a.role || a.role === 'object'));
    if (category === 'background') return (a.kind === 'artwork' && a.role === 'background') || (a.kind === 'image' && a.role === 'background');
    if (category === 'audio') return a.kind === 'audio';
    return true;
  });

  const visibleLibraryAssets = libraryAssets.filter((item) => {
    if (category === 'library') return false;
    const alreadyInProject = Object.values(doc.assets).some(
      (a) => a && a.tags.includes(`library:${item.path}`)
    );
    if (alreadyInProject) return false;
    if (query && !item.name.toLowerCase().includes(query.toLowerCase())) return false;
    if (category === 'object') return item.role === 'object';
    if (category === 'background') return item.role === 'background';
    if (category === 'character' || category === 'audio') return false;
    return true;
  });

  const handleInsertLibraryAsset = (item: LoadedLibraryAsset) => {
    const existing = Object.values(doc.assets).find(
      (a): a is Asset => Boolean(a && a.tags.includes(`library:${item.path}`))
    );
    if (existing) {
      handleInsertAsset(existing);
      return;
    }

    const artworkId = createId<'artwork'>('art');
    const artwork = { ...structuredClone(item.artwork), id: artworkId };
    const assetId = createId<'asset'>('asset');
    const now = nowIso();
    const asset: Asset = {
      id: assetId,
      name: item.name,
      origin: 'studio',
      tags: ['svg', `library:${item.path}`],
      createdAt: now,
      updatedAt: now,
      kind: 'artwork',
      role: item.role,
      artworkId,
    };

    dispatch({ type: 'addAsset', asset, artwork });

    if (item.role === 'background') {
      dispatch({
        type: 'setSceneBackground',
        sceneId: activeSceneId,
        background: { kind: 'asset', assetId, fit: 'fill' },
      });
      return;
    }

    const objId = createId<'object'>('obj');
    const aw = Math.max(1, item.artwork.artboard.width);
    const ah = Math.max(1, item.artwork.artboard.height);
    const maxDim = 220;
    const scale = maxDim / Math.max(aw, ah);
    dispatch({
      type: 'addSceneObject',
      sceneId: activeSceneId,
      object: {
        id: objId,
        sceneId: activeSceneId,
        name: item.name,
        kind: 'artwork',
        assetId,
        transform: {
          position: { x: 800, y: 400 },
          size: { width: Math.round(aw * scale), height: Math.round(ah * scale) },
          rotationDeg: 0,
          flipX: false,
          flipY: false,
          anchor: { x: 0.5, y: 0.5 },
        },
        opacity: 1,
        editorLocked: false,
        editorHidden: false,
        initiallyVisible: true,
      },
    });
    selectObjects([objId]);
  };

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

  const handleInsertButton = () => {
    const objId = createId<'object'>('obj');
    const obj: SceneObject = {
      id: objId,
      sceneId: activeSceneId,
      kind: 'button',
      name: 'Button',
      button: resetButtonStyleConfig({ label: 'Play', styleId: 'kids-rounded' }),
      appearance: { fills: [], strokes: [], effects: [] },
      transform: {
        position: { x: 800, y: 400 },
        size: { width: 320, height: 96 },
        scale: { x: 1, y: 1 },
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

  const startAudioPreview = async (asset: AudioAsset) => {
    const reqId = ++previewReqRef.current;
    const blob = await blobRepo.get(asset.source.blobId);
    if (!blob || reqId !== previewReqRef.current || !mounted.current) {
      if (!blob && mounted.current) setStatusMsg(`Missing audio data for ${asset.name}.`);
      return;
    }
    const res = await sharedAudioEngine.playBlob(
      'asset-preview',
      asset.source.blobId,
      blob,
      0.85,
      0
    );
    if (reqId !== previewReqRef.current || !mounted.current) return;
    if (res.ok) {
      setPreviewingAudioId(asset.id);
      setStatusMsg(null);
    } else if (res.error && !res.error.includes('suspended')) {
      setStatusMsg(`Audio preview error: ${res.error}`);
    }
  };

  const stopAudioPreview = () => {
    previewReqRef.current += 1;
    sharedAudioEngine.stopChannel('asset-preview');
    setPreviewingAudioId(null);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;
    setStatusMsg(null);
    const errors: string[] = [];

    for (const file of files) {
      if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
        const text = await file.text();
        const sanitized = sanitizeSvgMarkup(text);
        if (!sanitized.ok) {
          errors.push(`${file.name}: ${sanitized.error}`);
          continue;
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
        continue;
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
        continue;
      }

      if (file.type.startsWith('image/')) {
        const image = await createImageBitmap(file);
        const intrinsicSize = { width: image.width, height: image.height };
        image.close();
        const blobRef = await blobRepo.put(file);
        const now = nowIso();
        const name = file.name.replace(/\.[^.]+$/, '') || file.name;
        dispatch({
          type: 'addAsset',
          asset: {
            id: createId<'asset'>('asset'),
            name,
            origin: 'uploaded',
            tags: ['image'],
            createdAt: now,
            updatedAt: now,
            kind: 'image',
            role: 'object',
            source: blobRef,
            intrinsicSize,
          },
        });
        continue;
      }

      errors.push(`${file.name}: Unsupported file format`);
    }

    if (errors.length > 0) {
      setStatusMsg(errors.join(' · '));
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
            multiple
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
          {(['all', 'character', 'object', 'background', 'audio', 'library'] as const).map((cat) => (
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
        {(category === 'all' || category === 'object') &&
          (!query.trim() || 'button play ui interactive'.includes(query.trim().toLowerCase())) && (
            <div className="cs-asset-card-wrap">
              <button
                type="button"
                className="cs-asset-card"
                onClick={handleInsertButton}
              >
                <div className="cs-asset-card__thumb">
                  <svg width="88" height="32" viewBox="0 0 88 32" aria-hidden="true">
                    <rect x="2" y="2" width="84" height="28" rx="9" fill="#6C5CE7" stroke="#4B3CC4" strokeWidth="2" />
                    <text x="44" y="16" textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" fontSize="11" fontWeight="700">
                      Play
                    </text>
                  </svg>
                </div>
                <span className="cs-asset-card__name">Button</span>
                <span className="cs-asset-card__meta">object · dynamic</span>
              </button>
            </div>
          )}
        {assets.map((asset) => {
          const art =
            asset.kind === 'character'
              ? doc.artworks[asset.originalArtworkId]
              : asset.kind === 'artwork'
              ? doc.artworks[asset.artworkId]
              : undefined;

          const roleLabel =
            asset.kind === 'artwork'
              ? asset.role
              : asset.kind === 'image'
              ? (asset.role ?? 'object')
              : asset.kind;

          const isAudio = asset.kind === 'audio';
          const isPreviewingAudio = isAudio && previewingAudioId === asset.id;

          return (
            <div
              key={asset.id}
              className="cs-asset-card-wrap"
              onMouseEnter={() => {
                if (isAudio) void startAudioPreview(asset);
              }}
              onMouseLeave={() => {
                if (isAudio) stopAudioPreview();
              }}
            >
              <button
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
                {renamingAssetId === asset.id ? (
                  <input
                    type="text"
                    className="cs-panel-content__search-input cs-asset-card__rename"
                    aria-label={`Rename ${asset.name}`}
                    value={renameDraft}
                    autoFocus
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => setRenameDraft(e.target.value)}
                    onBlur={() => {
                      const trimmed = renameDraft.trim();
                      if (trimmed && trimmed !== asset.name) {
                        dispatch({ type: 'renameAsset', assetId: asset.id, name: trimmed });
                      }
                      setRenamingAssetId(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.nativeEvent.isComposing) e.currentTarget.blur();
                      if (e.key === 'Escape') {
                        setRenamingAssetId(null);
                      }
                    }}
                  />
                ) : (
                  <div className="cs-asset-card__name">{asset.name}</div>
                )}
                <div className="cs-asset-card__tag">{roleLabel}</div>
              </button>
              {isAudio && (
                <button
                  type="button"
                  className={`cs-tool-btn cs-asset-card__preview-btn ${isPreviewingAudio ? 'cs-tool-btn--active' : ''}`}
                  title={isPreviewingAudio ? `Stop ${asset.name}` : `Preview ${asset.name}`}
                  aria-label={isPreviewingAudio ? `Stop preview ${asset.name}` : `Preview ${asset.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isPreviewingAudio) stopAudioPreview();
                    else void startAudioPreview(asset);
                  }}
                >
                  {isPreviewingAudio ? <Square size={10} /> : <Play size={11} />}
                </button>
              )}
              <button
                type="button"
                className="cs-tool-btn cs-asset-card__menu-btn"
                title={`Options for ${asset.name}`}
                aria-label={`Asset options for ${asset.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuAnchorEl(e.currentTarget);
                  setMenuAssetId((cur) => (cur === asset.id ? null : asset.id));
                }}
              >
                <MoreHorizontal size={13} />
              </button>
            </div>
          );
        })}
        {visibleLibraryAssets.map((item) => (
          <button
            key={item.path}
            type="button"
            className="cs-asset-card"
            onClick={() => handleInsertLibraryAsset(item)}
          >
            <div className="cs-asset-card__thumb">
              <ArtworkThumbnail artwork={item.artwork} />
            </div>
            <div className="cs-asset-card__name">{item.name}</div>
            <div className="cs-asset-card__tag">{item.role}</div>
          </button>
        ))}
      </div>

      {assets.length === 0 && visibleLibraryAssets.length === 0 && (
        <div className="cs-list-item__meta">
          {category === 'library'
            ? 'No uploaded assets yet. Click Upload to add SVG, image, or audio files.'
            : 'No matching assets.'}
        </div>
      )}

      {menuAssetId && doc.assets[menuAssetId] && (
        <PropertyPopover
          open={true}
          anchorEl={menuAnchorEl}
          title={doc.assets[menuAssetId]!.name}
          width={180}
          onClose={() => setMenuAssetId(null)}
        >
          {(() => {
            const target = doc.assets[menuAssetId]!;
            const isVisual = target.kind === 'artwork' || target.kind === 'character' || target.kind === 'image';
            return (
              <div className="cs-asset-menu">
                <button
                  type="button"
                  className="cs-asset-menu__item"
                  onClick={() => {
                    setRenamingAssetId(target.id);
                    setRenameDraft(target.name);
                    setMenuAssetId(null);
                  }}
                >
                  Rename
                </button>
                {isVisual && (
                  <>
                    <div className="cs-asset-menu__label">Set type</div>
                    {(['object', 'character', 'background'] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        className="cs-asset-menu__item"
                        onClick={() => {
                          dispatch({ type: 'setAssetRole', assetId: target.id, role: r }, `Set type ${r}`);
                          setMenuAssetId(null);
                        }}
                      >
                        {r.charAt(0).toUpperCase() + r.slice(1)}
                      </button>
                    ))}
                  </>
                )}
                <button
                  type="button"
                  className="cs-asset-menu__item"
                  onClick={() => {
                    dispatch({ type: 'duplicateAsset', assetId: target.id }, `Duplicate ${target.name}`);
                    setMenuAssetId(null);
                  }}
                >
                  Duplicate
                </button>
                {target.origin !== 'studio' && (
                  <button
                    type="button"
                    className="cs-asset-menu__item cs-asset-menu__item--danger"
                    onClick={() => {
                      const res = dispatch({ type: 'deleteAsset', assetId: target.id }, `Delete ${target.name}`);
                      if (!res.ok) {
                        setStatusMsg(res.diagnostics[0]?.message ?? 'Cannot delete referenced asset.');
                      }
                      setMenuAssetId(null);
                    }}
                  >
                    Delete
                  </button>
                )}
              </div>
            );
          })()}
        </PropertyPopover>
      )}
    </div>
  );
};
