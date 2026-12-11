import { pic, icon, esc, cleanTitle, fmtDate, mark } from '../helpers.mjs';
import { site, equipment } from '../../data/site.mjs';
import { services } from '../../data/services.mjs';
import {
  btn, phoneLink, sectionHead, reviewCard, googleBadge, ctaBand, postCard, breadcrumbs, breadcrumbsLd, eyebrow, leadForm, stars,
} from '../ui.mjs';

/* ---------------- About ---------------- */
export function aboutPage(c, { reviews }) {
  const crumbs = [{ label: 'Про клініку', href: 'pro-nas/' }];
  const body = `
<section class="phero">
  <div class="container">
    ${breadcrumbs(c, crumbs)}
    <div class="phero__grid">
      <div class="phero__copy">
        ${eyebrow(`<span class="eyebrow__dot"></span>Клініка працює з ${site.since} року`)}
        <h1 class="phero__title" data-reveal>Гармонія досвіду та інновацій</h1>
        <p class="phero__lead" data-reveal>У Dr.Vlyalko CLINIC створені всі умови для комфортного лікування. Ми поєднуємо інноваційні методики зі строгим контролем якості — і пишаємося довірою пацієнтів, які лікуються в нас десятиліттями.</p>
        <div class="hero__ctas" data-reveal>${btn('Записатися на консультацію', { service: 'Консультація' })}${phoneLink('btn btn--ghost')}</div>
      </div>
      <div class="phero__media" data-reveal>
        <div class="phero__img cut">${pic(c, 'facade', { alt: 'Вхід до клініки Dr.Vlyalko CLINIC у Фонтанці', eager: true, sizes: '(min-width: 1024px) 42vw, 100vw' })}</div>
      </div>
    </div>
  </div>
</section>

<section class="stats" aria-label="Клініка в цифрах">
  <div class="container stats__grid">
    <div class="stat" data-reveal><p class="stat__v"><span data-count="${site.years}">${site.years}</span>+</p><p class="stat__l">років досвіду</p></div>
    <div class="stat" data-reveal><p class="stat__v">${site.chairs}</p><p class="stat__l">робочі крісла — без конвеєра</p></div>
    <div class="stat" data-reveal><p class="stat__v">${site.rating}</p><p class="stat__l">рейтинг у Google</p></div>
    <div class="stat" data-reveal><p class="stat__v">№2</p><p class="stat__l">серійний томограф NewTom VG-One у світі — у нас</p></div>
  </div>
</section>

<section class="section story" aria-labelledby="story-h">
  <div class="container story__grid">
    <div>
      ${sectionHead({ kicker: 'Історія', title: '<span id="story-h">Від одного кабінету — до клініки експертного рівня</span>', cls: 'shead--stack' })}
      <ol class="timeline">
        <li data-reveal><span class="timeline__y">${site.since}</span><div><h3>Перший кабінет</h3><p>Усе починалося з одного кабінету на вулиці Кримській, де ми пропрацювали 20 років.</p></div></li>
        <li data-reveal><span class="timeline__y">5 років</span><div><h3>Створення нової клініки</h3><p>Нову клініку створювали п’ять років — і реалізували в ній найновіші досягнення стоматології.</p></div></li>
        <li data-reveal><span class="timeline__y">Сьогодні</span><div><h3>Dr.Vlyalko CLINIC у Фонтанці</h3><p>Лише три робочі крісла, досвідчені спеціалісти та максимальна увага до кожного пацієнта.</p></div></li>
      </ol>
    </div>
    <figure class="story__img" data-reveal>
      <div class="cut cut--tr">${pic(c, 'doctors-bw', { alt: 'Лікарі Dr.Vlyalko CLINIC під час прийому', sizes: '(min-width: 1024px) 45vw, 100vw' })}</div>
      <figcaption>«Сучасні технології — бездоганна усмішка»</figcaption>
    </figure>
  </div>
</section>

<section class="section principles" aria-labelledby="pr-h">
  <div class="container">
    ${sectionHead({ kicker: 'Підхід', title: '<span id="pr-h">Що відрізняє Dr.Vlyalko CLINIC</span>' })}
    <div class="principles__grid">
      ${[
        ['Відсутність «конвеєра»', 'Максимальна увага до кожного пацієнта: у клініці лише три робочі крісла, де працюють досвідчені спеціалісти.'],
        ['Тотальна реабілітація', 'Основна спеціалізація — тотальна реабілітація зубного ряду зі збереженням максимальної кількості власних зубів.'],
        ['Індивідуальний підхід', 'Кожен план лікування — під конкретного пацієнта: з 3D-діагностикою, цифровим моделюванням та мокапом.'],
        ['Строгий контроль якості', 'Стерилізація за європротоколом, фотопротокол «до» і «після», довгостроковий супровід.'],
      ]
        .map(([t, d], i) => `<div class="principle" data-reveal><span class="principle__n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></div>`)
        .join('')}
    </div>
  </div>
