import type { BlobId, BlobRef, ISODate, ProjectDocument, ProjectId, WorkspacePreferences } from '../domain/models';

export interface ProjectSummary {
  id: ProjectId;
  name: string;
  updatedAt: ISODate;
  sceneCount: number;
}

export interface RecoverySnapshot {
  snapshotId: string;
  projectId: ProjectId;
  revision: number;
  createdAt: ISODate;
  reason: 'autosave' | 'preMigration' | 'manual';
  document: ProjectDocument;
}

export class RevisionConflictError extends Error {
  constructor(
    public readonly projectId: ProjectId,
    public readonly expectedRevision: number | null,
    public readonly actualRevision: number | null
  ) {
    super(`Revision conflict for ${projectId}: expected ${expectedRevision}, got ${actualRevision}`);
    this.name = 'RevisionConflictError';
  }
}

export interface ProjectRepository {
  load(id: ProjectId): Promise<ProjectDocument | null>;
  save(doc: ProjectDocument, expectedPreviousRevision: number | null): Promise<void>;
  list(): Promise<ProjectSummary[]>;
  remove(id: ProjectId): Promise<void>;
  getSeededFlag(): Promise<boolean>;
  setSeededFlag(): Promise<void>;
  saveRecoverySnapshot(snapshot: RecoverySnapshot): Promise<void>;
  listRecoverySnapshots(projectId: ProjectId): Promise<RecoverySnapshot[]>;
}

export interface BlobRepository {
  put(blob: Blob): Promise<BlobRef>;
  get(id: BlobId): Promise<Blob | null>;
  remove(id: BlobId): Promise<void>;
  has(id: BlobId): Promise<boolean>;
}

export interface SaveState {
  projectId: ProjectId;
  currentRevision: number;
  savedRevision: number | null;
  inFlightRevision: number | null;
  phase: 'idle' | 'scheduled' | 'saving' | 'error' | 'conflict';
  lastSavedAt?: ISODate;
  errorCode?: string;
  errorMessage?: string;
}

export interface PreferencesRepository {
  load(): WorkspacePreferences;
  save(prefs: WorkspacePreferences): void;
}
