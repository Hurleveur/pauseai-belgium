<script lang="ts">
	import { t } from '#lib/i18n.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const Body = $derived(data.component);
</script>

<svelte:head>
	<title>{data.meta.title} · PauseAI Belgium</title>
	{#if data.meta.description}<meta name="description" content={data.meta.description} />{/if}
</svelte:head>

<article class="wrap page">
	{#if data.fallback}
		<p class="notice" lang="en">{t(data.lang, 'untranslated')}</p>
	{/if}
	<header>
		<h1>{data.meta.title}</h1>
		{#if data.meta.lead}<p class="lead">{data.meta.lead}</p>{/if}
	</header>
	<div class="prose" lang={data.fallback ? 'en' : undefined}>
		<Body />
	</div>
</article>

<style>
	.page {
		padding-top: clamp(8rem, 14vw, 11rem);
	}
	/* Below this width the site header wraps to three rows (about 140px) and would cover the title. */
	@media (max-width: 420px) {
		.page {
			padding-top: 10.5rem;
		}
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
	.notice {
		display: inline-block;
		padding: 0.5rem 0.9rem;
		border-radius: 8px;
		background: var(--bg-raised);
		color: var(--muted);
		font-size: 0.9rem;
	}
</style>
