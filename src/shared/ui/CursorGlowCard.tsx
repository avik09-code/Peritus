import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface CursorGlowCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Adds a restrained pointer-tracking ambient glow inside rectangular cards
 * on fine-pointer desktop devices, automatically disabled on touch screens
 * and when prefers-reduced-motion is enabled.
 */
export const CursorGlowCard: React.FC<CursorGlowCardProps> = ({
  children,
  className = '',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [allowPointerGlow, setAllowPointerGlow] = useState(false);
  const [coords, setCoords] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      setAllowPointerGlow(false);
      return;
    }

    const pointerQuery = window.matchMedia('(pointer: fine) and (hover: hover)');
    const update = () => setAllowPointerGlow(pointerQuery.matches && !prefersReducedMotion);
    update();

    pointerQuery.addEventListener?.('change', update);
    return () => pointerQuery.removeEventListener?.('change', update);
  }, [prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!allowPointerGlow || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  const handleMouseLeave = () => {
    if (!allowPointerGlow) return;
    setCoords((prev) => ({ ...prev, visible: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      {allowPointerGlow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-200 z-0"
          style={{
            opacity: coords.visible ? 1 : 0,
            background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, var(--theme-purple-glow), transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
