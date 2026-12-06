import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface ParallaxHeroImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  overlayClassName?: string;
  intensity?: 'subtle' | 'medium';
  mode?: 'full' | 'card';
}

export const ParallaxHeroImage: React.FC<ParallaxHeroImageProps> = ({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  className = '',
  imgClassName = 'object-cover object-center',
  loading = 'eager',
  decoding = 'sync',
  fetchPriority = 'high',
  overlayClassName,
  intensity = 'medium',
  mode = 'card',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(false);
    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [src]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: mode === 'full' ? ['start start', 'end start'] : ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.2,
  });

  const yRange =
    mode === 'full'
      ? intensity === 'medium'
        ? ['-3%', '5%']
        : ['-2%', '4%']
      : intensity === 'medium'
        ? ['-9%', '9%']
        : ['-5%', '5%'];

  const scaleRange = mode === 'full' ? [1.08, 1.14] : [1.18, 1.18];

  const y = useTransform(smoothProgress, [0, 1], yRange);
  const scale = useTransform(smoothProgress, [0, 1], scaleRange);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[var(--theme-band-surface)] skeleton-shimmer z-0"
        />
      )}
      <motion.img
        ref={imgRef}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setIsLoaded(true)}
        style={
          prefersReducedMotion
            ? undefined
            : {
                y,
                scale,
                willChange: 'transform',
              }
        }
        className={`w-full h-full ${imgClassName} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {overlayClassName && (
        <div aria-hidden="true" className={`absolute inset-0 pointer-events-none ${overlayClassName}`} />
      )}
    </div>
  );
};
