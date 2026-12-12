import { context } from "./analytics";
import { clientIp, DAY, json, type Env } from "./util";

/**
 * What the OpenDoo app itself sends (src-tauri/src/usage.rs in the app):
 *
 *   POST /api/app/ping     once a day, unless turned off in Settings: a random install id, version, language,
 *                          Windows version and how many actions ran or failed (by cause) since the last one.
 *   POST /api/app/report   "Report a problem": the person's message, an optional e-mail and, if they left it
 *                          on, the redacted diagnostics.
 *
 * No IP is stored; the country is Cloudflare's guess, as on the site's own statistics. Neither endpoint has a login
 * (the app has no secret to hide), so the limits are what keeps the tables clean: Cloudflare's rate limiter per
 * network (wrangler.jsonc), then D1 per install and per day, and anything not shaped like the app's JSON is refused.
 */

const LANGS = new Set(["en", "pt-BR", "es", "fr", "zh-CN", "ja"]);
const ARCHES = new Set(["x86_64", "aarch64", "x86"]);
const INSTALL = /^[0-9a-f]{32}$/;
const VERSION = /^\d{1,4}\.\d{1,4}\.\d{1,4}(-[0-9A-Za-z.]{1,20})?$/;
const CAUSE = /^[a-z][a-zA-Z0-9]{0,39}$/;
const PRINTABLE = /^[^\x00-\x1f\x7f]+$/;
const MAX_COUNT = 100_000;

const PING_BYTES = 4_000;
const REPORT_BYTES = 80_000;
/** A real install sends one a day; a second covers a clock change. */
const PINGS_PER_INSTALL_DAY = 2;
const PINGS_PER_DAY = 50_000;
const REPORTS_PER_DAY = 300;

type Json = Record<string, unknown>;
type Checked<T> = { ok: true; value: T } | { ok: false; error: string };

const bad = (error: string): Checked<never> => ({ ok: false, error });

/** The size is checked while reading: a missing or false Content-Length doesn't get a bigger body in. */
async function readJson(request: Request, max: number): Promise<Checked<Json>> {
  if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) return bad("type");
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (declared > max) return bad("size");
  if (!request.body) return bad("body");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      return bad("size");
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let at = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, at);
    at += chunk.byteLength;
  }
  try {
    const data: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true, ignoreBOM: false }).decode(bytes));
    return data && typeof data === "object" && !Array.isArray(data) ? { ok: true, value: data as Json } : bad("body");
  } catch {
    return bad("body");
  }
}

const isCount = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= MAX_COUNT;

/** Absent is fine; present and wrong is garbage. */
function optional<T>(v: unknown, test: (v: unknown) => v is T): Checked<T | null> {
  if (v === undefined || v === null) return { ok: true, value: null };
  return test(v) ? { ok: true, value: v } : bad("field");
}

const text = (pattern: RegExp, max: number) => (v: unknown): v is string => typeof v === "string" && v.length <= max && pattern.test(v);
const oneOf = (set: Set<string>) => (v: unknown): v is string => typeof v === "string" && set.has(v);

interface App {
  install: string | null;
  version: string | null;
  lang: string | null;
  os: string | null;
  arch: string | null;
}

function checkApp(data: Json): Checked<App> {
  const install = optional(data.install, text(INSTALL, 32));
  const version = optional(data.version, text(VERSION, 40));
  const lang = optional(data.lang, oneOf(LANGS));
  const os = optional(data.os, text(PRINTABLE, 80));
  const arch = optional(data.arch, oneOf(ARCHES));
  if (!install.ok || !version.ok || !lang.ok || !os.ok || !arch.ok) return bad("field");
  return { ok: true, value: { install: install.value, version: version.value, lang: lang.value, os: os.value, arch: arch.value } };
}

export interface Ping extends App {
  install: string;
  version: string;
  runs: number;
  failures: Record<string, number>;
}

