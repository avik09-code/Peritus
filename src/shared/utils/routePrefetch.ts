import { normalizePathname } from './routeUtils';

export const routeLoaders = {
  '/about': () => import('../../app/about/AboutPage'),
  '/services': () => import('../../app/services/ServicesPage'),
  '/services/detail': () => import('../../app/services/ServiceDetailPage'),
  '/life-at-peritus': () => import('../../app/life-at-peritus/LifeAtPeritusPage'),
  '/careers': () => import('../../app/careers/CareersPage'),
  '/contact': () => import('../../app/contact/ContactPage'),
  '/security-compliance': () => import('../../app/security/SecurityCompliancePage'),
  '/privacy-policy': () => import('../../app/legal/PrivacyPolicyPage'),
  '/terms-of-use': () => import('../../app/legal/TermsOfUsePage'),
  '/404': () => import('../../app/legal/NotFoundPage'),
};

const prefetchedPaths = new Set<string>();

export function prefetchRoute(rawPath: string): void {
  if (typeof window === 'undefined') return;
  const clean = normalizePathname(rawPath).toLowerCase();
  if (clean === '/' || prefetchedPaths.has(clean)) return;

  let loader: (() => Promise<unknown>) | undefined;
  if (clean.startsWith('/services/')) {
    loader = routeLoaders['/services/detail'];
  } else {
    loader = routeLoaders[clean as keyof typeof routeLoaders];
  }

  if (loader) {
    prefetchedPaths.add(clean);
    loader().catch(() => {
      prefetchedPaths.delete(clean);
    });
  }
}

export function prefetchCommonRoutesOnIdle(): void {
  if (typeof window === 'undefined') return;

  const schedule = (fn: () => void) => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (typeof w.requestIdleCallback === 'function') {
      w.requestIdleCallback(fn, { timeout: 2200 });
    } else {
      window.setTimeout(fn, 1400);
    }
  };

  schedule(() => {
    prefetchRoute('/services');
    prefetchRoute('/about');
    prefetchRoute('/contact');
    prefetchRoute('/careers');
  });
}
