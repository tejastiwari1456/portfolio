/**
 * Pure geometry, clamping, and scroll math helpers for the interactive Hero scene.
 * Zero DOM/React dependencies so behavior is deterministically unit-tested.
 */

export const HERO_SCENE_LIMITS = {
  maxDpr: 1.5,
  maxParallaxPx: 20,
  spotlightRadiusPx: 400,
  maxTiltDeg: 8,
  stackMinScale: 0.92,
  stackMaxBlurPx: 6,
  stackMaxShiftPx: -56,
  stackMinOpacity: 0.72,
} as const;

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

/**
 * Caps canvas devicePixelRatio strictly at 1.5 to stay lightweight and crisp.
 */
export function capDpr(
  rawDpr: number,
  maxDpr: number = HERO_SCENE_LIMITS.maxDpr
): number {
  if (!Number.isFinite(rawDpr) || rawDpr <= 0) return 1;
  return Math.min(rawDpr, Math.max(1, maxDpr));
}

/**
 * Maps normalized cursor coordinates (-1..1) to a bounded parallax offset (max 20px).
 */
export function computeParallaxDepthOffset(
  nx: number,
  ny: number,
  depth = 1,
  maxOffset: number = HERO_SCENE_LIMITS.maxParallaxPx
): { x: number; y: number } {
  const safeDepth = clamp(depth, 0, 1);
  const limit = Math.max(0, maxOffset);
  const cx = clamp(nx, -1, 1);
  const cy = clamp(ny, -1, 1);
  return {
    x: Number((cx * limit * safeDepth).toFixed(3)),
    y: Number((cy * limit * safeDepth).toFixed(3)),
  };
}

/**
 * Maps normalized pointer offsets relative to the portrait center (-1..1)
 * to subtle 3D tilt angles strictly bounded to ±8 degrees.
 */
export function computeTiltAngles(
  nx: number,
  ny: number,
  maxDeg: number = HERO_SCENE_LIMITS.maxTiltDeg
): { rotateX: number; rotateY: number } {
  const limit = Math.max(0, maxDeg);
  const cx = clamp(nx, -1, 1);
  const cy = clamp(ny, -1, 1);
  return {
    // Tilt toward cursor: moving cursor down tilts bottom closer (negative rotateX)
    rotateX: Number((-cy * limit).toFixed(3)),
    rotateY: Number((cx * limit).toFixed(3)),
  };
}

export type MarqueeDirection = 1 | -1;

/**
 * Determines marquee travel direction from scroll delta.
 * Returns -1 (left) when scrolling down, +1 (right) when scrolling up.
 * Ignores tiny jitter (|deltaY| < 1).
 */
export function resolveMarqueeDirection(
  deltaY: number,
  current: MarqueeDirection
): MarqueeDirection {
  if (!Number.isFinite(deltaY) || Math.abs(deltaY) < 1) return current;
  return deltaY > 0 ? -1 : 1;
}

/**
 * Wraps a continuous horizontal marquee offset cleanly inside [-trackWidth, 0).
 */
export function wrapMarqueeOffset(offset: number, trackWidth: number): number {
  if (!Number.isFinite(offset) || !Number.isFinite(trackWidth) || trackWidth <= 0) {
    return 0;
  }
  const mod = offset % trackWidth;
  return mod > 0 ? mod - trackWidth : mod === 0 ? 0 : mod;
}

/**
 * Computes sticky stacking transform values for the Hero as About slides over it.
 */
export function computeHeroStackingValues(
  scrollY: number,
  viewportHeight: number
): {
  progress: number;
  scale: number;
  yPx: number;
  blurPx: number;
  opacity: number;
} {
  const vh = Number.isFinite(viewportHeight) && viewportHeight > 0 ? viewportHeight : 900;
  const sy = Number.isFinite(scrollY) ? Math.max(0, scrollY) : 0;
  const progress = clamp(sy / vh, 0, 1);
  const scale = Number(
    (1 - progress * (1 - HERO_SCENE_LIMITS.stackMinScale)).toFixed(4)
  );
  const yPx = Number((progress * HERO_SCENE_LIMITS.stackMaxShiftPx).toFixed(2));
  const blurPx = Number((progress * HERO_SCENE_LIMITS.stackMaxBlurPx).toFixed(2));
  const opacity = Number(
    (1 - progress * (1 - HERO_SCENE_LIMITS.stackMinOpacity)).toFixed(3)
  );
  return { progress, scale, yPx, blurPx, opacity };
}

/**
 * Splits a multi-line headline string into line arrays of trimmed words.
 */
export function splitHeadlineLinesIntoWords(text: string): string[][] {
  if (!text) return [];
  return text
    .split('\n')
    .map((line) => line.trim().split(/\s+/).filter(Boolean))
    .filter((words) => words.length > 0);
}
