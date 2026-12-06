import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_DATA } from '../servicesData';
import { ScrollReveal } from '../../../shared/ui/ScrollReveal';
import { usePrefersReducedMotion } from '../../../shared/hooks/usePrefersReducedMotion';

interface ExpandingServiceColumnsProps {
  className?: string;
  showSectionHeader?: boolean;
}

export const ExpandingServiceColumns: React.FC<ExpandingServiceColumnsProps> = ({
  className = '',
  showSectionHeader = true,
}) => {
  const navigate = useNavigate();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleServiceClick = (serviceId: string) => {
    navigate(`/services/${serviceId}`);
  };

  return (
    <section className={`w-full overflow-hidden bg-[var(--theme-bg)] text-[var(--theme-text)] ${className}`}>
      {showSectionHeader && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 sm:mb-6">
          <ScrollReveal
            direction="up"
            variant="appear"
            distance={14}
            duration={0.5}
            className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-4 border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] transition-colors"
          >
            <div>
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] font-body block mb-1">
                Core Practice Areas
              </span>
              <h2 className="text-fluid-h2 font-medium font-heading text-[var(--theme-text)]">
                Precision Financial Architecture
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] max-w-md font-body font-light">
              Hover over any column to reveal the practice scope, or click to explore details.
            </p>
          </ScrollReveal>
        </div>
      )}

      {/*
        Full-bleed Horizontal 4-Column Accordion with staggered reveal
      */}
      <div className="w-full">
        <div className="w-full flex flex-col md:flex-row h-auto md:h-[430px] lg:h-[470px] gap-0 overflow-hidden border-y border-[var(--theme-border)]">
          {SERVICES_DATA.map((service, idx) => {
            const isHovered = hoveredId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleServiceClick(service.id)}
                className={`
                  relative cursor-pointer overflow-hidden transition-[flex-grow,flex-basis] duration-500 ease-out group select-none
                  h-[200px] sm:h-[220px] md:h-full
                  border-b border-white/15 last:border-b-0 md:border-b-0 md:border-r md:border-white/15 md:last:border-r-0
                  ${
                    hoveredId === null
                      ? 'md:flex-1'
                      : isHovered
                      ? 'md:flex-[3.2] lg:flex-[3.5]'
                      : 'md:flex-[0.75] lg:flex-[0.8]'
                  }
                `}
                role="button"
                tabIndex={0}
                aria-label={`Explore ${service.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleServiceClick(service.id);
                  }
                }}
              >
                {/* Image-filled column background */}
                <img
                  src={service.image}
                  alt={service.title}
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Deep Navy to Blue-Purple Interactive Scrim */}
                <div
                  className={`absolute inset-0 transition-colors duration-500 ${
                    isHovered
                      ? 'bg-gradient-to-t from-[#0D1A26]/90 via-[#1E295B]/60 to-[#4C1D95]/30'
                      : 'bg-gradient-to-t from-[#0D1A26]/85 via-[#142536]/65 to-[#142536]/55'
                  }`}
                />

                {/* Content Inside Column */}
                <div className="relative z-10 w-full h-full p-6 sm:p-7 lg:p-8 flex flex-col justify-end text-white">
                  <div className="flex items-end justify-between gap-4 w-full">
                    <div className="flex items-end gap-4 sm:gap-5 min-w-0">
                      <span
                        className={`font-body font-bold tracking-tight tabular-nums leading-none transition-all duration-500 origin-bottom-left inline-block shrink-0 ${
                          isHovered
                            ? 'text-4xl sm:text-5xl md:rotate-0 translate-y-0 text-indigo-200'
                            : 'text-3xl sm:text-4xl lg:text-5xl md:-rotate-90 md:translate-x-8 md:translate-y-1 text-white'
                        }`}
                      >
                        {service.index}
                      </span>

                      <div
                        className={`transition-all duration-400 min-w-0 ${
                          isHovered
                            ? 'opacity-100 translate-y-0 max-w-md'
                            : 'opacity-100 md:opacity-0 md:max-w-0 md:overflow-hidden md:translate-y-2'
                        }`}
                      >
                        <h3 className="text-lg sm:text-xl lg:text-2xl font-medium font-body text-white leading-snug">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-indigo-100 font-light mt-1 line-clamp-1">
                          {service.headline}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`w-6 h-6 text-purple-200 shrink-0 transition-all duration-400 ${
                        isHovered
                          ? 'opacity-100 translate-x-0'
                          : 'opacity-100 md:opacity-0 md:-translate-x-2'
                      }`}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
