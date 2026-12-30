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
		nav_representatives: 'Politicians',
		nav_join: 'Join us',
		skip: 'Skip to content',
		theme: 'Switch between light and dark mode',
		resources: 'Watch and read',
		gallery: 'PauseAI Belgium in pictures',
		watch: 'Watch on YouTube',
		read: 'Read',
		previous: 'Previous',
		next: 'Next',
		untranslated: 'This page is not translated yet. You are reading the English version.',
		footer:
			'PauseAI Belgium is the Belgian chapter of PauseAI, an international grassroots movement.',
		events: 'Upcoming events',
		event_online: 'Online',
		events_empty: 'No event is scheduled yet. Follow our calendar to hear about the next one.',
		cal_chapter: 'Belgian events',
		cal_global: 'Global events',
		cal_ai_safety: 'All AI safety events worldwide',
		event_by: 'Organised by',
		events_submit: 'Organising an AI event in Belgium?',
		events_submit_link: 'Submit it to our calendar',
		email_subject: 'Subject',
		email_open: 'Open in your email app',
		email_copy: 'Copy the text',
		email_copied: 'Copied',
		email_reroll: 'Show another version',
		toc: 'On this page',
		email_audience: 'Who are you writing to?'
	},
	nl: {
		nav_about: 'Over ons',
		nav_problem: 'Het probleem',
		nav_proposal: 'Ons voorstel',
		nav_representatives: 'Politici',
		nav_join: 'Doe mee',
		skip: 'Naar de inhoud',
		theme: 'Wissel tussen licht en donker thema',
		resources: 'Kijken en lezen',
		gallery: 'PauseAI België in beeld',
		watch: 'Bekijk op YouTube',
		read: 'Lezen',
		previous: 'Vorige',
		next: 'Volgende',
		untranslated: 'Deze pagina is nog niet vertaald. U leest de Engelse versie.',
		footer:
			'PauseAI België is de Belgische afdeling van PauseAI, een internationale burgerbeweging.',
		events: 'Komende activiteiten',
		event_online: 'Online',
		events_empty:
			'Er staat nog niets gepland. Volg onze kalender om de volgende activiteit niet te missen.',
		cal_chapter: 'In België',
		cal_global: 'Wereldwijd',
		cal_ai_safety: 'Alle AI-veiligheidsevenementen wereldwijd',
		event_by: 'Georganiseerd door',
		events_submit: 'Organiseert u een AI-evenement in België?',
		events_submit_link: 'Zet het op onze kalender',
		email_subject: 'Onderwerp',
		email_open: 'Open in uw e-mailprogramma',
		email_copy: 'Kopieer de tekst',
		email_copied: 'Gekopieerd',
		email_reroll: 'Toon een andere versie',
		toc: 'Op deze pagina',
		email_audience: 'Aan wie schrijft u?'
	},
	fr: {
		nav_about: 'À propos',
		nav_problem: 'Le problème',
		nav_proposal: 'Notre proposition',
		nav_representatives: 'Vos élus',
		nav_join: 'Nous rejoindre',
		skip: 'Aller au contenu',
		theme: 'Basculer entre mode clair et mode sombre',
		resources: 'À voir et à lire',
		gallery: 'PauseAI Belgique en images',
		watch: 'Voir sur YouTube',
		read: 'Lire',
		previous: 'Précédent',
		next: 'Suivant',
		untranslated: 'Cette page n’est pas encore traduite. Vous lisez la version anglaise.',
		footer: 'PauseAI Belgique est la branche belge de PauseAI, un mouvement citoyen international.',
		events: 'Prochains événements',
		event_online: 'En ligne',
		events_empty:
			'Aucun événement n’est encore prévu. Suivez notre calendrier pour être prévenu du prochain.',
		cal_chapter: 'En Belgique',
		cal_global: 'Dans le monde',
		cal_ai_safety: 'Tous les événements sur la sécurité de l’IA dans le monde',
		event_by: 'Organisé par',
		events_submit: 'Vous organisez un événement sur l’IA en Belgique ?',
		events_submit_link: 'Proposez-le dans notre calendrier',
		email_subject: 'Objet',
		email_open: 'Ouvrir dans votre messagerie',
		email_copy: 'Copier le texte',
		email_copied: 'Copié',
		email_reroll: 'Afficher une autre version',
		toc: 'Sur cette page',
		email_audience: 'À qui écrivez-vous ?'
	}
} satisfies Record<Locale, Record<string, string>>;

export type UiKey = keyof (typeof ui)['en'];
export const t = (locale: Locale, key: UiKey) => ui[locale][key];
export const isLocale = (s: string): s is Locale => (locales as readonly string[]).includes(s);
