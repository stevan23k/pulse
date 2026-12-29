interface GitHubRelease {
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url: string;
  published_at: string | null;
  created_at: string;
  draft: boolean;
  prerelease: boolean;
  assets: Array<{ name: string; browser_download_url: string; size: number }>;
}

const API_URL = 'https://api.github.com/repos/stevan23k/gym_hub/releases?per_page=20';
const CACHE_KEY = 'pulse-github-releases';
const CACHE_DURATION_MS = 5 * 60 * 1000;

export async function initLatestApkDownload(): Promise<void> {
  const links = document.querySelectorAll<HTMLAnchorElement>('[data-latest-apk]');
  const changelog = document.querySelector<HTMLElement>('[data-github-releases]');
  if (links.length === 0 && !changelog) return;

  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const value = JSON.parse(cached) as { releases: GitHubRelease[]; expires: number };
      if (value.expires > Date.now() && Array.isArray(value.releases)) {
        applyReleases(value.releases, links, changelog);
        return;
      }
    }
  } catch {
    // Storage can be unavailable in private browsing; fetch the releases anyway.
  }

  try {
    const response = await fetch(API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!response.ok) return;

    const releases = ((await response.json()) as GitHubRelease[])
      .filter((release) => !release.draft && !release.prerelease)
      .sort((a, b) => releaseTimestamp(b) - releaseTimestamp(a));
    applyReleases(releases, links, changelog);

    try {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ releases, expires: Date.now() + CACHE_DURATION_MS }),
      );
    } catch {
      // The page still works without a browser cache.
    }
  } catch {
    // Keep the release links and changelog rendered in the page as a fallback.
  }
}

function applyReleases(
  releases: GitHubRelease[],
  links: NodeListOf<HTMLAnchorElement>,
  changelog: HTMLElement | null,
): void {
  const latest = releases[0];
  if (!latest) return;

  const latestApk = latest.assets.find((asset) => asset.name.toLowerCase().endsWith('.apk'));
  if (latestApk) links.forEach((link) => (link.href = latestApk.browser_download_url));
  syncVersionLabels(latest.tag_name);
  if (changelog) syncChangelog(changelog, releases);
}

function syncChangelog(list: HTMLElement, releases: GitHubRelease[]): void {
  const latest = releases[0];
  if (!latest) return;

  for (const release of releases) {
    const exists = Array.from(list.querySelectorAll<HTMLElement>('[data-release-version]')).some(
      (card) => card.dataset.releaseVersion === release.tag_name,
    );
    if (!exists) list.prepend(createReleaseCard(release, list));
  }

  const cards = Array.from(list.querySelectorAll<HTMLElement>('[data-release-version]'));
  const latestCard = cards.find((card) => card.dataset.releaseVersion === latest.tag_name);
  cards.forEach((card) => {
    card.classList.toggle('is-latest', card === latestCard);
    card.querySelector('[data-release-latest-badge]')?.remove();
  });
  if (latestCard) {
    list.prepend(latestCard);
    const version = latestCard.querySelector('.release-ver');
    const badge = document.createElement('span');
    badge.dataset.releaseLatestBadge = '';
    badge.style.cssText = 'display:inline-block;margin-top:0.55rem;padding:0.2rem 0.6rem;border-radius:999px;background:var(--accent-soft);color:#005a4f;font-size:0.78rem;font-weight:650;';
    badge.textContent = list.dataset.latestLabel ?? 'Latest';
    version?.append(badge);
  }
}

function createReleaseCard(release: GitHubRelease, list: HTMLElement): HTMLElement {
  const card = document.createElement('article');
  card.className = 'release-card';
  card.dataset.releaseVersion = release.tag_name;
  card.dataset.reveal = '';

  const version = document.createElement('div');
  version.className = 'release-ver';
  const strong = document.createElement('strong');
  strong.textContent = release.tag_name;
  const publishedAt = release.published_at ?? release.created_at;
  const time = document.createElement('time');
  time.dateTime = publishedAt;
  time.textContent = publishedAt.slice(0, 10);
  version.append(strong, time);

  const body = document.createElement('div');
  body.className = 'release-body';
  const title = document.createElement('h3');
  title.textContent = release.name?.trim() || release.tag_name;
  body.append(title);
  appendReleaseNotes(body, release.body ?? '');

  const actions = document.createElement('div');
  actions.className = 'release-actions';
  const apk = release.assets.find((asset) => asset.name.toLowerCase().endsWith('.apk'));
  if (apk) {
    const download = document.createElement('a');
    download.href = apk.browser_download_url;
    download.className = 'btn btn-primary btn-sm';
    download.textContent = (list.dataset.downloadTemplate ?? 'Download ({size})').replace(
      '{size}',
      formatSize(apk.size),
    );
    actions.append(download);
  }
  const github = document.createElement('a');
  github.href = release.html_url;
  github.target = '_blank';
  github.rel = 'noopener noreferrer';
  github.className = 'btn btn-secondary btn-sm';
  github.textContent = list.dataset.viewGithubLabel ?? 'View on GitHub';
  actions.append(github);

  card.append(version, body, actions);
  return card;
}

function appendReleaseNotes(container: HTMLElement, markdown: string): void {
  let list: HTMLUListElement | null = null;
  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) {
      list = null;
      continue;
    }

    const heading = line.match(/^#{1,4}\s+(.+)$/);
    if (heading) {
      list = null;
      const element = document.createElement('h4');
      element.textContent = cleanMarkdown(heading[1]);
      container.append(element);
      continue;
    }

    const bullet = line.match(/^[-*]\s+(.+)$/);
    if (bullet) {
      if (!list) {
        list = document.createElement('ul');
        list.className = 'clean-list';
        container.append(list);
      }
      const item = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = cleanMarkdown(bullet[1]);
      item.append(span);
      list.append(item);
      continue;
    }

    list = null;
    const paragraph = document.createElement('p');
    paragraph.textContent = cleanMarkdown(line);
    container.append(paragraph);
  }
}

function cleanMarkdown(text: string): string {
  return text.replace(/\*\*(.*?)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1');
}

function formatSize(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function releaseTimestamp(release: GitHubRelease): number {
  return Date.parse(release.published_at ?? release.created_at);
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
