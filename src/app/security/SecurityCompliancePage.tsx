import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, FileLock2, Info, KeyRound, Layers, Lock, ShieldCheck } from 'lucide-react';
import { ScrollReveal } from '../../shared/ui/ScrollReveal';
import { SectionDivider } from '../../shared/ui/SectionDivider';
import { SITE_CONFIG } from '../../shared/config/siteConfig';

const SECURITY_LAYERS = [
  {
    layer: 'Layer 01',
    title: 'Encrypted VPNs',
    summary: 'Every remote team session passes through encrypted virtual private network tunnels before reaching client systems.',
    detail: 'Credentials and ledger files are never accessed over unauthenticated public networks or personal cloud storage.',
    icon: Lock,
  },
  {
    layer: 'Layer 02',
    title: 'Hardware & App MFA',
    summary: 'Multi-factor authentication is mandatory on ERP suites, tax filing portals, banking views, and internal mail.',
    detail: 'Role-based least-privilege permissions restrict team members exclusively to assigned entities.',
    icon: KeyRound,
  },
  {
    layer: 'Layer 03',
    title: 'Segregated Client Tenants',
    summary: 'Each enterprise engagement maintains separate workspace folders, accounting environments, and credential vaults.',
    detail: 'Zero co-mingling of ledgers, payroll sheets, or statutory filings between client groups.',
    icon: Layers,
  },
  {
    layer: 'Layer 04',
    title: 'Continuous Access Audits',
    summary: 'Partner-level reviews track login activity, user offboarding, and document custody logs across active mandates.',
    detail: 'All team engagements run inside documented SOPs backed by employee confidentiality covenants.',
    icon: Cpu,
  },
];

