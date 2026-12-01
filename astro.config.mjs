import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// Сайт публикуется как пользовательская/организационная страница GitHub Pages:
// https://ai-maksov.github.io/ (репозиторий ai-maksov/ai-maksov.github.io)
export default defineConfig({
  site: 'https://ai-maksov.github.io',
  integrations: [tailwind(), sitemap()],
  compressHTML: true,
});
