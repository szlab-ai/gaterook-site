/**
 * Build-output gate. The site's claim is that it makes no third-party requests
 * and that every local link resolves; both are cheap to assert and expensive to
 * notice by eye, so they are asserted here and run as `npm run verify`.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');
const BASE = '/gaterook-site/';

const errors = [];
const { publicLink } = JSON.parse(readFileSync(join(root, 'src/testflight.json'), 'utf8'));
if (typeof publicLink !== 'string' || (publicLink && !/^https:\/\/testflight\.apple\.com\/join\/[A-Za-z0-9]{8}$/.test(publicLink))) {
  throw new Error('Only a public Apple TestFlight invitation URL or an empty string is allowed.');
}

// The base path is repeated in three places that cannot import each other:
// astro.config.mjs, the @font-face url()s in global.css, and this file. Pin them.
const astroConfig = readFileSync(join(root, 'astro.config.mjs'), 'utf8');
if (!astroConfig.includes(`base: '${BASE}'`)) {
  errors.push(`astro.config.mjs base does not match ${BASE}`);
}
const globalCss = readFileSync(join(root, 'src/styles/global.css'), 'utf8');
for (const match of globalCss.matchAll(/url\("([^"]+\.woff2)"\)/g)) {
  if (!match[1].startsWith(`${BASE}fonts/`)) {
    errors.push(`global.css font url does not use ${BASE}fonts/: ${match[1]}`);
  }
}

const required = [
  'index.html', '404.html',
  'en/index.html', 'zh/index.html',
  'privacy/index.html',
  'en/privacy/index.html', 'zh/privacy/index.html',
  'en/support/index.html', 'zh/support/index.html',
  'en/guide/index.html', 'zh/guide/index.html',
  'sitemap-index.xml', 'robots.txt',
  'screens/gaterook-zh.webp', 'screens/gaterook-en.webp',
  'brand/earth.webp', 'brand/gaterook.png', 'brand/favicon.ico', 'brand/icon-32.png', 'brand/icon-96.png', 'brand/apple-touch-icon.png',
  'fonts/instrument-sans-400-700.woff2',
  'fonts/ibm-plex-mono-400.woff2',
  'fonts/ibm-plex-mono-500.woff2',
];
for (const file of required) {
  if (!existsSync(join(dist, file))) errors.push(`Missing ${file}`);
}

function filesUnder(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? filesUnder(path) : [path];
  });
}

const htmlFiles = filesUnder(dist).filter((file) => extname(file) === '.html');
const cssFiles = filesUnder(dist).filter((file) => extname(file) === '.css');

// Nothing may be fetched from anywhere but this site. These hosts are allowed to
// appear as text: two are links a reader clicks, one is a vocabulary URI.
const allowedHosts = new Set(['szlab-ai.github.io', 'www.apple.com', 'schema.org']);

// Bundled libraries put their licence banner in a comment, and a URL in a
// comment is not a request. Strip comments before looking for hosts so the
// check stays about what the browser would actually fetch.
function withoutComments(source, extension) {
  return extension === '.css'
    ? source.replace(/\/\*[\s\S]*?\*\//g, '')
    : source.replace(/<!--[\s\S]*?-->/g, '');
}

for (const file of [...htmlFiles, ...cssFiles]) {
  const source = readFileSync(file, 'utf8');
  const name = relative(dist, file);

  if (extname(file) === '.html' && /<script\b[^>]*\bsrc\s*=/i.test(source)) {
    errors.push(`${name} loads an external script`);
  }

  // Allow the two user-initiated outbound links, never embeds or arbitrary invites.
  const home = ['en/index.html', 'zh/index.html'].includes(name);
  const invite = publicLink && home ? '<a href="' + publicLink + '" class="button">' : '';
  if (invite && source.split(invite).length !== 2) errors.push(name + ' needs exactly one TestFlight button');
  const markup = invite ? source.replace(invite, '<a>') : source;
  const checked = withoutComments(markup, extname(file))
    .replaceAll('<a href="https://t.me/sz_lab">', '<a>');
  for (const match of checked.matchAll(/https?:\/\/([A-Za-z0-9.-]+)/g)) {
    if (!allowedHosts.has(match[1])) errors.push(`${name} references third-party host ${match[1]}`);
  }

  // `#` is an in-document reference (an SVG gradient, a filter), not a fetch.
  for (const match of source.matchAll(/\burl\(["']?(?!data:|https?:|#)([^"')]+)["']?\)/g)) {
    if (!match[1].startsWith(BASE)) errors.push(`${name} has a non-base url(): ${match[1]}`);
  }

  if (extname(file) !== '.html') continue;
  if (/macOS 13|截图待补|screenshot pending/i.test(source)) errors.push(name + ' has stale copy');
  if (/(?:[$€£¥￥]|\bUSD\s*)\s*\d|\d[.\d]*\s*(?:美元|USD\b)/i.test(source)) {
    errors.push(name + ' has a hard-coded price. Show current storefront prices in the app only.');
  }
  if (['en/index.html', 'zh/index.html'].includes(name)) {
    for (const app of ['music','browser','cloud']) {
      const references = source.split('data-route="' + app + '"').length - 1;
      if (references !== 3) errors.push(name + ' needs a route, marker and row for ' + app);
    }
    for (const expected of ['screens/gaterook-' + name.split('/')[0] + '.webp', 'id="workspace"', 'id="pro"', 'macOS 26.0 or later', 'brand/earth.webp', 'id="demo"', 'role="switch"']) {
      if (!source.includes(expected)) errors.push(name + ' is missing ' + expected);
    }
  }
  for (const match of source.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const value = match[1];
    if (value.startsWith('#') && value.length > 1 && !source.includes('id="' + value.slice(1) + '"')) {
      errors.push(name + ' has a broken fragment ' + value);
    }
    if (/^(?:https?:|mailto:|#|data:)/.test(value)) continue;
    if (!value.startsWith(BASE)) {
      errors.push(`${name} has a non-base local URL: ${value}`);
      continue;
    }
    let local = value.slice(BASE.length).split(/[?#]/)[0];
    if (!local) local = 'index.html';
    else if (local.endsWith('/')) local += 'index.html';
    if (!existsSync(join(dist, local))) errors.push(`${name} references missing ${local}`);
  }
}

// Every page must be able to reach its own translation.
for (const [file, expected] of Object.entries({
  'en/support/index.html': [`${BASE}en/support/`, `${BASE}zh/support/`],
  'zh/support/index.html': [`${BASE}en/support/`, `${BASE}zh/support/`],
  'en/guide/index.html': [`${BASE}en/guide/`, `${BASE}zh/guide/`],
  'zh/guide/index.html': [`${BASE}en/guide/`, `${BASE}zh/guide/`],
  'en/privacy/index.html': [`${BASE}en/privacy/`, `${BASE}zh/privacy/`],
  'zh/privacy/index.html': [`${BASE}en/privacy/`, `${BASE}zh/privacy/`],
})) {
  if (!existsSync(join(dist, file))) continue;
  const html = readFileSync(join(dist, file), 'utf8');
  for (const href of expected) {
    if (!html.includes(`href="${href}"`)) errors.push(`${file}: missing locale link ${href}`);
  }
}

// Copy that must not travel from the sites this one was modelled on, and
// placeholder addresses that must never ship.
for (const directory of ['src', 'public']) {
  for (const file of filesUnder(join(root, directory))) {
    if (!['.astro', '.ts', '.css', '.txt', '.md'].includes(extname(file))) continue;
    const source = readFileSync(file, 'utf8');
    for (const forbidden of ['AppLane', 'Porthole', 'CLOUDFLARE_WEB_ANALYTICS_TOKEN', 'example.com']) {
      if (source.includes(forbidden)) errors.push(`${relative(root, file)} contains ${forbidden}`);
    }
  }
}

// The two pages a store reviewer opens first must carry the contact address.
for (const page of ['en/privacy/index.html', 'zh/privacy/index.html', 'en/support/index.html', 'zh/support/index.html']) {
  if (existsSync(join(dist, page)) && !readFileSync(join(dist, page), 'utf8').includes('szlab.ai@outlook.com')) {
    errors.push(`${page} has no contact address`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(
  `Verified ${htmlFiles.length} HTML pages and ${cssFiles.length} stylesheets: ` +
    'bilingual home/guide/privacy/support routes, local-only assets, no third-party hosts.'
);
