import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import {
  MOTION_SPRINGS,
  computeMagneticOffset,
} from '../../utils/motionTokens';

export interface MagneticProps {
  children: React.ReactNode;
  /** Activation radius in pixels around the element's center. */
  radius?: number;
  /** Pull strength multiplier (0–1). */
  strength?: number;
  className?: string;
}

/**
 * Radius-aware magnetic wrapper that gently pulls an element toward the cursor
 * while inside the activation radius and springs cleanly back on exit.
 * Disabled on touch/coarse pointers and under prefers-reduced-motion.
 */
export const Magnetic: React.FC<MagneticProps> = ({
  children,
  radius = 120,
  strength = 0.28,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const [isActive, setIsActive] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, MOTION_SPRINGS.magnetic);
  const springY = useSpring(y, MOTION_SPRINGS.magnetic);

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') {
      x.set(0);
      y.set(0);
      setIsActive(false);
      return;
    }

    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    if (isCoarse) return;

    let rafId = 0;
    let latestEvent: PointerEvent | null = null;

    const update = () => {
      rafId = 0;
      const e = latestEvent;
      const el = ref.current;
      if (!e || !el) return;
      if (e.pointerType === 'touch') return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const offset = computeMagneticOffset(dx, dy, radius, strength);

      if (offset.x !== 0 || offset.y !== 0) {
        x.set(offset.x);
        y.set(offset.y);
        setIsActive(true);
      } else {
        x.set(0);
        y.set(0);
        setIsActive(false);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      latestEvent = e;
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onPointerLeaveWindow = () => {
      x.set(0);
      y.set(0);
      setIsActive(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeaveWindow);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeaveWindow);
    };
  }, [prefersReduced, radius, strength, x, y]);

  return (
    <motion.div
      ref={ref}
      style={
        prefersReduced
          ? undefined
          : {
              x: springX,
              y: springY,
              willChange: isActive ? 'transform' : undefined,
            }
      }
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
};
