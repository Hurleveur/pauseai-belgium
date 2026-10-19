// mdsvex writes attribute values out unescaped, so a " in alt text (`![a "b" c](x.jpg)`) ends the
// attribute and breaks the build, and a { starts a Svelte expression. Editors and DeepL write both.
type Node = { type: string; properties?: Record<string, unknown>; children?: Node[] };
const entity: Record<string, string> = { '"': '&quot;', '{': '&#123;', '}': '&#125;' };

/** rehype plugin for mdsvex. */
export const escapeAttributes = () => (tree: Node) => {
	const walk = (n: Node) => {
		for (const [k, v] of Object.entries(n.properties ?? {}))
			if (typeof v === 'string') n.properties![k] = v.replace(/["{}]/g, (c) => entity[c]);
		n.children?.forEach(walk);
	};
	walk(tree);
};
