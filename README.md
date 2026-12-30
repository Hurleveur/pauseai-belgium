# PauseAI Belgium website

SvelteKit + mdsvex static site, served from OVH web hosting at <https://pauseai.be>, edited through Sveltia CMS at `/admin/`.

- Content: `src/content/<locale>/home.md` and `src/content/<locale>/pages/*.md`. English is the source; a missing NL or FR page falls back to English with a notice. A heading written as `## Nobody knows how to control it {#control}` gets the id `control` in every language, so links such as `/en/problem/#control` keep working once the heading is translated. Keep the `{#…}` part identical in all three languages; translation leaves it untouched. A photo in a page is `![what the photo shows](/images/name.jpg)` with an `_italic_` caption on the next line. A volunteer's quote with a small portrait is a `<figure class="voice">` holding the `<img>`, a `<blockquote>` and a `<figcaption>` with their first name (see `about.md`). Keep the quote's text on its own lines, with a blank line before and after, inside the `<blockquote>`: the translation Action skips every line that starts with `<`. Put everything after the opening paragraph inside `<details>`, with `Read more` on its own line inside `<summary>`: the page shows only the opening until the reader opens the rest.
- Translations: a GitHub Action (`.github/workflows/translate.yml`, secret `DEEPL`) drafts NL and FR with DeepL whenever English content changes, and commits them to `main`. A redraft reuses the existing translation of every unchanged string, so only new or edited sentences go to DeepL (the run summary gives the counts). A draft has `machine_translated: true` in its frontmatter; visitors see no notice. To mark a page reviewed, set that to `false` (or remove it): the Action then never overwrites it, and lists it as `reviewed-stale` in the run summary when the English changes.
- Photos: `scripts/add-photo.sh <image> <name>` strips metadata and resizes into `static/images/`.
- News highlight: the `news` block in `home.md` shows a photo or video with text under the key points; an empty heading hides it. A video lives in `static/videos/`, with `image` as its cover, and `captions: /videos/name` loads `name.en.vtt`, `name.fr.vtt` and `name.nl.vtt`, each visitor's language shown by default. DeepL does not translate caption files, so all three are written by hand.
- Events: fetched from the two Luma calendars and the [aisafetyevents.com API](https://aisafetyevents.com/developers) at build time (`src/lib/events.server.ts`); the list refreshes on each deploy, and the FTP deploy Action also runs daily. The home page lists every upcoming event on the PauseAI Belgium calendar plus events on the worldwide calendar whose title or location names a Belgian city, and events in Belgium on aisafetyevents.com. An aisafetyevents.com entry is left out when it is cancelled, when its application deadline has passed, or when Luma already has the same title or link. PauseAI's own events have an orange border; the others name their organiser. A recurring event (same title) shows once, linking to its next occurrence. Online events on the worldwide calendar are left out. With none of those, it shows "No event is scheduled yet": add the event on Luma, and it appears after the next deploy (by the next morning, or at once with Actions > FTP deploy > Run workflow).
- Deploys: every push to `main` builds and uploads the site to OVH (see FTP deploy below); there is no deploy limit. Netlify builds are stopped: its site only hosts the CMS login. `netlify.toml` and `scripts/netlify-ignore.sh` are kept in case Netlify builds are turned back on.
- `source/` holds private chat exports and is gitignored. Never commit it.

## Giving someone edit access

Sveltia signs in with GitHub, so every editor needs a free GitHub account.

1. They create an account at <https://github.com/signup>.
2. The repo owner adds them under Settings > Collaborators > Add people, and they accept the emailed invitation.
3. They open <https://pauseai.be/admin/> and click **Sign In with GitHub**.

Before they start, tell them:

- Every save is committed to `main` and goes live within a few minutes.
- GitHub keeps every earlier version, so any edit can be undone.
- A collaborator on this personal repo has full write access to everything in it, code and settings included.

**Sign In with GitHub** goes through Netlify's OAuth provider (a GitHub OAuth App set up under Netlify > Project configuration > Security > OAuth). It asks for the `repo` scope, which covers all of the editor's own repositories, because GitHub OAuth Apps cannot be limited to one repo. An editor who prefers narrower access can use **Sign In with Token** instead, with a fine-grained personal access token. That only works for the repo owner: GitHub does not let a fine-grained token write to a personal repo the user only collaborates on. Moving the repo to a GitHub organisation would lift that limit and allow finer roles.

## FTP deploy

`scripts/ftp-deploy.py` builds the site and uploads it to the OVH web hosting's `www` folder over SFTP. It works with any SFTP or FTP host.

1. Copy `.env.example` to `.env` (gitignored) and fill in the host, user, password, served folder and, for SFTP, the server's key fingerprint (`.env.example` says how to get it). OVH web hosting offers SFTP and plain FTP, not FTPS.
2. Run `scripts/ftp-deploy.py`. It runs `npm run build`, then uploads every file in `build/` with `curl`, refusing a server whose key does not match (`--no-build` uploads the existing build). A full upload takes about 20 seconds. Files removed from the site stay on the server until deleted by hand.

To deploy automatically, add the same values as repo secrets (`FTP_HOST`, `FTP_USER`, `FTP_PASSWORD`, `FTP_REMOTE_DIR`, `FTP_HOST_KEY_SHA256`, optionally `FTP_PROTOCOL` and `FTP_PORT`). `.github/workflows/ftp-deploy.yml` then uploads on every push to `main` and after each Translate run; it skips while `FTP_HOST` is unset. GitHub Actions minutes are the only cost. A deploy that stops with "Host key mismatch" means the server's SSH key is not the pinned one: OVH renewed the keys of every cluster on 28 December 2026, for example. Look for a notice on [OVH's status page](https://web-cloud.status-ovhcloud.com/) and compare the key from two networks before changing `FTP_HOST_KEY_SHA256`.

`scripts/check-https.sh` checks that pauseai.be and www.pauseai.be serve a valid certificate; with `--wait` it retries every 5 minutes and sends a desktop notification once both pass.

On OVH, `static/.htaccess` replaces Netlify's redirect rules: it sends HTTP and www.pauseai.be to <https://pauseai.be>, adds the trailing slash to page addresses, sends `/` to the browser's first language (English otherwise), tells browsers to use HTTPS only (HSTS, one year) and lets them cache the build's hashed files for a year. On a server that ignores `.htaccess`, a JavaScript fallback in `build/index.html` does the language redirect. The CMS login still goes through Netlify's OAuth provider (`site_domain` in `static/admin/config.yml` names the Netlify site), so keep the Netlify site, with builds stopped.

## Development

```sh
npm install
npm run dev
npm run build   # static site in build/
npm run check
npm test        # iCalendar parser, translation round trip
```

Plan and open decisions: `docs/plans/v1-site.md`.

## Licence

- **Code** (everything outside the folders below): MIT, see `LICENSE`.
- **Text** in `src/content/`: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Reuse it freely and credit "PauseAI Belgium".
- **Photos and videos** (`static/images/`, `static/videos/`): not licensed for reuse. They show volunteers who agreed to appear on this site, not elsewhere.
- **Flyers and posters** (`static/materials/`, `flyers/`): print and hand them out as they are, anywhere.
- **The PauseAI name and logo** belong to the international PauseAI movement and are not covered by either licence.