</section>

<section class="section tech tech--about" aria-labelledby="eq-h">
  <div class="tech__bg" aria-hidden="true">${pic(c, 'cbct-patient', { alt: '', sizes: '60vw' })}</div>
  <div class="container tech__grid">
    <div class="tech__copy">
      ${sectionHead({ kicker: 'Обладнання', title: '<span id="eq-h">Технології, яким ми довіряємо</span>', lead: 'У клініці встановлено зуболікарські комплекси італійського виробництва Stern Weber, стерилізаційне обладнання німецької фірми Melag, а ортопедію та ортодонтію проводимо з використанням провідного 3D-сканера Primescan від Sirona.', cls: 'shead--stack shead--light' })}
    </div>
    <ul class="tech__list">
      ${equipment.map((e) => `<li class="tech__item" data-reveal><p class="tech__brand">${e.brand}</p><p class="tech__country">${e.country}</p><p class="tech__role">${e.role}</p></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section team" aria-labelledby="team-h">
  <div class="container">
    ${sectionHead({ kicker: 'Команда', title: '<span id="team-h">Люди, які стоять за кожною усмішкою</span>', lead: 'Досвідчені лікарі, асистенти та адміністратори, яких пацієнти в відгуках називають «професіоналами з великої літери».' })}
    <figure class="team__photo" data-reveal>${pic(c, 'team', { alt: 'Команда клініки Dr.Vlyalko CLINIC', sizes: '100vw' })}</figure>
    <div class="bento bento--about" data-reveal>
      <figure class="bento__a">${pic(c, 'cabinet', { alt: 'Лікувальний кабінет', sizes: '(min-width: 1024px) 50vw, 100vw' })}<figcaption>Лікувальний кабінет</figcaption></figure>
      <figure class="bento__b">${pic(c, 'sterilization', { alt: 'Стерилізаційна', sizes: '(min-width: 1024px) 25vw, 50vw' })}<figcaption>Стерилізаційна</figcaption></figure>
      <figure class="bento__c">${pic(c, 'whitening-lamp', { alt: 'Система відбілювання Beyond', sizes: '(min-width: 1024px) 25vw, 50vw' })}<figcaption>Beyond Polus Ultra</figcaption></figure>
      <figure class="bento__d">${pic(c, 'building', { alt: 'Будівля клініки у Фонтанці', sizes: '(min-width: 1024px) 50vw, 100vw' })}<figcaption>Фонтанка, вул. Грецька, 2</figcaption></figure>
    </div>
  </div>
</section>

<section class="section reviews-sec" aria-labelledby="rev-h">
  <div class="container">${sectionHead({ kicker: 'Довіра', title: '<span id="rev-h">Пацієнти про нас</span>', aside: googleBadge(c) })}</div>
  <div class="rslider" data-rslider><div class="rslider__track" tabindex="0" aria-label="Відгуки">${['Альбина Ким', 'Елена Мельник', 'Galyna Otlyvanska', 'Nataliya Yarov', 'Алена Авраменко', 'Ihor Peliukh'].map((n) => reviews.find((r) => r.name === n)).filter(Boolean).map((r) => reviewCard(r)).join('')}</div></div>
  <div class="container reviews-sec__foot">
    <div class="rslider__nav"><button type="button" class="iconbtn" data-rprev aria-label="Попередні">${icon('arrow')}</button><button type="button" class="iconbtn" data-rnext aria-label="Наступні">${icon('arrow')}</button></div>
    <a class="link-arrow" href="${c.u('vidhuky/')}">Усі відгуки ${icon('arrow')}</a>
  </div>
</section>
${ctaBand(c, { title: 'Довіртеся досвіду та турботі професіоналів' })}`;
  return {
    title: 'Про клініку Dr.Vlyalko CLINIC — експертна стоматологія з 2001 року',
    description:
      'Dr.Vlyalko CLINIC — стоматологія з 2001 року. Три крісла без конвеєра, тотальна реабілітація зубного ряду, обладнання Stern Weber, Melag, Primescan, томограф NewTom VG-One.',
    canonical: 'pro-nas/',
    body,
    ld: [breadcrumbsLd(crumbs)],
    ogImage: 'team',
    active: 'pro-nas/',
  };
}

/* ---------------- Reviews ---------------- */
export function reviewsPage(c, { reviews }) {
  const crumbs = [{ label: 'Відгуки', href: 'vidhuky/' }];
  const body = `
<section class="phero phero--simple">
  <div class="container">
    ${breadcrumbs(c, crumbs)}
    <div class="phero__grid phero__grid--simple">
      <div>
        ${eyebrow('<span class="eyebrow__dot"></span>Відгуки з Google')}
        <h1 class="phero__title" data-reveal>Відгуки пацієнтів</h1>
      </div>
      <div>
        <p class="phero__lead" data-reveal>Ми читаємо кожен відгук. Ваші слова — не лише мотивація, а й підтвердження того, що ми на правильному шляху.</p>
        <div class="rev-summary" data-reveal>
          ${googleBadge(c, 'gbadge--lg')}
          <div class="rev-summary__ctas">
            <a class="btn btn--line" href="${site.leaveReviewUrl}" target="_blank" rel="noopener"><span>Залишити відгук</span>${icon('arrow-up-right', 'ico btn__arrow')}</a>
            <a class="link-arrow" href="${site.reviewsUrl}" target="_blank" rel="noopener">Дивитися в Google ${icon('arrow-up-right')}</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<section class="section section--tight">
  <div class="container">
    <div class="masonry" data-more-list>
      ${reviews.map((r, i) => `<div class="masonry__item"${i >= 18 ? ' hidden data-more-item' : ''}>${reviewCard(r, { clamp: true })}</div>`).join('')}
    </div>
    <div class="more-wrap"><button type="button" class="btn btn--line" data-more-btn><span>Показати ще відгуки</span></button></div>
    <p class="rev-note">Відгуки опубліковано мовою оригіналу з профілю клініки в Google Maps.</p>
  </div>
</section>
${ctaBand(c, { title: 'Станьте наступним задоволеним пацієнтом' })}`;
  return {
    title: `Відгуки пацієнтів — рейтинг ${site.rating} у Google | Dr.Vlyalko CLINIC`,
    description: `Справжні відгуки пацієнтів стоматології Dr.Vlyalko CLINIC з Google Maps. Рейтинг ${site.rating}: імплантація, протезування, лікування, дитячий прийом.`,
    canonical: 'vidhuky/',
    body,
    ld: [breadcrumbsLd(crumbs)],
    active: 'vidhuky/',
  };
}

/* ---------------- Blog ---------------- */
export function blogPage(c, { posts }) {
  const crumbs = [{ label: 'Публікації', href: 'blog/' }];
  const cats = [...new Set(posts.map((p) => p.category))];
  const [first, ...rest] = posts;
  const body = `
<section class="phero phero--simple">
  <div class="container">
    ${breadcrumbs(c, crumbs)}
    <div class="phero__grid phero__grid--simple">
      <div>
        ${eyebrow('<span class="eyebrow__dot"></span>Блог клініки')}
        <h1 class="phero__title" data-reveal>Публікації</h1>
      </div>
      <p class="phero__lead" data-reveal>Корисні поради, новини клініки, історії пацієнтів та відповіді на часті запитання — щоб ви краще розуміли свою усмішку та довіряли стоматології.</p>
    </div>
  </div>
</section>
<section class="section section--tight">
  <div class="container">
    <div class="chips" role="group" aria-label="Фільтр за категорією" data-filter>
      <button type="button" class="chip is-active" data-filter-btn="*" aria-pressed="true">Усі</button>
      ${cats.map((cat) => `<button type="button" class="chip" data-filter-btn="${esc(cat)}" aria-pressed="false">${esc(cat)}</button>`).join('')}
    </div>
    <article class="pfeat" data-cat="${esc(first.category)}" data-reveal>
      <a class="pfeat__link" href="${c.u('blog/' + first.slug + '/')}">
        <div class="pfeat__media">${pic(c, first.image, { alt: cleanTitle(first.title), sizes: '(min-width: 1024px) 55vw, 100vw', eager: true })}</div>
        <div class="pfeat__body">
          <p class="pcard__meta"><span>${esc(first.category)}</span><time datetime="${first.date}">${fmtDate(first.date)}</time></p>
          <h2 class="pfeat__title">${esc(cleanTitle(first.title))}</h2>
          <p class="pfeat__ex">${esc(first.excerpt)}</p>
          <span class="pcard__more">Читати ${icon('arrow')}</span>
        </div>
      </a>
    </article>
    <div class="pgrid" data-filter-list>${rest.map((p) => postCard(c, p)).join('')}</div>
  </div>
</section>
${ctaBand(c, { title: 'Бажаєте впевнену усмішку? Записуйтесь вже зараз' })}`;
  return {
    title: 'Публікації та поради стоматолога — блог Dr.Vlyalko CLINIC',
    description: 'Поради стоматолога, новини клініки та клінічні випадки: імплантація, 3D-діагностика, відбілювання, бруксизм, дитяча стоматологія.',
    canonical: 'blog/',
    body,
    ld: [breadcrumbsLd(crumbs)],
    active: 'blog/',
  };
}

const postService = {
  'Дитяча стоматологія': 'dytyacha-stomatolohiya',
  'Діагностика': 'likuvannya-zubiv',
  'Естетична стоматологія': 'vidbilyuvannya',
  'Новини': 'likuvannya-zubiv',
  'Ортопедія / Відновлення зубів': 'ortopediya',
  'Хірургічне втручання': 'implantatsiya',
};

export function postPage(c, p, { posts }) {
  const title = cleanTitle(p.title);
  const crumbs = [{ label: 'Публікації', href: 'blog/' }, { label: title, href: `blog/${p.slug}/` }];
  const svc = services.find((s) => s.slug === postService[p.category]) || services[0];
  const idx = posts.indexOf(p);
  const related = posts.filter((x) => x !== p).sort((a, b) => (b.category === p.category) - (a.category === p.category)).slice(0, 3);
  const body = `
<article class="post">
  <header class="post__head">
    <div class="container container--narrow">
      ${breadcrumbs(c, crumbs)}
      <p class="pcard__meta post__meta"><span>${esc(p.category)}</span><time datetime="${p.date}">${fmtDate(p.date)}</time></p>
      <h1 class="post__title">${esc(title)}</h1>
    </div>
  </header>
  <div class="container post__grid">
    <figure class="post__img cut">${pic(c, p.image, { alt: title, eager: true, sizes: '(min-width: 1024px) 40vw, 100vw' })}</figure>
    <div class="post__body prose prose--article">${p.html}</div>
    <aside class="post__aside">
      <div class="post__cta">
        <p class="eyebrow">${esc(svc.name)}</p>
        <p class="post__cta-t">Маєте запитання до лікаря?</p>
        <p>Запишіться на консультацію — розповімо про варіанти лікування та вартість.</p>
        ${btn('Записатися', { service: svc.request, cls: 'btn--primary btn--block' })}
        <a class="link-arrow" href="${c.u('posluhy/' + svc.slug + '/')}">Про послугу ${icon('arrow')}</a>
      </div>
    </aside>
  </div>
  <nav class="container container--narrow post__nav" aria-label="Інші публікації">
    ${posts[idx + 1] ? `<a href="${c.u('blog/' + posts[idx + 1].slug + '/')}"><small>${icon('arrow', 'ico flip')} Попередня</small>${esc(cleanTitle(posts[idx + 1].title))}</a>` : '<span></span>'}
    ${posts[idx - 1] ? `<a class="post__nav-next" href="${c.u('blog/' + posts[idx - 1].slug + '/')}"><small>Наступна ${icon('arrow')}</small>${esc(cleanTitle(posts[idx - 1].title))}</a>` : '<span></span>'}
  </nav>
</article>
<section class="section blog-sec">
  <div class="container">
    ${sectionHead({ kicker: 'Читайте також', title: 'Інші публікації', aside: `<a class="link-arrow" href="${c.u('blog/')}">Усі публікації ${icon('arrow')}</a>` })}
    <div class="pgrid">${related.map((r) => postCard(c, r)).join('')}</div>
  </div>
</section>
${ctaBand(c, { service: svc.request, img: p.image })}`;
  const desc = p.excerpt.replace(/[\p{Extended_Pictographic}️]/gu, '').replace(/\s+/g, ' ').trim();
  return {
    title: `${title} | Dr.Vlyalko CLINIC`,
    description: desc,
    canonical: `blog/${p.slug}/`,
    body,
    ogImage: p.image,
    active: 'blog/',
    ld: [
      breadcrumbsLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: title,
        datePublished: p.date,
        image: `${site.domain}/assets/img/${p.image}.jpg`,
        author: { '@type': 'Organization', name: site.name },
        publisher: { '@id': `${site.domain}/#clinic` },
        mainEntityOfPage: `${site.domain}/blog/${p.slug}/`,
      },
    ],
  };
}

