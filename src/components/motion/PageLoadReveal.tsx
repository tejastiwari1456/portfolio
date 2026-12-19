import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MOTION_EASE } from '../../utils/motionTokens';
import {
  PRELOADER_NAME,
  PRELOADER_TIMING,
  type PreloaderPhase,
  computeCounterValue,
  formatCounter,
  getPreloaderCharDelay,
  hasSeenPreloader,
  markPreloaderSeen,
} from '../../utils/preloader';

interface PageLoadRevealProps {
  /** Fired right as the overlay splits into two halves so the hero can animate in during the reveal. */
  onRevealStart?: () => void;
  /** Fired once the overlay finishes sliding away and unmounts. */
  onComplete?: () => void;
}

const NAME_CHARS = Array.from(PRELOADER_NAME);

interface PreloaderHeadlineProps {
  hiddenFromAt?: boolean;
}

const PreloaderHeadline: React.FC<PreloaderHeadlineProps> = ({ hiddenFromAt = false }) => {
  return (
    <div
      className="flex h-[100dvh] w-full items-center justify-center px-6"
      aria-hidden={hiddenFromAt ? 'true' : undefined}
    >
      <p
        className="font-display text-[clamp(2.4rem,9vw,6.25rem)] font-bold leading-[1.05] tracking-[-0.045em] text-[#F4F4F5] select-none"
        aria-label={hiddenFromAt ? undefined : PRELOADER_NAME}
      >
        {NAME_CHARS.map((char, idx) => {
          const isPeriod = char === '.';
          const displayChar = char === ' ' ? '\u00A0' : char;
          return (
            <span
              key={`pl-${idx}`}
              className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
            >
              <motion.span
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: PRELOADER_TIMING.charDurationSec,
                  delay: getPreloaderCharDelay(idx),
                  ease: MOTION_EASE.primary,
                }}
                className={`inline-block ${isPeriod ? 'text-[#C6F432]' : ''}`}
                style={{ willChange: 'transform, opacity' }}
              >
                {displayChar}
              </motion.span>
            </span>
          );
        })}
      </p>
    </div>
  );
};

/**
 * Full-screen near-black split-curtain preloader:
 * - Reveals "Tejas Tiwari." letter by letter (masked slide-up, 0.04s stagger)
 * - Runs a lime mono counter 0 -> 100 in the bottom-right corner
 * - Splits into two halves sliding away vertically (1s expo-out)
 * - Once per session (sessionStorage guard), under 2.2s total, click anywhere to skip
 */
