/// <reference lib="webworker" />
/// <reference types="vite/client" />
import { env as transformersEnv } from '@huggingface/transformers';
import { KokoroTTS } from 'kokoro-js';
import ortMjsUrl from './ort-wasm-simd-threaded.jsep.mjs?url';

export const KOKORO_REMOTE_MODEL_ID = 'onnx-community/Kokoro-82M-v1.0-ONNX';
export const KOKORO_LOCAL_MODEL_ID = 'kokoro';

const REMOTE_VOICE_PREFIX =
  'https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/voices/';

// Route Kokoro voice .bin requests to locally hosted /voices/kokoro/*.bin first
const originalFetch = globalThis.fetch.bind(globalThis);
globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
  const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
  if (url.startsWith(REMOTE_VOICE_PREFIX)) {
    const fileName = url.slice(REMOTE_VOICE_PREFIX.length);
    try {
      const localRes = await originalFetch(`/voices/kokoro/${fileName}`, init);
      if (localRes.ok) return localRes;
    } catch {
      // Fall back to remote fetch if local asset is unavailable
    }
  }
  return originalFetch(input, init);
};

// Configure Transformers.js to prefer locally hosted model + WASM files
transformersEnv.allowLocalModels = true;
transformersEnv.localModelPath = '/models/';
if (transformersEnv.backends?.onnx?.wasm) {
  transformersEnv.backends.onnx.wasm.wasmPaths = {
    mjs: ortMjsUrl,
    wasm: '/wasm/ort-wasm-simd-threaded.jsep.wasm',
  };
}

type WorkerRequest =
  | { id: number; type: 'init' }
  | { id: number; type: 'generate'; text: string; voiceId: string; speed: number };

let cachedTts: KokoroTTS | null = null;
let initPromise: Promise<KokoroTTS> | null = null;

async function hasLocalKokoroModel(): Promise<boolean> {
  try {
    const res = await originalFetch('/models/kokoro/config.json', { method: 'HEAD' });
    return res.ok;
  } catch {
    return false;
  }
}

async function detectRemoteDeviceAndDtype(): Promise<{ device: 'webgpu' | 'wasm'; dtype: 'fp32' | 'q8' }> {
  try {
    const nav = globalThis.navigator as Navigator & { gpu?: { requestAdapter: () => Promise<unknown> } };
    if (nav?.gpu) {
      const adapter = await nav.gpu.requestAdapter();
      if (adapter) {
        return { device: 'webgpu', dtype: 'fp32' };
      }
    }
  } catch {
    // Fallback to WASM
  }
  return { device: 'wasm', dtype: 'q8' };
}

function classifyLoadError(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err);
  const lower = msg.toLowerCase();
  if (lower.includes('404') || lower.includes('not found') || lower.includes('no such file')) {
    return `Model file missing: ${msg}`;
  }
  if (lower.includes('voice')) {
    return `Voice file unavailable: ${msg}`;
  }
  if (lower.includes('memory') || lower.includes('oom') || lower.includes('allocation')) {
    return `Insufficient memory to load voice engine: ${msg}`;
  }
  if (lower.includes('wasm') || lower.includes('onnx') || lower.includes('runtime') || lower.includes('session')) {
    return `Runtime initialization failed: ${msg}`;
  }
  if (lower.includes('fetch') || lower.includes('network') || lower.includes('failed to fetch')) {
    return `Model download failed: ${msg}`;
  }
  return `Voice engine initialization failed: ${msg}`;
}

async function getOrLoadModel(requestId: number): Promise<KokoroTTS> {
  if (cachedTts) return cachedTts;
  if (!initPromise) {
    initPromise = (async () => {
      self.postMessage({
        id: requestId,
        type: 'progress',
        phase: 'loading',
        progress: 5,
        message: 'Preparing voice engine...',
      });

      const progressCallback = (info: { status?: string; progress?: number; file?: string }) => {
        const pct =
          typeof info.progress === 'number' && Number.isFinite(info.progress)
            ? Math.max(0, Math.min(100, Math.round(info.progress)))
            : 0;
        const label =
          info.status === 'initiate' || info.status === 'download' || info.status === 'progress'
            ? `Downloading model — ${pct}%`
            : 'Initializing model...';
        self.postMessage({
          id: requestId,
          type: 'progress',
          phase: 'loading',
          progress: pct,
          message: info.file ? `${label} (${info.file})` : label,
        });
      };

      const localAvailable = await hasLocalKokoroModel();
      if (localAvailable) {
        try {
          transformersEnv.allowRemoteModels = false;
          const tts = await KokoroTTS.from_pretrained(KOKORO_LOCAL_MODEL_ID, {
            dtype: 'q8',
            device: 'wasm',
            progress_callback: progressCallback,
          });
          cachedTts = tts;
          return tts;
        } catch (localErr) {
          // Fall back to remote if local load fails unexpectedly
          console.warn('Local Kokoro model load failed, falling back to remote:', localErr);
        }
      }

      transformersEnv.allowRemoteModels = true;
      const { device, dtype } = await detectRemoteDeviceAndDtype();
      try {
        const tts = await KokoroTTS.from_pretrained(KOKORO_REMOTE_MODEL_ID, {
          dtype,
          device,
          progress_callback: progressCallback,
        });
        cachedTts = tts;
        return tts;
      } catch (remoteErr) {
        if (device === 'webgpu') {
          const tts = await KokoroTTS.from_pretrained(KOKORO_REMOTE_MODEL_ID, {
            dtype: 'q8',
            device: 'wasm',
            progress_callback: progressCallback,
          });
          cachedTts = tts;
          return tts;
        }
        throw new Error(classifyLoadError(remoteErr));
      }
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const req = event.data;
  try {
    if (req.type === 'init') {
      await getOrLoadModel(req.id);
      self.postMessage({ id: req.id, type: 'ready' });
      return;
    }

    if (req.type === 'generate') {
      const tts = await getOrLoadModel(req.id);
      self.postMessage({
        id: req.id,
        type: 'progress',
        phase: 'generating',
        progress: 65,
        message: 'Generating audio...',
      });
      const raw = await tts.generate(req.text, {
        voice: req.voiceId as Parameters<KokoroTTS['generate']>[1] extends infer O
          ? O extends { voice?: infer V }
            ? V
            : never
          : never,
        speed: req.speed,
      });
      const samples = new Float32Array(raw.audio);
      const sampleRate = raw.sampling_rate || 24000;
      self.postMessage(
        {
          id: req.id,
          type: 'result',
          samples,
          sampleRate,
        },
        [samples.buffer]
      );
    }
  } catch (err) {
    self.postMessage({
      id: req.id,
      type: 'error',
      error: err instanceof Error ? err.message : String(err),
    });
  }
};
