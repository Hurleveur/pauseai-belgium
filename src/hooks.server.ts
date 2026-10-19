import type { Handle } from '@sveltejs/kit/hooks';
import { isLocale, sourceLocale } from '#lib/i18n.js';

export const handle: Handle = ({ event, resolve }) => {
	const first = event.url.pathname.split('/')[1];
	const lang = isLocale(first) ? first : sourceLocale;
	return resolve(event, { transformPageChunk: ({ html }) => html.replace('%lang%', lang) });
};
