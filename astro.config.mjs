// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Сайт публикуется как страница организации GitHub Pages:
// https://ai-maksov.github.io/ (репозиторий ai-maksov/ai-maksov.github.io)
export default defineConfig({
  site: 'https://ai-maksov.github.io',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  compressHTML: true,
});
