# Dr.Vlyalko CLINIC — сайт

Новий сайт клініки: статичний багатосторінковий сайт без фреймворків. Він працює на будь-якому хостингу: звичайний хостинг з PHP, Netlify, Vercel, GitHub Pages або Cloudflare Pages.

## Структура

```
src/                  вихідні файли (редагувати тут)
  data/               контент: site.mjs (контакти, навігація), services.mjs (послуги, ціни, FAQ),
                      reviews.json (відгуки Google), posts.json (публікації), legal/ (політика, оферта)
  templates/          HTML-шаблони сторінок (JS template literals)
  assets/             CSS, JS, шрифти Montserrat, оптимізовані зображення (WebP) і відео (MP4)
  root/send.php       обробник заявок (копіюється в корінь)
scripts/build.mjs     збірка: генерує сторінки в корінь репозиторію
scripts/images.py     конвертація фото в адаптивні WebP: python3 scripts/images.py <вихідні_фото> src/assets/img (потрібен Pillow)
index.html, posluhy/, tsiny/, …   готовий згенерований сайт (не редагувати вручну)
```

## Збірка та перегляд

Потрібен Node.js 18 або новіший; залежностей немає.

```bash
node scripts/build.mjs
```

```bash
python3 -m http.server 8080
```

Потім відкрийте http://localhost:8080/.

## Заявки

Усі форми відправляють JSON (`name`, `phone`, `service`, `message`, `page`) методом POST на адресу `formEndpoint` з файлу `src/assets/js/config.js`. За замовчуванням це `send.php` у корені сайту.

- **Хостинг з PHP:** `send.php` надсилає лист на office@dr.vlyalko-clinic.com. Додатково можна ввімкнути Telegram: заповніть `TELEGRAM_TOKEN` і `TELEGRAM_CHAT` у `src/root/send.php`.
- **Хостинг без PHP:** вкажіть у `formEndpoint` вебхук CRM, Make/Zapier або Formspree, тобто будь-яку адресу, що приймає JSON і відповідає статусом 2xx.
- Якщо відправка не вдалася, форма показує телефон і посилання на лист із уже заповненими даними. Так заявка не губиться.
- Аналітика: у `config.js` можна вказати `gtmId` (Google Tag Manager). Події потрапляють у `dataLayer`: `lead_submit`, `lead_error`, `phone_click`, `booking_open`, `video_play`.

## SEO

- Канонічні адреси: `https://dr.vlyalko-clinic.com/…`. Також генеруються `sitemap.xml` і `robots.txt`.
- Розмітка JSON-LD: Dentist, BreadcrumbList, FAQPage, MedicalProcedure, BlogPosting.
- `redirects.txt` — карта 301-редиректів зі старих адрес WordPress на нові. Її треба перенести в `.htaccess`, Nginx або `_redirects` хостингу, щоб не втратити позиції в пошуку.

## Що варто уточнити в клініці

- Години роботи: на старому сайті їх не було, тому поле `site.hours` у `src/data/site.mjs` порожнє.
- Ціни: на старому сайті суми відрізнялися між сторінками. Тут використано значення з попапів головної сторінки, їх варто звірити.
- Російська версія сайту поки не перенесена.
