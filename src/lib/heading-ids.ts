// `## Title {#id}` in content gives the heading a fixed id, so links can jump to it in every
// language (an id made from the text would differ once the heading is translated).
type Node = {
	type: string;
	tagName?: string;
	value?: string;
	properties?: object;
	children?: Node[];
};

const marker = /\s*\{#([\w-]+)\}\s*$/;

/** rehype plugin for mdsvex. */
export const headingIds = () => (tree: Node) => {
	const walk = (n: Node) => {
		const last = n.children?.at(-1);
		const m =
			/^h[1-6]$/.test(n.tagName ?? '') && last?.type === 'text' && last.value?.match(marker);
		if (m) {
			last!.value = last!.value!.replace(marker, '');
			n.properties = { ...n.properties, id: m[1] };
		}
		n.children?.forEach(walk);
	};
	walk(tree);
};
