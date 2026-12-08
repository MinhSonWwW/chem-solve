import { PHET_SIMS, phetEmbedUrl, phetThumbnailUrl } from '@/content/phet/phetSims';

/** Same name as the CacheFirst route for /phet/ in vite.config.ts. */
export const PHET_CACHE = 'phet-sims-v2';
/** v1 could hold redirected copies that iframes refuse to show; dropped on start. */
const OLD_CACHES = ['phet-sims'];
/** Files downloaded at the same time: faster than one by one, gentle on a school network. */
const PARALLEL = 3;

export const phetOfflineUrls = (): string[] =>
  PHET_SIMS.flatMap((s) => [phetEmbedUrl(s.id), phetThumbnailUrl(s.id)]);

/**
 * Downloads every file not cached yet, PARALLEL at a time. A failed file is skipped and retried
 * on the next run, so a flaky connection never breaks the app. Returns how many files were added.
 * `onSaved` is called for each file that is in the cache when the run ends (already or newly).
 *
 * Cloudflare Pages answers `x.html` with a 308 to `x`. A response that went through a redirect
 * cannot be served to an iframe navigation (the browser shows an error page), so such a response
 * is stored as a fresh, non-redirected copy under the URL the app asks for.
 */
export async function fillCache(
  cache: Pick<Cache, 'match' | 'put'>,
  urls: string[],
  get: (url: string) => Promise<Response> = (url) => fetch(url),
  onSaved: (url: string) => void = () => {},
  parallel = PARALLEL,
): Promise<number> {
  let added = 0;
  let next = 0;
  const worker = async () => {
    while (next < urls.length) {
      const url = urls[next++];
      if (await cache.match(url)) {
        onSaved(url);
        continue;
      }
      try {
        const res = await get(url);
        if (!res.ok) continue;
        const clean = res.redirected
          ? new Response(await res.arrayBuffer(), { status: res.status, statusText: res.statusText, headers: res.headers })
          : res;
        await cache.put(url, clean);
        added++;
        onSaved(url);
      } catch {
        // offline or server error: try again next run
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(parallel, urls.length) }, worker));
  return added;
}

/* ---- Progress, counted in sims (a sim is ready once its page is saved) ---- */

export interface PhetOfflineProgress {
  /** Sims saved for offline use. */
  done: number;
  total: number;
  /** A download run is in progress. */
  running: boolean;
  /** At least one run has started (false where there is no service worker, e.g. dev). */
  started: boolean;
}

let progress: PhetOfflineProgress = { done: 0, total: PHET_SIMS.length, running: false, started: false };
const listeners = new Set<() => void>();
const setProgress = (patch: Partial<PhetOfflineProgress>) => {
  progress = { ...progress, ...patch };
  listeners.forEach((l) => l());
};
export const getPhetOfflineProgress = () => progress;
export const subscribePhetOfflineProgress = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

let run: Promise<void> | null = null;

/** Called once the service worker is active: make all PhET sims available offline. */
export function cachePhetSimsForOffline(): Promise<void> {
  if (!('caches' in window)) return Promise.resolve();
  if (run) return run;
  run = (async () => {
    // Ask the browser not to evict ~110 MB of sims when the device runs low on space.
    navigator.storage?.persist?.().catch(() => {});
    await Promise.all(OLD_CACHES.map((name) => caches.delete(name)));
    const pages = new Set(PHET_SIMS.map((s) => phetEmbedUrl(s.id)));
    const saved = new Set<string>();
    setProgress({ done: 0, running: true, started: true });
    await fillCache(await caches.open(PHET_CACHE), phetOfflineUrls(), undefined, (url) => {
      if (pages.has(url) && !saved.has(url)) {
        saved.add(url);
        setProgress({ done: saved.size });
      }
    });
    setProgress({ running: false });
  })().finally(() => {
    run = null;
  });
  return run;
}

// Lost the connection mid-way? Carry on as soon as it is back.
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    if (progress.done < progress.total) cachePhetSimsForOffline().catch(console.error);
  });
}

/** True when the sim can be shown now: online, or already in the offline cache. */
export async function isPhetSimAvailable(id: string): Promise<boolean> {
  if (navigator.onLine || !('caches' in window)) return true;
  return Boolean(await caches.match(phetEmbedUrl(id), { cacheName: PHET_CACHE }));
}
