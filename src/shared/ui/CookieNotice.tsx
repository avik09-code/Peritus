import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X } from 'lucide-react';

const COOKIE_CONSENT_KEY = 'peritus-cookie-consent';
const CONSENT_VERSION = '2026-11';

interface StoredConsent {
  choice: 'accepted' | 'declined';
  timestamp: string;
  version: string;
}

function readConsentRecord(storage: Storage, expectedChoice: 'accepted' | 'declined'): StoredConsent | null {
  try {
    const raw = storage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    if (raw === expectedChoice) {
      // Legacy plain string format upgrade
      return { choice: expectedChoice, timestamp: new Date().toISOString(), version: CONSENT_VERSION };
    }
    const parsed = JSON.parse(raw) as Partial<StoredConsent>;
    if (parsed && parsed.choice === expectedChoice && parsed.version === CONSENT_VERSION) {
      return parsed as StoredConsent;
    }
    return null;
  } catch {
    return null;
  }
}

export const CookieNotice: React.FC = () => {
  const [status, setStatus] = useState<'unknown' | 'accepted' | 'declined' | 'pending'>('unknown');
  const [openedFromSettings, setOpenedFromSettings] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const acceptBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      const savedAccepted = readConsentRecord(localStorage, 'accepted');
      if (savedAccepted) {
        setStatus('accepted');
        return;
      }

      const declinedThisSession = readConsentRecord(sessionStorage, 'declined');
      setStatus(declinedThisSession ? 'declined' : 'pending');
    } catch {
      setStatus('pending');
    }
  }, []);

  useEffect(() => {
    const handleOpenSettings = () => {
      lastTriggerRef.current = document.activeElement as HTMLElement | null;
      setOpenedFromSettings(true);
      setStatus('pending');
    };

    window.addEventListener('peritus:open-cookie-settings', handleOpenSettings);
    return () => window.removeEventListener('peritus:open-cookie-settings', handleOpenSettings);
  }, []);

  useEffect(() => {
    if (status === 'pending' && openedFromSettings) {
      const id = window.requestAnimationFrame(() => {
        acceptBtnRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, [status, openedFromSettings]);

  const restoreFocusIfFromSettings = () => {
    if (openedFromSettings && lastTriggerRef.current && document.body.contains(lastTriggerRef.current)) {
      lastTriggerRef.current.focus();
    }
    setOpenedFromSettings(false);
  };

  const handleDecision = (choice: 'accepted' | 'declined') => {
    const payload: StoredConsent = {
      choice,
      timestamp: new Date().toISOString(),
      version: CONSENT_VERSION,
    };

    try {
      const serialized = JSON.stringify(payload);
      if (choice === 'accepted') {
        localStorage.setItem(COOKIE_CONSENT_KEY, serialized);
        sessionStorage.removeItem(COOKIE_CONSENT_KEY);
      } else {
        localStorage.removeItem(COOKIE_CONSENT_KEY);
        sessionStorage.setItem(COOKIE_CONSENT_KEY, serialized);
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }

    setStatus(choice);
    restoreFocusIfFromSettings();
  };

  const handleDismissSettings = () => {
    if (!openedFromSettings) return;
    try {
      const savedAccepted = readConsentRecord(localStorage, 'accepted');
      if (savedAccepted) {
        setStatus('accepted');
      } else {
        const declinedThisSession = readConsentRecord(sessionStorage, 'declined');
        setStatus(declinedThisSession ? 'declined' : 'pending');
      }
    } catch {
      setStatus('declined');
    }
    restoreFocusIfFromSettings();
  };

  useEffect(() => {
    if (status !== 'pending' || !openedFromSettings) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleDismissSettings();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  if (status !== 'pending') return null;

  return (
    <aside
      ref={dialogRef}
      role={openedFromSettings ? 'dialog' : 'region'}
      aria-modal={openedFromSettings ? false : undefined}
      aria-labelledby="cookie-notice-title"
      aria-describedby="cookie-notice-desc"
      className="fixed bottom-20 left-4 right-4 sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-sm z-[var(--z-cookie)] bg-[var(--theme-card)]/95 backdrop-blur-md border border-[var(--theme-border)] shadow-xl rounded-lg p-3.5 text-xs text-[var(--theme-text)] space-y-2.5"
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-start gap-2.5 min-w-0">
          <Cookie className="w-4 h-4 text-[var(--theme-purple)] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h2 id="cookie-notice-title" className="text-[11px] font-semibold uppercase tracking-wider text-[var(--theme-text)]">
              Storage &amp; Cookie Notice
            </h2>
            <p id="cookie-notice-desc" className="text-[11px] text-[var(--theme-text-secondary)] leading-relaxed">
              We use only essential browser storage for your Light/Midnight theme preference and this cookie notice decision. No analytics or advertising trackers run.{' '}
              <Link to="/privacy-policy" className="underline hover:text-[var(--theme-purple)] font-medium">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
        {openedFromSettings && (
          <button
            type="button"
            onClick={handleDismissSettings}
            aria-label="Close cookie settings"
            className="touch-target-mobile p-1 rounded text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleDecision('declined')}
          className="touch-target-mobile px-2.5 py-1.5 text-[11px] font-medium rounded border border-[var(--theme-border)] text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] hover:border-[var(--theme-purple-border)] transition-colors cursor-pointer"
        >
          Decline
        </button>
        <button
          ref={acceptBtnRef}
          type="button"
          onClick={() => handleDecision('accepted')}
          className="touch-target-mobile px-3 py-1.5 text-[11px] font-semibold rounded bg-[var(--theme-cta-bg)] text-[var(--theme-cta-text)] hover:bg-[var(--theme-cta-hover)] transition-colors cursor-pointer"
        >
          Accept
        </button>
      </div>
    </aside>
  );
};

