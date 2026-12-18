import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { APPLE_EASE } from './MotionWrappers';

/**
 * Editorial page-load name reveal completing strictly under 1.2s (~0.88s total).
 * Respects prefers-reduced-motion and exits cleanly without blocking interaction.
 */
export const PageLoadReveal: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 420);

    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          data-testid="page-load-reveal"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.22, ease: APPLE_EASE }}
          className="pointer-events-none fixed inset-0 z-[150] flex items-center justify-center bg-[#0A0A0B]/96 px-6"
        >
          <div className="text-center space-y-3">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.42, ease: APPLE_EASE }}
                className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-[#F4F4F5]"
              >
                Tejas Tiwari
                <span className="text-[#C6F432]">.</span>
              </motion.p>
            </div>

            <div className="w-44 h-[2px] mx-auto bg-white/15 rounded-full overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, ease: APPLE_EASE }}
                className="h-full origin-left bg-[#C6F432]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#F4F4F5]/65"
            >
              AI/ML · Full-Stack Engineer
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
