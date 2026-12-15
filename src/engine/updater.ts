export const APP_VERSION = '1.2.1';
export const GITHUB_OWNER = 'duynguyendnhhb08';
export const GITHUB_REPO = 'cops';
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`;
export const GITHUB_GIT_URL = `${GITHUB_REPO_URL}.git`;
export const GITHUB_ZIP_URL = `${GITHUB_REPO_URL}/archive/refs/heads/main.zip`;

export interface RemoteVersionInfo {
  version: string;
  releaseDate?: string;
  changelog: string[];
  downloadUrl: string;
  source: 'version_json' | 'github_release';
}

export interface UpdateCheckResult {
  status: 'up_to_date' | 'update_available' | 'error';
  currentVersion: string;
  remote?: RemoteVersionInfo;
  localUpdaterAvailable: boolean;
  errorMessage?: string;
  checkedAt: string;
}

export function compareSemver(a: string, b: string): number {
  const pa = a.replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const pb = b.replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length, 3);
  for (let i = 0; i < len; i++) {
    const va = pa[i] ?? 0;
    const vb = pb[i] ?? 0;
    if (va > vb) return 1;
    if (va < vb) return -1;
  }
  return 0;
}

/**
 * Checks if the local portable launcher API (/api/health) is running alongside the app,
 * enabling 1-click automatic in-place updates directly from GitHub.
 */
export async function detectLocalUpdater(): Promise<boolean> {
  try {
    const res = await fetch('/api/health', { cache: 'no-store' });
    if (!res.ok) return false;
    const data = await res.json();
    return Boolean(data && data.autoUpdateSupported);
  } catch {
    return false;
  }
}

/**
 * Checks GitHub (raw version.json on main/master + GitHub Releases API) for a newer version.
 */
export async function checkForUpdates(): Promise<UpdateCheckResult> {
  const checkedAt = new Date().toLocaleTimeString();
  const localUpdaterAvailable = await detectLocalUpdater();
  const bust = Date.now();

  // 1. Try raw version.json from main branch (instant updates on every push!)
  const candidates = [
    `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/main/version.json?t=${bust}`,
    `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/master/version.json?t=${bust}`,
  ];

  for (const url of candidates) {
    try {
      const resp = await fetch(url, { cache: 'no-store' });
      if (resp.ok) {
        const data = await resp.json();
        const remoteVer = String(data.version || '1.0.0');
        const hasUpdate = compareSemver(remoteVer, APP_VERSION) > 0;
        return {
          status: hasUpdate ? 'update_available' : 'up_to_date',
          currentVersion: APP_VERSION,
          localUpdaterAvailable,
          checkedAt,
          remote: {
            version: remoteVer,
            releaseDate: data.releaseDate,
            changelog: Array.isArray(data.changelog) ? data.changelog : [],
            downloadUrl: data.zipUrl || GITHUB_ZIP_URL,
            source: 'version_json',
          },
        };
      }
    } catch {
      // try next source
    }
  }

  // 2. Fallback: GitHub Releases API
  try {
    const relResp = await fetch(
      `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`,
      { cache: 'no-store' }
    );
    if (relResp.ok) {
      const rel = await relResp.json();
      const remoteVer = String(rel.tag_name || '1.0.0').replace(/^v/i, '');
      const hasUpdate = compareSemver(remoteVer, APP_VERSION) > 0;
      return {
        status: hasUpdate ? 'update_available' : 'up_to_date',
        currentVersion: APP_VERSION,
        localUpdaterAvailable,
        checkedAt,
        remote: {
          version: remoteVer,
          releaseDate: rel.published_at?.slice(0, 10),
          changelog: rel.body ? String(rel.body).split('\n').filter(Boolean) : [],
          downloadUrl: rel.html_url || GITHUB_ZIP_URL,
          source: 'github_release',
        },
      };
    }
  } catch {
    // ignore
  }

  return {
    status: 'error',
    currentVersion: APP_VERSION,
    localUpdaterAvailable,
    checkedAt,
    errorMessage:
      'Không thể kết nối tới GitHub (kiểm tra kết nối mạng hoặc repo chưa được đẩy lên).',
  };
}

/**
 * Triggers automatic in-place download & update via the portable launcher backend.
 */
export async function triggerLocalAutoUpdate(): Promise<{
  ok: boolean;
  message: string;
  method?: string;
}> {
  try {
    const res = await fetch('/api/auto-update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ repoUrl: GITHUB_GIT_URL, zipUrl: GITHUB_ZIP_URL }),
    });
    const data = await res.json();
    return {
      ok: Boolean(res.ok && data.ok),
      message: data.message || (res.ok ? 'Cập nhật thành công!' : 'Lỗi cập nhật.'),
      method: data.method,
    };
  } catch (err) {
    return {
      ok: false,
      message: `Không kết nối được trình cập nhật nội bộ: ${
        err instanceof Error ? err.message : String(err)
      }`,
    };
  }
}
