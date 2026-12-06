import React, { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Compass, RotateCcw } from 'lucide-react';
import { SERVICES_DATA, type ServiceCategoryData } from '../../app/services/servicesData';
import { ScrollReveal } from '../ui/ScrollReveal';

export type EntityOption = '1' | '2-5' | '6+';
export type CountryOption = 'india-only' | 'india-plus-1-2' | '3+';
export type PainOption = 'messy-books' | 'cash-visibility' | 'tax-filings' | 'entity-roc' | 'process-sops';
export type NeedOption = 'ongoing-monthly' | 'one-time-project' | 'advisory-only';

export interface QuizAnswers {
  entities: EntityOption | '';
  countries: CountryOption | '';
  pain: PainOption | '';
  need: NeedOption | '';
}

interface QuizQuestionConfig<K extends keyof QuizAnswers> {
  key: K;
  stepLabel: string;
  question: string;
  helper: string;
  options: Array<{
    value: Exclude<QuizAnswers[K], ''>;
    label: string;
    detail: string;
  }>;
}

const QUESTIONS: [
  QuizQuestionConfig<'entities'>,
  QuizQuestionConfig<'countries'>,
  QuizQuestionConfig<'pain'>,
  QuizQuestionConfig<'need'>,
] = [
  {
    key: 'entities',
    stepLabel: 'Entities',
    question: 'How many legal entities or operating units require oversight?',
    helper: 'Select the structure that reflects your current group or operating footprint.',
    options: [
      { value: '1', label: '1 entity', detail: 'Single domestic company, LLP, or operating firm.' },
      { value: '2-5', label: '2 to 5 entities', detail: 'Multi-unit business, holding structure, or Indian subsidiary.' },
      { value: '6+', label: '6+ entities', detail: 'Multi-jurisdiction group or multi-city consolidated operations.' },
    ],
  },
  {
    key: 'countries',
    stepLabel: 'Footprint',
    question: 'Which countries do you currently operate or report across?',
    helper: 'Cross-border operations determine currency reconciliation and statutory coordination.',
    options: [
      { value: 'india-only', label: 'India only', detail: 'Domestic revenue, GST, TDS, and MCA reporting focus.' },
      { value: 'india-plus-1-2', label: 'India + 1 to 2 countries', detail: 'Dual-corridor operations such as India–UAE, UK, or US.' },
      { value: '3+', label: '3+ countries', detail: 'Multi-currency consolidations across several international desks.' },
    ],
  },
  {
    key: 'pain',
    stepLabel: 'Priority',
    question: 'What is the biggest financial or compliance bottleneck today?',
    helper: 'Pick the challenge creating the sharpest leadership or audit friction.',
    options: [
      { value: 'messy-books', label: 'Messy or delayed books', detail: 'Ledgers, AP/AR, or reconciliations closing late each month.' },
      { value: 'cash-visibility', label: 'No forward cash visibility', detail: 'Missing rolling 13-week liquidity and MIS ratio tracking.' },
      { value: 'tax-filings', label: 'Tax & statutory filings', detail: 'GSTR-1/3B, GSTR-2B ITC mismatches, TDS, or assessments.' },
      { value: 'entity-roc', label: 'Entity setup & ROC filings', detail: 'Incorporation, DIN/DSC, AOC-4, MGT-7, or board minutes.' },
      { value: 'process-sops', label: 'Process & SOP gaps', detail: 'Disconnected workflows, manual controls, or ERP migration lag.' },
    ],
  },
  {
    key: 'need',
    stepLabel: 'Cadence',
    question: 'What engagement cadence matches your team right now?',
    helper: 'We structure retainers and diagnostic engagements around your operating rhythm.',
    options: [
      { value: 'ongoing-monthly', label: 'Ongoing monthly support', detail: 'Dedicated close cycles, MIS packs, and recurring filings.' },
      { value: 'one-time-project', label: 'One-time diagnostic or setup', detail: 'ERP cleanup, SOP codification, or entity incorporation sprint.' },
      { value: 'advisory-only', label: 'Partner advisory only', detail: 'Executive CFO reviews, board packs, and quarterly steering.' },
    ],
  },
];

