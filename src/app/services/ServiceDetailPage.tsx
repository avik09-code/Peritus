import React, { useEffect } from 'react';
import { useParams, Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Phone,
  FileText,
  Briefcase,
  ChevronRight,
} from 'lucide-react';
import { SERVICES_DATA } from './servicesData';
import { ScrollReveal } from '../../shared/ui/ScrollReveal';
import { CursorGlowCard } from '../../shared/ui/CursorGlowCard';
import { GlossaryText } from '../../shared/ui/GlossaryText';
import { ParallaxHeroImage } from '../../shared/ui/ParallaxHeroImage';
import { SectionDivider } from '../../shared/ui/SectionDivider';
import { SITE_CONFIG } from '../../shared/config/siteConfig';
import { NotFoundPage } from '../legal/NotFoundPage';
import { evaluateUnknownPathAction } from '../../shared/utils/routeUtils';

export const ServiceDetailPage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  const normalizedServiceId = (serviceId || '').trim().toLowerCase();

  if (normalizedServiceId === 'index.html' || normalizedServiceId === 'index.htm') {
    return <Navigate to={`/services${search}${hash}`} replace />;
  }

  const service = SERVICES_DATA.find((s) => s.id.toLowerCase() === normalizedServiceId);
  if (!service) {
    if (evaluateUnknownPathAction(pathname) === 'home') {
      return <Navigate to="/" replace />;
    }
    return <NotFoundPage />;
  }

  const otherServices = SERVICES_DATA.filter((s) => s.id !== service.id);

  const handleEnquire = () => {
    navigate('/contact', { state: { serviceFocus: service.title } });
  };

  return (
    <div className="space-y-0 bg-[var(--theme-bg)] text-[var(--theme-text)] font-body transition-colors duration-200">
      {/* 1. Breadcrumbs */}
      <div className="bg-[var(--theme-surface)] border-b border-[var(--theme-border)] py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[var(--theme-text-muted)]">
            <Link to="/" className="hover:text-[var(--theme-purple)] transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 text-[var(--theme-text-faint)]" />
            <Link to="/services" className="hover:text-[var(--theme-purple)] transition-colors">Services</Link>
            <ChevronRight className="w-3 h-3 text-[var(--theme-text-faint)]" />
            <span className="text-[var(--theme-purple)] font-semibold truncate">{service.title}</span>
          </div>
        </div>
      </div>

      {/* 2. Hero Header */}
      <section className="bg-[var(--theme-band)] text-white py-12 sm:py-16 border-b border-[var(--theme-band-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <ScrollReveal direction="right" variant="slide" distance={18} duration={0.6} className="lg:col-span-7 space-y-4">
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-indigo-200 block">
                Practice Division {service.index}
              </span>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-medium font-heading text-white leading-tight">
                {service.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-200 font-light leading-relaxed max-w-xl">
                {service.description}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  onClick={handleEnquire}
                  className="group cta-idle-target inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#142536] bg-white hover:bg-slate-100 rounded-md transition-colors shadow-sm cursor-pointer"
                >
                  <span>Enquire This Practice</span>
                  <ArrowRight className="w-4 h-4 text-[#142536] transition-transform group-hover:translate-x-1" />
                </button>

                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium uppercase tracking-wider text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 hover:border-[var(--theme-purple-border)] rounded-md transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" variant="appear" delay={0.1} distance={18} duration={0.65} className="lg:col-span-5">
              <ParallaxHeroImage
                src={service.image}
                alt={service.title}
                mode="card"
                intensity="medium"
                className="rounded-lg bg-slate-900 shadow-xl h-64 sm:h-72 border border-white/10"
                overlayClassName="bg-gradient-to-t from-[#142536]/80 via-transparent to-transparent"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 3. Detailed Scope & Deliverables */}
      <section className="py-16 sm:py-20 bg-[var(--theme-bg)] border-y border-[var(--theme-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <ScrollReveal direction="right" variant="slide" distance={16} duration={0.55}>
                <div className="pb-4 border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] transition-colors">
                  <span className="text-xs font-semibold tracking-wider uppercase text-[var(--theme-purple)] block mb-1">
                    Practice Scope
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-medium font-heading text-[var(--theme-text)]">
                    Key Responsibilities
                  </h2>
                </div>

                <div className="pt-2 divide-y divide-[var(--theme-border-subtle)] border-b border-[var(--theme-border)]">
                  {service.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="group py-3.5 px-2 -mx-2 rounded flex items-baseline gap-4 hover:bg-[var(--theme-purple-soft)] transition-colors"
                    >
                      <span className="text-sm font-bold font-body tracking-tight text-[var(--theme-text-faint)] group-hover:text-[var(--theme-purple)] tabular-nums shrink-0 transition-colors">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm text-[var(--theme-text-secondary)] leading-relaxed font-light">
                        <GlossaryText text={item} />
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <ScrollReveal direction="left" variant="appear" delay={0.08} distance={16} duration={0.55} className="space-y-5">
                <CursorGlowCard className="purple-info-box group p-6 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:bg-[var(--theme-purple-soft)] rounded-lg space-y-4">
                  <div className="flex items-center gap-2 font-heading font-medium text-lg text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] pb-2.5 border-b border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                    <FileText className="w-4 h-4 text-[var(--theme-purple)]" />
                    <span>Deliverables</span>
                  </div>

                  <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light">
                    {service.deliverables.map((deliv, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[var(--theme-purple)] shrink-0 mt-0.5" />
                        <span><GlossaryText text={deliv} /></span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)] text-xs text-[var(--theme-text-muted)] space-y-2 transition-colors">
                    <div>
                      <strong className="text-[var(--theme-text)]">Cadence:</strong> <GlossaryText text={service.timeline} />
                    </div>
                    <p className="text-[11px] leading-relaxed">
                      {SITE_CONFIG.complianceDisclaimer}
                    </p>
                  </div>
                </CursorGlowCard>

                <div className="purple-info-box group p-6 bg-[var(--theme-card)] border border-[var(--theme-border)] hover:bg-[var(--theme-purple-soft)] rounded-lg space-y-3">
                  <div className="flex items-center gap-2 font-heading font-medium text-base text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] pb-2 border-b border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                    <Briefcase className="w-4 h-4 text-[var(--theme-purple)]" />
                    <span>Sectors</span>
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-[var(--theme-text-secondary)]">
                    {service.sectorFocus.map((sec, sIdx) => (
                      <React.Fragment key={sec}>
                        <span>{sec}</span>
                        {sIdx < service.sectorFocus.length - 1 && (
                          <span className="text-[var(--theme-border-input)]" aria-hidden="true">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="p-6 bg-[var(--theme-band)] border border-[var(--theme-purple-border)] text-white rounded-lg space-y-3 text-center">
                  <h3 className="text-lg font-medium font-heading">
                    Discuss {service.shortTitle}
                  </h3>
                  <button
                    onClick={handleEnquire}
                    className="cta-idle-target w-full py-3 bg-white text-[#142536] hover:bg-slate-100 rounded text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Schedule Scoping Call
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 4. Other Services */}
      <section className="py-14 bg-[var(--theme-surface)] border-y border-[var(--theme-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" variant="fade" distance={12} duration={0.5} className="pb-4 mb-6 border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] transition-colors">
            <h2 className="text-xl sm:text-2xl font-medium font-heading text-[var(--theme-text)]">
              Other Practice Areas
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherServices.map((other, idx) => (
              <ScrollReveal
                key={other.id}
                direction="up"
                variant="slide"
                delay={idx * 0.06}
                distance={14}
                duration={0.5}
                className="h-full"
              >
                <div
                  onClick={() => navigate(`/services/${other.id}`)}
                  className="purple-info-box h-full p-6 bg-[var(--theme-card)] border border-[var(--theme-border)] hover:bg-[var(--theme-purple-soft)] hover:-translate-y-0.5 rounded-lg transition-all duration-200 cursor-pointer flex flex-col justify-between group"
                >
                  <div className="space-y-1.5">
                    <span className="text-base font-bold font-body tracking-tight text-[var(--theme-text-faint)] group-hover:text-[var(--theme-purple)] tabular-nums block transition-colors">
                      {other.index}
                    </span>
                    <h3 className="text-base font-medium font-heading text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
                      {other.title}
                    </h3>
                    <p className="text-xs text-[var(--theme-text-secondary)] line-clamp-2 font-light">
                      {other.headline}
                    </p>
                  </div>

                  <div className="pt-3 mt-4 border-t border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] flex items-center justify-between text-xs font-semibold text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
                    <span>View Scope</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-7 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)] hover:text-[var(--theme-purple)] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Services</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
