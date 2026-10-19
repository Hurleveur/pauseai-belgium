<script lang="ts">
	import { t } from '#lib/i18n.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const home = $derived(data.home);
	const lang = $derived(data.lang);
	// Videos first, the first one featured; reading has no thumbnail, so it gets its own rows.
	const videos = $derived(home.resources.filter((r) => r.youtube_id));
	const reads = $derived(home.resources.filter((r) => !r.youtube_id));
	const featured = $derived(videos[0]);

	const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
	// Date-only starts (all-day events) have no time to show.
	const when = (iso: string) =>
		new Intl.DateTimeFormat(`${lang}-BE`, {
			weekday: 'long',
			day: 'numeric',
			month: 'long',
			...(iso.includes('T') && { hour: '2-digit', minute: '2-digit' }),
			timeZone: 'Europe/Brussels'
		}).format(new Date(iso));
</script>

<svelte:head>
	<title>{home.title}</title>
	<meta name="description" content={home.description} />
	<meta property="og:image" content={home.hero.image} />
</svelte:head>

<section class="hero" style:--hero="url({home.hero.image})">
	<div class="wrap hero-inner">
		<h1>{home.hero.heading}</h1>
		<p class="lead">{home.hero.lead}</p>
		<div class="actions">
			<a class="button" href={home.hero.cta_href}>{home.hero.cta_label}</a>
			<a class="button ghost" href="/{lang}/why-i-joined/">{t(lang, 'nav_thoughts')}</a>
		</div>
	</div>
</section>

