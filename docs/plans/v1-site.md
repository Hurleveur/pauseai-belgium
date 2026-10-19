# Plan: PauseAI Belgium site, first version

## Decisions (2026-10-19, with Alexandre)

- Stack: SvelteKit + mdsvex, like pauseai.info and pauseia.fr. Static build (`adapter-static`) on Netlify.
- Languages: EN, NL, FR under `/en/`, `/nl/`, `/fr/`. English is the source; NL and FR are DeepL drafts that a translator reviews. Netlify `Language=` redirects send `/` to the visitor's language.
- CMS: Sveltia CMS at `/admin/`, GitHub backend, i18n structure `multiple_folders`. DeepL runs in a GitHub Action, not in the CMS (Sveltia disabled its DeepL integration).
- Look: close to the planned global refresh (dark plum, PauseAI orange, bold geometric sans, full-bleed protest photo hero, rounded photo cards). Reference screenshot from Alexandre, not in the repo.
- Repo: `Hurleveur/pauseai-belgium`, private for now.
- Source material lives in `source/` (gitignored): WhatsApp exports of "PauseAI Belgium" and "PauseAI Discussion (previously PauseCon Brussels 2026)" with images. Nothing from `source/` is published unless chosen for the site and copied into `static/`.

## Home page asks

- Hero background: a strong recent photo (latest protest or PauseCon Brussels).
- A section of videos and resources: recent, important or informative only.
- A gallery of chapter photos.
- Alexandre's essay "I think AI is the most pressing issue of our time" (hurleveur.github.io/alignment/...) on its own page, linked from home.
- Armand's pamphlets (sent as images in the Belgium chat) turned into site content.

## Chunks

### 1. Content inventory (Sonnet subagent)

- Reads: `source/whatsapp/*/chat.md`, `source/whatsapp/*/media/*`.
- Writes: `source/inventory.md` only (gitignored, holds private chat content).
- Output: pamphlets (file, transcription, which topic), PauseCon Brussels photos, protest photos with dates, best hero candidates, links to videos/articles shared in the chats, chapter facts (events, actions, dates).
- Done-check: every listed file path exists; every pamphlet has a full transcription.
- Status: done 2026-10-19. No PauseCon Brussels photos exist in either chat.

### 2. Resource curation (Sonnet subagent)

- Writes: `source/resources.md`.
- Output: 8–12 videos and readings, each with URL checked live, date, one-line why. Bias to 2025–2026 and to primary sources.
- Done-check: every URL answers 200.
- Status: done 2026-10-19; 12 resources on the home page.

### 3. Scaffold (Opus, inline)

- Files: SvelteKit project at repo root, `src/routes/[lang]/...`, `src/content/{en,nl,fr}/`, `static/admin/` (Sveltia), `netlify.toml`.
- Done-check: `npm run build` passes; `/en/`, `/nl/`, `/fr/` and `/admin/` exist in `build/`; missing NL/FR pages fall back to EN.
- Status: done 2026-10-19. Content lives in `src/content/<locale>/home.md` and `src/content/<locale>/pages/*.md`.

### 4. Design and pages (Opus, inline)

- Home (hero, intro, pamphlet-derived sections, resources, gallery, essay teaser), essay page, join/contact.
- Done-check: build passes; screenshots at 1280 and 390 px reviewed; keyboard focus visible; reduced motion respected.
- Status: done 2026-10-19 in English (problem, proposal, why-i-joined, join). Photos go through `scripts/add-photo.sh` (strips metadata). The why-i-joined and flyers pages were taken off on 2026-10-19; both are in git history.

### 5. DeepL action

- `.github/workflows/translate.yml` + `scripts/translate.ts`, repo secret `DEEPL`.
- Status: built 2026-10-19; markdown/URL round trip tested on all English content with a stand-in translator. First real DeepL run: see the Actions tab.

### 6. Deploy (later, ask first)

- Netlify site, OVH DNS records for pauseai.be, Sveltia GitHub OAuth.

## Open with Alexandre

- Consent from people visible in published photos (all gallery photos show faces).
- The proposal page's "Why Belgium has a role" section is a Claude draft; needs group approval.
- The AI Impacts "10%" figure is left off the site until its source and date are checked.
- PauseCon Brussels photos: ask the organisers or the PauseAI Instagram.
- Hosting: Netlify's free plan allows 20 production deploys a month (15 of 300 credits each) and pauses the site at zero; 59 credits were left on 2026-10-19. The daily events rebuild is disabled for that reason, so new Luma events appear only on the next deploy. Moving to Cloudflare Pages (500 free builds a month) is deferred: it needs Sveltia's own login service and a small Pages Function for the language redirect on `/`, since Cloudflare's `_redirects` cannot match on language.
