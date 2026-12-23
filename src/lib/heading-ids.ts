// `## Title {#id}` in content gives the heading a fixed id, so links can jump to it in every
// language (an id made from the text would differ once the heading is translated).
// Other section headings get an id made from their text, and the page's list of sections
// (`toc` in its metadata) is built from them.
type Node = {
	type: string;
	tagName?: string;
	value?: string;
	properties?: object;
	children?: Node[];
};
type File = { data: { fm?: Record<string, unknown> } };

const marker = /\s*\{#([\w-]+)\}\s*$/;

const textOf = (n: Node): string => n.value ?? n.children?.map(textOf).join('') ?? '';

export const slugify = (text: string) =>
	text
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

/** rehype plugin for mdsvex. */
export const headingIds = () => (tree: Node, file?: File) => {
	const toc: { id: string; text: string }[] = [];
	const used = new Set<string>();
	const walk = (n: Node) => {
		if (/^h[1-6]$/.test(n.tagName ?? '')) {
			const last = n.children?.at(-1);
			const m = last?.type === 'text' && last.value?.match(marker);
			if (m) last!.value = last!.value!.replace(marker, '');
			const text = textOf(n).trim();
			let id = m ? m[1] : n.tagName === 'h2' ? slugify(text) : '';
			if (id && !m) for (let i = 2; used.has(id); i++) id = `${slugify(text)}-${i}`;
			if (id) {
				used.add(id);
				n.properties = { ...n.properties, id };
			}
			if (n.tagName === 'h2' && id) toc.push({ id, text });
		}
		n.children?.forEach(walk);
	};
	walk(tree);
	if (file) file.data.fm = { ...file.data.fm, toc };
};
