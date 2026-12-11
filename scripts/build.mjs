// Static site generator: renders every page from src/ into the repository root
// (so the site can be served from the repo root, e.g. GitHub Pages or any static host).
// Usage: node scripts/build.mjs
import { mkdirSync, writeFileSync, readFileSync, rmSync, cpSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { ctx } from '../src/templates/helpers.mjs';
import { layout } from '../src/templates/layout.mjs';
import { site } from '../src/data/site.mjs';
import { services } from '../src/data/services.mjs';
import { home } from '../src/templates/pages/home.mjs';
import { servicePage, servicesIndex, pricesPage } from '../src/templates/pages/services.mjs';
import { aboutPage, reviewsPage, blogPage, postPage, contactsPage, legalPage, notFoundPage } from '../src/templates/pages/other.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const read = (p) => readFileSync(path.join(SRC, p), 'utf8');

const reviews = JSON.parse(read('data/reviews.json'));
const posts = JSON.parse(read('data/posts.json'));

// Generated output directories (cleaned on every build). Nothing else in the repo is touched.
const OUT_DIRS = ['assets', 'posluhy', 'tsiny', 'pro-nas', 'vidhuky', 'blog', 'kontakty', 'privacy-policy', 'dohovir-oferty'];
for (const d of OUT_DIRS) rmSync(path.join(ROOT, d), { recursive: true, force: true });

const pages = [];
function emit(pagePath, render, file = 'index.html') {
  const c = ctx(pagePath);
  const page = render(c);
  let html = layout(c, page);
  if (file === '404.html') {
    // 404 can be served from any depth: resolve relative links from the site root.
    html = html.replace(
      '<meta charset="utf-8">',
      `<meta charset="utf-8">\n<script>document.write('<base href="'+(location.hostname.endsWith('github.io')?'/'+location.pathname.split('/')[1]+'/':'/')+'">')</script>`,
    );
  }
  const dir = path.join(ROOT, pagePath);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, file), html.replace(/\n\s*\n/g, '\n'));
  if (!page.noindex) pages.push(pagePath);
}

emit('', (c) => home(c, { reviews, posts }));
emit('posluhy/', (c) => servicesIndex(c));
for (const s of services) emit(`posluhy/${s.slug}/`, (c) => servicePage(c, s, { reviews }));
emit('tsiny/', (c) => pricesPage(c));
emit('pro-nas/', (c) => aboutPage(c, { reviews }));
emit('vidhuky/', (c) => reviewsPage(c, { reviews }));
emit('blog/', (c) => blogPage(c, { posts }));
for (const p of posts) emit(`blog/${p.slug}/`, (c) => postPage(c, p, { posts }));
emit('kontakty/', (c) => contactsPage(c));
emit('privacy-policy/', (c) =>
  legalPage(c, { title: 'Політика конфіденційності', slug: 'privacy-policy', html: read('data/legal/privacy.html'), description: 'Політика конфіденційності сайту Dr.Vlyalko CLINIC.' }),
);
emit('dohovir-oferty/', (c) =>
  legalPage(c, { title: 'Договір публічної оферти', slug: 'dohovir-oferty', html: read('data/legal/offer.html'), description: 'Договір публічної оферти на надання стоматологічних послуг Dr.Vlyalko CLINIC.' }),
);
emit('', (c) => notFoundPage(c), '404.html');

// Static assets
cpSync(path.join(SRC, 'assets'), path.join(ROOT, 'assets'), { recursive: true, filter: (p) => !p.endsWith('manifest.json') });

// SEO files
const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  path.join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${site.domain}/${p}</loc><lastmod>${today}</lastmod><priority>${p === '' ? '1.0' : p.split('/').length > 2 ? '0.7' : '0.8'}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
);
writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.domain}/sitemap.xml\n`);

// Old WordPress URLs -> new URLs (for server redirects after launch)
const redirects = [
  ['/про-нас/', '/pro-nas/'],
  ['/контакти/', '/kontakty/'],
  ['/blog/', '/blog/'],
  ['/uslugi/імплантація/', '/posluhy/implantatsiya/'],
  ['/uslugi/видалення-зубів/', '/posluhy/ortopediya/'],
  ['/uslugi/лікування-зубів/', '/posluhy/likuvannya-zubiv/'],
  ['/uslugi/профілактика/', '/posluhy/profilaktyka/'],
  ['/угода-користувача/', '/dohovir-oferty/'],
  ['/privacy-policy/', '/privacy-policy/'],
  ...posts.map((p) => [p.oldUrl.replace(site.domain, ''), `/blog/${p.slug}/`]),
];
writeFileSync(
  path.join(ROOT, 'redirects.txt'),
  '# Old URL (WordPress) -> new URL. Use for 301 redirects on the production server.\n' + redirects.map(([a, b]) => `${a}  ${b}`).join('\n') + '\n',
);

if (!existsSync(path.join(ROOT, '.nojekyll'))) writeFileSync(path.join(ROOT, '.nojekyll'), '');
console.log(`Built ${pages.length} pages + 404`);

// Root-level files (form handler etc.)
cpSync(path.join(SRC, 'root'), ROOT, { recursive: true });
