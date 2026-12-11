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

MIT License.
