import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowRight } from 'lucide-react';
import { MEDIA } from '../../assets/media';
import { SITE_CONFIG } from '../config/siteConfig';
import { prefetchRoute } from '../utils/routePrefetch';

export const Footer: React.FC = () => {
  const handleOpenCookieSettings = () => {
    window.dispatchEvent(new CustomEvent('peritus:open-cookie-settings'));
  };

  return (
    <footer className="bg-[var(--theme-band)] text-slate-300 border-t border-[var(--theme-band-border)] pt-14 pb-24 sm:pb-12 text-xs font-body transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[var(--theme-band-border)]">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <div className="p-1.5 rounded bg-white shrink-0 shadow-xs">
                <img
                  src={MEDIA.peritusLogo}
                  alt={SITE_CONFIG.companyName}
                  width={132}
                  height={40}
                  loading="lazy"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-semibold text-white tracking-tight font-heading">
                  {SITE_CONFIG.companyName}
                </span>
                <span className="text-[10px] text-slate-300 tracking-[0.14em] uppercase mt-0.5 block font-medium">
                  {SITE_CONFIG.tagline}
                </span>
              </div>
            </Link>

            <p className="text-slate-300 leading-relaxed max-w-sm text-xs sm:text-[13px] font-light">
              Global Virtual CFO, accounting, process consultancy, and Indian statutory compliance across {SITE_CONFIG.countriesServed} countries since {SITE_CONFIG.foundingYear}.
            </p>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li><Link to="/" onMouseEnter={() => prefetchRoute('/')} className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" onMouseEnter={() => prefetchRoute('/about')} className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" onMouseEnter={() => prefetchRoute('/services')} className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/life-at-peritus" onMouseEnter={() => prefetchRoute('/life-at-peritus')} className="hover:text-white transition-colors">Life at Peritus</Link></li>
              <li><Link to="/careers" onMouseEnter={() => prefetchRoute('/careers')} className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/contact" onMouseEnter={() => prefetchRoute('/contact')} className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
              Practices
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li><Link to="/services/accounting-cfo" onMouseEnter={() => prefetchRoute('/services/accounting-cfo')} className="hover:text-white transition-colors">Accounting &amp; CFO</Link></li>
              <li><Link to="/services/consultancy" onMouseEnter={() => prefetchRoute('/services/consultancy')} className="hover:text-white transition-colors">Consultancy &amp; SOPs</Link></li>
              <li><Link to="/services/tax-services" onMouseEnter={() => prefetchRoute('/services/tax-services')} className="hover:text-white transition-colors">Tax Services</Link></li>
              <li><Link to="/services/corporate-services" onMouseEnter={() => prefetchRoute('/services/corporate-services')} className="hover:text-white transition-colors">Corporate &amp; ROC</Link></li>
              <li><Link to="/security-compliance" onMouseEnter={() => prefetchRoute('/security-compliance')} className="hover:text-white transition-colors">Security &amp; Data Governance</Link></li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
              Direct Contact
            </h4>
            <div className="space-y-2.5 text-slate-300">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="flex items-center gap-2 hover:text-white transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
            <div className="pt-1">
              <Link
                to="/contact"
                onMouseEnter={() => prefetchRoute('/contact')}
                className="group cta-idle-target inline-flex items-center gap-1.5 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#142536] bg-white hover:bg-slate-100 rounded transition-colors whitespace-nowrap"
              >
                <span>Contact Partners</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 text-slate-300 text-[11px] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div>&copy; {new Date().getFullYear()} {SITE_CONFIG.companyName}. All rights reserved.</div>
            <div className="text-slate-400 max-w-2xl">
              {SITE_CONFIG.complianceDisclaimer}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-slate-200 shrink-0">
            <Link to="/security-compliance" className="hover:text-white transition-colors py-1">Security</Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors py-1">Privacy Policy</Link>
            <Link to="/terms-of-use" className="hover:text-white transition-colors py-1">Terms of Use</Link>
            <button
              type="button"
              onClick={handleOpenCookieSettings}
              className="hover:text-white underline underline-offset-4 transition-colors py-1 cursor-pointer"
            >
              Cookie settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
