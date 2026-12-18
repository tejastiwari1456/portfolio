import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'motion/react';

// Signature fluid deceleration curve
export const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

export const APPLE_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 32,
  mass: 0.9,
};

export const APPLE_SLIDE_SPRING = {
  type: 'spring' as const,
  stiffness: 310,
  damping: 34,
  mass: 0.85,
};

export const APPLE_CONTROL_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
  mass: 0.75,
};

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  scale?: number;
  className?: string;
  viewportMargin?: string;
}

/**
 * Compositor-only scroll reveal (transform + opacity only).
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  yOffset = 22,
  scale = 1,
  className = '',
  viewportMargin = '-12px',
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, y: yOffset, scale }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: viewportMargin as '-60px' }}
      transition={{
        duration: prefersReduced ? 0.01 : duration,
        delay: prefersReduced ? 0 : delay,
        ease: APPLE_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  className = '',
  delay = 0,
}) => {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={{
        hidden: { opacity: 1 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.045,
            delayChildren: delay,
          },
        },
      }}
      className={`inline-flex flex-wrap ${className}`}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden mr-[0.26em] last:mr-0 pb-[0.06em]"
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, y: '65%' },
              visible: {
                opacity: 1,
                y: '0%',
                transition: {
                  duration: 0.65,
                  ease: APPLE_EASE,
                },
              },
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

interface ParallaxProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

export const ParallaxLayer: React.FC<ParallaxProps> = ({
  children,
  offset = 28,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={prefersReduced ? undefined : { y }}>{children}</motion.div>
    </div>
  );
};

interface StaggerProps {
  children: React.ReactNode;
  staggerDelay?: number;
  className?: string;
}

export const StaggerContainer: React.FC<StaggerProps> = ({
  children,
  staggerDelay = 0.07,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={{
        hidden: { opacity: 1 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: prefersReduced ? 0 : staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
}> = ({ children, className = '', yOffset = 20 }) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: prefersReduced ? 0.01 : 0.65,
            ease: APPLE_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Magnetic wrapper that subtly pulls interactive CTAs toward the pointer.
 * Respects prefers-reduced-motion and touch devices.
 */
interface MagneticButtonProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  strength = 0.22,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 340, damping: 24, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 340, damping: 24, mass: 0.5 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
};

/**
 * Tactile floating badge with pointer-tracked magnetic drift, subtle 3D micro-tilt,
 * gentle idle levitation, and smooth spring hover/tap micro-animations.
 * Respects prefers-reduced-motion and skips pointer tilt on touch devices.
 */
interface FloatingSpringBadgeProps {
  children: React.ReactNode;
  className?: string;
  /** Magnetic pull multiplier on pointer hover (0 disables pull). */
  pullStrength?: number;
  /** Max tilt angle in degrees on pointer hover. */
  tiltDegrees?: number;
  /** Vertical lift in pixels when hovered. */
  hoverLift?: number;
  /** Staggered entrance delay in seconds. */
  entranceDelay?: number;
  /** Enables a subtle idle breathing float when resting. */
  ambientFloat?: boolean;
  /** Phase offset in seconds for staggered idle float. */
  floatDelay?: number;
}

export const FloatingSpringBadge: React.FC<FloatingSpringBadgeProps> = ({
  children,
  className = '',
  pullStrength = 0.16,
  tiltDegrees = 7,
  hoverLift = -3.5,
  entranceDelay = 0,
  ambientFloat = false,
  floatDelay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);

  const springConfig = { stiffness: 360, damping: 22, mass: 0.55 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);
  const smoothRotX = useSpring(rotX, { stiffness: 300, damping: 20, mass: 0.5 });
  const smoothRotY = useSpring(rotY, { stiffness: 300, damping: 20, mass: 0.5 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const nx = rect.width > 0 ? dx / (rect.width / 2) : 0;
    const ny = rect.height > 0 ? dy / (rect.height / 2) : 0;

    x.set(dx * pullStrength);
    y.set(dy * pullStrength);
    rotX.set(-ny * tiltDegrees);
    rotY.set(nx * tiltDegrees);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={
        prefersReduced ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.92 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={
        prefersReduced
          ? { duration: 0.01 }
          : {
              type: 'spring',
              stiffness: 340,
              damping: 26,
              mass: 0.7,
              delay: entranceDelay,
            }
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-flex ${className}`}
      style={prefersReduced ? undefined : { perspective: 600 }}
    >
      <motion.div
        animate={
          ambientFloat && !prefersReduced
            ? { y: [0, -2.5, 0] }
            : undefined
        }
        transition={
          ambientFloat && !prefersReduced
            ? {
                duration: 3.6,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
                delay: floatDelay,
              }
            : undefined
        }
        whileHover={
          prefersReduced
            ? undefined
            : {
                y: hoverLift,
                scale: 1.045,
                transition: {
                  type: 'spring',
                  stiffness: 440,
                  damping: 20,
                  mass: 0.5,
                },
              }
        }
        whileTap={
          prefersReduced
            ? undefined
            : {
                scale: 0.96,
                y: 0,
                transition: {
                  type: 'spring',
                  stiffness: 520,
                  damping: 24,
                },
              }
        }
        className="inline-flex will-change-transform"
      >
        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  x: smoothX,
                  y: smoothY,
                  rotateX: smoothRotX,
                  rotateY: smoothRotY,
                  transformStyle: 'preserve-3d',
                }
          }
          className="inline-flex will-change-transform"
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

/**
 * Interactive surface card with gentle 3D tilt + pointer-tracked radial spotlight glow.
 * Respects prefers-reduced-motion and touch devices.
 */
interface SpotlightTiltCardProps {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
  onClick?: () => void;
}

export const SpotlightTiltCard: React.FC<SpotlightTiltCardProps> = ({
  children,
  className = '',
  enableTilt = true,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);

  const smoothRotX = useSpring(rotX, { stiffness: 260, damping: 26 });
  const smoothRotY = useSpring(rotY, { stiffness: 260, damping: 26 });

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(198, 244, 50, 0.08), transparent 72%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    mouseX.set(localX);
    mouseY.set(localY);

    if (enableTilt) {
      const relX = localX / rect.width - 0.5;
      const relY = localY / rect.height - 0.5;
      rotX.set(-relY * 4.5);
      rotY.set(relX * 4.5);
    }
  };

  const handlePointerEnter = () => {
    if (!prefersReduced) setHovered(true);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      style={
        prefersReduced
          ? undefined
          : {
              rotateX: enableTilt ? smoothRotX : 0,
              rotateY: enableTilt ? smoothRotY : 0,
              transformPerspective: 1000,
            }
      }
      className={`relative overflow-hidden ${className}`}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: spotlightBg,
            opacity: hovered ? 1 : 0,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};

/**
 * Viewport-level cursor-follow ambient spotlight (GPU-composited, zero React re-renders).
 */
export const CursorSpotlight: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const pointerX = useMotionValue(-999);
  const pointerY = useMotionValue(-999);

  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 28, mass: 0.4 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 28, mass: 0.4 });

  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(198, 244, 50, 0.045), transparent 70%)`;

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    if (isCoarse) return;

    setEnabled(true);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReduced, pointerX, pointerY]);

  if (!enabled || prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
      style={{ background: spotlight }}
    />
  );
};
