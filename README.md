# opendoo-site

The website for [OpenDoo](https://github.com/Brunovncs/opendoo). Static [Astro](https://astro.build) pages in English
(`/`), Portuguese (`/pt/`), Spanish (`/es/`), French (`/fr/`), Simplified Chinese (`/zh/`) and Japanese (`/ja/`),
deployed on Cloudflare Workers at **https://opendoo.app**.

```powershell
npm install
npm run dev      # http://localhost:4321
npm run check    # types
npm test         # the worker's address rules (node --test)
npm run build    # dist/
npm run check-seo # reads dist/: titles, descriptions, H1, canonical, hreflang, sitemap, JSON-LD, internal links
npm run deploy   # build, check-seo and publish (Wrangler, needs `wrangler login`)
```

- The texts live in `src/i18n.ts`, one block per language.
- `src/data/actions.json` is the action list in the six languages, generated from the app's catalog:
  `node scripts/actions.mjs ../opendoo-software` after actions are added or renamed. Actions that only make sense in
  Brazil (`brazilOnly` in the script) show only in Portuguese.
- Each action has a page per language (`src/pages/[...action].astro`: `/actions/<id>/`, `/pt/acoes/<id>/`…). `/c/`
  and `/<lang>/c/` show a collection shared from the app; the list is in the URL's `#`, so it never reaches the worker.
- The help center (`src/pages/[...help].astro`: `/help/`, `/pt/ajuda/`, `/es/ayuda/`, `/fr/aide/`…) answers what
  people search for. Each question is in `src/data/help/<lang>.ts`, typed by `src/data/help/index.ts`, so a missing
  translation fails `npm run check`; what doesn't change with the language (the actions that answer it, related
  questions, date, Brazil-only) is `helpMeta` there. Every sentence about what OpenDoo does has to match the app's
  catalog, and each page teaches the manual way and the limits too. `node scripts/help-words.mjs <lang>` counts words
  (350 to 800 per question).
- hreflang comes from one place, `src/lib/alternates.ts`: each page's `<head>` and the sitemap (`astro.config.mjs`)
  both read it, because the sitemap plugin alone can't pair `/pt/acoes/x/` with `/actions/x/`.
- The address is written once, `site` in `astro.config.mjs` (`src/lib/site.ts` reads it). `/llms.txt`, `/llms-full.txt`
  (`src/lib/llms.ts`), `robots.txt` (`src/pages/robots.txt.ts`) and the sitemap come with the build; `/sitemap.xml` redirects to `/sitemap-index.xml`
  (`worker/index.ts`). `public/_headers` lets browsers keep the hashed files under `/_astro` for good.
- The download button and the version come from the latest GitHub release, read at build time. A new release shows
  up on the site after the next deploy.

## Addresses

`opendoo.app` and `www.opendoo.app` are custom domains of the Worker (`routes` in `wrangler.jsonc`; the deploy creates
their DNS records and certificates). `opendoo.brunovncs.workers.dev` stays on. `worker/hosts.ts` sends GET and HEAD
page requests on `www` and `workers.dev` to `https://opendoo.app` with a 301, same path and query, but never `/api/*`
(every installed app before the move posts to `https://opendoo.brunovncs.workers.dev/api/app/…` and doesn't follow
redirects). The three addresses count as the site itself in the statistics.

## Statistics and /admin/

`worker/` sits in front of the static files. It takes the page events from `src/lib/track.ts` at `/api/e`, notes
search and AI crawlers, and serves the private dashboard's API at `/api/admin`. The numbers live in the D1 database
`opendoo-site` (`migrations/`) and are anonymous: no cookie id, no IP, a visitor is a hash that changes every day.

- Sign-in is a passkey bound to the host in `ADMIN_ORIGIN` (`https://opendoo.app`, also the default). Signing in also
  stops counting your own visits in that browser.
- A new passkey, when none exists (the first one, or after a move to another host, since a passkey can't follow one):
  1. `npx wrangler secret put ADMIN_SETUP_TOKEN` with a long random value.
  2. If an old passkey is still in `admin_credentials`, move it aside so setup opens (`create table … as select`, then
     `delete from admin_credentials; delete from admin_sessions`). The workers.dev passkey from before the move is kept
     in `admin_credentials_workers_dev`.
  3. Open `https://opendoo.app/admin/`, paste the token and register the passkey.
  4. `npx wrangler secret delete ADMIN_SETUP_TOKEN`.
- `/api/app/ping` and `/api/app/report` (what the app sends, `worker/app.ts`) take only the app's JSON shape and size.
  Cloudflare's rate limiter caps them per network (`ratelimits` in `wrangler.jsonc`; its `namespace_id`s must be unique
  in the account), and D1 caps pings per install per day and both per day.
- A new migration runs with `npx wrangler d1 migrations apply opendoo-site --remote` before the deploy.
- Locally: `npm run build`, `npx wrangler d1 migrations apply opendoo-site --local`, a `.dev.vars` with `ADMIN_DEV=1`
  and `ADMIN_ORIGIN=http://localhost:8787`, then `npx wrangler dev`. `/admin/` opens without a passkey on localhost,
  and pages only send events there when `localStorage["opendoo:track"]` is `"1"`.
- `npx tsc -p worker` checks the worker's types (`npm run check` covers the pages).

MIT License.
