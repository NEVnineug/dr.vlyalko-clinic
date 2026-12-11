import { esc, icon, pic } from './helpers.mjs';
import { site, nav } from '../data/site.mjs';
import { services } from '../data/services.mjs';
import { leadForm, phoneLink } from './ui.mjs';

const VERSION = Date.now().toString(36);

const orgLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  '@id': `${site.domain}/#clinic`,
  name: site.name,
  alternateName: site.fullName,
  url: `${site.domain}/`,
  logo: `${site.domain}/assets/img/logo-dark.png`,
  image: `${site.domain}/assets/img/team.jpg`,
  telephone: site.phone,
  email: site.email,
  foundingDate: String(site.since),
  priceRange: '$$',
  currenciesAccepted: 'UAH',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.mapsUrl,
  sameAs: [site.instagram, site.facebook],
  medicalSpecialty: 'Dentistry',
});

function head(c, { title, description, canonical, ogImage = 'team', ld = [], noindex = false, preloadImg }) {
  const lds = [orgLd(), ...ld];
  return `<!doctype html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<link rel="canonical" href="${site.domain}/${canonical}">
<meta name="theme-color" content="#FBF8F3">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${site.domain}/${canonical}">
<meta property="og:image" content="${site.domain}/assets/img/${ogImage}.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${c.a('img/favicon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${c.a('img/apple-touch-icon.png')}">
<link rel="preload" href="${c.a('fonts/montserrat-cyrillic.woff2')}" as="font" type="font/woff2" crossorigin>
${preloadImg || ''}
<link rel="stylesheet" href="${c.a('css/main.css')}?v=${VERSION}">
<script src="${c.a('js/config.js')}?v=${VERSION}"></script>
<script src="${c.a('js/main.js')}?v=${VERSION}" defer></script>
${lds.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
</head>`;
}

function header(c, active) {
  const megaCols = services
    .map(
      (s) => `<li><a class="mega__link" href="${c.u('posluhy/' + s.slug + '/')}">
        <span class="mega__name">${s.navName}</span>
        <span class="mega__from">${s.from ? 'від ' + s.from : 'запис на огляд'}</span>
      </a></li>`,
    )
    .join('');
  return `
<a class="skip" href="#main">Перейти до вмісту</a>
<div class="topbar">
  <div class="container topbar__in">
    <a href="${site.mapsUrl}" target="_blank" rel="noopener">${icon('pin')}${site.address.short}</a>
    <a href="${site.reviewsUrl}" target="_blank" rel="noopener" class="topbar__rating">${icon('star')}<b>${site.rating}</b> — рейтинг у Google</a>
    <span class="topbar__sp"></span>
    <a href="mailto:${site.email}">${icon('mail')}${site.email}</a>
    <a href="${site.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('instagram')}</a>
    <a href="${site.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon('facebook')}</a>
  </div>
</div>
<header class="header" data-header>
  <div class="container header__in">
    <a class="logo" href="${c.u('')}" aria-label="${site.name} — на головну">
      <img src="${c.a('img/logo-dark.png')}" width="476" height="100" alt="${site.name} — експертна стоматологія">
    </a>
    <nav class="nav" aria-label="Головне меню">
      <ul class="nav__list">
        ${nav
          .map((n) =>
            n.mega
              ? `<li class="nav__item nav__item--mega" data-mega>
            <a class="nav__link${active === n.href ? ' is-active' : ''}" href="${c.u(n.href)}" aria-haspopup="true" aria-expanded="false">${n.label}${icon('chevron', 'ico nav__chev')}</a>
            <div class="mega" role="region" aria-label="Послуги">
              <div class="mega__in">
                <ul class="mega__list">${megaCols}</ul>
                <div class="mega__aside">
                  <p class="mega__title">Не знаєте, з чого почати?</p>
                  <p class="mega__text">Запишіться на консультацію — лікар проведе огляд і складе план лікування з прозорою вартістю.</p>
                  <button type="button" class="btn btn--primary btn--sm" data-book data-service="Консультація"><span>Записатися</span>${icon('arrow', 'ico btn__arrow')}</button>
                  <a class="mega__all" href="${c.u('tsiny/')}">Усі ціни ${icon('arrow')}</a>
                </div>
              </div>
            </div>
          </li>`
              : `<li class="nav__item"><a class="nav__link${active === n.href ? ' is-active' : ''}" href="${c.u(n.href)}"${active === n.href ? ' aria-current="page"' : ''}>${n.label}</a></li>`,
          )
          .join('')}
      </ul>
    </nav>
    <div class="header__actions">
      <a class="header__phone" href="tel:${site.phone}" data-track="phone">
        <span class="header__phone-ico">${icon('phone')}</span>
        <span class="header__phone-txt"><small>Запис і консультації</small>${site.phoneDisplay}</span>
      </a>
      <button type="button" class="btn btn--primary btn--sm header__cta" data-book><span>Записатися</span></button>
      <button type="button" class="burger" data-menu-open aria-controls="mobile-menu" aria-expanded="false" aria-label="Відкрити меню">${icon('menu')}</button>
    </div>
  </div>
</header>
<div class="mmenu" id="mobile-menu" hidden data-menu>
  <div class="mmenu__top">
    <a class="logo" href="${c.u('')}"><img src="${c.a('img/logo-dark.png')}" width="476" height="100" alt="${site.name}"></a>
    <button type="button" class="burger" data-menu-close aria-label="Закрити меню">${icon('close')}</button>
  </div>
  <nav class="mmenu__nav" aria-label="Мобільне меню">
    <p class="mmenu__label">Послуги</p>
    <ul class="mmenu__services">
      ${services.map((s) => `<li><a href="${c.u('posluhy/' + s.slug + '/')}">${s.navName}<span>${s.from ? 'від ' + s.from : ''}</span></a></li>`).join('')}
    </ul>
    <ul class="mmenu__main">
      ${nav.filter((n) => !n.mega).map((n) => `<li><a href="${c.u(n.href)}">${n.label}</a></li>`).join('')}
    </ul>
  </nav>
  <div class="mmenu__foot">
    <a class="btn btn--ghost btn--block" href="tel:${site.phone}" data-track="phone">${icon('phone')}<span>${site.phoneFull}</span></a>
    <button type="button" class="btn btn--primary btn--block" data-book><span>Записатися на прийом</span>${icon('arrow', 'ico btn__arrow')}</button>
    <p class="mmenu__addr">${icon('pin')}${site.address.short}</p>
  </div>
</div>`;
}