export const PageLoadReveal: React.FC<PageLoadRevealProps> = ({
  onRevealStart,
  onComplete,
}) => {
  const prefersReduced = Boolean(useReducedMotion());

  const initialShouldPlay = useMemo(() => {
    if (typeof window === 'undefined') return false;
    if (prefersReduced) return false;
    return !hasSeenPreloader(window.sessionStorage);
  }, [prefersReduced]);

  const [phase, setPhase] = useState<PreloaderPhase>(
    initialShouldPlay ? 'intro' : 'done'
  );
  const [counter, setCounter] = useState(0);
  const [skipped, setSkipped] = useState(false);

  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);
  const splitTriggeredRef = useRef(false);
  const doneTriggeredRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const splitTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);

  onRevealStartRef.current = onRevealStart;
  onCompleteRef.current = onComplete;

  const beginSplit = useCallback((isSkip: boolean) => {
    if (splitTriggeredRef.current) return;
    splitTriggeredRef.current = true;

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (splitTimerRef.current !== null) {
      window.clearTimeout(splitTimerRef.current);
      splitTimerRef.current = null;
    }

    try {
      markPreloaderSeen(window.sessionStorage);
    } catch {
      // ignore restricted storage
    }

    setCounter(100);
    setSkipped(isSkip);
    setPhase('splitting');
    onRevealStartRef.current?.();

    const waitMs = isSkip
      ? PRELOADER_TIMING.skipSplitDurationMs
      : PRELOADER_TIMING.splitDurationMs;

    doneTimerRef.current = window.setTimeout(() => {
      if (doneTriggeredRef.current) return;
      doneTriggeredRef.current = true;
      setPhase('done');
      onCompleteRef.current?.();
    }, waitMs);
  }, []);

  // If skipped due to sessionStorage or reduced motion, notify parent right away
  useEffect(() => {
    if (!initialShouldPlay) {
      onRevealStartRef.current?.();
      onCompleteRef.current?.();
    }
  }, [initialShouldPlay]);

  // Run counter animation & auto-split timeline
  useEffect(() => {
    if (!initialShouldPlay) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const next = computeCounterValue(elapsed, PRELOADER_TIMING.counterDurationMs);
      setCounter(next);
      if (elapsed < PRELOADER_TIMING.counterDurationMs && !splitTriggeredRef.current) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        setCounter(100);
        rafRef.current = null;
      }
    };
    rafRef.current = window.requestAnimationFrame(tick);

    splitTimerRef.current = window.setTimeout(() => {
      beginSplit(false);
    }, PRELOADER_TIMING.splitStartMs);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        beginSplit(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      if (splitTimerRef.current !== null) window.clearTimeout(splitTimerRef.current);
      if (doneTimerRef.current !== null) window.clearTimeout(doneTimerRef.current);
    };
  }, [initialShouldPlay, beginSplit]);

  // Restore scroll the moment split starts so user can interact fluidly
  useEffect(() => {
    if (phase !== 'intro') {
      document.body.style.overflow = '';
    }
  }, [phase]);

  if (phase === 'done') return null;

  const isSplitting = phase === 'splitting';
  const splitDuration = skipped
    ? PRELOADER_TIMING.skipSplitDurationSec
    : PRELOADER_TIMING.splitDurationSec;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Loading Tejas Tiwari portfolio. Click anywhere to skip."
      data-testid="page-load-reveal"
      data-phase={phase}
      onClick={() => beginSplit(true)}
      className={`fixed inset-0 z-[150] overflow-hidden ${
        isSplitting ? 'pointer-events-none' : 'cursor-pointer'
      }`}
    >
      {/* Top Curtain Half (slides up cleanly) */}
      <motion.div
        data-testid="preloader-half-top"
        initial={{ y: '0%' }}
        animate={{ y: isSplitting ? '-100%' : '0%' }}
        transition={{ duration: splitDuration, ease: MOTION_EASE.primary }}
        className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-[#0A0A0B]"
        style={{ willChange: 'transform' }}
      >
        <div className="relative h-[100dvh] w-full">
          <PreloaderHeadline />
          {/* Subtle lime hairline right along the split seam */}
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 top-1/2 h-px bg-[#C6F432]/35 transition-opacity duration-200 ${
              isSplitting ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      </motion.div>

      {/* Bottom Curtain Half (slides down cleanly with mono lime counter) */}
      <motion.div
        data-testid="preloader-half-bottom"
        initial={{ y: '0%' }}
        animate={{ y: isSplitting ? '100%' : '0%' }}
        transition={{ duration: splitDuration, ease: MOTION_EASE.primary }}
        className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-[#0A0A0B]"
        style={{ willChange: 'transform' }}
      >
        <div className="absolute inset-x-0 bottom-0 h-[100dvh] w-full">
          <PreloaderHeadline hiddenFromAt />

          {/* Subtle lime hairline along the bottom half's top seam */}
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 top-1/2 h-px bg-[#C6F432]/35 transition-opacity duration-200 ${
              isSplitting ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Bottom-left understated skip hint */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: isSplitting ? 0 : 0.48 }}
            transition={{ duration: 0.3, delay: 0.12 }}
            className="font-mono-code absolute bottom-7 left-6 sm:bottom-10 sm:left-10 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#F4F4F5] select-none"
          >
            Click to skip
          </motion.span>

          {/* Bottom-right lime mono counter 0 -> 100 */}
          <div
            data-testid="preloader-counter"
            className="font-mono-code tabular-nums absolute bottom-6 right-6 sm:bottom-9 sm:right-10 flex items-baseline gap-1 select-none"
          >
            <span className="text-[40px] sm:text-[64px] font-medium leading-none tracking-[-0.04em] text-[#C6F432]">
              {formatCounter(counter)}
            </span>
            <span className="text-[14px] sm:text-[18px] text-[#C6F432]/70">%</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