/* ---------------- Contacts ---------------- */
export function contactsPage(c) {
  const crumbs = [{ label: 'Контакти', href: 'kontakty/' }];
  const body = `
<section class="phero phero--simple">
  <div class="container">
    ${breadcrumbs(c, crumbs)}
    <div class="phero__grid phero__grid--simple">
      <div>
        ${eyebrow('<span class="eyebrow__dot"></span>Контакти')}
        <h1 class="phero__title" data-reveal>Чекаємо вас у клініці</h1>
      </div>
      <p class="phero__lead" data-reveal>Записатися на консультацію можна за телефоном або онлайн. Ми чекаємо вас у Dr.Vlyalko CLINIC, щоб подарувати вам здорову та яскраву усмішку!</p>
    </div>
  </div>
</section>
<section class="section section--tight contacts">
  <div class="container contacts__grid">
    <div class="contacts__info">
      <ul class="cinfo">
        <li class="cinfo__item" data-reveal>
          <span class="cinfo__ico">${icon('phone')}</span>
          <div><p class="cinfo__k">Телефон для запису</p><a class="cinfo__v cinfo__v--lg" href="tel:${site.phone}" data-track="phone">${site.phoneFull}</a></div>
        </li>
        <li class="cinfo__item" data-reveal>
          <span class="cinfo__ico">${icon('pin')}</span>
          <div><p class="cinfo__k">Адреса</p><p class="cinfo__v">${site.address.short}</p><p class="cinfo__s">Одеський район, Одеська область</p><a class="link-arrow" href="${site.mapsUrl}" target="_blank" rel="noopener">Прокласти маршрут ${icon('arrow-up-right')}</a></div>
        </li>
        <li class="cinfo__item" data-reveal>
          <span class="cinfo__ico">${icon('mail')}</span>
          <div><p class="cinfo__k">Email</p><a class="cinfo__v" href="mailto:${site.email}">${site.email}</a></div>
        </li>
        ${site.hours ? `<li class="cinfo__item"><span class="cinfo__ico">${icon('clock')}</span><div><p class="cinfo__k">Графік роботи</p>${site.hours.map(([d, h]) => `<p class="cinfo__v">${d}: ${h}</p>`).join('')}</div></li>` : ''}
        <li class="cinfo__item" data-reveal>
          <span class="cinfo__ico">${icon('instagram')}</span>
          <div><p class="cinfo__k">Соцмережі</p><p class="cinfo__social"><a href="${site.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${site.facebook}" target="_blank" rel="noopener">Facebook</a></p></div>
        </li>
      </ul>
      <figure class="contacts__facade cut cut--tr" data-reveal>${pic(c, 'facade', { alt: 'Вхід у клініку Dr.Vlyalko CLINIC з вивіскою', sizes: '(min-width: 1024px) 40vw, 100vw' })}<figcaption>Вхід до клініки — шукайте вивіску Dr.Vlyalko CLINIC</figcaption></figure>
    </div>
    <div class="contacts__form" data-reveal>
      ${leadForm(c, { title: 'Запис на прийом', sub: 'Маєте запитання або хочете записатися? Заповніть форму — ми зв’яжемося з вами найближчим часом.' })}
    </div>
  </div>
</section>
<section class="map-sec map-sec--page" aria-label="Карта">
  <div class="map-sec__map" data-map="${site.mapsEmbed}">
    <button type="button" class="map-sec__load" data-map-load>${icon('pin')}<span>Показати карту</span></button>
  </div>
</section>`;
  return {
    title: 'Контакти стоматології Dr.Vlyalko CLINIC — Фонтанка, вул. Грецька 2',
    description: `Запис у стоматологію Dr.Vlyalko CLINIC: ${site.phoneFull}. Адреса: ${site.address.short}, Одеська область. Email: ${site.email}.`,
    canonical: 'kontakty/',
    body,
    ld: [breadcrumbsLd(crumbs)],
    ogImage: 'facade',
    active: 'kontakty/',
  };
}

