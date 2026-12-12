import { actionPath, helpPath, langs, path, repoUrl, texts } from "../i18n";
import { actionsIn, type SiteAction } from "./actions";
import { helpIn } from "./help";
import { latestRelease } from "./release";
import { abs } from "./seo";

/**
 * The site as plain text for AI assistants (llmstxt.org), in English. /llms.txt is the short index; /llms-full.txt
 * carries every action's full text and every help answer. Facts only: each line comes from the app's catalog or the help data.
 */
export async function llmsTxt(full: boolean) {
  const t = texts.en;
  const release = await latestRelease();
  const actions = actionsIn("en");
  const brazil = actionsIn("pt").filter((a) => !actions.some((b) => b.id === a.id));
  const action = (a: SiteAction, lang: "en" | "pt" = "en") =>
    full
      ? [`### ${a.name}`, "", `${abs(actionPath(lang, a.id))}`, "", a.description, "", "The AI can:", ...a.can.map((c) => `- ${c}`), ...(a.never.length ? ["", "It never:", ...a.never.map((n) => `- ${n}`)] : []), ""]
      : [`- [${a.name}](${abs(actionPath(lang, a.id))}): ${a.summary}`];
  const questions = helpIn("en");

  return [
    "# OpenDoo",
    "",
    `> ${t.description}`,
    "",
    "OpenDoo is a free, open source (MIT) app for Windows 10 and 11. It runs ready-made actions with an AI the person connects: the subscription they already have (ChatGPT, Gemini, Claude, GitHub Copilot, Cursor or OpenCode), a local model that runs on the PC (LM Studio or Ollama), OpenRouter, or an API key (Anthropic, OpenAI or Google). Each action lists exactly which tools the AI may use. Reading can happen on its own; nothing on the PC changes until the person approves it on a card or a plan. Personal files it removes go to the Recycle Bin, Windows changes can be undone, and API keys stay in Windows Credential Manager.",
    "",
    "Requirements: Windows 10 or 11 and a connected AI. What the AI reads goes to the AI service the person chose (with a local model it stays on the PC). The app sends an anonymous daily usage signal (version, language, Windows version and how many actions ran or failed, never prompts, answers or files), which can be turned off in Settings. Some actions use tools made outside the OpenDoo team that OpenDoo hasn't reviewed; the app asks before using them the first time.",
    "",
    "## Links",
    "",
    `- [Download for Windows](${release.download})${release.version ? `: version ${release.version}` : ""}`,
    `- [Source code](${repoUrl})`,
    `- [What's new](${t.footer.newsUrl})`,
    `- [Help center](${abs(helpPath("en"))})`,
    `- [${full ? "Short version of this file" : "Full text of every action and answer"}](${abs(full ? "/llms.txt" : "/llms-full.txt")})`,
    ...langs.map((l) => `- [Site in ${l}](${abs(path[l])})`),
    "",
    ...[...Map.groupBy(actions, (a) => a.categoryName)].flatMap(([category, list]) => [`## ${category}`, "", ...list.flatMap((a) => action(a)), ...(full ? [] : [""])]),
    ...(brazil.length ? ["## Brazil only (Portuguese)", "", ...brazil.flatMap((a) => action(a, "pt")), ...(full ? [] : [""])] : []),
    "## Help",
    "",
    ...questions.flatMap((q) =>
      full
        ? [
            `### ${q.title}`,
            "",
            abs(helpPath("en", q.slug)),
            "",
            `In short: ${q.answer}`,
            "",
            "Steps with OpenDoo:",
            ...q.steps.map((s, i) => `${i + 1}. ${s}`),
            "",
            ...q.sections.flatMap((s) => [`${s.heading}:`, ...s.body, ...(s.list ?? []).map((l) => `- ${l}`), ""]),
          ]
        : [`- [${q.title}](${abs(helpPath("en", q.slug))}): ${q.description}`],
    ),
    ...(full ? [] : [""]),
    "## Questions",
    "",
    ...t.faq.items.flatMap(([q, a]) => [`### ${q}`, "", a, ""]),
  ].join("\n");
}
