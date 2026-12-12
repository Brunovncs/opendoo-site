/** The site's own address. The other two still answer, so links and the installed app keep working. */
export const CANONICAL = "opendoo.app";
const OWN = new Set([CANONICAL, `www.${CANONICAL}`, "opendoo.brunovncs.workers.dev"]);

export const isOwnHost = (host: string | null) => !!host && OWN.has(host.toLowerCase());

/**
 * Where a page request on another of our hosts moves to, or null to serve it where it is. Never /api/: every installed
 * app posts to the workers.dev address and doesn't follow redirects. /admin/ moves too: its passkey is bound to
 * opendoo.app (ADMIN_ORIGIN).
 */
export function canonicalRedirect(method: string, url: URL): string | null {
  const host = url.hostname.toLowerCase();
  if (host === CANONICAL || !OWN.has(host)) return null;
  if (method !== "GET" && method !== "HEAD") return null;
  if (url.pathname === "/api" || url.pathname.startsWith("/api/")) return null;
  return `https://${CANONICAL}${url.pathname}${url.search}`;
}
