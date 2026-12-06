import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Sparkles, X } from 'lucide-react';

const loadChatPanel = () =>
  import('./AiAssistantPanel').then((mod) => ({ default: mod.AiAssistantPanel }));

const LazyAiAssistantPanel = lazy(loadChatPanel);

export const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasLoadedPanel, setHasLoadedPanel] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);

  // Preload panel chunk & Markdown/DOMPurify libraries during browser idle
  useEffect(() => {
    const preload = () => {
      void loadChatPanel();
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(preload, { timeout: 2200 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(preload, 1600);
    return () => window.clearTimeout(timer);
  }, []);

  // Notify floating siblings (WhatsAppButton hides on mobile while sheet is open)
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('peritus:chat-state', { detail: { isOpen } }));
  }, [isOpen]);

  const handleToggle = () => {
    setHasLoadedPanel(true);
    setIsOpen((prev) => !prev);
  };

  return (
    <>
      <div
        className="fixed z-[var(--z-floating)]"
        style={{
          bottom: 'calc(env(safe-area-inset-bottom, 0px) + 16px)',
          right: 'calc(env(safe-area-inset-right, 0px) + 1rem)',
        }}
      >
        <button
          ref={launcherRef}
          type="button"
          onClick={handleToggle}
          onMouseEnter={() => void loadChatPanel()}
          onFocus={() => void loadChatPanel()}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close AI Assistant' : 'Open AI Assistant'}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer ${
            isOpen
              ? 'bg-gradient-to-br from-[#1E3A8A] to-[#6D28D9] text-white'
              : 'bg-gradient-to-br from-[#142536] via-[#2B3B78] to-[#5B21B6] text-white hover:scale-105 hover:from-[#1E3A8A] hover:to-[#7C3AED] active:scale-95'
          }`}
        >
          {isOpen ? (
            <X className="w-5 h-5 text-white" aria-hidden="true" />
          ) : (
            <Sparkles className="w-5 h-5 text-white" aria-hidden="true" />
          )}
        </button>
      </div>

      {hasLoadedPanel && (
        <Suspense
          fallback={
            isOpen ? (
              <div
                role="status"
                aria-label="Loading AI Assistant"
                className="fixed bottom-20 right-4 z-[var(--z-chat)] w-[min(400px,90vw)] h-40 rounded-xl bg-[var(--theme-card)] border border-[var(--theme-border)] shadow-2xl p-5 flex items-center justify-center text-xs text-[var(--theme-text-muted)]"
              >
                Loading assistant…
              </div>
            ) : null
          }
        >
          <LazyAiAssistantPanel
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            launcherRef={launcherRef}
          />
        </Suspense>
      )}
    </>
  );
};
