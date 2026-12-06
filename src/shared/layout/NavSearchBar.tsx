import React, { useState, useEffect, useRef, useMemo, useId } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { searchSiteEntries, type SearchEntry, type SearchGroup } from '../data/siteSearchData';

interface NavSearchBarProps {
  variant?: 'desktop' | 'mobile';
  onResultSelect?: () => void;
}

const GROUP_ORDER: SearchGroup[] = ['Page', 'Service', 'FAQ', 'Glossary'];

function renderHighlightedText(text: string, query: string): React.ReactNode {
  const clean = query.trim();
  if (!clean) return text;
  const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);
  if (parts.length === 1) return text;

  return parts.map((part, idx) =>
    part.toLowerCase() === clean.toLowerCase() ? (
      <mark
        key={idx}
        className="bg-[var(--theme-purple-soft)] text-[var(--theme-purple)] rounded-xs px-0.5 font-semibold"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export const NavSearchBar: React.FC<NavSearchBarProps> = ({
  variant = 'desktop',
  onResultSelect,
}) => {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const navigate = useNavigate();
  const location = useLocation();

  // 150ms debounced instant search suggestions
  useEffect(() => {
    if (!query.trim()) {
      setDebouncedQuery('');
      return;
    }
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [query]);

  const flatResults = useMemo(() => searchSiteEntries(debouncedQuery), [debouncedQuery]);

  const groupedResults = useMemo(() => {
    const groups: Array<{ group: SearchGroup; items: Array<{ entry: SearchEntry; flatIdx: number }> }> = [];
    let counter = 0;

    for (const groupName of GROUP_ORDER) {
      const matched = flatResults.filter((item) => item.category === groupName);
      if (matched.length > 0) {
        groups.push({
          group: groupName,
          items: matched.map((entry) => ({ entry, flatIdx: counter++ })),
        });
      }
    }
    return groups;
  }, [flatResults]);

  const orderedEntries = useMemo(
    () => groupedResults.flatMap((g) => g.items.map((i) => i.entry)),
    [groupedResults]
  );

  useEffect(() => {
    setIsOpen(false);
    setQuery('');
    setDebouncedQuery('');
  }, [location.pathname]);

  useEffect(() => {
    setActiveIndex(0);
  }, [orderedEntries.length, debouncedQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (variant !== 'desktop') return;
    const handleKeyShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyShortcut);
    return () => window.removeEventListener('keydown', handleKeyShortcut);
  }, [variant]);

  const handleSelect = (entry: SearchEntry) => {
    setIsOpen(false);
    setQuery('');
    setDebouncedQuery('');
    navigate(entry.path);
    onResultSelect?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!orderedEntries.length) {
      if (e.key === 'Escape') {
        setIsOpen(false);
        inputRef.current?.blur();
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % orderedEntries.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + orderedEntries.length) % orderedEntries.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleSelect(orderedEntries[activeIndex] || orderedEntries[0]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  const showDropdown = isOpen && debouncedQuery.trim().length > 0;
  const activeOptionId =
    showDropdown && orderedEntries[activeIndex]
      ? `${listboxId}-opt-${orderedEntries[activeIndex].id}`
      : undefined;

  return (
    <div ref={containerRef} className="relative">
      <div className="relative flex items-center">
        <Search className="w-3.5 h-3.5 text-[var(--theme-text-muted)] absolute left-3 pointer-events-none" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-controls={listboxId}
          aria-activedescendant={activeOptionId}
          aria-expanded={showDropdown}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search..."
          aria-label="Search services, FAQs, glossary, and pages"
          className={`pl-8 pr-8 py-1.5 text-xs text-[var(--theme-text)] bg-[var(--theme-input-subtle)] border border-[var(--theme-border)] rounded-md transition-all duration-200 focus:outline-none focus:bg-[var(--theme-input)] focus:border-[var(--theme-purple)] focus:ring-2 focus:ring-[var(--theme-purple-soft)] ${
            variant === 'desktop'
              ? 'w-40 xl:w-48 focus:w-52 xl:focus:w-60'
              : 'w-full py-2.5 text-sm'
          }`}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setDebouncedQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="touch-target-mobile absolute right-2.5 text-[var(--theme-text-muted)] hover:text-[var(--theme-purple)] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {showDropdown && (
        <div
          id={listboxId}
          role="listbox"
          aria-label="Search suggestions"
          className={`mt-2 bg-[var(--theme-card)] border border-[var(--theme-border)] border-t-2 border-t-[var(--theme-purple)] rounded-md shadow-xl overflow-hidden z-[var(--z-dropdown)] ${
            variant === 'desktop'
              ? 'absolute right-0 top-full w-80 sm:w-96 max-h-[400px] overflow-y-auto'
              : 'relative w-full max-h-[320px] overflow-y-auto'
          }`}
        >
          {groupedResults.length > 0 ? (
            <div className="divide-y divide-[var(--theme-border-subtle)]">
              {groupedResults.map(({ group, items }) => (
                <div key={group}>
                  <div className="px-4 py-1.5 bg-[var(--theme-surface)] text-[10px] font-semibold uppercase tracking-widest text-[var(--theme-purple)] border-b border-[var(--theme-border-subtle)]">
                    {group}
                  </div>
                  {items.map(({ entry, flatIdx }) => {
                    const isSelected = flatIdx === activeIndex;
                    return (
                      <button
                        key={entry.id}
                        id={`${listboxId}-opt-${entry.id}`}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onMouseEnter={() => setActiveIndex(flatIdx)}
                        onClick={() => handleSelect(entry)}
                        className={`w-full text-left px-4 py-2.5 flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[var(--theme-purple-soft)]'
                            : 'hover:bg-[var(--theme-surface-muted)]'
                        }`}
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="text-xs sm:text-[13px] font-semibold text-[var(--theme-text)] truncate">
                            {renderHighlightedText(entry.title, debouncedQuery)}
                          </div>
                          <div className="text-[11px] text-[var(--theme-text-muted)] line-clamp-1 font-light">
                            {renderHighlightedText(entry.description, debouncedQuery)}
                          </div>
                        </div>
                        <ArrowRight
                          className={`w-3.5 h-3.5 shrink-0 mt-1 transition-colors ${
                            isSelected ? 'text-[var(--theme-purple)]' : 'text-[var(--theme-text-faint)]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center space-y-1">
              <div className="text-xs font-medium text-[var(--theme-text)]">
                No results for &ldquo;{debouncedQuery}&rdquo;
              </div>
              <div className="text-[11px] text-[var(--theme-text-muted)]">
                Try Virtual CFO, GSTR-2B, TDS, ROC, Security, Map, or Careers.
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
