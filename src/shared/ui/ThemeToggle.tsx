import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';

interface ThemeToggleProps {
  variant?: 'compact' | 'full';
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  variant = 'compact',
  className = '',
}) => {
  const { isMidnight, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isMidnight}
      aria-label={isMidnight ? 'Switch to Light theme' : 'Switch to Midnight dark theme'}
      title={isMidnight ? 'Switch to Light theme' : 'Switch to Midnight theme'}
      className={`inline-flex items-center justify-center gap-1.5 rounded-md border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] hover:bg-[var(--theme-surface-muted)] hover:border-[var(--theme-border-input)] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] ${
        variant === 'full' ? 'px-3.5 py-2 text-xs font-medium' : 'h-8 px-2.5 text-xs font-medium'
      } ${className}`}
    >
      {isMidnight ? (
        <>
          <Sun className="w-3.5 h-3.5 text-white shrink-0" />
          <span>Light</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-[#142536] shrink-0" />
          <span>Midnight</span>
        </>
      )}
    </button>
  );
};
