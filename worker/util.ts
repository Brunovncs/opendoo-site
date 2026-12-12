export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  /** Cloudflare's rate limiter (wrangler.jsonc `ratelimits`), keyed by the caller's network; kept outside the isolate. */
  APP_PING_LIMIT: RateLimit;
  APP_REPORT_LIMIT: RateLimit;
  /** Lets the first passkey be registered while none exists. Delete it afterwards. */
  ADMIN_SETUP_TOKEN?: string;
  /** The origin passkeys are bound to, for local testing only (http://localhost:8787). */
  ADMIN_ORIGIN?: string;
  /** "1" opens the dashboard without a passkey, on localhost only. */
  ADMIN_DEV?: string;
}

export const MINUTE = 60_000;
export const HOUR = 3_600_000;
export const DAY = 86_400_000;

const hex = (bytes: ArrayBuffer | Uint8Array) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");

export async function sha256(s: string) {
  return hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
}

export const randomHex = (bytes: number) => hex(crypto.getRandomValues(new Uint8Array(bytes)));

export function randomToken(bytes: number) {
  const raw = String.fromCharCode(...crypto.getRandomValues(new Uint8Array(bytes)));
  return btoa(raw).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export const json = (body: unknown, status = 200, headers: HeadersInit = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers } });

export function cookie(request: Request, name: string) {
  for (const part of (request.headers.get("cookie") ?? "").split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return v.join("=");
  }
  return null;
}

export const clientIp = (request: Request) => request.headers.get("cf-connecting-ip") ?? "unknown";
