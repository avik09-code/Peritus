import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export type ThemeVariant = 'light' | 'midnight';

interface ThemeContextValue {
  theme: ThemeVariant;
  isMidnight: boolean;
  setTheme: (theme: ThemeVariant) => void;
  toggleTheme: () => void;
}

const STORAGE_KEY = 'peritus-theme';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getInitialTheme(): ThemeVariant {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'midnight' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

function applyThemeToDocument(theme: ThemeVariant) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const bg = theme === 'midnight' ? '#142536' : '#FFFFFF';
  const fg = theme === 'midnight' ? '#FFFFFF' : '#142536';

  root.setAttribute('data-theme', theme);
  root.style.backgroundColor = bg;
  root.style.color = fg;
  root.style.colorScheme = theme === 'midnight' ? 'dark' : 'light';

  if (theme === 'midnight') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', bg);
  }
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeVariant>(getInitialTheme);

  useEffect(() => {
    applyThemeToDocument(theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  const setTheme = useCallback((nextTheme: ThemeVariant) => {
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'light' ? 'midnight' : 'light'));
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isMidnight: theme === 'midnight',
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
