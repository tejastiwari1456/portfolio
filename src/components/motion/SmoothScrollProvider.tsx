import React, { createContext, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'motion/react';
import { MOTION_DURATION, PRIMARY_EASE_FN } from '../../utils/motionTokens';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  reducedMotion: boolean;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: (target) => {
    if (typeof window === 'undefined') return;
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'auto' });
    } else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView({ behavior: 'auto' });
    } else {
      target.scrollIntoView({ behavior: 'auto' });
    }
  },
  reducedMotion: false,
});

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}

/**
 * Provides Lenis smooth scrolling synchronized with GSAP ScrollTrigger.
 * - lenis.on('scroll', ScrollTrigger.update)
 * - gsap.ticker drives lenis.raf
 * - Automatically disables Lenis smooth scroll under prefers-reduced-motion
 * - Cleans up all listeners, ticker callbacks, and ScrollTriggers on unmount
 */
export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const prefersReduced = Boolean(useReducedMotion());
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;

    if (prefersReduced) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      root.dataset.lenisReady = 'reduced';
      ScrollTrigger.refresh();
      return () => {
        delete root.dataset.lenisReady;
      };
    }

    const lenis = new Lenis({
      duration: MOTION_DURATION.hero,
      easing: PRIMARY_EASE_FN,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.25,
    });
    lenisRef.current = lenis;

    // Keep ScrollTrigger strictly synced to Lenis virtual scroll position
    lenis.on('scroll', ScrollTrigger.update);

    // Drive Lenis from GSAP's unified RAF ticker
    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Handle hash anchor links cleanly through Lenis
    const onAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const section = document.querySelector(href) as HTMLElement | null;
      if (!section) return;

      e.preventDefault();
      lenis.scrollTo(section, { offset: 0 });
      window.history.pushState(null, '', href);
    };
    document.addEventListener('click', onAnchorClick);

    ScrollTrigger.refresh();
    root.dataset.lenisReady = 'true';

    // Recompute trigger bounds after child pin spacers and webfonts finish laying out
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 550);
    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      window.clearTimeout(refreshTimer);
      document.removeEventListener('click', onAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
      delete root.dataset.lenisReady;
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [prefersReduced]);

  const scrollTo = React.useCallback(
    (target: string | number | HTMLElement, offset = 0) => {
      const lenis = lenisRef.current;
      if (lenis && !prefersReduced) {
        lenis.scrollTo(target, { offset, force: true });
        return;
      }
      if (typeof target === 'number') {
        window.scrollTo({ top: Math.max(0, target + offset), behavior: 'auto' });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (el) {
          el.scrollIntoView({ behavior: 'auto' });
        }
      } else {
        target.scrollIntoView({ behavior: 'auto' });
      }
    },
    [prefersReduced]
  );

  const contextValue = React.useMemo(
    () => ({ scrollTo, reducedMotion: prefersReduced }),
    [scrollTo, prefersReduced]
  );

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      {children}
    </SmoothScrollContext.Provider>
  );
};
