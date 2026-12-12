import { actionPath, htmlLang, langs, path, type Lang } from "../i18n";
import { actionsIn } from "./actions";
import { helpAlternates, helpIn } from "./help";

/** A page in each language it exists in. Base.astro writes it as hreflang; the sitemap writes the same. */
export type Alternates = Partial<Record<Lang, string>>;

const where = (make: (lang: Lang) => string | null) => Object.fromEntries(langs.flatMap((l) => (make(l) ? [[l, make(l)]] : []))) as Alternates;

export const homeAlternates: Alternates = path;

export const actionAlternates = (id: string): Alternates => where((l) => (actionsIn(l).some((a) => a.id === id) ? actionPath(l, id) : null));

/** Every indexable page, grouped with its other languages. */
export function pageGroups(): Alternates[] {
  const ids = [...new Set(langs.flatMap((l) => actionsIn(l).map((a) => a.id)))];
  const slugs = [...new Set(langs.flatMap((l) => helpIn(l).map((q) => q.slug)))];
  return [homeAlternates, ...ids.map(actionAlternates), helpAlternates(), ...slugs.map(helpAlternates)];
}

/** hreflang links for one page: none when it exists in a single language, and x-default on the English one. */
export function hreflang(group: Alternates): { lang: string; href: string }[] {
  const versions = langs.flatMap((l) => (group[l] ? [{ lang: htmlLang[l], href: group[l] }] : []));
  if (versions.length < 2) return [];
  return group.en ? [...versions, { lang: "x-default", href: group.en }] : versions;
}