interface QuizRecommendation {
  primary: ServiceCategoryData;
  secondary: ServiceCategoryData;
  reason: string;
}

export function recommendPractices(answers: QuizAnswers): QuizRecommendation {
  const byId = Object.fromEntries(SERVICES_DATA.map((s) => [s.id, s])) as Record<
    string,
    ServiceCategoryData
  >;

  const scores: Record<string, number> = {
    'accounting-cfo': 2,
    consultancy: 1,
    'tax-services': 1,
    'corporate-services': 1,
  };

  if (answers.pain === 'messy-books' || answers.pain === 'cash-visibility') {
    scores['accounting-cfo'] += 6;
    scores.consultancy += 2;
  } else if (answers.pain === 'process-sops') {
    scores.consultancy += 6;
    scores['accounting-cfo'] += 3;
  } else if (answers.pain === 'tax-filings') {
    scores['tax-services'] += 6;
    scores['accounting-cfo'] += 2;
  } else if (answers.pain === 'entity-roc') {
    scores['corporate-services'] += 6;
    scores['tax-services'] += 2;
  }

  if (answers.countries === '3+' || answers.countries === 'india-plus-1-2') {
    scores['accounting-cfo'] += 3;
    scores.consultancy += 2;
  } else if (answers.countries === 'india-only') {
    scores['tax-services'] += 2;
    scores['corporate-services'] += 1;
  }

  if (answers.entities === '6+' || answers.entities === '2-5') {
    scores['accounting-cfo'] += 2;
    scores.consultancy += 2;
  }

  if (answers.need === 'ongoing-monthly') {
    scores['accounting-cfo'] += 3;
    scores['tax-services'] += 1;
  } else if (answers.need === 'one-time-project') {
    scores.consultancy += 3;
    scores['corporate-services'] += 2;
  } else if (answers.need === 'advisory-only') {
    scores['accounting-cfo'] += 2;
    scores.consultancy += 2;
  }

  const ranked = [...SERVICES_DATA].sort((a, b) => scores[b.id] - scores[a.id]);
  const primary = ranked[0] ?? byId['accounting-cfo'];
  const secondary = ranked[1] ?? byId.consultancy;

  let line1 = `Based on your ${answers.entities || 'multi-'} entity footprint and ${
    answers.countries === 'india-only'
      ? 'Indian operating base'
      : answers.countries === '3+'
      ? 'multi-country reporting footprint'
      : 'cross-border structure'
  }, ${primary.title} gives you the fastest path to clean books and dependable schedules.`;

  if (primary.id === 'tax-services') {
    line1 = `Your statutory filing focus points directly to ${primary.title} to keep GSTR-1/3B, GSTR-2B ITC reconciliations, TDS, and corporate returns current.`;
  } else if (primary.id === 'corporate-services') {
    line1 = `Because entity setup and secretarial governance are immediate priorities, ${primary.title} provides partner-led incorporation, DIN/DSC, and MCA compliance.`;
  } else if (primary.id === 'consultancy') {
    line1 = `Addressing process and ERP bottlenecks starts best with ${primary.title}, pairing diagnostic system reviews with codified audit-ready SOPs.`;
  }

  const line2 = `Pairing this with ${secondary.shortTitle} ensures ${
    answers.need === 'one-time-project'
      ? 'the transition holds once daily operations resume.'
      : 'ongoing leadership reviews and compliance calendars stay aligned.'
  }`;

  return {
    primary,
    secondary,
    reason: `${line1} ${line2}`,
  };
}

