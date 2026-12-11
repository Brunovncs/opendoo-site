import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://opendoo.brunovncs.workers.dev",
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/admin/"),
      i18n: {
        defaultLocale: "en",
        locales: { en: "en", pt: "pt-BR", es: "es", fr: "fr", zh: "zh-CN", ja: "ja" },
      },
    }),
  ],
});
