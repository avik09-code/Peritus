import React, { useEffect, useRef, useState } from 'react';
import { Lock, TrendingUp } from 'lucide-react';
import { ScrollReveal } from '../../../shared/ui/ScrollReveal';
import { GlossaryText } from '../../../shared/ui/GlossaryText';
import { usePrefersReducedMotion } from '../../../shared/hooks/usePrefersReducedMotion';

interface DataPoint {
  x: number;
  y: number;
  label: string;
  index: number;
}

interface CubicSegment {
  p0x: number;
  p0y: number;
  c1x: number;
  c1y: number;
  c2x: number;
  c2y: number;
  p3x: number;
  p3y: number;
  startLabel: string;
  startIndex: number;
  endIndex: number;
}

const DATA_POINTS: DataPoint[] = [
  { x: 40, y: 230, label: 'Q1', index: 100 },
  { x: 115, y: 214, label: 'Q2', index: 112 },
  { x: 190, y: 202, label: 'Q3', index: 121 },
  { x: 265, y: 178, label: 'Q4', index: 138 },
  { x: 340, y: 162, label: 'Q5', index: 149 },
  { x: 415, y: 134, label: 'Q6', index: 168 },
  { x: 490, y: 122, label: 'Q7', index: 176 },
  { x: 565, y: 92, label: 'Q8', index: 198 },
  { x: 640, y: 68, label: 'Q9', index: 218 },
  { x: 715, y: 46, label: 'Q10', index: 234 },
  { x: 790, y: 26, label: 'Q11', index: 248.6 },
];

const CURVE_SEGMENTS: CubicSegment[] = [
  { p0x: 40, p0y: 230, c1x: 78, c1y: 222, c2x: 92, c2y: 218, p3x: 115, p3y: 214, startLabel: 'Q1', startIndex: 100, endIndex: 112 },
  { p0x: 115, p0y: 214, c1x: 145, c1y: 208, c2x: 165, c2y: 208, p3x: 190, p3y: 202, startLabel: 'Q2', startIndex: 112, endIndex: 121 },
  { p0x: 190, p0y: 202, c1x: 225, c1y: 194, c2x: 240, c2y: 185, p3x: 265, p3y: 178, startLabel: 'Q3', startIndex: 121, endIndex: 138 },
  { p0x: 265, p0y: 178, c1x: 295, c1y: 170, c2x: 315, c2y: 168, p3x: 340, p3y: 162, startLabel: 'Q4', startIndex: 138, endIndex: 149 },
  { p0x: 340, p0y: 162, c1x: 370, c1y: 154, c2x: 390, c2y: 142, p3x: 415, p3y: 134, startLabel: 'Q5', startIndex: 149, endIndex: 168 },
  { p0x: 415, p0y: 134, c1x: 445, c1y: 125, c2x: 465, c2y: 128, p3x: 490, p3y: 122, startLabel: 'Q6', startIndex: 168, endIndex: 176 },
  { p0x: 490, p0y: 122, c1x: 525, c1y: 112, c2x: 540, c2y: 100, p3x: 565, p3y: 92, startLabel: 'Q7', startIndex: 176, endIndex: 198 },
  { p0x: 565, p0y: 92, c1x: 595, c1y: 82, c2x: 615, c2y: 76, p3x: 640, p3y: 68, startLabel: 'Q8', startIndex: 198, endIndex: 218 },
  { p0x: 640, p0y: 68, c1x: 675, c1y: 56, c2x: 690, c2y: 52, p3x: 715, p3y: 46, startLabel: 'Q9', startIndex: 218, endIndex: 234 },
  { p0x: 715, p0y: 46, c1x: 745, c1y: 38, c2x: 768, c2y: 31, p3x: 790, p3y: 26, startLabel: 'Q10', startIndex: 234, endIndex: 248.6 },
];

const LINE_PATH =
  'M 40 230 C 78 222, 92 218, 115 214 C 145 208, 165 208, 190 202 C 225 194, 240 185, 265 178 C 295 170, 315 168, 340 162 C 370 154, 390 142, 415 134 C 445 125, 465 128, 490 122 C 525 112, 540 100, 565 92 C 595 82, 615 76, 640 68 C 675 56, 690 52, 715 46 C 745 38, 768 31, 790 26';

const AREA_PATH = `${LINE_PATH} L 790 250 L 40 250 Z`;