{#if data.fallback}
	<p class="wrap notice" lang="en">{t(lang, 'untranslated')}</p>
{:else if home.machine_translated}
	<p class="wrap notice">{t(lang, 'machine_translated')}</p>
{/if}

<section class="wrap points" aria-label="Why a pause">
	{#each home.points as point (point.title)}
		<div class="point">
			<h2>{point.title}</h2>
			<p>{point.body}</p>
			{#if point.link_href}<a href={point.link_href}>{point.link_label}</a>{/if}
		</div>
	{/each}
</section>

<section class="wrap events" aria-labelledby="events-title">
	<h2 id="events-title">{t(lang, 'events')}</h2>
	{#if data.events.length}
		<ul>
			{#each data.events as e (e.title + e.start)}
				<li>
					<time datetime={e.start}>{when(e.start)}</time>
					<span class="e-title">{e.title}</span>
					<span class="e-where">{e.location}</span>
					{#if e.url}<a href={e.url} rel="noopener">{t(lang, 'event_details')}</a>{/if}
				</li>
			{/each}
		</ul>
	{:else}
		<p class="e-empty">{t(lang, 'events_empty')}</p>
	{/if}
	<p class="cals">
		<a class="button" href={data.calendars.chapter} rel="noopener">{t(lang, 'cal_chapter')}</a>
		<a class="button ghost" href={data.calendars.global} rel="noopener">{t(lang, 'cal_global')}</a>
	</p>
</section>

{#if home.resources.length}
	<section class="wrap resources" aria-labelledby="resources-title">
		<h2 id="resources-title">{t(lang, 'resources')}</h2>
		{#snippet card(r: (typeof home.resources)[number])}
			<a class="resource" class:featured={r === featured} href={r.url} rel="noopener">
				{#if r.youtube_id}
					<span class="thumb">
						<img src={thumb(r.youtube_id)} alt="" loading="lazy" width="480" height="360" />
						<span class="play" aria-hidden="true"></span>
					</span>
				{/if}
				<span class="meta">{r.by}, {r.date}</span>
				<span class="r-title">{r.title}</span>
				<span class="why">{r.why}</span>
				<span class="go">{r.youtube_id ? t(lang, 'watch') : t(lang, 'read')}</span>
			</a>
		{/snippet}
		{#each [videos, reads] as group, g (g)}
			{#if group.length}
				<div class="resource-grid">
					{#each group as r (r.url)}
						{@render card(r)}
					{/each}
				</div>
			{/if}
		{/each}
	</section>
{/if}

<section class="wrap thoughts">
	<blockquote>
		<p>{home.thoughts.quote}</p>
		<footer>{home.thoughts.author}</footer>
	</blockquote>
	<a class="button ghost" href="/{lang}/why-i-joined/">{home.thoughts.link_label}</a>
</section>

{#if home.gallery?.length}
	<section class="wrap gallery" aria-labelledby="gallery-title">
		<h2 id="gallery-title">{t(lang, 'gallery')}</h2>
		<ul>
			{#each home.gallery as photo (photo.image)}
				<li>
					<figure>
						<img src={photo.image} alt={photo.alt} loading="lazy" />
						<figcaption>{photo.caption}</figcaption>
					</figure>
				</li>
			{/each}
		</ul>
	</section>
{/if}

<section class="wrap join">
	<h2>{home.join.heading}</h2>
	<p>{home.join.body}</p>
	<a class="button" href={home.join.cta_href}>{home.join.cta_label}</a>
</section>

<style>
	.hero {
		position: relative;
		min-height: min(92vh, 860px);
		display: flex;
		align-items: flex-end;
		background:
			linear-gradient(
				90deg,
				rgb(39 35 47 / 0.92) 0%,
				rgb(39 35 47 / 0.7) 45%,
				rgb(39 35 47 / 0.35) 100%
			),
			linear-gradient(0deg, var(--bg) 0%, transparent 35%),
			var(--hero) center / cover no-repeat;
	}
	.hero-inner {
		padding-block: 9rem 5rem;
	}
	.hero h1 {
		max-width: 13ch;
	}
	.lead {
		max-width: 46ch;
		font-size: clamp(1.15rem, 1.4vw, 1.4rem);
		color: var(--text);
		opacity: 0.88;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-top: 2rem;
	}

	.notice {
		color: var(--muted);
		font-size: 0.9rem;
	}

	.points {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr));
		gap: 2.5rem clamp(2rem, 4vw, 4rem);
		margin-top: 3rem;
	}
	.point h2 {
		font-size: clamp(1.4rem, 2vw, 1.75rem);
	}
	.point p {
		color: var(--muted);
	}

	section + section {
		margin-top: clamp(5rem, 9vw, 8rem);
	}

	.events ul {
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid var(--line);
	}
	.events li {
		display: grid;
		grid-template-columns: 16rem 1fr auto;
		gap: 0.2rem 2rem;
		align-items: baseline;
		padding-block: 1.1rem;
		border-bottom: 1px solid var(--line);
	}
	.events time {
		color: var(--orange);
		font-weight: 600;
	}
	.e-title {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.2rem;
	}
	.e-where {
		grid-column: 2;
		color: var(--muted);
		font-size: 0.95rem;
	}
	.events li a {
		grid-column: 3;
		grid-row: 1 / span 2;
	}
	.e-empty {
		max-width: 50ch;
		color: var(--muted);
	}
	.cals {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-top: 1.5rem;
	}

	.resource-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.5rem;
	}
	.resource-grid + .resource-grid {
		margin-top: 1.5rem;
	}
	.resource {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		padding: 1.2rem;
		border-radius: var(--radius-photo);
		background: var(--bg-raised);
		color: var(--text);
		text-decoration: none;
	}
	.resource:hover {
		background: #3c3647;
	}
	/* Thumbnail left, text right, so the card is as tall as its picture. */
	.resource.featured {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: 3fr 2fr;
		align-content: center;
		column-gap: 2rem;
		padding-left: 0;
	}
	.featured .thumb {
		grid-column: 1;
		grid-row: 1 / span 4;
		margin: -1.2rem 0;
		border-radius: var(--radius-photo) 0 0 var(--radius-photo);
	}
	.featured .go {
		margin-top: 0;
	}
	.thumb {
		position: relative;
		display: block;
		margin: -1.2rem -1.2rem 0.6rem;
		border-radius: var(--radius-photo) var(--radius-photo) 0 0;
		overflow: hidden;
		aspect-ratio: 16 / 9;
	}
	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.play {
		position: absolute;
		left: 1rem;
		bottom: 1rem;
		width: 3rem;
		height: 3rem;
		border-radius: 50%;
		background: var(--orange);
	}
	.play::after {
		content: '';
		position: absolute;
		left: 1.15rem;
		top: 0.9rem;
		border-style: solid;
		border-width: 0.6rem 0 0.6rem 0.95rem;
		border-color: transparent transparent transparent var(--on-orange);
	}
	.meta {
		color: var(--muted);
		font-size: 0.85rem;
	}
	.r-title {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.15rem;
		line-height: 1.2;
	}
	.featured .r-title {
		font-size: clamp(1.4rem, 2.2vw, 1.9rem);
	}
	.why {
		color: var(--muted);
		font-size: 0.95rem;
	}
	.go {
		margin-top: auto;
		padding-top: 0.6rem;
		color: var(--orange);
		font-weight: 600;
		font-size: 0.95rem;
	}

	.thoughts {
		display: grid;
		justify-items: start;
		gap: 1.5rem;
	}
	.thoughts blockquote {
		margin: 0;
		max-width: 30ch;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(1.6rem, 3.2vw, 2.6rem);
		line-height: 1.15;
		letter-spacing: -0.02em;
	}
	.thoughts blockquote p::before {
		content: '“';
		color: var(--orange);
	}
	.thoughts blockquote p::after {
		content: '”';
		color: var(--orange);
	}
	.thoughts footer {
		font-family: var(--font-body);
		font-weight: 400;
		font-size: 1rem;
		letter-spacing: 0;
		color: var(--muted);
	}

	.gallery ul {
		columns: 3 18rem;
		column-gap: 1rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.gallery li {
		break-inside: avoid;
		margin-bottom: 1rem;
	}
	.gallery figure {
		margin: 0;
	}
	.gallery img {
		width: 100%;
		border-radius: var(--radius-photo);
	}
	.gallery figcaption {
		padding: 0.5rem 0.2rem 0;
		color: var(--muted);
		font-size: 0.875rem;
	}

	.join {
		padding: clamp(2rem, 5vw, 4rem);
		border-radius: calc(var(--radius-photo) * 2);
		background: var(--orange);
		color: var(--on-orange);
	}
	.join p {
		max-width: 50ch;
		font-size: 1.15em;
	}
	.join .button {
		background: var(--on-orange);
		color: var(--text);
	}

	@media (max-width: 860px) {
		.events li {
			grid-template-columns: 1fr;
		}
		.e-where,
		.events li a {
			grid-column: auto;
			grid-row: auto;
		}
		.resource-grid {
			grid-template-columns: 1fr;
		}
		.resource.featured {
			display: flex;
			padding-left: 1.2rem;
		}
		.featured .thumb {
			margin: -1.2rem -1.2rem 0.6rem;
			border-radius: var(--radius-photo) var(--radius-photo) 0 0;
		}
	}
</style>
