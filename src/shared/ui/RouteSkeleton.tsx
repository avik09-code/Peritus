import React from 'react';

/**
 * Destination-matched layout skeleton for initial cold-load Suspense.
 * Matches header banner + split editorial content proportions with zero blank flash.
 */
export const RouteSkeleton: React.FC = () => (
  <div
    aria-busy="true"
    aria-label="Loading page content"
    className="w-full min-h-[70vh] bg-[var(--theme-bg)]"
  >
    {/* Simulated Editorial Banner */}
    <section className="w-full bg-[var(--theme-band)] py-14 sm:py-20 border-b border-[var(--theme-band-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="h-3 w-36 rounded bg-[var(--theme-band-surface)] skeleton-shimmer" />
        <div className="h-9 sm:h-11 w-full max-w-xl rounded bg-[var(--theme-band-surface)] skeleton-shimmer" />
        <div className="h-4 w-full max-w-2xl rounded bg-[var(--theme-band-surface)] skeleton-shimmer" />
      </div>
    </section>

    {/* Simulated Body Content Grid */}
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="h-52 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 space-y-3"
          >
            <div className="h-3 w-20 rounded bg-[var(--theme-surface-muted)] skeleton-shimmer" />
            <div className="h-6 w-3/4 rounded bg-[var(--theme-surface-muted)] skeleton-shimmer" />
            <div className="h-3 w-full rounded bg-[var(--theme-surface-muted)] skeleton-shimmer" />
            <div className="h-3 w-5/6 rounded bg-[var(--theme-surface-muted)] skeleton-shimmer" />
          </div>
        ))}
      </div>
    </section>
  </div>
);