function cubicCoord(p0: number, c1: number, c2: number, p3: number, t: number): number {
  const mt = 1 - t;
  return mt * mt * mt * p0 + 3 * mt * mt * t * c1 + 3 * mt * t * t * c2 + t * t * t * p3;
}

interface HoveredCurvePoint {
  x: number;
  y: number;
  indexValue: number;
  gainPercent: number;
  quarterLabel: string;
}

function sampleCurveAtX(targetX: number): HoveredCurvePoint {
  const clampedX = Math.max(40, Math.min(790, targetX));

  let segIndex = CURVE_SEGMENTS.findIndex(
    (seg) => clampedX >= seg.p0x && clampedX <= seg.p3x
  );
  if (segIndex === -1) {
    segIndex = clampedX <= 40 ? 0 : CURVE_SEGMENTS.length - 1;
  }

  const seg = CURVE_SEGMENTS[segIndex];

  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2;
    const xAtMid = cubicCoord(seg.p0x, seg.c1x, seg.c2x, seg.p3x, mid);
    if (xAtMid < clampedX) {
      lo = mid;
    } else {
      hi = mid;
    }
  }

  const t = (lo + hi) / 2;
  const y = cubicCoord(seg.p0y, seg.c1y, seg.c2y, seg.p3y, t);

  const ySpan = seg.p0y - seg.p3y;
  const localRatio = ySpan !== 0 ? Math.max(0, Math.min(1, (seg.p0y - y) / ySpan)) : t;
  const interpolatedIndex = seg.startIndex + (seg.endIndex - seg.startIndex) * localRatio;
  const roundedIndex = Number(interpolatedIndex.toFixed(1));
  const gainPercent = Number((interpolatedIndex - 100).toFixed(1));

  const xRatio = (clampedX - seg.p0x) / (seg.p3x - seg.p0x);
  let quarterLabel: string;
  if (xRatio <= 0.1) {
    quarterLabel = `Q${segIndex + 1}`;
  } else if (xRatio >= 0.9) {
    quarterLabel = `Q${segIndex + 2}`;
  } else {
    quarterLabel = `Q${segIndex + 1} – Q${segIndex + 2}`;
  }

  return {
    x: clampedX,
    y,
    indexValue: roundedIndex,
    gainPercent,
    quarterLabel,
  };
}

