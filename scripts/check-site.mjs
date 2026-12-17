// Checks the built site in dist/: every internal link and asset resolves,
// every #anchor exists, the sitemap only lists existing pages, and every URL
// of the former site still answers (page or redirect). No dependencies.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const site = 'https://evc-conseil.fr';
const errors = [];

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const htmlFiles = walk(dist).filter((file) => file.endsWith('.html'));
const pageOf = (file) => '/' + relative(dist, file).split(sep).join('/');
const cache = new Map();
const read = (file) => cache.get(file) ?? cache.set(file, readFileSync(file, 'utf8')).get(file);
const idsOf = (file) => new Set([...read(file).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

// Mirrors GitHub Pages: /x/ -> /x/index.html, /x -> /x, /x.html or /x/index.html.
function resolve(path) {
  const clean = decodeURIComponent(path.split(/[?#]/)[0]);
  const base = join(dist, clean);
  const candidates = clean.endsWith('/') ? [join(base, 'index.html')] : [base, `${base}.html`, join(base, 'index.html')];
  return candidates.find((file) => existsSync(file) && statSync(file).isFile());
}

function checkUrl(url, from) {
  if (url.startsWith(site)) url = url.slice(site.length) || '/';
  if (!url.startsWith('/') && !url.startsWith('#')) return; // external, mailto:, tel:
  const [path, anchor] = url.split('#');
  const target = path === '' ? join(dist, from) : resolve(path);
  if (!target) return errors.push(`${from}: missing target ${url}`);
  if (anchor && target.endsWith('.html') && !idsOf(target).has(decodeURIComponent(anchor))) {
    errors.push(`${from}: missing anchor #${anchor} on ${path || from}`);
  }
}

for (const file of htmlFiles) {
  const html = read(file);
  const from = pageOf(file);
  for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) checkUrl(url.replaceAll('&amp;', '&'), from);
  for (const [, set] of html.matchAll(/\ssrcset="([^"]+)"/g)) {
    for (const entry of set.split(',')) checkUrl(entry.trim().split(/\s+/)[0], from);
  }
  for (const [, url] of html.matchAll(/<meta property="og:image" content="([^"]+)"/g)) checkUrl(url, from);
}

const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) checkUrl(loc, '/sitemap.xml');

if (!existsSync(join(dist, '404.html'))) errors.push('dist/404.html is missing');

const legacy = JSON.parse(readFileSync(new URL('../tests/legacy-urls.json', import.meta.url), 'utf8'));
for (const { path, anchors = [], redirect } of legacy.urls) {
  for (const variant of new Set([path, path.endsWith('/') ? path : `${path}/`])) {
    const file = resolve(variant);
    if (!file) {
      errors.push(`legacy URL ${variant} does not answer`);
      continue;
    }
    if (redirect) {
      const refresh = read(file).match(/http-equiv="refresh" content="\d+;url=([^"]+)"/);
      if (refresh?.[1] !== redirect) errors.push(`legacy URL ${variant} should redirect to ${redirect}, found ${refresh?.[1] ?? 'no redirect'}`);
    }
    for (const anchor of anchors) {
      if (!idsOf(file).has(anchor)) errors.push(`legacy URL ${variant}#${anchor}: anchor missing`);
    }
  }
}

if (errors.length) {
  console.error(`${errors.length} problem(s) in the built site:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`OK: ${htmlFiles.length} pages, ${legacy.urls.length} legacy URLs checked.`);