export const ServiceFinderQuiz: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState<QuizAnswers>({
    entities: '',
    countries: '',
    pain: '',
    need: '',
  });
  const [showResult, setShowResult] = useState(false);
  const lastStepActionTsRef = useRef<number>(0);
  const questionHeadingRef = useRef<HTMLHeadingElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);

  const currentQuestion = QUESTIONS[step];
  const progressPercent = showResult ? 100 : ((step + 1) / QUESTIONS.length) * 100;
  const recommendation = useMemo(() => recommendPractices(answers), [answers]);

  const handleSelectOption = (value: string) => {
    const now = Date.now();
    if (now - lastStepActionTsRef.current < 160) return;
    lastStepActionTsRef.current = now;

    const key = currentQuestion.key;
    const updated = { ...answers, [key]: value } as QuizAnswers;
    setAnswers(updated);

    if (step < QUESTIONS.length - 1) {
      setStep((s) => Math.min(QUESTIONS.length - 1, s + 1));
      window.setTimeout(() => questionHeadingRef.current?.focus(), 20);
    } else {
      setShowResult(true);
      window.setTimeout(() => resultHeadingRef.current?.focus(), 20);
    }
  };

  const handleBack = () => {
    const now = Date.now();
    if (now - lastStepActionTsRef.current < 120) return;
    lastStepActionTsRef.current = now;

    if (showResult) {
      setShowResult(false);
      setStep(QUESTIONS.length - 1);
      window.setTimeout(() => questionHeadingRef.current?.focus(), 20);
      return;
    }
    if (step > 0) {
      setStep((s) => Math.max(0, s - 1));
      window.setTimeout(() => questionHeadingRef.current?.focus(), 20);
    }
  };

  const handleRetake = () => {
    setAnswers({ entities: '', countries: '', pain: '', need: '' });
    setStep(0);
    setShowResult(false);
    window.setTimeout(() => questionHeadingRef.current?.focus(), 20);
  };

  return (
    <section
      id="service-finder-quiz"
      aria-labelledby="service-finder-heading"
      className="py-16 sm:py-20 bg-[var(--theme-bg)] border-y border-[var(--theme-border)] scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <ScrollReveal
          direction="up"
          variant="appear"
          distance={14}
          duration={0.55}
          className="group flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] pb-6 transition-colors"
        >
          <div>
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block mb-1">
              Scoping Diagnostic
            </span>
            <h2
              id="service-finder-heading"
              className="text-2xl sm:text-3xl font-medium font-heading text-[var(--theme-text)]"
            >
              Find the Right Practice Match
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] max-w-md font-light">
            Answer four short scoping questions to see which Peritus primary and secondary practice fits your mandate.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" variant="appear" delay={0.05} distance={14} duration={0.55}>
          <div className="purple-info-box bg-[var(--theme-surface)] border border-[var(--theme-border)] rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
            {/* Progress Header */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4 text-xs">
                <div className="inline-flex items-center gap-2 font-semibold uppercase tracking-wider text-[var(--theme-purple)]">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {showResult
                      ? 'Recommended Practice Pairing'
                      : `Step ${step + 1} of ${QUESTIONS.length} · ${currentQuestion.stepLabel}`}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-[var(--theme-text-muted)] tabular-nums">
                  {Math.round(progressPercent)}% complete
                </span>
              </div>

              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progressPercent)}
                aria-label="Service finder progress"
                className="w-full h-1.5 bg-[var(--theme-border)] rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-gradient-to-r from-[#1E3A8A] via-[var(--theme-accent)] to-[var(--theme-purple)] transition-[width] duration-300 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {!showResult ? (
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <h3
                    ref={questionHeadingRef}
                    tabIndex={-1}
                    className="text-lg sm:text-xl font-medium font-heading text-[var(--theme-text)] focus:outline-none"
                  >
                    {currentQuestion.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light">
                    {currentQuestion.helper}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {currentQuestion.options.map((opt) => {
                    const isSelected = answers[currentQuestion.key] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleSelectOption(opt.value)}
                        aria-pressed={isSelected}
                        className={`text-left p-4 rounded-lg border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-purple)] ${
                          isSelected
                            ? 'bg-[var(--theme-purple-soft)] border-[var(--theme-purple-border)] shadow-xs'
                            : 'bg-[var(--theme-card)] border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] hover:bg-[var(--theme-purple-soft)]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-sm font-semibold text-[var(--theme-text)]">
                            {opt.label}
                          </span>
                          {isSelected && (
                            <CheckCircle2
                              className="w-4 h-4 text-[var(--theme-purple)] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <span className="text-xs text-[var(--theme-text-secondary)] font-light leading-relaxed">
                          {opt.detail}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-[var(--theme-border)] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={step === 0}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-md border border-[var(--theme-border)] bg-[var(--theme-card)] text-[var(--theme-text-secondary)] hover:text-[var(--theme-purple)] hover:border-[var(--theme-purple-border)] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                  <span className="text-[11px] text-[var(--theme-text-muted)]">
                    Client-side diagnostic · No data stored
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  {/* Primary Practice */}
                  <div className="md:col-span-7 p-6 rounded-lg bg-[var(--theme-card)] border border-[var(--theme-purple-border)] space-y-3">
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded bg-[var(--theme-purple-soft)] text-[var(--theme-purple)] border border-[var(--theme-purple-border)]">
                      Primary Recommendation · {recommendation.primary.index}
                    </span>
                    <h3
                      ref={resultHeadingRef}
                      tabIndex={-1}
                      className="text-xl font-medium font-heading text-[var(--theme-text)] focus:outline-none"
                    >
                      {recommendation.primary.title}
                    </h3>
                    <div className="space-y-1">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--theme-purple)] block">
                        Why this recommendation fits
                      </span>
                      <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light leading-relaxed">
                        {recommendation.reason}
                      </p>
                    </div>
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        to={`/services/${recommendation.primary.id}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-md border border-[var(--theme-purple-border)] text-[var(--theme-purple)] bg-[var(--theme-purple-soft)] hover:bg-[var(--theme-purple)] hover:text-white transition-colors"
                      >
                        <span>View practice</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>

                      <button
                        type="button"
                        onClick={() =>
                          navigate('/contact', {
                            state: {
                              serviceFocus: `${recommendation.primary.title} (+ ${recommendation.secondary.shortTitle})`,
                            },
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-md bg-[var(--theme-cta-bg)] text-[var(--theme-cta-text)] hover:bg-[var(--theme-cta-hover)] transition-colors cursor-pointer"
                      >
                        <span>Discuss Requirements</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Secondary Practice */}
                  <div className="md:col-span-5 p-6 rounded-lg bg-[var(--theme-card)] border border-[var(--theme-border)] flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--theme-text-muted)] block">
                        Complementary Secondary · {recommendation.secondary.index}
                      </span>
                      <h4 className="text-base sm:text-lg font-medium font-heading text-[var(--theme-text)]">
                        {recommendation.secondary.title}
                      </h4>
                      <p className="text-xs text-[var(--theme-text-secondary)] font-light leading-relaxed">
                        {recommendation.secondary.headline}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[var(--theme-border-subtle)] flex items-center justify-between">
                      <Link
                        to={`/services/${recommendation.secondary.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--theme-text)] hover:text-[var(--theme-purple)] transition-colors"
                      >
                        <span>View practice</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--theme-border)] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-md border border-[var(--theme-border)] bg-[var(--theme-card)] text-[var(--theme-text-secondary)] hover:text-[var(--theme-purple)] hover:border-[var(--theme-purple-border)] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Adjust Answers</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRetake}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-md border border-[var(--theme-border)] bg-[var(--theme-card)] text-[var(--theme-text)] hover:text-[var(--theme-purple)] hover:border-[var(--theme-purple-border)] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Retake quiz</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
