import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export type RevealVariant = 'slide' | 'fade' | 'appear';
export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
  variant?: RevealVariant;
  duration?: number;
  distance?: number;
  threshold?: number;
}

type RevealCallback = () => void;

let sharedObserver: IntersectionObserver | null = null;
const observedElements = new WeakMap<Element, RevealCallback>();

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }
  if (!sharedObserver) {
    try {
      sharedObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
              const cb = observedElements.get(entry.target);
              if (cb) {
                cb();
                observedElements.delete(entry.target);
              }
              sharedObserver?.unobserve(entry.target);
            }
          }
        },
        {
          rootMargin: '0px 0px 15% 0px',
          threshold: 0.01,
        }
      );
    } catch {
      return null;
    }
  }
  return sharedObserver;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  variant = 'slide',
  duration = 0.6,
  distance = 16,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isVisible, setIsVisible] = useState<boolean>(prefersReducedMotion);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(true);
      setIsAnimating(false);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    // Reveal immediately if already inside or above the extended viewport (fixes fast scrolls & anchor jumps)
    const rect = node.getBoundingClientRect();
    const preloadBoundary = (typeof window !== 'undefined' ? window.innerHeight : 900) * 1.15;
    if (rect.top <= preloadBoundary) {
      setIsVisible(true);
      return;
    }

    const observer = getSharedObserver();
    if (!observer) {
      setIsVisible(true);
      return;
    }

    let revealed = false;
    const triggerReveal = () => {
      if (revealed) return;
      revealed = true;
      setIsAnimating(true);
      setIsVisible(true);
    };

    observedElements.set(node, triggerReveal);
    observer.observe(node);

    // 2s safety fallback so no content ever stays permanently hidden
    const safetyTimer = window.setTimeout(() => {
      if (!revealed) {
        triggerReveal();
        observedElements.delete(node);
        observer.unobserve(node);
      }
    }, 2000);

    return () => {
      window.clearTimeout(safetyTimer);
      observedElements.delete(node);
      observer.unobserve(node);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const clampedDistance = Math.min(Math.max(distance, 0), 16);
  const getHiddenTransform = () => {
    if (variant === 'fade') {
      return 'translate3d(0, 0, 0)';
    }

    const scaleSuffix = variant === 'appear' ? ' scale(0.985)' : '';
    const effDistance = variant === 'appear' ? Math.min(clampedDistance, 12) : clampedDistance;

    switch (direction) {
      case 'up':
        return `translate3d(0, ${effDistance}px, 0)${scaleSuffix}`;
      case 'down':
        return `translate3d(0, -${effDistance}px, 0)${scaleSuffix}`;
      case 'left':
        return `translate3d(${effDistance}px, 0, 0)${scaleSuffix}`;
      case 'right':
        return `translate3d(-${effDistance}px, 0, 0)${scaleSuffix}`;
      case 'none':
      default:
        return variant === 'appear' ? 'translate3d(0, 0, 0) scale(0.985)' : 'translate3d(0, 0, 0)';
    }
  };

  const getVisibleTransform = () =>
    variant === 'appear' ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(0, 0, 0)';

  const durationMs = Math.min(Math.max(Math.round(duration * 1000), 280), 650);
  // Cap stagger per group at 6 items (5 * 60ms = 300ms max)
  const delayMs = Math.min(Math.max(Math.round(delay * 1000), 0), 300);

  return (
    <div
      ref={containerRef}
      className={className}
      onTransitionEnd={(e) => {
        if (e.target === containerRef.current) {
          setIsAnimating(false);
        }
      }}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? getVisibleTransform() : getHiddenTransform(),
        transition: `opacity ${durationMs}ms var(--ease-out, cubic-bezier(0.16, 1, 0.3, 1)) ${delayMs}ms, transform ${durationMs}ms var(--ease-out, cubic-bezier(0.16, 1, 0.3, 1)) ${delayMs}ms`,
        willChange: isAnimating ? 'opacity, transform' : 'auto',
      }}
    >
      {children}
    </div>
  );
};
