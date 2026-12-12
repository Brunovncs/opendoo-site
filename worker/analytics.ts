import { isOwnHost } from "./hosts";
import { clientIp, DAY, randomHex, sha256 } from "./util";

/**
 * Anonymous visit statistics, the same way the OpenController and Texel sites keep them. Nothing
 * here identifies a person: no cookie id, no IP and no full referrer URL is stored. Location is only
 * Cloudflare's city guess for the IP. A visitor is a hash of (today's salt, IP, user agent), and the
 * salt is deleted the next day, so the same person is a different visitor tomorrow and the hash
 * can't be traced back.
 */

/** What a page sends to /api/e (src/lib/track.ts). */
export const PAGE_EVENTS = ["view", "leave", "click"] as const;
export const isPageEvent = (v: unknown): v is (typeof PAGE_EVENTS)[number] => typeof v === "string" && (PAGE_EVENTS as readonly string[]).includes(v);

/** Set at /admin/ sign-in so the maintainer's own visits are not counted. */
export const SKIP_COOKIE = "opendoo_skip";

/** Crawlers and scripts: their page views are not people. */
export const BOT_UA = /bot|crawl|spider|slurp|headless|lighthouse|python|curl|wget|httpclient|preview|scanner|monitor|^$/i;

export const skipped = (request: Request) => new RegExp(`(?:^|;\\s*)${SKIP_COOKIE}=1(?:;|$)`).test(request.headers.get("cookie") ?? "");

let salt: { day: string; value: string } | null = null;

/** Today's salt (UTC). The first request of a day makes it, and clears what is past keeping. */
async function daySalt(db: D1Database) {
  const day = new Date().toISOString().slice(0, 10);
  if (salt?.day === day) return salt.value;
  const read = () => db.prepare("select salt from salts where day = ?").bind(day).first<{ salt: string }>();
  let row = await read();
  if (!row) {
    const now = Date.now();
    await db.batch([
      db.prepare("insert into salts (day, salt) values (?, ?) on conflict (day) do nothing").bind(day, randomHex(32)),
      db.prepare("delete from salts where day < ?").bind(day),
      db.prepare("delete from events where at < ?").bind(now - 400 * DAY),
      db.prepare("delete from bot_hits where at < ?").bind(now - 400 * DAY),
      db.prepare("delete from admin_sessions where expires_at < ?").bind(now),
      db.prepare("delete from admin_challenges where expires_at < ?").bind(now),
      db.prepare("delete from admin_attempts where at < ?").bind(now - DAY),
    ]);
    row = await read();
  }
  salt = { day, value: row!.salt };
  return salt.value;
}

export async function visitorId(request: Request, db: D1Database) {
  const ua = request.headers.get("user-agent") ?? "";
  return (await sha256(`${await daySalt(db)}|${clientIp(request)}|${ua}`)).slice(0, 20);
}

/** Where a visit came from, by UTM source first (ChatGPT adds utm_source=chatgpt.com) and then by referrer. */
const SOURCES: [RegExp, string][] = [
  [/(^|\.)chatgpt\.com$|(^|\.)openai\.com$|^chatgpt/, "chatgpt"],
  [/(^|\.)perplexity\.ai$|^perplexity/, "perplexity"],
  [/(^|\.)claude\.ai$|^claude/, "claude"],
  [/^gemini\.google\.com$|^gemini/, "gemini"],
  [/^copilot\.microsoft\.com$|^copilot/, "copilot"],
  [/(^|\.)deepseek\.com$/, "deepseek"],
  [/(^|\.)grok\.com$|^x\.ai$/, "grok"],
  [/(^|\.)meta\.ai$/, "meta-ai"],
  [/(^|\.)mistral\.ai$/, "mistral"],
  [/(^|\.)phind\.com$/, "phind"],
  [/(^|\.)google\.[a-z.]+$|^com\.google\.android/, "google"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
  [/^search\.brave\.com$/, "brave"],
  [/(^|\.)yahoo\.[a-z.]+$/, "yahoo"],
  [/(^|\.)yandex\.[a-z.]+$|^ya\.ru$/, "yandex"],
  [/(^|\.)ecosia\.org$/, "ecosia"],
  [/(^|\.)baidu\.com$/, "baidu"],
  [/(^|\.)reddit\.com$|^redd\.it$|^com\.reddit\.frontpage$/, "reddit"],
  [/(^|\.)github\.com$/, "github"],
  [/(^|\.)youtube\.com$|^youtu\.be$/, "youtube"],
  [/^t\.co$|(^|\.)x\.com$|(^|\.)twitter\.com$/, "x"],
  [/(^|\.)facebook\.com$|^fb\.me$/, "facebook"],
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)linkedin\.com$|^lnkd\.in$/, "linkedin"],
  [/(^|\.)discord(app)?\.com$|^discord\.gg$/, "discord"],
  [/^news\.ycombinator\.com$/, "hackernews"],
  [/(^|\.)alternativeto\.net$/, "alternativeto"],
  [/(^|\.)opencontroller\.com\.br$/, "opencontroller"],
  [/(^|\.)texel\.dev\.br$/, "texel"],
  [/(^|\.)brunovinicius\.dev\.br$/, "brunovinicius.dev.br"],
];

