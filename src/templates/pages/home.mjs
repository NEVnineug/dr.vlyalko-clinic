import { pic, icon, esc, mark } from '../helpers.mjs';
import { site, equipment, requestTypes } from '../../data/site.mjs';
import { services, homeFaq } from '../../data/services.mjs';
import { btn, phoneLink, sectionHead, faqList, faqLd, reviewCard, googleBadge, postCard, ctaBand, videoCard, stars, eyebrow } from '../ui.mjs';

const featuredReviews = ['Angy Gur', 'Tetiana Obukh', 'Оксана Чубко', 'Тамара Фучеджи', 'Ksu N', 'Наталія Л', 'Konstantin Kai', 'Елена Мельник', 'Альбина Ким', 'YEVHENIA BIRYUKOVA'];

export function home(c, { reviews, posts }) {
  const revs = featuredReviews.map((n) => reviews.find((r) => r.name === n)).filter(Boolean);
  const programs = [
    {
      id: 'prosthetics',
      tab: 'Тотальне протезування',
      svc: services.find((s) => s.slug === 'ortopediya'),
      lead: 'Сучасні рішення для пацієнтів з повною адентією. Фахівці підберуть оптимальні протези з урахуванням ваших індивідуальних особливостей.',
      listTitle: 'Що входить у перший візит',
      list: ['Первинна консультація та збір анамнезу', 'Огляд ротової порожнини та оцінка кісткової тканини', 'Зняття індивідуальних зліпків', 'Підбір типу та матеріалів протезу', 'Попередня примірка та корекція'],
      tip: 'Якщо ви втратили більшість або всі зуби, тотальне протезування допоможе відновити функцію жування та привабливу усмішку. Не відкладайте консультацію.',
    },
    {
      id: 'implant',
      tab: 'Імплантація',
      svc: services.find((s) => s.slug === 'implantatsiya'),
      lead: 'Передове обладнання та м’який хірургічний підхід — щоб імплантація пройшла максимально комфортно та безпечно.',
      listTitle: 'Як проходить лікування',
      list: services.find((s) => s.slug === 'implantatsiya').process.steps,
      tip: 'Імплантація — рішення при відсутності одного або кількох зубів: міцна та довговічна заміна, що відновлює жування і естетику.',
    },
    {
      id: 'kids',
      tab: 'Дитяча стоматологія',
      svc: services.find((s) => s.slug === 'dytyacha-stomatolohiya'),
      lead: 'Робимо перший візит легким, безпечним і навіть веселим: маленькі пацієнти потрапляють у простір турботи, ігор та розуміння.',
      listTitle: 'Що входить у перший прийом',
      list: services.find((s) => s.slug === 'dytyacha-stomatolohiya').process.steps,
      tip: 'Перший візит рекомендуємо ще до появи проблем — орієнтовно у віці 2–3 роки.',
    },
  ];

  const body = `
<section class="hero">
  <div class="container hero__grid">
    <div class="hero__copy">
      <p class="eyebrow hero__eyebrow" data-reveal><span class="eyebrow__dot"></span>Експертна стоматологія · Фонтанка, Одеса</p>
      <h1 class="hero__title" data-reveal>Ваша нова усмішка <em>починається тут</em></h1>
      <p class="hero__lead" data-reveal>Імплантація, ортопедія, лікування, елайнери та відбілювання з 3D-діагностикою. Лише ${site.chairs} крісла — без конвеєра, з максимальною увагою до кожного пацієнта.</p>
      <div class="hero__ctas" data-reveal>
        ${btn('Записатися на консультацію', { service: 'Консультація' })}
        ${phoneLink('btn btn--ghost')}
      </div>
      <ul class="hero__proof" data-reveal>
        <li>${googleBadge(c, 'gbadge--hero')}</li>
        <li class="hero__stat"><b>${site.years}+</b><span>років досвіду<br>з ${site.since} року</span></li>
        <li class="hero__stat"><b>${site.chairs}</b><span>крісла — без<br>«конвеєра»</span></li>
      </ul>
    </div>
    <div class="hero__media" data-reveal>
      <div class="hero__img cut">
        ${pic(c, 'team', { alt: 'Команда клініки Dr.Vlyalko CLINIC у холі клініки', eager: true, sizes: '(min-width: 1024px) 50vw, 100vw' })}
      </div>
      <div class="hero__chip">
        ${mark('hero__mark')}
        <span><b>NewTom VG-One</b>один із перших у світі 3D-томографів — серійний №2 працює у нас</span>
      </div>
    </div>
  </div>
  <div class="container">
    <form class="quickbook" data-lead-form novalidate aria-label="Швидкий запис" data-reveal>
      <p class="quickbook__title"><b>Запис за 30 секунд</b><span>Передзвонимо та підберемо час</span></p>
      <div class="field">
        <input class="field__input" id="qb-name" name="name" type="text" autocomplete="given-name" placeholder=" " required maxlength="80">
        <label class="field__label" for="qb-name">Ваше ім’я</label><span class="field__err" aria-live="polite"></span>
      </div>
      <div class="field">
        <input class="field__input" id="qb-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder=" " required data-phone>
        <label class="field__label" for="qb-phone">Телефон</label><span class="field__err" aria-live="polite"></span>
      </div>
      <div class="field field--select">
        <select class="field__input" id="qb-service" name="service">${requestTypes.map((r) => `<option>${esc(r)}</option>`).join('')}</select>
        <label class="field__label" for="qb-service">Послуга</label>${icon('chevron', 'ico field__chev')}
      </div>
      <div class="hp" aria-hidden="true"><label>Не заповнюйте<input name="website" tabindex="-1" autocomplete="off"></label></div>
      <button class="btn btn--primary" type="submit"><span>Записатися</span>${icon('arrow', 'ico btn__arrow')}</button>
      <p class="quickbook__legal">Натискаючи кнопку, ви погоджуєтесь з <a href="${c.u('privacy-policy/')}">політикою конфіденційності</a>.</p>
      <div class="lead-form__status" role="status" aria-live="polite"></div>
    </form>
  </div>
</section>

<section class="section services-sec" id="services" aria-labelledby="services-h">
  <div class="container">
    ${sectionHead({
      index: '01',
      kicker: 'Послуги та ціни',
      title: '<span id="services-h">Повний цикл стоматології — в одній клініці</span>',
      lead: 'Від профілактики до тотальної реконструкції усмішки. Ціни відкриті — фінальну вартість лікар назве після огляду та діагностики.',
    })}
    <ul class="srows" data-srows>
      ${services
        .map(
          (s, i) => `
      <li class="srow" data-reveal>
        <a class="srow__link" href="${c.u('posluhy/' + s.slug + '/')}" data-preview="${i}">
          <span class="srow__num">${String(i + 1).padStart(2, '0')}</span>
          <span class="srow__thumb">${pic(c, s.image, { alt: '', sizes: '96px' })}</span>
          <span class="srow__name">${s.name}</span>
          <span class="srow__desc">${s.short}</span>
          <span class="srow__price">${s.from ? `<small>від</small>${s.from}` : '<small>вартість</small>після огляду'}</span>
          <span class="srow__go">${icon('arrow-up-right')}</span>
        </a>
      </li>`,
        )
        .join('')}
    </ul>
    <div class="srows__preview" aria-hidden="true" data-preview-box>
      ${services.map((s, i) => `<div class="srows__pimg" data-pimg="${i}">${pic(c, s.image, { alt: '', sizes: '340px' })}</div>`).join('')}
    </div>
    <div class="services-sec__foot" data-reveal>
      <p>${site.priceNote}</p>
      <a class="link-arrow" href="${c.u('tsiny/')}">Повний прайс-лист ${icon('arrow')}</a>
    </div>
  </div>
</section>

<section class="section why" aria-labelledby="why-h">
  <div class="container why__grid">
    <div class="why__media" data-reveal>
      <div class="why__img cut cut--tr">${pic(c, 'doctors-bw', { alt: 'Лікарі Dr.Vlyalko CLINIC під час лікування', sizes: '(min-width: 1024px) 42vw, 100vw' })}</div>
      <blockquote class="why__quote">
        <p>«Сучасні технології — бездоганна усмішка»</p>
        <footer>Філософія Dr.Vlyalko CLINIC</footer>
      </blockquote>
    </div>
    <div class="why__copy">
      ${sectionHead({
        index: '02',
        kicker: 'Чому Dr.Vlyalko',
        title: '<span id="why-h">Інноваційні методики та строгий контроль якості</span>',
        lead: 'Наш підхід — індивідуальний, а результати — довговічні. Довіра пацієнтів — наша головна цінність.',
        cls: 'shead--stack',
      })}
      <ol class="why__list">
        ${[
          ['Без «конвеєра»', `У клініці лише ${site.chairs} робочі крісла, де працюють досвідчені спеціалісти. Максимальна увага — кожному пацієнту.`],
          ['Зберігаємо своє', 'Основна спеціалізація — тотальна реабілітація зубного ряду зі збереженням максимальної кількості власних зубів.'],
          ['Цифрова точність', '3D-томографія, сканер Primescan замість відбитків і мокап майбутньої усмішки ще до початку лікування.'],
          ['Без болю', 'Сучасна анестезія, делікатний підхід і можливість лікування у медикаментозному сні.'],
          ['Стерильність за європротоколом', 'Стерилізаційне приміщення з обладнанням Melag (Німеччина) — усі інструменти проходять повний цикл.'],
          [`${site.years}+ років досвіду`, `Клініка працює з ${site.since} року: починали з одного кабінету на вулиці Кримській, де пропрацювали 20 років.`],
        ]
          .map(([t, d], i) => `<li class="why__item" data-reveal><span class="why__n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></li>`)
          .join('')}
      </ol>
    </div>
  </div>
