# PauseAI Belgium website

SvelteKit + mdsvex static site, deployed on Netlify, edited through Sveltia CMS at `/admin/`.

- Content: `src/content/<locale>/home.md` and `src/content/<locale>/pages/*.md`. English is the source; a missing NL or FR page falls back to English with a notice.
- Translations: a GitHub Action (`.github/workflows/translate.yml`, secret `DEEPL`) drafts NL and FR with DeepL whenever English content changes, and commits them to `main`. A draft shows a "translated automatically" notice while its frontmatter has `machine_translated: true`. To mark a page reviewed, set that to `false` (or remove it): the Action then never overwrites it, and lists it as `reviewed-stale` in the run summary when the English changes.
- Photos: `scripts/add-photo.sh <image> <name>` strips metadata and resizes into `static/images/`.
- Events: fetched from the two Luma calendars at build time (`src/lib/events.server.ts`); a daily GitHub Action triggers a Netlify rebuild.
- `source/` holds private chat exports and is gitignored. Never commit it.

```sh
npm install
npm run dev
npm run build   # static site in build/
npm run check
npm test        # iCalendar parser, translation round trip
```

Plan and open decisions: `docs/plans/v1-site.md`.
