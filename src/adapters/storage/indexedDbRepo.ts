import Dexie, { type Table } from 'dexie';
import { createId } from '../../domain/ids';
import type { BlobId, BlobRef, CanvasToolbarToolId, ProjectDocument, ProjectId, WorkspacePreferences } from '../../domain/models';
import {
  RevisionConflictError,
  type BlobRepository,
  type PreferencesRepository,
  type ProjectRepository,
  type ProjectSummary,
  type RecoverySnapshot,
} from '../../ports/storage';

interface ProjectRow {
  id: ProjectId;
  name: string;
  updatedAt: string;
  revision: number;
  document: ProjectDocument;
}

interface BlobRow {
  blobId: BlobId;
  mimeType: string;
  byteLength: number;
  contentHash?: string;
  blob: Blob;
}

interface MetadataRow {
  key: string;
  value: unknown;
}

class CanopyDatabase extends Dexie {
  projects!: Table<ProjectRow, ProjectId>;
  blobs!: Table<BlobRow, BlobId>;
  recoverySnapshots!: Table<RecoverySnapshot, string>;
  metadata!: Table<MetadataRow, string>;

  constructor() {
    super('CanopyStudioDB');
    this.version(1).stores({
      projects: 'id, updatedAt',
      blobs: 'blobId',
      recoverySnapshots: 'snapshotId, projectId, createdAt',
      metadata: 'key',
    });
  }
}

const db = new CanopyDatabase();

export class IndexedDbProjectRepository implements ProjectRepository {
  async load(id: ProjectId): Promise<ProjectDocument | null> {
    const row = await db.projects.get(id);
    return row ? structuredClone(row.document) : null;
  }

  async save(doc: ProjectDocument, expectedPreviousRevision: number | null): Promise<void> {
    const cloned = structuredClone(doc);
    await db.transaction('rw', db.projects, async () => {
      const existing = await db.projects.get(cloned.id);
      const actualRevision = existing ? existing.revision : null;
      if (expectedPreviousRevision !== actualRevision) {
        throw new RevisionConflictError(cloned.id, expectedPreviousRevision, actualRevision);
      }
      await db.projects.put({
        id: cloned.id,
        name: cloned.name,
        updatedAt: cloned.updatedAt,
        revision: cloned.revision,
        document: cloned,
      });
    });
  }

  async list(): Promise<ProjectSummary[]> {
    const rows = await db.projects.orderBy('updatedAt').reverse().toArray();
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      updatedAt: row.updatedAt,
      sceneCount: row.document.sceneOrder.length,
    }));
  }

  async remove(id: ProjectId): Promise<void> {
    await db.transaction('rw', db.projects, db.recoverySnapshots, async () => {
      await db.projects.delete(id);
      await db.recoverySnapshots.where('projectId').equals(id).delete();
    });
  }

  async getSeededFlag(): Promise<boolean> {
    const row = await db.metadata.get('sample_seeded_v1');
    return row?.value === true;
  }

  async setSeededFlag(): Promise<void> {
    await db.metadata.put({ key: 'sample_seeded_v1', value: true });
  }

  async saveRecoverySnapshot(snapshot: RecoverySnapshot): Promise<void> {
    const cloned = structuredClone(snapshot);
    await db.transaction('rw', db.recoverySnapshots, async () => {
      await db.recoverySnapshots.put(cloned);
      const all = await db.recoverySnapshots.where('projectId').equals(snapshot.projectId).sortBy('createdAt');
      if (all.length > 3) {
        const toDelete = all.slice(0, all.length - 3).map((s) => s.snapshotId);
        await db.recoverySnapshots.bulkDelete(toDelete);
      }
    });
  }

  async listRecoverySnapshots(projectId: ProjectId): Promise<RecoverySnapshot[]> {
    const all = await db.recoverySnapshots.where('projectId').equals(projectId).sortBy('createdAt');
    return all.reverse();
  }
}

export class IndexedDbBlobRepository implements BlobRepository {
  async put(blob: Blob): Promise<BlobRef> {
    const blobId = createId<'blob'>('blob');
    let contentHash: string | undefined;
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const buf = await blob.arrayBuffer();
      const hashBuf = await crypto.subtle.digest('SHA-256', buf);
      contentHash = Array.from(new Uint8Array(hashBuf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    await db.blobs.put({
      blobId,
      mimeType: blob.type || 'application/octet-stream',
      byteLength: blob.size,
      contentHash,
      blob,
    });
    return {
      blobId,
      mimeType: blob.type || 'application/octet-stream',
      byteLength: blob.size,
      contentHash,
    };
  }

  async get(id: BlobId): Promise<Blob | null> {
    const row = await db.blobs.get(id);
    return row ? row.blob : null;
  }

  async remove(id: BlobId): Promise<void> {
    await db.blobs.delete(id);
  }

  async has(id: BlobId): Promise<boolean> {
    const count = await db.blobs.where('blobId').equals(id).count();
    return count > 0;
  }
}

const PREFS_KEY = 'canopy_studio_prefs_v1';

export const DEFAULT_CANVAS_TOOLBAR_TOOLS: CanvasToolbarToolId[] = [
  'duplicate',
  'group',
  'ungroup',
  'flipHorizontal',
  'flipVertical',
  'delete',
];

export const DEFAULT_PREFERENCES: WorkspacePreferences = {
  leftPanelWidth: 320,
  timelineHeight: 260,
  collapsedPanels: [],
  timelineZoom: 0.12, // px per ms (120px = 1 second)
  trackHeights: {},
  guidesVisible: true,
  gridVisible: false,
  canvasToolbarTools: [...DEFAULT_CANVAS_TOOLBAR_TOOLS],
};

export class LocalStoragePreferencesRepository implements PreferencesRepository {
  load(): WorkspacePreferences {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return { ...DEFAULT_PREFERENCES };
      const parsed = JSON.parse(raw) as Partial<WorkspacePreferences>;
      return {
        ...DEFAULT_PREFERENCES,
        ...parsed,
        canvasToolbarTools: Array.isArray(parsed.canvasToolbarTools)
          ? parsed.canvasToolbarTools
          : [...DEFAULT_CANVAS_TOOLBAR_TOOLS],
      };
    } catch {
      return { ...DEFAULT_PREFERENCES };
    }
  }

  save(prefs: WorkspacePreferences): void {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore quota errors on preferences
    }
  }
}
