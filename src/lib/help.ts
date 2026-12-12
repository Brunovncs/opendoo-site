import { en } from "../data/help/en";
import { es } from "../data/help/es";
import { fr } from "../data/help/fr";
import { helpMeta, type HelpArticle, type HelpSlug } from "../data/help/index";
import { ja } from "../data/help/ja";
import { pt } from "../data/help/pt";
import { zh } from "../data/help/zh";
import { helpPath, langs, type Lang } from "../i18n";
import type { Alternates } from "./alternates";

const byLang: Record<Lang, Partial<Record<HelpSlug, HelpArticle>>> = { en, pt, es, fr, zh, ja };

export type HelpPage = HelpArticle & { slug: HelpSlug; actions: readonly string[]; related: readonly HelpSlug[]; updated: string };

/** The questions in a language, in the order of helpMeta. */
export function helpIn(lang: Lang): HelpPage[] {
  return (Object.keys(helpMeta) as HelpSlug[]).flatMap((slug) => {
    const text = byLang[lang][slug];
    return text ? [{ ...text, slug, ...helpMeta[slug] }] : [];
  });
}

export const helpAlternates = (slug?: HelpSlug): Alternates =>
  Object.fromEntries(langs.flatMap((l) => (!slug || byLang[l][slug] ? [[l, helpPath(l, slug)]] : [])));

/** Questions whose answer uses this action. */
export const helpFor = (lang: Lang, actionId: string) => helpIn(lang).filter((h) => h.actions.includes(actionId));
