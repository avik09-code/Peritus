import React, { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  GraduationCap,
  Briefcase,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { MEDIA } from '../../../assets/media';
import { SITE_CONFIG } from '../../../shared/config/siteConfig';
import { usePrefersReducedMotion } from '../../../shared/hooks/usePrefersReducedMotion';
import { SkeletonImage } from '../../../shared/ui/SkeletonImage';
import { ScrollReveal } from '../../../shared/ui/ScrollReveal';

interface TeamMemberProfile {
  id: string;
  name: string;
  initials: string;
  designation: string;
  degree: string;
  experienceLabel: string;
  credentialBadge: string;
  credentialSub: string;
  summary: string;
  highlightLabel: string;
  highlightText: string;
  highlightIcon: React.ComponentType<{ className?: string }>;
  photoUrl?: string;
}

const TEAM_MEMBERS: TeamMemberProfile[] = [
  {
    id: 'nidhi-menon',
    name: 'Nidhi Menon',
    initials: 'NM',
    designation: 'Founder & Managing Leader',
    degree: "MBA (Finance) · Master's in Advance Accounts & Taxation",
    experienceLabel: '20+ Yrs Operations & Finance',
    credentialBadge: 'MBA',
    credentialSub: '20+ Years Operations',
    summary:
      'Over two decades leading financial modeling, process transitions, and business intelligence—formerly with the in-house BPO of Rosy Blue Group.',
    highlightLabel: 'Operations & Execution:',
    highlightText:
      'Directly leads client scoping reviews, QA frameworks, and ERP integrations across active accounts.',
    highlightIcon: ShieldCheck,
    photoUrl: MEDIA.nidhiMenon,
  },
  {
    id: 'pooja-singhvi',
    name: 'Pooja Singhvi',
    initials: 'PS',
    designation: 'Chief Advisor & Consultant',
    degree: 'Practising Chartered Accountant · MBA (Finance)',
    experienceLabel: 'Audit, Assurance & Advisory',
    credentialBadge: 'Chartered Accountant',
    credentialSub: '20+ Years Practice',
    summary:
      '20+ years advising across Paper, Chemical, Diamond, Stock Broking, and Consultancy in statutory audits, budgeting, and Indian tax & MCA frameworks.',
    highlightLabel: 'Strategy, Audit & Tax:',
    highlightText:
      'Oversees statutory governance, audit readiness, and corporate tax planning.',
    highlightIcon: Briefcase,
    photoUrl: undefined,
  },
];

const MemberPortraitTile: React.FC<{ member: TeamMemberProfile; isActive?: boolean }> = ({
  member,
  isActive = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(member.photoUrl) && !imgFailed;

  if (showPhoto) {
    return (
      <div
        className={`w-full max-w-[260px] sm:max-w-[280px] aspect-square mx-auto overflow-hidden rounded-md border transition-colors duration-200 bg-[var(--theme-surface-muted)] ${
          isActive
            ? 'border-[var(--theme-purple-border)]'
            : 'border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)]'
        }`}
      >
        <SkeletonImage
          src={member.photoUrl!}
          alt={`${member.name} — ${member.designation}`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-top"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div
      aria-label={`${member.name} initials badge ${member.initials}`}
      className={`w-full max-w-[260px] sm:max-w-[280px] aspect-square mx-auto overflow-hidden rounded-md border transition-colors duration-200 bg-[var(--theme-band)] text-white flex flex-col items-center justify-center p-6 text-center select-none ${
        isActive
          ? 'border-[var(--theme-purple-border)]'
          : 'border-[var(--theme-band-border)] group-hover:border-[var(--theme-purple-border)]'
      }`}
    >
      <span className="text-5xl sm:text-6xl font-medium font-heading text-white tracking-tight">
        {member.initials}
      </span>
      <span className="text-[11px] uppercase tracking-[0.18em] text-slate-300 mt-3 font-medium">
        {member.credentialBadge}
      </span>
      <span className="text-[11px] uppercase tracking-[0.16em] text-slate-400 mt-1">
        {member.credentialSub}
      </span>
    </div>
  );
};

export const LeadershipMindMap: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const mapRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isInView = useInView(mapRef, { once: true, amount: 0.15 });
  const shouldAnimate = prefersReducedMotion || isInView;

  const toggleDetails = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-16 sm:py-20 bg-[var(--theme-surface)] border-y border-[var(--theme-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal
          direction="up"
          variant="appear"
          distance={14}
          duration={0.55}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 pb-5 border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] transition-colors duration-250"
        >
          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block mb-1">
            Executive Governance
          </span>
          <h2 className="text-2xl sm:text-3xl font-medium font-heading text-[var(--theme-text)]">
            Leadership Profiles
          </h2>
        </ScrollReveal>

        <div ref={mapRef} className="relative max-w-5xl mx-auto">
          {/* Root Node: Simple Team Label */}
          <div className="flex justify-center relative z-10">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center px-8 py-4 rounded-lg bg-[var(--theme-band)] text-white border border-[var(--theme-purple-border)] shadow-md"
            >
              <div className="text-lg sm:text-xl font-medium font-heading text-white leading-tight">
                Team
              </div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-indigo-200 font-medium mt-1">
                Senior Partners · {SITE_CONFIG.combinedExperienceYears}+ Yrs Combined
              </div>
            </motion.div>
          </div>

          {/* Desktop Mind Map Branch Connectors */}
          <div className="hidden lg:block relative h-24 w-full" aria-hidden="true">
            <svg
              viewBox="0 0 1000 96"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible block"
            >
              <motion.path
                d="M 500 0 L 500 40"
                fill="none"
                stroke="var(--theme-purple-border)"
                strokeWidth="2"
                strokeLinecap="square"
                vectorEffect="non-scaling-stroke"
                initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: shouldAnimate ? 1 : 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />

              <motion.path
                d="M 500 40 C 500 68, 241 42, 241 96"
                fill="none"
                stroke="var(--theme-border-input)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: shouldAnimate ? 1 : 0 }}
                transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              />

              <motion.path
                d="M 500 40 C 500 68, 759 42, 759 96"
                fill="none"
                stroke="var(--theme-border-input)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: shouldAnimate ? 1 : 0 }}
                transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
          </div>

          {/* Mobile / Tablet Vertical Stem */}
          <div className="lg:hidden flex justify-center h-10" aria-hidden="true">
            <div className="w-0.5 h-full bg-[var(--theme-purple-border)]" />
          </div>

          {/* Leadership Leaf Nodes with Uniform Initials Tile Fallback */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-8 relative z-10 items-start">
            {TEAM_MEMBERS.map((member, idx) => {
              const isExpanded = expandedId === member.id;
              const HighlightIcon = member.highlightIcon;

              return (
                <React.Fragment key={member.id}>
                  {idx > 0 && (
                    <div className="lg:hidden flex justify-center h-10" aria-hidden="true">
                      <div className="w-0.5 h-full bg-[var(--theme-border-input)]" />
                    </div>
                  )}

                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.55, delay: 0.25 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className={`purple-info-box group p-6 sm:p-8 bg-[var(--theme-card)] border rounded-lg shadow-xs transition-all duration-200 flex flex-col items-center text-center ${
                      isExpanded
                        ? 'border-[var(--theme-purple-border)] bg-[var(--theme-purple-soft)]'
                        : 'border-[var(--theme-border)]'
                    }`}
                  >
                    <MemberPortraitTile member={member} isActive={isExpanded} />

                    <h3 className="mt-6 text-xl sm:text-2xl font-medium font-heading text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
                      {member.name}
                    </h3>

                    <div className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--theme-purple)]">
                      {member.designation}
                    </div>

                    <div className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--theme-text-secondary)] max-w-xs">
                      <GraduationCap className="w-4 h-4 text-[var(--theme-purple)] shrink-0" aria-hidden="true" />
                      <span>{member.degree}</span>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] w-full transition-colors">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={`leader-details-${member.id}`}
                        onClick={() => toggleDetails(member.id)}
                        className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md border text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                          isExpanded
                            ? 'bg-[var(--theme-purple-soft)] border-[var(--theme-purple-border)] text-[var(--theme-purple)]'
                            : 'border-[var(--theme-border)] bg-[var(--theme-surface)] hover:bg-[var(--theme-purple-soft)] hover:border-[var(--theme-purple-border)] text-[var(--theme-text)] hover:text-[var(--theme-purple)]'
                        }`}
                      >
                        <span>Details</span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>

                      <div
                        id={`leader-details-${member.id}`}
                        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out text-left ${
                          isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="mt-4 p-4 bg-[var(--theme-surface)] rounded-md border border-[var(--theme-purple-border)] space-y-3">
                            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-purple)]">
                              {member.experienceLabel}
                            </div>

                            <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] leading-relaxed font-light">
                              {member.summary}
                            </p>

                            <div className="pt-2.5 border-t border-[var(--theme-border-subtle)] text-xs text-[var(--theme-text-muted)] flex items-start gap-2 leading-relaxed">
                              <HighlightIcon className="w-3.5 h-3.5 text-[var(--theme-purple)] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>
                                <strong className="text-[var(--theme-text)] font-medium">
                                  {member.highlightLabel}
                                </strong>{' '}
                                {member.highlightText}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
