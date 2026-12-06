import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

interface FloatingNotificationProps {
  open: boolean;
  variant: 'success' | 'error';
  message: string;
  onClose: () => void;
  autoDismissMs?: number;
}

export const FloatingNotification: React.FC<FloatingNotificationProps> = ({
  open,
  variant,
  message,
  onClose,
  autoDismissMs = 3500,
}) => {
  useEffect(() => {
    if (!open || !autoDismissMs) return;
    const timer = window.setTimeout(onClose, autoDismissMs);
    return () => window.clearTimeout(timer);
  }, [open, autoDismissMs, onClose, message]);

  if (!open || typeof document === 'undefined') return null;

  const isSuccess = variant === 'success';

  return createPortal(
    <div
      role={isSuccess ? 'status' : 'alert'}
      aria-live={isSuccess ? 'polite' : 'assertive'}
      className={`fixed left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 bottom-[calc(env(safe-area-inset-bottom,0px)+140px)] sm:bottom-auto sm:top-20 z-[var(--z-toast)] sm:w-full max-w-md px-4 py-3 rounded-lg shadow-xl border backdrop-blur-md flex items-center justify-between gap-3 font-body text-sm font-medium transition-all page-route-enter ${
        isSuccess
          ? 'bg-emerald-700/95 dark:bg-emerald-700/95 text-white border-emerald-500/80 dark:border-emerald-500/70'
          : 'bg-red-50/95 dark:bg-[#2A151B]/95 text-red-900 dark:text-red-100 border-red-200 dark:border-red-800/70'
      }`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        {isSuccess ? (
          <CheckCircle2 className="w-4 h-4 shrink-0 text-white" aria-hidden="true" />
        ) : (
          <AlertCircle
            className="w-4 h-4 shrink-0 text-red-600 dark:text-red-400"
            aria-hidden="true"
          />
        )}
        <span className="leading-snug">{message}</span>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className={`touch-target-mobile p-1.5 rounded transition-colors shrink-0 cursor-pointer ${
          isSuccess
            ? 'hover:bg-white/15 text-white/90 hover:text-white'
            : 'hover:bg-red-900/10 dark:hover:bg-white/10 text-red-700 dark:text-red-200'
        }`}
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>,
    document.body
  );
};
