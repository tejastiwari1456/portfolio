import React, { useEffect } from 'react';
import {
  SECTION_COLOR_STOPS,
  sampleScrollBackground,
  type PositionedColorStop,
} from '../../utils/sectionAtmosphere';

export interface ScrollBackgroundShiftProps {
  theme: 'dark' | 'light';
}

/**
 * Continuously interpolates the CSS custom property `--scroll-bg` on `:root`
 * as the user scrolls from section to section (dark: #0A0A0B <-> #0F0F12 <-> #0D1108).
 * Writes directly to the root CSS variable on rAF without triggering React re-renders.
 */
export const ScrollBackgroundShift: React.FC<ScrollBackgroundShiftProps> = ({
  theme,
}) => {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const root = document.documentElement;
    const prefersReduced = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const initialColor =
      theme === 'dark'
        ? SECTION_COLOR_STOPS[0].dark
        : SECTION_COLOR_STOPS[0].light;

    if (prefersReduced) {
      root.style.setProperty('--scroll-bg', initialColor);
      root.dataset.scrollBg = initialColor;
      return;
    }

    let stops: PositionedColorStop[] = [];
    let rafId = 0;

    const measureStops = () => {
      const scrollY = window.scrollY;
      const viewportMid = window.innerHeight * 0.45;
      const measured: PositionedColorStop[] = [];

      for (const stop of SECTION_COLOR_STOPS) {
        const el = document.querySelector<HTMLElement>(stop.selector);
        if (!el) continue;
        const isFixedFooter =
          stop.id === 'footer' && getComputedStyle(el).position === 'fixed';
        const anchorEl = isFixedFooter
          ? document.querySelector<HTMLElement>('#main-content') ?? el
          : el;
        const rect = anchorEl.getBoundingClientRect();
        const anchorY =
          stop.id === 'hero'
            ? 0
            : isFixedFooter
              ? Math.max(0, rect.bottom + scrollY)
              : Math.max(0, rect.top + scrollY - viewportMid * 0.35);

        measured.push({
          y: anchorY,
          color: theme === 'dark' ? stop.dark : stop.light,
        });
      }

      // Ensure monotonically increasing anchor positions
      measured.sort((a, b) => a.y - b.y);
      stops = measured;
    };

    const applyColor = () => {
      rafId = 0;
      if (stops.length === 0) measureStops();
      const color = sampleScrollBackground(window.scrollY, stops);
      root.style.setProperty('--scroll-bg', color);
      root.dataset.scrollBg = color;
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(applyColor);
    };

    const handleResize = () => {
      measureStops();
      scheduleUpdate();
    };

    measureStops();
    applyColor();

    // Re-measure once fonts/GSAP pin spacers settle
    const settleTimer = window.setTimeout(() => {
      measureStops();
      scheduleUpdate();
    }, 650);

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            measureStops();
            scheduleUpdate();
          })
        : null;
    observer?.observe(document.body);

    return () => {
      window.clearTimeout(settleTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', handleResize);
      observer?.disconnect();
    };
  }, [theme]);

  return null;
};
