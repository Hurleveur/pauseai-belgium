// Drafts NL and FR pages from the English source with DeepL. Run by .github/workflows/translate.yml.
// A translated file carries `machine_translated: true` and `translated_from: <hash of the English file>`.
// It is redone when the English changes, unless a person has reviewed it (flag set to false or removed).
// A redraft reuses the existing translation of every string whose English is unchanged, so only new or
// edited strings go to DeepL.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile, appendFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { parseDocument, visit, isScalar } from 'yaml';

export type Translate = (texts: string[]) => Promise<string[]>;

// Frontmatter fields read by visitors; everything else (urls, images, type) is kept as is.
const textKeys = new Set([
	'title',
	'lead',
	'description',
	'heading',
	'body',
	'cta_label',
	'link_label',
	'why',
	'date',
	'alt',
	'caption',
	'quote',
	'by',
	'author',
	'credit',
	'label',
	'actions_note',
	'subject'
]);
const hrefKeys = new Set(['cta_href', 'link_href', 'href']);

// \u0001 and \u0002 stand in for < and > until the text has been escaped for XML.
const O = '\u0001';
const C = '\u0002';
const escapeXml = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unescapeXml = (s: string) =>
	s
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&apos;/g, "'")
		.replace(/&amp;/g, '&');

export const localizeHref = (href: string, lang: string) => href.replace(/^\/en\//, `/${lang}/`);

/** Inline markdown to XML that DeepL translates around: link targets, URLs and code are set aside. */
export function protect(md: string): { xml: string; kept: string[] } {
	const kept: string[] = [];
	const keep = (v: string) => kept.push(v) - 1;
	const s = md
		.replace(/`[^`]+`/g, (m) => `${O}x i="${keep(m)}"/${C}`)
		.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, text, url) =>
			// A link whose text is itself an address has nothing to translate; DeepL drops its tag.
			/^(\S+@\S+|https?:\S+)$/.test(text)
				? `${O}x i="${keep(m)}"/${C}`
				: `${O}a i="${keep(url)}"${C}${text}${O}/a${C}`
		)
		.replace(/https?:\/\/[^\s)\u0001\u0002]+/g, (m) => `${O}x i="${keep(m)}"/${C}`)
		.replace(/\*\*(.+?)\*\*/g, `${O}b${C}$1${O}/b${C}`)
		.replace(/(^|[\s(])_(.+?)_(?=$|[\s.,;:!?)])/g, `$1${O}i${C}$2${O}/i${C}`);
	return { xml: escapeXml(s).replaceAll(O, '<').replaceAll(C, '>'), kept };
}

/** The reverse of protect, on DeepL's output. Spaces DeepL moved inside a tag are moved back out. */
export function restore(xml: string, kept: string[], lang: string): string {
	// DeepL can split one link around reordered words: <a i="0">zich</a> ook <a i="0">aanmelden</a>.
	let joined = xml;
	for (let prev = ''; prev !== joined;) {
		prev = joined;
		joined = joined.replace(/<a i="(\d+)">([^<]*)<\/a>([^<]{0,30})<a i="\1">/g, '<a i="$1">$2$3');
	}
	const marked = joined
		.replace(/<x i="(\d+)"\s*\/>|<x i="(\d+)"><\/x>/g, (_, a, b) => `${O}X${a ?? b}${C}`)
		.replace(/<a i="(\d+)">/g, `${O}A$1${C}`)
		.replace(/<\/a>/g, `${O}/A${C}`)
		.replace(/<(\/?)([bi])>/g, `${O}$1$2${C}`);
	return unescapeXml(marked)
		.replace(
			/\u0001A(\d+)\u0002(\s*)([\s\S]*?)(\s*)\u0001\/A\u0002/g,
			(_, i, l, t, r) => `${l}[${t}](${localizeHref(kept[+i], lang)})${r}`
		)
		.replace(/\u0001b\u0002(\s*)([\s\S]*?)(\s*)\u0001\/b\u0002/g, '$1**$2**$3')
		.replace(/\u0001i\u0002(\s*)([\s\S]*?)(\s*)\u0001\/i\u0002/g, '$1_$2_$3')
		.replace(/\u0001X(\d+)\u0002/g, (_, i) => kept[+i]);
}

export const hashOf = (text: string) =>
	createHash('sha256').update(text).digest('hex').slice(0, 12);

type Segment = { kind: string; text: string; put: (s: string) => void };

/** The parsed file and its translatable strings in order: frontmatter text fields, then body lines. */
function segments(file: string, lang: string) {
	const m = file.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
	if (!m) throw new Error('no frontmatter');
	const doc = parseDocument(m[1]);
	const lines = m[2].split('\n');
	const list: Segment[] = [];

	visit(doc, {
		Pair(_, pair) {
			const k = isScalar(pair.key) ? String(pair.key.value) : '';
			const v = pair.value;
			if (!isScalar(v) || typeof v.value !== 'string') return;
			// Dutch and French months are lowercase; DeepL capitalises a date that starts with one.
			if (textKeys.has(k))
				list.push({
					kind: k,
					text: v.value,
					put: (s) => (v.value = k === 'date' ? s.toLowerCase() : s)
				});
			if (hrefKeys.has(k)) v.value = localizeHref(v.value, lang);
		}
	});

	let fence = false;
	lines.forEach((line, n) => {
		if (/^\s*(```|~~~)/.test(line)) fence = !fence;
		if (fence || /^\s*</.test(line) || !/\p{L}/u.test(line)) return;
		// A heading's {#id} anchor stays out of the text sent to DeepL (src/lib/heading-ids.ts).
		const [, pre, text, post] = line.match(
			/^(\s*(?:#{1,6}\s+|[-*+]\s+|\d+\.\s+|>\s*)*)(.*?)(\s*(?:\{#[\w-]+\}\s*)?)$/
		)!;
		if (text) list.push({ kind: pre.trim(), text, put: (s) => (lines[n] = pre + s + post) });
	});
	return { doc, lines, list };
}

