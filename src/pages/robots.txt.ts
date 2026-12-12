import type { APIRoute } from "astro";
import { site } from "../lib/site";

export const GET: APIRoute = () =>
  new Response(["User-agent: *", "Allow: /", "Disallow: /admin/", "Disallow: /api/", "", `Sitemap: ${new URL("/sitemap-index.xml", site).href}`, ""].join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
