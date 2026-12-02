import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { ProjectDocument, ProjectId } from '../../domain/models';
import { migrateProjectDocument } from '../../domain/migrations';
import type { ProjectRepository } from '../../ports/storage';
import { LessonPlayer } from './LessonPlayer';

export interface StandalonePlayerRouteProps {
  projectRepo: ProjectRepository;
}

export const StandalonePlayerRoute: React.FC<StandalonePlayerRouteProps> = ({ projectRepo }) => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<ProjectDocument | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!projectId) return;
    void (async () => {
      const loaded = await projectRepo.load(projectId as ProjectId);
      if (!loaded) {
        setError('Lesson not found.');
        return;
      }
      const migrated = migrateProjectDocument(loaded);
      if (!migrated.ok || !migrated.document) {
        setError('Lesson failed validation.');
        return;
      }
      setProject(migrated.document);
    })();
  }, [projectId, projectRepo]);

  if (error) {
    return (
      <div className="cs-studio-loading">
        <p>{error}</p>
        <button type="button" className="cs-btn" onClick={() => navigate('/')}>
          <ArrowLeft size={14} /> Back
        </button>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="cs-studio-loading">
        <p>Loading lesson…</p>
      </div>
    );
  }

  return <LessonPlayer project={project} mode="player" showDiagnosticsToggle={false} />;
};
