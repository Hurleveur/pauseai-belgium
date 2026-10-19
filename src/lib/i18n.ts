export const locales = ['en', 'nl', 'fr'] as const;
export type Locale = (typeof locales)[number];
export const sourceLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
	en: 'English',
	nl: 'Nederlands',
	fr: 'Français'
};

// Interface strings only; page content lives in src/content/<locale>/.
const ui = {
	en: {
		nav_problem: 'The problem',
		nav_proposal: 'Our proposal',
		nav_thoughts: 'Why I joined',
		nav_join: 'Join us',
		skip: 'Skip to content',
		resources: 'Watch and read',
		gallery: 'PauseAI Belgium in pictures',
		watch: 'Watch on YouTube',
		read: 'Read',
		untranslated: 'This page is not translated yet. You are reading the English version.',
		footer:
			'PauseAI Belgium is the Belgian chapter of PauseAI, an international grassroots movement.'
	},
	nl: {
		nav_problem: 'Het probleem',
		nav_proposal: 'Ons voorstel',
		nav_thoughts: 'Waarom ik meedoe',
		nav_join: 'Doe mee',
		skip: 'Naar de inhoud',
		resources: 'Kijken en lezen',
		gallery: 'PauseAI België in beeld',
		watch: 'Bekijk op YouTube',
		read: 'Lezen',
		untranslated: 'Deze pagina is nog niet vertaald. U leest de Engelse versie.',
		footer:
			'PauseAI België is de Belgische afdeling van PauseAI, een internationale burgerbeweging.'
	},
	fr: {
		nav_problem: 'Le problème',
		nav_proposal: 'Notre proposition',
		nav_thoughts: 'Pourquoi je m’engage',
		nav_join: 'Nous rejoindre',
		skip: 'Aller au contenu',
		resources: 'À voir et à lire',
		gallery: 'PauseAI Belgique en images',
		watch: 'Voir sur YouTube',
		read: 'Lire',
		untranslated: 'Cette page n’est pas encore traduite. Vous lisez la version anglaise.',
		footer: 'PauseAI Belgique est la branche belge de PauseAI, un mouvement citoyen international.'
	}
} satisfies Record<Locale, Record<string, string>>;

export type UiKey = keyof (typeof ui)['en'];
export const t = (locale: Locale, key: UiKey) => ui[locale][key];
export const isLocale = (s: string): s is Locale => (locales as readonly string[]).includes(s);
