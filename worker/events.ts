import { BOT_UA, context, isPageEvent, refHost, skipped, source, visitorId } from "./analytics";
import { isOwnHost } from "./hosts";
import { clientIp, type Env } from "./util";

/**
 * Page events from src/lib/track.ts, sent with sendBeacon. Answers 204 whatever happens, so a page
 * never waits on statistics; what was dropped and why is only in the worker log.
 */

const done = () => new Response(null, { status: 204 });

type Incoming = { t?: unknown; n?: unknown; l?: unknown; v?: unknown; s?: unknown };

const str = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.round(v * 100) / 100 : null);
const LANG = /^[a-z]{2}(-[A-Z]{2})?$/;

/** At most 900 batches an hour from one network, per worker instance: a page sends a handful. */
const hits = new Map<string, { hour: number; n: number }>();
function tooMany(ip: string) {
  const hour = Math.floor(Date.now() / 3_600_000);
  const h = hits.get(ip);
  if (!h || h.hour !== hour) {
    if (hits.size > 5000) hits.clear();
    hits.set(ip, { hour, n: 1 });
    return false;
  }
  return ++h.n > 900;
}

function originHost(origin: string | null) {
  if (!origin) return null;
  try {
    return new URL(origin).host;
  } catch {
    return null;
  }
}

const COLUMNS = ["at", "visitor", "type", "name", "label", "value", "scroll", "path", "lang", "source", "ref_host", "utm_source", "utm_medium", "utm_campaign", "country", "city", "lat", "lon", "device", "os", "browser"] as const;
const INSERT = `insert into events (${COLUMNS.join(", ")}) values (${COLUMNS.map(() => "?").join(", ")})`;

export async function collect(request: Request, env: Env, ctx: ExecutionContext) {
  if (BOT_UA.test(request.headers.get("user-agent") ?? "") || skipped(request)) return done();

  // Only this site's own pages send events, from any of its addresses.
  const site = request.headers.get("sec-fetch-site");
  const origin = originHost(request.headers.get("origin"));
  const host = new URL(request.url).host;
  if ((site && site !== "same-origin") || (origin && origin !== host && !(isOwnHost(origin) && isOwnHost(host)))) return new Response(null, { status: 403 });

  if (tooMany(clientIp(request))) return done();

  const raw = await request.text();
  if (raw.length > 12_000) return done();
  let body: { path?: unknown; lang?: unknown; ref?: unknown; utm?: unknown; ev?: unknown };
  try {
    body = JSON.parse(raw);
  } catch {
    return done();
  }
  if (!Array.isArray(body.ev) || !body.ev.length) return done();

  const path = str(body.path, 200) ?? "/";
  const lang = typeof body.lang === "string" && LANG.test(body.lang) ? body.lang : null;
  const utm = (body.utm && typeof body.utm === "object" ? body.utm : {}) as Record<string, unknown>;
  const ref = refHost(str(body.ref, 500), host);
  const internal = !ref && typeof body.ref === "string" && body.ref !== "";
  const utmSource = str(utm.source, 100);
  const where = context(request);

  const events = (body.ev as Incoming[]).slice(0, 30).filter((e) => isPageEvent(e?.t));
  if (!events.length) return done();

  const write = async () => {
    const visitor = await visitorId(request, env.DB);
    const at = Date.now();
    const rows = events.map((e) => {
      const view = e.t === "view";
      const row: Record<(typeof COLUMNS)[number], string | number | null> = {
        at,
        visitor,
        type: e.t as string,
        name: str(e.n, 80),
        label: str(e.l, 160),
        value: num(e.v),
        scroll: e.t === "leave" ? num(e.s) : null,
        path,
        lang,
        source: view ? source(utmSource, ref, internal) : null,
        ref_host: view ? ref : null,
        utm_source: view ? utmSource : null,
        utm_medium: view ? str(utm.medium, 100) : null,
        utm_campaign: view ? str(utm.campaign, 100) : null,
        ...where,
      };
      return env.DB.prepare(INSERT).bind(...COLUMNS.map((c) => row[c]));
    });
    await env.DB.batch(rows);
  };
  ctx.waitUntil(write().catch((error: Error) => console.error("analytics:", error.message)));
  return done();
}
