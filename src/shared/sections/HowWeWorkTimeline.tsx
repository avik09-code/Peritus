import React, { useEffect, useRef, useState } from 'react';
import { HOW_WE_WORK_STEPS } from '../config/siteConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlossaryText } from '../ui/GlossaryText';

interface HowWeWorkTimelineProps {
  className?: string;
}

const TIMELINE_FILL_DURATION_MS = 3800;

export const HowWeWorkTimeline: React.FC<HowWeWorkTimelineProps> = ({ className = '' }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [fillProgress, setFillProgress] = useState<number>(prefersReducedMotion ? 1 : 0);
  const [stepsRevealed, setStepsRevealed] = useState<boolean>(prefersReducedMotion);
  const hasStartedRef = useRef<boolean>(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      hasStartedRef.current = true;
      setFillProgress(1);
      setStepsRevealed(true);
      return;
    }

    const node = sectionRef.current;
    if (!node) return;

    let rafId = 0;

    const startConstantFill = () => {
      if (hasStartedRef.current) return;
      hasStartedRef.current = true;
      setStepsRevealed(true);

      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const linearProgress = Math.min(1, elapsed / TIMELINE_FILL_DURATION_MS);
        setFillProgress(linearProgress);

        if (linearProgress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setFillProgress(1);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === 'undefined') {
      startConstantFill();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startConstantFill();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="how-we-work-timeline-heading"
      className={`py-16 sm:py-20 bg-[var(--theme-surface)] border-y border-[var(--theme-border)] ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <ScrollReveal
          direction="up"
          variant="appear"
          distance={14}
          duration={0.55}
          className="group flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] pb-6 transition-colors duration-250"
        >
          <div>
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block mb-1">
              Operating Cadence
            </span>
            <h2
              id="how-we-work-timeline-heading"
              className="text-2xl sm:text-3xl font-medium font-heading text-[var(--theme-text)]"
            >
              Engagement Timeline
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] max-w-md font-light">
            From confidential diagnostic to predictable monthly closes and quarterly executive reviews.
          </p>
        </ScrollReveal>

        <div className="relative">
          {/* Desktop Horizontal Connecting Line centered cleanly across circles 01..04 (below the cadence labels) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[50px] left-[22px] right-[calc(25%-40px)] h-[2px] bg-[var(--theme-border)] rounded-full overflow-hidden"
          >
            <div
              className="w-full h-full bg-[#2563EB] dark:bg-[#60A5FA] origin-left"
              style={{
                transform: `scaleX(${fillProgress})`,
              }}
            />
          </div>

          {/* Mobile Vertical Connecting Line (below md) */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-5 bottom-5 left-[19px] w-[2px] bg-[var(--theme-border)] rounded-full overflow-hidden"
          >
            <div
              className="w-full h-full bg-[#2563EB] dark:bg-[#60A5FA] origin-top"
              style={{
                transform: `scaleY(${fillProgress})`,
              }}
            />
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6 relative z-10">
            {HOW_WE_WORK_STEPS.map((step, idx) => {
              const stepTrigger = idx === 0 ? 0 : idx / (HOW_WE_WORK_STEPS.length - 1);
              const isStepReached = prefersReducedMotion || fillProgress >= stepTrigger - 0.04;
              const isShown = prefersReducedMotion || stepsRevealed;

              return (
                <li
                  key={step.number}
                  className="relative pl-14 md:pl-0 flex flex-col"
                  style={
                    prefersReducedMotion
                      ? undefined
                      : {
                          opacity: isShown ? 1 : 0,
                          transform: isShown ? 'translate3d(0, 0, 0)' : 'translate3d(0, 16px, 0)',
                          transition: `opacity 520ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 100}ms, transform 520ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 100}ms`,
                        }
                  }
                >
                  {/* Step Cadence Label placed ABOVE the line & circle */}
                  <div className="mb-1.5 md:mb-2 min-h-[20px] flex items-center">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-wider transition-colors duration-300 ${
                        isStepReached
                          ? 'text-[#2563EB] dark:text-[#60A5FA]'
                          : 'text-[var(--theme-text-muted)]'
                      }`}
                    >
                      {step.cadence}
                    </span>
                  </div>

                  {/* Step Number Circle on the Connecting Line */}
                  <div className="mb-4 flex items-center">
                    <div
                      className={`absolute left-0 top-0 md:static w-10 h-10 md:w-11 md:h-11 rounded-full border-2 flex items-center justify-center text-xs font-bold tabular-nums transition-colors duration-300 ${
                        isStepReached
                          ? 'bg-[var(--theme-band)] text-white border-[#2563EB] dark:border-[#60A5FA] shadow-xs'
                          : 'bg-[var(--theme-card)] text-[var(--theme-text)] border-[var(--theme-border-input)]'
                      }`}
                    >
                      {step.number}
                    </div>
                  </div>

                  {/* Step Content Rectangular Box */}
                  <div
                    className={`purple-info-box group flex-1 p-5 bg-[var(--theme-card)] border rounded-lg flex flex-col justify-between space-y-3 shadow-xs hover:-translate-y-0.5 hover:bg-[var(--theme-purple-soft)] transition-all duration-200 ${
                      isStepReached
                        ? 'border-[var(--theme-purple-border)]'
                        : 'border-[var(--theme-border)]'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <h3 className="text-base sm:text-lg font-medium font-heading text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] leading-snug transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light leading-relaxed">
                        <GlossaryText text={step.description} />
                      </p>
                    </div>
                    <div className="pt-2.5 border-t border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] text-[11px] font-medium text-[var(--theme-text-muted)] transition-colors">
                      <span className="text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] font-semibold transition-colors">
                        Output:
                      </span>{' '}
                      {step.deliverable}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
