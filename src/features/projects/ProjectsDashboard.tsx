import { ProjectCover } from './ProjectCover';
import { createId } from '../../domain/ids';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FolderOpen, Layers3, Play, Plus, Sparkles, Trash2, Upload } from 'lucide-react';
import { createBlankProject, createNumberWorkshopProject } from '../../domain/fixtures';
import type { ProjectId } from '../../domain/models';
import { migrateProjectDocument } from '../../domain/migrations';
import type { BlobRepository, ProjectRepository, ProjectSummary } from '../../ports/storage';
import { ensureSampleProjectSeeded } from '../../application/autosave';
import './ProjectsDashboard.scss';

export interface ProjectsDashboardProps {
  projectRepo: ProjectRepository;
  blobRepo: BlobRepository;
}

export const ProjectsDashboard: React.FC<ProjectsDashboardProps> = ({
  projectRepo,
  blobRepo,
}) => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      await ensureSampleProjectSeeded(projectRepo);
      const list = await projectRepo.list();
      setProjects(list);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load local projects');
    } finally {
      setLoading(false);
    }
  }, [projectRepo]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const reportFailure = (error: unknown) => setError(error instanceof Error ? error.message : 'Local storage operation failed.');
  const handleCreateBlank = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = newName.trim() || 'Untitled Lesson';
    const doc = createBlankProject(name);
    await projectRepo.save(doc, null);
    setNewName('');
    navigate(`/studio/${doc.id}`);
  };

  const handleCreateSampleCopy = async () => {
    const sample = createNumberWorkshopProject();
    const copyId = createId<'project'>('proj');
    sample.id = copyId;
    sample.name = 'The Number Workshop (Copy)';
    await projectRepo.save(sample, null);
    navigate(`/studio/${copyId}`);
  };

  const handleDelete = async (id: ProjectId, name: string) => {
    if (!window.confirm(`Delete project "${name}" from local storage?`)) return;
    await projectRepo.remove(id);
    await refresh();
  };

  const handleImportCanopy = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const { importCanopyProjectArchive } = await import('../../adapters/export/exportEngine');
    const res = await importCanopyProjectArchive(file, blobRepo);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    const migrated = migrateProjectDocument(res.document);
    if (!migrated.ok || !migrated.document) {
      setError(migrated.diagnostics.map((d) => d.message).join('; '));
      return;
    }
    const doc = migrated.document;
    doc.id = createId<'project'>('proj');
    await projectRepo.save(doc, null);
    navigate(`/studio/${doc.id}`);
  };

  return (
    <div className="cs-dashboard">
      <header className="cs-dashboard__header">
        <div className="cs-dashboard__brand">
          <div className="cs-dashboard__logo" aria-hidden="true"><Layers3 size={20}/></div>
          <div>
            <h1 className="cs-dashboard__title">Canopy Studio</h1>
            <p className="cs-dashboard__subtitle">
              Lesson authoring workspace
            </p>
          </div>
        </div>

        <div className="cs-dashboard__actions">
          <input
            ref={importInputRef}
            type="file"
            accept=".canopy,.zip"
            className="cs-sr-only"
            onChange={(e) => void handleImportCanopy(e).catch(reportFailure)}
          />
          <button
            type="button"
            className="cs-btn"
            onClick={() => importInputRef.current?.click()}
          >
            <Upload size={15} />
            <span>Import .canopy</span>
          </button>
          <button type="button" className="cs-btn" onClick={() => void handleCreateSampleCopy().catch(reportFailure)}>
            <Sparkles size={15} />
            <span>New Sample Copy</span>
          </button>
        </div>
      </header>

      <main className="cs-dashboard__main">
        {error && (
          <div className="cs-dashboard__error" role="alert">
            {error}
          </div>
        )}

        <form className="cs-dashboard__create" onSubmit={(e) => void handleCreateBlank(e).catch(reportFailure)}>
          <input
            type="text"
            className="cs-dashboard__input"
            maxLength={120}
            placeholder="New lesson title"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            aria-label="New lesson title"
          />
          <button type="submit" className="cs-btn cs-btn--primary">
            <Plus size={16} />
            <span>Create Lesson</span>
          </button>
        </form>

        <section aria-label="Local projects">
          <h2 className="cs-dashboard__section-title">Local projects</h2>
          {loading ? (
            <p className="cs-dashboard__empty">Loading local projects…</p>
          ) : projects.length === 0 ? (
            <p className="cs-dashboard__empty">
              No projects yet. Create a new lesson above or import a <code>.canopy</code> archive.
            </p>
          ) : (
            <div className="cs-dashboard__grid">
              {projects.map((p) => (
                <article key={p.id} className="cs-project-card">
                  <button className="cs-project-card__open-cover" aria-label={`Open ${p.name}`} onClick={()=>navigate(`/studio/${p.id}`)}><ProjectCover id={p.id} repository={projectRepo}/></button>
                  <div className="cs-project-card__body">
                    <h3 className="cs-project-card__name">{p.name}</h3>
                    <p className="cs-project-card__meta tabular-nums">
                      {p.sceneCount} scene{p.sceneCount === 1 ? '' : 's'} · Updated{' '}
                      {new Date(p.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="cs-project-card__footer">
                    <button
                      type="button"
                      className="cs-btn cs-btn--primary cs-btn--sm"
                      onClick={() => navigate(`/studio/${p.id}`)}
                    >
                      <FolderOpen size={14} />
                      <span>Open in Studio</span>
                    </button>
                    <button
                      type="button"
                      className="cs-btn cs-btn--sm"
                      onClick={() => navigate(`/play/${p.id}`)}
                      title="Open standalone learner player"
                    >
                      <Play size={14} />
                      <span>Play</span>
                    </button>
                    <button
                      type="button"
                      className="cs-btn cs-btn--sm cs-btn--danger"
                      onClick={() => void handleDelete(p.id, p.name).catch(reportFailure)}
                      aria-label={`Delete ${p.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