function footer(c) {
  const year = new Date().getFullYear();
  return `
<footer class="footer">
  <div class="container">
    <div class="footer__top">
      <div class="footer__brand">
        <img src="${c.a('img/logo-light.png')}" width="476" height="100" alt="${site.name}" loading="lazy" class="footer__logo">
        <p class="footer__claim">«Сучасні технології — бездоганна усмішка». Експертна стоматологія з ${site.since} року.</p>
        <div class="footer__social">
          <a href="${site.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('instagram')}</a>
          <a href="${site.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon('facebook')}</a>
          <a href="${site.reviewsUrl}" target="_blank" rel="noopener" aria-label="Відгуки в Google">${icon('google')}</a>
        </div>
      </div>
      <nav class="footer__col" aria-label="Послуги">
        <p class="footer__h">Послуги</p>
        <ul>${services.map((s) => `<li><a href="${c.u('posluhy/' + s.slug + '/')}">${s.navName}</a></li>`).join('')}</ul>
      </nav>
      <nav class="footer__col" aria-label="Розділи">
        <p class="footer__h">Клініка</p>
        <ul>
          <li><a href="${c.u('')}">Головна</a></li>
          <li><a href="${c.u('tsiny/')}">Ціни</a></li>
          <li><a href="${c.u('pro-nas/')}">Про клініку</a></li>
          <li><a href="${c.u('vidhuky/')}">Відгуки</a></li>
          <li><a href="${c.u('blog/')}">Публікації</a></li>
          <li><a href="${c.u('kontakty/')}">Контакти</a></li>
        </ul>
      </nav>
      <div class="footer__col footer__contacts">
        <p class="footer__h">Контакти</p>
        <a class="footer__phone" href="tel:${site.phone}" data-track="phone">${site.phoneFull}</a>
        <a href="mailto:${site.email}">${site.email}</a>
        <a href="${site.mapsUrl}" target="_blank" rel="noopener">${site.address.short}</a>
        ${site.hours ? `<ul class="footer__hours">${site.hours.map(([d, h]) => `<li><span>${d}</span><span>${h}</span></li>`).join('')}</ul>` : ''}
        <button type="button" class="btn btn--light btn--sm" data-book><span>Записатися</span>${icon('arrow', 'ico btn__arrow')}</button>
      </div>
    </div>
    <div class="footer__bottom">
      <p>© ${site.since}–${year} ${site.name}. Усі права захищено.</p>
      <ul>
        <li><a href="${c.u('dohovir-oferty/')}">Договір оферти</a></li>
        <li><a href="${c.u('privacy-policy/')}">Політика конфіденційності</a></li>
      </ul>
      <p class="footer__note">Є протипоказання. Необхідна консультація фахівця.</p>
    </div>
  </div>
</footer>
<div class="mbar" data-mbar>
  <a class="mbar__call" href="tel:${site.phone}" data-track="phone">${icon('phone')}<span>Подзвонити</span></a>
  <button type="button" class="mbar__book" data-book><span>Записатися</span>${icon('arrow')}</button>
</div>
<dialog class="modal" data-book-modal aria-labelledby="book-title">
  <div class="modal__panel">
    <button type="button" class="modal__close" data-modal-close aria-label="Закрити">${icon('close')}</button>
    <div class="modal__aside">
      ${pic(c, 'team', { alt: 'Команда клініки Dr.Vlyalko', sizes: '360px', cls: 'modal__img' })}
      <div class="modal__aside-copy">
        <p class="modal__rating">${icon('star')}<b>${site.rating}</b> у Google</p>
        <p>${site.years}+ років досвіду · лише ${site.chairs} крісла — без конвеєра</p>
      </div>
    </div>
    <div class="modal__body">
      <p class="eyebrow">Запис на прийом</p>
      <h2 class="modal__title" id="book-title">Оберіть зручний час — ми передзвонимо</h2>
      ${leadForm(c, { title: '', id: 'book-form' })}
      <p class="modal__or">або зателефонуйте: <a href="tel:${site.phone}" data-track="phone">${site.phoneFull}</a></p>
    </div>
  </div>
</dialog>
<dialog class="vmodal" data-video-modal aria-label="Відео">
  <button type="button" class="modal__close" data-modal-close aria-label="Закрити відео">${icon('close')}</button>
  <video controls playsinline preload="none"></video>
</dialog>`;
}

export function layout(c, { title, description, canonical, body, active = '', ld = [], ogImage, noindex, preloadImg, bodyClass = '' }) {
  return `${head(c, { title, description, canonical, ld, ogImage, noindex, preloadImg })}
<body class="${bodyClass}">
${header(c, active)}
<main id="main">
${body}
</main>
${footer(c)}
</body>
</html>`;
}
