import React, { useEffect, useRef, useState } from 'react';
import { BarChart3, CheckCircle2, FileSpreadsheet, Presentation, Layers } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';

interface StoryStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  detail: string;
  metrics: Array<{ label: string; value: string }>;
  icon: React.ComponentType<{ className?: string }>;
}

const STORY_STAGES: StoryStage[] = [
  {
    id: 'raw-ledgers',
    step: 'Stage 01',
    title: 'Raw Ledgers & Bank Feeds',
    subtitle: 'Invoices, receipts, payroll runs, and multi-currency bank statements captured systematically.',
    detail: 'Every source document enters segregated client workspaces over encrypted VPNs, tagged to an international chart of accounts.',
    metrics: [
      { label: 'Source Streams', value: 'ERP · Bank · GST' },
      { label: 'Access Control', value: 'MFA + VPN' },
    ],
    icon: FileSpreadsheet,
  },
  {
    id: 'reconciled-books',
    step: 'Stage 02',
    title: 'Reconciled Books & Tie-Outs',
    subtitle: 'Zero unexplained suspense balances across multi-currency accounts, AP/AR aging, and GSTR-2B.',
    detail: 'Chartered Accountants verify vendor invoices, TDS withholdings, gateway payouts, and intercompany entries before closing any period.',
    metrics: [
      { label: 'Bank & AP/AR', value: '100% Matched' },
      { label: 'ITC Check', value: 'GSTR-2B Verified' },
    ],
    icon: Layers,
  },
  {
    id: 'mis-dashboard',
    step: 'Stage 03',
    title: 'Executive MIS Dashboard',
    subtitle: 'Departmental P&L, margin bridges, working capital ratios, and 13-week rolling cash runway.',
    detail: 'Structured metrics give founders forward-looking unit economics and early warnings on burn, DSO drift, or vendor cost creep.',
    metrics: [
      { label: 'Close SLA', value: 'By Day 5 Monthly' },
      { label: 'Horizon', value: '13-Week Rolling' },
    ],
    icon: BarChart3,
  },
  {
    id: 'board-pack',
    step: 'Stage 04',
    title: 'Partner-Reviewed Board Pack',
    subtitle: 'Variance commentary, auditor-ready schedules, and strategic recommendations ready for leadership.',
    detail: 'Senior leadership walks founders and boards through liquidity options, tax readiness, and operational SOP improvements.',
    metrics: [
      { label: 'Sign-off', value: 'CA & MBA Partner' },
      { label: 'Readiness', value: 'Audit & Board Ready' },
    ],
    icon: Presentation,
  },
];

