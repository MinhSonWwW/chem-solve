import { describe, it, expect } from 'vitest';
import { fillCache, phetOfflineUrls } from './phetOffline';

function fakeCache(cached: string[], failing: string[] = []) {
  const store = new Set(cached);
  return {
    store,
    match: async (url: RequestInfo | URL) => (store.has(String(url)) ? new Response('') : undefined),
    add: async (url: RequestInfo | URL) => {
      if (failing.includes(String(url))) throw new TypeError('Failed to fetch');
      store.add(String(url));
    },
  };
}

describe('fillCache', () => {
  it('adds only missing files and skips failures without stopping', async () => {
    const cache = fakeCache(['/phet/a_vi.html'], ['/phet/b_vi.html']);
    const added = await fillCache(cache, ['/phet/a_vi.html', '/phet/b_vi.html', '/phet/c_vi.html']);
    expect(added).toBe(1);
    expect([...cache.store].sort()).toEqual(['/phet/a_vi.html', '/phet/c_vi.html']);
  });

  it('does nothing when everything is cached', async () => {
    expect(await fillCache(fakeCache(['/x']), ['/x'])).toBe(0);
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
