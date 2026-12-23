<script lang="ts">
	import '../app.css';
	import { afterNavigate } from '$app/navigation';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// A count of views per page, nothing else: no cookie, no identifier, no address (static/api/view.php).
	// The first page of a visit also sends the name of the site that linked here and whether the screen is a phone's.
	afterNavigate(({ from, to }) => {
		if (import.meta.env.DEV || navigator.webdriver || !to || from?.url.pathname === to.url.pathname)
			return;
		try {
			const body = new URLSearchParams({ path: to.url.pathname });
			// A reload keeps the first load's referrer, so it is a view of the page, not a new visit.
			const reload =
				(performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)
					?.type === 'reload';
			if (!from && !reload) {
				const source =
					document.referrer && new URL(document.referrer).hostname.replace(/^www\./, '');
				if (source !== location.hostname.replace(/^www\./, '')) {
					body.set('entry', source || 'direct');
					body.set('device', matchMedia('(max-width: 700px)').matches ? 'phone' : 'computer');
				}
			}
			navigator.sendBeacon('/api/view.php', body);
		} catch {
			// Counting is optional.
		}
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
