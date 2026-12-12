// Reads dist/ after `npm run build` and fails if an indexable page breaks a basic SEO rule. No dependencies:
// regular expressions are enough for the HTML Astro writes. Run with `npm run check-seo`.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const config = readFileSync(new URL("../astro.config.mjs", import.meta.url), "utf8");
const site = config.match(/const site = "([^"]+)"/)?.[1];
if (!site) throw new Error("astro.config.mjs: no `const site`");

const errors = [];
const fail = (page, message) => errors.push(`${page}: ${message}`);

const walk = (dir) => readdirSync(dir).flatMap((name) => (statSync(join(dir, name)).isDirectory() ? walk(join(dir, name)) : [join(dir, name)]));
const files = walk(dist);
const urlOf = (file) => "/" + relative(dist, file).split(sep).join("/").replace(/index\.html$/, "");
const pages = files.filter((f) => f.endsWith(".html")).map((file) => ({ file, path: urlOf(file), html: readFileSync(file, "utf8") }));

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const attr = (tag, name) => decode(tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? "");
const tags = (html, re) => [...html.matchAll(re)].map((m) => m[0]);

/** Whether a site path is served from dist/ (a page or a file). */
function exists(path) {
  const clean = decodeURIComponent(path.split(/[?#]/)[0]);
  if (clean === "/sitemap.xml") return true; // the worker redirects it (worker/index.ts)
  const target = join(dist, clean);
  if (clean.endsWith("/")) return existsSync(join(target, "index.html"));
  return existsSync(target) || existsSync(join(target, "index.html"));
}

// The sitemap: every <url> with its hreflang links.
const sitemapFiles = files.filter((f) => /sitemap-\d+\.xml$/.test(f));
if (!sitemapFiles.length) fail("sitemap", "no sitemap-N.xml in dist/");
const sitemap = new Map();
for (const file of sitemapFiles) {
  for (const [, body] of readFileSync(file, "utf8").matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = body.match(/<loc>([^<]+)<\/loc>/)?.[1];
    const links = [...body.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/>/g)].map((m) => `${m[1]} ${m[2]}`).sort();
    if (loc) sitemap.set(loc, links);
  }
}

const titles = new Map();
const descriptions = new Map();
const kinds = new Map();
let indexable = 0;

for (const page of pages) {
  const { html, path } = page;
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue;
  if (/<meta http-equiv="refresh"/.test(html)) continue;
  indexable++;
  const url = site + path;

  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "").trim();
  if (!title) fail(path, "empty <title>");
  else titles.set(title, [...(titles.get(title) ?? []), path]);

  const description = attr(tags(html, /<meta name="description"[^>]*>/g)[0] ?? "", "content").trim();
  if (!description) fail(path, "empty meta description");
  else descriptions.set(description, [...(descriptions.get(description) ?? []), path]);

  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) fail(path, `${h1} <h1>`);

  const canonical = attr(tags(html, /<link rel="canonical"[^>]*>/g)[0] ?? "", "href");
  if (canonical !== url) fail(path, `canonical ${canonical || "(none)"} should be ${url}`);

  const head = tags(html, /<link rel="alternate" hreflang="[^"]*"[^>]*>/g).map((t) => `${attr(t, "hreflang")} ${attr(t, "href")}`).sort();
  for (const link of head) {
    const href = link.split(" ")[1];
    if (!href.startsWith(site + "/") || !exists(href.slice(site.length))) fail(path, `hreflang to a missing page: ${link}`);
  }
  if (!sitemap.has(url)) fail(path, "not in the sitemap");
  else if (sitemap.get(url).join("|") !== head.join("|")) fail(path, `sitemap hreflang differs from <head>:\n    head:    ${head.join(", ") || "(none)"}\n    sitemap: ${sitemap.get(url).join(", ") || "(none)"}`);

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(json);
    } catch (e) {
      fail(path, `JSON-LD isn't valid JSON (${e.message})`);
    }
  }

  for (const tag of tags(html, /<a\s[^>]*href="[^"]*"[^>]*>/g)) {
    let href = attr(tag, "href");
    if (href.startsWith(site)) href = href.slice(site.length) || "/";
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    if (!exists(href)) fail(path, `broken internal link ${href}`);
  }

  const lang = path.match(/^\/(pt|es|fr|zh|ja)\//)?.[1] ?? "en";
  const kind = /\/(acoes|acciones|actions)\/[^/]+\/$/.test(path) ? "action" : /\/(help|ajuda|ayuda|aide)\/$/.test(path) ? "help index" : /\/(help|ajuda|ayuda|aide)\/[^/]+\/$/.test(path) ? "help" : path === "/" || /^\/(pt|es|fr|zh|ja)\/$/.test(path) ? "home" : "other";
  const key = `${kind}|${lang}`;
  kinds.set(key, (kinds.get(key) ?? 0) + 1);
}

for (const [title, where] of titles) if (where.length > 1) fail(where.join(", "), `same <title> "${title}"`);
for (const [description, where] of descriptions) if (where.length > 1) fail(where.join(", "), `same description "${description.slice(0, 60)}…"`);
for (const loc of sitemap.keys()) if (!pages.some((p) => site + p.path === loc)) fail(loc, "in the sitemap but not built");

const langsSeen = ["en", "pt", "es", "fr", "zh", "ja"];
const kindsSeen = ["home", "action", "help index", "help", "other"];
console.log(`${indexable} indexable pages, ${sitemap.size} sitemap URLs\n`);
console.log(["".padEnd(11), ...langsSeen.map((l) => l.padStart(5))].join(""));
for (const kind of kindsSeen) console.log([kind.padEnd(11), ...langsSeen.map((l) => String(kinds.get(`${kind}|${l}`) ?? 0).padStart(5))].join(""));

if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("\nOK: titles, descriptions, H1, canonical, hreflang, sitemap, JSON-LD and internal links.");
