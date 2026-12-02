import { createId, nowIso } from '../domain/ids';
import { createNumberWorkshopProject } from '../domain/fixtures';
import type { ProjectDocument, ProjectId } from '../domain/models';
import { RevisionConflictError, type ProjectRepository, type SaveState } from '../ports/storage';
import { create } from 'zustand';

interface AutosaveStoreState {
  saveState: SaveState | null;
  setSaveState: (state: SaveState | null) => void;
}

export const useSaveStore = create<AutosaveStoreState>((set) => ({
  saveState: null,
  setSaveState: (saveState) => set({ saveState }),
}));

export async function ensureSampleProjectSeeded(repo: ProjectRepository): Promise<void> {
  const alreadySeeded = await repo.getSeededFlag();
  if (alreadySeeded) return;
  const existing = await repo.list();
  if (existing.length === 0) {
    const sample = createNumberWorkshopProject();
    try { await repo.save(sample, null); } catch (error) {
      if (!(error instanceof RevisionConflictError) || !(await repo.load(sample.id))) throw error;
    }
  }
  await repo.setSeededFlag();
}

export class AutosaveCoordinator {
  private timer: ReturnType<typeof setTimeout> | null = null;
  private inFlight: Promise<boolean> | null = null;
  private pendingDoc: ProjectDocument | null = null;
  private savedRevision: number | null = null;
  private lastSnapshotAt = 0;

  constructor(
    private readonly repo: ProjectRepository,
    private readonly debounceMs = 750
  ) {}

  initProject(doc: ProjectDocument, isPersisted: boolean): void {
    this.cancelTimer();
    this.pendingDoc = null;
    this.savedRevision = isPersisted ? doc.revision : null;
    useSaveStore.getState().setSaveState({
      projectId: doc.id,
      currentRevision: doc.revision,
      savedRevision: this.savedRevision,
      inFlightRevision: null,
      phase: isPersisted ? 'idle' : 'scheduled',
      lastSavedAt: isPersisted ? nowIso() : undefined,
    });
    if (!isPersisted) {
      this.scheduleSave(doc);
    }
  }

  scheduleSave(doc: ProjectDocument): void {
    this.pendingDoc = structuredClone(doc);
    const current = useSaveStore.getState().saveState;
    useSaveStore.getState().setSaveState({
      projectId: doc.id,
      currentRevision: doc.revision,
      savedRevision: this.savedRevision,
      inFlightRevision: current?.inFlightRevision ?? null,
      phase: 'scheduled',
      lastSavedAt: current?.lastSavedAt,
    });

    this.cancelTimer();
    this.timer = setTimeout(() => {
      void this.flush(doc.id);
    }, this.debounceMs);
  }

  async flush(expectedProjectId?: ProjectId): Promise<boolean> {
    this.cancelTimer();
    if (!this.inFlight) {
      this.inFlight = this.drain(expectedProjectId).finally(() => { this.inFlight = null; });
    }
    return this.inFlight;
  }

  private async drain(expectedProjectId?: ProjectId): Promise<boolean> {
    while (this.pendingDoc) {
      const snapshot = this.pendingDoc;
      if (expectedProjectId && snapshot.id !== expectedProjectId) return false;
      this.pendingDoc = null;
      if (!(await this.write(snapshot))) return false;
    }
    return true;
  }

  private async write(docToSave: ProjectDocument): Promise<boolean> {
    useSaveStore.getState().setSaveState({
      projectId: docToSave.id,
      currentRevision: docToSave.revision,
      savedRevision: this.savedRevision,
      inFlightRevision: docToSave.revision,
      phase: 'saving',
      lastSavedAt: useSaveStore.getState().saveState?.lastSavedAt,
    });

    try {
      await this.repo.save(docToSave, this.savedRevision);
      this.savedRevision = docToSave.revision;

      // Save periodic recovery snapshot (~60s)
      const nowMs = Date.now();
      if (nowMs - this.lastSnapshotAt > 60_000) {
        this.lastSnapshotAt = nowMs;
        await this.repo
          .saveRecoverySnapshot({
            snapshotId: createId<'project'>('snap'),
            projectId: docToSave.id,
            revision: docToSave.revision,
            createdAt: nowIso(),
            reason: 'autosave',
            document: docToSave,
          })
          .catch(() => {
            // Non-fatal if snapshot write fails
          });
      }

      const queuedDoc = this.pendingDoc as ProjectDocument | null;
      const newestRev = queuedDoc ? queuedDoc.revision : docToSave.revision;
      useSaveStore.getState().setSaveState({
        projectId: docToSave.id,
        currentRevision: newestRev,
        savedRevision: this.savedRevision,
        inFlightRevision: null,
        phase: queuedDoc ? 'scheduled' : 'idle',
        lastSavedAt: nowIso(),
      });

      return true;
    } catch (err) {
      this.pendingDoc ??= docToSave;
      const isConflict = err instanceof RevisionConflictError;
      const queuedDoc = this.pendingDoc as ProjectDocument | null;
      useSaveStore.getState().setSaveState({
        projectId: docToSave.id,
        currentRevision: Math.max(docToSave.revision, queuedDoc?.revision ?? 0),
        savedRevision: this.savedRevision,
        inFlightRevision: null,
        phase: isConflict ? 'conflict' : 'error',
        errorCode: isConflict ? 'REVISION_CONFLICT' : 'SAVE_FAILED',
        errorMessage: err instanceof Error ? err.message : 'Failed to save locally',
      });
      return false;
    }
  }

  dispose(): void {
    this.cancelTimer();
    this.pendingDoc = null;
  }

  private cancelTimer(): void {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}
