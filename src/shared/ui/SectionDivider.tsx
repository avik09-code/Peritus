import React from 'react';

interface SectionDividerProps {
  className?: string;
  active?: boolean;
  variant?: 'band' | 'inset';
}

/**
 * Subtle hairline section divider that illuminates with the signature purple
 * border/glow color when hovered or active.
 */
export const SectionDivider: React.FC<SectionDividerProps> = ({
  className = '',
  active = false,
  variant = 'band',
}) => {
  const containerClass =
    variant === 'band'
      ? `bg-[var(--theme-bg)] py-2 sm:py-3 ${className}`
      : `py-1 ${className}`;

  return (
    <div className={containerClass} aria-hidden="true">
      <div className={variant === 'band' ? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' : 'w-full'}>
        <div
          className={`group relative h-[9px] flex items-center cursor-default`}
        >
          <div
            className={`h-px w-full transition-colors duration-250 ${
              active
                ? 'bg-[var(--theme-purple-border)]'
                : 'bg-[var(--theme-border)] group-hover:bg-[var(--theme-purple-border)]'
            }`}
          />
          <div
            className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[var(--theme-purple)] to-transparent transition-all duration-300 origin-center ${
              active
                ? 'opacity-90 scale-x-100'
                : 'opacity-0 scale-x-50 group-hover:opacity-90 group-hover:scale-x-100'
            }`}
          />
        </div>
      </div>
    </div>
  );
};
