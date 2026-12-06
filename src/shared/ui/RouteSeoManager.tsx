import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ROUTE_SEO_META, SITE_CONFIG } from '../config/siteConfig';
import { resolveCanonicalRoute } from '../utils/routeUtils';

function upsertMeta(attr: 'name' | 'property', key: string, value: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function upsertLink(rel: string, href: string): void {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export const RouteSeoManager: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const canonicalPath = resolveCanonicalRoute(pathname);
    const metaKey = canonicalPath ?? '/404';
    const meta = ROUTE_SEO_META[metaKey] ?? ROUTE_SEO_META['/404'] ?? ROUTE_SEO_META['/'];
    const canonicalUrl = `${window.location.origin}${canonicalPath ?? pathname}`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.companyName);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertLink('canonical', canonicalUrl);
  }, [pathname]);

  return null;
};
