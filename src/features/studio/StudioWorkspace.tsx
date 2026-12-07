import { openObjectArtwork } from '../../application/openObjectArtwork';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  PanelsTopLeft,
  ChevronRight,
  Database,
  Download,
  Film,
  FolderKanban,
  GitBranch,
  Layers,
  PanelLeftClose,
  Play,
  Redo2,
  Sliders,
  Sparkles,
  Undo2,
  Volume2,
} from 'lucide-react';
import type { Activity, ProjectId, SceneId } from '../../domain/models';
import { migrateProjectDocument } from '../../domain/migrations';
import type { BlobRepository, ProjectRepository } from '../../ports/storage';
import { AutosaveCoordinator, useSaveStore } from '../../application/autosave';
import { useProjectStore } from '../../application/projectStore';
import { useEditorStore, type ScenePanelKey } from '../../application/editorStore';
import { useDesignDraftStore } from '../../application/designDraftStore';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { ModalDialog } from '../../components/ui/ModalDialog';
import { Tooltip } from '../../components/ui/Tooltip';
import { SceneCanvas } from '../scene/SceneCanvas';
import { ScenesPanel } from '../scene/panels/ScenesPanel';
import { LayersPanel } from '../scene/panels/LayersPanel';
import { AssetsPanel } from '../scene/panels/AssetsPanel';
import { AudioPanel } from '../scene/panels/AudioPanel';
import { ActivitiesPanel } from '../scene/panels/ActivitiesPanel';
import { DataPanel } from '../scene/panels/DataPanel';
import { PropertiesPanel } from '../scene/panels/PropertiesPanel';
import { MappingPanel } from '../mapping/MappingPanel';
import { MappingGraphView } from '../mapping/MappingGraphView';
import { TimelineShell } from '../scene/timeline/TimelineShell';
import { DesignWorkspace } from '../design/DesignWorkspace';
import { LessonPlayer } from '../player/LessonPlayer';
import { StudioSearch } from './StudioSearch';
import { useStudioShortcuts } from './useStudioShortcuts';
import { recoverArtworkFromSourceSvg } from '../../adapters/svg/svgSanitizer';
import { loadPublicAssetLibrary } from '../scene/panels/assetLibrary';
const ExportDialog = React.lazy(() => import('./ExportDialog').then(module => ({default:module.ExportDialog})));
import './StudioWorkspace.scss';

export interface StudioWorkspaceProps {
  projectRepo: ProjectRepository;
  blobRepo: BlobRepository;
}

const RAIL_ITEMS: { key: ScenePanelKey; label: string; icon: React.ReactNode }[] = [
  { key: 'scenes', label: 'Scenes', icon: <Film size={18} /> },
  { key: 'layers', label: 'Layers', icon: <Layers size={18} /> },
  { key: 'assets', label: 'Assets', icon: <FolderKanban size={18} /> },
  { key: 'audio', label: 'Audio', icon: <Volume2 size={18} /> },
  { key: 'activities', label: 'Activities', icon: <Sparkles size={18} /> },
  { key: 'data', label: 'Data', icon: <Database size={18} /> },
  { key: 'properties', label: 'Props', icon: <Sliders size={18} /> },
  { key: 'mapping', label: 'Mapping', icon: <GitBranch size={18} /> },
];

