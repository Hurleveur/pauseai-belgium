// Run: node --test src/lib/events.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { notOnLuma, parseListed, pickUpcoming } from './events.server.ts';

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

// Shaped like https://aisafetyevents.com/api/v1/events?country=Belgium, 2026-12-30.
const listed = (over: object) => ({
	title: 'Technical Innovations for AI Policy (TIAP) Brussels Conference 2027',
	status: 'scheduled',
	startDate: '2027-02-04',
	startsAt: null,
	city: 'Brussels',
	country: 'Belgium',
	applyBy: '2027-01-21',
	organizer: 'FAR.AI',
	url: 'https://www.far.ai/events/tiap-brussels-2027',
	...over
});
const now = new Date('2026-12-30T10:00:00Z');

test('aisafetyevents.com: exact start when known, else the day', () => {
	const events = [listed({}), listed({ startsAt: '2027-02-04T08:00:00Z', city: null })];
	assert.deepEqual(parseListed({ events }, now), [
		{
			title: 'Technical Innovations for AI Policy (TIAP) Brussels Conference 2027',
			start: '2027-02-04',
			location: 'Brussels, Belgium',
			url: 'https://www.far.ai/events/tiap-brussels-2027',
			organiser: 'FAR.AI'
		},
		{
			title: 'Technical Innovations for AI Policy (TIAP) Brussels Conference 2027',
			start: '2027-02-04T08:00:00Z',
			location: 'Belgium',
			url: 'https://www.far.ai/events/tiap-brussels-2027',
			organiser: 'FAR.AI'
		}
	]);
});

test('aisafetyevents.com: only events by other groups carry an organiser', () => {
	const events = ['PauseAI Belgium', null, 'WISE Brussels'].map((organizer) =>
		listed({ organizer })
	);
	assert.deepEqual(
		parseListed({ events }, now).map((e) => e.organiser),
		[undefined, null, 'WISE Brussels']
	);
});

test('aisafetyevents.com: leaves out cancelled, closed and unsafe entries', () => {
	const events = [
		listed({ status: 'cancelled' }),
		listed({ applyBy: '2026-12-06' }),
		listed({ url: 'javascript:alert(1)' })
	];
	assert.deepEqual(parseListed({ events }, now), []);
	assert.equal(parseListed({ events: [listed({ applyBy: '2026-12-30' })] }, now).length, 1);
});

test('an event already on Luma is not listed twice, even with another date or title', () => {
	const event = (title: string, url: string, start = '2027-01-10') => ({
		title,
		start,
		location: 'Brussels, Belgium',
		url
	});
	const luma = [event('AI Demonstration (Brussels)', 'https://lu.ma/demo?utm=x', '2027-01-11')];
	const other = event('Another event', 'https://luma.com/other');
	assert.deepEqual(
		notOnLuma(
			[
				event('ai demonstration – Brussels', 'https://example.org/demo'),
				event('Renamed demonstration', 'https://luma.com/demo/'),
				other
			],
			luma
		),
		[other]
	);
	// Luma entries without a link must not match each other's empty address.
	assert.equal(notOnLuma([event('A', '')], [event('B', '')]).length, 1);
});
