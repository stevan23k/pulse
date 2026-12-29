interface GitHubRelease {
  tag_name: string;
  assets: Array<{ name: string; browser_download_url: string }>;
}

const API_URL = 'https://api.github.com/repos/stevan23k/gym_hub/releases/latest';
const CACHE_KEY = 'pulse-latest-apk';
const CACHE_DURATION_MS = 5 * 60 * 1000;

export async function initLatestApkDownload(): Promise<void> {
  const links = document.querySelectorAll<HTMLAnchorElement>('[data-latest-apk]');
  if (links.length === 0) return;

  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const value = JSON.parse(cached) as {
        url: string;
        version: string;
        expires: number;
      };
      if (value.expires > Date.now()) {
        links.forEach((link) => (link.href = value.url));
        syncVersionLabels(value.version);
        return;
      }
    }
  } catch {
    // Storage can be unavailable in private browsing; fetch the release anyway.
  }

  try {
    const response = await fetch(API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!response.ok) return;

    const release = (await response.json()) as GitHubRelease;
    const apk = release.assets.find((asset) => asset.name.toLowerCase().endsWith('.apk'));
    if (!apk) return;

    links.forEach((link) => (link.href = apk.browser_download_url));
    syncVersionLabels(release.tag_name);
    try {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          url: apk.browser_download_url,
          version: release.tag_name,
          expires: Date.now() + CACHE_DURATION_MS,
        }),
      );
    } catch {
      // The links already work even if the browser blocks local storage.
    }
  } catch {
    // Keep the current release URL rendered in the page as a fallback.
  }
}

function syncVersionLabels(latestVersion: string): void {
  const currentVersion = document.documentElement.dataset.currentVersion;
  if (!currentVersion || currentVersion === latestVersion) return;

  const isHistory = (element: Element | null): boolean =>
    Boolean(element?.closest('[data-version-history]'));
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (!isHistory(node.parentElement)) textNodes.push(node);
  }
  for (const node of textNodes) {
    if (node.data.includes(currentVersion)) {
      node.data = node.data.replaceAll(currentVersion, latestVersion);
    }
  }

  document.querySelectorAll<HTMLElement>('[aria-label]').forEach((element) => {
    if (isHistory(element)) return;
    const label = element.getAttribute('aria-label');
    if (label?.includes(currentVersion)) {
      element.setAttribute('aria-label', label.replaceAll(currentVersion, latestVersion));
    }
  });
}
