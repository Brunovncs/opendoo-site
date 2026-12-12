import categories from "../data/actions.json";
import type { Lang } from "../i18n";

export interface SiteAction {
  id: string;
  icon: string;
  category: string;
  categoryName: string;
  name: string;
  summary: string;
  description: string;
  can: string[];
  never: string[];
}

type Text = Omit<SiteAction, "id" | "icon" | "category" | "categoryName">;
type Raw = { id: string; icon: string; only?: string; text: Record<Lang, Text> };

/** The actions shown in a language: one that only makes sense in Brazil (boleto, IPVA, Anatel) shows only in Portuguese. */
export function actionsIn(lang: Lang): SiteAction[] {
  return categories.flatMap((c) =>
    (c.actions as Raw[])
      .filter((a) => !a.only || a.only === lang)
      .map((a) => ({ id: a.id, icon: a.icon, category: c.id, categoryName: (c.name as Record<Lang, string>)[lang], ...a.text[lang] })),
  );
}
