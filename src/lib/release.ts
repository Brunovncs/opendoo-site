const repo = "Brunovncs/opendoo";
const fallback = { version: null, download: `https://github.com/${repo}/releases/latest` };

export type Release = { version: string | null; download: string };

let cached: Promise<Release> | undefined;

/** The latest release, read once per build. A failed lookup falls back to the releases page. */
export function latestRelease(): Promise<Release> {
  cached ??= (async () => {
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
        headers: { Accept: "application/vnd.github+json", "User-Agent": "opendoo-site" },
      });
      if (!res.ok) return fallback;
      const data = (await res.json()) as { tag_name?: string; assets?: { name: string; browser_download_url: string }[] };
      const setup = data.assets?.find((a) => a.name.endsWith("_x64-setup.exe"));
      return {
        version: data.tag_name?.replace(/^v/, "") ?? null,
        download: setup?.browser_download_url ?? fallback.download,
      };
    } catch {
      return fallback;
    }
  })();
  return cached;
}
