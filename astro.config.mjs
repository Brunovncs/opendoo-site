import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { hreflang, pageGroups } from "./src/lib/alternates.ts";

const site = "https://opendoo.app";
// The sitemap's hreflang comes from the same groups as each page's <head> (src/lib/alternates.ts): the plugin's own
// i18n only pairs pages whose path is equal without the language, so /pt/acoes/x/ and /actions/x/ were left alone.
const groupOf = new Map(pageGroups().flatMap((group) => Object.values(group).map((href) => [new URL(href, site).href, group])));

export default defineConfig({
  site,
  integrations: [
    sitemap({
      // /c/ only shows what a shared link carries after the "#": nothing to index.
      filter: (page) => !page.includes("/admin/") && !/\/c\/$/.test(page),
      serialize(item) {
        const group = groupOf.get(item.url);
        const links = group ? hreflang(group).map((v) => ({ lang: v.lang, url: new URL(v.href, site).href })) : [];
        return { ...item, links };
      },
    }),
  ],
});
