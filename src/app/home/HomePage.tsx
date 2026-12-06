import React from 'react';
import { Link } from 'react-router-dom';
import { HomeHero } from './components/HomeHero';
import { TrustStrip } from './components/TrustStrip';
import { SectorMarquee } from './components/SectorMarquee';
import { GrowthShareChart } from './components/GrowthShareChart';
import { TestimonialsCarousel } from './components/TestimonialsCarousel';
import { FaqSection } from './components/FaqSection';
import { HowWeWorkTimeline } from '../../shared/sections/HowWeWorkTimeline';
import { ServiceFinderQuiz } from '../../shared/sections/ServiceFinderQuiz';
import { CountUpNumber } from '../../shared/ui/CountUpNumber';
import { CursorGlowCard } from '../../shared/ui/CursorGlowCard';
import { GlossaryText } from '../../shared/ui/GlossaryText';
import { ScrollReveal } from '../../shared/ui/ScrollReveal';
import { SkeletonImage } from '../../shared/ui/SkeletonImage';
import { SectionDivider } from '../../shared/ui/SectionDivider';
import { LayeredStage, LayerPlane } from '../../shared/ui/getLayers';
import { SITE_CONFIG } from '../../shared/config/siteConfig';
import { MEDIA } from '../../assets/media';
import { prefetchRoute } from '../../shared/utils/routePrefetch';
import {
  ArrowRight,
  Gem,
  Building2,
  Plane,
  HeartHandshake,
  ShieldCheck,
  Award,
  Globe2,
  Layers,
  Phone,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const pillars = [
    {
      num: '01',
      title: 'Senior Stewardship',
      desc: 'Practising Chartered Accountants and MBA finance leaders directly steer every client mandate.',
      icon: Award,
    },
    {
      num: '02',
      title: 'Enterprise Confidentiality',
      desc: 'Encrypted VPN tunnels, hardware MFA, and segregated client ledger vaults under mutual NDAs.',
      icon: ShieldCheck,
      link: { label: 'Security & Data Governance', path: '/security-compliance' },
    },
    {
      num: '03',
      title: `Remote-First Since ${SITE_CONFIG.remoteSinceYear}`,
      desc: 'Pan-India Chartered Accountant and analyst network delivering seamless coverage across time zones.',
      icon: Globe2,
    },
    {
      num: '04',
      title: 'Process Automation & MIS',
      desc: 'Codified SOPs, cloud ERP migrations, and executive monthly reporting finalized on schedule.',
      icon: Layers,
    },
  ];

  const financeVisuals = [
    {
      image: MEDIA.hdFinanceLedgers,
      title: 'Balance Sheet & Ledger Rigor',
      tag: 'Corporate Accounting',
    },
    {
      image: MEDIA.hdFinanceTreasury,
      title: 'Treasury & Liquidity Analytics',
      tag: 'Virtual CFO',
    },
    {
      image: MEDIA.hdFinanceSkyline,
      title: 'Cross-Border Statutory Governance',
      tag: `${SITE_CONFIG.countriesServed} Countries Served`,
    },
  ];

  const sectors = [
    {
      num: '01',
      name: 'Diamond & Jewellery',
      focus: 'High-value inventory reconciliations and custom MIS across global trading desks.',
      icon: Gem,
    },
    {
      num: '02',
      name: 'Wealth Management',
      focus: 'Multi-portfolio accounting, NAV tracking, and statutory reporting precision.',
      icon: Building2,
    },
    {
      num: '03',
      name: 'Aviation',
      focus: 'Operating expense schedules, cross-border lease tracking, and cash control.',
      icon: Plane,
    },
    {
      num: '04',
      name: 'Pet Care',
      focus: 'Multi-unit store economics, payroll cadence, and working capital optimization.',
      icon: HeartHandshake,
    },
  ];

  return (
    <div className="space-y-0 bg-[var(--theme-bg)] font-body text-[var(--theme-text)] transition-colors duration-200">
      {/* 1. Opening Hero */}
      <HomeHero />

      {/* 1b. Credibility Trust Strip Below Hero */}
      <TrustStrip />

      {/* 1c. Constant-Speed Sector Marquee */}
      <SectorMarquee />

      <SectionDivider />

      {/* 2. Key Figures Ledger Band (Architectural Divided Strip — Single Constants Source) */}
      <section className="py-10 sm:py-12 bg-[var(--theme-surface)] border-y border-[var(--theme-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--theme-border)] border border-[var(--theme-border)] rounded-xl bg-[var(--theme-card)] overflow-hidden text-center">
            {[
              {
                value: <CountUpNumber end={SITE_CONFIG.foundingYear} isYear />,
                label: 'Year Founded',
              },
              {
                value: <CountUpNumber start={1} end={SITE_CONFIG.countriesServed} duration={950} />,
                label: 'Countries Served',
              },
              {
                value: <CountUpNumber start={1} end={SITE_CONFIG.combinedExperienceYears} suffix="+" duration={1050} />,
                label: 'Years CA & MBA Rigor',
              },
              {
                value: <CountUpNumber start={1} end={SITE_CONFIG.remotePercentage} suffix="%" duration={1100} />,
                label: `Remote Since ${SITE_CONFIG.remoteSinceYear}`,
              },
            ].map((stat, idx) => (
              <ScrollReveal
                key={stat.label}
                direction="up"
                variant="appear"
                delay={idx * 0.06}
                distance={14}
                duration={0.5}
              >
                <div className="group py-6 px-4 hover:bg-[var(--theme-purple-soft)] transition-colors duration-150">
                  <div className="text-3xl sm:text-4xl font-semibold font-body text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] tracking-tight tabular-nums transition-colors">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[11px] text-[var(--theme-text-muted)] uppercase tracking-widest transition-colors">
                    {stat.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 3. How We Work Pillars */}
      <section className="bg-[var(--theme-bg)] border-y border-[var(--theme-border)]">
        <div className="bg-[var(--theme-band)] text-white py-5 sm:py-6 text-center px-4 border-b border-[var(--theme-band-border)]">
          <ScrollReveal direction="up" variant="fade" distance={12} duration={0.5}>
            <h2 className="text-fluid-h2 font-medium font-heading text-white">
              How We Work
            </h2>
          </ScrollReveal>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <ScrollReveal
                  key={pillar.title}
                  direction={idx % 2 === 0 ? 'up' : 'down'}
                  variant="slide"
                  delay={idx * 0.06}
                  distance={16}
                  duration={0.55}
                  className="h-full"
                >
                  <CursorGlowCard className="purple-info-box group h-full p-6 rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:bg-[var(--theme-purple-soft)] hover:-translate-y-0.5 flex flex-col justify-between space-y-4 transition-all duration-200">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                        <div className="w-10 h-10 rounded-md border border-[var(--theme-border)] bg-[var(--theme-card)] group-hover:border-[var(--theme-purple-border)] flex items-center justify-center text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
                          <Icon className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-bold font-body tabular-nums text-[var(--theme-text-faint)] group-hover:text-[var(--theme-purple)] transition-colors">
                          {pillar.num}
                        </span>
                      </div>
                      <h3 className="text-lg font-medium font-heading text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light leading-relaxed">
                        <GlossaryText text={pillar.desc} />
                      </p>
                      {'link' in pillar && pillar.link && (
                        <Link
                          to={pillar.link.path}
                          onMouseEnter={() => prefetchRoute(pillar.link!.path)}
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--theme-purple)] hover:underline pt-1"
                        >
                          <span>{pillar.link.label}</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </CursorGlowCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 3b. 4-Step How We Work Timeline */}
      <HowWeWorkTimeline />

      <SectionDivider />

      {/* 4. Scroll-Triggered Rising Green Chart of an Undisclosed Share */}
      <GrowthShareChart />

      <SectionDivider />

      {/* 5. HD Financial Architecture Visuals & Divided Domain Ledger */}
      <section className="content-auto bg-[var(--theme-bg)] border-y border-[var(--theme-border)] py-16 sm:py-20 overflow-hidden">
        <LayeredStage intensity="subtle" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {(layers, reducedMotion) => (
            <div className="relative space-y-12">
              <LayerPlane
                layer={layers.backdrop}
                reducedMotion={reducedMotion}
                className="hidden lg:block absolute -inset-x-6 -top-4 bottom-8 rounded-2xl border border-[var(--theme-border-subtle)] bg-[var(--theme-surface)]/45"
              >
                <div aria-hidden="true" className="w-full h-full" />
              </LayerPlane>

              <LayerPlane layer={layers.foreground} reducedMotion={reducedMotion} className="space-y-12">
                <ScrollReveal
                  direction="up"
                  variant="slide"
                  distance={16}
                  duration={0.55}
                  className="group flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] pb-6 transition-colors duration-250"
                >
                  <div>
                    <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block mb-1">
                      Institutional Standards
                    </span>
                    <h2 className="text-fluid-h2 font-medium font-heading text-[var(--theme-text)]">
                      Financial Precision Across Domains
                    </h2>
                  </div>
                  <Link
                    to="/services"
                    onMouseEnter={() => prefetchRoute('/services')}
                    className="group/link inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--theme-text)] hover:text-[var(--theme-purple)] transition-colors whitespace-nowrap"
                  >
                    <span>Explore Practice Divisions</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
                  </Link>
                </ScrollReveal>

                {/* 3-Column HD Finance Image Showcase */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {financeVisuals.map((item, idx) => (
                    <ScrollReveal
                      key={item.title}
                      direction="up"
                      variant="appear"
                      delay={idx * 0.06}
                      distance={16}
                      duration={0.55}
                    >
                      <Link
                        to="/services"
                        onMouseEnter={() => prefetchRoute('/services')}
                        className="purple-info-box group block relative rounded-lg overflow-hidden border border-[var(--theme-border)] bg-slate-900 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <SkeletonImage
                            src={item.image}
                            alt={`${item.title} — ${item.tag}`}
                            loading="lazy"
                            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#142536]/90 via-[#1E295B]/30 to-transparent" />
                        </div>
                        <div className="absolute bottom-0 inset-x-0 p-5 text-white flex items-end justify-between gap-3">
                          <div>
                            <span className="text-[10px] font-semibold uppercase tracking-widest text-indigo-200 block mb-1">
                              {item.tag}
                            </span>
                            <h3 className="text-base sm:text-lg font-medium font-heading text-white leading-snug">
                              {item.title}
                            </h3>
                          </div>
                          <ArrowRight
                            className="w-4 h-4 text-purple-200 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </div>
                      </Link>
                    </ScrollReveal>
                  ))}
                </div>

                {/* Divided Architectural Sector Ledger (Minimal Hairline Structure) */}
                <LayerPlane layer={layers.midground} reducedMotion={reducedMotion}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--theme-border)] border border-[var(--theme-border)] rounded-xl bg-[var(--theme-card)] overflow-hidden">
                    {sectors.map((sector, idx) => {
                      const IconComponent = sector.icon;
                      return (
                        <ScrollReveal
                          key={sector.name}
                          direction="up"
                          variant="slide"
                          delay={idx * 0.06}
                          distance={14}
                          duration={0.5}
                          className="h-full"
                        >
                          <Link
                            to="/services"
                            onMouseEnter={() => prefetchRoute('/services')}
                            className="group h-full p-6 hover:bg-[var(--theme-purple-soft)] transition-colors duration-200 flex flex-col justify-between space-y-4"
                          >
                            <div className="space-y-3">
                              <div className="flex items-center justify-between pb-2.5 border-b border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                                <div className="w-8 h-8 rounded-md bg-[var(--theme-surface)] border border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)] flex items-center justify-center transition-colors">
                                  <IconComponent className="w-4 h-4 text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors stroke-[1.5]" aria-hidden="true" />
                                </div>
                                <span className="text-xs font-bold font-body tabular-nums text-[var(--theme-text-faint)] group-hover:text-[var(--theme-purple)] transition-colors">
                                  {sector.num}
                                </span>
                              </div>
                              <h3 className="text-base font-medium font-heading text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
                                {sector.name}
                              </h3>
                              <p className="text-xs text-[var(--theme-text-secondary)] font-light leading-relaxed">
                                <GlossaryText text={sector.focus} />
                              </p>
                            </div>
                            <div className="pt-2.5 border-t border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[var(--theme-text-muted)] group-hover:text-[var(--theme-purple)] transition-colors">
                              <span>View practice</span>
                              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                            </div>
                          </Link>
                        </ScrollReveal>
                      );
                    })}
                  </div>
                </LayerPlane>
              </LayerPlane>
            </div>
          )}
        </LayeredStage>
      </section>

      <SectionDivider />

      {/* 6. Client Testimonials Carousel */}
      <TestimonialsCarousel />

      <SectionDivider />

      {/* 6b. Interactive Practice Service Finder Quiz */}
      <ServiceFinderQuiz />

      <SectionDivider />

      {/* 7. FAQ Accordion (Above Executive CTA & Footer) */}
      <FaqSection />

      <SectionDivider active />

      {/* 8. Concise Executive CTA */}
      <section className="py-16 bg-[var(--theme-band)] text-white text-center relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#1E3A8A] via-[var(--theme-purple)] to-[#7E22CE]"
        />
        <ScrollReveal
          direction="up"
          variant="appear"
          distance={16}
          duration={0.55}
          className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 relative z-10"
        >
          <h2 className="text-fluid-h2 font-medium font-heading text-white">
            Reach out to discuss how we can help you.
          </h2>
          <p className="text-sm text-slate-300 font-light">
            Speak directly with our senior partners about Virtual CFO governance, accounting, or advisory.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              onMouseEnter={() => prefetchRoute('/contact')}
              className="group cta-idle-target inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#1E3A8A] via-[#4338CA] to-[#6D28D9] hover:from-[#2563EB] hover:to-[#7E22CE] rounded-md transition-all shadow-sm cursor-pointer whitespace-nowrap"
            >
              <span>Schedule Scoping Call</span>
              <ArrowRight className="w-4 h-4 text-indigo-100 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium uppercase tracking-wider text-white bg-white/10 hover:bg-white/15 border border-white/20 hover:border-[var(--theme-purple-border)] rounded-md transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