function classify(value: string | null) {
  if (!value) return null;
  const v = value.toLowerCase();
  return SOURCES.find(([re]) => re.test(v))?.[1] ?? null;
}

/** "android-app://com.reddit.frontpage/" and "https://www.google.com/" both end up as a host; the site itself, on any of its addresses, is not a referrer. */
export function refHost(referrer: string | null, site: string | null) {
  if (!referrer) return null;
  try {
    const url = new URL(referrer);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    if (!host || url.host === site || isOwnHost(url.host) || host === "localhost") return null;
    return host.slice(0, 100);
  } catch {
    return null;
  }
}

export function source(utmSource: string | null, host: string | null, internal: boolean) {
  return classify(utmSource) ?? classify(host) ?? (host ? host : internal ? "internal" : utmSource ? `utm:${utmSource.toLowerCase()}` : "direct");
}

export function parseUa(ua: string) {
  const os = /Windows/.test(ua) ? "Windows" : /Android/.test(ua) ? "Android" : /iPhone|iPad|iPod/.test(ua) ? "iOS" : /CrOS/.test(ua) ? "ChromeOS" : /Mac OS X|Macintosh/.test(ua) ? "macOS" : /Linux|X11/.test(ua) ? "Linux" : "other";
  const device = /iPad|Tablet|Android(?!.*Mobile)/.test(ua) ? "tablet" : /Mobi|iPhone|Android/.test(ua) ? "mobile" : "desktop";
  const browser = /Edg\//.test(ua) ? "Edge" : /OPR\/|Opera/.test(ua) ? "Opera" : /SamsungBrowser/.test(ua) ? "Samsung" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "other";
  return { os, device, browser };
}

/** Cloudflare's guess of the place from the IP, the center rounded to 0.1° (about 10 km): enough for a dot on a map. */
export function context(request: Request) {
  const cf = request.cf as IncomingRequestCfProperties | undefined;
  const coord = (v: unknown, max: number) => {
    const n = typeof v === "string" || typeof v === "number" ? Number(v) : NaN;
    return Number.isFinite(n) && Math.abs(n) <= max ? Math.round(n * 10) / 10 : null;
  };
  const lat = coord(cf?.latitude, 90);
  const lon = coord(cf?.longitude, 180);
  const country = typeof cf?.country === "string" && /^[A-Z]{2}$/.test(cf.country) && !["XX", "T1"].includes(cf.country as string) ? cf.country : null;
  return {
    ...parseUa(request.headers.get("user-agent") ?? ""),
    country,
    city: typeof cf?.city === "string" && cf.city ? cf.city.slice(0, 80) : null,
    lat: lon === null ? null : lat,
    lon: lat === null ? null : lon,
  };
}

/**
 * Search engines and AI assistants reading the site. ChatGPT-User, Claude-User and Perplexity-User
 * are an assistant opening a page because someone asked it something.
 */
const BOTS: [RegExp, string][] = [
  [/ChatGPT-User/, "ChatGPT-User"],
  [/OAI-SearchBot/, "OAI-SearchBot"],
  [/GPTBot/, "GPTBot"],
  [/Claude-User/, "Claude-User"],
  [/Claude-SearchBot/, "Claude-SearchBot"],
  [/ClaudeBot/, "ClaudeBot"],
  [/Perplexity-User/, "Perplexity-User"],
  [/PerplexityBot/, "PerplexityBot"],
  [/MistralAI-User/, "MistralAI-User"],
  [/DuckAssistBot/, "DuckAssistBot"],
  [/meta-externalagent/i, "Meta"],
  [/Amazonbot/, "Amazonbot"],
  [/Applebot/, "Applebot"],
  [/Bytespider/, "Bytespider"],
  [/CCBot/, "CCBot"],
  [/Googlebot/, "Googlebot"],
  [/bingbot/, "Bingbot"],
  [/DuckDuckBot/, "DuckDuckBot"],
  [/YandexBot/, "YandexBot"],
];

export const botOf = (ua: string) => BOTS.find(([re]) => re.test(ua))?.[1] ?? null;