/**
 * English string to its existing translation, read off an earlier draft and the English it was
 * made from. Empty when the two do not line up string for string (e.g. someone edited the draft's
 * structure), so nothing is reused that could be the wrong line.
 */
export function memory(oldSource: string, oldTarget: string): Map<string, string> {
	const a = segments(oldSource, 'en').list;
	const b = segments(oldTarget, 'en').list;
	if (a.length !== b.length || a.some((s, i) => s.kind !== b[i].kind)) return new Map();
	return new Map(a.map((s, i) => [s.text, b[i].text]));
}

/**
 * A translated markdown file (frontmatter and body) from the English one, and the lines that lost a
 * link. Strings found in `known` (see memory) are reused; only the rest go to DeepL.
 */
export async function translateDoc(
	source: string,
	lang: string,
	translate: Translate,
	known = new Map<string, string>()
) {
	const { doc, lines, list } = segments(source, lang);
	const jobs: (Segment & { xml: string; kept: string[] })[] = [];
	for (const s of list) {
		const old = known.get(s.text);
		if (old === undefined) jobs.push({ ...s, ...protect(s.text) });
		else s.put(old);
	}

	// Send every new string in one go.
	const out = jobs.length ? await translate(jobs.map((j) => j.xml)) : [];
	const lost: string[] = [];
	jobs.forEach((j, i) => {
		const text = restore(out[i], j.kept, lang).trim();
		if (j.kept.some((_, k) => !out[i].includes(`i="${k}"`))) lost.push(text);
		j.put(text);
	});

	doc.set('machine_translated', true);
	doc.set('translated_from', hashOf(source));
	return {
		text: `---\n${doc.toString({ lineWidth: 0 })}---\n${lines.join('\n')}`,
		lost,
		sent: jobs.length,
		reused: list.length - jobs.length
	};
}

