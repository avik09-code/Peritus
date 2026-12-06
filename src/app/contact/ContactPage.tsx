import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollReveal } from '../../shared/ui/ScrollReveal';
import { ParallaxHeroImage } from '../../shared/ui/ParallaxHeroImage';
import { SectionDivider } from '../../shared/ui/SectionDivider';
import { FloatingNotification } from '../../shared/ui/FloatingNotification';
import { SITE_CONFIG } from '../../shared/config/siteConfig';
import { MEDIA } from '../../assets/media';
import {
  FIELD_LIMITS,
  FORM_COUNTRIES,
  validatePersonName,
  validateEmailAddress,
  validatePhoneForCountry,
  validateChallengeText,
  getPhonePlaceholder,
  getPhoneHint,
  safeParseApiResponse,
} from '../../shared/utils/formValidation';
import {
  Mail,
  Phone,
  Globe2,
  Clock,
  ShieldCheck,
  Send,
  RotateCcw,
  Check,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
} from 'lucide-react';

interface ContactFormState {
  name: string;
  country: string;
  email: string;
  phone: string;
  challenge: string;
  idealSolution: string;
  honeypot?: string;
}

interface FormErrors {
  [key: string]: string;
}

const CONTACT_FIELD_IDS: Record<string, string> = {
  name: 'contact-name',
  email: 'contact-email',
  phone: 'contact-phone',
  challenge: 'contact-challenge',
};

const CONTACT_FIELD_LABELS: Record<string, string> = {
  name: 'Full Name',
  email: 'Business Email',
  phone: 'Phone',
  challenge: 'Main Challenge',
};

const initialForm: ContactFormState = {
  name: '',
  country: '',
  email: '',
  phone: '',
  challenge: '',
  idealSolution: '',
  honeypot: '',
};

