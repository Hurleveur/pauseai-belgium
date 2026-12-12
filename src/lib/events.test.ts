// Run: node --test src/lib/events.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickUpcoming } from './events.server.ts';

const weekly = (start: string, slug: string) => ({
	title: 'Weekly pauseAI Belgium online',
	start,
	location: 'online zoom call',
	url: `https://luma.com/${slug}`
});

test('a recurring event shows once, linking to its next occurrence', () => {
	const events = [
		weekly('2026-12-07T17:00:00Z', 'past'),
		weekly('2026-12-21T17:00:00Z', 'xmols5o7'),
		weekly('2026-12-14T17:00:00Z', 'owj9ljnk'),
		{
			title: 'Demonstration',
			start: '2027-01-10T13:00:00Z',
			location: 'Brussels',
			url: 'https://luma.com/demo'
		},
		weekly('2026-12-28T17:00:00Z', 'bd3zhty2')
	];
	assert.deepEqual(
		pickUpcoming(events, new Date('2026-12-12T10:00:00Z')).map((e) => e.url),
		['https://luma.com/owj9ljnk', 'https://luma.com/demo']
	);
});
