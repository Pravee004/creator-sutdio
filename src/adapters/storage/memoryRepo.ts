import { createId } from '../../domain/ids';
import type { BlobId, BlobRef, ProjectDocument, ProjectId } from '../../domain/models';
import {
  RevisionConflictError,
  type BlobRepository,
  type ProjectRepository,
  type ProjectSummary,
  type RecoverySnapshot,
} from '../../ports/storage';

export class MemoryProjectRepository implements ProjectRepository {
  private projects = new Map<ProjectId, ProjectDocument>();
  private snapshots = new Map<ProjectId, RecoverySnapshot[]>();
  private seeded = false;
  public failNextSaveError: Error | null = null;

  async load(id: ProjectId): Promise<ProjectDocument | null> {
    const doc = this.projects.get(id);
    return doc ? structuredClone(doc) : null;
  }

  async save(doc: ProjectDocument, expectedPreviousRevision: number | null): Promise<void> {
    if (this.failNextSaveError) {
      const err = this.failNextSaveError;
      this.failNextSaveError = null;
      throw err;
    }

    const existing = this.projects.get(doc.id);
    const actualRevision = existing ? existing.revision : null;

    if (expectedPreviousRevision !== actualRevision) {
      throw new RevisionConflictError(doc.id, expectedPreviousRevision, actualRevision);
    }

    this.projects.set(doc.id, structuredClone(doc));
  }

  async list(): Promise<ProjectSummary[]> {
    return Array.from(this.projects.values())
      .map((doc) => ({
        id: doc.id,
        name: doc.name,
        updatedAt: doc.updatedAt,
        sceneCount: doc.sceneOrder.length,
      }))
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  async remove(id: ProjectId): Promise<void> {
    this.projects.delete(id);
    this.snapshots.delete(id);
  }

  async getSeededFlag(): Promise<boolean> {
    return this.seeded;
  }

  async setSeededFlag(): Promise<void> {
    this.seeded = true;
  }

  async saveRecoverySnapshot(snapshot: RecoverySnapshot): Promise<void> {
    const list = this.snapshots.get(snapshot.projectId) ?? [];
    list.unshift(structuredClone(snapshot));
    this.snapshots.set(snapshot.projectId, list.slice(0, 3));
  }

  async listRecoverySnapshots(projectId: ProjectId): Promise<RecoverySnapshot[]> {
    return structuredClone(this.snapshots.get(projectId) ?? []);
  }
}

export class MemoryBlobRepository implements BlobRepository {
  private blobs = new Map<BlobId, Blob>();

  async put(blob: Blob): Promise<BlobRef> {
    const blobId = createId<'blob'>('blob');
    this.blobs.set(blobId, blob);
    return {
      blobId,
      mimeType: blob.type || 'application/octet-stream',
      byteLength: blob.size,
    };
  }

  async get(id: BlobId): Promise<Blob | null> {
    return this.blobs.get(id) ?? null;
  }

  async remove(id: BlobId): Promise<void> {
    this.blobs.delete(id);
  }

  async has(id: BlobId): Promise<boolean> {
    return this.blobs.has(id);
  }
}
