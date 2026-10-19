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
		nav_about: 'About us',
		nav_problem: 'The problem',
		nav_proposal: 'Our proposal',
		nav_meps: 'Your MEPs',
		nav_join: 'Join us',
		skip: 'Skip to content',
		theme: 'Switch between light and dark mode',
		resources: 'Watch and read',
		gallery: 'PauseAI Belgium in pictures',
		watch: 'Watch on YouTube',
		read: 'Read',
		untranslated: 'This page is not translated yet. You are reading the English version.',
		machine_translated: 'This page was translated automatically and has not been reviewed yet.',
		footer:
			'PauseAI Belgium is the Belgian chapter of PauseAI, an international grassroots movement.',
		events: 'Upcoming events',
		events_empty: 'No event is scheduled yet. Follow our calendar to hear about the next one.',
		cal_chapter: 'PauseAI Belgium calendar',
		cal_global: 'PauseAI worldwide calendar',
		event_details: 'Details and registration'
	},
	nl: {
		nav_about: 'Over ons',
		nav_problem: 'Het probleem',
		nav_proposal: 'Ons voorstel',
		nav_meps: 'Europarlement',
		nav_join: 'Doe mee',
		skip: 'Naar de inhoud',
		theme: 'Wissel tussen licht en donker thema',
		resources: 'Kijken en lezen',
		gallery: 'PauseAI België in beeld',
		watch: 'Bekijk op YouTube',
		read: 'Lezen',
		untranslated: 'Deze pagina is nog niet vertaald. U leest de Engelse versie.',
		machine_translated: 'Deze pagina is automatisch vertaald en nog niet nagelezen.',
		footer:
			'PauseAI België is de Belgische afdeling van PauseAI, een internationale burgerbeweging.',
		events: 'Komende activiteiten',
		events_empty:
			'Er staat nog niets gepland. Volg onze kalender om de volgende activiteit niet te missen.',
		cal_chapter: 'Kalender van PauseAI België',
		cal_global: 'Wereldwijde kalender van PauseAI',
		event_details: 'Details en inschrijving'
	},
	fr: {
		nav_about: 'À propos',
		nav_problem: 'Le problème',
		nav_proposal: 'Notre proposition',
		nav_meps: 'Eurodéputés',
		nav_join: 'Nous rejoindre',
		skip: 'Aller au contenu',
		theme: 'Basculer entre mode clair et mode sombre',
		resources: 'À voir et à lire',
		gallery: 'PauseAI Belgique en images',
		watch: 'Voir sur YouTube',
		read: 'Lire',
		untranslated: 'Cette page n’est pas encore traduite. Vous lisez la version anglaise.',
		machine_translated: 'Cette page a été traduite automatiquement et n’a pas encore été relue.',
		footer: 'PauseAI Belgique est la branche belge de PauseAI, un mouvement citoyen international.',
		events: 'Prochains événements',
		events_empty:
			'Aucun événement n’est encore prévu. Suivez notre calendrier pour être prévenu du prochain.',
		cal_chapter: 'Calendrier de PauseAI Belgique',
		cal_global: 'Calendrier mondial de PauseAI',
		event_details: 'Détails et inscription'
	}
} satisfies Record<Locale, Record<string, string>>;

export type UiKey = keyof (typeof ui)['en'];
export const t = (locale: Locale, key: UiKey) => ui[locale][key];
export const isLocale = (s: string): s is Locale => (locales as readonly string[]).includes(s);
