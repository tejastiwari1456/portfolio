import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_STAGGER,
  splitTextTokens,
} from '../../utils/motionTokens';

type SplitTextTag = 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'div';

export interface SplitTextProps {
  text: string;
  mode?: 'lines' | 'chars';
  variant?: 'standard' | 'hero';
  stagger?: number;
  delay?: number;
  as?: SplitTextTag;
  className?: string;
  /** Optional suffix rendered immediately after the final token (e.g., an accent period). */
  trailing?: React.ReactNode;
  /** If true, animates immediately on mount instead of waiting for viewport entry. */
  immediate?: boolean;
  /** Controls playback when immediate is true (defaults to true). */
  trigger?: boolean;
}

/**
 * Masked-overflow text reveal supporting line-by-line or character-by-character entrance.
 * Animates strictly transform + opacity. Under prefers-reduced-motion, fades opacity only.
 */
export const SplitText: React.FC<SplitTextProps> = ({
  text,
  mode = 'lines',
  variant = 'standard',
  stagger,
  delay = 0,
  as = 'span',
  className = '',
  trailing,
  immediate = false,
  trigger = true,
}) => {
  const prefersReduced = Boolean(useReducedMotion());
  const [isAnimating, setIsAnimating] = useState(!prefersReduced && (!immediate || trigger));

  const tokens = useMemo(() => splitTextTokens(text, mode), [text, mode]);
  const accessibleText = useMemo(
    () => text.replace(/\s*\n\s*/g, ' ').trim(),
    [text]
  );

  const resolvedDuration =
    variant === 'hero' ? MOTION_DURATION.hero : MOTION_DURATION.standard;
  const resolvedStagger =
    stagger ??
    (mode === 'chars'
      ? Math.max(0.018, MOTION_STAGGER.tight / 2.2)
      : variant === 'hero'
        ? MOTION_STAGGER.relaxed
        : MOTION_STAGGER.default);

  const Tag = as;

  const containerVariants = {
    hidden: { opacity: prefersReduced ? 0 : 1 },
    visible: {
      opacity: 1,
      transition: prefersReduced
        ? { duration: MOTION_DURATION.standard, ease: MOTION_EASE.primary }
        : {
            staggerChildren: resolvedStagger,
            delayChildren: delay,
          },
    },
  };

  const tokenVariants = prefersReduced
    ? {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE.primary },
        },
      }
    : {
        hidden: { opacity: 0, y: '105%' },
        visible: {
          opacity: 1,
          y: '0%',
          transition: {
            duration: resolvedDuration,
            ease: MOTION_EASE.primary,
          },
        },
      };

  const animationTriggerProps = immediate
    ? { initial: 'hidden', animate: trigger ? 'visible' : 'hidden' }
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, margin: '-40px' },
      };

  return (
    <Tag className={className} aria-label={accessibleText}>
      <motion.span
        {...animationTriggerProps}
        variants={containerVariants}
        onAnimationStart={() => {
          if (!prefersReduced && (!immediate || trigger)) setIsAnimating(true);
        }}
        onAnimationComplete={() => setIsAnimating(false)}
        className={mode === 'lines' ? 'block' : 'inline'}
        aria-hidden="true"
      >
        {tokens.map((token, idx) => {
          const isLast = idx === tokens.length - 1;
          if (mode === 'lines') {
            return (
              <span
                key={`line-${idx}`}
                className="block overflow-hidden pb-[0.06em] -mb-[0.06em]"
              >
                <motion.span
                  variants={tokenVariants}
                  className="block"
                  style={isAnimating ? { willChange: 'transform, opacity' } : undefined}
                >
                  {token}
                  {!isLast ? ' ' : null}
                  {isLast && trailing ? trailing : null}
                </motion.span>
              </span>
            );
          }

          const displayChar = token === ' ' ? '\u00A0' : token;
          return (
            <span
              key={`char-${idx}`}
              className="inline-block overflow-hidden align-bottom pb-[0.05em] -mb-[0.05em]"
            >
              <motion.span
                variants={tokenVariants}
                className="inline-block"
                style={isAnimating ? { willChange: 'transform, opacity' } : undefined}
              >
                {displayChar}
              </motion.span>
            </span>
          );
        })}
        {mode === 'chars' && trailing ? trailing : null}
      </motion.span>
    </Tag>
  );
};
