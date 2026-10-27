<script lang="ts">
	import { onMount } from 'svelte';
	import { locales, sourceLocale } from '#lib/i18n.js';

	// Sends / to the browser's language: plain hosts such as OVH have no language redirect rule.
	onMount(() => {
		const wanted = navigator.languages.map((l) => l.slice(0, 2));
		const lang = wanted.find((l) => (locales as readonly string[]).includes(l)) ?? sourceLocale;
		location.replace(`/${lang}/`);
	});
</script>

<svelte:head>
	<title>PauseAI Belgium</title>
	<noscript><meta http-equiv="refresh" content="0; url=/en/" /></noscript>
</svelte:head>

<nav class="wrap" style="padding-block: 4rem">
	<a href="/nl/">Nederlands</a> · <a href="/fr/">Français</a> · <a href="/en/">English</a>
</nav>
