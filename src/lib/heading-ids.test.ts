import { test } from 'node:test';
import assert from 'node:assert/strict';
import { headingIds } from './heading-ids.ts';

test('a trailing {#id} on a heading becomes its id', () => {
	const tree = {
		type: 'root',
		children: [
			{
				type: 'element',
				tagName: 'h2',
				properties: {},
				children: [{ type: 'text', value: 'Nobody knows {#control}' }]
			},
			{
				type: 'element',
				tagName: 'h2',
				properties: {},
				children: [{ type: 'text', value: 'No marker' }]
			},
			{
				type: 'element',
				tagName: 'p',
				properties: {},
				children: [{ type: 'text', value: 'Text {#not-a-heading}' }]
			}
		]
	};
	const file = { data: { fm: { title: 'T' } as Record<string, unknown> } };
	headingIds()(tree, file);
	const [a, b, c] = tree.children;
	assert.deepEqual([a.properties, a.children[0].value], [{ id: 'control' }, 'Nobody knows']);
	assert.deepEqual([b.properties, b.children[0].value], [{ id: 'no-marker' }, 'No marker']);
	assert.deepEqual([c.properties, c.children[0].value], [{}, 'Text {#not-a-heading}']);
	assert.deepEqual(file.data.fm, {
		title: 'T',
		toc: [
			{ id: 'control', text: 'Nobody knows' },
			{ id: 'no-marker', text: 'No marker' }
		]
	});
});

test('a section heading without {#id} gets a unique id from its text, accents dropped', () => {
	const h2 = (value: string) => ({
		type: 'element',
		tagName: 'h2',
		properties: {},
		children: [{ type: 'text', value }]
	});
	const tree = { type: 'root', children: [h2('Pourquoi ça compte ?'), h2('Pourquoi ça compte ?')] };
	headingIds()(tree);
	assert.deepEqual(
		tree.children.map((n) => n.properties),
		[{ id: 'pourquoi-ca-compte' }, { id: 'pourquoi-ca-compte-2' }]
	);
});
