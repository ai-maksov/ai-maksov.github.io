/**
 * Формирует внутреннюю ссылку с учётом base-пути сайта.
 * При размещении на https://ai-maksov.github.io/ base = '/',
 * при размещении в подпапке (например, /astro-it-freelancer/) — '/astro-it-freelancer/'.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}