export const BooksToBoardPackStory: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.stageIndex);
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0.25 }
    );

    triggerRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const activeStage = STORY_STAGES[activeIndex] ?? STORY_STAGES[0];
  const ActiveIcon = activeStage.icon;

  return (
    <section
      aria-labelledby="books-to-board-heading"
      className="py-16 sm:py-20 bg-[var(--theme-bg)] border-y border-[var(--theme-border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <ScrollReveal
          direction="up"
          variant="appear"
          distance={14}
          duration={0.55}
          className="group flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] pb-6 transition-colors"
        >
          <div>
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block mb-1">
              Reporting Progression
            </span>
            <h2
              id="books-to-board-heading"
              className="text-2xl sm:text-3xl font-medium font-heading text-[var(--theme-text)]"
            >
              From Books to Board Pack
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] max-w-md font-light">
            How unstructured transaction feeds transform into reconciled schedules, live MIS telemetry, and partner-reviewed board materials.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Stage Sequence (scroll-tracked & clickable) */}
          <div className="lg:col-span-6 space-y-4">
            {STORY_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  ref={(el) => {
                    triggerRefs.current[idx] = el;
                  }}
                  data-stage-index={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`w-full text-left p-5 rounded-xl border transition-all duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-purple)] ${
                    isActive
                      ? 'bg-[var(--theme-purple-soft)] border-[var(--theme-purple-border)] shadow-xs'
                      : 'bg-[var(--theme-surface)] border-[var(--theme-border)] hover:border-[var(--theme-purple-border)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--theme-purple)]">
                      {stage.step}
                    </span>
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? 'text-[var(--theme-purple)]' : 'text-[var(--theme-text-muted)]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-lg font-medium font-heading text-[var(--theme-text)]">
                    {stage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light leading-relaxed mt-1">
                    {stage.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Sticky Stage Visual */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="purple-info-box bg-[var(--theme-surface)] border border-[var(--theme-purple-border)] rounded-xl p-6 sm:p-8 shadow-sm space-y-6 transition-all duration-300">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--theme-border)]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[var(--theme-band)] text-white flex items-center justify-center">
                    <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--theme-purple)]">
                      {activeStage.step}
                    </div>
                    <div className="text-lg font-medium font-heading text-[var(--theme-text)]">
                      {activeStage.title}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold tabular-nums text-[var(--theme-text-muted)]">
                  0{activeIndex + 1} / 0{STORY_STAGES.length}
                </span>
              </div>

              {/* Clean SVG/HTML stage visual */}
              <div className="p-5 rounded-lg bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-4">
                {activeIndex === 0 && (
                  <div className="space-y-2.5 text-xs">
                    {['Tally / Zoho Sales Register', 'Multi-Currency Bank Feed (INR / USD / AED)', 'Payroll & Reimbursement Vouchers'].map((row) => (
                      <div key={row} className="flex items-center justify-between p-2.5 rounded bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)]">
                        <span className="font-medium text-[var(--theme-text)]">{row}</span>
                        <span className="text-[10px] uppercase tracking-wider text-[var(--theme-text-muted)]">Captured</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeIndex === 1 && (
                  <div className="space-y-2.5 text-xs">
                    {['Bank Balances vs ERP Ledger: 0.00 Variance', 'GSTR-2B Input Credit Matched', 'AP / AR Aging Schedules Verified'].map((row) => (
                      <div key={row} className="flex items-center justify-between p-2.5 rounded bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50">
                        <span className="font-medium text-[var(--theme-text)]">{row}</span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                      </div>
                    ))}
                  </div>
                )}

                {activeIndex === 2 && (
                  <div className="grid grid-cols-3 gap-3 text-xs tabular-nums">
                    <div className="p-3 rounded bg-[var(--theme-surface)] border border-[var(--theme-border)]">
                      <div className="text-[10px] text-[var(--theme-text-muted)] uppercase">Gross Margin</div>
                      <div className="text-lg font-semibold text-[var(--theme-text)] mt-1">41.2%</div>
                    </div>
                    <div className="p-3 rounded bg-[var(--theme-surface)] border border-[var(--theme-border)]">
                      <div className="text-[10px] text-[var(--theme-text-muted)] uppercase">Working Cap</div>
                      <div className="text-lg font-semibold text-emerald-600 dark:text-emerald-400 mt-1">+₹46L</div>
                    </div>
                    <div className="p-3 rounded bg-[var(--theme-surface)] border border-[var(--theme-border)]">
                      <div className="text-[10px] text-[var(--theme-text-muted)] uppercase">Cash Runway</div>
                      <div className="text-lg font-semibold text-[var(--theme-text)] mt-1">19 Wks</div>
                    </div>
                  </div>
                )}

                {activeIndex === 3 && (
                  <div className="space-y-3 text-xs">
                    <div className="p-3.5 rounded bg-[var(--theme-band)] text-white space-y-1">
                      <div className="text-[10px] uppercase tracking-wider text-indigo-200">Executive Summary Note</div>
                      <div className="font-medium">
                        &ldquo;Operating cash conversion improved 14% following vendor credit realignment; recommend deploying ₹25L surplus to treasury reserve.&rdquo;
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[var(--theme-text-muted)]">
                      <span>Reviewed by: Partner CA &amp; Virtual CFO Lead</span>
                      <span className="text-[var(--theme-purple)] font-semibold">Board Ready</span>
                    </div>
                  </div>
                )}
              </div>

              <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light leading-relaxed">
                {activeStage.detail}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--theme-border-subtle)]">
                {activeStage.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-[10px] uppercase tracking-wider text-[var(--theme-text-muted)]">
                      {m.label}
                    </div>
                    <div className="text-xs font-semibold text-[var(--theme-text)] mt-0.5">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