</section>

<section class="section tech" aria-labelledby="tech-h">
  <div class="tech__bg" aria-hidden="true">${pic(c, 'cbct', { alt: '', sizes: '60vw' })}</div>
  <div class="container tech__grid">
    <div class="tech__copy">
      ${sectionHead({
        index: '03',
        kicker: 'Технології',
        title: '<span id="tech-h">Лікування не «наосліп», а за точним цифровим планом</span>',
        lead: 'Цифрові сканери замінюють неприємні відбитки, а 3D-діагностика ще до початку лікування показує повну картину. Менше дискомфорту, швидше лікування, прогнозований і довговічний результат.',
        cls: 'shead--stack shead--light',
      })}
      <div class="tech__feature" data-reveal>
        <span class="tech__badge">№2</span>
        <p><b>NewTom VG-One</b> — один із перших у світі томографів. Серійний №1 презентували на IDS, серійний №2 — у нас. Висока деталізація, мінімальне опромінення та швидкість знімків.</p>
      </div>
    </div>
    <ul class="tech__list">
      ${equipment
        .map(
          (e) => `<li class="tech__item" data-reveal><p class="tech__brand">${e.brand}</p><p class="tech__country">${e.country}</p><p class="tech__role">${e.role}</p></li>`,
        )
        .join('')}
    </ul>
  </div>
