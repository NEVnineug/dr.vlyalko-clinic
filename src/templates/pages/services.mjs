import { pic, icon, esc } from '../helpers.mjs';
import { site } from '../../data/site.mjs';
import { services } from '../../data/services.mjs';
import {
  btn, phoneLink, sectionHead, faqList, faqLd, reviewCard, googleBadge, ctaBand, videoCard, loopVideo,
  priceTable, breadcrumbs, breadcrumbsLd, eyebrow,
} from '../ui.mjs';

export function servicePage(c, s, { reviews }) {
  const i = services.indexOf(s);
  const prev = services[(i - 1 + services.length) % services.length];
  const next = services[(i + 1) % services.length];
  const related = reviews.filter((r) => s.reviewMatch && s.reviewMatch.test(r.text)).slice(0, 6);
  const shownReviews = related.length >= 2 ? related : reviews.slice(0, 4);
  const crumbs = [{ label: 'Послуги', href: 'posluhy/' }, { label: s.name, href: `posluhy/${s.slug}/` }];

  const body = `
<section class="phero">
  <div class="container">
    ${breadcrumbs(c, crumbs)}
    <div class="phero__grid">
      <div class="phero__copy">
        ${eyebrow(`<span class="eyebrow__dot"></span>Послуга · ${String(i + 1).padStart(2, '0')}/${String(services.length).padStart(2, '0')}`)}
        <h1 class="phero__title" data-reveal>${s.name}</h1>
        <p class="phero__lead" data-reveal>${s.tagline}</p>
        <div class="phero__price" data-reveal>
          ${s.from ? `<span class="phero__from"><small>Вартість від</small><b>${s.from}</b></span>` : `<span class="phero__from"><small>Вартість</small><b>після огляду</b></span>`}
          ${s.offer ? `<span class="phero__offer">${icon('check')}Консультація з імплантації — безкоштовно</span>` : ''}
        </div>
        <div class="hero__ctas" data-reveal>
          ${btn(s.offer ? 'Записатися на безкоштовну консультацію' : 'Записатися на консультацію', { service: s.request })}
          ${phoneLink('btn btn--ghost')}
        </div>
      </div>
      <div class="phero__media" data-reveal>
        <div class="phero__img cut">${pic(c, s.heroImage, { alt: s.heroAlt, eager: true, sizes: '(min-width: 1024px) 42vw, 100vw' })}</div>
      </div>
    </div>
  </div>
</section>

<section class="facts" aria-label="Ключові факти">
  <div class="container facts__grid">
    ${s.facts
      .map((f) => `<div class="fact" data-reveal><p class="fact__v">${f.value}${f.unit ? `<small>${f.unit}</small>` : ''}</p><p class="fact__l">${f.label}</p></div>`)
      .join('')}
    <div class="fact fact--rating" data-reveal>${googleBadge(c)}</div>
  </div>
</section>

<section class="section svc-about" aria-labelledby="about-h">
  <div class="container svc-about__grid">
    <div class="svc-about__copy">
      ${sectionHead({ kicker: 'Про послугу', title: `<span id="about-h">${s.tagline}</span>`, cls: 'shead--stack' })}
      <div class="prose" data-reveal>${s.intro.map((p) => `<p>${p}</p>`).join('')}${s.aftercare ? `<p>${s.aftercare}</p>` : ''}</div>
    </div>
    <div class="svc-about__aside">
      <div class="checklist" data-reveal>
        <p class="checklist__title">Що ви отримуєте</p>
        <ul>${s.features.map((f) => `<li>${f}</li>`).join('')}</ul>
      </div>
      ${s.loop ? loopVideo(c, s.loop, 'svc-about__loop') : `<div class="svc-about__img cut cut--tr" data-reveal>${pic(c, s.image, { alt: s.imageAlt, sizes: '(min-width: 1024px) 34vw, 100vw' })}</div>`}
    </div>
  </div>
</section>

${
  s.process || s.video
    ? `<section class="section process" aria-labelledby="process-h">
  <div class="container process__grid${s.video ? '' : ' process__grid--novideo'}">
    ${s.video ? `<div class="process__video" data-reveal>${videoCard(c, s.video)}</div>` : ''}
    <div class="process__body">
      ${sectionHead({ kicker: 'Процес', title: `<span id="process-h">${s.process ? s.process.title : 'Як ми працюємо'}</span>`, lead: s.process?.lead, cls: 'shead--stack' })}
      ${s.process ? `<ol class="steps">${s.process.steps.map((st, k) => `<li data-reveal><span class="steps__n">${String(k + 1).padStart(2, '0')}</span><span>${st}</span></li>`).join('')}</ol>` : ''}
      ${s.advantages ? `<div class="adv" data-reveal><p class="adv__title">${s.advantages.title}</p><ul class="tri-list">${s.advantages.items.map((a) => `<li>${a}</li>`).join('')}</ul></div>` : ''}
    </div>
    ${s.tip ? `<aside class="tipcard" data-reveal><p class="tipcard__k">${s.tipLabel || 'Порада пацієнтам'}</p><p>${s.tip}</p>${btn('Записатися', { service: s.request, cls: 'btn--light btn--sm' })}</aside>` : ''}
  </div>
</section>`
    : ''
}

${
  s.priceGroups.length
    ? `<section class="section svc-prices" id="prices" aria-labelledby="prices-h">
  <div class="container svc-prices__grid">
    <div>
      ${sectionHead({ kicker: 'Ціни', title: `<span id="prices-h">Вартість: ${s.name.toLowerCase()}</span>`, lead: site.priceNote, cls: 'shead--stack' })}
      <div class="svc-prices__cta" data-reveal>
        ${s.offer ? `<p class="svc-prices__offer">${s.offer}</p>` : '<p>Точну вартість лікар назве після огляду та діагностики — без прихованих платежів.</p>'}
        ${btn('Розрахувати вартість на консультації', { service: s.request })}
      </div>
    </div>
    <div class="svc-prices__tables">${s.priceGroups.map((g) => priceTable(g)).join('')}</div>
  </div>
</section>`
    : ''
}

${
  s.caseStudy
    ? `<section class="section case case--svc" aria-labelledby="case-h">
  <div class="container case__grid">
    <figure class="case__img" data-reveal>${pic(c, 'before-after', { alt: 'Фото до та після комплексного ортопедичного лікування на імплантах', sizes: '(min-width: 1024px) 40vw, 100vw' })}</figure>
    <div class="case__copy">
      ${sectionHead({ kicker: 'Клінічний випадок', title: '<span id="case-h">Ортопедична реабілітація на імплантах</span>', cls: 'shead--stack' })}
      <p data-reveal>Комплексне ортопедичне лікування, під час якого особливу увагу приділили не лише функціональності, а й природній естетиці усмішки. Ретельне планування, цифрові технології та індивідуальний підбір форми й кольору конструкцій дали максимально природний результат.</p>
      <a class="link-arrow" href="${c.u('blog/kompleksne-vidnovlennya-zubiv-na-implantakh/')}" data-reveal>Читати про випадок ${icon('arrow')}</a>
    </div>
  </div>
</section>`
    : ''
}

<section class="section reviews-sec reviews-sec--svc" aria-labelledby="rev-h">
  <div class="container">
    ${sectionHead({ kicker: 'Відгуки пацієнтів', title: '<span id="rev-h">Що кажуть ті, хто вже лікувався</span>', aside: googleBadge(c) })}
  </div>
  <div class="rslider" data-rslider>
    <div class="rslider__track" tabindex="0" aria-label="Відгуки пацієнтів">${shownReviews.map((r) => reviewCard(r)).join('')}</div>
  </div>
  <div class="container reviews-sec__foot">
    <div class="rslider__nav">
      <button type="button" class="iconbtn" data-rprev aria-label="Попередні відгуки">${icon('arrow')}</button>
      <button type="button" class="iconbtn" data-rnext aria-label="Наступні відгуки">${icon('arrow')}</button>
    </div>
    <a class="link-arrow" href="${c.u('vidhuky/')}">Усі відгуки ${icon('arrow')}</a>
  </div>
</section>

<section class="section faq-sec" aria-labelledby="faq-h">
  <div class="container faq-sec__grid">
    <div>${sectionHead({ kicker: 'Питання — відповіді', title: '<span id="faq-h">Часті запитання</span>', cls: 'shead--stack' })}</div>
    ${faqList(s.faq)}
  </div>
</section>

<nav class="svc-pager" aria-label="Інші послуги">
  <div class="container svc-pager__grid">
    <a class="svc-pager__link" href="${c.u('posluhy/' + prev.slug + '/')}"><small>${icon('arrow', 'ico flip')} Попередня послуга</small><span>${prev.name}</span></a>
    <a class="svc-pager__all" href="${c.u('posluhy/')}">Усі послуги</a>
    <a class="svc-pager__link svc-pager__link--next" href="${c.u('posluhy/' + next.slug + '/')}"><small>Наступна послуга ${icon('arrow')}</small><span>${next.name}</span></a>
  </div>
</nav>

${ctaBand(c, { title: `Консультація: ${s.name.toLowerCase()}`, service: s.request, img: s.heroImage })}`;

  const offers = s.priceGroups.flatMap((g) => g.rows).filter(([, p]) => /\d/.test(p) && /у\.о\./.test(p));
  const ld = [
    breadcrumbsLd(crumbs),
    faqLd(s.faq),
    {
      '@context': 'https://schema.org',
      '@type': 'MedicalProcedure',
      name: s.name,
      description: s.seo.description,
      url: `${site.domain}/posluhy/${s.slug}/`,
      provider: { '@id': `${site.domain}/#clinic` },
      ...(offers.length
        ? {
            offers: offers.map(([n, p]) => ({ '@type': 'Offer', name: n, price: (p.match(/\d+/) || [])[0], priceCurrency: 'USD' })),
          }
        : {}),
    },
  ];
  return { title: s.seo.title, description: s.seo.description, canonical: `posluhy/${s.slug}/`, body, ld, ogImage: s.heroImage, active: 'posluhy/' };
}

