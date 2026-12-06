import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { SERVICES_DATA } from '../../app/services/servicesData';
import { MEDIA } from '../../assets/media';
import { NavSearchBar } from './NavSearchBar';
import { ThemeToggle } from '../ui/ThemeToggle';
import { normalizePathname } from '../utils/routeUtils';
import { prefetchRoute } from '../utils/routePrefetch';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const servicesContainerRef = useRef<HTMLDivElement>(null);
  const servicesToggleRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (servicesOpen) {
          setServicesOpen(false);
          servicesToggleRef.current?.focus();
        }
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          mobileToggleRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [servicesOpen, mobileMenuOpen]);

  // Basic focus trap when mobile navigation drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const drawer = mobileDrawerRef.current;
    if (!drawer) return;

    const handleTrap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const focusable = drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleTrap);
    return () => document.removeEventListener('keydown', handleTrap);
  }, [mobileMenuOpen]);

  const handleServicesMouseEnter = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    prefetchRoute('/services');
    setServicesOpen(true);
  };

  const handleServicesMouseLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 120);
  };

  const handleServicesContainerBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setServicesOpen(false);
    }
  };

  const handleServicesMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!servicesOpen) return;
    const links = Array.from(
      servicesContainerRef.current?.querySelectorAll<HTMLAnchorElement>('[data-service-item="true"]') ?? []
    );
    if (links.length === 0) return;
    const currentIndex = links.indexOf(document.activeElement as HTMLAnchorElement);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = currentIndex >= 0 ? (currentIndex + 1) % links.length : 0;
      links[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = currentIndex > 0 ? currentIndex - 1 : links.length - 1;
      links[prev]?.focus();
    }
  };

  const normalizedPath = normalizePathname(location.pathname).toLowerCase();
  const isServicesActive =
    normalizedPath === '/services' || normalizedPath.startsWith('/services/');

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services', hasDropdown: true },
    { label: 'Life at Peritus', path: '/life-at-peritus' },
    { label: 'Careers', path: '/careers' },
    { label: 'Contact Us', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[var(--z-header)] transition-all duration-200 bg-[var(--theme-navbar)] ${
        isScrolled
          ? 'border-b border-[var(--theme-border)] shadow-xs py-2'
          : 'border-b border-[var(--theme-border)] py-2.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 xl:gap-6">
          {/* Zone 1: Full Peritus Logo */}
          <Link
            to="/"
            onMouseEnter={() => prefetchRoute('/')}
            className="flex items-center shrink-0 group py-0.5 dark:bg-white dark:px-2 dark:py-1 dark:rounded-md dark:shadow-xs transition-colors"
            aria-label="Peritus Home"
          >
            <img
              src={MEDIA.peritusLogo}
              alt="Peritus"
              width={144}
              height={44}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="h-10 sm:h-11 dark:h-9 dark:sm:h-10 w-auto object-contain transition-transform group-hover:scale-[1.02]"
            />
          </Link>

          {/* Zone 2: Navigation Links with Accessible Hover/Keyboard Dropdown on Services */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] font-medium text-[var(--theme-text-secondary)] font-body"
          >
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.path}
                    ref={servicesContainerRef}
                    className="relative flex items-center"
                    onMouseEnter={handleServicesMouseEnter}
                    onMouseLeave={handleServicesMouseLeave}
                    onBlur={handleServicesContainerBlur}
                    onKeyDown={handleServicesMenuKeyDown}
                  >
                    <NavLink
                      to={link.path}
                      onFocus={() => prefetchRoute(link.path)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowDown') {
                          e.preventDefault();
                          setServicesOpen(true);
                          window.setTimeout(() => {
                            const firstItem = servicesContainerRef.current?.querySelector<HTMLAnchorElement>('[data-service-item="true"]');
                            firstItem?.focus();
                          }, 20);
                        }
                      }}
                      className={`relative py-1 inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 hover:text-[var(--theme-accent)] ${
                        isServicesActive ? 'text-[var(--theme-text)] font-semibold' : 'text-[var(--theme-text-secondary)]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isServicesActive && (
                        <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#1E3A8A] via-[#4F46E5] to-[#7E22CE] rounded-full" />
                      )}
                    </NavLink>

                    <button
                      ref={servicesToggleRef}
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={servicesOpen}
                      aria-label="Toggle Services submenu"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowDown') {
                          e.preventDefault();
                          setServicesOpen(true);
                          window.setTimeout(() => {
                            const firstItem = servicesContainerRef.current?.querySelector<HTMLAnchorElement>('[data-service-item="true"]');
                            firstItem?.focus();
                          }, 20);
                        }
                      }}
                      className="ml-0.5 p-1 rounded text-[var(--theme-text-muted)] hover:text-[var(--theme-accent)] cursor-pointer transition-colors"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180 text-[var(--theme-accent)]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {servicesOpen && (
                      <div className="absolute left-0 top-full pt-3 z-[var(--z-dropdown)]">
                        <div
                          role="menu"
                          aria-label="Service Divisions"
                          className="w-72 bg-[var(--theme-card)] border border-[var(--theme-border)] border-t-2 border-t-[var(--theme-purple)] shadow-xl py-2 rounded-b-md"
                        >
                          {SERVICES_DATA.map((service) => {
                            const targetPath = `/services/${service.id}`;
                            const isSubActive = normalizedPath === targetPath.toLowerCase();
                            return (
                              <Link
                                key={service.id}
                                to={targetPath}
                                role="menuitem"
                                data-service-item="true"
                                onMouseEnter={() => prefetchRoute(targetPath)}
                                onFocus={() => prefetchRoute(targetPath)}
                                onClick={() => setServicesOpen(false)}
                                className={`block mx-2 px-3.5 py-2.5 rounded text-[13px] transition-colors ${
                                  isSubActive
                                    ? 'bg-[var(--theme-purple-soft)] text-[var(--theme-purple)] font-semibold border border-[var(--theme-purple-border)]'
                                    : 'text-[var(--theme-text)] hover:bg-[var(--theme-purple-soft)] hover:text-[var(--theme-purple)] font-medium border border-transparent'
                                }`}
                              >
                                {service.title}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  onMouseEnter={() => prefetchRoute(link.path)}
                  onFocus={() => prefetchRoute(link.path)}
                  className={({ isActive }) =>
                    `relative py-1 transition-colors whitespace-nowrap shrink-0 hover:text-[var(--theme-accent)] ${
                      isActive ? 'text-[var(--theme-text)] font-semibold' : 'text-[var(--theme-text-secondary)]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#1E3A8A] via-[#4F46E5] to-[#7E22CE] rounded-full" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Zone 3: Search, Theme Toggle & Primary Action */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <NavSearchBar variant="desktop" />
            <ThemeToggle variant="compact" />
            <Link
              to="/contact"
              onMouseEnter={() => prefetchRoute('/contact')}
              onFocus={() => prefetchRoute('/contact')}
              className="cta-idle-target inline-flex items-center gap-1.5 px-4 py-2 text-[11px] font-semibold tracking-wider uppercase text-[var(--theme-cta-text)] bg-[var(--theme-cta-bg)] hover:bg-gradient-to-r hover:from-[#1E3A8A] hover:via-[#4338CA] hover:to-[#6D28D9] hover:text-white rounded-md transition-all shadow-xs cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Discuss Requirements</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Controls: Theme Toggle & Menu Toggle (>=48px hit area) */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle variant="compact" />
            <button
              ref={mobileToggleRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="touch-target-mobile p-2.5 text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] rounded-md cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          ref={mobileDrawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[var(--theme-navbar)] border-b border-[var(--theme-border)] px-4 pt-3 pb-6 space-y-3 shadow-lg max-h-[calc(100vh-64px)] overflow-y-auto"
        >
          <div className="pb-2">
            <NavSearchBar variant="mobile" onResultSelect={() => setMobileMenuOpen(false)} />
          </div>
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <React.Fragment key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  onTouchStart={() => prefetchRoute(link.path)}
                  className={({ isActive }) =>
                    `px-3 py-3 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? 'bg-[var(--theme-surface-muted)] text-[var(--theme-text)] font-semibold'
                        : 'text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-surface)]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
                {link.hasDropdown && (
                  <div className="pl-5 space-y-1 border-l border-[var(--theme-border)] ml-3">
                    {SERVICES_DATA.map((service) => (
                      <Link
                        key={service.id}
                        to={`/services/${service.id}`}
                        className="block px-3 py-2 text-xs text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="pt-3 border-t border-[var(--theme-border-subtle)] flex items-center justify-between gap-3">
            <Link
              to="/contact"
              className="cta-idle-target flex-1 flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--theme-cta-text)] bg-[var(--theme-cta-bg)] hover:bg-[var(--theme-cta-hover)] rounded-md transition-colors shadow-xs whitespace-nowrap"
            >
              <span>Discuss Requirements</span>
              <ArrowUpRight className="w-4 h-4 opacity-80" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                mobileToggleRef.current?.focus();
              }}
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wider rounded-md border border-[var(--theme-border)] text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
