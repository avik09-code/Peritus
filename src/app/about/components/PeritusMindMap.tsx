import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  Building2,
  TrendingUp,
  Home,
  Globe2,
  ShieldCheck,
  Award,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { MEDIA } from '../../../assets/media';
import { SITE_CONFIG } from '../../../shared/config/siteConfig';
import { SkeletonImage } from '../../../shared/ui/SkeletonImage';
import { ScrollReveal } from '../../../shared/ui/ScrollReveal';
import { usePrefersReducedMotion } from '../../../shared/hooks/usePrefersReducedMotion';

interface MindMapNode {
  id: string;
  badge: string;
  title: string;
  summary: string;
  points: string[];
  icon: React.ComponentType<{ className?: string }>;
  side: 'left' | 'right';
  link?: { label: string; path: string };
  image: string;
  imageCaption: string;
}

const MIND_MAP_NODES: MindMapNode[] = [
  {
    id: '01',
    badge: '2014 · Foundation',
    title: 'Embedded Financial Partner',
    summary: 'Built to act as hands-on financial advisors embedded directly inside scaling enterprises.',
    points: [
      'Eliminated monthly closing bottlenecks',
      'Senior leadership active in every account',
    ],
    icon: Building2,
    side: 'left',
    link: { label: 'Explore Services', path: '/services' },
    image: MEDIA.foundation2014,
    imageCaption: 'Founding Boardroom & Strategic Ledgers',
  },
  {
    id: '02',
    badge: 'Fractional CFO',
    title: 'Virtual CFO & Strategic MIS',
    summary: 'Executive CFO forecasting, cash flow visibility, and audit finalization without full-time overhead.',
    points: [
      '13-week rolling cash & liquidity forecasts',
      'Custom KPI dashboards & auditor liaison',
    ],
    icon: TrendingUp,
    side: 'right',
    link: { label: 'CFO Services', path: '/services/accounting-cfo' },
    image: MEDIA.cfoAnalytics,
    imageCaption: 'Fractional CFO MIS & Cash-Flow Modeling',
  },
  {
    id: '03',
    badge: '2019 · Remote First',
    title: 'Distributed National Talent',
    summary: '100% remote-first since 2019—hiring top Chartered Accountants and MBAs nationwide.',
    points: [
      'Pan-India recruitment without relocation barriers',
      'Seamless multi-time-zone 24/7 continuity',
    ],
    icon: Home,
    side: 'left',
    link: { label: 'Remote Culture', path: '/life-at-peritus' },
    image: MEDIA.wfhNetwork,
    imageCaption: 'Autonomous Remote CA & MBA Practice',
  },
  {
    id: '04',
    badge: 'Global Footprint',
    title: `Trusted Across ${SITE_CONFIG.countriesServed} Countries`,
    summary: 'Multi-currency accounting across Diamond & Jewellery, Aviation, Wealth Management, and Pet Care.',
    points: [
      'High-value inventory & multi-portfolio NAV tracking',
      'Cross-border compliance & unit economics',
    ],
    icon: Globe2,
    side: 'right',
    link: { label: 'Practice Areas', path: '/services' },
    image: MEDIA.globalSectors,
    imageCaption: 'Global Sectors & Cross-Border Ledgers',
  },
  {
    id: '05',
    badge: 'Enterprise Security',
    title: 'Multi-Tenant Data Isolation',
    summary: 'Four-layer security protocol protecting every ledger, payroll run, and financial portal.',
    points: [
      'Dedicated encrypted VPNs & hardware MFA',
      'Strict tenant segregation with continuous monitoring',
    ],
    icon: ShieldCheck,
    side: 'left',
    link: { label: 'Security & Governance', path: '/security-compliance' },
    image: MEDIA.securityVault,
    imageCaption: 'Encrypted Infrastructure',
  },
  {
    id: '06',
    badge: 'Senior Stewardship',
    title: `${SITE_CONFIG.combinedExperienceYears}+ Years Leadership Rigor`,
    summary: 'Every engagement steered by Nidhi Menon (MBA Finance) and Pooja Singhvi (Practising CA, MBA).',
    points: [
      'Direct founder oversight across domestic & global mandates',
      'Tailored financial controls for rapid growth',
    ],
    icon: Award,
    side: 'right',
    link: { label: 'Schedule Call', path: '/contact' },
    image: MEDIA.stewardshipExec,
    imageCaption: 'Senior Executive Consultation',
  },
];

