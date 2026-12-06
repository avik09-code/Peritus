import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { ScrollReveal } from '../../../shared/ui/ScrollReveal';

interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  sector: string;
}

const AUTO_ADVANCE_MS = 5000;

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: '01',
    quote:
      'Peritus brought institutional discipline to our multi-currency inventory reconciliations across Mumbai and Antwerp. Month-end books that once took three weeks now close reliably by the fifth business day.',
    author: 'Rajesh Mehta',
    role: 'Managing Director · Global Diamond Trading House',
    sector: 'Diamond & Jewellery · India & Belgium',
  },
  {
    id: '02',
    quote:
      'Their Chartered Accountant and MBA leadership team integrates like an internal finance office. From NAV reporting precision to strict NDA vault segregation, every audit cycle has been seamless.',
    author: 'Ananya Kapoor',
    role: 'Principal · Multi-Family Wealth Advisory',
    sector: 'Wealth Management · UAE & Singapore',
  },
  {
    id: '03',
    quote:
      'Introducing 13-week rolling cash forecasting transformed how we manage cross-border aircraft lease commitments and operating reserves. We now evaluate fleet decisions with complete forward visibility.',
    author: 'Vikramaditya Nair',
    role: 'Chief Operating Officer · Private Aviation Group',
    sector: 'Aviation · India & United Kingdom',
  },
  {
    id: '04',
    quote:
      'Scaling across twelve retail clinics meant payroll, GST compliance, and store-level unit economics were falling behind. Peritus codified our SOPs and gave our leadership a single weekly P&L dashboard.',
    author: 'Meera Deshmukh',
    role: 'Founder & CEO · Multi-City Pet Care Chain',
    sector: 'Pet Care & Retail · India',
  },
  {
    id: '05',
    quote:
      'Pooja and Nidhi remain personally involved in quarterly statutory reviews and ERP governance. Having senior partners accessible without full-time CFO overhead has been decisive for our expansion.',
    author: 'Sandeep Kulkarni',
    role: 'Director of Finance · Specialty Chemical Exports',
    sector: 'Manufacturing · Gujarat',
  },
];

export const TestimonialsCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const elapsedRef = useRef(0);
  const touchStartXRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const total = TESTIMONIALS.length;
  const activeItem = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setDirection(-1);
    elapsedRef.current = 0;
    setProgress(0);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    elapsedRef.current = 0;
    setProgress(0);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) {
      elapsedRef.current = 0;
      setProgress(0);
      return;
    }
    setDirection(idx > activeIndex ? 1 : -1);
    elapsedRef.current = 0;
    setProgress(0);
    setActiveIndex(idx);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'Home') {
      e.preventDefault();
      handleSelect(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      handleSelect(total - 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) >= 42) {
      if (delta > 0) {
        handlePrev();
      } else {
        handleNext();
      }
    }
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      setProgress(1);
      return;
    }
    if (isPaused) {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;
      elapsedRef.current += delta;

      if (elapsedRef.current >= AUTO_ADVANCE_MS) {
        elapsedRef.current = 0;
        setProgress(0);
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % total);
        return;
      }

      setProgress(Math.min(1, elapsedRef.current / AUTO_ADVANCE_MS));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeIndex, prefersReducedMotion, total, isPaused]);

  return (
    <section
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client Testimonials"
      className="py-16 sm:py-20 bg-[var(--theme-surface)] border-y border-[var(--theme-border)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] focus-visible:ring-inset"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <ScrollReveal
          direction="up"
          variant="appear"
          distance={16}
          duration={0.55}
          className="group flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] pb-6 transition-colors duration-250"
        >
          <div>
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block mb-1">
              Client Perspectives
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium font-heading text-[var(--theme-text)]">
              Testimonials
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="text-xs font-semibold tracking-widest text-[var(--theme-text-muted)] tabular-nums mr-1">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="touch-target-mobile w-10 h-10 rounded-md border border-[var(--theme-border)] bg-[var(--theme-card)] hover:bg-[var(--theme-purple-soft)] hover:border-[var(--theme-purple-border)] text-[var(--theme-text)] hover:text-[var(--theme-purple)] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="touch-target-mobile w-10 h-10 rounded-md border border-[var(--theme-border)] bg-[var(--theme-card)] hover:bg-[var(--theme-purple-soft)] hover:border-[var(--theme-purple-border)] text-[var(--theme-text)] hover:text-[var(--theme-purple)] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" variant="appear" delay={0.08} distance={16} duration={0.55}>
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="purple-info-box bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl p-6 sm:p-10 lg:p-12 shadow-xs relative overflow-hidden"
          >
            <div aria-live="polite" aria-atomic="true">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeItem.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: direction * 20 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: direction * -20 }
                  }
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-8"
                >
                  <div className="w-10 h-10 rounded-md bg-[var(--theme-purple-soft)] border border-[var(--theme-purple-border)] flex items-center justify-center text-[var(--theme-purple)] shrink-0">
                    <Quote className="w-4 h-4" aria-hidden="true" />
                  </div>

                  <blockquote className="text-lg sm:text-xl lg:text-2xl font-normal font-heading text-[var(--theme-text)] leading-relaxed max-w-4xl">
                    &ldquo;{activeItem.quote}&rdquo;
                  </blockquote>

                  <div className="pt-6 border-t border-[var(--theme-border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-sm sm:text-base font-semibold text-[var(--theme-text)]">
                        {activeItem.author}
                      </div>
                      <div className="text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light mt-0.5">
                        {activeItem.role}
                      </div>
                    </div>

                    <div className="text-xs font-medium uppercase tracking-wider text-[var(--theme-text-muted)]">
                      {activeItem.sector}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Below Constant-Rate 5s Progress Bars with larger mobile tap hit area */}
            <div className="mt-8 pt-5 border-t border-[var(--theme-border-subtle)] flex items-center gap-2.5">
              {TESTIMONIALS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    aria-label={`View testimonial ${idx + 1} from ${item.author}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`touch-target-mobile relative h-2 rounded-xs overflow-hidden bg-[var(--theme-border)] transition-all duration-300 cursor-pointer ${
                      isActive ? 'w-20 sm:w-28' : 'w-8 sm:w-10 hover:bg-[var(--theme-purple-border)]'
                    }`}
                  >
                    {isActive && (
                      <span
                        className="absolute inset-0 bg-[#2563EB] dark:bg-[#60A5FA] rounded-xs origin-left"
                        style={{ transform: `scaleX(${progress})` }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
