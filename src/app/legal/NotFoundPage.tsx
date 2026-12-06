import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Home, Phone } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[var(--theme-bg)] text-[var(--theme-text)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--theme-purple)] block">
          Error 404
        </span>
        <h1 className="text-3xl sm:text-5xl font-medium font-heading text-[var(--theme-text)]">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[var(--theme-text-secondary)] font-light max-w-xl mx-auto leading-relaxed">
          The page or practice link you requested may have moved or been updated. Navigate back to our primary sections below.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-md bg-[var(--theme-cta-bg)] text-[var(--theme-cta-text)] hover:bg-[var(--theme-cta-hover)] transition-colors"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-md border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] hover:border-[var(--theme-purple-border)] hover:text-[var(--theme-purple)] transition-colors"
          >
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Practice Divisions</span>
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-md border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] hover:border-[var(--theme-purple-border)] hover:text-[var(--theme-purple)] transition-colors"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Contact Partners</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};
