import { describe, it, expect } from 'vitest';
import { fillCache, phetOfflineUrls } from './phetOffline';

function fakeCache(cached: string[]) {
  const store = new Map<string, Response>(cached.map((u) => [u, new Response('')]));
  return {
    store,
    match: async (url: RequestInfo | URL) => store.get(String(url)),
    put: async (url: RequestInfo | URL, res: Response) => {
      store.set(String(url), res);
    },
  };
}

/** Fake network: `failing` throws, `missing` is a 404, `moved` mimics Cloudflare's 308 to the extensionless URL. */
function fakeFetch({ failing = [] as string[], missing = [] as string[], moved = [] as string[] } = {}) {
  return async (url: string) => {
    if (failing.includes(url)) throw new TypeError('Failed to fetch');
    if (missing.includes(url)) return new Response('', { status: 404 });
    const res = new Response(`page ${url}`, { status: 200, headers: { 'content-type': 'text/html' } });
    if (moved.includes(url)) Object.defineProperty(res, 'redirected', { value: true });
    return res;
  };
}

describe('fillCache', () => {
  it('adds only missing files and skips failures and 404s without stopping', async () => {
    const cache = fakeCache(['/phet/a_vi.html']);
    const urls = ['/phet/a_vi.html', '/phet/b_vi.html', '/phet/c_vi.html', '/phet/d_vi.html'];
    const added = await fillCache(cache, urls, fakeFetch({ failing: ['/phet/b_vi.html'], missing: ['/phet/d_vi.html'] }));
    expect(added).toBe(1);
    expect([...cache.store.keys()].sort()).toEqual(['/phet/a_vi.html', '/phet/c_vi.html']);
  });

  it('stores a redirected page as a clean copy an iframe can show', async () => {
    const cache = fakeCache([]);
    await fillCache(cache, ['/phet/x_vi.html'], fakeFetch({ moved: ['/phet/x_vi.html'] }));
    const stored = cache.store.get('/phet/x_vi.html')!;
    expect(stored.redirected).toBe(false);
    expect(stored.status).toBe(200);
    expect(stored.headers.get('content-type')).toBe('text/html');
    expect(await stored.text()).toBe('page /phet/x_vi.html');
  });

  it('downloads in parallel, saves every file once and reports each saved file', async () => {
    const cache = fakeCache(['/f0']);
    const urls = Array.from({ length: 10 }, (_, i) => `/f${i}`);
    let inFlight = 0;
    let peak = 0;
    const slowFetch = async (url: string) => {
      inFlight++;
      peak = Math.max(peak, inFlight);
      await new Promise((r) => setTimeout(r, 5));
      inFlight--;
      if (url === '/f3') throw new TypeError('Failed to fetch');
      return new Response(url);
    };
    const saved: string[] = [];
    const added = await fillCache(cache, urls, slowFetch, (u) => saved.push(u), 3);
    expect(added).toBe(8); // 10 - already cached /f0 - failed /f3
    expect(peak).toBe(3);
    expect(saved.sort()).toEqual(urls.filter((u) => u !== '/f3').sort());
    expect(cache.store.size).toBe(9);
  });

  it('does nothing when everything is cached', async () => {
    expect(await fillCache(fakeCache(['/x']), ['/x'], fakeFetch())).toBe(0);
  });
});

describe('phetOfflineUrls', () => {
  it('lists a sim page and a thumbnail for every sim, all self-hosted', () => {
    const urls = phetOfflineUrls();
    expect(urls.length % 2).toBe(0);
    expect(urls.every((u) => u.startsWith('/phet/'))).toBe(true);
    expect(urls).toContain('/phet/build-an-atom_vi.html');
  });
});
