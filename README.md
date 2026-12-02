# Сайт-портфолио AI-инженера на Astro 7

Портал фрилансера **Максима Овчинникова** (`@maksov4`), собранный на **Astro 7 (`^7.4.13`)**, **Tailwind CSS v4 (`@tailwindcss/vite`)**, **TypeScript** и **Content Layer API** (`src/content.config.ts`, `glob()`, `astro/zod`, `render()`).

## Требования и запуск

Требуется **Node.js 22+** (минимальная версия для Astro 7):

```bash
npm install
npm run dev
```

Сайт откроется по адресу `http://localhost:4321`.

## Сборка для продакшена

```bash
npm run build
# Профилирование времени сборки (Astro 7.4+):
npm run build:timings
npm run preview
```

Статические файлы появятся в папке `dist/`.

## Персонализация

1. **`src/data/site.ts`** — услуги, цены/ставки, стек, FAQ и контакты.
2. **`src/content/cases/*.md`** — Markdown-кейсы (загружаются через `glob()` в `src/content.config.ts` и автоматически создают страницы `/cases/<id>/`).
3. **`astro.config.mjs` и `public/robots.txt`** — укажите реальный домен для генерации `sitemap-index.xml`.
4. **`src/components/ContactForm.astro`** — подключите отправку заявок через Telegram Bot API или Formspree.

## Деплой на GitHub Pages

Проект настроен для публикации как страница организации `https://ai-maksov.github.io/`
(репозиторий `ai-maksov/ai-maksov.github.io`).

1. В организации **ai-maksov** создайте публичный репозиторий **`ai-maksov.github.io`**
   (без README и .gitignore).
2. В репозитории откройте **Settings → Pages** и в поле **Source** выберите **GitHub Actions**.
3. Запушьте код:

   ```bash
   git push -u origin main
   ```

4. После пуша workflow `.github/workflows/deploy.yml` соберёт сайт на Node 24 и опубликует его.
   Прогресс виден во вкладке **Actions**, сайт откроется по адресу `https://ai-maksov.github.io/`.

Все внутренние ссылки используют хелпер `withBase()` из `src/lib/url.ts`, поэтому при смене
домена или размещении в подпапке достаточно задать `site` и `base` в `astro.config.mjs`.

> ⚠️ Репозиторий создан в формате **SHA-256**, поэтому в workflow используется
> `actions/checkout@v7` и выше. Не откатывайте версию checkout — сборка упадёт.
