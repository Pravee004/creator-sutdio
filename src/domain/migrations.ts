import { CURRENT_SCHEMA_VERSION, type Diagnostic, type ProjectDocument } from './models';
import { validateProjectDocument } from './schemas';

export interface MigrationResult {
  ok: boolean;
  document?: ProjectDocument;
  migratedFrom?: number;
  diagnostics: Diagnostic[];
}

export function migrateProjectDocument(raw: unknown): MigrationResult {
  if (!raw || typeof raw !== 'object') {
    return {
      ok: false,
      diagnostics: [
        {
          code: 'INVALID_PROJECT_JSON',
          severity: 'error',
          message: 'Project payload is not a valid object',
        },
      ],
    };
  }

  const candidate = structuredClone(raw) as ProjectDocument;
  const startVersion = typeof candidate.schemaVersion === 'number' ? candidate.schemaVersion : 0;

  if (startVersion > CURRENT_SCHEMA_VERSION) {
    return {
      ok: false,
      diagnostics: [
        {
          code: 'UNSUPPORTED_FUTURE_SCHEMA',
          severity: 'error',
          message: `Project schemaVersion ${startVersion} is newer than supported ${CURRENT_SCHEMA_VERSION}`,
        },
      ],
    };
  }

  // Deterministic step-by-step migrations
  if (startVersion < 1) {
    candidate.schemaVersion = 1;
    candidate.scenes = candidate.scenes ?? {};
    candidate.assets = candidate.assets ?? {};
    candidate.artworks = candidate.artworks ?? {};
    candidate.poses = candidate.poses ?? {};
    candidate.animations = candidate.animations ?? {};
    candidate.objects = candidate.objects ?? {};
    candidate.tracks = candidate.tracks ?? {};
    candidate.clips = candidate.clips ?? {};
    candidate.activities = candidate.activities ?? {};
    candidate.actions = candidate.actions ?? {};
    candidate.rules = candidate.rules ?? {};
    candidate.variables = candidate.variables ?? {};
    candidate.lists = candidate.lists ?? {};
    candidate.timers = candidate.timers ?? {};
  }

  const diagnostics = validateProjectDocument(candidate);
  const hasErrors = diagnostics.some((d) => d.severity === 'error');
  if (hasErrors) {
    return { ok: false, diagnostics };
  }

  return {
    ok: true,
    document: candidate,
    migratedFrom: startVersion !== CURRENT_SCHEMA_VERSION ? startVersion : undefined,
    diagnostics,
  };
}
