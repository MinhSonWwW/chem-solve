import { PHET_SIMS, phetEmbedUrl, phetThumbnailUrl } from '@/content/phet/phetSims';

/** Same name as the CacheFirst route for /phet/ in vite.config.ts. */
export const PHET_CACHE = 'phet-sims-v2';
/** v1 could hold redirected copies that iframes refuse to show; dropped on start. */
const OLD_CACHES = ['phet-sims'];

export const phetOfflineUrls = (): string[] =>
  PHET_SIMS.flatMap((s) => [phetEmbedUrl(s.id), phetThumbnailUrl(s.id)]);

/**
 * Downloads every sim not cached yet, one at a time. A failed file is skipped and retried on the
 * next visit, so a flaky connection never breaks the app. Returns how many files were added.
 *
 * Cloudflare Pages answers `x.html` with a 308 to `x`. A response that went through a redirect
 * cannot be served to an iframe navigation (the browser shows an error page), so such a response
 * is stored as a fresh, non-redirected copy under the URL the app asks for.
 */
export async function fillCache(
  cache: Pick<Cache, 'match' | 'put'>,
  urls: string[],
  get: (url: string) => Promise<Response> = (url) => fetch(url),
): Promise<number> {
  let added = 0;
  for (const url of urls) {
    if (await cache.match(url)) continue;
    try {
      const res = await get(url);
      if (!res.ok) continue;
      const clean = res.redirected
        ? new Response(await res.arrayBuffer(), { status: res.status, statusText: res.statusText, headers: res.headers })
        : res;
      await cache.put(url, clean);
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
  await Promise.all(OLD_CACHES.map((name) => caches.delete(name)));
  await fillCache(await caches.open(PHET_CACHE), phetOfflineUrls());
}

/** True when the sim can be shown now: online, or already in the offline cache. */
export async function isPhetSimAvailable(id: string): Promise<boolean> {
  if (navigator.onLine || !('caches' in window)) return true;
  return Boolean(await caches.match(phetEmbedUrl(id), { cacheName: PHET_CACHE }));
}
