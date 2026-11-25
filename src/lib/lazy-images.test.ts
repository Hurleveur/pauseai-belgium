import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lazyImages } from './lazy-images.ts';

type Node = { type: string; tagName?: string; properties?: object; children?: Node[] };

test('every Markdown image loads lazily, unless it says otherwise', () => {
	const tree: Node = {
		type: 'root',
		children: [
			{
				type: 'element',
				tagName: 'p',
				children: [{ type: 'element', tagName: 'img', properties: { src: '/a.jpg' } }]
			},
			{ type: 'element', tagName: 'img', properties: { src: '/b.jpg', loading: 'eager' } },
			{ type: 'element', tagName: 'p', properties: {}, children: [{ type: 'text' }] }
		]
	};
	lazyImages()(tree);
	const [p, eager, text] = tree.children!;
	assert.deepEqual(p.children![0].properties, { loading: 'lazy', src: '/a.jpg' });
	assert.deepEqual(eager.properties, { src: '/b.jpg', loading: 'eager' });
	assert.deepEqual(text.properties, {});
});
