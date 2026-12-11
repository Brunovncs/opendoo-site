import { context } from "./analytics";
import { clientIp, HOUR, json, type Env } from "./util";

/**
 * What the OpenDoo app itself sends (src-tauri/src/usage.rs in the app):
 *
 *   POST /api/app/ping     once a day, unless turned off in Settings: a random install id, version, language,
 *                          Windows version and how many actions ran or failed (by cause) since the last one.
 *   POST /api/app/report   "Report a problem": the person's message, an optional e-mail and, if they left it
 *                          on, the redacted diagnostics.
 *
 * No IP is stored; the country is Cloudflare's guess, as on the site's own statistics.
 */

const LANGS = new Set(["en", "pt-BR", "es", "fr", "zh-CN", "ja"]);
const INSTALL = /^[0-9a-f]{32}$/;
const VERSION = /^\d+\.\d+\.\d+(-[0-9A-Za-z.]+)?$/;
const CAUSE = /^[a-zA-Z][a-zA-Z0-9_-]{0,39}$/;

const str = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);
const count = (v: unknown) => (typeof v === "number" && Number.isInteger(v) && v >= 0 ? Math.min(v, 100_000) : 0);

/** Per worker instance: a few pings an hour from one network is plenty, reports fewer. */
const windows = new Map<string, { hour: number; n: number }>();
function tooMany(key: string, max: number) {
  const hour = Math.floor(Date.now() / HOUR);
  const w = windows.get(key);
  if (!w || w.hour !== hour) {
    if (windows.size > 5000) windows.clear();
    windows.set(key, { hour, n: 1 });
    return false;
  }
  return ++w.n > max;
}

async function body(request: Request, max: number): Promise<Record<string, unknown> | null> {
  const raw = await request.text();
  if (raw.length > max) return null;
  try {
    const data: unknown = JSON.parse(raw);
    return data && typeof data === "object" && !Array.isArray(data) ? (data as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function common(data: Record<string, unknown>) {
  const install = typeof data.install === "string" && INSTALL.test(data.install) ? data.install : null;
  const version = typeof data.version === "string" && VERSION.test(data.version) ? data.version : null;
  const lang = typeof data.lang === "string" && LANGS.has(data.lang) ? data.lang : null;
  return { install, version, lang, os: str(data.os, 60), arch: str(data.arch, 20) };
}

export async function ping(request: Request, env: Env) {
  if (tooMany(`ping|${clientIp(request)}`, 30)) return json({ error: "rate" }, 429);
  const data = await body(request, 4_000);
  if (!data) return json({ error: "body" }, 400);
  const app = common(data);
  if (!app.install || !app.version) return json({ error: "body" }, 400);
  const failures: Record<string, number> = {};
  if (data.failures && typeof data.failures === "object") {
    for (const [cause, n] of Object.entries(data.failures as Record<string, unknown>).slice(0, 30)) {
      if (CAUSE.test(cause) && count(n)) failures[cause] = count(n);
    }
  }
  const failed = Object.values(failures).reduce((a, b) => a + b, 0);
  await env.DB.prepare("insert into app_pings (at, install, version, lang, os, arch, runs, failed, failures, country) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .bind(Date.now(), app.install, app.version, app.lang, app.os, app.arch, count(data.runs), failed, failed ? JSON.stringify(failures) : null, context(request).country)
    .run();
  return json({ ok: true });
}

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

export async function report(request: Request, env: Env) {
  if (tooMany(`report|${clientIp(request)}`, 10)) return json({ error: "rate" }, 429);
  const data = await body(request, 80_000);
  if (!data) return json({ error: "body" }, 400);
  const message = str(data.message, 4_000);
  if (!message) return json({ error: "message" }, 400);
  const app = common(data);
  const email = str(data.email, 254);
  await env.DB.prepare("insert into app_reports (at, install, version, lang, os, message, email, context, diagnostics, country) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .bind(Date.now(), app.install, app.version, app.lang, app.os, message, email && EMAIL.test(email) ? email : null, str(data.context, 200), str(data.diagnostics, 60_000), context(request).country)
    .run();
  return json({ ok: true });
}
