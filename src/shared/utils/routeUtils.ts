export const VALID_STATIC_ROUTES: readonly string[] = [
  '/',
  '/about',
  '/services',
  '/life-at-peritus',
  '/careers',
  '/contact',
  '/security-compliance',
  '/privacy-policy',
  '/terms-of-use',
];

export const VALID_SERVICE_IDS: readonly string[] = [
  'accounting-cfo',
  'consultancy',
  'tax-services',
  'corporate-services',
];

const BUILD_ID_STORAGE_KEY = 'peritus_build_id';
const LAST_VALID_PATH_STORAGE_KEY = 'peritus_last_valid_path';
const LAST_HMR_TS_STORAGE_KEY = 'peritus_last_hmr_ts';
const HMR_RECOVERY_WINDOW_MS = 25_000;

export const CURRENT_BUILD_ID: string =
  typeof __PERITUS_BUILD_ID__ !== 'undefined' ? __PERITUS_BUILD_ID__ : 'dev';

if (import.meta.hot && typeof window !== 'undefined') {
  const markHotUpdate = () => {
    try {
      window.sessionStorage.setItem(LAST_HMR_TS_STORAGE_KEY, String(Date.now()));
    } catch {
      // Ignore storage access errors in restricted frames
    }
  };
  import.meta.hot.on('vite:beforeUpdate', markHotUpdate);
  import.meta.hot.on('vite:afterUpdate', markHotUpdate);
  import.meta.hot.on('vite:beforeFullReload', markHotUpdate);
}

/**
 * Strips query strings and hash fragments, collapses duplicate slashes,
 * ensures a leading slash, and removes trailing slashes (except root '/').
 */
