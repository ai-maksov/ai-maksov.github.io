# Сайт-портфолио для ИТ-фрилансера на Astro

Готовый шаблон статического сайта на базе **Astro 4**, **Tailwind CSS**, **TypeScript** и **Astro Content Collections**.

## Быстрый старт

Требуется Node.js 18.17+ (рекомендуется Node 20 LTS):

```bash
npm install
npm run dev
```

Сайт откроется по адресу `http://localhost:4321`.

## Сборка для продакшена

```bash
npm run build
npm run preview
```

Готовые статические файлы появятся в папке `dist/`. Их можно бесплатно разместить на Vercel, Netlify, Cloudflare Pages или GitHub Pages.

## Персонализация

1. **`src/data/site.ts`** — замените имя, специализацию, контакты (Email, Telegram, GitHub), перечень услуг, ставки и FAQ.
2. **`src/content/cases/*.md`** — замените шаблонные кейсы на ваши реальные проекты (для каждого файла автоматически создаётся отдельная страница `/cases/<slug>/`).
3. **`astro.config.mjs` и `public/robots.txt`** — укажите ваш реальный домен для генерации `sitemap-index.xml`.
4. **`src/components/ContactForm.astro`** — подключите отправку формы через Formspree, Web3Forms, Telegram Bot API или собственный серверный endpoint.

## Деплой на GitHub Pages

Проект настроен для публикации как страница организации `https://ai-maksov.github.io/`
(репозиторий `ai-maksov/ai-maksov.github.io`).

1. Создайте в организации **ai-maksov** публичный репозиторий **`ai-maksov.github.io`**
   (без README и .gitignore).
2. В репозитории откройте **Settings → Pages** и в поле **Source** выберите **GitHub Actions**.
3. Запушьте код:

   ```bash
   git push -u origin main
   ```

4. После пуша workflow `.github/workflows/deploy.yml` соберёт сайт и опубликует его.
   Прогресс виден во вкладке **Actions**, сайт откроется по адресу `https://ai-maksov.github.io/`.

Если репозиторий будет называться иначе (обычная проектная страница), измените в
`astro.config.mjs`:

```js
site: 'https://ai-maksov.github.io',
base: '/имя-репозитория/',
```

Все внутренние ссылки используют хелпер `withBase()` из `src/lib/url.ts`,
поэтому base-путь подхватывается автоматически — workflow менять не нужно.
