import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, [data-cursor="pointer"]';
const VIEW_CURSOR_SELECTOR = '[data-cursor="view"]';

/**
 * Fine-pointer desktop custom cursor with a spring-followed accent ring
 * that smoothly expands over links and interactive controls.
 * Yields automatically when hovering a project image displaying the 80px lime "View" cursor.
 */
export const CustomCursor: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringLink, setHoveringLink] = useState(false);
  const [suppressedByView, setSuppressedByView] = useState(false);
  const [pressed, setPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.35 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.35 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);
    };

    const handleOver = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const target = e.target as Element | null;
      if (target?.closest(VIEW_CURSOR_SELECTOR)) {
        setSuppressedByView(true);
        setHoveringLink(false);
        return;
      }
      setSuppressedByView(false);
      if (target && target.closest(INTERACTIVE_SELECTOR)) {
        setHoveringLink(true);
      }
    };

    const handleOut = (e: PointerEvent) => {
      const related = e.relatedTarget as Element | null;
      if (!related?.closest(VIEW_CURSOR_SELECTOR)) {
        setSuppressedByView(false);
      }
      if (!related || !related.closest(INTERACTIVE_SELECTOR)) {
        setHoveringLink(false);
      }
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => {
      setVisible(false);
      setHoveringLink(false);
      setSuppressedByView(false);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerover', handleOver, { passive: true });
    document.addEventListener('pointerout', handleOut, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerover', handleOver);
      document.removeEventListener('pointerout', handleOut);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReduced, cursorX, cursorY]);

  if (!enabled || prefersReduced) return null;

  const ringScale = pressed ? 0.85 : hoveringLink ? 1.85 : 1;
  const effectiveVisible = visible && !suppressedByView;

  return (
    <div
      aria-hidden="true"
      data-testid="custom-cursor"
      data-hovering={hoveringLink ? 'true' : 'false'}
      data-suppressed={suppressedByView ? 'true' : 'false'}
      className="pointer-events-none fixed inset-0 z-[200] overflow-hidden"
    >
      {/* Trailing Accent Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          scale: ringScale,
          opacity: effectiveVisible ? 1 : 0,
        }}
        transition={{
          scale: { type: 'spring', stiffness: 360, damping: 26 },
          opacity: { duration: 0.16 },
        }}
        className={`-ml-[18px] -mt-[18px] w-9 h-9 rounded-full border-[1.5px] transition-colors duration-150 ${
          hoveringLink
            ? 'border-[#3D5A00] dark:border-[#C6F432] bg-[#C6F432]/15'
            : 'border-[#3D5A00]/65 dark:border-[#C6F432]/75 bg-transparent'
        }`}
      />

      {/* Precision Center Dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          scale: pressed ? 1.3 : hoveringLink ? 0.5 : 1,
          opacity: effectiveVisible ? 1 : 0,
        }}
        transition={{ duration: 0.12 }}
        className="-ml-[3px] -mt-[3px] w-1.5 h-1.5 rounded-full bg-[#3D5A00] dark:bg-[#C6F432]"
      />
    </div>
  );
};
