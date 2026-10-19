import { error } from '@sveltejs/kit';
import { getDoc, pageSlugs } from '#lib/content.js';
import { locales, type Locale } from '#lib/i18n.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () =>
	locales.flatMap((lang) => pageSlugs.map((slug) => ({ lang, slug })));

export const load: PageLoad = ({ params }) => {
	const doc = getDoc(params.lang as Locale, params.slug);
	if (!doc || params.slug === 'home') error(404, 'Not found');
	return doc;
};
