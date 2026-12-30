export type CalEvent = {
	title: string;
	start: string;
	location: string;
	url: string;
	/** Set only when another group runs the event; null when its name is unknown. */
	organiser?: string | null;
};

const unescape = (s: string) => s.replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1');

// Minimal iCalendar reader for Luma feeds: only the fields the site shows.
export function parseIcs(text: string): CalEvent[] {
	const unfolded = text.replace(/\r?\n[ \t]/g, '');
	return unfolded
		.split('BEGIN:VEVENT')
		.slice(1)
		.map((block) => {
			const field = (name: string) => {
				const m = block.match(new RegExp(`^${name}(?:;[^:\\r\\n]*)?:(.*)$`, 'm'));
				return m ? unescape(m[1].trim()) : '';
			};
			const description = field('DESCRIPTION');
			let location = field('LOCATION');
			const url =
				field('URL') || description.match(/https:\/\/(?:lu\.ma|luma\.com)\/[\w-]+/)?.[0] || '';
			if (/^https?:\/\//.test(location)) location = 'Online';
			return { title: field('SUMMARY'), start: toIso(field('DTSTART')), location, url };
		})
		.filter((e) => e.title && e.start);
}

// 20260921T143000Z -> 2026-09-21T14:30:00Z; all-day 20260921 -> 2026-09-21
function toIso(v: string): string {
	const m = v.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z?))?$/);
	if (!m) return '';
	const [, y, mo, d, h, mi, s, z] = m;
	return h ? `${y}-${mo}-${d}T${h}:${mi}:${s}${z}` : `${y}-${mo}-${d}`;
}
