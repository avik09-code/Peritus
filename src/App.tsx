import React, { Suspense, lazy, startTransition, useEffect, useMemo, useState } from 'react';
import { BrowserRouter, HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Layout } from './shared/layout/Layout';
import { ThemeProvider } from './shared/theme/ThemeContext';
import { preloadAllMedia } from './assets/media';
import { HomePage } from './app/home/HomePage';
import { RouteSkeleton } from './shared/ui/RouteSkeleton';
import { routeLoaders, prefetchCommonRoutesOnIdle } from './shared/utils/routePrefetch';
import {
  detectRouterBasename,
  evaluateUnknownPathAction,
  resolveCanonicalRoute,
} from './shared/utils/routeUtils';

const AboutPage = lazy(() => routeLoaders['/about']().then((m) => ({ default: m.AboutPage })));
const ServicesPage = lazy(() =>
  routeLoaders['/services']().then((m) => ({ default: m.ServicesPage }))
);
const ServiceDetailPage = lazy(() =>
  routeLoaders['/services/detail']().then((m) => ({ default: m.ServiceDetailPage }))
);
const LifeAtPeritusPage = lazy(() =>
  routeLoaders['/life-at-peritus']().then((m) => ({ default: m.LifeAtPeritusPage }))
);
const CareersPage = lazy(() =>
  routeLoaders['/careers']().then((m) => ({ default: m.CareersPage }))
);
const ContactPage = lazy(() =>
  routeLoaders['/contact']().then((m) => ({ default: m.ContactPage }))
);
const SecurityCompliancePage = lazy(() =>
  routeLoaders['/security-compliance']().then((m) => ({
    default: m.SecurityCompliancePage,
  }))
);
const PrivacyPolicyPage = lazy(() =>
  routeLoaders['/privacy-policy']().then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsOfUsePage = lazy(() =>
  routeLoaders['/terms-of-use']().then((m) => ({ default: m.TermsOfUsePage }))
);
const NotFoundPage = lazy(() =>
  routeLoaders['/404']().then((m) => ({ default: m.NotFoundPage }))
);

const isFileProtocol = typeof window !== 'undefined' && window.location.protocol === 'file:';

const RedirectPreserveQueryAndHash: React.FC<{ to: string }> = ({ to }) => {
  const { search, hash } = useLocation();
  return <Navigate to={`${to}${search}${hash}`} replace />;
};

const SmartFallbackRoute: React.FC = () => {
  const { pathname, search, hash } = useLocation();
  const canonical = resolveCanonicalRoute(pathname);

  if (canonical) {
    return <Navigate to={`${canonical}${search}${hash}`} replace />;
  }

  if (evaluateUnknownPathAction(pathname) === 'home') {
    return <Navigate to="/" replace />;
  }

  return <NotFoundPage />;
};

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; errorMessage: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorMessage: error?.message || 'Unexpected rendering error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--theme-surface)] p-6 text-[var(--theme-text)] font-body">
          <div className="max-w-md w-full bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl p-8 space-y-4 shadow-sm">
            <h1 className="text-xl font-heading font-medium text-[var(--theme-text)]">
              Peritus Business Solutions
            </h1>
            <p className="text-sm text-[var(--theme-text-secondary)]">{this.state.errorMessage}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[var(--theme-cta-bg)] text-[var(--theme-cta-text)] rounded-md cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const DeferredAppRoutes: React.FC = () => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);

  useEffect(() => {
    if (
      location.pathname === displayLocation.pathname &&
      location.search === displayLocation.search &&
      location.hash === displayLocation.hash
    ) {
      return;
    }

    // Defer route switch inside startTransition so React keeps the current page
    // visible until the next route chunk resolves (no blank flash or footer jump).
    startTransition(() => {
      setDisplayLocation(location);
    });
  }, [location, displayLocation]);

  return (
    <Suspense fallback={<RouteSkeleton />}>
      <Routes location={displayLocation}>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="index.html" element={<RedirectPreserveQueryAndHash to="/" />} />
          <Route path="index.htm" element={<RedirectPreserveQueryAndHash to="/" />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:serviceId" element={<ServiceDetailPage />} />
          <Route path="life-at-peritus" element={<LifeAtPeritusPage />} />
          <Route path="careers" element={<CareersPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="security-compliance" element={<SecurityCompliancePage />} />
          <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="terms-of-use" element={<TermsOfUsePage />} />
          <Route path="*" element={<SmartFallbackRoute />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default function App() {
  useEffect(() => {
    preloadAllMedia();
    prefetchCommonRoutesOnIdle();
  }, []);

  const routerBasename = useMemo(() => detectRouterBasename(), []);

  return (
    <AppErrorBoundary>
      <ThemeProvider>
        {isFileProtocol ? (
          <HashRouter>
            <DeferredAppRoutes />
          </HashRouter>
        ) : (
          <BrowserRouter basename={routerBasename}>
            <DeferredAppRoutes />
          </BrowserRouter>
        )}
      </ThemeProvider>
    </AppErrorBoundary>
  );
}
