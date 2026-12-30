import { getCollection, type CollectionEntry } from 'astro:content';
import type { Language } from '../i18n/ui';

export type Post = CollectionEntry<'posts'>;
export function postSlug(post: Post): string {
  return post.id.replace(/^(es|en)\//, '');
}
export function blogPath(lang: Language): string {
  return lang === 'es' ? '/blog/' : '/en/blog/';
}
export function postPath(lang: Language, slug: string): string {
  return `${blogPath(lang)}${slug}/`;
}
export async function publishedPosts(lang: Language): Promise<Post[]> {
  const posts = await getCollection('posts', (post) => post.id.startsWith(`${lang}/`) && !post.data.draft);
  return posts.sort((a, b) => b.data.date.localeCompare(a.data.date) || a.data.title.localeCompare(b.data.title));
}
export function formatDate(date: string, lang: Language): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-AR' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
}
