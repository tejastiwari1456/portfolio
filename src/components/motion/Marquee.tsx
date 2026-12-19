import React from 'react';
import { useReducedMotion } from 'motion/react';

export interface MarqueeProps {
  children: React.ReactNode;
  direction?: 'left' | 'right';
  speedSeconds?: number;
  pauseOnHover?: boolean;
  edgeFade?: boolean;
  className?: string;
  gapClassName?: string;
  ariaLabel?: string;
}

/**
 * Compositor-only seamless infinite marquee using dual translated tracks.
 * Pauses cleanly on hover (optional) and under prefers-reduced-motion.
 */
export const Marquee: React.FC<MarqueeProps> = ({
  children,
  direction = 'left',
  speedSeconds = 48,
  pauseOnHover = true,
  edgeFade = true,
  className = '',
  gapClassName = 'gap-7 sm:gap-11 pr-7 sm:pr-11',
  ariaLabel,
}) => {
  const prefersReduced = Boolean(useReducedMotion());
  const trackAnimationClass =
    direction === 'right' ? 'animate-marquee-right' : 'animate-marquee-left';

  return (
    <div
      aria-label={ariaLabel}
      className={`relative w-full overflow-hidden ${pauseOnHover ? 'marquee-pause-on-hover' : ''} ${className}`}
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
        className={`flex w-max items-center ${prefersReduced ? '' : trackAnimationClass}`}
        style={
          prefersReduced
            ? undefined
            : {
                animationDuration: `${Math.max(4, speedSeconds)}s`,
              }
        }
      >
        <div className={`flex shrink-0 items-center ${gapClassName}`}>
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
