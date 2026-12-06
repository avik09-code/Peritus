import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface CountUpNumberProps {
  end: number;
  start?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  /**
   * When true (or when representing calendar years like 2014 / 2019),
   * skips numeric counting and fades in directly with the final value.
   */
  isYear?: boolean;
}

/**
 * Scroll-triggered upward counter for quantities (countries, percentages, years of experience).
 * Always places the final accessible value in the DOM for SEO and screen readers.
 * Calendar years (e.g., 2014, 2019) never count up.
 */
export const CountUpNumber: React.FC<CountUpNumberProps> = ({
  end,
  start = 0,
  duration = 1050,
  prefix = '',
  suffix = '',
  className = '',
  isYear,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const autoYearMode = isYear ?? (end >= 1900 && end <= 2100 && !suffix.includes('%'));

  // Enforce 900-1200ms range per Motion Spec Section 4.6
  const clampedDuration = Math.min(Math.max(duration, 900), 1200);

  const [displayValue, setDisplayValue] = useState<number>(
    prefersReducedMotion || autoYearMode ? end : start
  );
  const [fadedIn, setFadedIn] = useState<boolean>(prefersReducedMotion);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion) {
      setDisplayValue(end);
      setFadedIn(true);
      hasAnimatedRef.current = true;
      return;
    }

    if (autoYearMode) {
      setDisplayValue(end);
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 1.1) {
        setFadedIn(true);
        return;
      }
      if (typeof IntersectionObserver === 'undefined') {
        setFadedIn(true);
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setFadedIn(true);
              observer.disconnect();
              break;
            }
          }
        },
        { threshold: 0.05, rootMargin: '0px 0px 10% 0px' }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }

    let rafId = 0;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      setFadedIn(true);

      const startTime = performance.now();
      const range = end - start;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / clampedDuration, 1);
        // Smooth ease-out curve approximating cubic-bezier(0.16, 1, 0.3, 1)
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = Math.round(start + range * eased);
        setDisplayValue(current);

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplayValue(end);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 1.1) {
      startAnimation();
      return () => {
        if (rafId) cancelAnimationFrame(rafId);
      };
    }

    if (typeof IntersectionObserver === 'undefined') {
      setDisplayValue(end);
      setFadedIn(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px 10% 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [start, end, clampedDuration, autoYearMode, prefersReducedMotion]);

  const finalText = `${prefix}${end}${suffix}`;
  const minChWidth = `${String(finalText).length}ch`;

  return (
    <span
      ref={ref}
      className={`tabular-nums inline-block transition-opacity duration-500 ${
        autoYearMode && !prefersReducedMotion ? (fadedIn ? 'opacity-100' : 'opacity-0') : 'opacity-100'
      } ${className}`}
      style={{ minWidth: minChWidth }}
    >
      <span className="sr-only">{finalText}</span>
      <span aria-hidden="true">
        {prefix}
        {displayValue}
        {suffix}
      </span>
    </span>
  );
};
