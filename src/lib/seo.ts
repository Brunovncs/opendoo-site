import { site } from "./site";

/** Fixed ids, so every page can point at the same app, site and author defined on the home page. */
export const ID = {
  website: new URL("/#website", site).href,
  app: new URL("/#app", site).href,
  author: new URL("/#author", site).href,
};

export const author = {
  "@type": "Person",
  "@id": ID.author,
  name: "Bruno Vinicius Veronez de Jesus",
  alternateName: "Bruno Vinicius",
  url: "https://brunovinicius.dev.br",
  sameAs: ["https://github.com/Brunovncs", "https://www.linkedin.com/in/brunoviniciusrp/"],
};

export const abs = (href: string) => new URL(href, site).href;

/** JSON-LD for a <script> tag: "<" escaped so a text can never close it. */
export const ld = (data: object) => JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
