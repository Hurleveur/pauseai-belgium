// Photos in Markdown pages sit below the title and lead, so the browser can fetch them as the
// reader scrolls instead of with the page.
type Node = { type: string; tagName?: string; properties?: object; children?: Node[] };

/** rehype plugin for mdsvex. */
export const lazyImages = () => (tree: Node) => {
	const walk = (n: Node) => {
		if (n.tagName === 'img') n.properties = { loading: 'lazy', ...n.properties };
		n.children?.forEach(walk);
	};
	walk(tree);
};
