import React from 'react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../../shared/ui/ScrollReveal';
import { PeritusMindMap } from './components/PeritusMindMap';
import { LeadershipMindMap } from './components/LeadershipMindMap';
import { WhereWeWorkMap } from './components/WhereWeWorkMap';
import { CountUpNumber } from '../../shared/ui/CountUpNumber';
import { CursorGlowCard } from '../../shared/ui/CursorGlowCard';
import { ParallaxHeroImage } from '../../shared/ui/ParallaxHeroImage';
import { SectionDivider } from '../../shared/ui/SectionDivider';
import { LayeredStage, LayerPlane } from '../../shared/ui/getLayers';
import { SITE_CONFIG } from '../../shared/config/siteConfig';
import { MEDIA } from '../../assets/media';
import {
  Building2,
  ArrowRight,
  Globe2,
  Calendar,
  Award,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const pridePoints = [
    { id: '01', tag: 'Execution', title: 'Striving for Excellence', desc: 'Immaculate financial precision across every engagement.' },
    { id: '02', tag: 'Clarity', title: 'Transparent Dealings', desc: 'Clear reporting, disclosures, and predictable fee structures.' },
    { id: '03', tag: 'Integrity', title: 'Uncompromising Ethics', desc: 'Strict confidentiality and statutory integrity.' },
    { id: '04', tag: 'Foresight', title: 'Surpassing Expectations', desc: 'Proactively identifying bottlenecks before they impact decisions.' },
    { id: '05', tag: 'Rigor', title: 'Continuous Improvement', desc: 'Structured operational reviews and candid client feedback.' },
    { id: '06', tag: 'Alignment', title: 'Shared Vision', desc: 'Aligning our CFO teams directly with your enterprise trajectory.' },
  ];

  return (
    <div className="space-y-0 bg-[var(--theme-bg)] font-body text-[var(--theme-text)] transition-colors duration-200">
      {/* 1. Compact Header */}
      <section className="bg-[var(--theme-band)] text-white py-12 sm:py-16 border-b border-[var(--theme-band-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <ScrollReveal direction="right" variant="slide" distance={18} duration={0.6} className="lg:col-span-7 space-y-4">
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-indigo-200 block">
                Established {SITE_CONFIG.foundingYear}
              </span>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-medium font-heading text-white leading-tight">
                Strategic Financial &amp; Operational Partnership
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-xl">
                Bridging routine accounting and executive financial strategy for scaling enterprises worldwide.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[var(--theme-band-border)] max-w-md tabular-nums">
                <div>
                  <div className="text-2xl font-semibold font-body text-white">
                    <CountUpNumber end={SITE_CONFIG.foundingYear} isYear />
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Founded</div>
                </div>
                <div>
                  <div className="text-2xl font-semibold font-body text-white">
                    <CountUpNumber start={1} end={SITE_CONFIG.countriesServed} duration={950} />
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Countries</div>
                </div>
                <div>
                  <div className="text-2xl font-semibold font-body text-white">
                    <CountUpNumber start={1} end={SITE_CONFIG.combinedExperienceYears} suffix="+ Yrs" duration={1050} />
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Leadership</div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" variant="appear" delay={0.1} distance={16} duration={0.55} className="lg:col-span-5">
              <ParallaxHeroImage
                src={MEDIA.headerAbout}
                alt="Strategic Advisory Boardroom Consultation"
                mode="card"
                intensity="medium"
                className="rounded-lg bg-slate-900 shadow-xl h-60 sm:h-72 border border-white/10"
                overlayClassName="bg-gradient-to-t from-[#142536]/80 via-transparent to-transparent"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 2. Origin & Footprint with getLayers Depth Architecture */}
      <section className="py-16 sm:py-20 bg-[var(--theme-bg)] border-y border-[var(--theme-border)] overflow-hidden">
        <LayeredStage intensity="subtle" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {(layers, reducedMotion) => (
            <div className="relative">
              <LayerPlane
                layer={layers.backdrop}
                reducedMotion={reducedMotion}
                className="hidden lg:block absolute -inset-x-5 -inset-y-4 rounded-xl border border-[var(--theme-border-subtle)] bg-[var(--theme-surface)]/40"
              >
                <div aria-hidden="true" className="w-full h-full" />
              </LayerPlane>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                <LayerPlane layer={layers.midground} reducedMotion={reducedMotion} className="lg:col-span-7 space-y-4">
                  <ScrollReveal direction="right" variant="slide" distance={16} duration={0.55}>
                    <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block mb-1.5">
                      Origin &amp; Mission
                    </span>
                    <h2 className="text-fluid-h2 font-medium font-heading text-[var(--theme-text)]">
                      Client partners, never detached vendors.
                    </h2>
                    <p className="text-sm sm:text-base text-[var(--theme-text-secondary)] leading-relaxed font-light pt-2">
                      Peritus integrates directly with core finance workflows—modernizing cloud ERP systems, codifying SOPs, and serving enterprises across {SITE_CONFIG.countriesServed} countries in Diamond &amp; Jewellery, Wealth Management, Aviation, and Pet Care.
                    </p>
                  </ScrollReveal>
                </LayerPlane>

                <LayerPlane layer={layers.foreground} reducedMotion={reducedMotion} className="lg:col-span-5 grid grid-cols-2 gap-4">
                  {[
                    {
                      icon: Calendar,
                      tag: 'Origin',
                      value: <CountUpNumber end={SITE_CONFIG.foundingYear} isYear />,
                      label: 'Established',
                    },
                    {
                      icon: Globe2,
                      tag: 'Reach',
                      value: <CountUpNumber start={1} end={SITE_CONFIG.countriesServed} duration={950} />,
                      label: 'Countries',
                    },
                    {
                      icon: Award,
                      tag: 'Rigor',
                      value: <CountUpNumber start={1} end={SITE_CONFIG.combinedExperienceYears} suffix="+ Yrs" duration={1050} />,
                      label: 'CA & MBA Experience',
                    },
                    {
                      icon: Building2,
                      tag: 'Model',
                      value: <CountUpNumber start={1} end={SITE_CONFIG.remotePercentage} suffix="%" duration={1100} />,
                      label: `Remote Since ${SITE_CONFIG.remoteSinceYear}`,
                    },
                  ].map((stat, idx) => {
                    const StatIcon = stat.icon;
                    return (
                      <ScrollReveal
                        key={stat.label}
                        direction="up"
                        variant="appear"
                        delay={idx * 0.06}
                        distance={14}
                        duration={0.5}
                      >
                        <div className="purple-info-box group p-5 bg-[var(--theme-card)] border border-[var(--theme-border)] hover:bg-[var(--theme-purple-soft)] hover:-translate-y-0.5 rounded-lg transition-all duration-200 flex flex-col justify-between space-y-3">
                          <div className="flex items-center justify-between pb-2.5 border-b border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                            <div className="w-8 h-8 rounded-md bg-[var(--theme-surface)] border border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)] flex items-center justify-center transition-colors">
                              <StatIcon className="w-4 h-4 text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors" aria-hidden="true" />
                            </div>
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--theme-text-muted)] group-hover:text-[var(--theme-purple)] transition-colors">
                              {stat.tag}
                            </span>
                          </div>
                          <div>
                            <div className="text-2xl font-semibold font-body text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors tabular-nums">
                              {stat.value}
                            </div>
                            <div className="text-[11px] text-[var(--theme-text-muted)] uppercase tracking-wider mt-0.5">
                              {stat.label}
                            </div>
                          </div>
                        </div>
                      </ScrollReveal>
                    );
                  })}
                </LayerPlane>
              </div>
            </div>
          )}
        </LayeredStage>
      </section>

      <SectionDivider />

      {/* 2b. Interactive Natural Earth Map ("Where we work") */}
      <WhereWeWorkMap />

      <SectionDivider />

      {/* 3. Vertical Downward-Moving Square Mind Map */}
      <PeritusMindMap />

      <SectionDivider />

      {/* 4. Principles of Pride (Divided Architectural Ledger — Zero Card Repetition) */}
      <section className="content-auto py-16 sm:py-20 bg-[var(--theme-bg)] border-y border-[var(--theme-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal
            direction="up"
            variant="appear"
            distance={14}
            duration={0.55}
            className="group mb-10 pb-6 border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4 transition-colors duration-250"
          >
            <div>
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block mb-1">
                Values &amp; Standards
              </span>
              <h2 className="text-fluid-h2 font-medium font-heading text-[var(--theme-text)]">
                Principles of Pride
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] max-w-md font-light">
              Six operating standards governing every accounting close, review, and client relationship.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" variant="slide" distance={14} duration={0.55}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[var(--theme-border)] rounded-xl overflow-hidden bg-[var(--theme-surface)]">
              {pridePoints.map((item) => (
                <div
                  key={item.id}
                  className="group p-6 sm:p-7 border-b md:odd:border-r lg:odd:border-r-0 lg:border-r border-[var(--theme-border)] last:border-b-0 lg:[&:nth-child(n+4)]:border-b-0 lg:[&:nth-child(3n)]:border-r-0 hover:bg-[var(--theme-purple-soft)] transition-colors duration-150 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-3 border-b border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                      <span className="text-sm font-bold font-body tracking-tight text-[var(--theme-text-faint)] group-hover:text-[var(--theme-purple)] tabular-nums transition-colors">
                        {item.id}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--theme-text-muted)] group-hover:text-[var(--theme-purple)] transition-colors">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-medium font-heading text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <SectionDivider />

      {/* 5. Leadership Mind Map (Team -> Nidhi Menon & Pooja Singhvi) */}
      <LeadershipMindMap />

      <SectionDivider active />

      {/* 6. Consultation Callout */}
      <section className="py-16 bg-[var(--theme-band)] text-white text-center relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#1E3A8A] via-[var(--theme-purple)] to-[#7E22CE]"
        />
        <ScrollReveal direction="up" variant="appear" distance={16} duration={0.55} className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-medium font-heading text-white">
            Speak directly with our senior leadership.
          </h2>
          <p className="text-sm text-slate-300 font-light">
            Discuss reporting, accounting, or consultancy requirements with Nidhi Menon and Pooja Singhvi.
          </p>
          <div className="pt-3">
            <Link
              to="/contact"
              className="group cta-idle-target inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#142536] bg-white hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
            >
              <span>Contact Partners</span>
              <ArrowRight className="w-4 h-4 text-[#142536] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
