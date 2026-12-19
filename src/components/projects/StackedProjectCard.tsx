import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, Lock, Play } from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../../data/portfolioData';
import {
  PROJECT_METRICS,
  PROJECT_STACK_CONFIG,
  computeCountUpValue,
  computeImageParallaxOffset,
  computeViewCursorTarget,
  type ProjectMetricChip,
} from '../../utils/projectsScroll';
import { MOTION_EASE, MOTION_SPRINGS } from '../../utils/motionTokens';
import { TechLogoIcon } from '../skills/TechLogoIcon';
import { MagneticButton } from '../motion/MotionWrappers';

/**
 * Counts up a single factual project metric chip once when it scrolls into view.
 */
const MetricChip: React.FC<{
  metric: ProjectMetricChip;
  index: number;
  active: boolean;
}> = ({ metric, index, active }) => {
  const prefersReduced = Boolean(useReducedMotion());
  const [displayValue, setDisplayValue] = useState(
    prefersReduced ? metric.value : 0
  );

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(metric.value);
      return;
    }
    if (!active) return;

    let rafId = 0;
    const start = performance.now() + index * 90;
    const duration = PROJECT_STACK_CONFIG.metricCountDurationMs;

    const step = (now: number) => {
      const elapsed = Math.max(0, now - start);
      const progress = Math.min(1, elapsed / duration);
      setDisplayValue(computeCountUpValue(metric.value, progress));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, metric.value, index, prefersReduced]);

  return (
    <div
      data-testid="project-metric-chip"
      data-target={`${metric.value}${metric.suffix}`}
      data-current={`${displayValue}${metric.suffix}`}
      className="px-3.5 py-2.5 rounded-xl bg-[#F4F4F1] dark:bg-[#18181D] border border-black/[0.08] dark:border-white/[0.09] min-w-[96px]"
    >
      <div className="font-display text-xl sm:text-2xl font-bold tabular-nums tracking-[-0.03em] text-[#3D5A00] dark:text-[#C6F432] leading-none">
        {displayValue}
        {metric.suffix}
      </div>
      <div className="mt-1 font-mono-code text-[10px] uppercase tracking-[0.06em] text-[#0A0A0B]/65 dark:text-[#F4F4F5]/65">
        {metric.label}
      </div>
    </div>
  );
};

export interface StackedProjectCardProps {
  project: Project;
  index: number;
  total: number;
  /** Ref to the element sliding up immediately over this card (next card or Frontend Builds sheet). */
  coverTargetRef: React.RefObject<HTMLElement | null>;
  onOpenCaseStudy: (project: Project) => void;
  /** Assigns the outer sentinel ref so the previous card can track when this card covers it. */
  setCardTrackRef?: (el: HTMLDivElement | null) => void;
}

/**
 * Full-viewport (100svh) sticky stacked project card.
 * - Next card slides up over this one, which smoothly scales to 0.94 and dims.
 * - Browser mockup floats with scroll-linked parallax (image moves 8% slower than frame).
 * - First-view clip-path reveal (inset 100% -> 0%) triggered from an unclipped outer sentinel.
 * - Metric chips count up smoothly on first view.
 * - Hovering the image reveals a magnetic 80px lime "View" circle cursor.
 * - Clicking expands seamlessly via Framer Motion layoutId shared-element transitions.
 */
