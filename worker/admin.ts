import {
  generateAuthenticationOptions,
  generateRegistrationOptions,
  verifyAuthenticationResponse,
  verifyRegistrationResponse,
  type AuthenticationResponseJSON,
  type AuthenticatorTransport,
  type RegistrationResponseJSON,
} from "@simplewebauthn/server";
import { isoBase64URL } from "@simplewebauthn/server/helpers";
import { SKIP_COOKIE } from "./analytics";
import { appLive, appStats, reportDiagnostics } from "./appstats";
import { compare, live, stats } from "./stats";
import { clientIp, cookie, DAY, HOUR, json, MINUTE, randomToken, sha256, type Env } from "./util";

/**
 * /admin/ sign-in with passkeys (WebAuthn), as on the OpenController and Texel sites: no password
 * exists to leak or guess. The first passkey is registered with ADMIN_SETUP_TOKEN while none exists;
 * after that, only a signed-in session can add another. Sessions are a random token in an HttpOnly,
 * SameSite=Strict, __Host- cookie whose SHA-256 is in admin_sessions, so a database read alone can't
 * sign anyone in.
 *
 *   GET  /api/admin?view=session          { signedIn, setup }  (setup: no passkey exists yet)
 *   GET  /api/admin?view=stats&days=30    stats + the period before
 *   GET  /api/admin?view=live             polled every minute
 *   GET  /api/admin?view=app&days=30      the app's installs, retention, failures and reports
 *   GET  /api/admin?view=report&id=12     one report's diagnostics
 *   POST /api/admin?action=register-options | register | login-options | login | logout
 */

const SESSION_COOKIE = "__Host-opendoo-admin";
const SESSION_HOURS = 12;
const RANGES = new Set([1, 7, 30, 90, 365]);

const no = (error: string, status = 400) => json({ error }, status);

function relyingParty(env: Env) {
  const origin = (env.ADMIN_ORIGIN ?? "https://opendoo.brunovncs.workers.dev").replace(/\/$/, "");
  return { origin, id: new URL(origin).hostname, name: "OpenDoo admin" };
}

async function setupTokenOk(env: Env, token: unknown) {
  const expected = env.ADMIN_SETUP_TOKEN;
  if (!expected || typeof token !== "string") return false;
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([sha256(token), sha256(expected)]);
  return crypto.subtle.timingSafeEqual(enc.encode(a), enc.encode(b));
}

type Credential = { id: string; public_key: string; counter: number; transports: AuthenticatorTransport[] };

async function credentials(db: D1Database): Promise<Credential[]> {
  const { results } = await db.prepare("select id, public_key, counter, transports from admin_credentials").all<Record<string, string | number>>();
  return results.map((r) => ({ id: String(r.id), public_key: String(r.public_key), counter: Number(r.counter), transports: JSON.parse(String(r.transports)) }));
}

/** Local only, and only when asked for with ADMIN_DEV=1: the dashboard without a passkey. */
const devOpen = (request: Request, env: Env) => env.ADMIN_DEV === "1" && new URL(request.url).hostname === "localhost";

async function hasSession(request: Request, env: Env) {
  if (devOpen(request, env)) return true;
  const token = cookie(request, SESSION_COOKIE);
  if (!token || token.length > 100) return false;
  const row = await env.DB.prepare("select 1 from admin_sessions where token_hash = ? and expires_at > ?").bind(await sha256(token), Date.now()).first();
  return row !== null;
}

/** Set-Cookie headers for a new session; the maintainer's own browsing stays out of the statistics from then on. */
async function startSession(env: Env) {
  const token = randomToken(32);
  await env.DB.prepare("insert into admin_sessions (token_hash, expires_at) values (?, ?)").bind(await sha256(token), Date.now() + SESSION_HOURS * HOUR).run();
  return [
    `${SESSION_COOKIE}=${token}; Path=/; Max-Age=${SESSION_HOURS * 3600}; HttpOnly; Secure; SameSite=Strict`,
    `${SKIP_COOKIE}=1; Path=/; Max-Age=${400 * 86400}; HttpOnly; Secure; SameSite=Lax`,
  ];
}