</section>

<section class="section programs" aria-labelledby="prog-h">
  <div class="container">
    ${sectionHead({
      index: '04',
      kicker: 'Напрямки',
      title: '<span id="prog-h">Комплексні рішення, з якими до нас приходять найчастіше</span>',
    })}
    <div class="tabs" data-tabs>
      <div class="tabs__list" role="tablist" aria-label="Напрямки лікування">
        ${programs.map((p, i) => `<button type="button" role="tab" class="tabs__tab" id="tab-${p.id}" aria-controls="panel-${p.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${p.tab}</button>`).join('')}
      </div>
      ${programs
        .map(
          (p, i) => `
      <div class="tabs__panel program" role="tabpanel" id="panel-${p.id}" aria-labelledby="tab-${p.id}"${i === 0 ? '' : ' hidden'}>
        <div class="program__video">${videoCard(c, p.svc.video)}</div>
        <div class="program__body">
          <p class="program__lead">${p.lead}</p>
          <p class="program__label">${p.listTitle}</p>
          <ol class="steps-mini">${p.list.map((l) => `<li>${l}</li>`).join('')}</ol>
        </div>
        <aside class="program__tip">
          <p class="program__tip-k">Порада пацієнтам</p>
          <p>${p.tip}</p>
          <div class="program__ctas">
            ${btn('Записатися', { service: p.svc.request })}
            <a class="link-arrow" href="${c.u('posluhy/' + p.svc.slug + '/')}">Детальніше ${icon('arrow')}</a>
          </div>
        </aside>
      </div>`,
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section journey" aria-labelledby="journey-h">
  <div class="container">
    ${sectionHead({
      index: '05',
      kicker: 'Перший візит',
      title: '<span id="journey-h">Від дзвінка до плану лікування — без зайвих кроків</span>',
      lead: 'Нічого спеціально готувати не потрібно. Якщо маєте знімки або історію лікування — візьміть із собою.',
    })}
    <ol class="journey__steps">
      ${[
        ['Заявка або дзвінок', 'Залиште номер на сайті чи зателефонуйте — адміністратор підбере зручний час.'],
        ['Огляд і консультація', 'Лікар вислухає, огляне ротову порожнину та відповість на всі запитання.'],
        ['3D-діагностика', 'Томографія та цифрове сканування показують повну картину без здогадок.'],
        ['План лікування', 'Отримуєте зрозумілий план з етапами та вартістю, а для естетики — мокап результату.'],
        ['Лікування та супровід', 'Комфортне лікування з анестезією та подальший супровід і контроль.'],
      ]
        .map(([t, d], i) => `<li class="journey__step" data-reveal><span class="journey__n">${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`)
        .join('')}
    </ol>
    <div class="journey__cta" data-reveal>
      ${btn('Записатися на перший візит', { service: 'Консультація' })}
      <span>або <a href="tel:${site.phone}" data-track="phone">${site.phoneFull}</a></span>
    </div>
  </div>
</section>

<section class="section case" aria-labelledby="case-h">
  <div class="container case__grid">
    <figure class="case__img" data-reveal>
      ${pic(c, 'before-after', { alt: 'Комплексне відновлення зубів на імплантах: фото до та після лікування', sizes: '(min-width: 1024px) 40vw, 100vw' })}
    </figure>
    <div class="case__copy">
      ${sectionHead({ index: '06', kicker: 'Клінічний випадок', title: '<span id="case-h">Комплексне відновлення зубів на імплантах</span>', cls: 'shead--stack' })}
      <p data-reveal>Відновлення зубів — це не лише про можливість комфортно жувати. Це також гармонійна усмішка, правильні пропорції зубів і впевненість у собі.</p>
      <p data-reveal>Завдяки ретельному плануванню, цифровим технологіям та індивідуальному підбору форми й кольору ортопедичних конструкцій вдалося досягти максимально природного результату.</p>
      <div class="case__ctas" data-reveal>
        ${btn('Хочу таку усмішку', { service: 'Ортопедія (коронки, вініри)' })}
        <a class="link-arrow" href="${c.u('posluhy/ortopediya/')}">Про ортопедію ${icon('arrow')}</a>
      </div>
    </div>
  </div>
</section>

<section class="section reviews-sec" aria-labelledby="rev-h">
  <div class="container">
    ${sectionHead({
      index: '07',
      kicker: 'Відгуки',
      title: '<span id="rev-h">Пацієнти, які довіряють нам десятиліттями</span>',
      lead: 'Цінуємо кожного пацієнта і щиро вдячні за теплі слова. Ваші відгуки — підтвердження того, що ми на правильному шляху.',
      aside: googleBadge(c),
    })}
  </div>
  <div class="rslider" data-rslider>
    <div class="rslider__track" tabindex="0" aria-label="Відгуки пацієнтів з Google">
      ${revs.map((r) => reviewCard(r)).join('')}
    </div>
  </div>
  <div class="container reviews-sec__foot">
    <div class="rslider__nav">
      <button type="button" class="iconbtn" data-rprev aria-label="Попередні відгуки">${icon('arrow')}</button>
      <button type="button" class="iconbtn" data-rnext aria-label="Наступні відгуки">${icon('arrow')}</button>
    </div>
    <a class="link-arrow" href="${c.u('vidhuky/')}">Усі ${reviews.length} відгуків ${icon('arrow')}</a>
    <a class="link-arrow" href="${site.leaveReviewUrl}" target="_blank" rel="noopener">Залишити відгук ${icon('arrow-up-right')}</a>
  </div>
</section>

<section class="section clinic" aria-labelledby="clinic-h">
  <div class="container">
    ${sectionHead({
      index: '08',
      kicker: 'Клініка',
      title: '<span id="clinic-h">Простір, створений для спокою та точності</span>',
      lead: 'Створення нової клініки тривало п’ять років — у ній реалізовано найновіші досягнення стоматології.',
      aside: `<a class="link-arrow" href="${c.u('pro-nas/')}">Про клініку ${icon('arrow')}</a>`,
    })}
    <div class="bento" data-reveal>
      <figure class="bento__a">${pic(c, 'cabinet', { alt: 'Лікувальний кабінет з комплексом Stern Weber', sizes: '(min-width: 1024px) 50vw, 100vw' })}<figcaption>Кабінет із комплексом Stern Weber</figcaption></figure>
      <figure class="bento__b">${pic(c, 'sterilization', { alt: 'Стерилізаційне приміщення клініки', sizes: '(min-width: 1024px) 25vw, 50vw' })}<figcaption>Стерилізація Melag</figcaption></figure>
      <figure class="bento__c">${pic(c, 'cabinet-glass', { alt: 'Скляний кабінет клініки Dr.Vlyalko', sizes: '(min-width: 1024px) 25vw, 50vw' })}<figcaption>Кабінет №1</figcaption></figure>
      <figure class="bento__d">${pic(c, 'team-consult', { alt: 'Лікарі клініки обговорюють план лікування', sizes: '(min-width: 1024px) 50vw, 100vw' })}<figcaption>Командне планування лікування</figcaption></figure>
    </div>
  </div>
</section>

<section class="section faq-sec" aria-labelledby="faq-h">
  <div class="container faq-sec__grid">
    <div>
      ${sectionHead({
        index: '09',
        kicker: 'Питання — відповіді',
        title: '<span id="faq-h">Чим більше знаєте — тим спокійніше на прийомі</span>',
        cls: 'shead--stack',
      })}
      <div class="faq-sec__ask" data-reveal>
        <p>Не знайшли відповідь?</p>
        ${btn('Поставити запитання', { service: 'Консультація', cls: 'btn--line' })}
      </div>
    </div>
    ${faqList(homeFaq)}
  </div>
</section>

<section class="section blog-sec" aria-labelledby="blog-h">
  <div class="container">
    ${sectionHead({
      index: '10',
      kicker: 'Публікації',
      title: '<span id="blog-h">Корисне про здоров’я усмішки</span>',
      aside: `<a class="link-arrow" href="${c.u('blog/')}">Усі публікації ${icon('arrow')}</a>`,
    })}
    <div class="pgrid">${posts.slice(0, 3).map((p) => postCard(c, p)).join('')}</div>
  </div>
</section>

${ctaBand(c, { title: 'Ваша нова усмішка починається з консультації' })}

<section class="map-sec" aria-label="Як нас знайти">
  <div class="map-sec__map" data-map="${site.mapsEmbed}">
    <button type="button" class="map-sec__load" data-map-load>${icon('pin')}<span>Показати карту</span></button>
  </div>
  <div class="container map-sec__card-wrap">
    <div class="map-sec__card">
      <p class="eyebrow">Як нас знайти</p>
      <p class="map-sec__addr">${site.address.short}</p>
      <p class="map-sec__sub">Одеський район, Одеська область</p>
      <a class="link-arrow" href="${site.mapsUrl}" target="_blank" rel="noopener">Прокласти маршрут ${icon('arrow-up-right')}</a>
    </div>
  </div>
</section>`;

  return {
    title: 'Стоматологія у Фонтанці та Одесі — Dr.Vlyalko CLINIC | Експертна стоматологія',
    description:
      'Клініка експертної стоматології Dr.Vlyalko у Фонтанці (Одеса): імплантація MegaGen, коронки та вініри, лікування зубів, елайнери, відбілювання. 3D-діагностика, 25+ років досвіду, рейтинг 5.0 у Google.',
    canonical: '',
    body,
    ld: [faqLd(homeFaq)],
    preloadImg: `<link rel="preload" as="image" href="${c.a('img/team-960.webp')}" imagesrcset="${c.a('img/team-480.webp')} 480w, ${c.a('img/team-960.webp')} 960w, ${c.a('img/team-1600.webp')} 1600w" imagesizes="(min-width: 1024px) 50vw, 100vw">`,
  };
}
