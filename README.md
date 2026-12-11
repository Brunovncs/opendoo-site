# opendoo-site

The website for [OpenDoo](https://github.com/Brunovncs/opendoo). Static [Astro](https://astro.build) pages in English
(`/`), Portuguese (`/pt/`), Spanish (`/es/`), French (`/fr/`), Simplified Chinese (`/zh/`) and Japanese (`/ja/`),
deployed on Cloudflare Workers.

```powershell
npm install
npm run dev      # http://localhost:4321
npm run check    # types
npm run build    # dist/
npm run deploy   # build and publish (Wrangler, needs `wrangler login`)
```

- The texts live in `src/i18n.ts`, one block per language.
- `src/data/actions.json` is the action list, taken from the app's catalog (`src/data/catalog.ts` and
  `src/data/catalog-text/` in the OpenDoo repository). Regenerate it when actions are added or renamed.
- The app has no French, Chinese or Japanese yet, so those action texts live in `src/data/actions-more.json`. A new
  action missing there shows in English.
- The download button and the version come from the latest GitHub release, read at build time. A new release shows
  up on the site after the next deploy.

## Statistics and /admin/

`worker/` sits in front of the static files. It takes the page events from `src/lib/track.ts` at `/api/e`, notes
search and AI crawlers, and serves the private dashboard's API at `/api/admin`. The numbers live in the D1 database
`opendoo-site` (`migrations/`) and are anonymous: no cookie id, no IP, a visitor is a hash that changes every day.

- Sign-in is a passkey bound to `opendoo.brunovncs.workers.dev`. For the first one, set the secret
  (`npx wrangler secret put ADMIN_SETUP_TOKEN`), open `/admin/`, paste it, then delete it
  (`npx wrangler secret delete ADMIN_SETUP_TOKEN`). Signing in also stops counting your own visits in that browser.
- A new migration runs with `npx wrangler d1 migrations apply opendoo-site --remote` before the deploy.
- Locally: `npm run build`, `npx wrangler d1 migrations apply opendoo-site --local`, a `.dev.vars` with `ADMIN_DEV=1`
  and `ADMIN_ORIGIN=http://localhost:8787`, then `npx wrangler dev`. `/admin/` opens without a passkey on localhost,
  and pages only send events there when `localStorage["opendoo:track"]` is `"1"`.
- `npx tsc -p worker` checks the worker's types (`npm run check` covers the pages).

MIT License.
