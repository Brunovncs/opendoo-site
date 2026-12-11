/**
 * Page events for the anonymous statistics (worker/events.ts), as on the OpenController and Texel
 * sites. Batched and sent with sendBeacon, so they never delay a click or a navigation. No cookie,
 * no id: the server makes a visitor of the day from the request itself.
 */

type Ev = { t: "view" | "leave" | "click"; n?: string; l?: string; v?: number; s?: number };

const queue: Ev[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;

const clean = (s: string | null | undefined, max: number) => (s ?? "").replace(/\s+/g, " ").trim().slice(0, max);

function utm() {
  const p = new URLSearchParams(location.search);
  const out: Record<string, string> = {};
  for (const k of ["source", "medium", "campaign"]) {
    const v = p.get(`utm_${k}`) ?? (k === "source" ? p.get("ref") : null);
    if (v) out[k] = v;
  }
  return out;
}

/** The referrer "/" had before sending the visitor to their language (Base.astro), else this page's own. */
let referrer = document.referrer;
try {
  const kept = sessionStorage.getItem("referrer");
  if (kept !== null) {
    referrer = kept;
    sessionStorage.removeItem("referrer");
  }
} catch {
  // Storage blocked: the page's own referrer stands.
}

function flush() {
  if (timer) clearTimeout(timer);
  timer = null;
  if (!queue.length) return;
  const body = JSON.stringify({ path: location.pathname, lang: document.documentElement.lang, ref: referrer, utm: utm(), ev: queue.splice(0) });
  try {
    if (navigator.sendBeacon?.("/api/e", new Blob([body], { type: "text/plain" }))) return;
  } catch {
    // Fall through to fetch.
  }
  fetch("/api/e", { method: "POST", body, keepalive: true }).catch(() => {});
}

function track(t: Ev["t"], n?: string, l?: string, v?: number, s?: number) {
  queue.push({ t, ...(n ? { n } : {}), ...(l ? { l: clean(l, 160) } : {}), ...(v !== undefined ? { v } : {}), ...(s !== undefined ? { s } : {}) });
  if (t === "view" || t === "leave") return flush();
  if (!timer) timer = setTimeout(flush, 1500);
}

/** The installer, or the releases page when the build couldn't read the latest release. */
const DOWNLOAD = /^\/Brunovncs\/opendoo\/releases\/(download\/|latest)/;

/** What a click was on: a download, a link out, a page link or a button. */
function describe(target: Element): [string, string] | null {
  const el = target.closest<HTMLElement>("a[href], button, summary");
  if (!el) return null;
  if (el instanceof HTMLAnchorElement) {
    let url: URL;
    try {
      url = new URL(el.href);
    } catch {
      return null;
    }
    if (url.hostname === "github.com" && DOWNLOAD.test(url.pathname)) return ["download", clean(url.pathname.split("/").pop(), 120)];
    if (url.host !== location.host) return ["outbound", clean(url.hostname.replace(/^www\./, "") + url.pathname, 120)];
    return ["link", clean(url.pathname + url.hash, 120)];
  }
  if (el.tagName === "SUMMARY") return ["expand", clean(el.getAttribute("aria-label") || el.textContent, 120)];
  return ["button", clean(el.getAttribute("aria-label") || el.textContent, 80)];
}

/**
 * Counts the page view, clicks, how long the page was read and how far down. Not on localhost
 * (unless localStorage `opendoo:track` is "1", to test it), so development stays out of the numbers.
 */
export function startTracking() {
  let forced = false;
  try {
    forced = localStorage.getItem("opendoo:track") === "1";
  } catch {
    forced = false;
  }
  // "/" is on its way to the visitor's language (Base.astro): that page counts the view.
  if (document.documentElement.dataset.leaving) return;
  if (!forced && (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || navigator.webdriver)) return;
  track("view");
  let visible = document.visibilityState === "visible" ? Date.now() : 0;
  let seconds = 0;
  let depth = 0;
  let sent = false;
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    depth = Math.max(depth, max > 0 ? Math.min(100, Math.round((scrollY / max) * 100)) : 100);
  };
  const leave = () => {
    if (visible) seconds += (Date.now() - visible) / 1000;
    visible = 0;
    if (sent || seconds < 1) return;
    sent = true;
    track("leave", undefined, undefined, Math.min(Math.round(seconds), 3600), depth);
  };
  onScroll();
  addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") leave();
    else if (!sent) visible = Date.now();
  });
  addEventListener("pagehide", leave);
  document.addEventListener(
    "click",
    (e) => {
      const hit = e.target instanceof Element ? describe(e.target) : null;
      if (!hit) return;
      track("click", hit[0], hit[1]);
      // A link that leaves the page takes the queue with it.
      if (hit[0] !== "button" && hit[0] !== "expand") flush();
    },
    { capture: true },
  );
}
