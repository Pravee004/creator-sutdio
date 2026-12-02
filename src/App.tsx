import { MediaRepository } from './components/render/useMediaSource';
import React, { lazy, Suspense, useMemo } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { IndexedDbBlobRepository, IndexedDbProjectRepository } from './adapters/storage/indexedDbRepo';
import { ProjectsDashboard } from './features/projects/ProjectsDashboard';
const StudioWorkspace = lazy(() => import('./features/studio/StudioWorkspace').then(module => ({ default: module.StudioWorkspace })));
const StandalonePlayerRoute = lazy(() => import('./features/player/StandalonePlayerRoute').then(module => ({ default: module.StandalonePlayerRoute })));

export const App: React.FC = () => {
  const projectRepo = useMemo(() => new IndexedDbProjectRepository(), []);
  const blobRepo = useMemo(() => new IndexedDbBlobRepository(), []);

  return (
    <MediaRepository.Provider value={blobRepo}><BrowserRouter>
      <Suspense fallback={<div className="cs-route-loading" role="status">Opening workspace…</div>}>
      <Routes>
        <Route
          path="/"
          element={<ProjectsDashboard projectRepo={projectRepo} blobRepo={blobRepo} />}
        />
        <Route
          path="/studio/:projectId"
          element={<StudioWorkspace projectRepo={projectRepo} blobRepo={blobRepo} />}
        />
        <Route
          path="/play/:projectId"
          element={<StandalonePlayerRoute projectRepo={projectRepo} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
    </BrowserRouter></MediaRepository.Provider>
  );
};

export default App;