export const StudioWorkspace: React.FC<StudioWorkspaceProps> = ({
  projectRepo,
  blobRepo,
}) => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const doc = useProjectStore((s) => s.document);
  const lifecycle = useProjectStore((s) => s.lifecycle);
  const loadError = useProjectStore((s) => s.loadError);
  const undoStack = useProjectStore((s) => s.undoStack);
  const redoStack = useProjectStore((s) => s.redoStack);
  const openProject = useProjectStore((s) => s.openProject);
  const closeProject = useProjectStore((s) => s.closeProject);
  const setLoading = useProjectStore((s) => s.setLoading);
  const setLoadError = useProjectStore((s) => s.setLoadError);
  const dispatch = useProjectStore((s) => s.dispatch);
  const undo = useProjectStore((s) => s.undo);
  const redo = useProjectStore((s) => s.redo);

  const saveState = useSaveStore((s) => s.saveState);

  const mode = useEditorStore((s) => s.mode);
  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const leftPanel = useEditorStore((s) => s.leftPanel);
  const leftPanelCollapsed = useEditorStore((s) => s.leftPanelCollapsed);
  const mappingExpanded = useEditorStore((s) => s.mappingExpanded);
  const preferences = useEditorStore((s) => s.preferences);

  const setMode = useEditorStore((s) => s.setMode);
  const setActiveScene = useEditorStore((s) => s.setActiveScene);
  const setLeftPanel = useEditorStore((s) => s.setLeftPanel);
  const toggleLeftPanelCollapsed = useEditorStore((s) => s.toggleLeftPanelCollapsed);
  const updatePreferences = useEditorStore((s) => s.updatePreferences);

  const designDraft = useDesignDraftStore();

  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState('');
  const [previewConfig, setPreviewConfig] = useState<{
    open: boolean;
    mode: 'preview' | 'test';
    sceneId?: SceneId;
    onlyScene?: boolean;
    activityId?: Activity['id'];
  }>({ open: false, mode: 'preview' });
  const [exportOpen, setExportOpen] = useState(false);

  const coordinator = useMemo(() => new AutosaveCoordinator(projectRepo, 750), [projectRepo]);
  const initializedRevRef = useRef<number | null>(null);

  // Load project from IndexedDB
  useEffect(() => {
    if (!projectId) return;
    let cancelled = false;
    setLoading();
    void (async () => {
      try {
        const loaded = await projectRepo.load(projectId as ProjectId);
        if (cancelled) return;
        if (!loaded) {
          setLoadError('Project not found in local storage.');
          return;
        }
        const migrated = migrateProjectDocument(loaded);
        if (!migrated.ok || !migrated.document) {
          setLoadError(migrated.diagnostics.map((d) => d.message).join('; '));
          return;
        }
        for (const [aid, art] of Object.entries(migrated.document.artworks)) {
          if (art?.sourceSvg) {
            migrated.document.artworks[aid as keyof typeof migrated.document.artworks] =
              recoverArtworkFromSourceSvg(art);
          }
        }
        const missingLibAssets = Object.values(migrated.document.assets).filter(
          (a) =>
            a &&
            a.kind === 'artwork' &&
            a.tags.some((t) => t.startsWith('library:')) &&
            !migrated.document!.artworks[a.artworkId]?.sourceSvg
        );
        if (missingLibAssets.length > 0) {
          const libItems = await loadPublicAssetLibrary();
          if (cancelled) return;
          for (const asset of missingLibAssets) {
            if (!asset || asset.kind !== 'artwork') continue;
            const libTag = asset.tags.find((t) => t.startsWith('library:'));
            const libPath = libTag?.slice('library:'.length);
            const match = libItems.find((item) => item.path === libPath);
            const existingArt = migrated.document.artworks[asset.artworkId];
            if (match && existingArt) {
              migrated.document.artworks[asset.artworkId] = {
                ...structuredClone(match.artwork),
                id: existingArt.id,
                name: existingArt.name,
                revision: existingArt.revision,
                registration: existingArt.registration,
              };
            }
          }
        }
        initializedRevRef.current = migrated.document.revision;
        openProject(migrated.document);
        coordinator.initProject(migrated.document, true);
        const firstScene = migrated.document.sceneOrder[0];
        if (firstScene) setActiveScene(firstScene);
      } catch (err) {
        if (!cancelled) setLoadError(err instanceof Error ? err.message : 'Failed to load project');
      }
    })();

    return () => {
      cancelled = true;
      coordinator.dispose();
      closeProject();
    };
  }, [projectId, projectRepo, coordinator, closeProject, openProject, setActiveScene, setLoadError, setLoading]);

  // Schedule autosave on authored revision changes
  useEffect(() => {
    if (!doc) return;
    if (initializedRevRef.current === doc.revision) {
      initializedRevRef.current = null;
      return;
    }
    coordinator.scheduleSave(doc);
  }, [doc, coordinator]);

  // Centralized studio-level keyboard shortcuts (Spacebar playback, Undo/Redo/Save, tools, playhead)
  useStudioShortcuts({
    onSave: () => {
      if (doc) void coordinator.flush(doc.id);
    },
  });

  const handleModeSwitch = (nextMode: 'scene' | 'design') => {
    if (nextMode === mode) return;
    if (mode === 'design' && designDraft.active && designDraft.dirty) {
      if (!window.confirm('Discard unsaved artwork draft and return to Scene Mode?')) {
        return;
      }
      designDraft.closeDraft();
    }
    if (nextMode === 'design' && doc) {
      designDraft.closeDraft();
      const id = useEditorStore.getState().selectedObjectIds[0];
      const object = id && doc.objects[id];
      if (object) openObjectArtwork(doc, object);
    } else designDraft.closeDraft();
    setMode(nextMode);
  };

  const handleResizePanelStart = (e: React.PointerEvent<HTMLDivElement>) => {
    const startX = e.clientX;
    const startW = preferences.leftPanelWidth;
    const onMove = (ev: PointerEvent) => {
      const nextW = Math.max(280, Math.min(420, startW + (ev.clientX - startX)));
      updatePreferences({ leftPanelWidth: nextW });
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  useEffect(() => {
    if (doc && (!activeSceneId || !doc.scenes[activeSceneId]) && doc.sceneOrder[0]) {
      setActiveScene(doc.sceneOrder[0]);
    }
  }, [doc, activeSceneId, setActiveScene]);

  if (lifecycle === 'loading' || lifecycle === 'closed') {
    return (
      <div className="cs-studio-loading">
        <p>Loading Canopy Studio…</p>
      </div>
    );
  }

  if (lifecycle === 'error' || !doc) {
    return (
      <div className="cs-studio-loading">
        <p>{loadError ?? 'Unable to open project.'}</p>
        <button type="button" className="cs-btn cs-btn--primary" onClick={() => navigate('/')}>
          Back to Projects
        </button>
      </div>
    );
  }

  const saveLabel =
    saveState?.phase === 'saving'
      ? 'Saving…'
      : saveState?.phase === 'scheduled'
      ? 'Unsaved changes'
      : saveState?.phase === 'conflict'
      ? 'Revision conflict'
      : saveState?.phase === 'error'
      ? "Couldn't save"
      : 'Saved locally';

  return (
    <div className="cs-studio-shell">
      {/* Top Application Bar (52px) */}
      <header className="cs-topbar">
        <div className="cs-topbar__left">
          <Tooltip label="Back to Projects">
            <button
              type="button"
              className="cs-tool-btn"
              aria-label="Back to Projects"
              onClick={() => {
                if (mode === 'design' && designDraft.dirty && !window.confirm('Discard unsaved artwork and return to projects?')) return;
                void coordinator.flush(doc.id).then(saved => { if (saved) { designDraft.closeDraft(); setMode('scene'); navigate('/'); } });
              }}
            >
              <PanelsTopLeft size={18} />
            </button>
          </Tooltip>

          {editingTitle ? (
            <input
              type="text"
              className="cs-topbar__title-input"
              autoFocus
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              onBlur={() => {
                if (titleDraft.trim()) dispatch({ type: 'renameProject', name: titleDraft });
                setEditingTitle(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  if (titleDraft.trim()) dispatch({ type: 'renameProject', name: titleDraft });
                  setEditingTitle(false);
                } else if (e.key === 'Escape') {
                  setEditingTitle(false);
                }
              }}
            />
          ) : (
            <button
              type="button"
              className="cs-topbar__title-btn"
              onClick={() => {
                setTitleDraft(doc.name);
                setEditingTitle(true);
              }}
              title="Click to rename project"
            >
              {doc.name}
            </button>
          )}

          <span className={`cs-topbar__save-badge cs-topbar__save-badge--${saveState?.phase ?? 'idle'}`}>
            {saveLabel}
          </span>
          {saveState?.phase === 'error' && <button className="cs-btn cs-btn--sm" title={saveState.errorMessage} onClick={() => void coordinator.flush(doc.id)}>Retry save</button>}
        </div>

        <div className="cs-topbar__center">
          <SegmentedControl
            ariaLabel="Editor Mode"
            size="md"
            value={mode}
            options={[
              { value: 'scene', label: 'Scene' },
              { value: 'design', label: 'Design' },
            ]}
            onChange={handleModeSwitch}
          />
        </div>

        <div className="cs-topbar__right">
          <StudioSearch/>
          <Tooltip label="Undo" shortcut="Cmd/Ctrl + Z" disabled={mode === 'design' ? !designDraft.undoStack.length : !undoStack.length}>
            <button
              type="button"
              className="cs-tool-btn"
              aria-label="Undo"
              disabled={mode === 'design' ? !designDraft.undoStack.length : !undoStack.length}
              onClick={() => mode === 'design' ? designDraft.undoDraft() : undo()}
            >
              <Undo2 size={16} />
            </button>
          </Tooltip>
          <Tooltip label="Redo" shortcut="Cmd/Ctrl + Shift + Z" disabled={mode === 'design' ? !designDraft.redoStack.length : !redoStack.length}>
            <button
              type="button"
              className="cs-tool-btn"
              aria-label="Redo"
              disabled={mode === 'design' ? !designDraft.redoStack.length : !redoStack.length}
              onClick={() => mode === 'design' ? designDraft.redoDraft() : redo()}
            >
              <Redo2 size={16} />
            </button>
          </Tooltip>
          <button
            type="button"
            className="cs-btn cs-btn--sm"
            onClick={() => setExportOpen(true)}
          >
            <Download size={14} />
            <span>Export</span>
          </button>
          <button
            type="button"
            className="cs-btn cs-btn--sm cs-btn--primary"
            disabled={doc.sceneOrder.length === 0}
            onClick={() =>
              setPreviewConfig({ open: true, mode: 'preview', sceneId: activeSceneId ?? undefined })
            }
          >
            <Play size={14} />
            <span>Preview</span>
          </button>
        </div>
      </header>

      {/* Workspace Body */}
      {mode === 'design' ? (
        <DesignWorkspace />
      ) : (
        <div className="cs-studio-body">
          {/* Left Navigation Rail (52px) */}
          <nav className="cs-nav-rail" aria-label="Studio panels">
            {RAIL_ITEMS.map((item) => {
              const active = leftPanel === item.key && !leftPanelCollapsed;
              return (
                <button
                  key={item.key}
                  type="button"
                  className={`cs-nav-rail__item ${active ? 'cs-nav-rail__item--active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => {
                    if (leftPanel === item.key && !leftPanelCollapsed) {
                      toggleLeftPanelCollapsed();
                    } else {
                      setLeftPanel(item.key);
                    }
                  }}
                >
                  {item.icon}
                  <span className="cs-nav-rail__label">{item.label}</span>
                </button>
              );
            })}
            <Tooltip label={leftPanelCollapsed ? 'Expand panel' : 'Collapse panel'} placement="right">
              <button
                type="button"
                className="cs-nav-rail__collapse"
                aria-label={leftPanelCollapsed ? 'Expand panel' : 'Collapse panel'}
                onClick={toggleLeftPanelCollapsed}
              >
                {leftPanelCollapsed ? <ChevronRight size={16} /> : <PanelLeftClose size={16} />}
              </button>
            </Tooltip>
          </nav>

          {/* Single Contextual Left Panel (Resizable) */}
          {!leftPanelCollapsed && (
            <aside
              className="cs-left-panel"
              style={{ inlineSize: `${preferences.leftPanelWidth}px` }}
              aria-label="Contextual panel"
            >
              <div className="cs-left-panel__inner">
                {leftPanel === 'scenes' && <ScenesPanel />}
                {leftPanel === 'layers' && <LayersPanel />}
                {leftPanel === 'assets' && <AssetsPanel blobRepo={blobRepo} />}
                {leftPanel === 'audio' && <AudioPanel blobRepo={blobRepo} />}
                {leftPanel === 'activities' && <ActivitiesPanel />}
                {leftPanel === 'data' && <DataPanel />}
                {leftPanel === 'properties' && (
                  <PropertiesPanel
                    onOpenPreview={(m, actId) =>
                      setPreviewConfig({
                        open: true,
                        mode: m === 'test' ? 'test' : 'preview',
                        sceneId: m === 'project' ? undefined : activeSceneId ?? undefined,
                        onlyScene: m === 'scene',
                        activityId: actId,
                      })
                    }
                  />
                )}
                {leftPanel === 'mapping' && <MappingPanel />}
              </div>
              <div
                className="cs-left-panel__resizer"
                role="separator"
                aria-orientation="vertical"
                onPointerDown={handleResizePanelStart}
              />
            </aside>
          )}

          {/* Central Editing Column: Canvas (or Expanded Mapping) + Bottom Timeline */}
          <div className="cs-editing-column">
            {mappingExpanded ? <MappingGraphView /> : <SceneCanvas />}
            <TimelineShell />
          </div>
        </div>
      )}

      {/* Preview Modal */}
      <ModalDialog
        open={previewConfig.open}
        title={`Preview — ${doc.name}`}
        onClose={() => setPreviewConfig({ open: false, mode: 'preview' })}
        size="xl"
      >
        <LessonPlayer
          project={doc}
          mode={previewConfig.mode}
          startSceneId={previewConfig.sceneId}
          testActivityId={previewConfig.activityId}
          onlyScene={previewConfig.onlyScene}
          showDiagnosticsToggle={true}
        />
      </ModalDialog>

      {/* Export Dialog */}
      {exportOpen && <React.Suspense fallback={<div role="status" className="cs-route-loading">Opening export…</div>}>
      <ExportDialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        project={doc}
        blobRepo={blobRepo}
      />
      </React.Suspense>}
    </div>
  );
};