/* ---------------- Legal ---------------- */
export function legalPage(c, { title, slug, html, description }) {
  const crumbs = [{ label: title, href: slug + '/' }];
  const body = `
<section class="phero phero--simple">
  <div class="container container--narrow">
    ${breadcrumbs(c, crumbs)}
    <h1 class="phero__title phero__title--md">${title}</h1>
  </div>
</section>
<section class="section section--tight">
  <div class="container container--narrow prose prose--legal">${html}</div>
</section>`;
  return { title: `${title} — ${site.name}`, description, canonical: slug + '/', body, ld: [breadcrumbsLd(crumbs)] };
}

/* ---------------- 404 ---------------- */
export function notFoundPage(c) {
  const body = `
<section class="nf">
  <div class="container nf__in">
    ${mark('nf__mark')}
    <p class="eyebrow">Помилка 404</p>
    <h1 class="phero__title">Сторінку не знайдено</h1>
    <p class="phero__lead">Можливо, її перенесли під час оновлення сайту. Оберіть потрібний розділ або запишіться на прийом.</p>
    <div class="hero__ctas">
      <a class="btn btn--primary" href="${c.u('')}"><span>На головну</span>${icon('arrow', 'ico btn__arrow')}</a>
      <a class="btn btn--ghost" href="${c.u('posluhy/')}"><span>Послуги</span></a>
      ${phoneLink('btn btn--ghost')}
    </div>
  </div>
</section>`;
  return { title: `Сторінку не знайдено — ${site.name}`, description: 'Сторінку не знайдено.', canonical: '404.html', body, noindex: true };
}
