import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'motion/react';
import {
  MOTION_DISTANCE,
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_SPRINGS,
  MOTION_STAGGER,
  clampRevealDistance,
} from '../../utils/motionTokens';
import { Magnetic } from './Magnetic';
import { Parallax } from './Parallax';

// Unified easing & spring tokens (derived from motionTokens.ts)
export const APPLE_EASE = MOTION_EASE.primary;
export const APPLE_SPRING = MOTION_SPRINGS.standard;
export const APPLE_SLIDE_SPRING = MOTION_SPRINGS.slide;
export const APPLE_CONTROL_SPRING = MOTION_SPRINGS.control;

export interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  variant?: 'micro' | 'standard' | 'hero';
  yOffset?: number;
  scale?: number;
  className?: string;
  viewportMargin?: string;
}

/**
 * Compositor-only scroll reveal (fade + clamped 40px rise, transform + opacity only).
 * Uses will-change sparingly while animating and falls back to opacity-only fade under prefers-reduced-motion.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  duration,
  variant = 'standard',
  yOffset = MOTION_DISTANCE.reveal,
  scale = 1,
  className = '',
  viewportMargin = '-12px',
}) => {
  const prefersReduced = Boolean(useReducedMotion());
  const [isAnimating, setIsAnimating] = useState(false);

  const clampedY = clampRevealDistance(yOffset);
  const resolvedDuration =
    duration ??
    (variant === 'hero'
      ? MOTION_DURATION.hero
      : variant === 'micro'
        ? MOTION_DURATION.micro
        : MOTION_DURATION.standard);

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 0 }
          : { opacity: 0, y: clampedY, scale }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: viewportMargin as '-60px' }}
      transition={{
        duration: prefersReduced ? MOTION_DURATION.standard : resolvedDuration,
        delay: prefersReduced ? 0 : delay,
        ease: MOTION_EASE.primary,
      }}
      onAnimationStart={() => {
        if (!prefersReduced) setIsAnimating(true);
      }}
      onAnimationComplete={() => setIsAnimating(false)}
      style={isAnimating ? { willChange: 'transform, opacity' } : undefined}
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
  const prefersReduced = Boolean(useReducedMotion());
  const words = text.split(' ');

  if (prefersReduced) {
    return (
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: MOTION_DURATION.standard, ease: MOTION_EASE.primary }}
        className={className}
      >
        {text}
      </motion.span>
    );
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
            staggerChildren: MOTION_STAGGER.tight,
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
                  duration: MOTION_DURATION.standard,
                  ease: MOTION_EASE.primary,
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

interface ParallaxLayerProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Legacy adapter delegating to the GSAP ScrollTrigger <Parallax> component.
 */
export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  offset = 28,
  className = '',
}) => {
  return (
    <Parallax speed={-offset / 40} baseTravel={40} className={className}>
      {children}
    </Parallax>
  );
};

interface StaggerProps {
  children: React.ReactNode;
  staggerDelay?: number;
  className?: string;
}

export const StaggerContainer: React.FC<StaggerProps> = ({
  children,
  staggerDelay = MOTION_STAGGER.default,
  className = '',
}) => {
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={{
        hidden: { opacity: prefersReduced ? 0 : 1 },
        visible: {
          opacity: 1,
          transition: prefersReduced
            ? { duration: MOTION_DURATION.standard, ease: MOTION_EASE.primary }
            : { staggerChildren: staggerDelay },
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
}> = ({ children, className = '', yOffset = MOTION_DISTANCE.subtle }) => {
  const prefersReduced = Boolean(useReducedMotion());
  const clampedY = clampRevealDistance(yOffset);

  return (
    <motion.div
      variants={{
        hidden: prefersReduced ? { opacity: 0 } : { opacity: 0, y: clampedY },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: MOTION_DURATION.standard,
            ease: MOTION_EASE.primary,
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
 * Legacy adapter delegating to radius-aware <Magnetic>.
 */
interface MagneticButtonProps {
  children: React.ReactNode;
  strength?: number;
  radius?: number;
  className?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  strength = 0.22,
  radius = 110,
  className = '',
}) => {
  return (
    <Magnetic radius={radius} strength={strength} className={className}>
      {children}
    </Magnetic>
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
  /** Gates the entrance pop animation (defaults to true). */
  active?: boolean;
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
  active = true,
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

  const hiddenState = prefersReduced
    ? { opacity: 0, y: 0, scale: 1 }
    : { opacity: 0, y: 14, scale: 0.78 };

  return (
    <motion.div
      ref={ref}
      initial={hiddenState}
      animate={active ? { opacity: 1, y: 0, scale: 1 } : hiddenState}
      transition={
        prefersReduced
          ? { duration: 0.35 }
          : {
              type: 'spring',
              stiffness: 380,
              damping: 20,
              mass: 0.65,
              delay: active ? entranceDelay : 0,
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