export function servicesIndex(c) {
  const crumbs = [{ label: 'Послуги', href: 'posluhy/' }];
  const body = `
<section class="phero phero--simple">
  <div class="container">
    ${breadcrumbs(c, crumbs)}
    <div class="phero__grid phero__grid--simple">
      <div>
        ${eyebrow('<span class="eyebrow__dot"></span>Послуги клініки')}
        <h1 class="phero__title" data-reveal>Стоматологічні послуги</h1>
      </div>
      <div>
        <p class="phero__lead" data-reveal>Наші спеціалісти забезпечують оперативне та безболісне відновлення функції та естетики зубів за найсучаснішими технологіями.</p>
        <div class="hero__ctas" data-reveal>${btn('Записатися на консультацію', { service: 'Консультація' })}<a class="btn btn--ghost" href="${c.u('tsiny/')}"><span>Повний прайс</span></a></div>
      </div>
    </div>
  </div>
</section>
<section class="section section--tight">
  <div class="container">
    <div class="sgrid">
      ${services
        .map(
          (s, i) => `
      <article class="scard${i === 0 || i === 1 ? ' scard--wide' : ''}" data-reveal>
        <a href="${c.u('posluhy/' + s.slug + '/')}" class="scard__link">
          <div class="scard__media">${pic(c, s.image, { alt: s.imageAlt, sizes: '(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw' })}</div>
          <div class="scard__body">
            <p class="scard__num">${String(i + 1).padStart(2, '0')}</p>
            <h2 class="scard__title">${s.name}</h2>
            <p class="scard__text">${s.short}</p>
            <ul class="scard__feats">${s.features.slice(0, 3).map((f) => `<li>${f}</li>`).join('')}</ul>
            <p class="scard__foot"><span class="scard__price">${s.from ? `від <b>${s.from}</b>` : 'Вартість — після огляду'}</span><span class="scard__go">Детальніше ${icon('arrow')}</span></p>
          </div>
        </a>
      </article>`,
        )
        .join('')}
    </div>
  </div>
</section>
${ctaBand(c, { title: 'Не знаєте, яка послуга потрібна?', lead: 'Запишіться на консультацію — лікар проведе огляд, за потреби 3D-діагностику, і запропонує план лікування.' })}`;
  return {
    title: 'Послуги стоматології — імплантація, ортопедія, лікування, елайнери | Dr.Vlyalko CLINIC',
    description:
      'Усі послуги клініки Dr.Vlyalko у Фонтанці: імплантація MegaGen, коронки та вініри, лікування зубів, хірургія, елайнери CristaLine, відбілювання Beyond, гігієна, дитяча стоматологія.',
    canonical: 'posluhy/',
    body,
    ld: [breadcrumbsLd(crumbs)],
    active: 'posluhy/',
  };
}

