import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

export const WhatsAppButton: React.FC = () => {
  const [chatOpenOnMobile, setChatOpenOnMobile] = useState(false);

  useEffect(() => {
    const handleChatEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ isOpen?: boolean }>).detail;
      setChatOpenOnMobile(Boolean(detail?.isOpen));
    };
    window.addEventListener('peritus:chat-state', handleChatEvent);
    return () => window.removeEventListener('peritus:chat-state', handleChatEvent);
  }, []);

  return (
    <div
      className={`fixed z-[var(--z-floating)] group transition-opacity duration-200 ${
        chatOpenOnMobile ? 'max-sm:pointer-events-none max-sm:opacity-0' : 'opacity-100'
      }`}
      style={{
        bottom: 'calc(env(safe-area-inset-bottom, 0px) + 76px)',
        right: 'calc(env(safe-area-inset-right, 0px) + 1rem)',
      }}
    >
      <a
        href={SITE_CONFIG.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-12 h-12 rounded-full bg-[#15803D] hover:bg-[#166534] text-white border border-emerald-400/35 shadow-lg flex items-center justify-center transition-all duration-150 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15803D]"
      >
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-6 h-6"
          aria-hidden="true"
        >
          <path d="M16.004 3.2C8.947 3.2 3.204 8.943 3.204 16c0 2.256.589 4.458 1.708 6.4L3.1 29.013l6.782-1.778A12.74 12.74 0 0 0 16.004 28.8c7.057 0 12.8-5.743 12.8-12.8s-5.743-12.8-12.8-12.8Zm0 23.383a10.56 10.56 0 0 1-5.387-1.473l-.387-.229-4.025 1.055 1.074-3.924-.252-.401a10.553 10.553 0 0 1-1.623-5.611c0-5.845 4.755-10.6 10.6-10.6 5.845 0 10.6 4.755 10.6 10.6 0 5.845-4.755 10.6-10.6 10.6Zm5.815-7.939c-.319-.16-1.886-.931-2.178-1.037-.292-.106-.505-.16-.717.16-.213.319-.823 1.037-1.009 1.25-.186.213-.372.239-.691.08-.319-.16-1.347-.497-2.565-1.584-.948-.846-1.588-1.89-1.774-2.209-.186-.319-.02-.491.14-.651.144-.143.319-.372.478-.558.16-.186.213-.319.319-.532.106-.213.053-.399-.027-.558-.08-.16-.717-1.728-.983-2.366-.259-.622-.522-.538-.717-.548-.186-.009-.399-.011-.611-.011-.213 0-.558.08-.85.399-.292.319-1.116 1.09-1.116 2.658s1.143 3.083 1.302 3.296c.16.213 2.25 3.436 5.45 4.818.761.329 1.356.525 1.819.672.764.243 1.46.209 2.01.127.613-.092 1.886-.771 2.152-1.515.266-.744.266-1.382.186-1.515-.08-.133-.292-.213-.611-.372Z" />
        </svg>
      </a>

      {/* Hover / Keyboard Focus Tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-3 px-3 py-1.5 rounded-md bg-[var(--theme-band)] text-white border border-[var(--theme-band-border)] shadow-md text-[11px] font-medium tracking-wide whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-150"
      >
        Chat on WhatsApp
      </span>
    </div>
  );
};
