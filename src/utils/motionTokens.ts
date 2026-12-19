/**
 * Unified Motion Language — single source of truth for Lenis, GSAP ScrollTrigger,
 * and Framer Motion (motion/react) across the portfolio.
 *
 * Rules:
 * - Primary easing: cubic-bezier(0.22, 1, 0.36, 1) (expo-out)
 * - Secondary easing: cubic-bezier(0.65, 0, 0.35, 1)
 * - Durations: micro 0.2s, standard 0.6s, hero/large reveals 1.0–1.2s
 * - Stagger: 0.06–0.1s between siblings
 * - Reveal distance: 40px maximum (never more)
 * - Properties: transform and opacity only for 60fps compositor rendering
 */

export type CubicBezierTuple = readonly [number, number, number, number];

export const MOTION_EASE = {
  primary: [0.22, 1, 0.36, 1] as CubicBezierTuple,
  secondary: [0.65, 0, 0.35, 1] as CubicBezierTuple,
  primaryCss: 'cubic-bezier(0.22, 1, 0.36, 1)',
  secondaryCss: 'cubic-bezier(0.65, 0, 0.35, 1)',
} as const;

export const MOTION_DURATION = {
  micro: 0.2,
  standard: 0.6,
  hero: 1.1,
  heroMin: 1.0,
  heroMax: 1.2,
} as const;

export const MOTION_STAGGER = {
  tight: 0.06,
  default: 0.08,
  relaxed: 0.1,
} as const;

export const MOTION_DISTANCE = {
  reveal: 40,
  maxReveal: 40,
  subtle: 20,
} as const;

export const MOTION_SPRINGS = {
  magnetic: {
    type: 'spring' as const,
    stiffness: 320,
    damping: 22,
    mass: 0.55,
  },
  standard: {
    type: 'spring' as const,
    stiffness: 260,
    damping: 32,
    mass: 0.9,
  },
  slide: {
    type: 'spring' as const,
    stiffness: 310,
    damping: 34,
    mass: 0.85,
  },
  control: {
    type: 'spring' as const,
    stiffness: 420,
    damping: 34,
    mass: 0.75,
  },
} as const;

/**
 * Clamps any reveal travel offset so it never exceeds the 40px budget.
 */
export function clampRevealDistance(distance: number): number {
  if (!Number.isFinite(distance)) return MOTION_DISTANCE.reveal;
  return Math.max(
    -MOTION_DISTANCE.maxReveal,
    Math.min(MOTION_DISTANCE.maxReveal, distance)
  );
}

/**
 * Evaluates a CSS cubic-bezier(x1, y1, x2, y2) curve accurately for Lenis & GSAP.
 */
export function createCubicBezierEase(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): (t: number) => number {
  const sampleCurveX = (u: number) =>
    ((1 - 3 * x2 + 3 * x1) * u + (3 * x2 - 6 * x1)) * u * u + 3 * x1 * u;
  const sampleCurveY = (u: number) =>
    ((1 - 3 * y2 + 3 * y1) * u + (3 * y2 - 6 * y1)) * u * u + 3 * y1 * u;
  const sampleDerivativeX = (u: number) =>
    (3 * (1 - 3 * x2 + 3 * x1) * u + 2 * (3 * x2 - 6 * x1)) * u + 3 * x1;

  return (t: number): number => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let u = t;
    for (let i = 0; i < 6; i += 1) {
      const err = sampleCurveX(u) - t;
      if (Math.abs(err) < 1e-5) break;
      const dx = sampleDerivativeX(u);
      if (Math.abs(dx) < 1e-6) break;
      u -= err / dx;
    }
    return sampleCurveY(Math.max(0, Math.min(1, u)));
  };
}

export const PRIMARY_EASE_FN = createCubicBezierEase(...MOTION_EASE.primary);
export const SECONDARY_EASE_FN = createCubicBezierEase(...MOTION_EASE.secondary);

/**
 * Computes radius-bounded magnetic cursor pull offset.
 * Returns { x: 0, y: 0 } when pointer is outside the activation radius.
 */
export function computeMagneticOffset(
  dx: number,
  dy: number,
  radius: number,
  strength: number
): { x: number; y: number } {
  if (radius <= 0 || strength <= 0) return { x: 0, y: 0 };
  const dist = Math.hypot(dx, dy);
  if (dist > radius || dist === 0) return { x: 0, y: 0 };
  // Smooth falloff inside radius so attraction feels organic near the edge
  const proximity = 1 - dist / radius;
  const factor = strength * (0.45 + 0.55 * proximity);
  return {
    x: Number((dx * factor).toFixed(3)),
    y: Number((dy * factor).toFixed(3)),
  };
}

/**
 * Splits text cleanly for <SplitText> animations while preserving natural breaks.
 */
export function splitTextTokens(
  text: string,
  mode: 'lines' | 'chars'
): string[] {
  if (!text) return [];
  if (mode === 'lines') {
    return text.split('\n').filter((line) => line.length > 0);
  }
  return Array.from(text);
}

/**
 * Computes symmetric GSAP ScrollTrigger parallax travel distance in px.
 */
export function computeParallaxRange(speed: number, baseTravel = 40): number {
  if (!Number.isFinite(speed) || !Number.isFinite(baseTravel)) return 0;
  return Number((speed * baseTravel).toFixed(2));
}
