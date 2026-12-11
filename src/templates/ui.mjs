import { esc, icon, pic, cleanTitle, fmtDate } from './helpers.mjs';
import { site, requestTypes } from '../data/site.mjs';
import { faq as faqData } from '../data/services.mjs';

export const stars = (n = 5) => `<span class="stars" aria-label="Оцінка ${n} з 5">${icon('star').repeat(n)}</span>`;

export const btn = (label, { href, cls = 'btn--primary', service, attrs = '', arrow = true } = {}) => {
  const inner = `<span>${label}</span>${arrow ? icon('arrow', 'ico btn__arrow') : ''}`;
  if (href) return `<a class="btn ${cls}" href="${href}"${attrs ? ' ' + attrs : ''}>${inner}</a>`;
  return `<button type="button" class="btn ${cls}" data-book${service ? ` data-service="${esc(service)}"` : ''}${attrs ? ' ' + attrs : ''}>${inner}</button>`;
};

export const phoneLink = (cls = 'btn btn--ghost', label = site.phoneDisplay) =>
  `<a class="${cls}" href="tel:${site.phone}" data-track="phone">${icon('phone')}<span>${label}</span></a>`;

export const eyebrow = (t, cls = '') => `<p class="eyebrow ${cls}">${t}</p>`;

export const sectionHead = ({ index, kicker, title, lead, cls = '', aside = '' }) => `
  <header class="shead ${cls}" data-reveal>
    <div class="shead__main">
      ${kicker ? `<p class="eyebrow">${index ? `<span class="eyebrow__idx">${index}</span>` : ''}${kicker}</p>` : ''}
      <h2 class="h2">${title}</h2>
    </div>
    ${lead || aside ? `<div class="shead__aside">${lead ? `<p class="lead">${lead}</p>` : ''}${aside}</div>` : ''}
  </header>`;

export const breadcrumbs = (c, items) => `
  <nav class="crumbs" aria-label="Навігаційний ланцюжок">
    <ol>
      <li><a href="${c.u('')}">Головна</a></li>
      ${items
        .map((it, i) => (i === items.length - 1 ? `<li aria-current="page">${esc(it.label)}</li>` : `<li><a href="${c.u(it.href)}">${esc(it.label)}</a></li>`))
        .join('')}
    </ol>
  </nav>`;

export const breadcrumbsLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Головна', href: '' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.label || it.name,
    item: `${site.domain}/${it.href || ''}`,
  })),
});

let formSeq = 0;
/** Lead form. Short by design: name + phone are the only required fields. */
export const leadForm = (c, { title = 'Запис на прийом', sub, service = '', compact = false, id, dark = false, button = 'Записатися на прийом' } = {}) => {
  const n = ++formSeq;
  const fid = id || `lf${n}`;
  return `
  <form class="lead-form${compact ? ' lead-form--compact' : ''}${dark ? ' lead-form--dark' : ''}" data-lead-form novalidate id="${fid}" aria-label="${esc(title)}">
    ${title ? `<p class="lead-form__title">${title}</p>` : ''}
    ${sub ? `<p class="lead-form__sub">${sub}</p>` : ''}
    <div class="field">
      <input class="field__input" id="${fid}-name" name="name" type="text" autocomplete="given-name" placeholder=" " required maxlength="80">
      <label class="field__label" for="${fid}-name">Ваше ім’я</label>
      <span class="field__err" aria-live="polite"></span>
    </div>
    <div class="field">
      <input class="field__input" id="${fid}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder=" " required data-phone>
      <label class="field__label" for="${fid}-phone">Номер телефону</label>
      <span class="field__err" aria-live="polite"></span>
    </div>
    ${
      compact
        ? `<input type="hidden" name="service" value="${esc(service || 'Консультація')}">`
        : `<div class="field field--select">
      <select class="field__input" id="${fid}-service" name="service" data-service-select>
        ${requestTypes.map((r) => `<option${r === (service || 'Консультація') ? ' selected' : ''}>${esc(r)}</option>`).join('')}
      </select>
      <label class="field__label" for="${fid}-service">Що вас турбує?</label>
      ${icon('chevron', 'ico field__chev')}
    </div>
    <details class="field-more">
      <summary>${icon('plus')}Додати коментар</summary>
      <div class="field">
        <textarea class="field__input" id="${fid}-msg" name="message" rows="3" placeholder=" " maxlength="1000"></textarea>
        <label class="field__label" for="${fid}-msg">Коментар або зручний час для дзвінка</label>
      </div>
    </details>`
    }
    <div class="hp" aria-hidden="true"><label>Не заповнюйте<input name="website" tabindex="-1" autocomplete="off"></label></div>
    <button class="btn btn--primary btn--block" type="submit"><span>${button}</span>${icon('arrow', 'ico btn__arrow')}</button>
    <p class="lead-form__note">${icon('shield')}<span>Передзвонимо, щоб підібрати зручний час. Натискаючи кнопку, ви погоджуєтесь з <a href="${c.u('privacy-policy/')}">політикою конфіденційності</a> та <a href="${c.u('dohovir-oferty/')}">умовами оферти</a>.</span></p>
    <div class="lead-form__status" role="status" aria-live="polite"></div>
  </form>`;
};

