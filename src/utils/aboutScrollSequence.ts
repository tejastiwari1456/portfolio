/**
 * Pure math and configuration helpers for the pinned About scroll sequence.
 * Decoupled from DOM/GSAP so word reveal timing, center-stack offsets,
 * card rotation (-3deg -> 0deg), and horizontal progress calculations are
 * deterministic and unit-tested.
 */

export const ABOUT_HEADING_TEXT =
  'Engineered for clarity, scale, and real-world impact.';

export const ABOUT_SEQUENCE_CONFIG = {
  /** Heading word opacity before being lit by scroll progress. */
  wordDimOpacity: 0.15,
  /** Heading word opacity after being lit by scroll progress. */
  wordFullOpacity: 1,
  /** Starting rotation angle (degrees) when cards are stacked at center. */
  cardStartRotateDeg: -3,
  /** Resting rotation angle (degrees) once cards fan into their 2x2 grid. */
  cardEndRotateDeg: 0,
  /** Scale of cards while stacked at the center before fanning out. */
  cardStartScale: 0.9,
  /** Opacity of cards while tucked in the center stack. */
  cardStartOpacity: 0.35,
  /** Normalized scroll timeline window [start, end] for the word-by-word reveal. */
  wordsPhaseStart: 0.0,
  wordsPhaseEnd: 0.48,
  /** Normalized scroll timeline window [start, end] for the card stack -> fan sequence. */
  cardsPhaseStart: 0.46,
  cardsPhaseEnd: 0.96,
  /** Total pinned scroll distance (px) on desktop viewports. */
  desktopPinDistancePx: 1500,
  /** Delay stagger fraction between consecutive cards in the fan phase. */
  cardStaggerRatio: 0.12,
} as const;

export interface SlotRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Offset2D {
  x: number;
  y: number;
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

/**
 * Splits the About heading cleanly on whitespace into revealable word tokens.
 */
export function splitHeadingIntoWords(text: string = ABOUT_HEADING_TEXT): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter((token) => token.length > 0);
}

/**
 * Computes opacity (0.15 -> 1.0) for a single word at normalized scroll progress [0..1].
 * Words illuminate sequentially one by one across [wordsPhaseStart, wordsPhaseEnd].
 */
export function computeWordOpacity(
  progress: number,
  wordIndex: number,
  totalWords: number
): number {
  const { wordDimOpacity, wordFullOpacity, wordsPhaseStart, wordsPhaseEnd } =
    ABOUT_SEQUENCE_CONFIG;
  if (totalWords <= 0 || wordIndex < 0 || wordIndex >= totalWords) {
    return wordDimOpacity;
  }

  const p = clamp01(progress);
  if (p <= wordsPhaseStart) return wordDimOpacity;
  if (p >= wordsPhaseEnd) return wordFullOpacity;

  const phaseSpan = wordsPhaseEnd - wordsPhaseStart;
  const localProgress = (p - wordsPhaseStart) / phaseSpan;
  const wordSpan = 1 / totalWords;
  const wordStart = wordIndex * wordSpan;
  // Slight soft tail (1.15x slot) keeps lighting fluid while preserving one-by-one order
  const wordProgress = clamp01((localProgress - wordStart) / (wordSpan * 1.15));

  return Number(
    (wordDimOpacity + (wordFullOpacity - wordDimOpacity) * wordProgress).toFixed(4)
  );
}

/**
 * Computes (x, y) translation offsets that pull each resting 2x2 grid card
 * back to the exact visual center of the card group (plus a tiny stacked deck nudge).
 */
export function computeCardStackOrigins(
  rects: readonly SlotRect[],
  deckStepPx = 5
): Offset2D[] {
  if (rects.length === 0) return [];

  let minLeft = Infinity;
  let minTop = Infinity;
  let maxRight = -Infinity;
  let maxBottom = -Infinity;

  for (const r of rects) {
    if (r.left < minLeft) minLeft = r.left;
    if (r.top < minTop) minTop = r.top;
    if (r.left + r.width > maxRight) maxRight = r.left + r.width;
    if (r.top + r.height > maxBottom) maxBottom = r.top + r.height;
  }

  const centerX = (minLeft + maxRight) / 2;
  const centerY = (minTop + maxBottom) / 2;
  const midIndex = (rects.length - 1) / 2;

  return rects.map((r, i) => {
    const cardCenterX = r.left + r.width / 2;
    const cardCenterY = r.top + r.height / 2;
    const stackNudge = (i - midIndex) * deckStepPx;
    return {
      x: Number((centerX - cardCenterX + stackNudge * 0.6).toFixed(2)),
      y: Number((centerY - cardCenterY + stackNudge).toFixed(2)),
    };
  });
}

/**
 * Computes normalized staggered fan progress [0..1] for a card index during the card phase.
 */
export function computeCardFanProgress(
  progress: number,
  cardIndex: number,
  totalCards: number
): number {
  const { cardsPhaseStart, cardsPhaseEnd, cardStaggerRatio } =
    ABOUT_SEQUENCE_CONFIG;
  if (totalCards <= 0 || cardIndex < 0 || cardIndex >= totalCards) return 0;

  const p = clamp01(progress);
  const phaseSpan = cardsPhaseEnd - cardsPhaseStart;
  const local = clamp01((p - cardsPhaseStart) / phaseSpan);

  const totalStagger = Math.max(0, totalCards - 1) * cardStaggerRatio;
  const cardDuration = Math.max(0.2, 1 - totalStagger);
  const start = cardIndex * cardStaggerRatio;
  return Number(clamp01((local - start) / cardDuration).toFixed(4));
}

/**
 * Computes the horizontal left-side lime progress line scaleX value [0..1].
 */
export function computeProgressLineScale(progress: number): number {
  return Number(clamp01(progress).toFixed(4));
}

/**
 * Interpolates a card's rotation angle from -3deg (stacked) to 0deg (fanned).
 */
export function computeCardRotationDeg(fanProgress: number): number {
  const { cardStartRotateDeg, cardEndRotateDeg } = ABOUT_SEQUENCE_CONFIG;
  const t = clamp01(fanProgress);
  return Number(
    (cardStartRotateDeg + (cardEndRotateDeg - cardStartRotateDeg) * t).toFixed(3)
  );
}
