<script lang="ts">
	import { onMount } from 'svelte';
	import { t } from '#lib/i18n.js';
	import { draft, mailto, type EmailData } from '#lib/email.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const Body = $derived(data.component);
	const email = $derived<(EmailData & { heading: string; body: string }) | undefined>(
		data.meta.email
	);
	const aside = $derived(data.meta.aside);
	const band = $derived<{ image: string; alt?: string; caption?: string } | undefined>(
		data.meta.band
	);
	// A short page needs no list of its sections.
	const toc = $derived<{ id: string; text: string }[]>(
		data.meta.toc?.length >= 3 ? data.meta.toc : []
	);
	const fallbackLang = $derived(data.fallback ? 'en' : undefined);
	let copied = $state(false);
	let audience = $state('');
	const current = $derived(email ? audience || email.audiences[0].id : '');
	// Zero rolls: the first variants, which the prerendered HTML and a visit without JavaScript show.
	let rolls = $state(0);
	const mail = $derived.by(() => {
		const random = rolls ? Math.random : undefined;
		return email ? draft(email, current, random) : undefined;
	});
	const emailText = $derived(mail?.paragraphs.join('\n\n') ?? '');
	function reroll() {
		rolls++;
		copied = false;
	}
	onMount(reroll);

	// A count of opens and copies per kind of representative and language, nothing else: no cookie, no identifier, no address.
	// sendBeacon never delays the mailto link; a missing or failing endpoint is ignored.
	function countClick(action: 'open' | 'copy') {
		try {
			const body = new URLSearchParams({ action, type: current, lang: data.lang });
			if (!navigator.sendBeacon('/api/click.php', body))
				fetch('/api/click.php', { method: 'POST', body, keepalive: true }).catch(() => {});
		} catch {
			// Counting is optional.
		}
	}
	let textBox = $state<HTMLElement>();

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(emailText);
			copied = true;
			countClick('copy');
		} catch {
			// No clipboard access (old browser, permission refused): select the text for a manual copy.
			getSelection()?.selectAllChildren(textBox!);
		}
	}
</script>