/** The English file as it was when `target` was drafted, found in git history by its hash. */
export function sourceOf(rel: string, target: string | undefined): string | undefined {
	const hash = parseDocument(target?.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '').toJS()
		?.translated_from;
	if (!hash) return undefined;
	const path = `src/content/en/${rel}`;
	const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8' });
	for (const commit of git('log', '--format=%H', '--', path).split('\n').filter(Boolean)) {
		const old = git('show', `${commit}:${path}`);
		if (hashOf(old) === String(hash)) return old;
	}
}

export type Decision = 'translate' | 'current' | 'reviewed-stale' | 'reviewed';

/** Whether a target file should be (re)drafted, given the English source and the current target. */
export function decide(source: string, target: string | undefined): Decision {
	if (target === undefined) return 'translate';
	const fm = parseDocument(target.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '').toJS() ?? {};
	const fresh = String(fm.translated_from) === hashOf(source);
	if (fm.machine_translated === true) return fresh ? 'current' : 'translate';
	return fresh ? 'reviewed' : 'reviewed-stale';
}

export function deepl(key: string, lang: string): Translate {
	const host = key.endsWith(':fx') ? 'https://api-free.deepl.com' : 'https://api.deepl.com';
	return async (texts) => {
		const out: string[] = [];
		// DeepL takes at most 50 texts per request.
		for (let i = 0; i < texts.length; i += 50) {
			const r = await fetch(`${host}/v2/translate`, {
				method: 'POST',
				headers: { Authorization: `DeepL-Auth-Key ${key}`, 'Content-Type': 'application/json' },
				body: JSON.stringify({
					text: texts.slice(i, i + 50),
					source_lang: 'EN',
					target_lang: lang.toUpperCase(),
					tag_handling: 'xml',
					tag_handling_version: 'v2',
					ignore_tags: ['x'],
					// Formal, like the interface strings in src/lib/i18n.ts ("u", "vous").
					formality: 'prefer_more',
					context:
						'Website of PauseAI Belgium, a volunteer group campaigning for an international pause on the most powerful AI systems.'
				})
			});
			if (!r.ok) throw new Error(`DeepL ${lang}: HTTP ${r.status} ${await r.text()}`);
			const data = (await r.json()) as { translations: { text: string }[] };
			out.push(...data.translations.map((t) => t.text));
		}
		return out;
	};
}

async function main() {
	const key = process.env.DEEPL_API_KEY;
	if (!key) throw new Error('DEEPL_API_KEY is not set');
	const sources = ['home.md', ...(await readdir('src/content/en/pages')).map((f) => `pages/${f}`)];
	const report: string[] = [];
	for (const lang of ['nl', 'fr']) {
		for (const rel of sources) {
			const source = await readFile(`src/content/en/${rel}`, 'utf8');
			const path = `src/content/${lang}/${rel}`;
			const target = await readFile(path, 'utf8').catch(() => undefined);
			const d = decide(source, target);
			if (d === 'translate') {
				await mkdir(dirname(path), { recursive: true });
				const old = sourceOf(rel, target);
				const known = old && target ? memory(old, target) : undefined;
				const { text, lost, sent, reused } = await translateDoc(
					source,
					lang,
					deepl(key, lang),
					known
				);
				await writeFile(path, text);
				report.push(`- ${path}: ${sent} strings sent to DeepL, ${reused} reused`);
				for (const line of lost) report.push(`- ${path}: a link was lost, fix by hand: ${line}`);
			}
			if (d !== 'current' && d !== 'reviewed') report.push(`- ${path}: ${d}`);
		}
	}
	const summary = report.length
		? `${report.join('\n')}\n\n"reviewed-stale": a reviewed translation whose English source has changed since; update it by hand.`
		: 'All translations are current.';
	console.log(summary);
	if (process.env.GITHUB_STEP_SUMMARY)
		await appendFile(process.env.GITHUB_STEP_SUMMARY, summary + '\n');
}

if (import.meta.main) await main();
