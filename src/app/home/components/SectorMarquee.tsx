import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { SECTORS_LIST } from '../../../shared/config/siteConfig';
import { usePrefersReducedMotion } from '../../../shared/hooks/usePrefersReducedMotion';

export const SectorMarquee: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);

  if (prefersReducedMotion) {
    return (
      <div
        aria-label="Sectors served"
        className="border-y border-[var(--theme-border)] bg-[var(--theme-surface)] py-3.5 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {SECTORS_LIST.map((sector, index) => (
            <React.Fragment key={sector}>
              <span className="text-xs font-medium tracking-wide text-[var(--theme-text-secondary)] whitespace-nowrap">
                {sector}
              </span>
              {index < SECTORS_LIST.length - 1 && (
                <span
                  className="text-xs text-[var(--theme-text-faint)] shrink-0"
                  aria-hidden="true"
                >
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  const isPaused = userPaused || hoverPaused;

  return (
    <div
      aria-label="Sectors served"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={() => setHoverPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setHoverPaused(false);
        }
      }}
      className="sector-marquee border-y border-[var(--theme-border)] bg-[var(--theme-surface)] py-3 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3">
        <div className="flex-1 overflow-hidden">
          <div
            data-paused={isPaused ? 'true' : 'false'}
            className="sector-marquee-track flex items-center w-max"
          >
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex items-center gap-6 pr-6 shrink-0"
              >
                {SECTORS_LIST.map((sector) => (
                  <React.Fragment key={`${dupIndex}-${sector}`}>
                    <span className="text-xs font-medium tracking-wide text-[var(--theme-text-secondary)] whitespace-nowrap">
                      {sector}
                    </span>
                    <span
                      className="text-xs text-[var(--theme-text-faint)] shrink-0"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-pressed={userPaused}
          aria-label={userPaused ? 'Resume sector marquee' : 'Pause sector marquee'}
          className="touch-target-mobile shrink-0 p-1.5 rounded border border-[var(--theme-border)] bg-[var(--theme-card)] text-[var(--theme-text-secondary)] hover:text-[var(--theme-purple)] hover:border-[var(--theme-purple-border)] transition-colors cursor-pointer"
        >
          {userPaused ? (
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
};
