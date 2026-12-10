// Rewrites root-absolute href/src in dist/*.html to relative paths, so the site works from any folder (previews).
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
const dist = process.argv[2] || 'dist';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const file of walk(dist).filter((f) => f.endsWith('.html'))) {
  const up = relative(dirname(file), dist) || '.';
  const html = readFileSync(file, 'utf8').replace(/(href|src)="\/(?!\/)([^"]*)"/g, (_, a, p) => {
    let r = `${up}/${p}`; if (r.endsWith('/') || r === `${up}/`) r += 'index.html'; else if (!/\.[a-z0-9]+(#.*)?$/i.test(r.split('#')[0]) && !r.includes('#')) r += '/index.html';
    r = r.replace('/#', '/index.html#'); return `${a}="${r}"`;
  });
  writeFileSync(file, html);
}
