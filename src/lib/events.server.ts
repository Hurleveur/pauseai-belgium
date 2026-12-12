import { parseIcs, type CalEvent } from './ics.ts';

export const calendars = {
	chapter: { page: 'https://luma.com/PauseAI.be', id: 'cal-UGDktH7dp8kRqiv' },
	global: { page: 'https://lu.ma/PauseAI', id: 'cal-E1qhLPs5IvlQr8S' }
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

let cached: Promise<CalEvent[]> | undefined;

// Fetched once per build. Luma sends no CORS headers, so this cannot run in the browser;
// a daily rebuild (.github/workflows/ftp-deploy.yml) keeps the list fresh.
export function upcomingEvents(now = new Date()): Promise<CalEvent[]> {
	cached ??= Promise.all([feed(calendars.chapter.id), feed(calendars.global.id)])
		.then(([chapter, global]) => {
			const all = [
				...parseIcs(chapter),
				...parseIcs(global).filter((e) => inBelgium.test(`${e.location} ${e.title}`))
			];
			const seen = new Set<string>();
			return all
				.filter((e) => new Date(e.start) >= now)
				.filter((e) => !seen.has(e.title + e.start) && seen.add(e.title + e.start))
				.sort((a, b) => a.start.localeCompare(b.start))
				.slice(0, 6);
		})
		.catch((err) => {
			// A Luma outage must not block a deploy; the page then shows the calendar links only.
			console.warn(`[events] ${err}`);
			return [];
		});
	return cached;
}
