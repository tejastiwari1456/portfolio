import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  type MarqueeDirection,
  resolveMarqueeDirection,
  wrapMarqueeOffset,
} from '../../utils/heroScene';

export interface MarqueeProps {
  children: React.ReactNode;
  direction?: 'left' | 'right';
  speedSeconds?: number;
  /** When true, smoothly reverses travel direction based on scroll direction without jumping. */
  reverseOnScroll?: boolean;
  pauseOnHover?: boolean;
  edgeFade?: boolean;
  className?: string;
  gapClassName?: string;
  ariaLabel?: string;
}

/**
 * Compositor-only seamless infinite marquee using dual translated tracks.
 * Supports smooth zero-jump scroll-direction reversal via rAF translate3d.
 * Pauses cleanly on hover (optional) and under prefers-reduced-motion.
 */
export const Marquee: React.FC<MarqueeProps> = ({
  children,
  direction = 'left',
  speedSeconds = 48,
  reverseOnScroll = false,
  pauseOnHover = true,
  edgeFade = true,
  className = '',
  gapClassName = 'gap-7 sm:gap-11 pr-7 sm:pr-11',
  ariaLabel,
}) => {
  const prefersReduced = Boolean(useReducedMotion());
  const outerRef = useRef<HTMLDivElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const primaryTrackRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const directionRef = useRef<MarqueeDirection>(direction === 'right' ? 1 : -1);
  const offsetRef = useRef(0);
  const [activeDirLabel, setActiveDirLabel] = useState<'left' | 'right'>(direction);

  useEffect(() => {
    if (!reverseOnScroll || prefersReduced) return;

    const trackEl = trackWrapperRef.current;
    const primaryEl = primaryTrackRef.current;
    if (!trackEl || !primaryEl) return;

    let rafId: number | null = null;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let trackWidth = primaryEl.getBoundingClientRect().width || 1;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      const nextDir = resolveMarqueeDirection(delta, directionRef.current);
      if (nextDir !== directionRef.current) {
        directionRef.current = nextDir;
        setActiveDirLabel(nextDir === -1 ? 'left' : 'right');
      }
    };

    const onResize = () => {
      const measured = primaryEl.getBoundingClientRect().width;
      if (measured > 0) trackWidth = measured;
    };

    const tick = (now: number) => {
      const dtSec = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!isHoveredRef.current && !document.hidden) {
        const pxPerSec = trackWidth / Math.max(6, speedSeconds);
        offsetRef.current = wrapMarqueeOffset(
          offsetRef.current + directionRef.current * pxPerSec * dtSec,
          trackWidth
        );
        trackEl.style.transform = `translate3d(${offsetRef.current.toFixed(2)}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(onResize)
        : null;
    ro?.observe(primaryEl);

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      ro?.disconnect();
    };
  }, [reverseOnScroll, prefersReduced, speedSeconds]);

  const useCssAnimation = !reverseOnScroll && !prefersReduced;
  const trackAnimationClass =
    direction === 'right' ? 'animate-marquee-right' : 'animate-marquee-left';

  return (
    <div
      ref={outerRef}
      aria-label={ariaLabel}
      data-marquee-direction={activeDirLabel}
      onMouseEnter={() => {
        if (pauseOnHover) isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className={`relative w-full overflow-hidden ${pauseOnHover && useCssAnimation ? 'marquee-pause-on-hover' : ''} ${className}`}
      style={
        edgeFade
          ? {
              maskImage:
                'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
            }
          : undefined
      }
    >
      <div
        ref={trackWrapperRef}
        className={`flex w-max items-center ${useCssAnimation ? trackAnimationClass : ''} ${reverseOnScroll && !prefersReduced ? 'will-change-transform' : ''}`}
        style={
          useCssAnimation
            ? { animationDuration: `${Math.max(4, speedSeconds)}s` }
            : undefined
        }
      >
        <div
          ref={primaryTrackRef}
          className={`flex shrink-0 items-center ${gapClassName}`}
        >
          {children}
        </div>
        <div
          aria-hidden="true"
          className={`flex shrink-0 items-center ${gapClassName}`}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
