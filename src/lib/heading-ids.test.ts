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
	headingIds()(tree);
	const [a, b, c] = tree.children;
	assert.deepEqual([a.properties, a.children[0].value], [{ id: 'control' }, 'Nobody knows']);
	assert.deepEqual([b.properties, b.children[0].value], [{}, 'No marker']);
	assert.deepEqual([c.properties, c.children[0].value], [{}, 'Text {#not-a-heading}']);
});
