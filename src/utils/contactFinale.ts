export interface OrbOffset {
  x: number;
  y: number;
}

export interface OrbBounds {
  width: number;
  height: number;
  left: number;
  top: number;
}

/**
 * Splits a headline cleanly into non-empty word tokens for masked word-by-word reveals.
 */
export function splitHeadingWords(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
}

/**
 * Computes clamped orb translation coordinates relative to the section center
 * so a blurred lime orb tracks the cursor fluidly without leaving the section.
 */
export function computeOrbTargetOffset(
  clientX: number,
  clientY: number,
  bounds: OrbBounds,
  maxPullRatio = 0.42
): OrbOffset {
  if (bounds.width <= 0 || bounds.height <= 0) {
    return { x: 0, y: 0 };
  }

  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;
  const dx = clientX - centerX;
  const dy = clientY - centerY;
  const limitX = bounds.width * maxPullRatio;
  const limitY = bounds.height * maxPullRatio;

  return {
    x: Number(Math.max(-limitX, Math.min(limitX, dx * 0.65)).toFixed(2)),
    y: Number(Math.max(-limitY, Math.min(limitY, dy * 0.65)).toFixed(2)),
  };
}

/**
 * Formats a Date as a live 24-hour Indian Standard Time clock string ("HH:MM:SS IST").
 */
export function formatIstClock(date: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const read = (type: string) => parts.find((p) => p.type === type)?.value ?? '00';
  const rawHour = read('hour');
  const hour = rawHour === '24' ? '00' : rawHour;

  return `${hour}:${read('minute')}:${read('second')} IST`;
}

/**
 * Computes normalized [0..1] progress for the reveal-footer wordmark rise
 * over the final `footerHeight` pixels of document scroll.
 */
export function computeFooterRevealProgress(
  scrollY: number,
  maxScroll: number,
  footerHeight: number
): number {
  if (!Number.isFinite(scrollY) || !Number.isFinite(maxScroll) || maxScroll <= 0) {
    return 1;
  }
  const span = Math.max(120, footerHeight);
  const startY = maxScroll - span;
  const raw = (scrollY - startY) / span;
  return Number(Math.max(0, Math.min(1, raw)).toFixed(4));
}

/**
 * Determines whether the fixed reveal-footer pattern can safely fit inside
 * the current viewport without clipping content on short screens.
 */
export function canUseFixedRevealFooter(
  footerHeight: number,
  viewportHeight: number,
  prefersReduced: boolean
): boolean {
  if (prefersReduced) return false;
  if (footerHeight <= 0 || viewportHeight <= 0) return false;
  return footerHeight <= viewportHeight * 0.88;
}
