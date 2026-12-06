import React, { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CustomCursor } from '../ui/CustomCursor';
import { WhatsAppButton } from '../ui/WhatsAppButton';
import { CookieNotice } from '../ui/CookieNotice';
import { RouteSeoManager } from '../ui/RouteSeoManager';
import { AiAssistant } from '../chat/AiAssistant';
import { ROUTE_SEO_META } from '../config/siteConfig';
import { recordValidRouteVisit, resolveCanonicalRoute } from '../utils/routeUtils';

const IDLE_TIMEOUT_MS = 5000;

export const Layout: React.FC = () => {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRenderRef = useRef(true);
  const [routeAnnouncement, setRouteAnnouncement] = useState('');

  useEffect(() => {
    const canonical = resolveCanonicalRoute(location.pathname);
    if (canonical) {
      recordValidRouteVisit(canonical);
    }

    const meta = ROUTE_SEO_META[canonical ?? '/404'] ?? ROUTE_SEO_META['/'];
    if (!isFirstRenderRef.current) {
      setRouteAnnouncement(`Navigated to ${meta.title}`);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        }
      }, 60);
      isFirstRenderRef.current = false;
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    if (!isFirstRenderRef.current && mainRef.current) {
      mainRef.current.focus({ preventScroll: true });
    }
    isFirstRenderRef.current = false;
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const root = document.documentElement;
    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (motionQuery?.matches) {
      root.removeAttribute('data-idle');
      return;
    }

    let timeoutId: number | undefined;

    const resetIdleTimer = () => {
      root.removeAttribute('data-idle');
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
      timeoutId = window.setTimeout(() => {
        if (!motionQuery?.matches) {
          root.setAttribute('data-idle', 'true');
        }
      }, IDLE_TIMEOUT_MS);
    };

    const events: Array<keyof WindowEventMap> = [
      'mousemove',
      'mousedown',
      'keydown',
      'scroll',
      'touchstart',
      'pointerdown',
    ];

    events.forEach((evt) => window.addEventListener(evt, resetIdleTimer, { passive: true }));
    resetIdleTimer();

    return () => {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
      events.forEach((evt) => window.removeEventListener(evt, resetIdleTimer));
      root.removeAttribute('data-idle');
    };
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] flex flex-col font-body selection:bg-[var(--theme-accent)] selection:text-white transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[var(--z-modal)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:bg-[var(--theme-band)] focus:text-white focus:rounded-md focus:shadow-lg"
        >
          Skip to content
        </a>
        <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {routeAnnouncement}
        </div>
        <RouteSeoManager />
        <CustomCursor />
        <Navbar />
        <main
          ref={mainRef}
          id="main-content"
          tabIndex={-1}
          className="flex-1 pt-[64px] sm:pt-[68px] overflow-x-clip focus:outline-none"
        >
          <div key={location.pathname} className="w-full page-route-enter">
            <Outlet />
          </div>
        </main>
        <Footer />
        <CookieNotice />
        <WhatsAppButton />
        <AiAssistant />
      </div>
    </MotionConfig>
  );
};
