import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER } from '../../utils/motionTokens';
import { splitHeadlineLinesIntoWords } from '../../utils/heroScene';

export interface InteractiveHeadlineProps {
  text: string;
  trailing?: React.ReactNode;
  trigger?: boolean;
  delay?: number;
  className?: string;
}

/**
 * Giant word-split display headline with masked line-by-line reveal.
 * On hover, each word smoothly shifts weight/accent color and sweeps a lime underline left-to-right.
 */
export const InteractiveHeadline: React.FC<InteractiveHeadlineProps> = ({
  text,
  trailing,
  trigger = true,
  delay = 0.08,
  className = '',
}) => {
  const prefersReduced = Boolean(useReducedMotion());
  const [isAnimating, setIsAnimating] = useState(!prefersReduced && trigger);

  const lines = useMemo(() => splitHeadlineLinesIntoWords(text), [text]);
  const accessibleText = useMemo(
    () => text.replace(/\s*\n\s*/g, ' ').trim() + (trailing ? '.' : ''),
    [text, trailing]
  );

  const containerVariants = {
    hidden: { opacity: prefersReduced ? 0 : 1 },
    visible: {
      opacity: 1,
      transition: prefersReduced
        ? { duration: MOTION_DURATION.standard, ease: MOTION_EASE.primary }
        : {
            staggerChildren: MOTION_STAGGER.relaxed,
            delayChildren: delay,
          },
    },
  };

  const lineVariants = prefersReduced
    ? {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE.primary },
        },
      }
    : {
        hidden: { opacity: 0, y: '108%' },
        visible: {
          opacity: 1,
          y: '0%',
          transition: {
            duration: MOTION_DURATION.hero,
            ease: MOTION_EASE.primary,
          },
        },
      };

  return (
    <h1
      className={className}
      aria-label={accessibleText}
      data-testid="hero-interactive-headline"
    >
      <motion.span
        initial="hidden"
        animate={trigger ? 'visible' : 'hidden'}
        variants={containerVariants}
        onAnimationStart={() => {
          if (!prefersReduced && trigger) setIsAnimating(true);
        }}
        onAnimationComplete={() => setIsAnimating(false)}
        className="block"
        aria-hidden="true"
      >
        {lines.map((words, lineIdx) => {
          const isLastLine = lineIdx === lines.length - 1;
          return (
            <span
              key={`hline-${lineIdx}`}
              className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
            >
              <motion.span
                variants={lineVariants}
                className="flex flex-wrap items-baseline gap-x-[0.19em]"
                style={isAnimating ? { willChange: 'transform, opacity' } : undefined}
              >
                {words.map((word, wordIdx) => {
                  const isLastWord = isLastLine && wordIdx === words.length - 1;
                  return (
                    <span
                      key={`hword-${lineIdx}-${wordIdx}`}
                      data-testid="headline-word"
                      className="group/word relative inline-block cursor-default transition-[color,font-weight,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] font-bold hover:font-medium hover:text-[#3D5A00] dark:hover:text-[#C6F432] hover:-translate-y-[0.03em]"
                    >
                      <span>{word}</span>
                      {isLastWord && trailing ? trailing : null}
                      {/* Sweeping electric lime underline */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 right-0 bottom-[0.03em] h-[0.065em] rounded-full bg-[#3D5A00] dark:bg-[#C6F432] origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/word:scale-x-100"
                      />
                    </span>
                  );
                })}
              </motion.span>
            </span>
          );
        })}
      </motion.span>
    </h1>
  );
};
