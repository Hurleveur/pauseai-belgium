import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { decide, hashOf, memory, protect, restore, sourceOf, translateDoc } from './translate.ts';

const sample = `---
title: Join us
lead: 'Worried about AI?'
date: June 2026
cta_href: /en/join/
image: /images/a.jpg
---

## What we do {#what}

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
	const { text, lost } = await translateDoc(sample, 'nl', fake);
	assert.deepEqual(lost, []);
	assert.equal(
		text,
		`---
title: JOIN US
lead: 'WORRIED ABOUT AI?'
date: june 2026
cta_href: /nl/join/
image: /images/a.jpg
machine_translated: true
translated_from: ${hashOf(sample)}
---

## WHAT WE DO {#what}

- **DEMONSTRATIONS.** SEE [THE CALENDAR](https://luma.com/x) OR [OUR PROPOSAL](/nl/proposal/).
WRITE TO [alexandre@pauseai.info](mailto:alexandre@pauseai.info): https://pauseai.info/join

_FIRST PUBLISHED BY ME._
`
	);
});

test('translates the home news block and keeps its files and outside links', async () => {
	const src = `---
news:
  heading: The movement is growing
  credit: 'Video: PauseAI UK'
  video: /videos/a.mp4
  captions: /videos/a
  links:
    - label: The April march
      href: https://lu.ma/x
    - label: Join us
      href: /en/join/
---
`;
	const sent: string[] = [];
	const { text } = await translateDoc(
		src,
		'fr',
		async (t) => (sent.push(...t), t.map((s) => `FR ${s}`))
	);
	assert.deepEqual(sent.sort(), [
		'Join us',
		'The April march',
		'The movement is growing',
		'Video: PauseAI UK'
	]);
	assert.match(text, /video: \/videos\/a\.mp4\n/);
	assert.match(text, /captions: \/videos\/a\n/);
	assert.match(text, /href: https:\/\/lu\.ma\/x\n/);
	assert.match(text, /href: \/fr\/join\/\n/);
});

test('translates the buttons under a page introduction and keeps their links', async () => {
	const src = `---
actions:
  - label: Sign up as a volunteer
    href: https://pauseai.info/join
  - label: Email us
    href: mailto:alexandre@pauseai.info
actions_note: We will contact you.
---
`;
	const sent: string[] = [];
	const { text } = await translateDoc(
		src,
		'nl',
		async (t) => (sent.push(...t), t.map((s) => `NL ${s}`))
	);
	assert.deepEqual(sent.sort(), ['Email us', 'Sign up as a volunteer', 'We will contact you.']);
	assert.match(text, /href: https:\/\/pauseai\.info\/join\n/);
	assert.match(text, /href: mailto:alexandre@pauseai\.info\n/);
});

test('translates the email variants and keeps slot keys, audience ids and placeholders', async () => {
	const src = `---
email:
  heading: An example email
  slots:
    - key: greeting
      variants:
        - body: 'Dear [name of the representative],'
    - key: ask
  audiences:
    - id: mep
      label: European Parliament
      subjects:
        - body: Will you help?
      slots:
        - key: ask
          variants:
            - body: Please sign.
---
`;
	const sent: string[] = [];
	const { text } = await translateDoc(
		src,
		'nl',
		async (t) => (sent.push(...t), t.map((s) => `NL ${s}`))
	);
	assert.deepEqual(sent.sort(), [
		'An example email',
		'Dear [name of the representative],',
		'European Parliament',
		'Please sign.',
		'Will you help?'
	]);
	assert.match(text, /- key: greeting\n/);
	assert.match(text, /- id: mep\n/);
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

test('mends what DeepL does to links', () => {
	const { xml, kept } = protect(
		'its [Code of Practice](https://x.eu/c) and [a@b.be](mailto:a@b.be)'
	);
	assert.equal(xml, 'its <a i="0">Code of Practice</a> and <x i="1"/>');
	// DeepL reordered the words and split the link around them.
	const out = 'en <a i="0">de bijbehorende</a> <a i="0">gedragscode</a> en <x i="1"/>';
	assert.equal(
		restore(out, kept, 'nl'),
		'en [de bijbehorende gedragscode](https://x.eu/c) en [a@b.be](mailto:a@b.be)'
	);
});

test('mends a link split around a word', () => {
	const { kept } = protect('You can also [sign up](https://pauseai.info/join) and choose Belgium.');
	const out = 'U kunt <a i="0">zich</a> ook <a i="0">aanmelden</a> en België kiezen.';
	assert.equal(
		restore(out, kept, 'nl'),
		'U kunt [zich ook aanmelden](https://pauseai.info/join) en België kiezen.'
	);
});

test('reports a line whose link DeepL dropped', async () => {
	const src = '---\ntitle: T\n---\nWrite to [us](mailto:a@b.be) today.\n';
	const { lost } = await translateDoc(src, 'fr', async (t) =>
		t.map((s) => s.replace(/<\/?a[^>]*>/g, ''))
	);
	assert.deepEqual(lost, ['Write to us today.']);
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

test('a redraft sends only the strings whose English changed', async () => {
	const oldSrc = '---\ntitle: Join us\nwhy: Short.\n---\n## What we do {#what}\n\nWe march.\n';
	const oldNl =
		'---\ntitle: Doe mee\nwhy: Kort.\nmachine_translated: true\n---\n## Wat we doen {#what}\n\nWe marcheren.\n';
	const newSrc = '---\ntitle: Join us\n---\n## What we do {#what}\n\nWe march.\n\nWe write.\n';
	const sent: string[] = [];
	const { text, reused } = await translateDoc(
		newSrc,
		'nl',
		async (t) => (sent.push(...t), t.map((s) => s.toUpperCase())),
		memory(oldSrc, oldNl)
	);
	assert.deepEqual(sent, ['We write.']);
	assert.equal(reused, 3);
	assert.match(text, /title: Doe mee\n/);
	assert.match(text, /## Wat we doen \{#what\}\n\nWe marcheren\.\n\nWE WRITE\.\n$/);
});

test('reuses nothing when an old draft does not line up with its English', () => {
	const src = '---\ntitle: A\n---\nOne.\n\nTwo.\n';
	assert.equal(memory(src, '---\ntitle: B\n---\nEen.\n').size, 0);
	assert.equal(memory(src, '---\ntitle: B\n---\n- Een.\n\nTwee.\n').size, 0);
});

test('every machine draft lines up with the English it was made from, so a redraft can reuse it', async () => {
	const rels = ['home.md', ...(await readdir('src/content/en/pages')).map((f) => `pages/${f}`)];
	let checked = 0;
	for (const lang of ['nl', 'fr'])
		for (const rel of rels) {
			const target = await readFile(`src/content/${lang}/${rel}`, 'utf8').catch(() => undefined);
			if (!target?.includes('machine_translated: true')) continue;
			const old = sourceOf(rel, target);
			assert.ok(old, `${lang}/${rel}: its English is not in git history`);
			assert.ok(memory(old, target).size > 0, `${lang}/${rel} does not line up`);
			checked++;
		}
	assert.ok(checked >= 6, `only ${checked} machine drafts found`);
});