<svelte:head>
	<title>{data.meta.title} · PauseAI Belgium</title>
	{#if data.meta.description}<meta name="description" content={data.meta.description} />{/if}
</svelte:head>

{#snippet contents(id: string, kind: string)}
	<nav class={kind} aria-labelledby={id} lang={fallbackLang}>
		<h2 {id}>{t(data.lang, 'toc')}</h2>
		<ul>
			{#each toc as item (item.id)}<li><a href="#{item.id}">{item.text}</a></li>{/each}
		</ul>
	</nav>
{/snippet}

<article class={['wrap page', (email || aside) && 'with-side']}>
	{#if data.fallback}
		<p class="notice" lang="en">{t(data.lang, 'untranslated')}</p>
	{/if}
	<header>
		<h1>{data.meta.title}</h1>
		{#if data.meta.lead}<p class="lead">{data.meta.lead}</p>{/if}
		<!-- The first action is the page's one orange button; the others are outlined. -->
		{#if data.meta.actions?.length}
			<p class="actions">
				{#each data.meta.actions as action, i (action.href)}
					<a class={['button', i > 0 && 'ghost']} href={action.href}>{action.label}</a>
				{/each}
			</p>
			{#if data.meta.actions_note}<p class="actions-note">{data.meta.actions_note}</p>{/if}
		{/if}
	</header>
	{#if toc.length}{@render contents('toc-title', 'toc')}{/if}
	<!-- Between the introduction and the text on a phone; beside both on a wide screen,
	     where the list follows the reader inside the card and the one above the text is hidden. -->
	{#if email}
		<aside class="side email" aria-labelledby="email-title">
			<!-- Its text is the English one on an untranslated page; its buttons are not. -->
			<h2 id="email-title" lang={fallbackLang}>{email.heading}</h2>
			<p class="email-note" lang={fallbackLang}>{email.body}</p>
			<fieldset class="audience">
				<legend>{t(data.lang, 'email_audience')}</legend>
				{#each email.audiences as a (a.id)}
					<label>
						<input
							type="radio"
							name="audience"
							value={a.id}
							checked={a.id === current}
							onchange={() => ((audience = a.id), (copied = false))}
						/>
						<span lang={fallbackLang}>{a.label}</span>
					</label>
				{/each}
			</fieldset>
			{#if mail}
				<div class="email-box">
					<div class="email-head">
						<p class="email-subject" aria-live="polite" lang={fallbackLang}>
							{t(data.lang, 'email_subject')}: {mail.subject}
						</p>
						<button
							type="button"
							class="reroll"
							onclick={reroll}
							aria-label={t(data.lang, 'email_reroll')}
							title={t(data.lang, 'email_reroll')}
						>
							<!-- One turn per click; the first roll is the page's own. -->
							<svg
								viewBox="0 0 24 24"
								aria-hidden="true"
								style:rotate="{Math.max(0, rolls - 1)}turn"
							>
								<path d="M20 12a8 8 0 1 1-2.35-5.65L20 8.7M20 3.7v5h-5" />
							</svg>
						</button>
					</div>
					<!-- A scrolling box must take focus so a keyboard can scroll it (WCAG 2.1.1). -->
					<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
					<div class="email-text" bind:this={textBox} tabindex="0" lang={fallbackLang}>
						{#each mail.paragraphs as p, i (i)}<p>{p}</p>{/each}
					</div>
				</div>
				<p class="email-actions">
					<a class="button" href={mailto(mail)} onclick={() => countClick('open')}
						>{t(data.lang, 'email_open')}</a
					>
					<button type="button" class="button ghost" onclick={copyEmail} aria-live="polite"
						>{t(data.lang, copied ? 'email_copied' : 'email_copy')}</button
					>
				</p>
			{/if}
			{#if toc.length}{@render contents('side-toc-title', 'toc side-toc')}{/if}
		</aside>
	{/if}
	<div class="prose" lang={fallbackLang}>
		<Body />
	</div>
	<!-- The page's next step: at the end of the text on a phone, beside it on a wide screen. -->
	{#if aside}
		<aside class="side next" aria-labelledby="next-title" lang={fallbackLang}>
			{#if aside.image}<img src={aside.image} alt={aside.alt ?? ''} loading="lazy" />{/if}
			<div class="next-text">
				<h2 id="next-title">{aside.heading}</h2>
				<p>{aside.body}</p>
				<a class="button" href={aside.href}>{aside.label}</a>
			</div>
			{#if toc.length}{@render contents('side-toc-title', 'toc side-toc')}{/if}
		</aside>
	{/if}
</article>
<!-- After the text, so the card that follows the reader never slides over it. -->
{#if band}
	<figure class="wrap band" lang={fallbackLang}>
		<img src={band.image} alt={band.alt ?? ''} loading="lazy" />
		{#if band.caption}<figcaption>{band.caption}</figcaption>{/if}
	</figure>
{/if}

<style>
	.page {
		padding-top: clamp(1.5rem, 3vw, 2.5rem);
	}
	header {
		margin-bottom: 2.5rem;
	}
	header h1 {
		max-width: 16ch;
		font-size: clamp(2.4rem, 5vw, 4.2rem);
		/* A word wider than a phone; a soft hyphen in the title picks where it breaks. */
		overflow-wrap: break-word;
	}
	.lead {
		font-size: 1.25em;
		color: var(--muted);
		max-width: 40ch;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin: 2rem 0 0;
	}
	.actions-note {
		margin-top: 1.2rem;
		max-width: 46ch;
		color: var(--muted);
	}
	.band {
		margin-block: clamp(2.5rem, 6vw, 5rem) 0;
	}
	.band img {
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		/* Faces sit in the upper part of these photos. */
		object-position: 50% 10%;
		border-radius: var(--radius-photo);
	}
	@media (min-width: 700px) {
		.band img {
			aspect-ratio: 2 / 1;
		}
	}
	.band figcaption {
		margin-top: 0.8rem;
		color: var(--muted);
		font-size: 0.9rem;
	}
	.toc {
		margin: 0 0 3rem;
	}
	.toc h2 {
		margin: 0 0 0.6rem;
		font-size: 0.95rem;
		color: var(--muted);
	}
	.toc ul {
		display: grid;
		gap: 0.35rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.toc a {
		color: var(--text);
		text-decoration-color: var(--line);
		text-underline-offset: 0.2em;
		transition: text-decoration-color 150ms ease-out;
	}
	.toc a:hover {
		text-decoration-color: var(--orange);
	}
	.side-toc {
		display: none;
	}
	/* Tinted: the page's call to action. */
	.side {
		padding: clamp(1.2rem, 3vw, 2rem);
		border: 1px solid color-mix(in oklab, var(--orange) 35%, transparent);
		border-radius: calc(var(--radius-photo) * 1.5);
		background: color-mix(in oklab, var(--orange) 6%, var(--bg-raised));
	}
	.email {
		margin-bottom: 2.5rem;
	}
	.next {
		margin-top: 3rem;
		overflow: hidden;
		padding: 0;
	}
	/* The text already has its photos; this one only fills the side column. */
	.next img {
		display: none;
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		/* People stand in the upper part of a photo: a crop from the middle cuts off their heads. */
		object-position: 50% 15%;
	}
	.next-text {
		padding: clamp(1.2rem, 3vw, 2rem);
	}
	.next h2 {
		margin: 0 0 0.5rem;
		font-size: 1.4rem;
	}
	.next p {
		margin: 0 0 1.2rem;
		color: var(--muted);
	}
	.email h2 {
		margin: 0 0 0.5rem;
		font-size: 1.4rem;
	}
	.email-note {
		margin: 0 0 1.2rem;
		color: var(--muted);
		font-size: 0.95rem;
	}
	.audience {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin: 0 0 1rem;
		padding: 0;
		border: 0;
	}
	.audience legend {
		margin-bottom: 0.5rem;
		padding: 0;
		font-weight: 700;
		font-size: 0.95rem;
	}
	.audience label {
		position: relative;
		padding: 0.4em 0.75em;
		border-radius: 999px;
		box-shadow: inset 0 0 0 2px var(--line);
		font-size: 0.85rem;
		white-space: nowrap;
		cursor: pointer;
	}
	.audience label:hover {
		box-shadow: inset 0 0 0 2px var(--text);
	}
	.audience label:has(input:checked) {
		font-weight: 700;
		box-shadow: inset 0 0 0 2px var(--text);
	}
	/* The radio itself is hidden but stays focusable; the pill shows the focus ring. */
	.audience input {
		position: absolute;
		opacity: 0;
		inset: 0;
		margin: 0;
		cursor: pointer;
	}
	.audience label:has(input:focus-visible) {
		outline: 3px solid var(--text);
		outline-offset: 2px;
	}
	.email-box {
		display: flex;
		flex-direction: column;
		/* The whole card, buttons included, fits a laptop screen on arrival. */
		max-height: clamp(15rem, 100vh - 38rem, 22rem);
		overflow: hidden;
		border: 1px solid var(--line);
		border-radius: var(--radius-photo);
		background: var(--bg);
		font-size: 0.95rem;
	}
	.email-head {
		display: flex;
		align-items: start;
		justify-content: space-between;
		gap: 0.6rem;
		flex: none;
		padding: 0.6rem 0.6rem 0.6rem 1.2rem;
		border-bottom: 1px solid var(--line);
	}
	.reroll {
		flex: none;
		display: grid;
		place-items: center;
		width: 2.4rem;
		height: 2.4rem;
		padding: 0;
		border: 0;
		border-radius: 999px;
		background: none;
		color: var(--muted);
		cursor: pointer;
	}
	.reroll:hover {
		background: var(--bg-raised);
		color: var(--text);
	}
	.reroll svg {
		width: 1.25rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: rotate 450ms ease-out;
	}
	.email-text {
		min-height: 0;
		overflow-y: auto;
		padding: 0.8rem 1.2rem;
	}
	.email-text p {
		margin: 0 0 0.8em;
		white-space: pre-line;
	}
	.email-subject {
		margin: 0;
		/* Level with the icon beside it. */
		padding-block: 0.4rem;
		line-height: 1.5;
		font-weight: 700;
	}
	.email-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin: 1.2rem 0 0;
	}
	.email-actions .button {
		padding: 0.7em 1.2em;
		font-size: 0.95rem;
	}
	button.button {
		border: 0;
		font: inherit;
		font-weight: 700;
		line-height: 1.3;
		cursor: pointer;
	}
	/* The card fills the column beside the title and the text, and stays in view while reading. */
	@media (min-width: 1100px) {
		.with-side {
			display: grid;
			grid-template-columns: minmax(0, var(--measure)) minmax(20rem, 32rem);
			/* The last row is flexible, so the card's height never stretches the header's row. */
			grid-template-rows: repeat(4, auto) 1fr;
			justify-content: space-between;
			column-gap: 4rem;
			align-items: start;
		}
		.with-side > :not(.side) {
			grid-column: 1;
		}
		.with-side .side {
			grid-column: 2;
			grid-row: 1 / -1;
			position: sticky;
			top: calc(var(--header) + 1rem);
			margin-block: 0;
		}
		.with-side:has(.side-toc) > .toc {
			display: none;
		}
		/* The photo gives up height first, so the button and the whole list stay in the window. */
		.next {
			display: flex;
			flex-direction: column;
			max-height: calc(100vh - var(--header) - 2rem);
		}
		.next img {
			display: block;
			flex: 0 1 auto;
			min-height: 0;
		}
		.next-text,
		.side-toc {
			flex: none;
		}
		.side-toc {
			display: block;
			margin: 0 clamp(1.2rem, 3vw, 2rem);
			padding-block: 1rem 1.4rem;
			border-top: 1px solid var(--line);
			font-size: 1.15rem;
			line-height: 1.3;
		}
		.side .side-toc h2 {
			font-size: 1.05rem;
		}
		.next:has(.side-toc) .next-text {
			padding-block: 1.4rem;
		}
		.next:has(.side-toc) p {
			margin-bottom: 1rem;
		}
		.email .side-toc {
			margin: 1.4rem 0 0;
			padding-bottom: 0;
		}
	}
	/* No room for a useful strip of the photo beside the button and the list. */
	@media (min-width: 1100px) and (max-height: 760px) {
		.next:has(.side-toc) img {
			display: none;
		}
	}
	/* The example email takes the height that is left, and scrolls in its own box if it needs more. */
	@media (min-width: 1100px) and (min-height: 721px) {
		.email {
			display: flex;
			flex-direction: column;
			max-height: calc(100vh - var(--header) - 2rem);
			padding-block: 1.4rem;
		}
		.email > * {
			flex: none;
		}
		.email .email-box {
			flex: 0 1 auto;
			min-height: 0;
			max-height: none;
		}
	}
	@media (min-width: 1100px) and (max-height: 860px) {
		/* Two columns in a short window: the email needs the height. */
		.email .side-toc ul {
			grid-template-columns: auto auto;
			justify-content: start;
			column-gap: 1.4rem;
			font-size: 1.05rem;
		}
	}
	/* A sticky card taller than the window would hide its own button. */
	@media (min-width: 1100px) and (max-height: 720px) {
		.with-side .email,
		.with-side .side:not(:has(.side-toc)) {
			position: static;
		}
	}
	@media (min-width: 1100px) and (max-height: 650px) {
		.with-side .side {
			position: static;
			max-height: none;
		}
	}
	.notice {
		display: inline-block;
		padding: 0.5rem 0.9rem;
		border-radius: 8px;
		background: var(--bg-raised);
		color: var(--muted);
		font-size: 0.9rem;
	}
</style>
