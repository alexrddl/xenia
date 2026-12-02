# Ксения Шлепотина — портфолио

Одностраничный сайт-портфолио в fashion-editorial стилистике: AI-кампании, съёмки, рилсы и визуалы для брендов.

**Сайт:** [alexrddl.github.io/xenia](https://alexrddl.github.io/xenia/)
**Репозиторий:** [github.com/alexrddl/xenia](https://github.com/alexrddl/xenia)

**Стек:** чистый HTML, CSS и JavaScript. Без сборки, фреймворков и зависимостей — сайт готов к GitHub Pages как есть.

---

## Что внутри

```
index.html                 — вся страница и тексты
assets/
  css/style.css            — стили, адаптив, анимации
  js/main.js               — меню, появление блоков, лайтбокс, видео
  img/
    portrait-hero.jpg      — портрет для первого экрана (4:5)
    portrait-about.jpg     — портрет для блока «Обо мне» (4:5)
    og.jpg                 — превью для соцсетей (1200×630)
    favicon.svg            — иконка сайта
    work/                  — 31 работа по проектам
  video/                   — 10 сжатых рилсов + постеры
```

- Размер проекта: около 29 МБ (из них видео — около 22 МБ).
- Все изображения и видео сжаты под веб; видео подгружается только по клику.
- Шрифты: Cormorant Garamond + Inter Tight (Google Fonts).

---

## Локальный просмотр

Самый простой способ — открыть `index.html` двойным щелчком. Видео и шрифты при этом работают.

Если нужен локальный сервер (например, для проверки на телефоне по Wi-Fi):

```bash
# Python 3
python -m http.server 8000

# или Node.js
npx serve .
```

Затем откройте `http://localhost:8000`.

---

## Публикация на GitHub Pages

Репозиторий уже создан: [alexrddl/xenia](https://github.com/alexrddl/xenia).
Сайт опубликован: **https://alexrddl.github.io/xenia/** (Pages → ветка `main`, папка `/ (root)`).

### 1. Загрузить файлы

Локальный git-репозиторий уже готов (ветка `main`). В папке проекта выполните:

```bash
cd C:\Users\ASUS\portfolio
git remote add origin https://github.com/alexrddl/xenia.git
git push -u origin main
```

Если remote уже добавлен, вместо `git remote add` выполните:

```bash
git remote set-url origin https://github.com/alexrddl/xenia.git
git push -u origin main
```

При первом push GitHub попросит авторизацию.

Можно и без терминала: в пустом репозитории на GitHub нажмите **Add file → Upload files** и загрузите **содержимое** папки (`index.html`, `assets/`, `README.md`, `.gitignore`, `robots.txt`, `.nojekyll`), а не саму папку.

### 2. Включить Pages

1. Откройте репозиторий → **Settings** → **Pages**.
2. **Source:** Deploy from a branch.
3. **Branch:** `main`, папка `/ (root)`.
4. Нажмите **Save**.
5. Подождите 1–3 минуты и обновите страницу — появится ссылка на сайт.

### 3. Проверить

- Сайт: https://alexrddl.github.io/xenia/
- OG-картинка для соцсетей уже прописана абсолютной ссылкой.
- При желании подключите свой домен: **Settings → Pages → Custom domain**.

Все пути в проекте относительные, поэтому сайт корректно работает и в подпапке `/xenia/`.

---

## Как редактировать

### Тексты

Все тексты находятся в `index.html`. Ищите секции по комментариям:

- `<!-- HERO -->` — первый экран;
- `<!-- ABOUT -->` — обо мне, факты, цифры;
- `<!-- WORK -->` — проекты (ELEGANZZA, LABBRA, IGOR YORK, GIFT CARDS, BRAND VISUALS, PERSONAL);
- `<!-- REELS -->` — видео;
- `<!-- SKILLS -->` — компетенции;
- `<!-- EXPERIENCE -->` — опыт и образование;
- `<!-- CONTACT -->` — контакты.

### Фотографии

Замените файл в `assets/img/work/` с тем же именем — вёрстка не сломается.
Рекомендации: JPEG, качество 80–85, длинная сторона 1200–1600 px.

Портреты:
- `assets/img/portrait-hero.jpg` — 4:5, до 1200 px по ширине;
- `assets/img/portrait-about.jpg` — 4:5, до 1200 px по ширине.

### Видео

Видео лежат в `assets/video/`, постеры — рядом, с тем же именем `.jpg`.
Чтобы заменить рилс: положите новый MP4 (H.264, 720×1280, без альфа-канала) и постер, сохранив имена.
В `index.html` видео подключаются атрибутами `data-video` и `data-poster` у кнопок `.reel`.

### Telegram

Ссылка уже добавлена: [@ksushkahelp](https://t.me/ksushkahelp).
Она есть в контактах и в мобильном меню. Чтобы изменить — найдите `t.me/ksushkahelp` в `index.html` (два места) и замените на новую ссылку.

---

## Проверено

- Lighthouse (локально): **Accessibility 100 / Best Practices 100 / SEO 100**.
- На GitHub Pages SEO-аудит может показывать 83: проверка ищет `robots.txt` в корне домена `alexrddl.github.io`, а сайт живёт в `/xenia/`. Это ограничение project pages, на индексацию страницы оно не влияет. Для SEO 100 на живом сайте нужен пользовательский сайт `alexrddl.github.io` или свой домен.
- Адаптив: 390 px, 768 px, 1000 px, 1440 px.
- Работают: мобильное меню, лайтбокс с клавиатурой и свайпами, видео-модалка, горизонтальные ленты на телефоне.
- Все 55 локальных ссылок на ассеты проверены — битых нет.
- Поддержка `prefers-reduced-motion` и клавиатурной навигации.

---

## Контакты

- **Email:** shlepotina05@mail.ru
- **Telegram:** [@ksushkahelp](https://t.me/ksushkahelp)
- **Instagram:** [@stylebyxenia](https://www.instagram.com/stylebyxenia/)

Телефон на сайте не публикуется — связь через Telegram, email или Instagram.

© 2026 Ксения Шлепотина. Все работы и изображения принадлежат автору.
