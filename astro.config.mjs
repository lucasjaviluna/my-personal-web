import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const siteUrl = process.env.SITE_URL;
if (siteUrl) {
  const url = new URL(siteUrl);
  if (!['http:', 'https:'].includes(url.protocol) || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error('SITE_URL must be an absolute HTTP(S) origin, e.g. https://example.com');
  }
}

export default defineConfig({
  site: siteUrl || undefined,
  integrations: [react(), ...(siteUrl ? [sitemap()] : [])],
  vite: { plugins: [tailwindcss()] },
  i18n: { defaultLocale: 'es', locales: ['es', 'en'], routing: { prefixDefaultLocale: false } },
});
