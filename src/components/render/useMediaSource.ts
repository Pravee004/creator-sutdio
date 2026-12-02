import { createContext, useContext, useEffect, useState } from 'react';
import type { BlobId } from '../../domain/models';
import type { BlobRepository } from '../../ports/storage';

export const MediaRepository = createContext<Pick<
  BlobRepository,
  'get'
> | null>(null);

export function useMediaSource(id: BlobId | undefined) {
  const repository = useContext(MediaRepository);
  const [loaded, setLoaded] = useState<{ id: BlobId; url: string }>();
  useEffect(() => {
    if (!id || !repository) return;
    let cancelled = false;
    let url: string | undefined;
    void repository
      .get(id)
      .then((blob) => {
        if (blob && !cancelled) {
          url = URL.createObjectURL(blob);
          setLoaded({ id, url });
        }
      })
      .catch(() => setLoaded(undefined));
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [id, repository]);
  if (!repository && id) return './assets/' + encodeURIComponent(id);
  return loaded && loaded.id === id ? loaded.url : undefined;
}
