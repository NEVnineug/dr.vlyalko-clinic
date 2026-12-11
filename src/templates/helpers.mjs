import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
export const manifest = JSON.parse(readFileSync(path.join(here, '../assets/img/manifest.json'), 'utf8'));

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Strip decorative emoji at the start/end of titles (they stay in body copy).
export const cleanTitle = (s) => s.replace(/^[\p{Extended_Pictographic}️‍\s]+|[\p{Extended_Pictographic}️‍\s]+$/gu, '').trim();

export const months = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
export const fmtDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${months[m - 1]} ${y}`;
};

/** Page context: knows its own depth so every URL can be relative (works on any sub-path). */
export function ctx(pagePath) {
  const depth = pagePath ? pagePath.split('/').filter(Boolean).length : 0;
  const root = depth ? '../'.repeat(depth) : './';
  const u = (p = '') => (p.startsWith('http') || p.startsWith('#') || p.startsWith('tel:') || p.startsWith('mailto:') ? p : root + p);
  const a = (p) => root + 'assets/' + p;
  return { path: pagePath, root, u, a };
}

/** Responsive <img> from the generated manifest. */
export function pic(c, key, { alt = '', sizes = '100vw', cls = '', eager = false, style = '' } = {}) {
  const m = manifest[key];
  if (!m) {
    // single-file asset (e.g. GIF poster frames)
    return `<img src="${c.a('img/' + key + '.webp')}" alt="${esc(alt)}" class="${cls}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${style ? ` style="${style}"` : ''}>`;
  }
  const srcset = m.sizes.map((w) => `${c.a(`img/${key}-${w}.webp`)} ${w}w`).join(', ');
  const mid = m.sizes[Math.min(1, m.sizes.length - 1)];
  const h = Math.round((m.h * mid) / m.w);
  return `<img src="${c.a(`img/${key}-${mid}.webp`)}" srcset="${srcset}" sizes="${sizes}" width="${mid}" height="${h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''} loading="${eager ? 'eager' : 'lazy'}"${eager ? ' fetchpriority="high"' : ''} decoding="async"${style ? ` style="${style}"` : ''}>`;
}

export const icon = (name, cls = 'ico') => {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="currentColor" stroke="none"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
    google: '<path d="M21 12.2c0-.7-.1-1.3-.2-1.9H12v3.6h5a4.3 4.3 0 0 1-1.9 2.8v2.3h3c1.8-1.6 2.9-4 2.9-6.8z" fill="#4285F4" stroke="none"/><path d="M12 21c2.5 0 4.6-.8 6.1-2.2l-3-2.3c-.8.6-1.9.9-3.1.9a5.4 5.4 0 0 1-5-3.7H3.9v2.4A9 9 0 0 0 12 21z" fill="#34A853" stroke="none"/><path d="M7 13.7a5.4 5.4 0 0 1 0-3.4V7.9H3.9a9 9 0 0 0 0 8.2z" fill="#FBBC05" stroke="none"/><path d="M12 6.6c1.3 0 2.5.5 3.5 1.4l2.6-2.6A9 9 0 0 0 3.9 7.9L7 10.3a5.4 5.4 0 0 1 5-3.7z" fill="#EA4335" stroke="none"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
  };
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
};

// Brand mark (two triangles from the logo) used as a graphic motif.
export const mark = (cls = 'mark') =>
  `<svg class="${cls}" viewBox="0 0 420 455" aria-hidden="true"><polygon points="0 145 0 455 146.5 308.5" fill="#792C23"/><polygon points="0 0 420 455 420 0" fill="currentColor"/></svg>`;
