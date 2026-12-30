import { calendars, upcomingEvents } from '#lib/events.server.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({
	events: await upcomingEvents(),
	calendars: {
		chapter: calendars.chapter.page,
		global: calendars.global.page,
		aiSafety: calendars.aiSafety.page
	}
});
