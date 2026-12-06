import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ScrollReveal } from '../../shared/ui/ScrollReveal';
import { CountUpNumber } from '../../shared/ui/CountUpNumber';
import { CursorGlowCard } from '../../shared/ui/CursorGlowCard';
import { GlossaryText } from '../../shared/ui/GlossaryText';
import { ParallaxHeroImage } from '../../shared/ui/ParallaxHeroImage';
import { SectionDivider } from '../../shared/ui/SectionDivider';
import { LayeredStage, LayerPlane } from '../../shared/ui/getLayers';
import { BooksToBoardPackStory } from '../../shared/sections/BooksToBoardPackStory';
import { MEDIA } from '../../assets/media';
import {
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Globe2,
  Flag,
} from 'lucide-react';
import { SERVICES_DATA } from './servicesData';
import { ExpandingServiceColumns } from './components/ExpandingServiceColumns';
import { SITE_CONFIG } from '../../shared/config/siteConfig';

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'all' | 'global' | 'india'>('all');

  const specializedWorkflows = [
    { num: '01', title: 'Daily Bookkeeping', category: 'Accounting', desc: 'General ledger maintenance and international chart structuring.' },
    { num: '02', title: 'AP & AR Management', category: 'Accounting', desc: 'Invoice validation, aging schedules, and discrepancy tracking.' },
    { num: '03', title: 'Bank Reconciliations', category: 'Accounting', desc: 'Multi-currency account, payment gateway, and credit reconciliations.' },
    { num: '04', title: 'Statement Finalization', category: 'Accounting', desc: 'Audit-ready P&L, balance sheet, and cash flow preparation.' },
    { num: '05', title: 'Executive MIS & Ratios', category: 'Virtual CFO', desc: 'Custom KPI dashboards, liquidity tracking, and working capital metrics.' },
    { num: '06', title: 'Cash Flow Forecasting', category: 'Virtual CFO', desc: 'Rolling 13-week cash projections and OPEX variance models.' },
    { num: '07', title: 'Payroll Processing', category: 'Operations', desc: 'Monthly disbursement runs and PF, ESI, and TDS withholdings.' },
    { num: '08', title: 'ERP & Process Review', category: 'Consultancy', desc: 'Diagnostic workflow audits and ERP migration roadmaps.' },
    { num: '09', title: 'SOP Codification', category: 'Consultancy', desc: 'Standard operating procedures and quality monitoring scorecards.' },
  ];

  const handleEnquire = (serviceTitle: string) => {
    navigate('/contact', { state: { serviceFocus: serviceTitle } });
  };

  const filteredCategories = activeTab === 'all'
    ? SERVICES_DATA
    : SERVICES_DATA.filter((c) => c.type === activeTab);

  return (
    <div className="space-y-0 bg-[var(--theme-bg)] font-body text-[var(--theme-text)] transition-colors duration-200">
      {/* 1. Compact Header */}
      <section className="bg-[var(--theme-band)] text-white py-12 sm:py-16 border-b border-[var(--theme-band-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <ScrollReveal direction="right" variant="slide" distance={18} duration={0.6} className="lg:col-span-7 space-y-4">
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-indigo-200 block">
                Practice Divisions
              </span>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-medium font-heading text-white leading-tight">
                Precision Financial Architecture &amp; Advisory
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-xl">
                Virtual CFO governance, daily accounting, process consultancy, and Indian statutory tax &amp; MCA compliance.
              </p>

              <div className="pt-1">
                <Link
                  to="/#service-finder-quiz"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-white/10 hover:bg-white/15 border border-white/20 hover:border-[var(--theme-purple-border)] rounded-md transition-colors"
                >
                  <Compass className="w-3.5 h-3.5 text-indigo-200" aria-hidden="true" />
                  <span>Take Practice Finder Quiz</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[var(--theme-band-border)] max-w-md tabular-nums">
                <div>
                  <div className="text-2xl font-semibold font-body text-white">
                    <CountUpNumber start={1} end={SITE_CONFIG.serviceDivisions} duration={950} />
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Divisions</div>
                </div>
                <div>
                  <div className="text-2xl font-semibold font-body text-white">
                    <CountUpNumber start={1} end={SITE_CONFIG.coreWorkflows} duration={1050} />
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Workflows</div>
                </div>
                <div>
                  <div className="text-2xl font-semibold font-body text-white">
                    <CountUpNumber start={1} end={SITE_CONFIG.remotePercentage} suffix="%" duration={1100} />
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Audit Ready</div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" variant="appear" delay={0.1} distance={16} duration={0.55} className="lg:col-span-5">
              <ParallaxHeroImage
                src={MEDIA.headerServices}
                alt="Financial Operations Analytics & Data Modeling"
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

      {/* 2. Interactive Horizontal 4-Column Accordion */}
      <div className="py-10 sm:py-12 bg-[var(--theme-bg)] border-y border-[var(--theme-border)]">
        <ExpandingServiceColumns showSectionHeader={true} />
      </div>

      <SectionDivider />

      {/* 3. Filterable Divisions Breakdown with getLayers Depth */}
      <section className="py-16 sm:py-20 bg-[var(--theme-bg)] border-y border-[var(--theme-border)] overflow-hidden">
        <LayeredStage intensity="subtle" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {(layers, reducedMotion) => (
            <div className="relative">
              <LayerPlane
                layer={layers.backdrop}
                reducedMotion={reducedMotion}
                className="hidden lg:block absolute -inset-x-5 -top-3 bottom-0 rounded-2xl border border-[var(--theme-border-subtle)] bg-[var(--theme-surface)]/35"
              >
                <div aria-hidden="true" className="w-full h-full" />
              </LayerPlane>

              <LayerPlane layer={layers.foreground} reducedMotion={reducedMotion}>
                <ScrollReveal direction="up" variant="fade" distance={12} duration={0.45}>
                  <div
                    role="group"
                    aria-label="Filter practice divisions"
                    className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[var(--theme-surface)] rounded-md max-w-fit mb-10 border border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] transition-colors"
                  >
                    <button
                      type="button"
                      aria-pressed={activeTab === 'all'}
                      onClick={() => setActiveTab('all')}
                      className={`px-4 py-2 text-xs font-medium rounded transition-all cursor-pointer whitespace-nowrap border ${
                        activeTab === 'all'
                          ? 'bg-[var(--theme-purple-soft)] text-[var(--theme-purple)] border-[var(--theme-purple-border)] font-semibold'
                          : 'border-transparent text-[var(--theme-text-secondary)] hover:text-[var(--theme-purple)] hover:border-[var(--theme-purple-border)]'
                      }`}
                    >
                      All Divisions ({SITE_CONFIG.serviceDivisions})
                    </button>

                    <button
                      type="button"
                      aria-pressed={activeTab === 'global'}
                      onClick={() => setActiveTab('global')}
                      className={`flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded transition-all cursor-pointer whitespace-nowrap border ${
                        activeTab === 'global'
                          ? 'bg-[var(--theme-purple-soft)] text-[var(--theme-purple)] border-[var(--theme-purple-border)] font-semibold'
                          : 'border-transparent text-[var(--theme-text-secondary)] hover:text-[var(--theme-purple)] hover:border-[var(--theme-purple-border)]'
                      }`}
                    >
                      <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Global</span>
                    </button>

                    <button
                      type="button"
                      aria-pressed={activeTab === 'india'}
                      onClick={() => setActiveTab('india')}
                      className={`flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded transition-all cursor-pointer whitespace-nowrap border ${
                        activeTab === 'india'
                          ? 'bg-[var(--theme-purple-soft)] text-[var(--theme-purple)] border-[var(--theme-purple-border)] font-semibold'
                          : 'border-transparent text-[var(--theme-text-secondary)] hover:text-[var(--theme-purple)] hover:border-[var(--theme-purple-border)]'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>India Statutory</span>
                    </button>
                  </div>
                </ScrollReveal>

                <div className="space-y-6">
                  {filteredCategories.map((service, idx) => (
                    <ScrollReveal
                      key={service.id}
                      direction="up"
                      variant="slide"
                      delay={idx * 0.06}
                      distance={16}
                      duration={0.5}
                    >
                      <CursorGlowCard className="purple-info-box group p-6 sm:p-8 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:-translate-y-0.5 rounded-lg transition-all duration-200">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                          <div className="lg:col-span-5 space-y-3">
                            <div className="flex items-baseline gap-2.5">
                              <span className="text-lg font-bold font-body tracking-tight text-[var(--theme-text-faint)] group-hover:text-[var(--theme-purple)] tabular-nums transition-colors">
                                {service.index}
                              </span>
                              <span className="text-xs font-semibold tracking-wider uppercase text-[var(--theme-text-muted)] group-hover:text-[var(--theme-purple)] font-body transition-colors">
                                Practice Division
                              </span>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-medium font-heading text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
                              {service.title}
                            </h3>
                            <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed font-light">
                              <GlossaryText text={service.description} />
                            </p>
                            <div className="pt-3 flex items-center gap-4 border-t border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                              <button
                                type="button"
                                onClick={() => navigate(`/services/${service.id}`)}
                                className="group/btn inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--theme-text)] hover:text-[var(--theme-purple)] cursor-pointer transition-colors"
                              >
                                <span>Full Scope</span>
                                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden="true" />
                              </button>
                              <span className="text-[var(--theme-border-input)]">|</span>
                              <button
                                type="button"
                                onClick={() => handleEnquire(service.title)}
                                className="group/btn inline-flex items-center gap-1 text-xs font-semibold text-[var(--theme-text-secondary)] hover:text-[var(--theme-purple)] cursor-pointer transition-colors"
                              >
                                <span>Enquire</span>
                                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-muted)] pb-1.5 border-b border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                                Core Scope
                              </div>
                              <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light">
                                {service.items.slice(0, 6).map((item, sIdx) => (
                                  <li key={sIdx} className="flex items-start gap-2">
                                    <span className="w-1 h-1 rounded-full bg-[var(--theme-purple)] shrink-0 mt-2" />
                                    <span><GlossaryText text={item} /></span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="p-4 bg-[var(--theme-card)] rounded-md border border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)] space-y-2 self-start transition-colors">
                              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
                                Key Deliverables
                              </div>
                              <ul className="space-y-1.5 text-xs text-[var(--theme-text-secondary)] font-light">
                                {service.deliverables.map((deliv, dIdx) => (
                                  <li key={dIdx} className="flex items-start gap-2">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--theme-purple)] shrink-0 mt-0.5" aria-hidden="true" />
                                    <span><GlossaryText text={deliv} /></span>
                                  </li>
                                ))}
                              </ul>
                              {service.type === 'india' && (
                                <p className="pt-2 border-t border-[var(--theme-border-subtle)] text-[11px] text-[var(--theme-text-muted)] leading-relaxed">
                                  {SITE_CONFIG.complianceDisclaimer}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </CursorGlowCard>
                    </ScrollReveal>
                  ))}
                </div>
              </LayerPlane>
            </div>
          )}
        </LayeredStage>
      </section>

      <SectionDivider />

      {/* 4. Granular Workflows (Divided Architectural Matrix) */}
      <section className="content-auto py-16 sm:py-20 bg-[var(--theme-surface)] border-y border-[var(--theme-border)]">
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
                Execution Cadence
              </span>
              <h2 className="text-fluid-h2 font-medium font-heading text-[var(--theme-text)]">
                Granular Workflows
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] max-w-md font-light">
              Nine core operational disciplines executed consistently across every active mandate.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" variant="slide" distance={14} duration={0.55}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[var(--theme-border)] rounded-xl overflow-hidden bg-[var(--theme-card)]">
              {specializedWorkflows.map((item) => (
                <div
                  key={item.num}
                  className="group p-6 border-b md:odd:border-r lg:odd:border-r-0 lg:border-r border-[var(--theme-border)] last:border-b-0 lg:[&:nth-child(n+7)]:border-b-0 lg:[&:nth-child(3n)]:border-r-0 hover:bg-[var(--theme-purple-soft)] transition-colors duration-150 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-3 border-b border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] text-xs transition-colors">
                      <span className="text-sm font-bold font-body tracking-tight text-[var(--theme-text-faint)] group-hover:text-[var(--theme-purple)] tabular-nums transition-colors">
                        {item.num}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--theme-text-muted)] group-hover:text-[var(--theme-purple)] transition-colors">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-medium font-heading text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light leading-relaxed">
                      <GlossaryText text={item.desc} />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <SectionDivider />

      {/* 5. Sticky Progression: From Books to Board Pack */}
      <BooksToBoardPackStory />

      <SectionDivider active />

      {/* 5. Bottom CTA */}
      <section className="py-16 bg-[var(--theme-band)] text-white text-center relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#1E3A8A] via-[var(--theme-purple)] to-[#7E22CE]"
        />
        <ScrollReveal direction="up" variant="appear" distance={16} duration={0.55} className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-medium font-heading text-white">
            Need a tailored financial retainer?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-light">
            Combine Virtual CFO governance, bookkeeping, and statutory compliance in one engagement.
          </p>
          <div className="pt-3">
            <button
              onClick={() => navigate('/contact')}
              className="group cta-idle-target inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#142536] bg-white hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#142536] transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
