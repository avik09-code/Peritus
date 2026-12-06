import React from 'react';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { SITE_CONFIG } from '../../shared/config/siteConfig';
import { SectionDivider } from '../../shared/ui/SectionDivider';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="space-y-0 bg-[var(--theme-bg)] text-[var(--theme-text)] font-body transition-colors duration-200">
      <section className="bg-[var(--theme-band)] text-white py-12 sm:py-14 border-b border-[var(--theme-band-border)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-indigo-200 block">
            Legal &amp; Governance
          </span>
          <h1 className="text-2xl sm:text-3xl font-medium font-heading text-white">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-light">
            Applies to {SITE_CONFIG.companyName} public website, scoping enquiries, and careers applications.
          </p>
        </div>
      </section>

      <SectionDivider />

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Editable Template Marker */}
          <div className="p-4 rounded-lg bg-[var(--theme-purple-soft)] border border-[var(--theme-purple-border)] flex items-start gap-3 text-xs text-[var(--theme-text-secondary)]">
            <Info className="w-4 h-4 text-[var(--theme-purple)] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="text-[var(--theme-text)]">Draft Policy for Legal Review:</strong> This website privacy notice has been drafted as an editable template and should be reviewed by a qualified legal professional with your firm&apos;s designated grievance officer contact details and retention schedule under India&apos;s Digital Personal Data Protection Act, 2023 (DPDPA).
            </p>
          </div>

          <div className="space-y-6 text-sm text-[var(--theme-text-secondary)] font-light leading-relaxed">
            <article className="space-y-2">
              <h2 className="text-lg font-medium font-heading text-[var(--theme-text)]">
                1. Information Collected via Website Forms
              </h2>
              <p>
                When you submit the Contact Consultation form or Careers Application form on the {SITE_CONFIG.companyName} website, we process only the information you voluntarily enter—such as your full name, business email address, telephone number, country, role qualifications, notice period, and enquiry context. Transactional form notifications are transmitted directly via Resend email infrastructure to our designated senior partner / hiring inbox ({SITE_CONFIG.contactEmail}).
              </p>
            </article>

            <article className="space-y-2">
              <h2 className="text-lg font-medium font-heading text-[var(--theme-text)]">
                2. AI Assistant Queries (Google Gemini API)
              </h2>
              <p>
                Questions typed into the interactive Peritus AI Assistant are transmitted over HTTPS to our backend server and forwarded to the Google Gemini API solely to generate answers about Peritus capabilities and service divisions. Please avoid sharing confidential tax IDs, bank details, or proprietary financial documents inside public website chat sessions. Conversation history for the assistant clears automatically when you close your browser tab/session.
              </p>
            </article>

            <article className="space-y-2">
              <h2 className="text-lg font-medium font-heading text-[var(--theme-text)]">
                3. Purpose of Processing &amp; Confidentiality
              </h2>
              <p>
                Enquiry details are used strictly to evaluate your accounting, Virtual CFO, process consultancy, or statutory compliance requirements and schedule scoping conversations. Candidate details are evaluated strictly for Peritus recruitment. We never sell, rent, or monetize personal data. Active client accounting data is governed by separate mutual Non-Disclosure Agreements (NDAs) and scoped Letters of Engagement detailed on our{' '}
                <Link to="/security-compliance" className="underline text-[var(--theme-purple)] font-medium">
                  Security &amp; Data Governance
                </Link>{' '}
                page.
              </p>
            </article>

            <article className="space-y-2">
              <h2 className="text-lg font-medium font-heading text-[var(--theme-text)]">
                4. Essential Browser Storage Only
              </h2>
              <p>
                This website uses only essential browser storage (<code className="text-xs px-1 py-0.5 rounded bg-[var(--theme-surface-muted)]">localStorage</code> / <code className="text-xs px-1 py-0.5 rounded bg-[var(--theme-surface-muted)]">sessionStorage</code>) to remember your Light/Midnight theme selection, your cookie notice acknowledgement, and temporary assistant conversation state during your active tab session. No behavioral analytics cookies or third-party advertising trackers run on this website.
              </p>
            </article>

            <article className="space-y-2">
              <h2 className="text-lg font-medium font-heading text-[var(--theme-text)]">
                5. Access, Correction &amp; Contact
              </h2>
              <p>
                Under applicable data protection principles including DPDPA 2023, you may request access, correction, or erasure of website enquiry or application records by emailing{' '}
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="underline font-medium text-[var(--theme-text)]">
                  {SITE_CONFIG.contactEmail}
                </a>{' '}
                or calling {SITE_CONFIG.phoneDisplay}.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};