export function pricesPage(c) {
  const crumbs = [{ label: 'Ціни', href: 'tsiny/' }];
  const withPrices = services.filter((s) => s.priceGroups.length);
  const body = `
<section class="phero phero--simple">
  <div class="container">
    ${breadcrumbs(c, crumbs)}
    <div class="phero__grid phero__grid--simple">
      <div>
        ${eyebrow('<span class="eyebrow__dot"></span>Прайс-лист')}
        <h1 class="phero__title" data-reveal>Ціни на послуги</h1>
      </div>
      <div>
        <p class="phero__lead" data-reveal>Відкриті ціни на основні процедури. ${site.priceNote}</p>
        <div class="hero__ctas" data-reveal>${btn('Записатися на консультацію', { service: 'Консультація' })}${phoneLink('btn btn--ghost')}</div>
      </div>
    </div>
  </div>
</section>
<section class="section section--tight prices">
  <div class="container prices__grid">
    <nav class="prices__nav" aria-label="Розділи прайсу">
      <p class="prices__nav-t">Розділи</p>
      <ul>${withPrices.map((s) => `<li><a href="#${s.slug}" data-spy>${s.name}</a></li>`).join('')}</ul>
      <div class="prices__nav-cta">
        <p>Потрібна консультація?</p>
        ${btn('Записатися', { service: 'Консультація', cls: 'btn--primary btn--sm btn--block' })}
      </div>
    </nav>
    <div class="prices__list">
      ${withPrices
        .map(
          (s) => `
      <section class="prices__group" id="${s.slug}" aria-labelledby="pg-${s.slug}">
        <header class="prices__ghead" data-reveal>
          <h2 class="h3" id="pg-${s.slug}">${s.name}</h2>
          <a class="link-arrow" href="${c.u('posluhy/' + s.slug + '/')}">Про послугу ${icon('arrow')}</a>
        </header>
        ${s.priceGroups.map((g) => priceTable(g, { service: s.request })).join('')}
      </section>`,
        )
        .join('')}
      <div class="prices__kids" data-reveal>
        <div>
          <h2 class="h3">Дитяча стоматологія</h2>
          <p>Вартість дитячого прийому уточнюйте в адміністратора — передзвонимо та підкажемо.</p>
        </div>
        ${btn('Записати дитину', { service: 'Дитячий прийом', cls: 'btn--line' })}
      </div>
      <p class="prices__legal">* ${site.priceNote} Ціни на сайті є довідковими; остаточна вартість визначається лікарем після огляду та залежить від клінічного випадку.</p>
    </div>
  </div>
</section>
${ctaBand(c, { title: 'Дізнайтеся точну вартість лікування', lead: 'Після огляду та діагностики лікар складе план лікування з етапами та вартістю. Залиште номер — ми передзвонимо.' })}`;
  return {
    title: 'Ціни на стоматологічні послуги — прайс Dr.Vlyalko CLINIC, Фонтанка',
    description:
      'Прайс-лист клініки Dr.Vlyalko: імплантація від 650 у.о., коронки та вініри від 370 у.о., лікування карієсу від 70 у.о., елайнери, відбілювання 200 у.о., професійна гігієна.',
    canonical: 'tsiny/',
    body,
    ld: [breadcrumbsLd(crumbs)],
    active: 'tsiny/',
  };
}
