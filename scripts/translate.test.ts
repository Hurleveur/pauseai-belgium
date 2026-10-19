import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { decide, hashOf, protect, restore, translateDoc } from './translate.ts';

const sample = `---
title: Join us
lead: 'Worried about AI?'
cta_href: /en/join/
image: /images/a.jpg
---

## What we do

- **Demonstrations.** See [the calendar](https://luma.com/x) or [our proposal](/en/proposal/).
Write to [alexandre@pauseai.info](mailto:alexandre@pauseai.info): https://pauseai.info/join

_First published by me._
`;

test('translates text and keeps markdown, urls and non-text fields', async () => {
	// Stands in for DeepL: marks the text between tags and pads bold tags the way DeepL sometimes does.
	const fake = async (texts: string[]) =>
		texts.map((s) =>
			s.replace(/(^|>)([^<]+)/g, (_, a, t) => a + t.toUpperCase()).replace(/<b>/g, '<b> ')
		);
	const out = await translateDoc(sample, 'nl', fake);
	assert.equal(
		out,
		`---
title: JOIN US
lead: 'WORRIED ABOUT AI?'
cta_href: /nl/join/
image: /images/a.jpg
machine_translated: true
translated_from: "${hashOf(sample)}"
---

## WHAT WE DO

- **DEMONSTRATIONS.** SEE [THE CALENDAR](https://luma.com/x) OR [OUR PROPOSAL](/nl/proposal/).
WRITE TO [ALEXANDRE@PAUSEAI.INFO](mailto:alexandre@pauseai.info): https://pauseai.info/join

_FIRST PUBLISHED BY ME._
`
	);
});

test('every real content line survives the round trip unchanged', async () => {
	const files = [
		'src/content/en/home.md',
		...(await readdir('src/content/en/pages')).map((f) => `src/content/en/pages/${f}`)
	];
	const lines = (await Promise.all(files.map((f) => readFile(f, 'utf8'))))
		.join('\n')
		.split('\n')
		.filter((l) => /\p{L}/u.test(l));
	assert.ok(lines.length > 200, `only ${lines.length} lines found`);
	for (const line of lines) {
		const { xml, kept } = protect(line);
		assert.equal(restore(xml, kept, 'en'), line);
	}
});

test('decides when to redraft', () => {
	const src = 'source';
	const fm = (body: string) => `---\n${body}\n---\nx`;
	assert.equal(decide(src, undefined), 'translate');
	assert.equal(
		decide(src, fm(`machine_translated: true\ntranslated_from: ${hashOf(src)}`)),
		'current'
	);
	assert.equal(decide(src, fm('machine_translated: true\ntranslated_from: old')), 'translate');
	assert.equal(decide(src, fm(`translated_from: ${hashOf(src)}`)), 'reviewed');
	assert.equal(
		decide(src, fm('machine_translated: false\ntranslated_from: old')),
		'reviewed-stale'
	);
	assert.equal(decide(src, fm('title: hand written')), 'reviewed-stale');
});
