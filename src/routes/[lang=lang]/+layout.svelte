<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import Logo from '#lib/Logo.svelte';
	import { locales, localeNames, t } from '#lib/i18n.js';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
	const lang = $derived(data.lang);

	const nav = $derived([
		{ href: `/${lang}/problem/`, label: t(lang, 'nav_problem') },
		{ href: `/${lang}/proposal/`, label: t(lang, 'nav_proposal') },
		{ href: `/${lang}/representatives/`, label: t(lang, 'nav_representatives') },
		{ href: `/${lang}/about/`, label: t(lang, 'nav_about') }
	]);

	// The header outlives a page change, so an open menu would stay over the new page.
	let menu: HTMLElement;
	afterNavigate(() => menu.hidePopover?.());

	// Once the page moves under the header, it needs a background and an edge.
	let scrolled = $state(false);

	// Same page in another language: swap the first path segment.
	const switchTo = (l: string) => page.url.pathname.replace(/^\/[a-z]{2}\//, `/${l}/`);

	// The other theme from the one showing now; remembered in app.html's pre-paint script.
	function toggleTheme() {
		const root = document.documentElement;
		const next = getComputedStyle(root).colorScheme === 'dark' ? 'light' : 'dark';
		root.dataset.theme = next;
		try {
			localStorage.setItem('theme', next);
		} catch {}
	}
</script>

<svelte:window onscroll={() => (scrolled = scrollY > 8)} />

<a class="skip visually-hidden" href="#main">{t(lang, 'skip')}</a>

<header class={['site-header', { overlay: page.route.id === '/[lang=lang]', scrolled }]}>
	<div class="wrap bar">
		<a class="brand" href="/{lang}/">
			<span class="mark"><Logo label="PauseAI" /></span>
			<span class="country"
				>{lang === 'nl' ? 'België' : lang === 'fr' ? 'Belgique' : 'Belgium'}</span
			>
		</a>
		<button class="burger" type="button" popovertarget="menu" aria-label="Menu">
			<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
				<path class="bars" d="M3 6h18M3 12h18M3 18h18" />
				<path class="cross" d="M5 5l14 14M19 5L5 19" />
			</svg>
		</button>
		<!-- A native popover on narrow screens: it opens without JavaScript and closes on Escape or a tap outside. -->
		<div class="menu" id="menu" popover bind:this={menu}>
			<nav aria-label="Main">
				<ul>
					{#each nav as item (item.href)}
						<li>
							<a
								href={item.href}
								aria-current={page.url.pathname === item.href ? 'page' : undefined}>{item.label}</a
							>
						</li>
					{/each}
					<li><a class="join" href="/{lang}/join/">{t(lang, 'nav_join')}</a></li>
				</ul>
			</nav>
			<div class="tools">
				<ul class="langs" aria-label="Language">
					{#each locales as l (l)}
						<li>
							<a
								href={switchTo(l)}
								hreflang={l}
								lang={l}
								aria-current={l === lang ? 'true' : undefined}
								title={localeNames[l]}>{l.toUpperCase()}</a
							>
						</li>
					{/each}
				</ul>
				<button class="theme" type="button" onclick={toggleTheme} title={t(lang, 'theme')}>
					<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
						<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2" />
						<path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
					</svg>
					<span class="visually-hidden">{t(lang, 'theme')}</span>
				</button>
			</div>
		</div>
	</div>
</header>

<main id="main">
	{@render children()}
</main>

<footer class="site-footer">
	<div class="wrap">
		<p>{t(lang, 'footer')} <a href="https://pauseai.info">pauseai.info</a></p>
		<p>
			<a href="/{lang}/join/">{t(lang, 'nav_join')}</a> ·
			<a href="https://www.instagram.com/pauseaibelgium/">Instagram</a>
			· <a href="/admin/index.html" data-sveltekit-reload>Edit this site</a>
		</p>
	</div>
</footer>

<style>
	.skip:focus {
		position: fixed;
		top: 0.5rem;
		left: 0.5rem;
		z-index: 10;
		width: auto;
		height: auto;
		clip-path: none;
		padding: 0.6rem 1rem;
		background: var(--orange);
		color: var(--on-orange);
	}

	/* Stays at the top. The first bit of scrolling takes its spare padding out of the window, so it is slim while reading. */
	.site-header {
		--spare: 0.7rem;
		position: sticky;
		top: calc(-1 * var(--spare));
		z-index: 5;
		height: calc(var(--header) + var(--spare));
		padding-top: var(--spare);
		background: var(--bg);
		transition:
			background 200ms ease-out,
			box-shadow 200ms ease-out;
	}
	.site-header.scrolled {
		box-shadow: 0 1px 0 var(--line);
	}
	/* Only the home page has a photo, which starts behind the header and shows through until the page scrolls. */
	.site-header.overlay {
		margin-bottom: calc(-1 * (var(--header) + var(--spare)));
	}
	.site-header.overlay:not(.scrolled, :has(:popover-open)) {
		background: transparent;
	}
	/* Nothing would give it a background. */
	@media (scripting: none) {
		.site-header.overlay {
			position: relative;
		}
	}
	.bar {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		height: var(--header);
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		color: var(--text);
		text-decoration: none;
		margin-right: auto;
		transform-origin: left center;
		/* Overshoots a little, then settles. */
		transition: scale 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
	}
	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		.brand:hover {
			scale: 1.07;
		}
		.theme:hover svg {
			rotate: 180deg;
		}
	}
	.theme svg {
		transition: rotate 300ms ease-out;
	}
	.mark {
		height: 2.1rem;
	}
	.country {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.05rem;
		color: var(--muted);
		padding-left: 0.6rem;
		border-left: 1px solid var(--line);
	}
	nav ul,
	.langs {
		display: flex;
		align-items: center;
		gap: 1.6rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	nav ul {
		gap: 1.4rem;
	}
	nav a {
		color: var(--text);
		text-decoration: none;
		font-size: 1rem;
		white-space: nowrap;
	}
	nav a:hover,
	nav a[aria-current='page'] {
		color: var(--link);
	}
	nav .join {
		color: var(--link);
		font-weight: 700;
	}
	.burger {
		display: none;
	}
	.langs {
		gap: 0.2rem;
	}
	.langs a {
		display: block;
		padding: 0.3rem 0.45rem;
		border-radius: 6px;
		color: var(--muted);
		font-size: 0.85rem;
		font-weight: 600;
		text-decoration: none;
		transition:
			background 150ms ease-out,
			color 150ms ease-out;
	}
	.langs a:hover {
		background: var(--bg-hover);
		color: var(--link);
	}
	.tools {
		display: flex;
		align-items: center;
		gap: 0.4rem;
	}
	.theme {
		display: grid;
		place-items: center;
		padding: 0.35rem;
		border: 0;
		border-radius: 6px;
		background: none;
		color: var(--muted);
		cursor: pointer;
	}
	.theme:hover {
		color: var(--link);
		background: var(--bg-hover);
	}
	.langs a[aria-current='true'] {
		color: var(--text);
		background: var(--bg-raised);
	}

	.site-footer {
		margin-top: 6rem;
		padding-block: 3rem;
		border-top: 1px solid var(--line);
		color: var(--muted);
		font-size: 0.95rem;
	}

	@media (min-width: 1081px) {
		.menu {
			display: contents;
			color: inherit;
		}
		/* A line that draws itself under the link; it stays under the current page. */
		nav a {
			padding-block: 0.3rem;
			background: linear-gradient(currentColor, currentColor) left bottom / 0 2px no-repeat;
			transition:
				background-size 200ms ease-out,
				color 150ms ease-out;
		}
		nav a:hover,
		nav a[aria-current='page'] {
			background-size: 100% 2px;
		}
	}
	@media (max-width: 1080px) {
		.site-header {
			--spare: 0rem;
		}
		.bar {
			gap: 1rem;
		}
		.burger {
			display: grid;
			place-items: center;
			width: 2.75rem;
			height: 2.75rem;
			/* The icon, not its tap area, lines up with the page edge. */
			margin-right: -0.55rem;
			padding: 0;
			border: 0;
			border-radius: 8px;
			background: none;
			color: var(--text);
			cursor: pointer;
		}
		.burger:hover {
			background: var(--bg-raised);
		}
		.burger path {
			fill: none;
			stroke: currentColor;
			stroke-width: 2.4;
			stroke-linecap: round;
		}
		.burger .cross,
		.bar:has(.menu:popover-open) .bars {
			display: none;
		}
		.bar:has(.menu:popover-open) .cross {
			display: inline;
		}
		.menu:popover-open {
			position: fixed;
			inset: var(--header) 0 auto;
			width: auto;
			max-height: calc(100dvh - var(--header));
			overflow-y: auto;
			margin: 0;
			padding: 0.5rem var(--gutter) 1.5rem;
			border: 0;
			border-block: 1px solid var(--line);
			background: var(--bg);
			color: var(--text);
			box-shadow: 0 1.5rem 2rem -1rem rgb(0 0 0 / 0.35);
		}
		nav ul {
			display: block;
		}
		nav a {
			display: block;
			padding-block: 0.75rem;
			border-bottom: 1px solid var(--line);
			font-size: 1.15rem;
		}
		.tools {
			justify-content: space-between;
			margin-top: 1rem;
		}
		.langs a {
			padding: 0.6rem 0.9rem;
			font-size: 1rem;
		}
		.theme {
			width: 2.75rem;
			height: 2.75rem;
		}
	}
</style>
