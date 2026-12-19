/**
 * Pure timing, geometry, and session-guard helpers for the portfolio preloader.
 * Keeps total duration strictly under 2.2s while preserving crisp 0.04s char stagger
 * and a 1.0s expo-out split reveal.
 */

export const PRELOADER_STORAGE_KEY = 'portfolio_preloader_seen_v1';
export const PRELOADER_NAME = 'Tejas Tiwari.';

export const PRELOADER_TIMING = {
  charStaggerSec: 0.04,
  charDurationSec: 0.44,
  counterDurationMs: 1020,
  splitStartMs: 1100,
  splitDurationSec: 1.0,
  splitDurationMs: 1000,
  skipSplitDurationSec: 0.45,
  skipSplitDurationMs: 450,
  totalMaxMs: 2200,
} as const;

export type PreloaderPhase = 'intro' | 'splitting' | 'done';

export interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

/**
 * Returns total preloader runtime in milliseconds (intro + split).
 */
export function getPreloaderTotalMs(): number {
  return PRELOADER_TIMING.splitStartMs + PRELOADER_TIMING.splitDurationMs;
}

/**
 * Computes eased integer progress (0..100) for the bottom-corner mono counter.
 */
export function computeCounterValue(
  elapsedMs: number,
  durationMs: number = PRELOADER_TIMING.counterDurationMs
): number {
  if (!Number.isFinite(elapsedMs) || elapsedMs <= 0) return 0;
  if (!Number.isFinite(durationMs) || durationMs <= 0) return 100;
  const t = Math.max(0, Math.min(1, elapsedMs / durationMs));
  // Smooth easeOutQuart so numbers accelerate crisply then land softly on 100
  const eased = 1 - Math.pow(1 - t, 4);
  return Math.min(100, Math.round(eased * 100));
}

/**
 * Formats counter integer into fixed-width 3-digit or clean padded display string.
 */
export function formatCounter(value: number): string {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return String(clamped).padStart(3, '0');
}

/**
 * Computes SVG circle circumference for stroke-dashoffset ring drawing.
 */
export function computeRingCircumference(radius: number): number {
  if (!Number.isFinite(radius) || radius <= 0) return 0;
  return Number((2 * Math.PI * radius).toFixed(4));
}

/**
 * Computes the reveal delay in seconds for character index i.
 */
export function getPreloaderCharDelay(index: number): number {
  if (!Number.isFinite(index) || index <= 0) return 0;
  return Number((index * PRELOADER_TIMING.charStaggerSec).toFixed(3));
}

/**
 * Safely checks whether the preloader already ran in this browser session.
 */
export function hasSeenPreloader(storage: StorageLike | null | undefined): boolean {
  if (!storage) return false;
  try {
    return storage.getItem(PRELOADER_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Safely marks the preloader as completed for the current browser session.
 */
export function markPreloaderSeen(storage: StorageLike | null | undefined): void {
  if (!storage) return;
  try {
    storage.setItem(PRELOADER_STORAGE_KEY, '1');
  } catch {
    // Ignore storage quota or restricted iframe errors
  }
}
