// Downloads the Vietnamese PhET sims (+ thumbnails) listed in src/content/phet/phetSims.ts into
// public/phet/ so the app can serve and cache them for offline use. Files already present are kept.
// PhET sims are CC BY 4.0 (https://phet.colorado.edu); attribution is shown next to every sim.
// shortcut: files are never refreshed once downloaded; delete public/phet/ to pull newer PhET builds.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const outDir = new URL('public/phet/', root);
const source = readFileSync(new URL('src/content/phet/phetSims.ts', root), 'utf8');
const ids = [...source.matchAll(/^\s*id: '([a-z0-9-]+)'/gm)].map((m) => m[1]);
if (ids.length === 0) throw new Error('fetch-phet: no sim ids found in phetSims.ts');

mkdirSync(outDir, { recursive: true });
let fetched = 0;
for (const id of ids) {
  for (const file of [`${id}_vi.html`, `${id}-128.png`]) {
    const target = new URL(file, outDir);
    if (existsSync(target)) continue;
    const res = await fetch(`https://phet.colorado.edu/sims/html/${id}/latest/${file}`);
    // Fail the build: a missing file would make the iframe fall through to the SPA page.
    if (!res.ok) throw new Error(`fetch-phet: ${file} → HTTP ${res.status}`);
    writeFileSync(target, Buffer.from(await res.arrayBuffer()));
    fetched++;
  }
}
console.log(`fetch-phet: ${ids.length} sims ready in public/phet/ (${fetched} files downloaded)`);
