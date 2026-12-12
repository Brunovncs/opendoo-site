import type { Lang } from "../../i18n";

/**
 * The help center's questions. What doesn't change with the language lives here; the text is in <lang>.ts, one file per
 * language, typed so that a missing question or field fails `npm run check`.
 */
export const helpMeta = {
  "ai-that-controls-your-pc": { actions: [], related: ["slow-pc", "scam-message", "clean-pc"], updated: "2026-12-11" },
  "slow-pc": { actions: ["pc-lento-real", "analisar-pc"], related: ["clean-pc", "remove-bloatware", "blue-screen"], updated: "2026-12-11" },
  "clean-pc": { actions: ["faxina-disco", "liberar-espaco"], related: ["duplicate-files", "slow-pc", "remove-bloatware"], updated: "2026-12-11" },
  "duplicate-files": { actions: ["duplicados"], related: ["clean-pc", "organize-files-with-ai"], updated: "2026-12-11" },
  "organize-files-with-ai": { actions: ["organizar-documentos", "organizar-downloads"], related: ["duplicate-files", "clean-pc"], updated: "2026-12-11" },
  "remove-bloatware": { actions: ["tirar-bloatware"], related: ["slow-pc", "clean-pc"], updated: "2026-12-11" },
  "blue-screen": { actions: ["telas-azuis"], related: ["slow-pc", "can-my-pc-run-it"], updated: "2026-12-11" },
  "can-my-pc-run-it": { actions: ["pc-aguenta-jogo"], related: ["slow-pc", "blue-screen"], updated: "2026-12-11" },
  "slow-wifi": { actions: ["wifi-lento", "diagnosticar-internet"], related: ["slow-pc", "safe-link"], updated: "2026-12-11" },
  "scam-message": { actions: ["golpe"], related: ["safe-link", "password-leaked", "fake-boleto"], updated: "2026-12-11" },
  "safe-link": { actions: ["conferir-link"], related: ["scam-message", "password-leaked"], updated: "2026-12-11" },
  "password-leaked": { actions: ["senha-vazada"], related: ["scam-message", "safe-link"], updated: "2026-12-11" },
  "fake-boleto": { actions: ["boleto-verdadeiro"], related: ["scam-message", "safe-link"], updated: "2026-12-11", only: "pt" },
  "summarize-youtube-video": { actions: ["resumir-video"], related: ["ai-that-controls-your-pc"], updated: "2026-12-11" },
} as const satisfies Record<string, { actions: readonly string[]; related: readonly string[]; updated: string; only?: Lang }>;

export type HelpSlug = keyof typeof helpMeta;
type OnlyIn<L extends Lang> = { [S in HelpSlug]: (typeof helpMeta)[S] extends { only: infer O } ? (O extends L ? S : never) : S }[HelpSlug];
/** The questions that exist in a language: a Brazil-only one (boleto) only in Portuguese. */
export type HelpSlugIn<L extends Lang> = OnlyIn<L>;

export interface HelpSection {
  heading: string;
  /** Paragraphs. */
  body: string[];
  list?: string[];
}

export interface HelpArticle {
  /** The H1, written the way people search. */
  title: string;
  /** Up to ~60 characters, starting with the question. */
  metaTitle: string;
  /** Up to ~155 characters. */
  description: string;
  /** Two or three sentences that already answer. */
  answer: string;
  /** With OpenDoo, using the action's and the buttons' exact names. */
  steps: string[];
  /** The manual way, the limits, what the AI may and may not touch. */
  sections: HelpSection[];
}

export type HelpTexts<L extends Lang> = Record<HelpSlugIn<L>, HelpArticle>;
