import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join, posix } from 'node:path';

const read = (path) => readFile(join('dist', path), 'utf8');
const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : null;
const home = await read('index.html');
const englishHome = await read('en/index.html');
const robots = await read('robots.txt');

if (!origin) {
  assert(!robots.includes('Sitemap:'), 'robots.txt must not reference a placeholder domain');
  assert(!home.includes('rel="canonical"'), 'canonical URL requires SITE_URL');
  assert(!home.includes('<link rel="alternate" hreflang='), 'alternate metadata requires SITE_URL');
  assert(!(await readdir('dist')).some((name) => /^sitemap.*\.xml$/.test(name)), 'sitemap requires SITE_URL');
} else {
  assert(robots.includes(`Sitemap: ${origin}/sitemap-index.xml`));
  const index = await read('sitemap-index.xml');
  const sitemapPaths = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname.slice(1));
  assert(sitemapPaths.length > 0, 'sitemap index must reference a sitemap');
  const urls = new Set();
  for (const path of sitemapPaths) {
    for (const match of (await read(path)).matchAll(/<loc>([^<]+)<\/loc>/g)) urls.add(match[1]);
  }
  async function htmlPages(dir = '') {
    const pages = [];
    for (const entry of await readdir(join('dist', dir), { withFileTypes: true })) {
      // Keep URL paths slash-separated even when the build runs on Windows.
      const path = posix.join(dir, entry.name);
      if (entry.isDirectory()) pages.push(...await htmlPages(path));
      else if (entry.name === 'index.html') pages.push(`${origin}/${path.slice(0, -'index.html'.length)}`);
    }
    return pages;
  }
  assert.deepEqual([...urls].sort(), (await htmlPages()).sort(), 'sitemap must match generated pages');
  assert(![...urls].some((url) => url.includes('/ejemplo/')), 'draft posts must not be indexed');
  for (const html of [home, englishHome]) {
    assert(html.includes(`hreflang="es" href="${origin}/"`));
    assert(html.includes(`hreflang="en" href="${origin}/en/"`));
  }
  for (const slug of ['your-gear', 'your-team-knowledge']) {
    for (const path of [`proyectos/${slug}/index.html`, `en/projects/${slug}/index.html`]) {
      const html = await read(path);
      assert(html.includes(`hreflang="es" href="${origin}/proyectos/${slug}/"`));
      assert(html.includes(`hreflang="en" href="${origin}/en/projects/${slug}/"`));
    }
  }
  const spanishSlugs = await readdir('dist/blog', { withFileTypes: true });
  const englishSlugs = new Set((await readdir('dist/en/blog', { withFileTypes: true })).filter((entry) => entry.isDirectory()).map((entry) => entry.name));
  for (const entry of spanishSlugs) {
    if (!entry.isDirectory() || !englishSlugs.has(entry.name)) continue;
    for (const path of [`blog/${entry.name}/index.html`, `en/blog/${entry.name}/index.html`]) {
      const html = await read(path);
      assert(html.includes(`hreflang="es" href="${origin}/blog/${entry.name}/"`));
      assert(html.includes(`hreflang="en" href="${origin}/en/blog/${entry.name}/"`));
    }
  }
}
console.log(`SEO metadata verified ${origin ? 'with SITE_URL' : 'without SITE_URL'}`);
