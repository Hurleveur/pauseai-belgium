import { parseIcs, type CalEvent } from './ics.ts';

export const calendars = {
	chapter: { page: 'https://luma.com/PauseAI.be', id: 'cal-UGDktH7dp8kRqiv' },
	global: { page: 'https://lu.ma/PauseAI', id: 'cal-E1qhLPs5IvlQr8S' },
	aiSafety: { page: 'https://aisafetyevents.com' }
};

// The global calendar lists every chapter worldwide; keep only events held in Belgium.
const inBelgium =
	/\b(belgi\w*|brussel\w*|bruxelles|antwerp\w*|gent|ghent|leuven|louvain|li[eè]ge|namur|mons|bruges|brugge)\b/i;

const feed = (id: string) =>
	fetch(`https://api.lu.ma/ics/get?entity=calendar&id=${id}`).then((r) => {
		if (!r.ok) throw new Error(`Luma ${id}: HTTP ${r.status}`);
		return r.text().then((ics) => {
			// A 200 without events left the live page empty once (2026-12-11) with nothing in the log.
			if (!ics.includes('BEGIN:VEVENT'))
				console.warn(`[events] Luma ${id}: no events in ${ics.length} bytes: ${ics.slice(0, 120)}`);
			return ics;
		});
	});

type Listed = {
	title: string;
	status: string;
	startDate: string;
	startsAt: string | null;
	city: string | null;
	country: string | null;
	applyBy: string | null;
	organizer: string | null;
	url: string;
};

/** Events from the aisafetyevents.com API that a visitor can still attend. */
export function parseListed(json: { events: Listed[] }, now: Date): CalEvent[] {
	const today = now.toISOString().slice(0, 10);
	return json.events
		.filter(
			(e) =>
				e.status !== 'cancelled' && (!e.applyBy || e.applyBy >= today) && /^https?:\/\//.test(e.url)
		)
		.map((e) => ({
			title: e.title,
			start: e.startsAt ?? e.startDate,
			location: [e.city, e.country].filter(Boolean).join(', '),
			url: e.url,
			...(!/pause\s?ai/i.test(e.organizer ?? '') && { organiser: e.organizer })
		}));
}

const titleKey = (e: CalEvent) =>
	e.title
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, ' ')
		.trim();
const urlKey = (e: CalEvent) =>
	e.url
		.replace(/^https?:\/\/(www\.)?/, '')
		.replace(/^lu\.ma\//, 'luma.com/')
		.replace(/[?#].*$/, '')
		.replace(/\/$/, '');

// aisafetyevents.com reads our Luma calendars too. Our own entry wins: its date is the current one.
export function notOnLuma(events: CalEvent[], luma: CalEvent[]): CalEvent[] {
	const titles = new Set(luma.map(titleKey));
	const urls = new Set(luma.map(urlKey).filter(Boolean));
	return events.filter((e) => !titles.has(titleKey(e)) && !urls.has(urlKey(e)));
}

const listedInBelgium = (now: Date) =>
	fetch(`${calendars.aiSafety.page}/api/v1/events?country=Belgium`, {
		signal: AbortSignal.timeout(15_000)
	}).then(async (r) => {
		if (!r.ok) throw new Error(`aisafetyevents.com: HTTP ${r.status}`);
		return parseListed(await r.json(), now);
	});

// An outage must not block a deploy, nor hide the other source's events.
const orNone = (events: Promise<CalEvent[]>) =>
	events.catch((err) => {
		console.warn(`[events] ${err}`);
		return [];
	});

// One row per title, so a weekly call does not fill the list; its row links to the next occurrence.
// Also drops an event listed on both calendars.
export function pickUpcoming(events: CalEvent[], now: Date): CalEvent[] {
	const seen = new Set<string>();
	return events
		.filter((e) => new Date(e.start) >= now)
		.sort((a, b) => a.start.localeCompare(b.start))
		.filter((e) => !seen.has(e.title) && seen.add(e.title))
		.slice(0, 6);
}

let cached: Promise<CalEvent[]> | undefined;

// Fetched once per build. Luma sends no CORS headers, so this cannot run in the browser;
// a daily rebuild (.github/workflows/ftp-deploy.yml) keeps the list fresh.
export function upcomingEvents(now = new Date()): Promise<CalEvent[]> {
	if (cached) return cached;
	const luma = Promise.all([feed(calendars.chapter.id), feed(calendars.global.id)]).then(
		([chapter, global]) => [
			...parseIcs(chapter),
			...parseIcs(global).filter((e) => inBelgium.test(`${e.location} ${e.title}`))
		]
	);
	cached = Promise.all([orNone(luma), orNone(listedInBelgium(now))]).then(([ours, listed]) =>
		pickUpcoming([...ours, ...notOnLuma(listed, ours)], now)
	);
	return cached;
}
