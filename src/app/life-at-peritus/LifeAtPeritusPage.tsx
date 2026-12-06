import React from 'react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../../shared/ui/ScrollReveal';
import { CountUpNumber } from '../../shared/ui/CountUpNumber';
import { ParallaxHeroImage } from '../../shared/ui/ParallaxHeroImage';
import { SkeletonImage } from '../../shared/ui/SkeletonImage';
import { SectionDivider } from '../../shared/ui/SectionDivider';
import { LayeredStage, LayerPlane } from '../../shared/ui/getLayers';
import { SITE_CONFIG } from '../../shared/config/siteConfig';
import { ArrowRight, ShieldCheck, Lock, Layers, Cpu } from 'lucide-react';
import { MEDIA } from '../../assets/media';

export const LifeAtPeritusPage: React.FC = () => {
  return (
    <div className="space-y-0 bg-[var(--theme-bg)] text-[var(--theme-text)] font-body transition-colors duration-200">
      {/* 1. Compact Header */}
      <section className="bg-[var(--theme-band)] text-white py-12 sm:py-16 border-b border-[var(--theme-band-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <ScrollReveal direction="right" variant="slide" distance={18} duration={0.6} className="lg:col-span-7 space-y-4">
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-indigo-200 block">
                Distributed Knowledge Practice
              </span>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-medium font-heading text-white leading-tight">
                Life @ Peritus
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-xl">
                100% remote since {SITE_CONFIG.remoteSinceYear}—combining professional autonomy, pan-India talent, and institutional data security.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[var(--theme-band-border)] max-w-md tabular-nums">
                <div>
                  <div className="text-2xl font-semibold font-body text-white">
                    <CountUpNumber end={SITE_CONFIG.remoteSinceYear} isYear />
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">WFH Pioneered</div>
                </div>
                <div>
                  <div className="text-2xl font-semibold font-body text-white">
                    <CountUpNumber start={1} end={SITE_CONFIG.remotePercentage} suffix="%" duration={1100} />
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Remote Model</div>
                </div>
                <div>
                  <div className="text-2xl font-semibold font-body text-white">
                    <CountUpNumber start={1} end={SITE_CONFIG.securityLayers} suffix=" Layers" duration={950} />
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Security</div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" variant="appear" delay={0.1} distance={18} duration={0.65} className="lg:col-span-5">
              <ParallaxHeroImage
                src={MEDIA.hdFinanceTreasury}
                alt="Dual-Screen Institutional Treasury & Financial Analytics Workstation"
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

      {/* 2. Working Model */}
      <section className="py-16 sm:py-20 bg-[var(--theme-bg)] border-y border-[var(--theme-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <ScrollReveal direction="right" variant="slide" distance={16} duration={0.55}>
                <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block mb-1.5">
                  Our Working Model
                </span>
                <h2 className="text-2xl sm:text-3xl font-medium font-heading text-[var(--theme-text)] leading-snug">
                  Hiring top finance talent nationwide—without relocation.
                </h2>
                <p className="text-sm sm:text-base text-[var(--theme-text-secondary)] leading-relaxed font-light pt-2">
                  Operating fully remotely since 2019, our team of Chartered Accountants, MBAs, and analysts delivers continuous coverage across time zones from across India.
                </p>

                <div className="pt-4">
                  <Link
                    to="/careers"
                    className="group cta-idle-target inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--theme-cta-text)] bg-[var(--theme-cta-bg)] hover:bg-[var(--theme-cta-hover)] rounded-md transition-colors cursor-pointer"
                  >
                    <span>Explore Careers</span>
                    <ArrowRight className="w-4 h-4 opacity-80 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal direction="left" variant="appear" delay={0.08} distance={16} duration={0.55} className="lg:col-span-5">
              <div className="purple-info-box bg-[var(--theme-surface)] border border-[var(--theme-border)] rounded-lg overflow-hidden shadow-xs h-64">
                <SkeletonImage
                  src={MEDIA.lifeWorkstation}
                  alt="Remote Financial Team Workstation"
                  loading="lazy"
                  className="w-full h-64 object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 3. Team Pillars & Layered Four-Layer Security Architecture */}
      <section className="py-16 sm:py-20 bg-[var(--theme-surface)] border-y border-[var(--theme-border)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <ScrollReveal
            direction="up"
            variant="appear"
            distance={14}
            duration={0.55}
            className="group flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] pb-6 transition-colors duration-250"
          >
            <div>
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block mb-1">
                Culture &amp; Infrastructure
              </span>
              <h2 className="text-2xl sm:text-3xl font-medium font-heading text-[var(--theme-text)]">
                How Our Team Thrives
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] max-w-md font-light">
              Pan-India flexibility paired with structured cloud workflows and partner mentorship.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" variant="slide" distance={16} duration={0.55}>
            <div className="purple-info-box grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--theme-border)] border border-[var(--theme-border)] rounded-lg bg-[var(--theme-card)] overflow-hidden shadow-xs">
              {[
                {
                  num: '01',
                  tag: 'Autonomy',
                  title: 'Work-Life Balance',
                  desc: 'Zero commute hours—work from any city in India with clear ownership and flexible hours.',
                },
                {
                  num: '02',
                  tag: 'Technology',
                  title: 'Modern Cloud ERPs',
                  desc: 'Direct execution across cloud accounting suites, MIS models, and automated reporting tools.',
                },
                {
                  num: '03',
                  tag: 'Mentorship',
                  title: 'CA & MBA Guidance',
                  desc: 'Collaborate directly with founders Nidhi Menon and Pooja Singhvi on global retainers.',
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="group relative p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:bg-[var(--theme-purple-soft)]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-[var(--theme-purple)] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                  />
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-3 border-b border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                      <span className="text-base font-bold font-body tracking-tight text-[var(--theme-text-faint)] group-hover:text-[var(--theme-purple)] tabular-nums transition-colors">
                        {item.num}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--theme-text-muted)] group-hover:text-[var(--theme-purple)] transition-colors">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-medium font-heading text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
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

          {/* Interactive Purple Section Divider */}
          <SectionDivider variant="inset" />

          {/* Four-Layer Security Architecture powered by getLayers */}
          <LayeredStage intensity="medium" className="relative pt-2">
            {(layers, reducedMotion) => (
              <div className="relative space-y-6">
                <LayerPlane
                  layer={layers.backdrop}
                  reducedMotion={reducedMotion}
                  className="hidden sm:block absolute -inset-x-4 -inset-y-3 rounded-xl border border-[var(--theme-border)]/70 bg-[var(--theme-bg)]/45"
                >
                  <div aria-hidden="true" className="w-full h-full" />
                </LayerPlane>

                <LayerPlane layer={layers.foreground} reducedMotion={reducedMotion} className="space-y-6">
                  <ScrollReveal
                    direction="right"
                    variant="fade"
                    distance={12}
                    duration={0.5}
                    className="group flex items-center justify-between border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] pb-4 transition-colors duration-250"
                  >
                    <div>
                      <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block">
                        Four-Layer Defense
                      </span>
                      <h3 className="text-lg sm:text-xl font-medium font-heading text-[var(--theme-text)] mt-0.5">
                        Security &amp; Data Isolation Architecture
                      </h3>
                    </div>
                  </ScrollReveal>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {[
                      {
                        layerTag: 'Layer 01',
                        title: 'Encrypted VPNs',
                        desc: 'End-to-end tunnel encryption safeguarding all client ledgers.',
                        icon: Lock,
                      },
                      {
                        layerTag: 'Layer 02',
                        title: 'Hardware MFA',
                        desc: 'Mandatory multi-factor verification across all financial portals.',
                        icon: ShieldCheck,
                      },
                      {
                        layerTag: 'Layer 03',
                        title: 'Segregated Tenants',
                        desc: 'Strict partition isolation with zero data co-mingling.',
                        icon: Layers,
                      },
                      {
                        layerTag: 'Layer 04',
                        title: 'Continuous Audits',
                        desc: 'Automated compliance logs protecting multi-country accounts.',
                        icon: Cpu,
                      },
                    ].map((sec, idx) => {
                      const Icon = sec.icon;
                      return (
                        <ScrollReveal
                          key={sec.title}
                          direction="up"
                          variant="appear"
                          delay={idx * 0.07}
                          distance={14}
                          duration={0.5}
                          className="h-full"
                        >
                          <div className="purple-info-box group h-full p-5 bg-[var(--theme-card)] border border-[var(--theme-border)] hover:bg-[var(--theme-purple-soft)] hover:-translate-y-0.5 rounded-lg transition-all duration-200 flex flex-col justify-between space-y-3">
                            <div className="flex items-center justify-between pb-2.5 border-b border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                              <div className="w-8 h-8 rounded-md bg-[var(--theme-surface)] border border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)] flex items-center justify-center transition-colors">
                                <Icon className="w-4 h-4 text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors" aria-hidden="true" />
                              </div>
                              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--theme-text-muted)] group-hover:text-[var(--theme-purple)] tabular-nums transition-colors">
                                {sec.layerTag}
                              </span>
                            </div>
                            <div className="space-y-1.5">
                              <h4 className="text-sm font-semibold text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
                                {sec.title}
                              </h4>
                              <p className="text-xs text-[var(--theme-text-secondary)] font-light leading-relaxed">
                                {sec.desc}
                              </p>
                            </div>
                          </div>
                        </ScrollReveal>
                      );
                    })}
                  </div>
                </LayerPlane>
              </div>
            )}
          </LayeredStage>
        </div>
      </section>

      <SectionDivider active />

      {/* 4. CTA */}
      <section className="py-16 bg-[var(--theme-band)] text-white text-center relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#1E3A8A] via-[var(--theme-purple)] to-[#7E22CE]"
        />
        <ScrollReveal direction="up" variant="appear" distance={16} duration={0.55} className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-medium font-heading text-white">
            Build your career from anywhere in India.
          </h2>
          <p className="text-sm text-slate-300 font-light">
            We welcome applications from Chartered Accountants, MBAs, and financial analysts.
          </p>
          <div className="pt-3">
            <Link
              to="/careers"
              className="group cta-idle-target inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#142536] bg-white hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
            >
              <span>Apply Online</span>
              <ArrowRight className="w-4 h-4 text-[#142536] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
