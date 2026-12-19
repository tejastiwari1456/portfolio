/**
 * Pure math and factual metric configuration for the stacked-card Projects experience.
 * Decoupled from DOM/Framer Motion so stacking scale/dimming, 8%-slower image parallax,
 * count-up interpolation, and magnetic View-cursor offsets stay deterministic and unit-tested.
 */

export interface ProjectMetricChip {
  value: number;
  suffix: string;
  label: string;
}

export const PROJECT_STACK_CONFIG = {
  /** Scale of a sticky card once the next card has fully slid over it. */
  coveredMinScale: 0.94,
  /** Dim overlay opacity over a covered card when fully overlapped. */
  coveredMaxDimOpacity: 0.44,
  /** Inner card content opacity once fully overlapped. */
  coveredMinOpacity: 0.68,
  /** Image moves 8% slower than the browser mockup frame during scroll. */
  imageParallaxSlowdown: 0.08,
  /** Diameter (px) of the magnetic lime "View" hover cursor. */
  viewCursorSizePx: 80,
  /** Duration (ms) for metric chip count-up animation. */
  metricCountDurationMs: 1100,
} as const;

/**
 * Strictly factual metrics pulled directly from each flagship project's spec in portfolioData.ts.
 */
export const PROJECT_METRICS: Record<string, readonly ProjectMetricChip[]> = {
  'simlab-competency-hub': [
    { value: 3, suffix: '', label: 'RBAC Portals' },
    { value: 5, suffix: '', label: 'Competencies' },
    { value: 70, suffix: '%', label: 'Practical Score' },
    { value: 30, suffix: '%', label: 'AI Viva Score' },
  ],
  'ai-interview-system': [
    { value: 6, suffix: '+', label: 'Role Tracks' },
    { value: 6, suffix: '-char', label: 'Invite Codes' },
    { value: 4, suffix: '', label: 'Core Screens' },
  ],
};

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

/**
 * Computes scale, dim overlay opacity, and card opacity for a sticky card
 * as the subsequent card slides over it (coverProgress: 0 = uncovered, 1 = fully covered).
 */
export function computeStackCardStyle(coverProgress: number): {
  scale: number;
  dimOpacity: number;
  contentOpacity: number;
} {
  const t = clamp01(coverProgress);
  const { coveredMinScale, coveredMaxDimOpacity, coveredMinOpacity } =
    PROJECT_STACK_CONFIG;

  return {
    scale: Number((1 - (1 - coveredMinScale) * t).toFixed(4)),
    dimOpacity: Number((coveredMaxDimOpacity * t).toFixed(4)),
    contentOpacity: Number((1 - (1 - coveredMinOpacity) * t).toFixed(4)),
  };
}

/**
 * Computes inner screenshot translateY (px) so the image moves 8% slower than the frame
 * across a normalized scroll progress [0..1] (centered at 0 when progress = 0.5).
 */
export function computeImageParallaxOffset(
  scrollProgress: number,
  frameHeightPx: number,
  slowdownRatio: number = PROJECT_STACK_CONFIG.imageParallaxSlowdown
): number {
  if (!Number.isFinite(frameHeightPx) || frameHeightPx <= 0) return 0;
  const p = clamp01(scrollProgress);
  const centered = p - 0.5;
  return Number((centered * frameHeightPx * slowdownRatio * 2).toFixed(2));
}

/**
 * Computes the displayed integer during metric chip count-up using an expo-out curve.
 */
export function computeCountUpValue(target: number, progress: number): number {
  if (!Number.isFinite(target) || target <= 0) return 0;
  const t = clamp01(progress);
  if (t >= 1) return Math.round(target);
  const eased = 1 - Math.pow(1 - t, 3);
  return Math.round(target * eased);
}

/**
 * Computes a gentle centered cursor offset so the 80px "View" circle stays clamped
 * inside the image frame while tracking the pointer magnetically.
 */
export function computeViewCursorTarget(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  cursorSizePx: number = PROJECT_STACK_CONFIG.viewCursorSizePx
): { x: number; y: number } {
  const half = cursorSizePx / 2;
  const rawX = clientX - rect.left;
  const rawY = clientY - rect.top;
  const clampedX = Math.max(half * 0.5, Math.min(Math.max(half * 0.5, rect.width - half * 0.5), rawX));
  const clampedY = Math.max(half * 0.5, Math.min(Math.max(half * 0.5, rect.height - half * 0.5), rawY));

  return {
    x: Number(clampedX.toFixed(1)),
    y: Number(clampedY.toFixed(1)),
  };
}