export function normalizePathname(rawPath: string): string {
  const pathOnly = (rawPath || '').split(/[?#]/)[0].trim();
  const collapsed = pathOnly.replace(/\/+/g, '/');
  if (!collapsed || collapsed === '/') {
    return '/';
  }
  const withLeadingSlash = collapsed.startsWith('/') ? collapsed : `/${collapsed}`;
  const withoutTrailing = withLeadingSlash.replace(/\/+$/, '');
  return withoutTrailing || '/';
}

/**
 * Resolves any tolerant variant of a valid route (trailing slash, mixed case,
 * empty path, /index.html, /index.htm, duplicate slashes, query/hash) to its
 * canonical route path, or returns null for genuinely unknown paths.
 */
export function resolveCanonicalRoute(rawPath: string): string | null {
  const normalized = normalizePathname(rawPath);
  const lower = normalized.toLowerCase();

  if (lower === '/' || lower === '/index.html' || lower === '/index.htm') {
    return '/';
  }

  const withoutIndexDoc = lower.replace(/\/index\.html?$/, '') || '/';

  if (VALID_STATIC_ROUTES.includes(withoutIndexDoc)) {
    return withoutIndexDoc;
  }

  if (withoutIndexDoc.startsWith('/services/')) {
    const rest = withoutIndexDoc.slice('/services/'.length);
    if (rest && !rest.includes('/')) {
      const matchedId = VALID_SERVICE_IDS.find((id) => id.toLowerCase() === rest);
      if (matchedId) {
        return `/services/${matchedId}`;
      }
    }
  }

  return null;
}

function normalizePrefix(prefix: string): string | undefined {
  const cleaned = normalizePathname(prefix);
  return cleaned === '/' ? undefined : cleaned;
}

/**
 * Automatically detects when the app is served from a sub-path (e.g. preview proxy
 * prefix, non-root Vite base, or ./dist/index.html fallback) and returns the exact
 * basename for BrowserRouter. Returns undefined when mounted at root '/' or file://.
 */
export function detectRouterBasename(rawWindowPathname?: string): string | undefined {
  if (typeof window === 'undefined' || window.location.protocol === 'file:') {
    return undefined;
  }

  const pathname = normalizePathname(rawWindowPathname ?? window.location.pathname);

  const matchPathPrefix = (candidatePrefix: string | undefined): string | undefined => {
    if (!candidatePrefix || candidatePrefix === '/') return undefined;
    const normalizedPrefix = normalizePrefix(candidatePrefix);
    if (!normalizedPrefix) return undefined;

    const lowerPath = pathname.toLowerCase();
    const lowerPrefix = normalizedPrefix.toLowerCase();
    if (lowerPath === lowerPrefix || lowerPath.startsWith(`${lowerPrefix}/`)) {
      return pathname.slice(0, normalizedPrefix.length);
    }
    return undefined;
  };

  // 1. Explicit proxy / HTML <meta name="app-base"> or <base href="...">
  if (typeof document !== 'undefined') {
    const metaBase = document.querySelector('meta[name="app-base"]')?.getAttribute('content');
    const matchedMeta = matchPathPrefix(metaBase || undefined);
    if (matchedMeta) return matchedMeta;

    const baseHref = document.querySelector('base')?.getAttribute('href');
    if (baseHref) {
      try {
        const basePath = new URL(baseHref, window.location.origin).pathname;
        const matchedBase = matchPathPrefix(basePath);
        if (matchedBase) return matchedBase;
      } catch {
        // Ignore malformed base href
      }
    }
  }

  // 2. Non-root Vite BASE_URL when configured as an absolute sub-path
  const envBase = import.meta.env?.BASE_URL;
  if (typeof envBase === 'string' && envBase.startsWith('/') && envBase !== '/') {
    const matchedEnv = matchPathPrefix(envBase);
    if (matchedEnv) return matchedEnv;
  }

  // 3. Sub-path detected from ESM module URL (Vite dev server or chunked build)
  try {
    const modulePath = new URL(import.meta.url).pathname;
    for (const marker of ['/src/', '/assets/']) {
      const markerIdx = modulePath.indexOf(marker);
      if (markerIdx > 0) {
        const matchedModule = matchPathPrefix(modulePath.slice(0, markerIdx));
        if (matchedModule) return matchedModule;
      }
    }
  } catch {
    // Inline/data URLs fall through
  }

  // 4. Sub-path detected from script entry tags in index.html
  if (typeof document !== 'undefined') {
    const scripts = document.querySelectorAll('script[src]');
    for (const scriptEl of Array.from(scripts)) {
      const srcAttr = scriptEl.getAttribute('src') || '';
      if (!srcAttr.startsWith('/')) continue;
      try {
        const scriptPath = new URL(srcAttr, window.location.origin).pathname;
        for (const marker of ['/src/main.tsx', '/@vite/client', '/assets/']) {
          const markerIdx = scriptPath.indexOf(marker);
          if (markerIdx > 0) {
            const matchedScript = matchPathPrefix(scriptPath.slice(0, markerIdx));
            if (matchedScript) return matchedScript;
          }
        }
      } catch {
        // Ignore unparseable script src
      }
    }
  }

  // 5. Fallback sub-path if launched via /dist or /<prefix>/dist/index.html
  const distMatch = pathname.match(/^(.*\/dist)(?:\/(.*))?$/i);
  if (distMatch) {
    const distBase = distMatch[1];
    const remainder = `/${distMatch[2] || ''}`;
    if (resolveCanonicalRoute(remainder) !== null) {
      return distBase;
    }
  }

  return undefined;
}

/**
 * Records the active valid route and build ID for post-rebuild recovery.
 */
export function recordValidRouteVisit(canonicalPath: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(LAST_VALID_PATH_STORAGE_KEY, canonicalPath);
    window.sessionStorage.setItem(BUILD_ID_STORAGE_KEY, CURRENT_BUILD_ID);
  } catch {
    // Ignore storage access errors
  }
}

/**
 * Distinguishes an unknown path left over after a rebuild/hot-reload (send to Home '/')
 * from a visitor manually mistyping an unknown URL on the deployed site (show 404).
 */
export function evaluateUnknownPathAction(routerPathname: string): 'home' | '404' {
  if (typeof window === 'undefined') return '404';

  const normalizedUnknown = normalizePathname(routerPathname).toLowerCase();

  try {
    const lastHmrRaw = window.sessionStorage.getItem(LAST_HMR_TS_STORAGE_KEY);
    const lastHmrTs = lastHmrRaw ? Number(lastHmrRaw) : 0;
    const prevBuildId = window.sessionStorage.getItem(BUILD_ID_STORAGE_KEY);
    const lastValidPath = window.sessionStorage.getItem(LAST_VALID_PATH_STORAGE_KEY);

    if (lastHmrTs > 0 && Date.now() - lastHmrTs < HMR_RECOVERY_WINDOW_MS) {
      window.sessionStorage.removeItem(LAST_HMR_TS_STORAGE_KEY);
      window.sessionStorage.setItem(BUILD_ID_STORAGE_KEY, CURRENT_BUILD_ID);
      return 'home';
    }

    if (prevBuildId && prevBuildId !== CURRENT_BUILD_ID) {
      const wasSamePath =
        Boolean(lastValidPath) && lastValidPath!.toLowerCase() === normalizedUnknown;
      const navEntry = window.performance?.getEntriesByType?.('navigation')?.[0] as
        | PerformanceNavigationTiming
        | undefined;
      const isReload = navEntry?.type === 'reload';

      window.sessionStorage.setItem(BUILD_ID_STORAGE_KEY, CURRENT_BUILD_ID);
      if (wasSamePath || isReload) {
        return 'home';
      }
    }

    window.sessionStorage.setItem(BUILD_ID_STORAGE_KEY, CURRENT_BUILD_ID);
  } catch {
    return '404';
  }

  return '404';
}