export function checkPing(data: Json): Checked<Ping> {
  const app = checkApp(data);
  if (!app.ok) return app;
  const { install, version } = app.value;
  if (!install || !version) return bad("field");
  const runs = data.runs ?? 0;
  if (!isCount(runs)) return bad("runs");
  const failures: Record<string, number> = {};
  const raw = data.failures ?? {};
  if (typeof raw !== "object" || Array.isArray(raw) || raw === null) return bad("failures");
  const entries = Object.entries(raw as Json);
  if (entries.length > 30) return bad("failures");
  for (const [cause, n] of entries) {
    if (!CAUSE.test(cause) || !isCount(n)) return bad("failures");
    if (n) failures[cause] = n;
  }
  return { ok: true, value: { ...app.value, install, version, runs, failures } };
}

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

export interface Report extends App {
  message: string;
  email: string | null;
  context: string | null;
  diagnostics: string | null;
}

const isString = (max: number) => (v: unknown): v is string => typeof v === "string" && v.length <= max;

export function checkReport(data: Json): Checked<Report> {
  const app = checkApp(data);
  if (!app.ok) return app;
  const message = typeof data.message === "string" ? data.message.trim() : "";
  if (!message || message.length > 4_000) return bad("message");
  const email = optional(data.email, isString(254));
  const where = optional(data.context, isString(200));
  const diagnostics = optional(data.diagnostics, isString(60_000));
  if (!email.ok || !where.ok || !diagnostics.ok) return bad("field");
  // A mistyped e-mail still lets the report in, without the address.
  const address = email.value?.trim() ?? "";
  return {
    ok: true,
    value: { ...app.value, message, email: EMAIL.test(address) ? address : null, context: where.value?.trim() || null, diagnostics: diagnostics.value || null },
  };
}

async function limited(limiter: RateLimit, request: Request) {
  const { success } = await limiter.limit({ key: clientIp(request) });
  return !success;
}

async function countSince(env: Env, sql: string, ...binds: unknown[]) {
  const row = await env.DB.prepare(sql).bind(...binds).first<{ n: number }>();
  return row?.n ?? 0;
}

const today = () => Math.floor(Date.now() / DAY) * DAY;

export async function ping(request: Request, env: Env) {
  if (await limited(env.APP_PING_LIMIT, request)) return json({ error: "rate" }, 429);
  const data = await readJson(request, PING_BYTES);
  if (!data.ok) return json({ error: data.error }, data.error === "size" ? 413 : 400);
  const checked = checkPing(data.value);
  if (!checked.ok) return json({ error: checked.error }, 400);
  const p = checked.value;
  const since = today();
  if ((await countSince(env, "select count(*) as n from app_pings where install = ? and at >= ?", p.install, since)) >= PINGS_PER_INSTALL_DAY) {
    return json({ error: "rate" }, 429);
  }
  if ((await countSince(env, "select count(*) as n from app_pings where at >= ?", since)) >= PINGS_PER_DAY) return json({ error: "rate" }, 429);
  const failed = Object.values(p.failures).reduce((a, b) => a + b, 0);
  await env.DB.prepare("insert into app_pings (at, install, version, lang, os, arch, runs, failed, failures, country) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .bind(Date.now(), p.install, p.version, p.lang, p.os, p.arch, p.runs, failed, failed ? JSON.stringify(p.failures) : null, context(request).country)
    .run();
  return json({ ok: true });
}

export async function report(request: Request, env: Env) {
  if (await limited(env.APP_REPORT_LIMIT, request)) return json({ error: "rate" }, 429);
  const data = await readJson(request, REPORT_BYTES);
  if (!data.ok) return json({ error: data.error }, data.error === "size" ? 413 : 400);
  const checked = checkReport(data.value);
  if (!checked.ok) return json({ error: checked.error }, 400);
  const r = checked.value;
  if ((await countSince(env, "select count(*) as n from app_reports where at >= ?", today())) >= REPORTS_PER_DAY) return json({ error: "rate" }, 429);
  await env.DB.prepare("insert into app_reports (at, install, version, lang, os, message, email, context, diagnostics, country) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .bind(Date.now(), r.install, r.version, r.lang, r.os, r.message, r.email, r.context, r.diagnostics, context(request).country)
    .run();
  return json({ ok: true });
}
