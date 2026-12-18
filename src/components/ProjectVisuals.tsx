import React, { useState, useEffect, useCallback } from 'react';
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
  Lock,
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

interface ProjectBrowserHeroProps {
  projectName: string;
  slides: ProjectSlide[];
  heroSlideIndex?: number;
  browserUrl?: string;
}

export const ProjectBrowserHero: React.FC<ProjectBrowserHeroProps> = ({
  projectName,
  slides,
  heroSlideIndex = 0,
  browserUrl,
}) => {
  const prefersReduced = useReducedMotion();
  const safeHeroIndex =
    heroSlideIndex >= 0 && heroSlideIndex < slides.length ? heroSlideIndex : 0;
  const heroSlide = slides[safeHeroIndex] ?? slides[0];

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(safeHeroIndex);
  const [direction, setDirection] = useState(1);

  const total = slides.length;
  const activeSlide = slides[activeIndex] ?? heroSlide;

  const openLightbox = useCallback(() => {
    setActiveIndex(safeHeroIndex);
    setDirection(1);
    setLightboxOpen(true);
  }, [safeHeroIndex]);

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

  const handleDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const swipeDelta = resolveSwipeDirection(info.offset.x, info.velocity.x);
      if (swipeDelta !== 0) {
        stepSlide(swipeDelta);
      }
    },
    [stepSlide]
  );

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

  if (!heroSlide) return null;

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
        duration: 0.26,
        ease: APPLE_EASE,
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
      {/* Full-Width Browser-Chrome Mockup (>= 900px on desktop) */}
      <button
        type="button"
        onClick={openLightbox}
        data-testid="browser-chrome-mockup"
        aria-label={`Enlarge ${projectName} dashboard preview (${total} screenshots)`}
        className="w-full text-left rounded-2xl overflow-hidden border border-black/[0.1] dark:border-white/[0.1] bg-[#EFEFED] dark:bg-[#17171B] shadow-sm cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432] transition-colors"
      >
        {/* Browser Chrome Bar */}
        <div className="px-4 py-2.5 bg-[#E6E6E2] dark:bg-[#1C1C22] border-b border-black/[0.08] dark:border-white/[0.08] flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/85" />
          </div>

          <div className="flex-1 max-w-md mx-auto px-3 py-1 rounded-md bg-white/80 dark:bg-[#0D0D10]/85 border border-black/[0.06] dark:border-white/[0.07] flex items-center justify-center gap-1.5 font-mono-code text-[11px] text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70 truncate">
            <Lock className="w-3 h-3 shrink-0 opacity-60" aria-hidden="true" />
            <span className="truncate">
              {browserUrl || `${projectName.toLowerCase().replace(/\s+/g, '-')}.app`}
            </span>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono-code text-[11px] text-[#0A0A0B]/65 dark:text-[#F4F4F5]/65 group-hover/case:text-[#3D5A00] dark:group-hover/case:text-[#C6F432] transition-colors shrink-0">
            <Maximize2 className="w-3 h-3" aria-hidden="true" />
            <span>{total > 1 ? `1 / ${total} screens` : 'Enlarge'}</span>
          </span>
        </div>

        {/* 16:9 Real Dashboard / Product Viewport with Hover Zoom */}
        <div className="relative w-full aspect-video bg-[#E7E7E3] dark:bg-[#141418] p-2.5 sm:p-4 overflow-hidden flex items-center justify-center">
          <img
            src={heroSlide.src}
            alt={heroSlide.alt}
            width={1896}
            height={907}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="w-full h-full object-contain rounded-lg shadow-sm transition-transform duration-500 ease-out group-hover/case:scale-[1.03]"
          />

          {/* Subtle Click-to-Enlarge Hint Pill on Hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A0A0B]/85 text-[#F4F4F5] border border-white/15 font-mono-code text-[11px] opacity-0 group-hover/case:opacity-100 transition-opacity duration-200 backdrop-blur-md"
          >
            <Maximize2 className="w-3 h-3 text-[#C6F432]" />
            <span>Click to inspect ({total})</span>
          </span>
        </div>
      </button>

      {/* Click-to-Enlarge Lightbox */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && activeSlide && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: APPLE_EASE }}
                role="dialog"
                aria-modal="true"
                aria-label={`${projectName} — ${activeSlide.title}`}
                onClick={() => setLightboxOpen(false)}
                className="fixed inset-0 z-[80] bg-black/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="max-w-[1200px] mx-auto w-full flex items-center justify-between gap-4 text-white"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 text-[12px] text-[#F4F4F5]/70">
                      <span className="font-mono-code tabular-nums text-[#C6F432] font-semibold">
                        {formatSlideCounter(activeIndex, total)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{projectName}</span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-bold tracking-[-0.02em] text-white truncate">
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
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C6F432] text-white hover:text-[#0A0A0B] flex items-center justify-center transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex-1 my-4 sm:my-6 max-w-[1200px] mx-auto w-full min-h-0 overflow-hidden"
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
                        width={1896}
                        height={907}
                        decoding="async"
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
                        className="absolute left-2 sm:left-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#121215]/90 hover:bg-[#C6F432] text-white hover:text-[#0A0A0B] border border-white/25 shadow-xl flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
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
                        className="absolute right-2 sm:right-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#121215]/90 hover:bg-[#C6F432] text-white hover:text-[#0A0A0B] border border-white/25 shadow-xl flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </motion.button>
                    </>
                  )}
                </div>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="max-w-3xl mx-auto w-full text-center space-y-3"
                >
                  <p className="text-[13px] text-[#F4F4F5]/80 leading-relaxed">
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
                              ? 'w-7 bg-[#C6F432]'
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
