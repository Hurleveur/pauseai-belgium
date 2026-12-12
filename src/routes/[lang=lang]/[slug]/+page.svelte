<script lang="ts">
	import { t } from '#lib/i18n.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const Body = $derived(data.component);
	const email = $derived(data.meta.email);
	const aside = $derived(data.meta.aside);
	const fallbackLang = $derived(data.fallback ? 'en' : undefined);
	const emailText = $derived(
		email?.paragraphs.map((p: { body: string }) => p.body).join('\n\n') ?? ''
	);
	let copied = $state(false);
	let textBox = $state<HTMLElement>();

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(emailText);
			copied = true;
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
	<!-- Between the introduction and the text on a phone; beside both on a wide screen. -->
	{#if email}
		<aside class="side email" aria-labelledby="email-title">
			<!-- Its text is the English one on an untranslated page; its buttons are not. -->
			<h2 id="email-title" lang={fallbackLang}>{email.heading}</h2>
			<p class="email-note" lang={fallbackLang}>{email.body}</p>
			<div class="email-text" bind:this={textBox} tabindex="-1" lang={fallbackLang}>
				<p class="email-subject">{t(data.lang, 'email_subject')}: {email.subject}</p>
				{#each email.paragraphs as p, i (i)}<p>{p.body}</p>{/each}
			</div>
			<p class="email-actions">
				<a
					class="button"
					href="mailto:?subject={encodeURIComponent(email.subject)}&body={encodeURIComponent(
						emailText
					)}">{t(data.lang, 'email_open')}</a
				>
				<button type="button" class="button ghost" onclick={copyEmail} aria-live="polite"
					>{t(data.lang, copied ? 'email_copied' : 'email_copy')}</button
				>
			</p>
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
		</aside>
	{/if}
</article>

<style>
	.page {
		padding-top: clamp(1.5rem, 7vw, 6rem);
	}
	header {
		margin-bottom: 2.5rem;
	}
	header h1 {
		max-width: 16ch;
		font-size: clamp(2.4rem, 5vw, 4.2rem);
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
	/* Same tint as the home page's join box: the page's call to action. */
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
	.email-text {
		max-height: 22rem;
		overflow-y: auto;
		padding: 1rem 1.2rem;
		border: 1px solid var(--line);
		border-radius: var(--radius-photo);
		background: var(--bg);
		font-size: 0.95rem;
	}
	.email-text p {
		margin: 0 0 0.8em;
		white-space: pre-line;
	}
	.email-subject {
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
		cursor: pointer;
	}
	/* The card fills the column beside the title and the text, and stays in view while reading. */
	@media (min-width: 1100px) {
		.with-side {
			display: grid;
			grid-template-columns: minmax(0, var(--measure)) minmax(20rem, 32rem);
			/* The last row is flexible, so the card's height never stretches the header's row. */
			grid-template-rows: repeat(3, auto) 1fr;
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
			top: 2rem;
			margin-block: 0;
		}
		.next img {
			display: block;
		}
	}
	/* A sticky card taller than the window would hide its own button. */
	@media (min-width: 1100px) and (max-height: 720px) {
		.with-side .side {
			position: static;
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
