/**
 * Internal link checker — runs against dist/ after build.
 * Fails CI on any internal <a href> that doesn't resolve to a built page
 * or public asset. External links are checked by the separate weekly job,
 * not here (build must not depend on third-party uptime).
 */
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const DIST = resolve(process.cwd(), 'dist');

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
  });
}

const htmlFiles = walk(DIST);
const errors = [];

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const hrefs = [...html.matchAll(/<a[^>]+href="([^"#]+)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (!href.startsWith('/')) continue; // external / mailto
    if (href.startsWith('/go/')) continue; // resolved by Worker at runtime
    if (href.startsWith('/pagefind/')) continue; // generated post-build
    const clean = href.split('?')[0];
    const candidates = [
      join(DIST, clean, 'index.html'),
      join(DIST, clean),
      join(DIST, clean + '.html'),
    ];
    if (!candidates.some((c) => existsSync(c))) {
      errors.push(`${file.replace(DIST, '')} -> ${href}`);
    }
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} broken internal link(s):`);
  for (const e of errors) console.error('  ' + e);
  process.exit(1);
}
console.log(`✓ Internal links OK across ${htmlFiles.length} pages`);
