import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type PanInfo,
} from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Maximize2,
  X,
} from 'lucide-react';
import { ProjectSlide } from '../data/portfolioData';
import {
  getWrappedSlideIndex,
  formatSlideCounter,
  resolveSwipeDirection,
} from '../utils/portfolioUtils';
import {
  APPLE_EASE,
  APPLE_SPRING,
  APPLE_SLIDE_SPRING,
  APPLE_CONTROL_SPRING,
} from './motion/MotionWrappers';

interface ProjectSlideshowProps {
  projectName: string;
  slides: ProjectSlide[];
  aspectClass?: string;
}

/**
 * Uniform Apple-inspired centered screenshot showcase for Flagship Systems.
 * Uses simultaneous Framer Motion spring transitions, drag-to-swipe gestures,
 * shared layoutId thumbnail rings, and responsive lightbox controls.
 */
export const ProjectSlideshow: React.FC<ProjectSlideshowProps> = ({
  projectName,
  slides,
  aspectClass = 'aspect-[21/10]',
}) => {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const didDragRef = useRef(false);

  const total = slides.length;
  const activeSlide = slides[activeIndex] ?? slides[0];
  const layoutScopeId = projectName.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const stepSlide = useCallback(
    (delta: number) => {
      if (total <= 1) return;
      setDirection(delta >= 0 ? 1 : -1);
      setActiveIndex((prev) => getWrappedSlideIndex(prev, delta, total));
    },
    [total]
  );

  const jumpToSlide = useCallback(
    (targetIndex: number) => {
      if (targetIndex === activeIndex || targetIndex < 0 || targetIndex >= total) {
        return;
      }
      setDirection(targetIndex > activeIndex ? 1 : -1);
      setActiveIndex(targetIndex);
    },
    [activeIndex, total]
  );

  const handleDragStart = useCallback(() => {
    didDragRef.current = true;
  }, []);

  const handleDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const swipeDelta = resolveSwipeDirection(info.offset.x, info.velocity.x);
      if (swipeDelta !== 0) {
        stepSlide(swipeDelta);
      }
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 180);
    },
    [stepSlide]
  );

  // Gentle auto-advance (automatically paused on hover, focus, lightbox, manual pause, or reduced motion)
  useEffect(() => {
    if (
      prefersReduced ||
      !isPlaying ||
      isPausedByHover ||
      lightboxOpen ||
      total <= 1
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => getWrappedSlideIndex(prev, 1, total));
    }, 5200);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isPlaying, isPausedByHover, lightboxOpen, total]);

  // Lightbox keyboard navigation & body scroll lock
  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        stepSlide(1);
      } else if (e.key === 'ArrowLeft') {
        stepSlide(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, stepSlide]);

  if (!activeSlide) return null;

  // Simultaneous spring slide variants (compositor-only x, scale, opacity)
  const enterTransition = prefersReduced
    ? { duration: 0.01 }
    : {
        x: APPLE_SLIDE_SPRING,
        scale: APPLE_SPRING,
        opacity: { duration: 0.24, ease: APPLE_EASE },
      };

  const exitTransition = prefersReduced
    ? { duration: 0.01 }
    : {
        duration: 0.28,
        ease: APPLE_EASE,
      };

  const slideVariants = {
    enter: (dir: number) =>
      prefersReduced
        ? { opacity: 0 }
        : {
            x: dir > 0 ? '26%' : '-26%',
            opacity: 0,
            scale: 0.985,
          },
    center: {
      x: '0%',
      opacity: 1,
      scale: 1,
      zIndex: 1,
      transition: enterTransition,
    },
    exit: (dir: number) =>
      prefersReduced
        ? { opacity: 0, transition: exitTransition }
        : {
            x: dir > 0 ? '-18%' : '18%',
            opacity: 0,
            scale: 0.985,
            zIndex: 0,
            pointerEvents: 'none' as const,
            transition: exitTransition,
          },
  };

  const lightboxSlideVariants = {
    enter: (dir: number) =>
      prefersReduced
        ? { opacity: 0 }
        : {
            x: dir > 0 ? 56 : -56,
            opacity: 0,
            scale: 0.98,
          },
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      zIndex: 1,
      transition: enterTransition,
    },
    exit: (dir: number) =>
      prefersReduced
        ? { opacity: 0, transition: exitTransition }
        : {
            x: dir > 0 ? -42 : 42,
            opacity: 0,
            scale: 0.98,
            zIndex: 0,
            pointerEvents: 'none' as const,
            transition: exitTransition,
          },
  };

  return (
    <>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={`${projectName} real application screenshots`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            stepSlide(1);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stepSlide(-1);
          }
        }}
        onMouseEnter={() => setIsPausedByHover(true)}
        onMouseLeave={() => setIsPausedByHover(false)}
        onFocus={() => setIsPausedByHover(true)}
        onBlur={() => setIsPausedByHover(false)}
        className="w-full max-w-[940px] mx-auto flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded-[24px]"
      >
        {/* Seamless Glass Header Strip */}
        <div className="w-full flex items-center justify-between gap-3 px-1 pb-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-[11px] font-mono-code tabular-nums text-[#0071E3] font-semibold shrink-0">
              {formatSlideCounter(activeIndex, total)}
            </span>
            <span aria-hidden="true" className="text-black/20">
              ·
            </span>
            <div className="min-w-0 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={activeSlide.title}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -3 }}
                  transition={
                    prefersReduced
                      ? { duration: 0.01 }
                      : { duration: 0.14, ease: APPLE_EASE }
                  }
                  className="block text-[13px] font-semibold tracking-[-0.01em] text-[#1D1D1F] truncate"
                >
                  {activeSlide.title}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {total > 1 && !prefersReduced && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                transition={APPLE_CONTROL_SPRING}
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] bg-black/[0.04] hover:bg-black/[0.08] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3 h-3" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" />
                    <span className="hidden sm:inline">Play</span>
                  </>
                )}
              </motion.button>
            )}

            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={APPLE_CONTROL_SPRING}
              onClick={() => setLightboxOpen(true)}
              aria-label={`Inspect ${activeSlide.title} fullscreen`}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] bg-black/[0.04] hover:bg-black/[0.08] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
            >
              <Maximize2 className="w-3 h-3" />
              <span className="hidden sm:inline">Expand</span>
            </motion.button>
          </div>
        </div>

        {/* Centered Frosted Bezel + Crisp Simultaneous Spring Viewport */}
        <div className="w-full p-2 sm:p-2.5 rounded-[24px] bg-[#F5F5F7]/85 border border-black/[0.07] shadow-[0_18px_48px_-20px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.9)]">
          <div
            className={`relative w-full ${aspectClass} rounded-[16px] bg-white border border-black/[0.06] overflow-hidden select-none group/stage`}
          >
            <AnimatePresence initial={false} custom={direction}>
              <motion.button
                key={activeSlide.src}
                type="button"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                drag={!prefersReduced && total > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                dragTransition={{ bounceStiffness: 420, bounceDamping: 36 }}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                onClick={() => {
                  if (!didDragRef.current) {
                    setLightboxOpen(true);
                  }
                }}
                aria-label={`Open ${activeSlide.title} in fullscreen view`}
                className="absolute inset-0 w-full h-full flex items-center justify-center bg-white cursor-zoom-in active:cursor-grabbing focus:outline-none will-change-transform"
              >
                <img
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-contain pointer-events-none"
                />
              </motion.button>
            </AnimatePresence>

            {/* Tactile Frosted Apple Circular Arrows */}
            {total > 1 && (
              <>
                <motion.button
                  type="button"
                  whileHover={prefersReduced ? undefined : { scale: 1.06 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.93 }}
                  transition={APPLE_CONTROL_SPRING}
                  onClick={(e) => {
                    e.stopPropagation();
                    stepSlide(-1);
                  }}
                  aria-label={`Previous ${projectName} screenshot`}
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/85 hover:bg-white backdrop-blur-md text-[#1D1D1F] border border-black/[0.1] shadow-[0_4px_14px_rgba(0,0,0,0.12)] flex items-center justify-center transition-opacity opacity-90 sm:opacity-80 sm:group-hover/stage:opacity-100 focus:opacity-100 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={prefersReduced ? undefined : { scale: 1.06 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.93 }}
                  transition={APPLE_CONTROL_SPRING}
                  onClick={(e) => {
                    e.stopPropagation();
                    stepSlide(1);
                  }}
                  aria-label={`Next ${projectName} screenshot`}
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/85 hover:bg-white backdrop-blur-md text-[#1D1D1F] border border-black/[0.1] shadow-[0_4px_14px_rgba(0,0,0,0.12)] flex items-center justify-center transition-opacity opacity-90 sm:opacity-80 sm:group-hover/stage:opacity-100 focus:opacity-100 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.button>
              </>
            )}
          </div>
        </div>

        {/* Centered Fluid Active Caption */}
        <div className="mt-4 min-h-[2.75rem] flex items-center justify-center max-w-2xl px-2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={activeSlide.caption}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -3 }}
              transition={
                prefersReduced
                  ? { duration: 0.01 }
                  : { duration: 0.14, ease: APPLE_EASE }
              }
              className="text-center text-[13px] text-[#6E6E73] leading-relaxed"
            >
              {activeSlide.caption}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Centered Interactive Thumbnail Filmstrip with Gliding Spring Ring */}
        {total > 1 && (
          <div className="w-full mt-3 overflow-x-auto no-scrollbar py-1.5">
            <div
              role="tablist"
              aria-label={`Choose ${projectName} screenshot`}
              className="flex items-center justify-start sm:justify-center gap-2 min-w-max mx-auto px-1"
            >
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View screenshot ${idx + 1}: ${slide.title}`}
                    whileHover={prefersReduced ? undefined : { y: -1.5 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                    transition={APPLE_CONTROL_SPRING}
                    onClick={() => jumpToSlide(idx)}
                    className={`relative shrink-0 w-24 sm:w-[104px] rounded-xl text-left transition-opacity cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                      isActive ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <div className="rounded-xl overflow-hidden border border-black/[0.08] bg-white">
                      <div className="aspect-[21/10] w-full bg-white overflow-hidden">
                        <img
                          src={slide.src}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div
                        className={`px-2 py-1 text-[10px] font-medium truncate transition-colors ${
                          isActive
                            ? 'bg-[#1D1D1F] text-white'
                            : 'bg-[#F5F5F7]/95 text-[#6E6E73]'
                        }`}
                      >
                        {slide.label}
                      </div>
                    </div>

                    {isActive && (
                      <motion.span
                        layoutId={`thumb-ring-${layoutScopeId}`}
                        transition={prefersReduced ? { duration: 0.01 } : APPLE_SLIDE_SPRING}
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-[2px] rounded-[14px] ring-2 ring-[#0071E3] shadow-sm"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Apple Inspection Lightbox (portaled to body to escape card backdrop-filter containing blocks) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: APPLE_EASE }}
                role="dialog"
                aria-modal="true"
                aria-label={`${projectName} — ${activeSlide.title}`}
                onClick={() => setLightboxOpen(false)}
                className="fixed inset-0 z-[80] bg-black/88 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
              >
            {/* Lightbox Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-6xl mx-auto w-full flex items-center justify-between gap-4 text-white"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 text-[12px] text-[#A1A1A6]">
                  <span className="font-mono-code tabular-nums text-[#2997FF] font-semibold">
                    {formatSlideCounter(activeIndex, total)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{projectName}</span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-white truncate">
                  {activeSlide.title}
                </h3>
              </div>

              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { scale: 1.06 }}
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                transition={APPLE_CONTROL_SPRING}
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen preview"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2997FF]"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Lightbox Image Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 my-4 sm:my-6 max-w-6xl mx-auto w-full min-h-0 overflow-hidden"
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={activeSlide.src}
                  custom={direction}
                  variants={lightboxSlideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  drag={!prefersReduced && total > 1 ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  dragTransition={{ bounceStiffness: 420, bounceDamping: 36 }}
                  onDragEnd={handleDragEnd}
                  className="absolute inset-0 px-2 sm:px-16 flex items-center justify-center select-none cursor-grab active:cursor-grabbing will-change-transform"
                >
                  <img
                    draggable={false}
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    className="max-w-full max-h-[72vh] rounded-2xl border border-white/15 shadow-2xl bg-white object-contain pointer-events-none"
                  />
                </motion.div>
              </AnimatePresence>

              {total > 1 && (
                <>
                  <motion.button
                    type="button"
                    whileHover={prefersReduced ? undefined : { scale: 1.07 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.93 }}
                    transition={APPLE_CONTROL_SPRING}
                    onClick={() => stepSlide(-1)}
                    aria-label="Previous screenshot"
                    className="absolute left-2 sm:left-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#1D1D1F]/88 hover:bg-[#1D1D1F] text-white border border-white/25 shadow-xl flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2997FF]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={prefersReduced ? undefined : { scale: 1.07 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.93 }}
                    transition={APPLE_CONTROL_SPRING}
                    onClick={() => stepSlide(1)}
                    aria-label="Next screenshot"
                    className="absolute right-2 sm:right-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#1D1D1F]/88 hover:bg-[#1D1D1F] text-white border border-white/25 shadow-xl flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2997FF]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </>
              )}
            </div>

            {/* Lightbox Bottom Caption & Dot Nav */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl mx-auto w-full text-center space-y-3"
            >
              <p className="text-[13px] text-[#D2D2D7] leading-relaxed">
                {activeSlide.caption}
              </p>
              {total > 1 && (
                <div className="flex items-center justify-center gap-2">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => jumpToSlide(idx)}
                      aria-label={`Jump to screenshot ${idx + 1}: ${slide.label}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex
                          ? 'w-7 bg-[#2997FF]'
                          : 'w-2 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
