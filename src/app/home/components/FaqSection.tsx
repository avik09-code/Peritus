import React, { useMemo, useRef, useState } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import { HOME_FAQS, SITE_CONFIG } from '../../../shared/config/siteConfig';
import { ScrollReveal } from '../../../shared/ui/ScrollReveal';
import { GlossaryText } from '../../../shared/ui/GlossaryText';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(HOME_FAQS[0]?.id ?? null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const faqSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOME_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    }),
    []
  );

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLButtonElement>) => {
    const total = HOME_FAQS.length;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      buttonRefs.current[(index + 1) % total]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      buttonRefs.current[(index - 1 + total) % total]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      buttonRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      buttonRefs.current[total - 1]?.focus();
    }
  };

  return (
    <section
      id="faq-section"
      aria-labelledby="faq-section-heading"
      className="py-16 sm:py-20 bg-[var(--theme-bg)] border-y border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] transition-colors duration-300 scroll-mt-24"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <ScrollReveal
          direction="up"
          variant="appear"
          distance={16}
          duration={0.55}
          className="group space-y-2 border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] pb-6 transition-colors duration-250"
        >
          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block">
            Frequently Asked Questions
          </span>
          <h2
            id="faq-section-heading"
            className="text-2xl sm:text-3xl font-medium font-heading text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors duration-200"
          >
            Clarity on Scope, Onboarding &amp; Governance
          </h2>
          <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light">
            Practical answers about working with Peritus on Virtual CFO retainers, remote close cycles, and Indian statutory filings.
          </p>
        </ScrollReveal>

        <div className="space-y-3">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <ScrollReveal
                key={item.id}
                direction="up"
                variant="slide"
                delay={idx * 0.04}
                distance={12}
                duration={0.45}
              >
                <div
                  className={`group rounded-lg border transition-all duration-200 ${
                    isOpen
                      ? 'bg-[var(--theme-purple-soft)] border-[var(--theme-purple-border)] shadow-xs'
                      : 'bg-[var(--theme-card)] border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] hover:bg-[var(--theme-purple-soft)]'
                  }`}
                >
                  <h3>
                    <button
                      ref={(el) => {
                        buttonRefs.current[idx] = el;
                      }}
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      onKeyDown={(e) => handleKeyDown(idx, e)}
                      className="w-full py-4 sm:py-5 px-4 sm:px-5 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-purple)] rounded-lg"
                    >
                      <div className="flex items-baseline gap-3 min-w-0 pr-3">
                        <span
                          className={`text-xs font-bold font-body tabular-nums shrink-0 transition-colors duration-200 ${
                            isOpen
                              ? 'text-[var(--theme-purple)]'
                              : 'text-[var(--theme-text-faint)] group-hover:text-[var(--theme-purple)]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`text-sm sm:text-base font-medium font-heading transition-colors duration-200 ${
                            isOpen
                              ? 'text-[var(--theme-purple)]'
                              : 'text-[var(--theme-text)] group-hover:text-[var(--theme-purple)]'
                          }`}
                        >
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                          isOpen
                            ? 'rotate-180 text-[var(--theme-purple)]'
                            : 'text-[var(--theme-text-muted)] group-hover:text-[var(--theme-purple)]'
                        }`}
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="mx-4 sm:mx-5 border-t border-[var(--theme-border)]/70 pt-3.5 pb-5 text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light leading-relaxed space-y-2.5 pl-6 sm:pl-7">
                        <p><GlossaryText text={item.answer} /></p>
                        {item.hasComplianceNote && (
                          <p className="inline-flex items-start gap-1.5 text-[11px] text-[var(--theme-text-muted)] pt-1">
                            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--theme-purple)]" aria-hidden="true" />
                            <span>{SITE_CONFIG.complianceDisclaimer}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