export const SecurityCompliancePage: React.FC = () => {
  return (
    <div className="space-y-0 bg-[var(--theme-bg)] text-[var(--theme-text)] font-body transition-colors duration-200">
      {/* Header Banner */}
      <section className="bg-[var(--theme-band)] text-white py-12 sm:py-16 border-b border-[var(--theme-band-border)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <ScrollReveal direction="up" variant="slide" distance={16} duration={0.55}>
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-indigo-200 block">
              Data Custody &amp; Confidentiality
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-medium font-heading text-white mt-2">
              Security &amp; Data Governance Architecture
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-light max-w-2xl mt-3 leading-relaxed">
              Practical, four-layer operational safeguards designed for multi-entity ledgers, payroll runs, and statutory tax portals across {SITE_CONFIG.countriesServed} countries.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <SectionDivider />

      {/* SVG 4-Layer Architecture Diagram + Explanations */}
      <section className="py-16 sm:py-20 bg-[var(--theme-bg)] border-y border-[var(--theme-border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <ScrollReveal
            direction="up"
            variant="appear"
            distance={14}
            duration={0.5}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block">
                Defense Model
              </span>
              <h2 className="text-2xl sm:text-3xl font-medium font-heading text-[var(--theme-text)]">
                Four Operational Security Layers
              </h2>
              <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light leading-relaxed">
                Operating 100% remote since {SITE_CONFIG.remoteSinceYear}, our workflow is built around segregated access so confidential financial records stay compartmentalized from initial onboarding through statutory audits.
              </p>
            </div>

            {/* Clean Architectural SVG Diagram */}
            <div className="lg:col-span-7">
              <div className="purple-info-box p-5 sm:p-6 rounded-xl bg-[var(--theme-surface)] border border-[var(--theme-border)]">
                <svg
                  viewBox="0 0 640 210"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Diagram showing four sequential security layers from Encrypted VPN to Continuous Access Audits protecting Client Ledgers"
                >
                  {[
                    { x: 16, num: '01', label: 'Encrypted VPN', sub: 'Tunnel Access' },
                    { x: 174, num: '02', label: 'Hardware MFA', sub: 'Identity Check' },
                    { x: 332, num: '03', label: 'Tenant Vaults', sub: 'Data Isolation' },
                    { x: 490, num: '04', label: 'Access Audits', sub: 'Partner Logs' },
                  ].map((node, idx) => (
                    <g key={node.num}>
                      {idx > 0 && (
                        <line
                          x1={node.x - 24}
                          y1="105"
                          x2={node.x}
                          y2="105"
                          stroke="var(--theme-purple)"
                          strokeWidth="2"
                          strokeDasharray="4 3"
                        />
                      )}
                      <rect
                        x={node.x}
                        y="35"
                        width="134"
                        height="140"
                        rx="10"
                        fill="var(--theme-card)"
                        stroke="var(--theme-purple-border)"
                        strokeWidth="1.5"
                      />
                      <text
                        x={node.x + 16}
                        y="64"
                        fontSize="11"
                        fontWeight="700"
                        fill="var(--theme-purple)"
                        fontFamily="Manrope, sans-serif"
                      >
                        LAYER {node.num}
                      </text>
                      <text
                        x={node.x + 16}
                        y="98"
                        fontSize="14"
                        fontWeight="600"
                        fill="var(--theme-text)"
                        fontFamily="Lora, Georgia, serif"
                      >
                        {node.label}
                      </text>
                      <text
                        x={node.x + 16}
                        y="122"
                        fontSize="11"
                        fill="var(--theme-text-muted)"
                        fontFamily="Manrope, sans-serif"
                      >
                        {node.sub}
                      </text>
                      <line
                        x1={node.x + 16}
                        y1="146"
                        x2={node.x + 118}
                        y2="146"
                        stroke="var(--theme-border)"
                        strokeWidth="1"
                      />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SECURITY_LAYERS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal
                  key={item.layer}
                  direction="up"
                  variant="slide"
                  delay={idx * 0.05}
                  distance={14}
                  duration={0.5}
                >
                  <div className="purple-info-box h-full p-6 rounded-lg bg-[var(--theme-surface)] border border-[var(--theme-border)] space-y-3">
                    <div className="flex items-center justify-between pb-3 border-b border-[var(--theme-border-subtle)]">
                      <div className="w-9 h-9 rounded-md bg-[var(--theme-card)] border border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-purple)]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--theme-purple)]">
                        {item.layer}
                      </span>
                    </div>
                    <h3 className="text-lg font-medium font-heading text-[var(--theme-text)]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light leading-relaxed">
                      {item.summary}
                    </p>
                    <p className="text-xs text-[var(--theme-text-muted)] font-light leading-relaxed pt-1">
                      {item.detail}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* How Your Data Is Handled */}
      <section className="py-16 sm:py-20 bg-[var(--theme-surface)] border-y border-[var(--theme-border)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 border-b border-[var(--theme-border)] pb-5">
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block">
              Engagement Lifecycle
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium font-heading text-[var(--theme-text)]">
              How Your Data Is Handled
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: FileLock2,
                title: '1. Mutual NDA First',
                desc: 'Before financial statements, ERP logins, or payroll registers are shared, Peritus executes a mutual non-disclosure agreement.',
              },
              {
                icon: ShieldCheck,
                title: '2. Read/Scoped ERP Roles',
                desc: 'Bank logins remain view-only where applicable; vendor payments and statutory uploads preserve client maker-checker sign-offs.',
              },
              {
                icon: Lock,
                title: '3. Controlled Offboarding',
                desc: 'At engagement closure, access tokens are revoked, reconciled working files are handed back to client custody, and tenant access is closed.',
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="purple-info-box p-5 rounded-lg bg-[var(--theme-card)] border border-[var(--theme-border)] space-y-2.5"
                >
                  <Icon className="w-5 h-5 text-[var(--theme-purple)]" aria-hidden="true" />
                  <h3 className="text-base font-medium font-heading text-[var(--theme-text)]">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[var(--theme-text-secondary)] font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-lg bg-[var(--theme-card)] border border-[var(--theme-border)] flex items-start gap-3 text-xs text-[var(--theme-text-muted)]">
            <Info className="w-4 h-4 text-[var(--theme-purple)] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="text-[var(--theme-text)]">General information only:</strong> Controls described above outline Peritus internal operational practices and are scoped contractually per client statement of work. {SITE_CONFIG.complianceDisclaimer}
            </p>
          </div>

          <div className="pt-2">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--theme-cta-text)] bg-[var(--theme-cta-bg)] hover:bg-[var(--theme-cta-hover)] rounded-md transition-colors"
            >
              <span>Request Security &amp; NDA Scoping</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
