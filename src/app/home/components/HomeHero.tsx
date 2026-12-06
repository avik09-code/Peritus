import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MEDIA } from '../../../assets/media';
import { ParallaxHeroImage } from '../../../shared/ui/ParallaxHeroImage';

export const HomeHero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative w-full h-[calc(100vh-64px)] sm:h-[calc(100vh-68px)] min-h-[500px] max-h-[920px] bg-[var(--theme-band)] overflow-hidden border-b border-[var(--theme-border)]">
      <h1 className="sr-only">
        Peritus Business Solutions — Virtual CFO, Accounting, Process Consultancy &amp; Indian Statutory Compliance
      </h1>
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0.85, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-full relative"
      >
        <ParallaxHeroImage
          src={MEDIA.heroWorkstation1600}
          srcSet={MEDIA.heroWorkstationSrcSet}
          sizes="100vw"
          width={1600}
          height={900}
          loading="eager"
          fetchPriority="high"
          alt="Financial Analytics Dashboards & Executive Workstation"
          mode="full"
          intensity="medium"
          className="w-full h-full"
          overlayClassName="bg-gradient-to-t from-[#142536]/45 via-transparent to-transparent"
        />

        {/* Subtle Animated Ambient Gradient Mesh (Zero Contrast Interference) */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: [0.18, 0.28, 0.18],
                  scale: [1, 1.04, 1],
                }
          }
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background:
              'radial-gradient(60% 50% at 80% 25%, rgba(109, 40, 217, 0.26), transparent 70%), radial-gradient(50% 45% at 15% 75%, rgba(37, 99, 235, 0.24), transparent 70%)',
          }}
        />

        {/* Faint Ambient Financial Trend Curve */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-48 sm:h-64 opacity-20"
        >
          <motion.path
            d="M 0 360 C 180 340, 260 280, 420 290 C 580 300, 680 210, 840 190 C 980 172, 1090 110, 1200 72"
            fill="none"
            stroke="rgba(167, 139, 250, 0.6)"
            strokeWidth="2"
            initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.path
            d="M 0 390 C 200 375, 340 330, 520 335 C 700 340, 830 255, 980 230 C 1080 212, 1150 170, 1200 148"
            fill="none"
            stroke="rgba(96, 165, 250, 0.45)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
      </motion.div>
    </section>
  );
};