async function endSession(request: Request, env: Env) {
  const token = cookie(request, SESSION_COOKIE);
  if (token) await env.DB.prepare("delete from admin_sessions where token_hash = ?").bind(await sha256(token)).run();
  return [`${SESSION_COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict`];
}

/** Challenges live five minutes and are used once. */
async function saveChallenge(env: Env, kind: "register" | "login", challenge: string) {
  const id = randomToken(16);
  await env.DB.prepare("insert into admin_challenges (id, challenge, kind, expires_at) values (?, ?, ?, ?)").bind(id, challenge, kind, Date.now() + 5 * MINUTE).run();
  return id;
}

async function takeChallenge(env: Env, kind: "register" | "login", id: unknown) {
  if (typeof id !== "string" || id.length > 40) return null;
  const [found] = await env.DB.batch<{ challenge: string }>([
    env.DB.prepare("select challenge from admin_challenges where id = ? and kind = ? and expires_at > ?").bind(id, kind, Date.now()),
    env.DB.prepare("delete from admin_challenges where id = ?").bind(id),
  ]);
  return found.results[0]?.challenge ?? null;
}

/** At most 20 sign-in or setup tries per network in 15 minutes, counted in the database. */
async function tooManyAttempts(request: Request, env: Env) {
  const key = await sha256(`admin|${clientIp(request)}`);
  const now = Date.now();
  const [count] = await env.DB.batch<{ n: number }>([
    env.DB.prepare("select count(*) as n from admin_attempts where key = ? and at > ?").bind(key, now - 15 * MINUTE),
    env.DB.prepare("insert into admin_attempts (key, at) values (?, ?)").bind(key, now),
  ]);
  return Number(count.results[0]?.n) >= 20;
}

/** Registering is open to a signed-in admin, or to the setup token while no passkey exists. */
async function mayRegister(request: Request, env: Env, token: unknown) {
  if (await hasSession(request, env)) return true;
  return (await setupTokenOk(env, token)) && (await credentials(env.DB)).length === 0;
}

const withCookies = (cookies: string[], data: object = { ok: true }) => {
  const headers = new Headers({ "Content-Type": "application/json", "Cache-Control": "no-store" });
  for (const c of cookies) headers.append("Set-Cookie", c);
  return new Response(JSON.stringify(data), { headers });
};

async function get(request: Request, env: Env) {
  const params = new URL(request.url).searchParams;
  const view = params.get("view");
  if (view === "session") {
    if (await hasSession(request, env)) return json({ signedIn: true });
    return json({ signedIn: false, setup: (await credentials(env.DB)).length === 0 });
  }
  if (!(await hasSession(request, env))) return no("unauthorized", 401);
  if (view === "live") {
    const [site, app] = await Promise.all([live(env.DB), appLive(env.DB).catch(() => null)]);
    return json({ ...site, app });
  }
  if (view === "app") {
    const days = RANGES.has(Number(params.get("days"))) ? Number(params.get("days")) : 30;
    const to = Date.now();
    return json({ days, app: await appStats(env.DB, to - days * DAY, to) });
  }
  if (view === "report") {
    const row = await reportDiagnostics(env.DB, Number(params.get("id")) || 0);
    return row ? json(row) : no("not found", 404);
  }
  if (view === "stats") {
    const days = RANGES.has(Number(params.get("days"))) ? Number(params.get("days")) : 30;
    const to = Date.now();
    const from = to - days * DAY;
    const [current, prev] = await Promise.all([
      stats(env.DB, from, to),
      compare(env.DB, from - days * DAY, from).catch((e: Error) => {
        console.error("admin compare:", e.message);
        return null;
      }),
    ]);
    return json({ days, stats: current, prev });
  }
  return no("not found", 404);
}

