// Run: node --test src/lib/email.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parse } from 'yaml';
import { draft, mailto, type EmailData } from './email.ts';

const v = (...bodies: string[]) => bodies.map((body) => ({ body }));
const email: EmailData = {
	slots: [
		{ key: 'greeting', variants: v('Dear X,', 'Hello X,') },
		{ key: 'ask' },
		{ key: 'end', variants: v('Bye', 'Cheers', 'Thanks') }
	],
	audiences: [
		{
			id: 'mep',
			label: 'MEP',
			subjects: v('A', 'B'),
			slots: [{ key: 'ask', variants: v('EU ask', 'EU ask 2') }]
		},
		{
			id: 'regional',
			label: 'Regional',
			subjects: v('C'),
			slots: [{ key: 'ask', variants: v('Region ask') }]
		}
	]
};

test('picks the first variant of each slot without a random source', () => {
	assert.deepEqual(draft(email, 'mep'), {
		subject: 'A',
		paragraphs: ['Dear X,', 'EU ask', 'Bye']
	});
});

test('picks one variant per slot from the random source, and uses the audience own slots', () => {
	const rolls = [0.99, 0.6, 0.99, 0.9];
	const d = draft(email, 'mep', () => rolls.shift()!);
	assert.deepEqual(d, { subject: 'B', paragraphs: ['Hello X,', 'EU ask 2', 'Thanks'] });
	assert.equal(draft(email, 'regional').paragraphs[1], 'Region ask');
});

test('an unknown audience falls back to the first one; a slot nobody fills is an error', () => {
	assert.equal(draft(email, 'nope').paragraphs[1], 'EU ask');
	assert.throws(
		() => draft({ ...email, audiences: [{ ...email.audiences[0], slots: [] }] }, 'mep'),
		/ask/
	);
});

test('builds a mailto URL with the subject and the paragraphs encoded', () => {
	const url = mailto({ subject: 'Hi & bye', paragraphs: ['One', 'Two [x]\r\nThree'] });
	assert.equal(url, 'mailto:?subject=Hi%20%26%20bye&body=One%0D%0A%0D%0ATwo%20%5Bx%5D%0D%0AThree');
});

test('every variant of the real page keeps its placeholders, and every audience can be drafted', async () => {
	const src = await readFile('src/content/en/pages/representatives.md', 'utf8');
	const real = parse(src.split('---')[1]).email as EmailData;
	for (const a of real.audiences) {
		for (let i = 0; i < 50; i++) {
			const d = draft(real, a.id, Math.random);
			const text = d.paragraphs.join('\n');
			for (const placeholder of [
				'[name of the representative]',
				'[your name]',
				'[your town]',
				'[One or two'
			]) {
				assert.ok(text.includes(placeholder), `${a.id}: missing ${placeholder}`);
			}
		}
	}
	// Each wording carries the placeholder its slot exists for.
	const needs: Record<string, string[]> = {
		greeting: ['[name of the representative]'],
		intro: ['[your name]', '[your town]'],
		personal: ['[One or two sentences in your own words'],
		signoff: ['[your name]']
	};
	for (const slot of real.slots) {
		for (const { body } of slot.variants ?? []) {
			for (const p of needs[slot.key] ?? []) assert.ok(body.includes(p), `${slot.key}: ${p}`);
		}
	}
	// Every variant of every slot, not only the ones a random run happened to pick.
	for (const slot of real.slots) {
		for (const s of [
			slot,
			...real.audiences.flatMap((a) => a.slots.filter((x) => x.key === slot.key))
		]) {
			for (const { body } of s.variants ?? []) assert.ok(body.trim(), `${slot.key}: empty variant`);
			assert.ok(
				(s.variants?.length ?? 3) >= 3 && (s.variants?.length ?? 3) <= 5,
				`${slot.key}: 3 to 5 variants`
			);
		}
	}
});
