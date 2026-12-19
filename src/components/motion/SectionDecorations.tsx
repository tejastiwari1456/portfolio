import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useInView, useReducedMotion } from 'motion/react';
import { computeScrambleFrame } from '../../utils/sectionAtmosphere';

gsap.registerPlugin(ScrollTrigger);

export interface SectionTopRuleProps {
  className?: string;
}

/**
 * Thin electric-lime hairline across the top edge of a section that draws
 * itself left-to-right (scaleX 0 -> 1) when the section enters view.
 */
export const SectionTopRule: React.FC<SectionTopRuleProps> = ({
  className = '',
}) => {
  const lineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = Boolean(useReducedMotion());

  useLayoutEffect(() => {
    const el = lineRef.current;
    if (!el) return;

    if (prefersReduced) {
      gsap.set(el, { scaleX: 1, opacity: 1 });
      el.dataset.drawn = 'true';
      return;
    }

    el.dataset.drawn = 'false';

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
            onEnter: () => {
              el.dataset.drawn = 'true';
            },
          },
        }
      );
    }, el);

    return () => {
      ctx.revert();
    };
  }, [prefersReduced]);

  return (
    <div
      ref={lineRef}
      aria-hidden="true"
      data-testid="section-top-line"
      data-drawn={prefersReduced ? 'true' : 'false'}
      style={{ transform: prefersReduced ? 'scaleX(1)' : 'scaleX(0)' }}
      className={`pointer-events-none absolute inset-x-0 top-0 h-[1.5px] z-20 origin-left bg-gradient-to-r from-[#3D5A00]/80 via-[#3D5A00] to-transparent dark:from-[#C6F432] dark:via-[#C6F432]/75 dark:to-transparent ${className}`}
    />
  );
};

export interface GhostSectionNumberProps {
  /** Two-digit section numeral, e.g. "01" through "06". */
  number: string;
  className?: string;
}

/**
 * Large display ghost section number (01–06) placed behind each section
 * heading at 5% opacity with subtle ScrollTrigger vertical parallax.
 */
export const GhostSectionNumber: React.FC<GhostSectionNumberProps> = ({
  number,
  className = '',
}) => {
  const anchorRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const prefersReduced = Boolean(useReducedMotion());

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const numEl = numberRef.current;
    if (!anchor || !numEl) return;

    if (prefersReduced) {
      gsap.set(numEl, { clearProps: 'transform,willChange' });
      return;
    }

    const triggerEl = anchor.closest('section') ?? anchor;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        numEl,
        { y: -38 },
        {
          y: 38,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
            onToggle: ({ isActive }) => {
              numEl.style.willChange = isActive ? 'transform' : '';
            },
          },
        }
      );
    }, anchor);

    return () => {
      ctx.revert();
      numEl.style.willChange = '';
    };
  }, [prefersReduced]);

  return (
    <div
      ref={anchorRef}
      aria-hidden="true"
      data-testid="ghost-section-number"
      data-section-number={number}
      className={`pointer-events-none select-none absolute -top-10 -left-3 sm:-top-14 sm:-left-6 lg:-top-16 lg:-left-8 z-0 leading-none ${className}`}
    >
      <span
        ref={numberRef}
        data-testid="ghost-section-number-glyph"
        className="block font-display font-bold tabular-nums tracking-[-0.06em] leading-[0.82] text-[#0A0A0B] dark:text-[#F4F4F5] opacity-[0.05] text-[clamp(112px,16vw,220px)]"
      >
        {number}
      </span>
    </div>
  );
};

export interface ScrambleEyebrowProps {
  text: string;
  className?: string;
  durationMs?: number;
}

/**
 * Mono eyebrow label that runs a subtle left-to-right character scramble
 * once when entering the viewport, while exposing the exact readable label
 * to assistive technologies at all times.
 */
export const ScrambleEyebrow: React.FC<ScrambleEyebrowProps> = ({
  text,
  className = '',
  durationMs = 680,
}) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const isInView = useInView(ref, { once: true, amount: 0.45 });
  const [displayText, setDisplayText] = useState(text);
  const [phase, setPhase] = useState<'idle' | 'active' | 'done'>(
    prefersReduced ? 'done' : 'idle'
  );
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayText(text);
      setPhase('done');
      return;
    }

    if (!isInView || hasPlayedRef.current) return;
    hasPlayedRef.current = true;
    setPhase('active');

    let rafId = 0;
    let frameCounter = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      frameCounter += 1;

      if (progress >= 1) {
        setDisplayText(text);
        setPhase('done');
        return;
      }

      setDisplayText(computeScrambleFrame(text, progress, frameCounter));
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isInView, prefersReduced, text, durationMs]);

  return (
    <p
      ref={ref}
      aria-label={text}
      data-testid="scramble-eyebrow"
      data-scramble-state={phase}
      data-target-text={text}
      className={className}
    >
      <span aria-hidden="true">{displayText}</span>
    </p>
  );
};
