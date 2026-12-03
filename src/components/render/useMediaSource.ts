import { createContext, useContext, useEffect, useState } from 'react';
import type { BlobId } from '../../domain/models';
import type { BlobRepository } from '../../ports/storage';

export const MediaRepository = createContext<
  BlobRepository | Pick<BlobRepository, 'get'> | null
>(null);

const urlCache = new Map<BlobId, string>();
const inFlight = new Map<BlobId, Promise<string | undefined>>();

export function getCachedMediaUrl(id: BlobId | undefined): string | undefined {
  return id ? urlCache.get(id) : undefined;
}

export async function preloadMediaSource(
  id: BlobId,
  repository: Pick<BlobRepository, 'get'> | null
): Promise<string | undefined> {
  const cached = urlCache.get(id);
  if (cached) return cached;
  if (!repository) return './assets/' + encodeURIComponent(id);
  const existing = inFlight.get(id);
  if (existing) return existing;

  const promise = repository
    .get(id)
    .then((blob) => {
      if (!blob) return undefined;
      const url = URL.createObjectURL(blob);
      urlCache.set(id, url);
      return url;
    })
    .catch(() => undefined)
    .finally(() => {
      inFlight.delete(id);
    });

  inFlight.set(id, promise);
  return promise;
}

export function useMediaSource(id: BlobId | undefined) {
  const repository = useContext(MediaRepository);
  const cached = id ? urlCache.get(id) : undefined;
  const [loaded, setLoaded] = useState<{ id: BlobId; url: string } | undefined>(() =>
    id && cached ? { id, url: cached } : undefined
  );

  useEffect(() => {
    if (!id || !repository) return;
    const hit = urlCache.get(id);
    if (hit) {
      setLoaded({ id, url: hit });
      return;
    }
    let cancelled = false;
    void preloadMediaSource(id, repository).then((url) => {
      if (url && !cancelled) {
        setLoaded({ id, url });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [id, repository]);

  if (!id) return undefined;
  if (!repository) return './assets/' + encodeURIComponent(id);
  return urlCache.get(id) ?? (loaded && loaded.id === id ? loaded.url : undefined);
}
