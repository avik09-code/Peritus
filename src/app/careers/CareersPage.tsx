import React, { useState, useRef } from 'react';
import { ScrollReveal } from '../../shared/ui/ScrollReveal';
import { CountUpNumber } from '../../shared/ui/CountUpNumber';
import { ParallaxHeroImage } from '../../shared/ui/ParallaxHeroImage';
import { SectionDivider } from '../../shared/ui/SectionDivider';
import { FloatingNotification } from '../../shared/ui/FloatingNotification';
import { SITE_CONFIG } from '../../shared/config/siteConfig';
import { MEDIA } from '../../assets/media';
import {
  FIELD_LIMITS,
  FORM_COUNTRIES,
  GENDER_OPTIONS,
  validatePersonName,
  validateEmailAddress,
  validatePhoneForCountry,
  validateQualification,
  validateYearsOfExperience,
  validateLatestCTC,
  validateNoticePeriod,
  getPhonePlaceholder,
  getPhoneHint,
  safeParseApiResponse,
} from '../../shared/utils/formValidation';
import {
  Briefcase,
  Send,
  RotateCcw,
  Check,
  CheckCircle2,
  AlertCircle,
  Home,
  ShieldCheck,
  Mail,
  Loader2,
  RefreshCw,
} from 'lucide-react';

interface CareersFormState {
  name: string;
  email: string;
  phone: string;
  country: string;
  gender: string;
  highestQualification: string;
  yearsOfExperience: string;
  latestCTC: string;
  noticePeriod: string;
  honeypot?: string;
}

interface FormErrors {
  [key: string]: string;
}

const CAREERS_FIELD_IDS: Record<string, string> = {
  name: 'careers-name',
  email: 'careers-email',
  phone: 'careers-phone',
  country: 'careers-country',
  gender: 'careers-gender',
  highestQualification: 'careers-qual',
  yearsOfExperience: 'careers-exp',
  latestCTC: 'careers-ctc',
  noticePeriod: 'careers-notice',
};

const CAREERS_FIELD_LABELS: Record<string, string> = {
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  country: 'Country',
  gender: 'Gender',
  highestQualification: 'Highest Qualification',
  yearsOfExperience: 'Years of Experience',
  latestCTC: 'Latest CTC',
  noticePeriod: 'Notice Period',
};

const initialForm: CareersFormState = {
  name: '',
  email: '',
  phone: '',
  country: '',
  gender: '',
  highestQualification: '',
  yearsOfExperience: '',
  latestCTC: '',
  noticePeriod: '',
  honeypot: '',
};

