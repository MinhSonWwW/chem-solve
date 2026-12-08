import { PHET_SIMS, phetEmbedUrl, phetThumbnailUrl } from '@/content/phet/phetSims';

/** Same name as the CacheFirst route for /phet/ in vite.config.ts. */
export const PHET_CACHE = 'phet-sims';

export const phetOfflineUrls = (): string[] =>
  PHET_SIMS.flatMap((s) => [phetEmbedUrl(s.id), phetThumbnailUrl(s.id)]);

/**
 * Downloads every sim not cached yet, one at a time. A failed file is skipped and retried on the
 * next visit, so a flaky connection never breaks the app. Returns how many files were added.
 */
export async function fillCache(cache: Pick<Cache, 'match' | 'add'>, urls: string[]): Promise<number> {
  let added = 0;
  for (const url of urls) {
    if (await cache.match(url)) continue;
    try {
      await cache.add(url);
      added++;
    } catch {
      // offline or server error: try again next visit
    }
  }
  return added;
}

/** Called once the service worker is active: make all PhET sims available offline. */
export async function cachePhetSimsForOffline(): Promise<void> {
  if (!('caches' in window)) return;
  await fillCache(await caches.open(PHET_CACHE), phetOfflineUrls());
}

/** True when the sim can be shown now: online, or already in the offline cache. */
export async function isPhetSimAvailable(id: string): Promise<boolean> {
  if (navigator.onLine || !('caches' in window)) return true;
  return Boolean(await caches.match(phetEmbedUrl(id), { cacheName: PHET_CACHE }));
}
