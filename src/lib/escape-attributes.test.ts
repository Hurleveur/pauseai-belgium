import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compile } from 'mdsvex';
import { compile as svelte } from 'svelte/compiler';
import { escapeAttributes } from './escape-attributes.ts';

test('quotes and braces in alt text compile and render as written', async () => {
	const md = '![A sign reading "AI {for} us"](/x.jpg)\n';
	const out = (await compile(md, { rehypePlugins: [escapeAttributes] }))!.code;
	assert.match(out, /alt="A sign reading &quot;AI &#123;for&#125; us&quot;"/);
	assert.doesNotThrow(() => svelte(out, {}));
	const raw = (await compile(md))!.code;
	assert.throws(() => svelte(raw, {}));
});
