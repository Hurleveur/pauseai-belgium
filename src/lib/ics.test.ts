// Run: node --test src/lib/ics.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseIcs } from './ics.ts';

const feed = [
	'BEGIN:VCALENDAR',
	'BEGIN:VEVENT',
	'DTSTART:20260921T143000Z',
	'ORGANIZER;CN="Someone":MAILTO:calendar-invite@lu.ma',
	'SUMMARY:PauseAI Demonstration: The Timeline (Brussels)',
	'DESCRIPTION:Get up-to-date information at: https://luma.com/s8bbku99\\n\\nAd',
	' dress:\\nPlace du Luxembourg',
	'LOCATION:Place du Luxembourg\\, 1050 Ixelles\\, Belgium',
	'END:VEVENT',
	'BEGIN:VEVENT',
	'DTSTART:20261025T183000Z',
	'SUMMARY:Online meeting',
	'LOCATION:https://luma.com/event/evt-Rxzn42BnOpjvBRz',
	'END:VEVENT',
	'END:VCALENDAR'
].join('\r\n');

test('parses Luma events', () => {
	assert.deepEqual(parseIcs(feed), [
		{
			title: 'PauseAI Demonstration: The Timeline (Brussels)',
			start: '2026-09-21T14:30:00Z',
			location: 'Place du Luxembourg, 1050 Ixelles, Belgium',
			url: 'https://luma.com/s8bbku99'
		},
		{
			title: 'Online meeting',
			start: '2026-10-25T18:30:00Z',
			location: 'Online',
			url: ''
		}
	]);
});

test('empty or broken feed gives no events', () => {
	assert.deepEqual(parseIcs(''), []);
	assert.deepEqual(parseIcs('<html>rate limited</html>'), []);
});