export const GrowthShareChart: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [drawProgress, setDrawProgress] = useState<number>(prefersReducedMotion ? 1 : 0);
  const [hoveredCurvePoint, setHoveredCurvePoint] = useState<HoveredCurvePoint | null>(null);
  const hasAnimatedRef = useRef<boolean>(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      hasAnimatedRef.current = true;
      setDrawProgress(1);
      return;
    }

    const el = sectionRef.current;
    if (!el || hasAnimatedRef.current) return;

    let rafId = 0;

    const runDraw = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();
      const durationMs = 1900;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const p = Math.min(1, elapsed / durationMs);
        setDrawProgress(p);
        if (p < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDrawProgress(1);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === 'undefined') {
      runDraw();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runDraw();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const effectiveProgress = prefersReducedMotion ? 1 : drawProgress;
  const displayGain = (effectiveProgress * 148.6).toFixed(1);
  const areaClipWidth = 40 + effectiveProgress * 780;

  const handleSvgPointerMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0) return;

    const svgX = ((e.clientX - rect.left) / rect.width) * 820;
    const svgY = ((e.clientY - rect.top) / rect.height) * 270;

    const clampedX = Math.max(40, Math.min(790, svgX));
    const sampled = sampleCurveAtX(clampedX);

    // Activate when cursor is inside the green chart region (between the curve area / baseline 250)
    const maxDrawnX = 40 + effectiveProgress * 750;
    if (clampedX <= maxDrawnX && svgY >= sampled.y - 24 && svgY <= 255) {
      setHoveredCurvePoint(sampled);
    } else if (clampedX <= maxDrawnX && svgY >= 12 && svgY <= 255) {
      // Allow smooth horizontal scrubbing anywhere inside chart plot area too
      setHoveredCurvePoint(sampled);
    } else {
      setHoveredCurvePoint(null);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20 bg-[var(--theme-surface)] border-y border-[var(--theme-border)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Narrative */}
          <ScrollReveal direction="right" variant="slide" distance={16} duration={0.6} className="lg:col-span-4 space-y-4">
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-emerald-800 dark:text-emerald-400 block">
              Value Trajectory
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium font-heading text-[var(--theme-text)] leading-snug">
              Disciplined financial control reflected in equity growth.
            </h2>
            <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] font-light leading-relaxed">
              <GlossaryText text="Indexed share-value performance across an undisclosed client engagement stabilized through rolling cash forecasting, MIS controls, and working capital discipline." />
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-medium text-[var(--theme-text-muted)]">
              <Lock className="w-3.5 h-3.5 text-[var(--theme-purple)]" aria-hidden="true" />
              <span>Entity identity withheld under mutual NDA</span>
            </div>
          </ScrollReveal>

          {/* Right Chart Panel */}
          <ScrollReveal direction="up" variant="appear" delay={0.1} distance={16} duration={0.65} className="lg:col-span-8">
            <div className="purple-info-box bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl p-5 sm:p-7 shadow-xs">
              {/* Top Metric Strip */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-[var(--theme-border-subtle)]">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--theme-text-muted)]">
                      Undisclosed Share · Index Base 100 (Q1–Q11)
                    </span>
                    <span className="text-[11px] font-medium text-[var(--theme-text-faint)]">
                      · Illustrative sample
                    </span>
                  </div>
                  <div className="text-base sm:text-lg font-medium font-heading text-[var(--theme-text)]">
                    {hoveredCurvePoint
                      ? `${hoveredCurvePoint.quarterLabel} · Index ${hoveredCurvePoint.indexValue}`
                      : 'Confidential Enterprise Equity Growth'}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 bg-emerald-50/90 dark:bg-emerald-950/60 border border-emerald-300/75 dark:border-emerald-700/60 rounded-lg px-4 py-2">
                  <TrendingUp className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <span className="text-xl sm:text-2xl font-bold font-body tracking-tight text-emerald-700 dark:text-emerald-300 tabular-nums">
                    +{hoveredCurvePoint ? hoveredCurvePoint.gainPercent.toFixed(1) : displayGain}%
                  </span>
                </div>
              </div>

              {/* Interactive Rising Green Line SVG with Continuous Scrubbing Perpendicular Line */}
              <div className="relative w-full aspect-[820/270]">
                <svg
                  ref={svgRef}
                  viewBox="0 0 820 270"
                  className="w-full h-full overflow-visible cursor-crosshair"
                  role="img"
                  aria-label="Rising emerald green share value chart from Q1 index 100 to Q11 index 248.6"
                  onMouseMove={handleSvgPointerMove}
                  onMouseLeave={() => setHoveredCurvePoint(null)}
                >
                  <defs>
                    <linearGradient id="emeraldShareStroke" x1="40" y1="230" x2="790" y2="26" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="var(--theme-chart-stroke-start)" />
                      <stop offset="55%" stopColor="var(--theme-chart-stroke-mid)" />
                      <stop offset="100%" stopColor="var(--theme-chart-stroke-end)" />
                    </linearGradient>
                    <linearGradient id="emeraldShareGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--theme-chart-fill-top)" />
                      <stop offset="55%" stopColor="var(--theme-chart-fill-mid)" />
                      <stop offset="100%" stopColor="var(--theme-chart-fill-bottom)" />
                    </linearGradient>
                    <clipPath id="areaRevealClip">
                      <rect x="0" y="0" height="270" width={areaClipWidth} />
                    </clipPath>
                  </defs>

                  {/* Horizontal reference gridlines */}
                  {[50, 100, 150, 200, 250].map((yPos, idx) => (
                    <g key={yPos}>
                      <line
                        x1="40"
                        y1={yPos}
                        x2="795"
                        y2={yPos}
                        stroke="var(--theme-chart-grid)"
                        strokeDasharray="4 4"
                        strokeWidth="1"
                      />
                      <text
                        x="8"
                        y={yPos + 4}
                        fill="var(--theme-chart-y-label)"
                        fontSize="11"
                        fontFamily="Manrope, sans-serif"
                      >
                        {250 - idx * 35}
                      </text>
                    </g>
                  ))}

                  {/* Revealed Emerald Gradient Fill */}
                  <path
                    d={AREA_PATH}
                    fill="url(#emeraldShareGradient)"
                    clipPath="url(#areaRevealClip)"
                  />

                  {/* Subtle Soft Bloom Under Line */}
                  <path
                    d={LINE_PATH}
                    fill="none"
                    stroke="url(#emeraldShareStroke)"
                    strokeWidth="9"
                    strokeOpacity="0.14"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset={1 - effectiveProgress}
                  />

                  {/* Animated Rising Green Share Line */}
                  <path
                    d={LINE_PATH}
                    fill="none"
                    stroke="url(#emeraldShareStroke)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset={1 - effectiveProgress}
                  />

                  {/* Baseline X-axis */}
                  <line
                    x1="40"
                    y1="250"
                    x2="795"
                    y2="250"
                    stroke="var(--theme-chart-grid)"
                    strokeWidth="1"
                  />

                  {/* Perpendicular drop line from hovered green curve point to X-axis */}
                  {hoveredCurvePoint && (
                    <g pointerEvents="none">
                      <line
                        x1={hoveredCurvePoint.x}
                        y1={hoveredCurvePoint.y}
                        x2={hoveredCurvePoint.x}
                        y2={250}
                        stroke="var(--theme-chart-dot)"
                        strokeWidth="1.5"
                        strokeDasharray="4 3"
                      />
                      <circle
                        cx={hoveredCurvePoint.x}
                        cy={250}
                        r="3"
                        fill="var(--theme-chart-dot)"
                      />
                      <circle
                        cx={hoveredCurvePoint.x}
                        cy={hoveredCurvePoint.y}
                        r="10"
                        fill="var(--theme-chart-dot-glow)"
                        fillOpacity="0.28"
                      />
                      <circle
                        cx={hoveredCurvePoint.x}
                        cy={hoveredCurvePoint.y}
                        r="5"
                        fill="var(--theme-chart-dot)"
                        stroke="var(--theme-card)"
                        strokeWidth="2"
                      />
                    </g>
                  )}

                  {/* Quarter Axis Labels & Peak Indicator */}
                  {DATA_POINTS.map((pt, idx) => {
                    const pointThreshold = idx / (DATA_POINTS.length - 1);
                    const isPointVisible = effectiveProgress >= pointThreshold - 0.02;

                    return (
                      <g key={pt.label}>
                        <text
                          x={pt.x}
                          y="268"
                          textAnchor="middle"
                          fill="var(--theme-chart-axis)"
                          fontSize="11"
                          fontFamily="Manrope, sans-serif"
                        >
                          {pt.label}
                        </text>

                        {isPointVisible && (
                          <g
                            tabIndex={0}
                            role="button"
                            aria-label={`${pt.label}: Index ${pt.index}, plus ${(pt.index - 100).toFixed(1)} percent from Q1`}
                            onFocus={() =>
                              setHoveredCurvePoint({
                                x: pt.x,
                                y: pt.y,
                                indexValue: pt.index,
                                gainPercent: Number((pt.index - 100).toFixed(1)),
                                quarterLabel: pt.label,
                              })
                            }
                            onBlur={() => setHoveredCurvePoint(null)}
                            className="focus:outline-none"
                          >
                            {idx === DATA_POINTS.length - 1 && !hoveredCurvePoint && (
                              <circle
                                cx={pt.x}
                                cy={pt.y}
                                r="8"
                                fill="var(--theme-chart-dot-glow)"
                                fillOpacity="0.24"
                              />
                            )}
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={idx === DATA_POINTS.length - 1 ? 4.5 : 3}
                              fill="var(--theme-chart-dot)"
                              stroke="var(--theme-card)"
                              strokeWidth="2"
                            />
                          </g>
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* Hover Floating Value Tooltip directly above the active curve point */}
                {hoveredCurvePoint && (
                  <div
                    role="status"
                    className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full px-3 py-2 rounded-md bg-[var(--theme-band)] text-white border border-[var(--theme-band-border)] shadow-lg text-[11px] whitespace-nowrap"
                    style={{
                      left: `${Math.min(88, Math.max(12, (hoveredCurvePoint.x / 820) * 100))}%`,
                      top: `${Math.max(14, (hoveredCurvePoint.y / 270) * 100 - 4)}%`,
                    }}
                  >
                    <div className="font-semibold text-white">
                      {hoveredCurvePoint.quarterLabel} · Index {hoveredCurvePoint.indexValue}
                    </div>
                    <div className="text-emerald-300 font-medium tabular-nums">
                      +{hoveredCurvePoint.gainPercent.toFixed(1)}% vs Q1
                    </div>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