export const PeritusMindMap: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const squareTopPercent = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const squareRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  const nodes = MIND_MAP_NODES;

  return (
    <section
      ref={containerRef}
      className="py-16 sm:py-20 bg-[var(--theme-bg)] text-[var(--theme-text)] relative overflow-hidden border-y border-[var(--theme-border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal
          direction="up"
          variant="appear"
          distance={14}
          duration={0.55}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-2 pb-5 border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] transition-colors duration-250"
        >
          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block">
            Practice Roadmap
          </span>
          <h2 className="text-fluid-h2 font-medium font-heading text-[var(--theme-text)]">
            Strategic Journey &amp; Architecture
          </h2>
        </ScrollReveal>

        <div className="relative pt-4 pb-4">
          {/* Vertical Center Spine Track & Downward-Moving Scroll Square */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-[var(--theme-border)] left-6 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? { scaleY: 1, transformOrigin: 'top' }
                  : { scaleY: scrollYProgress, transformOrigin: 'top' }
              }
              className="w-full h-full bg-gradient-to-b from-[#1E3A8A] via-[var(--theme-purple)] to-[#7E22CE]"
            />

            {!prefersReducedMotion && (
              <motion.div
                style={{
                  top: squareTopPercent,
                  rotate: squareRotate,
                }}
                className="absolute -left-[11px] w-6 h-6 bg-gradient-to-br from-[#1E3A8A] to-[#6D28D9] border-2 border-[var(--theme-bg)] rounded-xs shadow-lg flex items-center justify-center -translate-y-1/2 z-30"
              >
                <div className="w-1.5 h-1.5 bg-white rounded-xs" />
              </motion.div>
            )}
          </div>

          <div className="space-y-12 sm:space-y-16 relative z-10">
            {nodes.map((node) => {
              const isLeft = node.side === 'left';
              const Icon = node.icon;

              const textCard = (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, x: isLeft ? -16 : 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="purple-info-box group bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:bg-[var(--theme-purple-soft)] rounded-lg p-6 shadow-xs transition-all duration-200"
                >
                  <div className="flex items-center justify-between gap-4 mb-3 pb-2.5 border-b border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                    <div className="inline-flex items-center gap-2">
                      <div className="w-7 h-7 rounded bg-[var(--theme-band)] border border-[var(--theme-band-border)] group-hover:border-[var(--theme-purple-border)] text-white flex items-center justify-center shrink-0 transition-colors">
                        <Icon className="w-3.5 h-3.5 text-slate-200 group-hover:text-indigo-200 transition-colors" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-muted)] group-hover:text-[var(--theme-purple)] transition-colors">
                        {node.badge}
                      </span>
                    </div>
                    <span className="text-base font-bold font-body tracking-tight text-[var(--theme-text-faint)] group-hover:text-[var(--theme-purple)] tabular-nums transition-colors">
                      {node.id}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-medium font-heading text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] mb-2 leading-snug transition-colors">
                    {node.title}
                  </h3>

                  <p className="text-sm text-[var(--theme-text-secondary)] font-light leading-relaxed mb-3">
                    {node.summary}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                    {node.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2 text-xs text-[var(--theme-text-secondary)]">
                        <span className="w-1 h-1 rounded-full bg-[var(--theme-purple)] shrink-0 mt-1.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>

                  {node.link && (
                    <div className="mt-4 pt-2">
                      <Link
                        to={node.link.path}
                        className="group/link inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--theme-text)] hover:text-[var(--theme-purple)] transition-colors"
                      >
                        <span>{node.link.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </motion.div>
              );

              const imageCard = (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, x: isLeft ? 16 : -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="purple-info-box relative rounded-lg overflow-hidden border border-[var(--theme-border)] shadow-sm bg-slate-900 group"
                >
                  <div className="relative h-56 sm:h-64 lg:h-72 w-full overflow-hidden">
                    <SkeletonImage
                      src={node.image}
                      alt={node.imageCaption}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#142536]/75 via-[#142536]/20 to-transparent pointer-events-none" />
                  </div>
                </motion.div>
              );

              return (
                <div
                  key={node.id}
                  className="relative flex flex-col md:flex-row items-center gap-6 md:gap-0"
                >
                  <div
                    className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[var(--theme-bg)] border-2 border-[var(--theme-purple)] items-center justify-center z-20"
                    aria-hidden="true"
                  >
                    <div className="w-1 h-1 rounded-full bg-[var(--theme-purple)]" />
                  </div>

                  <div className={`w-full pl-14 md:pl-0 md:w-1/2 md:pr-10 lg:pr-14 ${isLeft ? 'order-1 md:order-1' : 'order-2 md:order-1'}`}>
                    {isLeft ? textCard : imageCard}
                  </div>

                  <div className={`w-full pl-14 md:pl-0 md:w-1/2 md:pl-10 lg:pl-14 ${isLeft ? 'order-2 md:order-2' : 'order-1 md:order-2'}`}>
                    {isLeft ? imageCard : textCard}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
