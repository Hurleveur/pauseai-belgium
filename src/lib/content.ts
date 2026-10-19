import type { Component } from 'svelte';
import { sourceLocale, type Locale } from './i18n.js';

type Doc = { default: Component; metadata: Record<string, any> };

// src/content/<locale>/home.md and src/content/<locale>/pages/<slug>.md, compiled by mdsvex.
// The layout matches the Sveltia CMS config in static/admin/config.yml.
const docs = import.meta.glob<Doc>(['/src/content/*/home.md', '/src/content/*/pages/*.md'], {
	eager: true
});

const key = (locale: Locale, slug: string) =>
	slug === 'home' ? `/src/content/${locale}/home.md` : `/src/content/${locale}/pages/${slug}.md`;

/** The page in the requested locale, or the English source marked as a fallback. */
export function getDoc(locale: Locale, slug: string) {
	const own = docs[key(locale, slug)];
	const doc = own ?? docs[key(sourceLocale, slug)];
	if (!doc) return null;
	return { component: doc.default, meta: doc.metadata ?? {}, fallback: !own };
}

/** Slugs of the source-language pages; every locale is built for each of them. */
export const pageSlugs = Object.keys(docs)
	.filter((p) => p.startsWith(`/src/content/${sourceLocale}/pages/`))
	.map((p) => p.split('/').pop()!.replace(/\.md$/, ''));