export const priceTable = (group, { service } = {}) => `
  <div class="ptable" data-reveal>
    <div class="ptable__head">
      <h3 class="ptable__title">${group.title}</h3>
      ${group.note ? `<p class="ptable__note">${group.note}</p>` : ''}
    </div>
    <ul class="ptable__rows">
      ${group.rows
        .map(
          ([name, price]) => `<li class="ptable__row"><span class="ptable__name">${name}</span><span class="ptable__dots" aria-hidden="true"></span><span class="ptable__price">${price}</span></li>`,
        )
        .join('')}
    </ul>
    ${service ? `<div class="ptable__cta">${btn('Записатися', { service, cls: 'btn--line btn--sm' })}</div>` : ''}
  </div>`;

export const faqList = (keys, { cls = '' } = {}) => `
  <div class="faq ${cls}">
    ${keys
      .map((k) => faqData[k])
      .filter(Boolean)
      .map(
        (f) => `
      <details class="faq__item" data-reveal>
        <summary class="faq__q"><span>${f.q}</span><span class="faq__ico" aria-hidden="true">${icon('plus')}</span></summary>
        <div class="faq__a"><p>${f.a}</p></div>
      </details>`,
      )
      .join('')}
  </div>`;

export const faqLd = (keys) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: keys
    .map((k) => faqData[k])
    .filter(Boolean)
    .map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

const initials = (name) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

export const reviewCard = (r, { clamp = true } = {}) => {
  const long = r.text.length > 220;
  return `
  <article class="review${clamp && long ? ' review--clamp' : ''}">
    <header class="review__head">
      <span class="review__avatar" aria-hidden="true">${esc(initials(r.name))}</span>
      <div>
        <p class="review__name">${esc(r.name)}</p>
        <p class="review__meta">${stars(5)}<span>Google</span></p>
      </div>
    </header>
    <blockquote class="review__text"><p>${esc(r.text).replace(/\n+/g, '</p><p>')}</p></blockquote>
    ${clamp && long ? `<button type="button" class="review__more" data-expand aria-expanded="false">Читати повністю</button>` : ''}
  </article>`;
};

export const googleBadge = (c, cls = '') => `
  <a class="gbadge ${cls}" href="${site.reviewsUrl}" target="_blank" rel="noopener">
    ${icon('google', 'gbadge__g')}
    <span class="gbadge__score">${site.rating}</span>
    <span class="gbadge__meta">${stars(5)}<span>Рейтинг у Google</span></span>
  </a>`;

export const postCard = (c, p, { cls = '', sizes = '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw' } = {}) => `
  <article class="pcard ${cls}" data-cat="${esc(p.category)}" data-reveal>
    <a class="pcard__link" href="${c.u('blog/' + p.slug + '/')}">
      <div class="pcard__media">${pic(c, p.image, { alt: cleanTitle(p.title), sizes })}</div>
      <div class="pcard__body">
        <p class="pcard__meta"><span>${esc(p.category)}</span><time datetime="${p.date}">${fmtDate(p.date)}</time></p>
        <h3 class="pcard__title">${esc(cleanTitle(p.title))}</h3>
        <span class="pcard__more">Читати ${icon('arrow')}</span>
      </div>
    </a>
  </article>`;

/** Final conversion band used at the bottom of most pages. */
export const ctaBand = (c, { title = 'Запишіться на консультацію', lead, service = '', img = 'team' } = {}) => `
  <section class="cta-band" aria-labelledby="cta-${service ? 'svc' : 'main'}">
    <div class="container cta-band__grid">
      <div class="cta-band__copy" data-reveal>
        ${eyebrow('Запис на прийом', 'eyebrow--light')}
        <h2 class="h2" id="cta-${service ? 'svc' : 'main'}">${title}</h2>
        <p class="lead">${lead || 'Залиште номер — адміністратор передзвонить, відповість на запитання та підбере зручний час візиту.'}</p>
        <ul class="cta-band__contacts">
          <li>${icon('phone')}<a href="tel:${site.phone}" data-track="phone">${site.phoneFull}</a></li>
          <li>${icon('pin')}<a href="${site.mapsUrl}" target="_blank" rel="noopener">${site.address.short}</a></li>
          <li>${icon('mail')}<a href="mailto:${site.email}">${site.email}</a></li>
        </ul>
      </div>
      <div class="cta-band__form" data-reveal>
        ${leadForm(c, { title: 'Записатися онлайн', service, dark: false })}
      </div>
    </div>
    <div class="cta-band__bg" aria-hidden="true">${pic(c, img, { alt: '', sizes: '100vw' })}</div>
  </section>`;

export const videoCard = (c, v, { cls = '' } = {}) => `
  <figure class="vcard ${cls}">
    <button type="button" class="vcard__btn" data-video="${c.a('video/' + v.src)}" aria-label="Відтворити відео: ${esc(v.title)}">
      ${pic(c, v.poster, { alt: v.title, sizes: '(min-width: 1024px) 360px, 80vw', cls: 'vcard__poster' })}
      <span class="vcard__play">${icon('play')}</span>
    </button>
    <figcaption class="vcard__cap">${esc(v.title)}</figcaption>
  </figure>`;

export const loopVideo = (c, l, cls = '') => `
  <div class="loop ${cls}">
    <video class="loop__video" muted loop playsinline preload="none" data-autoplay poster="${c.a('img/' + l.poster + '.webp')}" aria-label="${esc(l.alt)}">
      <source data-src="${c.a('video/' + l.src)}" type="video/mp4">
    </video>
  </div>`;
