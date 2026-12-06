import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { GLOSSARY_TERMS, type GlossaryTerm } from '../data/glossaryData';

interface GlossaryTriggerProps {
  matchedText: string;
  entry: GlossaryTerm;
}

interface TooltipCoords {
  left: number;
  width: number;
  placement: 'above' | 'below';
  top?: number;
  bottom?: number;
}

const GlossaryTrigger: React.FC<GlossaryTriggerProps> = ({ matchedText, entry }) => {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<TooltipCoords | null>(null);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const tooltipId = useId();

  const updatePosition = useCallback(() => {
    const el = buttonRef.current || wrapperRef.current;
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    const width = Math.min(288, Math.max(220, window.innerWidth - 24));
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12));
    const placeBelow = rect.top < 170;

    if (placeBelow) {
      setCoords({
        left,
        width,
        placement: 'below',
        top: Math.round(rect.bottom + 8),
      });
    } else {
      setCoords({
        left,
        width,
        placement: 'above',
        bottom: Math.round(window.innerHeight - rect.top + 8),
      });
    }
  }, []);

  useEffect(() => {
    if (!open) return;

    updatePosition();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    const handleOutsidePointer = (e: MouseEvent | TouchEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleViewportChange = () => {
      setOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutsidePointer);
    document.addEventListener('touchstart', handleOutsidePointer, { passive: true });
    window.addEventListener('scroll', handleViewportChange, { passive: true, capture: true });
    window.addEventListener('resize', handleViewportChange, { passive: true });

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsidePointer);
      document.removeEventListener('touchstart', handleOutsidePointer);
      window.removeEventListener('scroll', handleViewportChange, true);
      window.removeEventListener('resize', handleViewportChange);
    };
  }, [open, updatePosition]);

  const handleOpen = () => {
    updatePosition();
    setOpen(true);
  };

  return (
    <span
      ref={wrapperRef}
      className="relative inline-block"
      onMouseEnter={handleOpen}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-describedby={open ? tooltipId : undefined}
        aria-expanded={open}
        onFocus={handleOpen}
        onBlur={() => setOpen(false)}
        onClick={(e) => {
          e.stopPropagation();
          updatePosition();
          setOpen((prev) => !prev);
        }}
        className="inline font-inherit text-inherit border-b border-dotted border-[var(--theme-purple)] hover:text-[var(--theme-purple)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-purple)] rounded-xs cursor-help transition-colors"
      >
        {matchedText}
      </button>

      {open &&
        coords &&
        typeof document !== 'undefined' &&
        createPortal(
          <span
            id={tooltipId}
            role="tooltip"
            style={{
              position: 'fixed',
              left: `${coords.left}px`,
              width: `${coords.width}px`,
              ...(coords.placement === 'below'
                ? { top: `${coords.top}px` }
                : { bottom: `${coords.bottom}px` }),
              zIndex: 9999,
            }}
            className="p-3 rounded-lg bg-[var(--theme-band)] text-white border border-[var(--theme-purple-border)] shadow-xl text-left text-[11px] leading-relaxed font-normal whitespace-normal pointer-events-none"
          >
            <span className="block font-semibold text-indigo-200 tracking-wide uppercase text-[10px] mb-1">
              {entry.term} · {entry.category}
            </span>
            <span className="block text-slate-100">{entry.definition}</span>
          </span>,
          document.body
        )}
    </span>
  );
};

interface GlossaryTextProps {
  text: string;
}

const TERM_LOOKUP: Array<{ phrase: string; entry: GlossaryTerm }> = GLOSSARY_TERMS.flatMap(
  (entry) => {
    const phrases = [entry.term, ...(entry.aliases ?? [])];
    return phrases.map((phrase) => ({ phrase, entry }));
  }
).sort((a, b) => b.phrase.length - a.phrase.length);

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const COMBINED_PATTERN = new RegExp(
  `(?<![A-Za-z0-9])(${TERM_LOOKUP.map((item) => escapeRegex(item.phrase)).join('|')})(?![A-Za-z0-9])`,
  'gi'
);

/**
 * Renders body prose with inline accessible dotted-underline tooltips
 * whenever glossary terms appear. Use strictly in body copy, never in headings or buttons.
 */
export const GlossaryText: React.FC<GlossaryTextProps> = ({ text }) => {
  const parts = useMemo(() => {
    const result: Array<
      { kind: 'text'; value: string } | { kind: 'term'; value: string; entry: GlossaryTerm }
    > = [];
    let lastIndex = 0;
    const regex = new RegExp(COMBINED_PATTERN.source, 'gi');
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        result.push({ kind: 'text', value: text.slice(lastIndex, match.index) });
      }
      const matchedStr = match[0];
      const found = TERM_LOOKUP.find(
        (item) => item.phrase.toLowerCase() === matchedStr.toLowerCase()
      );
      if (found) {
        result.push({ kind: 'term', value: matchedStr, entry: found.entry });
      } else {
        result.push({ kind: 'text', value: matchedStr });
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      result.push({ kind: 'text', value: text.slice(lastIndex) });
    }
    return result;
  }, [text]);

  return (
    <>
      {parts.map((part, idx) =>
        part.kind === 'term' ? (
          <GlossaryTrigger
            key={`${idx}-${part.entry.id}`}
            matchedText={part.value}
            entry={part.entry}
          />
        ) : (
          <React.Fragment key={idx}>{part.value}</React.Fragment>
        )
      )}
    </>
  );
};
