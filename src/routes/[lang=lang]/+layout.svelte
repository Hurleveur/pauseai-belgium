<script lang="ts">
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

<a class="skip visually-hidden" href="#main">{t(lang, 'skip')}</a>

<header class="site-header" class:overlay={page.route.id === '/[lang=lang]'}>
	<div class="wrap bar">
		<a class="brand" href="/{lang}/">
			<span class="mark"><Logo label="PauseAI" /></span>
			<span class="country"
				>{lang === 'nl' ? 'België' : lang === 'fr' ? 'Belgique' : 'Belgium'}</span
			>
		</a>
		<a class="join-top" href="/{lang}/join/">{t(lang, 'nav_join')}</a>
		<nav aria-label="Main">
			<ul>
				{#each nav as item (item.href)}
					<li>
						<a href={item.href} aria-current={page.url.pathname === item.href ? 'page' : undefined}
							>{item.label}</a
						>
					</li>
				{/each}
				<li class="join-item"><a class="join" href="/{lang}/join/">{t(lang, 'nav_join')}</a></li>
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

	.site-header {
		position: relative;
		z-index: 5;
	}
	/* Only the home page has a photo to show through the header. */
	.site-header.overlay {
		position: absolute;
		inset: 0 0 auto;
	}
	.bar {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		padding-block: 1.4rem;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		color: var(--text);
		text-decoration: none;
		margin-right: auto;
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
	.join-top {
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
		color: var(--text);
		background: var(--bg-raised);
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

	@media (max-width: 1200px) {
		.bar {
			flex-wrap: wrap;
			gap: 0.8rem 1rem;
		}
		nav {
			order: 3;
			width: 100%;
		}
		nav ul {
			flex-wrap: wrap;
			gap: 0 clamp(0.7rem, 3vw, 1.1rem);
		}
		nav a {
			display: block;
			padding-block: 0.3rem;
			font-size: clamp(0.875rem, 3.7vw, 1rem);
		}
		/* The menu takes its own row here: Join moves up beside the logo to stay prominent. */
		.join-item {
			display: none;
		}
		.join-top {
			display: inline-flex;
			align-items: center;
			min-height: 2.5rem;
			padding: 0 1rem;
			border-radius: 999px;
			box-shadow: inset 0 0 0 2px color-mix(in oklab, var(--orange) 60%, transparent);
			color: var(--link);
			font-weight: 700;
			text-decoration: none;
			white-space: nowrap;
		}
		.join-top:hover {
			box-shadow: inset 0 0 0 2px var(--orange);
		}
	}
</style>
