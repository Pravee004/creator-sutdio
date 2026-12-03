import type { ArtworkDocument } from '../../../domain/models';
import { parseSvgToArtworkDocument, sanitizeSvgMarkup } from '../../../adapters/svg/svgSanitizer';

export interface LibraryAssetEntry {
  path: string;
  name: string;
  role: 'object' | 'background';
}

export interface LoadedLibraryAsset extends LibraryAssetEntry {
  artwork: ArtworkDocument;
}

const DEFAULT_ENTRIES: LibraryAssetEntry[] = [
  { path: '/assest-library/background/forest.svg', name: 'Forest', role: 'background' },
  { path: '/assest-library/objects/apple.svg', name: 'Apple', role: 'object' },
  { path: '/assest-library/objects/basket.svg', name: 'Basket', role: 'object' },
  { path: '/assest-library/objects/berry.svg', name: 'Berry', role: 'object' },
  { path: '/assest-library/objects/mushroom.svg', name: 'Mushroom', role: 'object' },
];

let cachedLibraryAssets: LoadedLibraryAsset[] | null = null;
let pendingPromise: Promise<LoadedLibraryAsset[]> | null = null;

export async function loadPublicAssetLibrary(): Promise<LoadedLibraryAsset[]> {
  if (cachedLibraryAssets) return cachedLibraryAssets;
  if (pendingPromise) return pendingPromise;

  pendingPromise = (async () => {
    let entries = DEFAULT_ENTRIES;
    try {
      const manifestRes = await fetch('/assest-library/manifest.json');
      if (manifestRes.ok) {
        const parsed = (await manifestRes.json()) as unknown;
        if (Array.isArray(parsed)) {
          entries = parsed.filter(
            (e): e is LibraryAssetEntry =>
              Boolean(
                e &&
                  typeof e === 'object' &&
                  typeof (e as LibraryAssetEntry).path === 'string' &&
                  typeof (e as LibraryAssetEntry).name === 'string' &&
                  ((e as LibraryAssetEntry).role === 'object' ||
                    (e as LibraryAssetEntry).role === 'background')
              )
          );
        }
      }
    } catch {
      // Fall back to default entries
    }

    const loaded: LoadedLibraryAsset[] = [];
    for (const entry of entries) {
      try {
        const res = await fetch(entry.path);
        if (!res.ok) continue;
        const rawSvg = await res.text();
        const sanitized = sanitizeSvgMarkup(rawSvg);
        if (!sanitized.ok) continue;
        const artwork = parseSvgToArtworkDocument(sanitized.svg, entry.name);
        loaded.push({ ...entry, artwork });
      } catch {
        // Skip unreachable or invalid SVG
      }
    }

    cachedLibraryAssets = loaded;
    pendingPromise = null;
    return loaded;
  })();

  return pendingPromise;
}
