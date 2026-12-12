// Rebuilds src/data/actions.json from the app's catalog: node scripts/actions.mjs [path to the opendoo repository]
// Node strips the TypeScript types itself; the catalog files only import types.
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const app = resolve(process.argv[2] ?? "../opendoo-software");
const load = (file) => import(pathToFileURL(resolve(app, "src/data", file)).href);

// Rules, prices and documents that exist only in Brazil: these pages and list entries are Portuguese only.
const brazilOnly = new Set(["boleto-verdadeiro", "lembrar-ipva", "operadora-velocidade"]);

const { actions, categories } = await load("catalog.ts");
const text = {};
for (const [lang, file] of [["en", "en"], ["es", "es"], ["fr", "fr"], ["zh", "zh"], ["ja", "ja"]]) {
  const [a, b] = await Promise.all([load(`catalog-text/${file}-a.ts`), load(`catalog-text/${file}-b.ts`)]);
  text[lang] = { categories: a.part.categories, actions: { ...a.part.actions, ...b.part.actions } };
}

const pick = ({ name, summary, description, can, never }) => ({ name, summary, description, can, never });
const out = categories.map((category) => ({
  id: category.id,
  name: { pt: category.name, ...Object.fromEntries(Object.entries(text).map(([lang, t]) => [lang, t.categories[category.id]])) },
  actions: actions
    .filter((action) => action.category === category.id)
    .map((action) => {
      const langs = { pt: pick(action) };
      for (const [lang, t] of Object.entries(text)) {
        const translated = t.actions[action.id];
        if (!translated) throw new Error(`${action.id} has no ${lang} text in the app's catalog`);
        langs[lang] = pick(translated);
      }
      return { id: action.id, icon: action.icon, ...(brazilOnly.has(action.id) && { only: "pt" }), text: langs };
    }),
}));

for (const id of brazilOnly) if (!actions.some((a) => a.id === id)) throw new Error(`${id} is not in the catalog`);
writeFileSync(new URL("../src/data/actions.json", import.meta.url), `${JSON.stringify(out, null, 2)}\n`);
console.log(`${actions.length} actions in ${categories.length} categories`);
