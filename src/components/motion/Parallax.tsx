import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'motion/react';
import { computeParallaxRange } from '../../utils/motionTokens';

gsap.registerPlugin(ScrollTrigger);

export interface ParallaxProps {
  children: React.ReactNode;
  /** Relative vertical scroll speed multiplier (e.g., -0.35 drifts upward subtly, 0.35 downward). */
  speed?: number;
  /** Base pixel travel budget multiplied by speed (defaults to 40px). */
  baseTravel?: number;
  className?: string;
}

/**
 * GSAP ScrollTrigger-powered parallax wrapper synced to Lenis.
 * Animates only transform (y) and cleans up all ScrollTriggers on unmount.
 * Completely disabled under prefers-reduced-motion.
 */
export const Parallax: React.FC<ParallaxProps> = ({
  children,
  speed = 0.25,
  baseTravel = 40,
  className = '',
}) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = Boolean(useReducedMotion());

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    if (prefersReduced || speed === 0) {
      gsap.set(inner, { clearProps: 'transform,willChange' });
      return;
    }

    const travel = computeParallaxRange(speed, baseTravel);
    if (travel === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { y: -travel },
        {
          y: travel,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: outer,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
            onToggle: ({ isActive }) => {
              inner.style.willChange = isActive ? 'transform' : '';
            },
          },
        }
      );
    }, outer);

    return () => {
      ctx.revert();
      inner.style.willChange = '';
    };
  }, [prefersReduced, speed, baseTravel]);

  return (
    <div ref={outerRef} className={className} data-parallax={prefersReduced ? 'disabled' : 'active'}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
};
