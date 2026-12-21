// Builds the example email from the page's frontmatter: one hand-written variant per slot, so no two
// visitors send the same text. Plain functions, so the page and the tests share them.
export type Variant = { body: string };
// A slot with no variants of its own takes them from the audience's slot with the same key.
export type Slot = { key: string; variants?: Variant[] };
export type Audience = { id: string; label: string; subjects: Variant[]; slots: Slot[] };
export type EmailData = { slots: Slot[]; audiences: Audience[] };
export type Draft = { subject: string; paragraphs: string[] };

/** `random` returns a number in [0, 1); the default always picks the first variant (prerendered HTML, no JavaScript). */
export function draft(email: EmailData, audienceId: string, random: () => number = () => 0): Draft {
	const audience = email.audiences.find((a) => a.id === audienceId) ?? email.audiences[0];
	const choose = (variants: Variant[]) => variants[Math.floor(random() * variants.length)].body;
	return {
		subject: choose(audience.subjects),
		paragraphs: email.slots.map((slot) => {
			const own = audience.slots.find((s) => s.key === slot.key)?.variants;
			const variants = slot.variants?.length ? slot.variants : own;
			if (!variants?.length) throw new Error(`No variants for slot "${slot.key}" (${audience.id})`);
			return choose(variants);
		})
	};
}

// RFC 6068 asks for CRLF line breaks in a mailto body.
export const mailto = ({ subject, paragraphs }: Draft) =>
	`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(paragraphs.join('\n\n').replace(/\r?\n/g, '\r\n'))}`;
