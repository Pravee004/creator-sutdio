import { KokoroTtsProvider } from './kokoroProvider';
import type { TtsGenerateRequest, TtsGenerateResult, TtsProgressEvent, TtsProvider } from './types';

class TtsServiceRegistry {
  private providers = new Map<string, TtsProvider>();
  private activeProviderId: string;
  private sampleCache = new Map<string, Blob>();

  constructor(defaultProvider: TtsProvider) {
    this.providers.set(defaultProvider.id, defaultProvider);
    this.activeProviderId = defaultProvider.id;
  }

  registerProvider(provider: TtsProvider): void {
    this.providers.set(provider.id, provider);
  }

  setActiveProvider(id: string): void {
    if (!this.providers.has(id)) {
      throw new Error(`TTS provider "${id}" is not registered.`);
    }
    this.activeProviderId = id;
  }

  getProvider(id?: string): TtsProvider {
    const targetId = id ?? this.activeProviderId;
    const provider = this.providers.get(targetId);
    if (!provider) {
      throw new Error(`TTS provider "${targetId}" is not available.`);
    }
    return provider;
  }

  async generateSpeech(
    request: TtsGenerateRequest,
    onProgress?: (ev: TtsProgressEvent) => void,
    providerId?: string
  ): Promise<TtsGenerateResult> {
    const provider = this.getProvider(providerId);
    return provider.generate(request, onProgress);
  }

  async getOrGenerateVoiceSample(
    voiceId: string,
    language: string,
    onProgress?: (ev: TtsProgressEvent) => void
  ): Promise<Blob> {
    const key = `${this.activeProviderId}:${voiceId}`;
    const cached = this.sampleCache.get(key);
    if (cached) return cached;

    const voice = this.getProvider().getVoices().find((v) => v.id === voiceId);
    const sampleText = voice
      ? `Hi! I am ${voice.name}. Let's create a fun lesson together.`
      : `Hi! Let's create a fun lesson together.`;
    const result = await this.generateSpeech(
      { text: sampleText, voiceId, language, speed: 1 },
      onProgress
    );
    this.sampleCache.set(key, result.wavBlob);
    return result.wavBlob;
  }
}

export const ttsService = new TtsServiceRegistry(new KokoroTtsProvider());
