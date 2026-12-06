import React, { useRef } from 'react';
import { motion, MotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export type DepthLayerId = 'backdrop' | 'midground' | 'foreground' | 'accent';

export interface LayerSpec {
  id: DepthLayerId;
  depthIndex: number;
  zIndex: number;
  yOffset: MotionValue<number>;
  scale: MotionValue<number>;
  className: string;
}

export interface LayersPresetOptions {
  scrollYProgress: MotionValue<number>;
  intensity?: 'subtle' | 'medium';
}

/**
 * Computes multi-plane depth layers (`backdrop`, `midground`, `foreground`, `accent`)
 * synchronized to container scroll progress for subtle spatial separation.
 */
export function getLayers({
  scrollYProgress,
  intensity = 'subtle',
}: LayersPresetOptions): Record<DepthLayerId, LayerSpec> {
  const factor = intensity === 'medium' ? 1.45 : 1;

  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.25,
  });

  const backdropY = useTransform(smooth, [0, 1], [-18 * factor, 18 * factor]);
  const midgroundY = useTransform(smooth, [0, 1], [-10 * factor, 10 * factor]);
  const foregroundY = useTransform(smooth, [0, 1], [4 * factor, -4 * factor]);
  const accentY = useTransform(smooth, [0, 1], [14 * factor, -14 * factor]);

  const backdropScale = useTransform(smooth, [0, 0.5, 1], [0.99, 1, 0.995]);
  const midgroundScale = useTransform(smooth, [0, 1], [1, 1]);
  const foregroundScale = useTransform(smooth, [0, 1], [1, 1]);
  const accentScale = useTransform(smooth, [0, 0.5, 1], [0.98, 1, 1.02]);

  return {
    backdrop: {
      id: 'backdrop',
      depthIndex: 0,
      zIndex: 0,
      yOffset: backdropY,
      scale: backdropScale,
      className: 'pointer-events-none select-none',
    },
    midground: {
      id: 'midground',
      depthIndex: 1,
      zIndex: 10,
      yOffset: midgroundY,
      scale: midgroundScale,
      className: 'relative',
    },
    foreground: {
      id: 'foreground',
      depthIndex: 2,
      zIndex: 20,
      yOffset: foregroundY,
      scale: foregroundScale,
      className: 'relative',
    },
    accent: {
      id: 'accent',
      depthIndex: 3,
      zIndex: 30,
      yOffset: accentY,
      scale: accentScale,
      className: 'relative',
    },
  };
}

interface LayeredStageProps {
  children: (layers: Record<DepthLayerId, LayerSpec>, reducedMotion: boolean) => React.ReactNode;
  className?: string;
  intensity?: 'subtle' | 'medium';
}

/**
 * Container component providing scroll-synchronized multi-plane layers via `getLayers`.
 */
export const LayeredStage: React.FC<LayeredStageProps> = ({
  children,
  className = '',
  intensity = 'subtle',
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  const layers = getLayers({ scrollYProgress, intensity });

  return (
    <div ref={stageRef} className={`relative ${className}`}>
      {children(layers, prefersReducedMotion)}
    </div>
  );
};

interface LayerPlaneProps {
  layer: LayerSpec;
  reducedMotion?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const LayerPlane: React.FC<LayerPlaneProps> = ({
  layer,
  reducedMotion = false,
  className = '',
  children,
}) => {
  if (reducedMotion) {
    return (
      <div style={{ zIndex: layer.zIndex }} className={`${layer.className} ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      style={{
        y: layer.yOffset,
        scale: layer.scale,
        zIndex: layer.zIndex,
        willChange: 'transform',
      }}
      className={`${layer.className} ${className}`}
    >
      {children}
    </motion.div>
  );
};
