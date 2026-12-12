import { admin } from "./admin";
import { botOf } from "./analytics";
import { ping, report } from "./app";
import { collect } from "./events";
import { canonicalRedirect } from "./hosts";
import type { Env } from "./util";

/**
 * The site is static files (dist/). This worker sits in front of them for four things: the page
 * events (/api/e), the admin API (/api/admin), what the OpenDoo app sends (/api/app, worker/app.ts)
 * and a note of every search or AI crawler that reads a page. The hashed bundles under /_astro skip it (wrangler.jsonc).
 */
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const moved = canonicalRedirect(request.method, url);
    if (moved) return Response.redirect(moved, 301);
    const path = url.pathname.replace(/\/$/, "");
    if (path === "/api/e") return request.method === "POST" ? collect(request, env, ctx) : new Response(null, { status: 405 });
    if (path === "/api/admin") return admin(request, env);
    if (path === "/api/app/ping" || path === "/api/app/report") {
      if (request.method !== "POST") return new Response(null, { status: 405 });
      return (path === "/api/app/ping" ? ping : report)(request, env).catch((e: Error) => {
        console.error(path, e.message);
        return new Response(JSON.stringify({ error: e.message.includes("no such table") ? "migration" : "server" }), { status: 503, headers: { "Content-Type": "application/json" } });
      });
    }
    if (url.pathname.startsWith("/api/")) return new Response("Not found", { status: 404 });
    // @astrojs/sitemap writes sitemap-index.xml; crawlers that guess the usual name land there too.
    if (path === "/sitemap.xml") return Response.redirect(new URL("/sitemap-index.xml", url).href, 301);

    const bot = botOf(request.headers.get("user-agent") ?? "");
    if (bot) {
      const write = env.DB.prepare("insert into bot_hits (at, bot, path) values (?, ?, ?)").bind(Date.now(), bot, url.pathname.slice(0, 200)).run();
      ctx.waitUntil(write.catch((e: Error) => console.error("bot_hits:", e.message)));
    }

    const response = await env.ASSETS.fetch(request);
    if (!url.pathname.startsWith("/admin")) return response;
    const headers = new Headers(response.headers);
    headers.set("X-Robots-Tag", "noindex, nofollow");
    headers.set("Referrer-Policy", "no-referrer");
    headers.set("Cache-Control", "no-store");
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  },
} satisfies ExportedHandler<Env>;