export const StackedProjectCard: React.FC<StackedProjectCardProps> = ({
  project,
  index,
  total,
  coverTargetRef,
  onOpenCaseStudy,
  setCardTrackRef,
}) => {
  const prefersReduced = Boolean(useReducedMotion());
  const previewFrameRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const [cursorHovered, setCursorHovered] = useState(false);

  // Trigger both clip-path reveal & metric count-up from an UNCLIPPED outer container
  // (Chromium IntersectionObserver returns 0 visible ratio for clip-path: inset(100%) elements)
  const cardInView = useInView(articleRef, { once: true, amount: 0.05 });

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothCursorX = useSpring(cursorX, {
    stiffness: 340,
    damping: 26,
    mass: 0.35,
  });
  const smoothCursorY = useSpring(cursorY, {
    stiffness: 340,
    damping: 26,
    mass: 0.35,
  });

  // Track the next card sliding up over this card -> scale to 0.94, dim, and drive 8%-slower image parallax
  const { scrollYProgress: coverProgress } = useScroll({
    target: coverTargetRef,
    offset: ['start end', 'start start'],
  });

  const cardScale = useTransform(
    coverProgress,
    [0, 1],
    prefersReduced ? [1, 1] : [1, PROJECT_STACK_CONFIG.coveredMinScale]
  );
  const dimOpacity = useTransform(
    coverProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [0, PROJECT_STACK_CONFIG.coveredMaxDimOpacity]
  );
  const contentOpacity = useTransform(
    coverProgress,
    [0, 1],
    prefersReduced ? [1, 1] : [1, PROJECT_STACK_CONFIG.coveredMinOpacity]
  );

  // Measure frame height for exact 8%-slower parallax shift
  const [frameHeight, setFrameHeight] = useState(420);

  useEffect(() => {
    const el = previewFrameRef.current;
    if (!el) return;
    const measure = () => {
      const h = el.getBoundingClientRect().height;
      if (h > 0) setFrameHeight(h);
    };
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, []);

  const maxShift = Math.abs(computeImageParallaxOffset(1, frameHeight));
  const imageParallaxY = useTransform(
    coverProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-maxShift * 0.65, maxShift * 0.95]
  );

  const caseStudy = project.caseStudy ?? {
    problem: project.shortDescription,
    built: project.features[0] ?? project.fullDescription,
    result: project.highlights?.join(' · ') ?? project.statusText ?? '',
    browserUrl: `${project.id}.app/dashboard`,
    heroSlideIndex: 0,
  };

  const slides = project.slides ?? [];
  const heroSlide = slides[caseStudy.heroSlideIndex] ?? slides[0];
  const metrics = PROJECT_METRICS[project.id] ?? [];

  const handleImagePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const target = computeViewCursorTarget(e.clientX, e.clientY, rect);
    cursorX.set(target.x);
    cursorY.set(target.y);
    if (!cursorHovered) setCursorHovered(true);
  };

  const handleImagePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const target = computeViewCursorTarget(e.clientX, e.clientY, rect);
    cursorX.set(target.x);
    cursorY.set(target.y);
    setCursorHovered(true);
  };

  return (
    <div
      ref={setCardTrackRef}
      data-testid="stacked-project-slot"
      data-project-id={project.id}
      className="relative lg:sticky lg:top-0 min-h-[100svh] lg:h-[100svh] flex items-center py-12 lg:py-0"
      style={{ zIndex: 10 + index }}
    >
      <motion.article
        ref={articleRef}
        layoutId={prefersReduced ? undefined : `project-shell-${project.id}`}
        transition={MOTION_SPRINGS.standard}
        style={{
          scale: cardScale,
          opacity: contentOpacity,
          transformOrigin: 'center top',
        }}
        data-testid="stacked-project-card"
        className="relative w-full max-w-[1280px] mx-auto px-5 sm:px-8 will-change-transform"
      >
        <div className="relative rounded-[28px] overflow-hidden bg-white dark:bg-[#121215] border border-black/[0.09] dark:border-white/[0.11] shadow-[0_28px_80px_-28px_rgba(0,0,0,0.28)] dark:shadow-[0_32px_90px_-24px_rgba(0,0,0,0.88)] p-5 sm:p-8 lg:p-10">
          {/* Dim overlay controlled by the next card sliding up over this one */}
          <motion.div
            aria-hidden="true"
            data-testid="project-card-dim-overlay"
            className="pointer-events-none absolute inset-0 z-30 bg-[#0A0A0B]"
            style={{ opacity: dimOpacity }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-code text-[11px] sm:text-[12px] text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70 mb-3">
                  <span className="tabular-nums font-semibold text-[#3D5A00] dark:text-[#C6F432]">
                    0{index + 1} / 0{total}
                  </span>
                  <span aria-hidden="true" className="opacity-30">
                    ·
                  </span>
                  <span>{project.category.split('|')[0].trim()}</span>
                  {project.timeline && (
                    <>
                      <span aria-hidden="true" className="opacity-30">
                        ·
                      </span>
                      <span className="tabular-nums">{project.timeline}</span>
                    </>
                  )}
                </div>

                <motion.h3
                  layoutId={prefersReduced ? undefined : `project-title-${project.id}`}
                  transition={MOTION_SPRINGS.standard}
                  className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.035em] leading-[1.04] text-[#0A0A0B] dark:text-[#F4F4F5]"
                  style={{ textWrap: 'balance' }}
                >
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(project)}
                    className="text-left hover:text-[#3D5A00] dark:hover:text-[#C6F432] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432] rounded-md"
                  >
                    {project.name}
                  </button>
                </motion.h3>

                {/* Count-up Metric Chips */}
                {metrics.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {metrics.map((metric, mIdx) => (
                      <MetricChip
                        key={metric.label}
                        metric={metric}
                        index={mIdx}
                        active={cardInView}
                      />
                    ))}
                  </div>
                )}

                {/* Concise Problem / Built / Result */}
                <dl className="mt-5 pt-5 border-t border-black/[0.08] dark:border-white/[0.08] space-y-2 text-[13.5px] leading-relaxed">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3">
                    <dt className="font-mono-code text-[11px] font-semibold text-[#3D5A00] dark:text-[#C6F432] sm:w-20 shrink-0">
                      Problem
                    </dt>
                    <dd className="text-[#0A0A0B]/80 dark:text-[#F4F4F5]/80">
                      {caseStudy.problem}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3">
                    <dt className="font-mono-code text-[11px] font-semibold text-[#3D5A00] dark:text-[#C6F432] sm:w-20 shrink-0">
                      Result
                    </dt>
                    <dd className="text-[#0A0A0B] dark:text-[#F4F4F5] font-medium">
                      {caseStudy.result}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Tech Stack Pills + CTAs */}
              <div className="space-y-4">
                <ul
                  aria-label={`${project.name} technology stack`}
                  className="flex flex-wrap gap-1.5"
                >
                  {project.techStack.slice(0, 6).map((tech) => (
                    <li key={tech}>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#F7F7F5] dark:bg-[#18181C] border border-black/[0.08] dark:border-white/[0.08] text-[#0A0A0B]/85 dark:text-[#F4F4F5]/85 whitespace-nowrap">
                        <TechLogoIcon name={tech} className="w-3 h-3 shrink-0" />
                        <span>{tech}</span>
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3">
                  <MagneticButton>
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project)}
                      aria-label={`View case study for ${project.name}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>Open case study</span>
                    </button>
                  </MagneticButton>

                  <a
                    href={project.githubUrl || PORTFOLIO_DATA.personal.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-medium text-[#0A0A0B] dark:text-[#F4F4F5] bg-transparent border border-black/15 dark:border-white/15 hover:border-[#3D5A00] dark:hover:border-[#C6F432] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Browser Mockup Column: clip-path reveal + 8% slower parallax + 80px lime View cursor */}
            <div className="lg:col-span-7" ref={previewFrameRef}>
              {heroSlide && (
                <motion.div
                  data-testid="project-clip-reveal"
                  onPointerEnter={handleImagePointerEnter}
                  onPointerMove={handleImagePointerMove}
                  onPointerLeave={() => setCursorHovered(false)}
                  onMouseEnter={(e) => {
                    if (prefersReduced) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const target = computeViewCursorTarget(e.clientX, e.clientY, rect);
                    cursorX.set(target.x);
                    cursorY.set(target.y);
                    setCursorHovered(true);
                  }}
                  onMouseLeave={() => setCursorHovered(false)}
                  initial={
                    prefersReduced
                      ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                      : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.7 }
                  }
                  animate={
                    cardInView || prefersReduced
                      ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                      : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.7 }
                  }
                  transition={{
                    duration: prefersReduced ? 0.01 : 0.9,
                    ease: MOTION_EASE.primary,
                  }}
                  className="relative"
                >
                  <motion.button
                    type="button"
                    layoutId={prefersReduced ? undefined : `project-media-${project.id}`}
                    transition={MOTION_SPRINGS.standard}
                    onClick={() => onOpenCaseStudy(project)}
                    data-cursor="view"
                    data-testid="browser-chrome-mockup"
                    aria-label={`View full case study for ${project.name}`}
                    className="group/preview relative block w-full text-left rounded-2xl overflow-hidden border border-black/[0.1] dark:border-white/[0.12] bg-[#EFEFED] dark:bg-[#17171B] shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432] lg:cursor-none"
                  >
                    {/* Browser Chrome Bar */}
                    <div className="relative z-10 px-4 py-2.5 bg-[#E6E6E2] dark:bg-[#1C1C22] border-b border-black/[0.08] dark:border-white/[0.08] flex items-center justify-between gap-4">
                      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/85" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/85" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/85" />
                      </div>

                      <div className="flex-1 max-w-sm mx-auto px-3 py-1 rounded-md bg-white/80 dark:bg-[#0D0D10]/85 border border-black/[0.06] dark:border-white/[0.07] flex items-center justify-center gap-1.5 font-mono-code text-[11px] text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70 truncate">
                        <Lock className="w-3 h-3 shrink-0 opacity-60" aria-hidden="true" />
                        <span className="truncate">{caseStudy.browserUrl}</span>
                      </div>

                      <span className="hidden sm:inline-block font-mono-code text-[10px] text-[#0A0A0B]/60 dark:text-[#F4F4F5]/60 shrink-0">
                        {slides.length} screens
                      </span>
                    </div>

                    {/* 16:9 Viewport with 8%-slower inner image scroll parallax */}
                    <div className="relative w-full aspect-[16/10] sm:aspect-video bg-[#E7E7E3] dark:bg-[#141418] overflow-hidden flex items-center justify-center">
                      <motion.div
                        data-testid="project-parallax-image"
                        style={{ y: imageParallaxY }}
                        className="w-full h-full scale-[1.12] will-change-transform flex items-center justify-center p-2"
                      >
                        <img
                          src={heroSlide.src}
                          alt={heroSlide.alt}
                          width={1896}
                          height={907}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="w-full h-full object-contain rounded-lg shadow-sm"
                        />
                      </motion.div>
                    </div>
                  </motion.button>

                  {/* Magnetic 80px Lime "View" Cursor Circle (sibling outside layoutId button) */}
                  {!prefersReduced && (
                    <motion.div
                      aria-hidden="true"
                      data-testid="project-view-cursor"
                      data-hovered={cursorHovered ? 'true' : 'false'}
                      style={{
                        x: smoothCursorX,
                        y: smoothCursorY,
                      }}
                      className="hidden lg:flex pointer-events-none absolute top-0 left-0 z-20 -ml-[40px] -mt-[40px] w-[80px] h-[80px] rounded-full items-center justify-center select-none"
                    >
                      <span
                        className={`w-full h-full rounded-full bg-[#C6F432] text-[#0A0A0B] font-display text-[13px] font-bold tracking-[-0.01em] flex items-center justify-center shadow-[0_12px_32px_rgba(198,244,50,0.45)] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          cursorHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                        }`}
                      >
                        View
                      </span>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
};
