import { error } from '@sveltejs/kit';
import { getDoc } from '#lib/content.js';
import type { Locale } from '#lib/i18n.js';
import type { PageLoad } from './$types';

export type Resource = {
	title: string;
	type: 'video' | 'reading';
	url: string;
	youtube_id?: string;
	by: string;
	date: string;
	why: string;
};
export type Photo = { image: string; alt: string; caption: string };
export type Point = { title: string; body: string; link_label?: string; link_href?: string };

export type Home = {
	title: string;
	description: string;
	hero: { heading: string; lead: string; image: string; cta_label: string; cta_href: string };
	news?: {
		heading: string;
		body: string;
		image: string;
		video?: string;
		captions?: string;
		alt: string;
		credit: string;
		links: { label: string; href: string }[];
	};
	points: Point[];
	resources: Resource[];
	gallery: Photo[];
	thoughts: {
		heading: string;
		voices: { name: string; image: string; quote: string }[];
		link_label: string;
		link_href: string;
	};
	join: {
		heading: string;
		body: string;
		cta_label: string;
		cta_href: string;
		link_label?: string;
		link_href?: string;
	};
};

export const load: PageLoad = ({ params, data }) => {
	const doc = getDoc(params.lang as Locale, 'home');
	if (!doc) error(500, 'src/content/en/home.md is missing');
	return { ...data, home: doc.meta as Home, fallback: doc.fallback };
};
