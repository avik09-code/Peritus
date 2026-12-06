import React from 'react';
import { Award, Calendar, Globe2, ShieldCheck, Users } from 'lucide-react';
import { SITE_CONFIG } from '../../../shared/config/siteConfig';
import { CountUpNumber } from '../../../shared/ui/CountUpNumber';
import { ScrollReveal } from '../../../shared/ui/ScrollReveal';

export const TrustStrip: React.FC = () => {
  return (
    <section
      aria-label="Firm Credibility Highlights"
      className="bg-[var(--theme-surface)] border-y border-[var(--theme-border)] py-5 sm:py-6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-0 lg:divide-x lg:divide-[var(--theme-border)]">
          {/* 1. ICAI-qualified Chartered Accountants */}
          <ScrollReveal
            direction="up"
            delay={0}
            distance={12}
            duration={0.5}
            className="group flex items-center gap-3 lg:px-4 first:lg:pl-0"
          >
            <div className="w-8 h-8 rounded-md bg-[var(--theme-card)] border border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)] group-hover:bg-[var(--theme-purple-soft)] flex items-center justify-center shrink-0 text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
              <Award className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            </div>
            <span className="text-xs font-medium text-[var(--theme-text)] leading-snug">
              ICAI-qualified Chartered Accountants
            </span>
          </ScrollReveal>

          {/* 2. Serving clients across 5 countries */}
          <ScrollReveal
            direction="up"
            delay={0.05}
            distance={12}
            duration={0.5}
            className="group flex items-center gap-3 lg:px-4"
          >
            <div className="w-8 h-8 rounded-md bg-[var(--theme-card)] border border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)] group-hover:bg-[var(--theme-purple-soft)] flex items-center justify-center shrink-0 text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
              <Globe2 className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            </div>
            <span className="text-xs font-medium text-[var(--theme-text)] leading-snug">
              Serving clients across{' '}
              <strong className="font-semibold">
                <CountUpNumber start={1} end={SITE_CONFIG.countriesServed} duration={950} />
              </strong>{' '}
              countries
            </span>
          </ScrollReveal>

          {/* 3. Remote-first, pan-India team */}
          <ScrollReveal
            direction="up"
            delay={0.1}
            distance={12}
            duration={0.5}
            className="group flex items-center gap-3 lg:px-4"
          >
            <div className="w-8 h-8 rounded-md bg-[var(--theme-card)] border border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)] group-hover:bg-[var(--theme-purple-soft)] flex items-center justify-center shrink-0 text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
              <Users className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            </div>
            <span className="text-xs font-medium text-[var(--theme-text)] leading-snug">
              Remote-first, pan-India team
            </span>
          </ScrollReveal>

          {/* 4. NDA-protected engagements */}
          <ScrollReveal
            direction="up"
            delay={0.15}
            distance={12}
            duration={0.5}
            className="group flex items-center gap-3 lg:px-4"
          >
            <div className="w-8 h-8 rounded-md bg-[var(--theme-card)] border border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)] group-hover:bg-[var(--theme-purple-soft)] flex items-center justify-center shrink-0 text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
              <ShieldCheck className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            </div>
            <span className="text-xs font-medium text-[var(--theme-text)] leading-snug">
              NDA-protected engagements
            </span>
          </ScrollReveal>

          {/* 5. Since 2014 */}
          <ScrollReveal
            direction="up"
            delay={0.2}
            distance={12}
            duration={0.5}
            className="group flex items-center gap-3 lg:px-4 sm:col-span-2 lg:col-span-1"
          >
            <div className="w-8 h-8 rounded-md bg-[var(--theme-card)] border border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)] group-hover:bg-[var(--theme-purple-soft)] flex items-center justify-center shrink-0 text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
              <Calendar className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            </div>
            <span className="text-xs font-medium text-[var(--theme-text)] leading-snug">
              Since{' '}
              <strong className="font-semibold">
                <CountUpNumber end={SITE_CONFIG.foundingYear} isYear />
              </strong>
            </span>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
