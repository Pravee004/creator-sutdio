import { CURRENT_SCHEMA_VERSION, type Diagnostic, type ProjectDocument, type TapClickConfig, type TapMode } from './models';
import { validateProjectDocument } from './schemas';

export function inferTapModeFromLegacy(config: TapClickConfig): TapMode {
  if (config.tapMode) return config.tapMode;
  if (config.purpose === 'trigger') return 'trigger';
  if (config.purpose === 'explore') return 'explore';
  if (config.purpose === 'reveal') return 'reveal';
  if (config.purpose === 'sequence' || config.validation.kind === 'sequence') return 'tapInOrder';
  if (config.selection.mode === 'multiple' || (config.validation.kind === 'correctObjects' && config.validation.match === 'all')) {
    return 'selectMultiple';
  }
  return 'selectOne';
}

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

  // Idempotent normalization of legacy tapClick activities without losing data
  for (const act of Object.values(candidate.activities)) {
    if (!act || act.kind !== 'tapClick') continue;
    const cfg = act.config;
    if (!cfg.tapMode) {
      cfg.tapMode = inferTapModeFromLegacy(cfg);
    }
    if (!cfg.endPolicy) {
      cfg.endPolicy = act.activation === 'blocking' ? 'untilCompleted' : 'fixed';
    }
    if (!cfg.onCompletion) {
      cfg.onCompletion = 'resume';
    }
    if (cfg.tapMode === 'explore' && cfg.repeatVisits === undefined) {
      cfg.repeatVisits = true;
    }
    if (cfg.tapMode === 'reveal' && cfg.repeatVisits === undefined) {
      cfg.repeatVisits = false;
    }
    if (cfg.tapMode === 'tapInOrder' && !cfg.retryPolicy) {
      cfg.retryPolicy = 'keepProgress';
    }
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