async function post(request: Request, env: Env) {
  const rp = relyingParty(env);
  if (request.headers.get("origin") !== rp.origin) return no("origin", 403);
  const action = new URL(request.url).searchParams.get("action");
  let data: Record<string, unknown> = {};
  try {
    const parsed: unknown = await request.json();
    if (parsed && typeof parsed === "object") data = parsed as Record<string, unknown>;
  } catch {
    data = {};
  }

  switch (action) {
    case "register-options": {
      if (await tooManyAttempts(request, env)) return no("rate", 429);
      if (!(await mayRegister(request, env, data.setupToken))) return no("forbidden", 403);
      const existing = await credentials(env.DB);
      const options = await generateRegistrationOptions({
        rpName: rp.name,
        rpID: rp.id,
        userName: "admin",
        userDisplayName: "OpenDoo admin",
        userID: new TextEncoder().encode("opendoo-admin"),
        attestationType: "none",
        excludeCredentials: existing.map((c) => ({ id: c.id, transports: c.transports })),
        authenticatorSelection: { residentKey: "required", userVerification: "required" },
      });
      return json({ options, challengeId: await saveChallenge(env, "register", options.challenge) });
    }

    case "register": {
      if (!(await mayRegister(request, env, data.setupToken))) return no("forbidden", 403);
      const challenge = await takeChallenge(env, "register", data.challengeId);
      if (!challenge) return no("expired");
      const result = await verifyRegistrationResponse({
        response: data.response as RegistrationResponseJSON,
        expectedChallenge: challenge,
        expectedOrigin: rp.origin,
        expectedRPID: rp.id,
        requireUserVerification: true,
      });
      if (!result.verified) return no("unverified", 401);
      const { credential } = result.registrationInfo;
      await env.DB.prepare("insert into admin_credentials (id, public_key, counter, transports, name, created_at) values (?, ?, ?, ?, ?, ?)")
        .bind(credential.id, isoBase64URL.fromBuffer(credential.publicKey), credential.counter, JSON.stringify(credential.transports ?? []), typeof data.name === "string" ? data.name.slice(0, 60) : null, Date.now())
        .run();
      return (await hasSession(request, env)) ? json({ ok: true }) : withCookies(await startSession(env));
    }

    case "login-options": {
      if (await tooManyAttempts(request, env)) return no("rate", 429);
      const existing = await credentials(env.DB);
      if (!existing.length) return no("setup", 409);
      const options = await generateAuthenticationOptions({
        rpID: rp.id,
        userVerification: "required",
        allowCredentials: existing.map((c) => ({ id: c.id, transports: c.transports })),
      });
      return json({ options, challengeId: await saveChallenge(env, "login", options.challenge) });
    }

    case "login": {
      const challenge = await takeChallenge(env, "login", data.challengeId);
      if (!challenge) return no("expired");
      const response = data.response as AuthenticationResponseJSON;
      const stored = (await credentials(env.DB)).find((c) => c.id === response?.id);
      if (!stored) return no("unknown", 401);
      const result = await verifyAuthenticationResponse({
        response,
        expectedChallenge: challenge,
        expectedOrigin: rp.origin,
        expectedRPID: rp.id,
        requireUserVerification: true,
        credential: { id: stored.id, publicKey: isoBase64URL.toBuffer(stored.public_key), counter: stored.counter, transports: stored.transports },
      });
      if (!result.verified) return no("unverified", 401);
      await env.DB.prepare("update admin_credentials set counter = ?, last_used_at = ? where id = ?").bind(result.authenticationInfo.newCounter, Date.now(), stored.id).run();
      return withCookies(await startSession(env));
    }

    case "logout":
      return withCookies(await endSession(request, env));

    default:
      return no("not found", 404);
  }
}

/** D1 says "no such table" until migrations/0001_analytics.sql has run. */
const missing = (e: unknown) => /no such table/i.test((e as Error).message);

export async function admin(request: Request, env: Env) {
  try {
    if (request.method === "GET") return await get(request, env);
    if (request.method === "POST") return await post(request, env);
    return no("method", 405);
  } catch (e) {
    console.error("admin:", (e as Error).message);
    return missing(e) ? no("migration", 503) : no("failed", 500);
  }
}