export const CareersPage: React.FC = () => {
  const [formData, setFormData] = useState<CareersFormState>(initialForm);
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

  const validate = (): FormErrors => {
    const err: FormErrors = {};

    const nameRes = validatePersonName(formData.name);
    if (!nameRes.valid && nameRes.error) err.name = nameRes.error;

    const emailRes = validateEmailAddress(formData.email);
    if (!emailRes.valid && emailRes.error) err.email = emailRes.error;

    if (!formData.country.trim()) err.country = 'Please select your country of residence.';
    if (!formData.gender.trim()) err.gender = 'Please select your gender.';

    const phoneRes = validatePhoneForCountry(formData.phone, formData.country);
    if (!phoneRes.valid && phoneRes.error) err.phone = phoneRes.error;

    const qualRes = validateQualification(formData.highestQualification);
    if (!qualRes.valid && qualRes.error) err.highestQualification = qualRes.error;

    const expRes = validateYearsOfExperience(formData.yearsOfExperience);
    if (!expRes.valid && expRes.error) err.yearsOfExperience = expRes.error;

    const ctcRes = validateLatestCTC(formData.latestCTC);
    if (!ctcRes.valid && ctcRes.error) err.latestCTC = ctcRes.error;

    const noticeRes = validateNoticePeriod(formData.noticePeriod);
    if (!noticeRes.valid && noticeRes.error) err.noticePeriod = noticeRes.error;

    setErrors(err);
    return err;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmitFailure(null);
    if (errors[name] || (name === 'country' && errors.phone)) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        if (name === 'country') {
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

    const trimmedPayload: CareersFormState = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      country: formData.country.trim(),
      gender: formData.gender.trim(),
      highestQualification: formData.highestQualification.trim(),
      yearsOfExperience: formData.yearsOfExperience.trim(),
      latestCTC: formData.latestCTC.trim(),
      noticePeriod: formData.noticePeriod.trim(),
      honeypot: formData.honeypot,
    };

    try {
      const response = await fetch('/api/careers', {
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
          message: 'Your application has been sent. Our hiring team will contact you shortly.',
        });
        window.setTimeout(() => successHeadingRef.current?.focus(), 40);
      } else {
        const isUnconfigured = parsed.data?.configured === false;
        const msg =
          parsed.data?.error ||
          'Unable to send your application at this time. Your entered details have been preserved—please retry.';
        setSubmitFailure({
          message: msg,
          unconfiguredFallback: isUnconfigured,
        });
        setNotification({
          open: true,
          variant: 'error',
          message: 'Unable to send your application at this time. Please try again.',
        });
      }
    } catch {
      setSubmitFailure({
        message: 'Network error while submitting your application. Your details are still filled below—please retry.',
      });
      setNotification({
        open: true,
        variant: 'error',
        message: 'Unable to send your application at this time. Please try again.',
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
  const isEmailValid = validateEmailAddress(formData.email).valid;
  const isPhoneValid = validatePhoneForCountry(formData.phone, formData.country).valid;
  const isCountryValid = formData.country.trim().length > 0;
  const isGenderValid = formData.gender.trim().length > 0;
  const isQualValid = validateQualification(formData.highestQualification).valid;
  const isExpValid = validateYearsOfExperience(formData.yearsOfExperience).valid;
  const isCtcValid = validateLatestCTC(formData.latestCTC).valid;
  const isNoticeValid = validateNoticePeriod(formData.noticePeriod).valid;

  const completedCount = [
    isNameValid,
    isEmailValid,
    isPhoneValid,
    isCountryValid,
    isGenderValid,
    isQualValid,
    isExpValid,
    isCtcValid,
    isNoticeValid,
  ].filter(Boolean).length;

  const progressPercent = Math.round((completedCount / 9) * 100);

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
                Remote-First Practice
              </span>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-medium font-heading text-white leading-tight">
                Careers at Peritus
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-xl">
                Virtual CFO governance, corporate accounting, and multi-currency reconciliations—100% remote from anywhere in India.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[var(--theme-band-border)] max-w-md tabular-nums">
                <div>
                  <div className="text-2xl font-semibold font-body text-white">
                    <CountUpNumber start={1} end={SITE_CONFIG.remotePercentage} suffix="%" duration={1100} />
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Remote First</div>
                </div>
                <div>
                  <div className="text-2xl font-medium font-heading text-white">Pan-India</div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Hiring Reach</div>
                </div>
                <div>
                  <div className="text-2xl font-medium font-heading text-white">Direct</div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">CA Mentorship</div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" variant="appear" delay={0.1} distance={18} duration={0.65} className="lg:col-span-5">
              <ParallaxHeroImage
                src={MEDIA.headerCareers}
                alt="Remote Financial Analyst Professional Working"
                mode="card"
                intensity="medium"
                className="rounded-lg bg-slate-900 shadow-xl h-60 sm:h-72 border border-white/10"
                overlayClassName="bg-gradient-to-t from-[#142536]/80 via-transparent to-transparent"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 2. Main Content & Application Section */}
      <section className="py-16 sm:py-20 bg-[var(--theme-bg)] border-y border-[var(--theme-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Concise Talent Summary */}
            <div className="lg:col-span-5 space-y-6">
              <ScrollReveal direction="right" variant="slide" distance={16} duration={0.55}>
                <span className="text-xs font-semibold tracking-wider uppercase text-[var(--theme-purple)] block mb-1.5">
                  Talent Philosophy
                </span>

                <h2 className="text-2xl sm:text-3xl font-medium font-heading text-[var(--theme-text)] leading-snug">
                  Nationwide opportunity, zero relocation.
                </h2>

                <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed font-light pt-2">
                  Remote-first since {SITE_CONFIG.remoteSinceYear}. We invite CAs, MBAs (Finance), Semi-Qualified CAs, and analysts across India to apply.
                </p>

                <div className="space-y-4 pt-5 mt-4 border-t border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] transition-colors">
                  {[
                    {
                      icon: Home,
                      title: '100% Remote From Day One',
                      desc: 'Work from any city with full flexibility.',
                    },
                    {
                      icon: Briefcase,
                      title: 'Diverse Global Sectors',
                      desc: 'Diamond & Jewellery, Aviation, Wealth, and Pet Care.',
                    },
                    {
                      icon: ShieldCheck,
                      title: 'Enterprise Security',
                      desc: 'Encrypted VPNs, MFA, and cloud ERP suites.',
                    },
                  ].map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <div key={item.title} className="group flex items-start gap-3">
                        <div className="w-8 h-8 rounded-md bg-[var(--theme-surface)] border border-[var(--theme-border)] group-hover:border-[var(--theme-purple-border)] group-hover:bg-[var(--theme-purple-soft)] flex items-center justify-center shrink-0 transition-colors">
                          <ItemIcon className="w-4 h-4 text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] transition-colors">
                            {item.title}
                          </div>
                          <div className="text-xs text-[var(--theme-text-secondary)] mt-0.5">
                            {item.desc}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="purple-info-box group p-4 bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:bg-[var(--theme-purple-soft)] rounded-lg text-xs text-[var(--theme-text-secondary)] space-y-1.5 mt-6">
                  <div className="flex items-center gap-2 text-[var(--theme-text)] group-hover:text-[var(--theme-purple)] font-semibold pb-2 border-b border-[var(--theme-border-subtle)] group-hover:border-[var(--theme-purple-border)] transition-colors">
                    <Mail className="w-3.5 h-3.5 text-[var(--theme-purple)]" aria-hidden="true" />
                    <span>Official Hiring Mailbox</span>
                  </div>
                  <p className="pt-1">
                    Dispatched directly to <strong className="text-[var(--theme-text)] font-medium">{SITE_CONFIG.contactEmail}</strong>
                  </p>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: 9-Field Application Form */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="up" variant="appear" delay={0.12} distance={16} duration={0.55}>
                <div className="purple-info-box bg-[var(--theme-surface)] p-8 sm:p-10 border border-[var(--theme-border)] rounded-lg shadow-sm">
                  <div className="border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] pb-5 mb-6 space-y-4 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-purple)] block">
                          Official Candidate Submission
                        </span>
                        <h3 className="text-2xl font-normal font-serif text-[var(--theme-text)] mt-1">
                          Job Application
                        </h3>
                      </div>
                      <span className="text-xs font-semibold text-[var(--theme-purple)] tabular-nums">
                        {completedCount} / 9 fields complete ({progressPercent}%)
                      </span>
                    </div>

                    {/* Multi-section application completion bar */}
                    <div className="space-y-1.5">
                      <div
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={progressPercent}
                        aria-label="Job application completion progress"
                        className="w-full h-1.5 bg-[var(--theme-border)] rounded-full overflow-hidden"
                      >
                        <div
                          className="h-full bg-gradient-to-r from-[#1E3A8A] via-[var(--theme-accent)] to-[var(--theme-purple)] transition-[width] duration-300 ease-out"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[var(--theme-text-muted)]">
                        <span>1. Identity &amp; Contact</span>
                        <span>2. Location &amp; Profile</span>
                        <span>3. Qualifications</span>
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
                          Application received
                        </h4>
                        <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
                          Thank you for applying to Peritus Business Solutions. Our hiring leadership will review your credentials and contact shortlisted candidates.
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
                                  href={`#${CAREERS_FIELD_IDS[fieldKey] || 'careers-name'}`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById(CAREERS_FIELD_IDS[fieldKey] || 'careers-name')?.focus();
                                  }}
                                  className="underline font-medium hover:text-[var(--theme-purple)]"
                                >
                                  {CAREERS_FIELD_LABELS[fieldKey] || fieldKey}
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
                                  `[Peritus Careers] ${formData.name.trim() || 'Candidate'} - ${formData.highestQualification.trim()}`
                                )}&body=${encodeURIComponent(
                                  `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCountry: ${formData.country}\nGender: ${formData.gender}\nQualification: ${formData.highestQualification}\nExperience: ${formData.yearsOfExperience}\nLatest CTC: ${formData.latestCTC}\nNotice Period: ${formData.noticePeriod}`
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

                      {/* Field 1: Name */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label
                            htmlFor="careers-name"
                            className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)]"
                          >
                            Name
                          </label>
                          {isNameValid && !errors.name && (
                            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          )}
                        </div>
                        <input
                          id="careers-name"
                          type="text"
                          name="name"
                          required
                          autoComplete="name"
                          maxLength={FIELD_LIMITS.name}
                          value={formData.name}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'careers-name-error' : undefined}
                          placeholder="Your full legal name"
                          className={`w-full px-4 py-3 text-sm rounded bg-[var(--theme-input)] border text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] ${inputFocusClasses} ${
                            errors.name
                              ? 'border-red-400'
                              : isNameValid
                              ? 'border-emerald-400/70 dark:border-emerald-600/70'
                              : 'border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)]'
                          }`}
                        />
                        {errors.name && (
                          <p id="careers-name-error" className="text-xs text-red-600 dark:text-red-400 mt-1">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Field 2 & 3: Email and Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label
                              htmlFor="careers-email"
                              className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)]"
                            >
                              Email
                            </label>
                            {isEmailValid && !errors.email && (
                              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                            )}
                          </div>
                          <input
                            id="careers-email"
                            type="email"
                            inputMode="email"
                            name="email"
                            required
                            autoComplete="email"
                            maxLength={FIELD_LIMITS.email}
                            value={formData.email}
                            onChange={handleChange}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'careers-email-error' : undefined}
                            placeholder="you@domain.com"
                            className={`w-full px-4 py-3 text-sm rounded bg-[var(--theme-input)] border text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] ${inputFocusClasses} ${
                              errors.email
                                ? 'border-red-400'
                                : isEmailValid
                                ? 'border-emerald-400/70 dark:border-emerald-600/70'
                                : 'border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)]'
                            }`}
                          />
                          {errors.email && (
                            <p id="careers-email-error" className="text-xs text-red-600 dark:text-red-400 mt-1">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label
                              htmlFor="careers-phone"
                              className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)]"
                            >
                              Phone
                            </label>
                            {isPhoneValid && !errors.phone && (
                              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                            )}
                          </div>
                          <input
                            id="careers-phone"
                            type="tel"
                            inputMode="tel"
                            name="phone"
                            required
                            autoComplete="tel"
                            maxLength={FIELD_LIMITS.phone}
                            value={formData.phone}
                            onChange={handleChange}
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? 'careers-phone-error' : undefined}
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
                            <p id="careers-phone-error" className="text-xs text-red-600 dark:text-red-400 mt-1">
                              {errors.phone}
                            </p>
                          ) : formData.country ? (
                            <p className="text-[11px] text-[var(--theme-text-muted)] mt-1">{getPhoneHint(formData.country)}</p>
                          ) : null}
                        </div>
                      </div>

                      {/* Field 4 & 5: Country & Gender */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="careers-country"
                            className="block text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)] mb-1.5"
                          >
                            Country
                          </label>
                          <select
                            id="careers-country"
                            name="country"
                            required
                            autoComplete="country-name"
                            value={formData.country}
                            onChange={handleChange}
                            aria-invalid={Boolean(errors.country)}
                            aria-describedby={errors.country ? 'careers-country-error' : undefined}
                            className={`w-full px-4 py-3 text-sm rounded bg-[var(--theme-input)] border text-[var(--theme-text)] ${inputFocusClasses} ${
                              errors.country
                                ? 'border-red-400'
                                : isCountryValid
                                ? 'border-emerald-400/70 dark:border-emerald-600/70'
                                : 'border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)]'
                            }`}
                          >
                            <option value="">Select country</option>
                            {FORM_COUNTRIES.map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                          {errors.country && (
                            <p id="careers-country-error" className="text-xs text-red-600 dark:text-red-400 mt-1">
                              {errors.country}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="careers-gender"
                            className="block text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)] mb-1.5"
                          >
                            Gender
                          </label>
                          <select
                            id="careers-gender"
                            name="gender"
                            required
                            value={formData.gender}
                            onChange={handleChange}
                            aria-invalid={Boolean(errors.gender)}
                            aria-describedby={errors.gender ? 'careers-gender-error' : undefined}
                            className={`w-full px-4 py-3 text-sm rounded bg-[var(--theme-input)] border text-[var(--theme-text)] ${inputFocusClasses} ${
                              errors.gender
                                ? 'border-red-400'
                                : isGenderValid
                                ? 'border-emerald-400/70 dark:border-emerald-600/70'
                                : 'border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)]'
                            }`}
                          >
                            <option value="">Select gender</option>
                            {GENDER_OPTIONS.map((g) => (
                              <option key={g} value={g}>{g}</option>
                            ))}
                          </select>
                          {errors.gender && (
                            <p id="careers-gender-error" className="text-xs text-red-600 dark:text-red-400 mt-1">
                              {errors.gender}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Field 6: Highest Qualification */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label
                            htmlFor="careers-qual"
                            className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)]"
                          >
                            Highest Qualification
                          </label>
                          {isQualValid && !errors.highestQualification && (
                            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          )}
                        </div>
                        <input
                          id="careers-qual"
                          type="text"
                          name="highestQualification"
                          required
                          maxLength={FIELD_LIMITS.highestQualification}
                          value={formData.highestQualification}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.highestQualification)}
                          aria-describedby={errors.highestQualification ? 'careers-qual-error' : undefined}
                          placeholder="e.g., CA, MBA (Finance), M.Com, B.Com, CMA"
                          className={`w-full px-4 py-3 text-sm rounded bg-[var(--theme-input)] border text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] ${inputFocusClasses} ${
                            errors.highestQualification
                              ? 'border-red-400'
                              : isQualValid
                              ? 'border-emerald-400/70 dark:border-emerald-600/70'
                              : 'border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)]'
                          }`}
                        />
                        {errors.highestQualification && (
                          <p id="careers-qual-error" className="text-xs text-red-600 dark:text-red-400 mt-1">
                            {errors.highestQualification}
                          </p>
                        )}
                      </div>

                      {/* Field 7, 8, 9: Years of Experience, Latest CTC, Notice Period */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label
                              htmlFor="careers-exp"
                              className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)]"
                            >
                              Years of Experience
                            </label>
                            {isExpValid && !errors.yearsOfExperience && (
                              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                            )}
                          </div>
                          <input
                            id="careers-exp"
                            type="text"
                            name="yearsOfExperience"
                            required
                            maxLength={FIELD_LIMITS.yearsOfExperience}
                            value={formData.yearsOfExperience}
                            onChange={handleChange}
                            aria-invalid={Boolean(errors.yearsOfExperience)}
                            aria-describedby={errors.yearsOfExperience ? 'careers-exp-error' : undefined}
                            placeholder="e.g. 5 Years / Fresher"
                            className={`w-full px-4 py-3 text-sm rounded bg-[var(--theme-input)] border text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] ${inputFocusClasses} ${
                              errors.yearsOfExperience
                                ? 'border-red-400'
                                : isExpValid
                                ? 'border-emerald-400/70 dark:border-emerald-600/70'
                                : 'border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)]'
                            }`}
                          />
                          {errors.yearsOfExperience && (
                            <p id="careers-exp-error" className="text-xs text-red-600 dark:text-red-400 mt-1">
                              {errors.yearsOfExperience}
                            </p>
                          )}
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label
                              htmlFor="careers-ctc"
                              className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)]"
                            >
                              Latest CTC
                            </label>
                            {isCtcValid && !errors.latestCTC && (
                              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                            )}
                          </div>
                          <input
                            id="careers-ctc"
                            type="text"
                            name="latestCTC"
                            required
                            maxLength={FIELD_LIMITS.latestCTC}
                            value={formData.latestCTC}
                            onChange={handleChange}
                            aria-invalid={Boolean(errors.latestCTC)}
                            aria-describedby={errors.latestCTC ? 'careers-ctc-error' : undefined}
                            placeholder="e.g. 10 LPA / Fresher"
                            className={`w-full px-4 py-3 text-sm rounded bg-[var(--theme-input)] border text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] ${inputFocusClasses} ${
                              errors.latestCTC
                                ? 'border-red-400'
                                : isCtcValid
                                ? 'border-emerald-400/70 dark:border-emerald-600/70'
                                : 'border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)]'
                            }`}
                          />
                          {errors.latestCTC && (
                            <p id="careers-ctc-error" className="text-xs text-red-600 dark:text-red-400 mt-1">
                              {errors.latestCTC}
                            </p>
                          )}
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label
                              htmlFor="careers-notice"
                              className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-text-secondary)]"
                            >
                              Notice Period
                            </label>
                            {isNoticeValid && !errors.noticePeriod && (
                              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                            )}
                          </div>
                          <input
                            id="careers-notice"
                            type="text"
                            name="noticePeriod"
                            required
                            maxLength={FIELD_LIMITS.noticePeriod}
                            value={formData.noticePeriod}
                            onChange={handleChange}
                            aria-invalid={Boolean(errors.noticePeriod)}
                            aria-describedby={errors.noticePeriod ? 'careers-notice-error' : undefined}
                            placeholder="e.g. 30 Days / Immediate"
                            className={`w-full px-4 py-3 text-sm rounded bg-[var(--theme-input)] border text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] ${inputFocusClasses} ${
                              errors.noticePeriod
                                ? 'border-red-400'
                                : isNoticeValid
                                ? 'border-emerald-400/70 dark:border-emerald-600/70'
                                : 'border-[var(--theme-border-input)] hover:border-[var(--theme-purple-border)]'
                            }`}
                          />
                          {errors.noticePeriod && (
                            <p id="careers-notice-error" className="text-xs text-red-600 dark:text-red-400 mt-1">
                              {errors.noticePeriod}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Form Action Controls */}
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
                          <span>{isSubmitting ? 'Submitting...' : 'Submit Application'}</span>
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
