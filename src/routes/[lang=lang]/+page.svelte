<script lang="ts">
	import { tick } from 'svelte';
	import { localeNames, locales, t } from '#lib/i18n.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const home = $derived(data.home);
	const lang = $derived(data.lang);
	// Videos first; reading has no thumbnail, so it gets its own row.
	const videos = $derived(home.resources.filter((r) => r.youtube_id));
	const reads = $derived(home.resources.filter((r) => !r.youtube_id));

	// Longer titles get more, smaller lines: 39 characters take 3, 66 take 4.
	const titleLines = $derived(Math.round(Math.sqrt(home.hero.heading.length / 4)));

	// One line for the question, one for the answer; French puts a space before "?", which must not break.
	const joinTitle = $derived(home.join.heading.replace(' ?', '\u00A0?').match(/[^?]+\??/g));

	// A row with copies of its cards on each side loops: it starts on the real cards, and once
	// scrolling stops inside a copy it jumps to the same place among the real ones. Copies are
	// added after load, so search engines and readers without JavaScript get each card once.
	let looping = $state(false);
	let scrollEnd: ReturnType<typeof setTimeout>;
	const loops = (count: number) => count > 3;
	const copyWidth = (row: HTMLElement, count: number) => {
		const cards = row.children as HTMLCollectionOf<HTMLElement>;
		return cards[count].offsetLeft - cards[0].offsetLeft;
	};
	const startLoop = (row: HTMLElement, count: number) => {
		if (!loops(count)) return;
		looping = true;
		tick().then(() => row.scrollTo({ left: copyWidth(row, count), behavior: 'instant' }));
	};
	// shortcut: one timer for both rows, a row left mid-copy wraps on its next scroll.
	const wrapAfterScroll = (row: HTMLElement, count: number) => {
		if (!looping || !loops(count)) return;
		clearTimeout(scrollEnd);
		scrollEnd = setTimeout(() => {
			const width = copyWidth(row, count);
			const shift = row.scrollLeft < width ? width : row.scrollLeft > width * 2 - 2 ? -width : 0;
			if (shift) row.scrollTo({ left: row.scrollLeft + shift, behavior: 'instant' });
		}, 150);
	};
	const scrollRow = (e: MouseEvent & { currentTarget: HTMLElement }, direction: number) => {
		const row = e.currentTarget.parentElement?.querySelector<HTMLElement>('.resource-grid');
		const cards = row?.children as HTMLCollectionOf<HTMLElement> | undefined;
		if (cards) row?.scrollBy({ left: direction * (cards[1].offsetLeft - cards[0].offsetLeft) });
	};

	// Luma's location for an online call is a sign-up note in English; say where it happens instead.
	const where = (location: string) =>
		/^(online|https?:)|\bzoom\b/i.test(location) ? t(lang, 'event_online') : location;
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
		<div>
			<h1 style:--title-lines={titleLines} style:--title-chars={home.hero.heading.length}>
				{home.hero.heading}
			</h1>
			<p class="lead">{home.hero.lead}</p>
			<div class="actions">
				<a class="button" href={home.hero.cta_href}>{home.hero.cta_label}</a>
			</div>
		</div>
		<!-- In the hero so the next events are on the first screen, without scrolling. -->
		<aside class="hero-events" aria-labelledby="hero-events-title">
			<h2 id="hero-events-title">{t(lang, 'events')}</h2>
			{#if data.events.length}
				<ul>
					{#each data.events as e (e.title + e.start)}
						<li>
							<a
								class:ours={e.organiser === undefined}
								href={e.url || data.calendars.chapter}
								rel="noopener"
							>
								<time datetime={e.start}>{when(e.start)}</time>
								<span class="e-title">{e.title}</span>
								<span class="e-where">{where(e.location)}</span>
								{#if e.organiser}
									<span class="e-where">{t(lang, 'event_by')} {e.organiser}</span>
								{/if}
							</a>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="e-empty">{t(lang, 'events_empty')}</p>
			{/if}
			<p class="cals">
				<a class="button ghost" href={data.calendars.chapter} rel="noopener"
					>{t(lang, 'cal_chapter')}</a
				>
				<a class="button ghost" href={data.calendars.global} rel="noopener"
					>{t(lang, 'cal_global')}</a
				>
			</p>
			<p class="e-submit">
				<a href={data.calendars.aiSafety} rel="noopener">{t(lang, 'cal_ai_safety')}</a>
			</p>
			<!-- Luma's calendar page has a Submit Event button; we approve each one there. -->
			<p class="e-submit">
				{t(lang, 'events_submit')}
				<a href={data.calendars.chapter} rel="noopener">{t(lang, 'events_submit_link')}</a>
			</p>
		</aside>
	</div>
</section>

{#if data.fallback}
	<p class="wrap notice" lang="en">{t(lang, 'untranslated')}</p>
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

{#if home.news?.heading}
	<section class="wrap news" aria-labelledby="news-title">
		<figure>
			{#if home.news.video}
				<!-- preload="none": only the poster loads until a visitor presses play. -->
				<!-- svelte-ignore a11y_media_has_caption: the caption tracks come from the #each below, which the check cannot see. -->
				<video
					src={home.news.video}
					poster={home.news.image}
					aria-label={home.news.alt}
					controls
					playsinline
					preload="none"
				>
					<!-- One file per language, <captions>.<locale>.vtt; the page's own language is shown by default. -->
					{#each home.news.captions ? locales : [] as l (l)}
						<track
							kind="captions"
							srclang={l}
							label={localeNames[l]}
							src="{home.news.captions}.{l}.vtt"
							default={l === lang}
						/>
					{/each}
				</video>
			{:else}
				<img src={home.news.image} alt={home.news.alt} loading="lazy" />
			{/if}
			<figcaption>{home.news.credit}</figcaption>
		</figure>
		<div>
			<h2 id="news-title">{home.news.heading}</h2>
			<p>{home.news.body}</p>
			<p class="news-links">
				{#each home.news.links ?? [] as link, i (link.href)}
					<a class="button ghost" href={link.href} rel="noopener">{link.label}</a>
				{/each}
			</p>
		</div>
	</section>
{/if}

{#if home.resources.length}
	<section class="wrap resources" aria-labelledby="resources-title">
		<h2 id="resources-title">{t(lang, 'resources')}</h2>
		{#snippet card(r: (typeof home.resources)[number], copy = false)}
			<a
				class="resource"
				href={r.url}
				rel="noopener"
				aria-hidden={copy || undefined}
				tabindex={copy ? -1 : undefined}
			>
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
				<div class="resource-row">
					<div
						class="resource-grid"
						use:startLoop={group.length}
						onscroll={(e) => wrapAfterScroll(e.currentTarget, group.length)}
					>
						{#if looping && loops(group.length)}
							{#each group as r (r.url)}
								{@render card(r, true)}
							{/each}
						{/if}
						{#each group as r (r.url)}
							{@render card(r)}
						{/each}
						{#if looping && loops(group.length)}
							{#each group as r (r.url)}
								{@render card(r, true)}
							{/each}
						{/if}
					</div>
					{#if loops(group.length)}
						<button
							class="row-arrow previous"
							aria-label={t(lang, 'previous')}
							onclick={(e) => scrollRow(e, -1)}
							><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"
								><path
									d="M14.5 6l-6 6 6 6"
									fill="none"
									stroke="currentColor"
									stroke-width="2.25"
									stroke-linecap="round"
									stroke-linejoin="round"
								/></svg
							></button
						>
						<button
							class="row-arrow next"
							aria-label={t(lang, 'next')}
							onclick={(e) => scrollRow(e, 1)}
							><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"
								><path
									d="M9.5 6l6 6-6 6"
									fill="none"
									stroke="currentColor"
									stroke-width="2.25"
									stroke-linecap="round"
									stroke-linejoin="round"
								/></svg
							></button
						>
					{/if}
				</div>
			{/if}
		{/each}
	</section>
{/if}

<section class="wrap thoughts" aria-labelledby="thoughts-title">
	<h2 id="thoughts-title">{home.thoughts.heading}</h2>
	<div class="voices">
		{#each home.thoughts.voices as voice (voice.name)}
			<figure>
				<img src={voice.image} alt="" width="320" height="320" loading="lazy" />
				<blockquote>{voice.quote}</blockquote>
				<figcaption>{voice.name}</figcaption>
			</figure>
		{/each}
	</div>
	<a class="button ghost" href={home.thoughts.link_href}>{home.thoughts.link_label}</a>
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
	<h2>
		{#each joinTitle as sentence (sentence)}<span>{sentence}</span>{' '}{/each}
	</h2>
	<div>
		<p>{home.join.body}</p>
		<p class="join-actions">
			<a class="button" href={home.join.cta_href}>{home.join.cta_label}</a>
			{#if home.join.link_href}
				<a class="button ghost" href={home.join.link_href}>{home.join.link_label}</a>
			{/if}
		</p>
	</div>
</section>

<style>
	.hero {
		position: relative;
		min-height: 100vh;
		display: flex;
		align-items: flex-end;
		/* From the viewport alone: `cover` would zoom the photo with the text, which is longer in some languages. The photo is 16:9. */
		--photo-width: max(100vw, 100vh * 16 / 9);
		--photo-size: var(--photo-width) calc(var(--photo-width) * 9 / 16);
		--wash: linear-gradient(
			90deg,
			rgb(var(--bg-rgb) / 0.92) 0%,
			rgb(var(--bg-rgb) / var(--hero-mid)) 45%,
			rgb(var(--bg-rgb) / var(--hero-end)) 100%
		);
		background:
			/* Under the site header, so its links stay readable over the photo. */
			linear-gradient(
				180deg,
				rgb(var(--bg-rgb) / 0.95) 0%,
				rgb(var(--bg-rgb) / 0.92) 3.5rem,
				transparent 9rem
			),
			var(--wash),
			linear-gradient(0deg, var(--bg) 0%, transparent 16rem),
			linear-gradient(0deg, var(--bg) 0%, transparent 25%) center top / var(--photo-size) no-repeat,
			var(--hero) center top / var(--photo-size) no-repeat;
	}
	.hero-inner {
		display: grid;
		grid-template-columns: 1fr minmax(18rem, 24rem);
		align-items: end;
		gap: 3rem;
		padding-block: 9rem 5rem;
	}
	.hero-events h2 {
		margin: 0 0 0.8rem;
		font-size: 1.25rem;
	}
	/* Room for two cards; a third scrolls. */
	.hero-events ul {
		display: grid;
		gap: 0.8rem;
		max-height: 22rem;
		overflow-y: auto;
		scroll-snap-type: y mandatory;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.hero-events li {
		scroll-snap-align: start;
	}
	.hero-events li a {
		display: grid;
		gap: 0.25rem;
		padding: 1rem 1.2rem;
		border: 1px solid var(--line);
		border-radius: var(--radius-photo);
		background: rgb(var(--bg-rgb) / 0.8);
		backdrop-filter: blur(8px);
		color: var(--text);
		text-decoration: none;
	}
	/* PauseAI's own events; the others name their organiser. */
	.hero-events li a.ours {
		border: 2px solid var(--orange);
	}
	.hero-events li a:hover {
		background: var(--bg-hover);
	}
	/* Side by side, equal halves; longer labels wrap inside the button. */
	.hero-events .cals {
		display: grid;
		grid-template-columns: 1fr 1fr;
		align-items: stretch;
		margin-bottom: 0;
	}
	.hero-events .button {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0.8em 1em;
		line-height: 1.25;
		text-align: center;
	}
	.hero-events .e-submit {
		margin: 0.9rem 0 0;
		color: var(--muted);
		font-size: 0.9rem;
	}
	.hero-events time {
		color: var(--link);
		font-weight: 600;
		font-size: 0.9rem;
	}
	.hero h1,
	.lead,
	.hero-events h2 {
		text-shadow:
			0 0 0.25rem rgb(var(--bg-rgb) / 0.7),
			0 0 0.9rem rgb(var(--bg-rgb) / 0.7),
			0 0 2rem rgb(var(--bg-rgb) / 0.5);
	}
	.hero h1 {
		max-width: 18ch;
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
	/* Same height as the calendar buttons, which it lines up with. */
	.actions .button {
		line-height: 1.25;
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

	.e-title {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.2rem;
	}
	.e-where {
		color: var(--muted);
		font-size: 0.95rem;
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

	/* Photo and text side by side, the photo first so the crowd is seen before the words. */
	.news {
		display: grid;
		grid-template-columns: 3fr 2fr;
		align-items: center;
		gap: clamp(2rem, 4vw, 4rem);
	}
	.news figure {
		margin: 0;
	}
	.news img,
	.news video {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: auto 16 / 9;
		border-radius: var(--radius-photo);
	}
	.news figcaption {
		padding: 0.5rem 0.2rem 0;
		color: var(--muted);
		font-size: 0.8rem;
	}
	.news h2 {
		font-size: clamp(1.6rem, 2.6vw, 2.2rem);
	}
	.news p {
		color: var(--muted);
	}
	.news-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-top: 1.5rem;
	}

	.resource-row {
		position: relative;
	}
	.resource-row + .resource-row {
		margin-top: 1.5rem;
	}
	/* One line per kind, so a long list does not push the photos down; the next card peeks in to show there is more. */
	.resource-grid {
		display: grid;
		grid-auto-flow: column;
		grid-auto-columns: calc((100% - 3rem) / 3.15);
		gap: 1.5rem;
		overflow-x: auto;
		overscroll-behavior-x: contain;
		scroll-snap-type: x mandatory;
		scrollbar-width: none;
	}
	.resource-grid::-webkit-scrollbar {
		display: none;
	}
	@media (prefers-reduced-motion: no-preference) {
		.resource-grid {
			scroll-behavior: smooth;
		}
	}
	.row-arrow {
		position: absolute;
		top: 50%;
		width: 2.5rem;
		height: 2.5rem;
		translate: 0 -50%;
		display: grid;
		place-items: center;
		padding: 0;
		border: 1px solid var(--line);
		border-radius: 50%;
		background: var(--bg-raised);
		color: var(--text);
		box-shadow: 0 4px 14px rgb(0 0 0 / 0.18);
		cursor: pointer;
	}
	.row-arrow:hover {
		background: var(--bg-hover);
		border-color: var(--muted);
	}
	/* In the page gutter, clear of the card text. */
	.row-arrow.previous {
		left: calc(var(--gutter) * -0.8);
	}
	.row-arrow.next {
		right: calc(var(--gutter) * -0.8);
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
		scroll-snap-align: start;
		transition: background 150ms ease-out;
	}
	.resource:hover {
		background: var(--bg-hover);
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
		transition: scale 300ms ease-out;
	}
	@media (prefers-reduced-motion: no-preference) {
		.resource:is(:hover, :focus-visible) .thumb img {
			scale: 1.04;
		}
	}
	.play {
		position: absolute;
		left: 1rem;
		bottom: 1rem;
		width: 3rem;
		height: 3rem;
		border-radius: 50%;
		/* Over the photo in both themes, so a fixed dark scrim; orange only once the card is pointed at. */
		background: rgb(20 17 26 / 0.6);
		backdrop-filter: blur(6px);
		box-shadow: inset 0 0 0 1.5px rgb(255 255 255 / 0.35);
		transition: background 150ms ease-out;
	}
	.resource:is(:hover, :focus-visible) .play {
		background: var(--orange);
		box-shadow: none;
	}
	.play::after {
		content: '';
		position: absolute;
		left: 1.15rem;
		top: 0.9rem;
		border-style: solid;
		border-width: 0.6rem 0 0.6rem 0.95rem;
		border-color: transparent transparent transparent #fff;
		transition: border-color 150ms ease-out;
	}
	.resource:is(:hover, :focus-visible) .play::after {
		border-left-color: var(--on-orange);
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
	.why {
		color: var(--muted);
		font-size: 0.95rem;
	}
	.go {
		margin-top: auto;
		padding-top: 0.6rem;
		color: var(--link);
		font-weight: 600;
		font-size: 0.95rem;
	}

	.voices {
		display: grid;
		gap: 2.5rem 4rem;
		margin-bottom: 2rem;
	}
	.voices figure {
		display: grid;
		grid-template-columns: 4rem 1fr;
		gap: 0.8rem 0.9rem;
		align-items: center;
		margin: 0;
	}
	.voices img {
		width: 100%;
		height: auto;
		border-radius: var(--radius-photo);
	}
	.voices figcaption {
		grid-area: 1 / 2;
		font-weight: 700;
	}
	.voices blockquote {
		grid-column: 1 / -1;
		max-width: 50ch;
		margin: 0;
	}
	/* Side by side on a wide screen, with room for a larger portrait beside the words. */
	@media (min-width: 861px) {
		.voices {
			grid-template-columns: 1fr 1fr;
		}
		.voices figure {
			grid-template-columns: 8rem 1fr;
			grid-template-rows: auto 1fr;
			gap: 0.5rem 1.4rem;
			align-items: start;
		}
		.voices img {
			grid-row: 1 / 3;
		}
		.voices figcaption {
			grid-area: 2 / 2;
		}
		.voices blockquote {
			grid-area: 1 / 2;
		}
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
		/* Holds a place until the photo arrives: at zero height all of them count as near the screen, so lazy loading fetches them together. */
		aspect-ratio: auto 16 / 9;
		border-radius: var(--radius-photo);
	}
	.gallery figcaption {
		padding: 0.5rem 0.2rem 0;
		color: var(--muted);
		font-size: 0.875rem;
	}

	/* The closing call sits on the page itself: a large title on the left, what to do about it on the right. */
	.join {
		display: grid;
		grid-template-columns: 1.15fr 1fr;
		align-items: center;
		gap: 1.5rem clamp(2rem, 5vw, 5rem);
	}
	.join h2 {
		margin: 0;
		font-size: clamp(2.2rem, 4vw, 3.4rem);
		line-height: 1.05;
	}
	.join h2 span {
		display: block;
		text-wrap: balance;
	}
	.join p {
		max-width: 50ch;
		margin-top: 0;
		font-size: 1.15em;
	}
	.join .join-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-bottom: 0;
		font-size: 1em;
	}

	/* The title block is as tall as three full-size lines in every language, and the lead keeps room for its longest translation, so the title starts and ends at the same height. The width, in em, gives each title its line count at any window size. */
	@media (min-width: 861px) {
		/* Side by side, one even tint covers the photo; the text blocks add a light wash that fades out slowly, so no part of the photo looks lit. */
		.hero {
			--wash: linear-gradient(rgb(var(--bg-rgb) / 0.32) 0 0);
			isolation: isolate;
			overflow: clip;
		}
		.hero-inner > * {
			position: relative;
		}
		.hero-inner > ::before {
			content: '';
			position: absolute;
			z-index: -1;
			pointer-events: none;
		}
		.hero-inner > :first-child::before {
			inset: -100vh -24rem -100vh -100vw;
			background: linear-gradient(270deg, transparent, rgb(var(--bg-rgb) / 0.5) 36rem);
		}
		.hero-events::before {
			inset: -12rem -100vw -100vh -24rem;
			background: linear-gradient(transparent, rgb(var(--bg-rgb) / 0.8) 24rem);
			mask-image: linear-gradient(90deg, transparent, #000 24rem);
		}
		.hero-inner {
			padding-top: 7.5rem;
		}
		.hero h1 {
			--title-size: min(5.5rem, 6.5vw, 12vh);
			max-width: calc(var(--title-chars) / var(--title-lines) * 0.66em);
			margin-bottom: calc(var(--title-size) / 2);
			/* Capped so a short title stays close in size to the others; its line spacing fills the block. */
			font-size: min(var(--title-size) * 0.86, var(--title-size) * 3 / var(--title-lines));
			line-height: calc(var(--title-size) * 3.15 / var(--title-lines));
		}
		.lead {
			min-height: 5lh;
		}
	}

	@media (max-width: 860px) {
		.hero-inner {
			grid-template-columns: 1fr;
			padding-block: 9rem 3rem;
		}
		/* Edge to edge, so a card can be swiped from the side of the screen. */
		.resource-grid {
			grid-auto-columns: min(80%, 22rem);
			gap: 1rem;
			margin-inline: calc(var(--gutter) * -1);
			padding-inline: var(--gutter);
			scroll-padding-inline: var(--gutter);
		}
		.row-arrow {
			display: none;
		}
		.news,
		.join {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 620px) {
		.hero-inner {
			padding-top: 7rem;
		}
	}
</style>
