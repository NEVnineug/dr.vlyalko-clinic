/* Dr.Vlyalko CLINIC — site interactions (no dependencies). */
(() => {
  'use strict';
  const doc = document.documentElement;
  doc.classList.add('js');
  const CFG = window.SITE_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.dataLayer = window.dataLayer || [];
  const track = (event, data = {}) => window.dataLayer.push({ event, ...data });

  // Resolve the site root from this script's URL (works on any sub-path).
  const scriptSrc = (document.currentScript && document.currentScript.src) || $('script[src*="js/main.js"]').src;
  const ROOT = scriptSrc.replace(/assets\/js\/main\.js.*$/, '');

  /* ---------- optional analytics ---------- */
  if (CFG.gtmId) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(CFG.gtmId);
    document.head.appendChild(s);
  }

  /* ---------- header ---------- */
  const header = $('[data-header]');
  const mbar = $('[data-mbar]');
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle('is-scrolled', y > 8);
    if (mbar) mbar.classList.toggle('is-on', y > 420);
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mega menu ---------- */
  $$('[data-mega]').forEach((item) => {
    const link = $('.nav__link', item);
    let t;
    const open = () => { clearTimeout(t); item.classList.add('is-open'); link.setAttribute('aria-expanded', 'true'); };
    const close = () => { t = setTimeout(() => { item.classList.remove('is-open'); link.setAttribute('aria-expanded', 'false'); }, 120); };
    item.addEventListener('mouseenter', open);
    item.addEventListener('mouseleave', close);
    item.addEventListener('focusin', open);
    item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget)) close(); });
    item.addEventListener('keydown', (e) => { if (e.key === 'Escape') { item.classList.remove('is-open'); link.focus(); } });
  });

  /* ---------- mobile menu ---------- */
  const menu = $('[data-menu]');
  const openBtn = $('[data-menu-open]');
  const lock = (on) => document.body.classList.toggle('is-locked', on);
  const setMenu = (on) => {
    if (!menu) return;
    menu.hidden = !on;
    lock(on);
    openBtn && openBtn.setAttribute('aria-expanded', String(on));
    if (on) $('[data-menu-close]', menu).focus(); else openBtn && openBtn.focus();
  };
  openBtn && openBtn.addEventListener('click', () => setMenu(true));
  menu && $('[data-menu-close]', menu).addEventListener('click', () => setMenu(false));
  menu && menu.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  menu && $$('a', menu).forEach((a) => a.addEventListener('click', () => { menu.hidden = true; lock(false); }));

  /* ---------- booking modal ---------- */
  const modal = $('[data-book-modal]');
  const openModal = (service) => {
    if (!modal) return;
    if (menu && !menu.hidden) { menu.hidden = true; }
    const sel = $('select[name="service"]', modal);
    if (sel && service) {
      const opt = Array.from(sel.options).find((o) => o.text === service);
      if (opt) sel.value = opt.text;
    }
    const form = $('form', modal);
    if (form && form.dataset.done) resetForm(form);
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    lock(true);
    setTimeout(() => { const f = $('input[name="name"]', modal); f && f.focus(); }, 60);
    track('booking_open', { service: service || '' });
  };
  const closeDialog = (d) => { if (d.open) d.close(); };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-book]');
    if (b) { e.preventDefault(); openModal(b.dataset.service); }
    const c = e.target.closest('[data-modal-close]');
    if (c) closeDialog(c.closest('dialog'));
  });
  $$('dialog').forEach((d) => {
    d.addEventListener('close', () => {
      lock(false);
      const v = $('video', d);
      if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    });
    d.addEventListener('click', (e) => { if (e.target === d) closeDialog(d); });
  });

  /* ---------- video modal ---------- */
  const vmodal = $('[data-video-modal]');
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-video]');
    if (!b || !vmodal) return;
    const v = $('video', vmodal);
    v.src = b.dataset.video;
    vmodal.showModal();
    lock(true);
    v.play().catch(() => {});
    track('video_play', { src: b.dataset.video });
  });

  /* ---------- lazy autoplay loops ---------- */
  const loops = $$('video[data-autoplay]');
  if (loops.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) {
          $$('source[data-src]', v).forEach((s) => { s.src = s.dataset.src; s.removeAttribute('data-src'); v.load(); });
          if (!reduced) v.play().catch(() => {});
        } else v.pause();
      });
    }, { rootMargin: '200px' });
    loops.forEach((v) => io.observe(v));
  }

  /* ---------- reveal on scroll ---------- */
  const reveals = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((x) => x.hasAttribute('data-reveal')) : [];
        const i = Math.max(0, sibs.indexOf(el));
        el.style.setProperty('--d', Math.min(i * 0.07, 0.42) + 's');
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add('is-in'));

  /* ---------- tabs ---------- */
  $$('[data-tabs]').forEach((root) => {
    const tabs = $$('[role="tab"]', root);
    const select = (t, focus) => {
      tabs.forEach((x) => {
        const on = x === t;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) t.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }
      });
    });
  });

  /* ---------- service rows hover preview (desktop) ---------- */
  const box = $('[data-preview-box]');
  if (box && window.matchMedia('(hover: hover) and (min-width: 1101px)').matches) {
    const imgs = $$('[data-pimg]', box);
    let x = 0, y = 0, cx = 0, cy = 0, raf;
    const loop = () => { cx += (x - cx) * 0.18; cy += (y - cy) * 0.18; box.style.left = cx + 'px'; box.style.top = cy + 'px'; raf = requestAnimationFrame(loop); };
    $$('[data-preview]').forEach((a) => {
      a.addEventListener('mouseenter', (e) => {
        imgs.forEach((im) => im.classList.toggle('is-on', im.dataset.pimg === a.dataset.preview));
        x = cx = e.clientX + 180; y = cy = e.clientY;
        box.classList.add('is-on');
        cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
      });
      a.addEventListener('mousemove', (e) => { x = e.clientX + 180; y = e.clientY; });
      a.addEventListener('mouseleave', () => { box.classList.remove('is-on'); setTimeout(() => cancelAnimationFrame(raf), 300); });
    });
  }

  /* ---------- reviews slider ---------- */
  $$('[data-rslider]').forEach((sl) => {
    const track = $('.rslider__track', sl);
    const foot = sl.nextElementSibling;
    const step = () => (track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 20 : 400);
    foot && $('[data-rprev]', foot) && $('[data-rprev]', foot).addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    foot && $('[data-rnext]', foot) && $('[data-rnext]', foot).addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-expand]');
    if (!b) return;
    const card = b.closest('.review');
    const open = card.classList.toggle('is-open');
    b.textContent = open ? 'Згорнути' : 'Читати повністю';
    b.setAttribute('aria-expanded', String(open));
  });

  /* ---------- "show more" lists ---------- */
  $$('[data-more-btn]').forEach((btn) => {
    const list = btn.closest('section').querySelector('[data-more-list]');
    btn.addEventListener('click', () => {
      const hidden = $$('[data-more-item][hidden]', list);
      hidden.slice(0, 12).forEach((el) => (el.hidden = false));
      if (hidden.length <= 12) btn.parentElement.remove();
    });
  });

  /* ---------- blog filter ---------- */
  $$('[data-filter]').forEach((bar) => {
    const scope = bar.parentElement;
    bar.addEventListener('click', (e) => {
      const b = e.target.closest('[data-filter-btn]');
      if (!b) return;
      const cat = b.dataset.filterBtn;
      $$('[data-filter-btn]', bar).forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      $$('[data-cat]', scope).forEach((card) => { card.hidden = !(cat === '*' || card.dataset.cat === cat); card.classList.add('is-in'); });
    });
  });

  /* ---------- prices scrollspy ---------- */
  const spy = $$('[data-spy]');
  if (spy.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) spy.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    spy.forEach((a) => { const t = document.querySelector(a.getAttribute('href')); t && io.observe(t); });
  }

  /* ---------- map (click-to-load) ---------- */
  $$('[data-map]').forEach((wrap) => {
    const load = () => {
      if (wrap.querySelector('iframe')) return;
      const f = document.createElement('iframe');
      f.src = wrap.dataset.map;
      f.title = 'Dr.Vlyalko CLINIC на карті';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.setAttribute('allowfullscreen', '');
      wrap.innerHTML = '';
      wrap.appendChild(f);
    };
    $('[data-map-load]', wrap).addEventListener('click', load);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { load(); io.disconnect(); } }, { rootMargin: '300px' });
      io.observe(wrap);
    }
  });

  /* ---------- counters ---------- */
  $$('[data-count]').forEach((el) => {
    const to = +el.dataset.count;
    if (reduced || !('IntersectionObserver' in window)) return;
    el.textContent = '0';
    const io = new IntersectionObserver((en) => {
      if (!en[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => { const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    io.observe(el);
  });

  /* ---------- phone tracking ---------- */
  document.addEventListener('click', (e) => { if (e.target.closest('[data-track="phone"]')) track('phone_click'); });

  /* =========================================================================
     Lead forms
     ========================================================================= */
  const digits = (s) => s.replace(/\D/g, '');
  // UA mask: +38 (0XX) XXX-XX-XX ; foreign numbers (+ not followed by 380) left as typed.
  const formatPhone = (raw) => {
    let d = digits(raw);
    if (raw.trim().startsWith('+') && !d.startsWith('38') && d.length) return '+' + d.slice(0, 15);
    if (d.startsWith('0380')) d = d.slice(1); // digit typed before the prefix
    if (d.startsWith('380')) d = d.slice(2);
    else if (d.startsWith('38')) d = d.slice(2);
    else if (d.startsWith('80')) d = d.slice(1);
    else if (d.length && d[0] !== '0') d = '0' + d;
    if (d.startsWith('00')) d = d.slice(1); // user typed the leading 0 after the "+38 (0" prefix
    d = d.slice(0, 10);
    let out = '+38';
    if (d.length) out += ' (' + d.slice(0, 3);
    if (d.length >= 3) out += ')';
    if (d.length > 3) out += ' ' + d.slice(3, 6);
    if (d.length > 6) out += '-' + d.slice(6, 8);
    if (d.length > 8) out += '-' + d.slice(8, 10);
    return out;
  };
  const phoneValid = (v) => {
    const d = digits(v);
    if (v.trim().startsWith('+') && !d.startsWith('380')) return d.length >= 9 && d.length <= 15;
    return /^380\d{9}$/.test(d);
  };

  const setErr = (input, msg) => {
    const f = input.closest('.field');
    if (!f) return;
    f.classList.toggle('is-invalid', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    const e = $('.field__err', f);
    if (e) e.textContent = msg || '';
  };

  const validate = (form) => {
    let ok = true;
    const name = form.elements.name;
    const phone = form.elements.phone;
    if (name && name.value.trim().length < 2) { setErr(name, 'Вкажіть, будь ласка, ваше ім’я'); ok = false; } else name && setErr(name, '');
    if (phone && !phoneValid(phone.value)) { setErr(phone, 'Перевірте номер: +38 (0XX) XXX-XX-XX'); ok = false; } else phone && setErr(phone, '');
    if (!ok) { const first = $('[aria-invalid="true"]', form); first && first.focus(); }
    return ok;
  };

  const originals = new WeakMap();
  const resetForm = (form) => {
    if (originals.has(form)) { form.innerHTML = originals.get(form); bindForm(form); }
    delete form.dataset.done;
  };

  const success = (form, name) => {
    if (!originals.has(form)) originals.set(form, form.innerHTML);
    form.dataset.done = '1';
    form.innerHTML = `<div class="lead-success" tabindex="-1">
      <div class="lead-success__ico"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg></div>
      <p class="lead-success__t">Дякуємо${name ? ', ' + escapeHtml(name) : ''}!</p>
      <p>Заявку отримано. Адміністратор зателефонує вам найближчим часом, щоб підібрати зручний час візиту.</p>
      <p style="margin-top:12px">Терміново? <a href="tel:${CFG.phone}">${CFG.phoneDisplay}</a></p>
    </div>`;
    $('.lead-success', form).focus();
  };

  const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const fail = (form, data) => {
    const st = $('.lead-form__status', form);
    const body = encodeURIComponent(`Ім’я: ${data.name}\nТелефон: ${data.phone}\nПослуга: ${data.service}\n${data.message ? 'Коментар: ' + data.message + '\n' : ''}Сторінка: ${data.page}`);
    const mail = `mailto:${CFG.fallbackEmail}?subject=${encodeURIComponent('Запис на прийом — ' + data.service)}&body=${body}`;
    if (st) {
      st.className = 'lead-form__status is-error';
      st.innerHTML = `Не вдалося надіслати заявку автоматично. Зателефонуйте нам: <a href="tel:${CFG.phone}">${CFG.phoneDisplay}</a> або <a href="${mail}">надішліть її email-листом</a> — дані вже заповнено.`;
    }
  };

  const bindForm = (form) => {
    $$('input', form).forEach((i) => i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') setErr(i, ''); }));
    $$('input[data-phone]', form).forEach((inp) => {
      inp.addEventListener('focus', () => {
        if (inp.value) return;
        inp.value = '+38 (0';
        const end = () => { try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (_) {} };
        end(); requestAnimationFrame(end); setTimeout(end, 0);
      });
      inp.addEventListener('blur', () => { if (digits(inp.value).length <= 3) inp.value = ''; });
      inp.addEventListener('input', (e) => { if (!(e.inputType && e.inputType.startsWith('delete'))) inp.value = formatPhone(inp.value); });
    });
  };

  $$('[data-lead-form]').forEach((form) => {
    bindForm(form);
    const started = Date.now();
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validate(form)) return;
      const fd = new FormData(form);
      if (fd.get('website')) return; // honeypot
      const data = {
        name: (fd.get('name') || '').toString().trim(),
        phone: (fd.get('phone') || '').toString().trim(),
        service: (fd.get('service') || 'Консультація').toString(),
        message: (fd.get('message') || '').toString().trim(),
        page: location.href,
        title: document.title,
        source: form.closest('[data-book-modal]') ? 'modal' : form.classList.contains('quickbook') ? 'hero' : 'section',
        utm: location.search.replace(/^\?/, ''),
        elapsed: Math.round((Date.now() - started) / 1000),
      };
      const btn = $('button[type="submit"]', form);
      btn.classList.add('is-loading'); btn.disabled = true;
      const st = $('.lead-form__status', form); if (st) { st.textContent = ''; st.className = 'lead-form__status'; }
      try {
        const url = /^https?:/.test(CFG.formEndpoint) ? CFG.formEndpoint : ROOT + (CFG.formEndpoint || 'send.php');
        const ctrl = new AbortController();
        const to = setTimeout(() => ctrl.abort(), 15000);
        const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data), signal: ctrl.signal });
        clearTimeout(to);
        let ok = res.ok;
        try { const j = await res.clone().json(); if (j && j.ok === false) ok = false; } catch (_) { /* non-JSON success is fine */ }
        if (!ok) throw new Error('HTTP ' + res.status);
        track('lead_submit', { service: data.service, source: data.source });
        success(form, data.name);
      } catch (err) {
        track('lead_error', { message: String(err) });
        btn.classList.remove('is-loading'); btn.disabled = false;
        fail(form, data);
      }
    });
  });
})();