export const ContactPage: React.FC = () => {
  const location = useLocation();
  const [formData, setFormData] = useState<ContactFormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitVerified, setSubmitVerified] = useState(false);
  const [submitFailure, setSubmitFailure] = useState<{
    message: string;
    unconfiguredFallback?: boolean;
  } | null>(null);
  const [notification, setNotification] = useState<{
    open: boolean;
    variant: 'success' | 'error';
    message: string;
  }>({ open: false, variant: 'success', message: '' });

  const submittingLockRef = useRef(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const serviceFocus = location.state?.serviceFocus;
    if (serviceFocus) {
      setFormData((prev) => ({
        ...prev,
        idealSolution: prev.idealSolution ? prev.idealSolution : `Inquiring specifically regarding: ${serviceFocus}`,
      }));
    }
  }, [location.state]);

  const validate = (): FormErrors => {
    const err: FormErrors = {};

    const nameRes = validatePersonName(formData.name);
    if (!nameRes.valid && nameRes.error) err.name = nameRes.error;

    const hasEmail = formData.email.trim().length > 0;
    const hasPhone = formData.phone.trim().length > 0;

    if (!hasEmail && !hasPhone) {
      err.email = 'Please provide either an email address or a phone number.';
      err.phone = 'Please provide either a phone number or an email address.';
    } else {
      if (hasEmail) {
        const emailRes = validateEmailAddress(formData.email);
        if (!emailRes.valid && emailRes.error) err.email = emailRes.error;
      }
      if (hasPhone) {
        const phoneRes = validatePhoneForCountry(formData.phone, formData.country);
        if (!phoneRes.valid && phoneRes.error) err.phone = phoneRes.error;
      }
    }

    const challengeRes = validateChallengeText(formData.challenge);
    if (!challengeRes.valid && challengeRes.error) err.challenge = challengeRes.error;

    setErrors(err);
    return err;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmitFailure(null);
    if (errors[name] || ((name === 'email' || name === 'phone' || name === 'country') && (errors.email || errors.phone))) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        if (name === 'email' || name === 'phone' || name === 'country') {
          delete copy.email;
          delete copy.phone;
        }
        return copy;
      });
    }
  };

  const handleReset = () => {
    setFormData(initialForm);
    setErrors({});
    setSubmitVerified(false);
    setSubmitFailure(null);
    setNotification((prev) => ({ ...prev, open: false }));
  };

  const submitFormPayload = async () => {
    if (submittingLockRef.current) return;
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      window.setTimeout(() => errorSummaryRef.current?.focus(), 20);
      return;
    }

    submittingLockRef.current = true;
    setIsSubmitting(true);
    setSubmitFailure(null);
    setNotification((prev) => ({ ...prev, open: false }));

    const trimmedPayload: ContactFormState = {
      name: formData.name.trim(),
      country: formData.country.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      challenge: formData.challenge.trim(),
      idealSolution: formData.idealSolution.trim(),
      honeypot: formData.honeypot,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trimmedPayload),
      });

      const parsed = await safeParseApiResponse<{
        success?: boolean;
        configured?: boolean;
        error?: string;
      }>(response);

      if (parsed.ok && parsed.data?.success === true) {
        setFormData(initialForm);
        setErrors({});
        setSubmitVerified(true);
        setNotification({
          open: true,
          variant: 'success',
          message: 'Your enquiry has been sent. Our partners will respond shortly.',
        });
        window.setTimeout(() => successHeadingRef.current?.focus(), 40);
      } else {
        const isUnconfigured = parsed.data?.configured === false;
        const msg =
          parsed.data?.error ||
          'Unable to send your enquiry at this time. Your entered details have been preserved—please retry.';
        setSubmitFailure({
          message: msg,
          unconfiguredFallback: isUnconfigured,
        });
        setNotification({
          open: true,
          variant: 'error',
          message: 'Unable to send your enquiry at this time. Please try again.',
        });
      }
    } catch {
      setSubmitFailure({
        message: 'Network error while submitting your enquiry. Your details are still filled below—please retry.',
      });
      setNotification({
        open: true,
        variant: 'error',
        message: 'Unable to send your enquiry at this time. Please try again.',
      });
    } finally {
      submittingLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitFormPayload();
  };

  const isNameValid = validatePersonName(formData.name).valid;
  const isCountryValid = formData.country.trim().length > 0;
  const hasEmailInput = formData.email.trim().length > 0;
  const hasPhoneInput = formData.phone.trim().length > 0;
  const isEmailValid = hasEmailInput && validateEmailAddress(formData.email).valid;
  const isPhoneValid = hasPhoneInput && validatePhoneForCountry(formData.phone, formData.country).valid;
  const isContactMethodValid =
    (hasEmailInput || hasPhoneInput) &&
    (!hasEmailInput || isEmailValid) &&
    (!hasPhoneInput || isPhoneValid);
  const isChallengeValid = validateChallengeText(formData.challenge).valid;
  const isIdealSolutionValid = formData.idealSolution.trim().length >= 5;

  const completedCount = [
    isNameValid,
    isCountryValid,
    isContactMethodValid,
    isChallengeValid,
    isIdealSolutionValid,
  ].filter(Boolean).length;

  const progressPercent = Math.round((completedCount / 5) * 100);

  const inputFocusClasses =
    'focus:outline-none focus:ring-1 focus:ring-[var(--theme-purple)] focus:border-[var(--theme-purple)] transition-colors';

  return (
    <div className="space-y-0 bg-[var(--theme-bg)] text-[var(--theme-text)] transition-colors duration-200">
      <FloatingNotification
        open={notification.open}
        variant={notification.variant}
        message={notification.message}
        onClose={() => setNotification((prev) => ({ ...prev, open: false }))}
      />
      {/* 1. Compact Header Banner */}
      <section className="bg-[var(--theme-band)] text-white py-12 sm:py-16 border-b border-[var(--theme-band-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <ScrollReveal direction="right" variant="slide" distance={18} duration={0.6} className="lg:col-span-7 space-y-4">
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-indigo-200 block">
                Executive Consultation
              </span>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-medium font-heading text-white leading-tight">
                Reach out to discuss how we can help you
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-xl">
                Connect directly with our senior partners to discuss accounting, Virtual CFO, or advisory needs.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[var(--theme-band-border)] max-w-md tabular-nums">
                <div>
                  <div className="text-2xl font-medium font-heading text-white">24h</div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Response</div>
                </div>
                <div>
                  <div className="text-2xl font-medium font-heading text-white">Mutual</div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">NDA Protected</div>
                </div>
                <div>
                  <div className="text-2xl font-medium font-heading text-white">Direct</div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Partner Access</div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" variant="appear" delay={0.1} distance={18} duration={0.65} className="lg:col-span-5">
              <ParallaxHeroImage
                src={MEDIA.boardroomRealLogo}
                alt="Peritus Business Solutions Executive Boardroom Consultation"
                mode="card"
                intensity="subtle"
                className="rounded-lg bg-slate-900 shadow-xl h-60 sm:h-72 border border-white/10"
                overlayClassName="bg-gradient-to-t from-[#142536]/80 via-transparent to-transparent"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 2. Main Consultation & Form Section */}
      <section className="py-16 sm:py-20 bg-[var(--theme-bg)] border-y border-[var(--theme-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Direct Inquiries */}
            <div className="lg:col-span-5 space-y-6">
              <ScrollReveal direction="right" variant="slide" distance={16} duration={0.55}>
                <span className="text-xs font-semibold tracking-wider uppercase text-[var(--theme-purple)] block mb-1.5">
                  Direct Partner Access
                </span>

                <h2 className="text-2xl sm:text-3xl font-medium font-heading text-[var(--theme-text)]">
                  Peritus Business Solutions
                </h2>

                <div className="space-y-4 pt-4">
                  <div className="purple-info-box group p-4 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:bg-[var(--theme-purple-soft)] rounded-lg space-y-1.5">
                    <div className="text-[11px] uppercase tracking-wider text-[var(--theme-text-muted)] group-hover:text-[var(--theme-purple)] font-semibold pb-1.5 border-b border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                      Partner Inbox
                    </div>
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="text-sm font-semibold text-[var(--theme-text)] hover:text-[var(--theme-purple)] flex items-center gap-2 transition-colors break-all pt-0.5"
                    >
                      <Mail className="w-4 h-4 text-[var(--theme-purple)] shrink-0" aria-hidden="true" />
                      <span>{SITE_CONFIG.contactEmail}</span>
                    </a>
                  </div>

                  <div className="purple-info-box group p-4 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:bg-[var(--theme-purple-soft)] rounded-lg space-y-1.5">
                    <div className="text-[11px] uppercase tracking-wider text-[var(--theme-text-muted)] group-hover:text-[var(--theme-purple)] font-semibold pb-1.5 border-b border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                      Direct Telephone
                    </div>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="text-sm font-semibold text-[var(--theme-text)] hover:text-[var(--theme-purple)] flex items-center gap-2 transition-colors pt-0.5"
                    >
                      <Phone className="w-4 h-4 text-[var(--theme-purple)] shrink-0" aria-hidden="true" />
                      <span>{SITE_CONFIG.phoneDisplay}</span>
                    </a>
                  </div>

                  <div className="space-y-3.5 pt-4 border-t border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] text-xs text-[var(--theme-text-secondary)] transition-colors">
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[var(--theme-purple)] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Scoping call scheduled within 24 business hours.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Globe2 className="w-4 h-4 text-[var(--theme-purple)] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Advising enterprises across {SITE_CONFIG.countriesServed} countries.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[var(--theme-purple)] shrink-0 mt-0.5" />
                      <span>Confidential under mutual non-disclosure covenants.</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Scoping Enquiry Form */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="up" variant="appear" delay={0.12} distance={16} duration={0.55}>
                <div className="purple-info-box bg-[var(--theme-surface)] p-8 sm:p-10 border border-[var(--theme-border)] rounded-lg shadow-sm">
                  <div className="border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] pb-5 mb-8 space-y-4 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-purple)] block">
                          Requirement Scoping Form
                        </span>
                        <h3 className="text-2xl font-normal font-serif text-[var(--theme-text)] mt-1">
                          Client Enquiry
                        </h3>
                      </div>
                      <span className="text-xs font-semibold text-[var(--theme-purple)] tabular-nums">
                        {completedCount} / 5 fields complete ({progressPercent}%)
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={progressPercent}
                        aria-label="Client enquiry completion progress"
                        className="w-full h-1.5 bg-[var(--theme-border)] rounded-full overflow-hidden"
                      >
                        <div
                          className="h-full bg-gradient-to-r from-[#1E3A8A] via-[var(--theme-accent)] to-[var(--theme-purple)] transition-[width] duration-300 ease-out"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[var(--theme-text-muted)]">
                        <span>1. Identity</span>
                        <span>2. Contact Details</span>
                        <span>3. Requirements</span>
                      </div>
                    </div>
                  </div>

                  {submitVerified ? (
                    <div className="py-10 text-center space-y-5">
                      <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                      </div>
                      <div className="space-y-2 max-w-md mx-auto">
                        <h4
                          ref={successHeadingRef}
                          tabIndex={-1}
                          className="text-2xl font-medium font-heading text-[var(--theme-text)] focus:outline-none"
                        >
                          Enquiry received
                        </h4>
                        <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
                          Our senior partners will review your requirements under mutual NDA and reply within 24 business hours.
                        </p>
                      </div>
                      <div>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded bg-[var(--theme-cta-bg)] text-[var(--theme-cta-text)] hover:bg-[var(--theme-cta-hover)] transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Submit another</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-6">
                      {/* Honeypot anti-spam field */}
                      <input
                        type="text"
                        name="honeypot"
                        value={formData.honeypot}
                        onChange={handleChange}
                        className="hidden"
                        tabIndex={-1}
                        autoComplete="off"
                      />

                      {Object.keys(errors).length > 0 && (
                        <div
                          ref={errorSummaryRef}
                          role="alert"
                          tabIndex={-1}
                          className="p-4 rounded-lg bg-[var(--theme-error-soft)] border border-red-300 dark:border-red-800/70 text-xs text-red-900 dark:text-red-100 space-y-2 focus:outline-none"
                        >
                          <div className="flex items-center gap-2 font-semibold">
                            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" aria-hidden="true" />
                            <span>Please review the highlighted fields before submitting:</span>
                          </div>
                          <ul className="list-disc pl-5 space-y-1">
                            {Object.entries(errors).map(([fieldKey, message]) => (
                              <li key={fieldKey}>
                                <a
                                  href={`#${CONTACT_FIELD_IDS[fieldKey] || 'contact-name'}`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById(CONTACT_FIELD_IDS[fieldKey] || 'contact-name')?.focus();
                                  }}
                                  className="underline font-medium hover:text-[var(--theme-purple)]"
                                >
                                  {CONTACT_FIELD_LABELS[fieldKey] || fieldKey}
                                </a>
                                : {message}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {submitFailure && (
                        <div
                          role="alert"
                          className="p-4 rounded-lg bg-[var(--theme-error-soft)] border border-red-300 dark:border-red-800/70 text-xs text-red-900 dark:text-red-100 space-y-3"
                        >
                          <div className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                            <p className="leading-relaxed">{submitFailure.message}</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <button
                              type="button"
                              onClick={submitFormPayload}
                              disabled={isSubmitting}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[var(--theme-cta-bg)] text-[var(--theme-cta-text)] text-xs font-semibold cursor-pointer"
                            >
                              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Retry</span>
                            </button>
                            {submitFailure.unconfiguredFallback && (
                              <a
                                href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
                                  `[Peritus Enquiry] ${formData.name.trim() || 'Prospective Client'}`
                                )}&body=${encodeURIComponent(
                                  `Name: ${formData.name}\nCountry: ${formData.country || 'N/A'}\nEmail: ${formData.email || 'N/A'}\nPhone: ${formData.phone || 'N/A'}\n\nChallenge:\n${formData.challenge}\n\nIdeal Solution:\n${formData.idealSolution}`
                                )}`}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[var(--theme-border)] bg-[var(--theme-card)] text-[var(--theme-text)] text-xs font-semibold hover:border-[var(--theme-purple-border)]"
                              >
                                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Send via Email App</span>
                              </a>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Name Field */}
                      <div className="relative">
                        <div className="flex items-center justify-between mb-1.5">
                          <label
                            htmlFor="contact-name"
                            className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)] transition-colors"
                          >
                            Full Name
                          </label>
                          {isNameValid && !errors.name && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                              <Check className="w-3.5 h-3.5" aria-hidden="true" /> Valid
                            </span>
                          )}
                        </div>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          required
                          autoComplete="name"
                          maxLength={FIELD_LIMITS.name}
                          value={formData.name}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          placeholder="Your full name"
                          className={`w-full px-4 py-3 text-sm rounded bg-[var(--theme-input)] border text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] ${inputFocusClasses} ${
                            errors.name
                              ? 'border-red-400'
                              : isNameValid
                              ? 'border-emerald-400/70 dark:border-emerald-600/70'
                              : 'border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)]'
                          }`}
                        />
                        {errors.name && (
                          <p id="contact-name-error" className="text-xs text-red-600 dark:text-red-400 mt-1">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Country Field */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label
                            htmlFor="contact-country"
                            className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)]"
                          >
                            Country
                          </label>
                          {formData.country && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                              <Check className="w-3.5 h-3.5" aria-hidden="true" /> Selected
                            </span>
                          )}
                        </div>
                        <select
                          id="contact-country"
                          name="country"
                          autoComplete="country-name"
                          value={formData.country}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 text-sm rounded bg-[var(--theme-input)] border border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)] text-[var(--theme-text)] ${inputFocusClasses}`}
                        >
                          <option value="">Select country</option>
                          {FORM_COUNTRIES.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      {/* Email & Phone (At least one required) */}
                      <div className="space-y-2">
                        <p className="text-[11px] text-[var(--theme-text-muted)]">
                          Provide at least one contact method — Business Email or Phone
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <label
                                htmlFor="contact-email"
                                className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)]"
                              >
                                Business Email
                              </label>
                              {isEmailValid && !errors.email && (
                                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                              )}
                            </div>
                            <input
                              id="contact-email"
                              type="email"
                              inputMode="email"
                              name="email"
                              autoComplete="email"
                              maxLength={FIELD_LIMITS.email}
                              value={formData.email}
                              onChange={handleChange}
                              aria-invalid={Boolean(errors.email)}
                              aria-describedby={errors.email ? 'contact-email-error' : undefined}
                              placeholder="you@company.com"
                              className={`w-full px-4 py-3 text-sm rounded bg-[var(--theme-input)] border text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] ${inputFocusClasses} ${
                                errors.email
                                  ? 'border-red-400'
                                  : isEmailValid
                                  ? 'border-emerald-400/70 dark:border-emerald-600/70'
                                  : 'border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)]'
                              }`}
                            />
                            {errors.email && (
                              <p id="contact-email-error" className="text-xs text-red-600 dark:text-red-400 mt-1">
                                {errors.email}
                              </p>
                            )}
                          </div>

                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <label
                                htmlFor="contact-phone"
                                className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)]"
                              >
                                Phone
                              </label>
                              {isPhoneValid && !errors.phone && (
                                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                              )}
                            </div>
                            <input
                              id="contact-phone"
                              type="tel"
                              inputMode="tel"
                              name="phone"
                              autoComplete="tel"
                              maxLength={FIELD_LIMITS.phone}
                              value={formData.phone}
                              onChange={handleChange}
                              aria-invalid={Boolean(errors.phone)}
                              aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                              placeholder={getPhonePlaceholder(formData.country)}
                              className={`w-full px-4 py-3 text-sm rounded bg-[var(--theme-input)] border text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] ${inputFocusClasses} ${
                                errors.phone
                                  ? 'border-red-400'
                                  : isPhoneValid
                                  ? 'border-emerald-400/70 dark:border-emerald-600/70'
                                  : 'border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)]'
                              }`}
                            />
                            {errors.phone ? (
                              <p id="contact-phone-error" className="text-xs text-red-600 dark:text-red-400 mt-1">
                                {errors.phone}
                              </p>
                            ) : formData.country ? (
                              <p className="text-[11px] text-[var(--theme-text-muted)] mt-1">{getPhoneHint(formData.country)}</p>
                            ) : null}
                          </div>
                        </div>
                      </div>

                      {/* Business Challenge */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label
                            htmlFor="contact-challenge"
                            className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)]"
                          >
                            Describe the main challenge you&apos;re currently facing
                          </label>
                          {isChallengeValid && !errors.challenge && (
                            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                          )}
                        </div>
                        <textarea
                          id="contact-challenge"
                          name="challenge"
                          required
                          rows={3}
                          maxLength={FIELD_LIMITS.challenge}
                          value={formData.challenge}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.challenge)}
                          aria-describedby={errors.challenge ? 'contact-challenge-error' : undefined}
                          placeholder="Detail the operational friction, delayed reporting cycle, or compliance requirements you need solved..."
                          className={`w-full px-4 py-3 text-sm rounded bg-[var(--theme-input)] border text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] ${inputFocusClasses} ${
                            errors.challenge
                              ? 'border-red-400'
                              : isChallengeValid
                              ? 'border-emerald-400/70 dark:border-emerald-600/70'
                              : 'border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)]'
                          }`}
                        />
                        {errors.challenge && (
                          <p id="contact-challenge-error" className="text-xs text-red-600 dark:text-red-400 mt-1">
                            {errors.challenge}
                          </p>
                        )}
                      </div>

                      {/* Ideal Solution */}
                      <div>
                        <label
                          htmlFor="contact-ideal"
                          className="block text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)] mb-1.5"
                        >
                          What does the ideal solution look like?
                        </label>
                        <textarea
                          id="contact-ideal"
                          name="idealSolution"
                          rows={3}
                          maxLength={FIELD_LIMITS.idealSolution}
                          value={formData.idealSolution}
                          onChange={handleChange}
                          placeholder="e.g., Books closed by 3rd of every month, automated GST reconciliation, fractional CFO advisor for board reviews..."
                          className={`w-full px-4 py-3 text-sm rounded bg-[var(--theme-input)] border border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)] text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] ${inputFocusClasses}`}
                        />
                      </div>

                      {/* Action Controls */}
                      <div className="pt-6 border-t border-[var(--theme-border)] flex flex-wrap items-center justify-end gap-4">
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center gap-1.5 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)] hover:text-[var(--theme-purple)] border border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)] rounded transition-colors cursor-pointer bg-[var(--theme-card)]"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Reset</span>
                        </button>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="cta-idle-target inline-flex items-center gap-2 px-8 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--theme-cta-text)] bg-[var(--theme-cta-bg)] hover:bg-[var(--theme-cta-hover)] disabled:opacity-60 rounded transition-all shadow-sm hover:shadow-md cursor-pointer"
                        >
                          {isSubmitting ? (
                            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          ) : (
                            <Send className="w-4 h-4" aria-hidden="true" />
                          )}
                          <span>{isSubmitting ? 'Submitting...' : 'Save & Submit Enquiry'}</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
