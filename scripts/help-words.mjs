// Words per help question, to keep each between 350 and 800: node --experimental-strip-types scripts/help-words.mjs pt
const lang = process.argv[2] ?? "pt";
const mod = await import(`../src/data/help/${lang}.ts`);
const data = mod[lang];
const cjk = lang === "zh" || lang === "ja";
for (const [slug, a] of Object.entries(data)) {
  const text = [a.title, a.answer, ...a.steps, ...a.sections.flatMap((s) => [s.heading, ...s.body, ...(s.list ?? [])])].join(" ");
  const n = cjk ? Math.round(text.replace(/\s/g, "").length / 2) : text.split(/\s+/).filter(Boolean).length;
  console.log(`${String(n).padStart(4)}  ${slug}${n < 350 || n > 800 ? "  <- out of range" : ""}`);
}
