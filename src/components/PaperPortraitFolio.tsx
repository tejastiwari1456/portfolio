import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { HERO_ENGINEERING_SEQUENCES } from '../utils/portfolioUtils';
import { ArrowDown, ChevronDown, ChevronUp, Code2 } from 'lucide-react';
import { APPLE_EASE } from './motion/MotionWrappers';

/**
 * Centered Architectural Paper-Unfold Portrait Folio.
 *
 * Unfolds smoothly along horizontal paper creases on initial arrival and
 * unfolds its lower metric flap as the user scrolls toward the About section,
 * visually bridging the Hero portrait directly into Chapter 01 (About).
 */
export const PaperPortraitFolio: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [portraitFailed, setPortraitFailed] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [manualFlapCollapsed, setManualFlapCollapsed] = useState(false);

  const { personal, achievementsSummary } = PORTFOLIO_DATA;

  // Cycle subtle software-engineering execution sequence inside the paper dossier
  useEffect(() => {
    if (prefersReduced) return;
    const interval = window.setInterval(() => {
      setActiveStepIndex(
        (prev) => (prev + 1) % HERO_ENGINEERING_SEQUENCES.length
      );
    }, 2800);
    return () => window.clearInterval(interval);
  }, [prefersReduced]);

  // Scroll-driven paper unfold progress as user moves from Hero toward About
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 40%'],
  });

  const flapRotateX = useTransform(scrollYProgress, [0, 0.75], [-18, 0]);
  const flapOpacity = useTransform(scrollYProgress, [0, 0.65], [0.88, 1]);
  const creaseShadowOpacity = useTransform(
    scrollYProgress,
    [0, 0.75],
    [0.14, 0]
  );
  const connectorScaleY = useTransform(scrollYProgress, [0.15, 0.95], [0.35, 1]);

  const activeSequence = HERO_ENGINEERING_SEQUENCES[activeStepIndex];

  const metricColors = [
    'text-[#1E3A8A]',
    'text-[#334155]',
    'text-[#0F766E]',
    'text-[#B45309]',
  ];

  return (
    <div
      ref={containerRef}
      data-testid="paper-portrait-folio"
      className="relative max-w-4xl mx-auto mt-10 sm:mt-12"
      style={{ perspective: '1400px' }}
    >
      {/* Upper Paper Sheet: Entrance 3D Paper Unfold Revealing Centered Portrait & Engineering Loop */}
      <motion.div
        initial={
          prefersReduced
            ? { opacity: 1 }
            : { opacity: 0, rotateX: -20, y: 24, scale: 0.98 }
        }
        animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.28, ease: APPLE_EASE }}
        style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
        className="relative bg-white rounded-t-[24px] rounded-b-[4px] border border-[#CBD5E1]/90 shadow-[0_18px_42px_-24px_rgba(15,23,42,0.18)]"
      >
        {/* Subtle Paper Grain & Fold Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-t-[24px] rounded-b-[4px] bg-gradient-to-br from-[#F8FAFC]/80 via-white to-[#F1F5F9]/60"
        />

        {/* Subtle Architectural Top Margin Rule */}
        <div className="relative z-10 px-6 sm:px-9 py-3.5 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#475569]">
          <span className="font-mono-code font-medium text-[#1E293B]">
            Dossier · {personal.name}
          </span>
          <span className="font-mono-code tabular-nums">
            PSIT Kanpur · {personal.duration} · {personal.cgpaDisplay} CGPA
          </span>
        </div>

        {/* Main Unfolded Portrait + Software Engineer Sequence Split */}
        <div className="relative z-10 p-6 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-9 items-center">
          {/* Circular Paper-Aperture Portrait Inset */}
          <div className="md:col-span-5 flex justify-center">
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -3, scale: 1.015 }}
              transition={{ duration: 0.25, ease: APPLE_EASE }}
              className="relative w-52 h-52 sm:w-56 sm:h-56 flex items-center justify-center"
            >
              {/* Subtle underlying folded sheet layer */}
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-[22px] bg-[#F1F5F9] border border-[#CBD5E1]/90 -rotate-3 shadow-xs"
              />
              <div className="relative w-48 h-48 sm:w-52 sm:h-52 rounded-full p-2 bg-white border border-[#CBD5E1] shadow-[0_14px_30px_-18px_rgba(15,23,42,0.22)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#374151]">
                  {portraitFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center text-white p-6 text-center">
                      <span className="text-3xl font-bold tracking-tight">TT</span>
                      <span className="mt-1.5 text-xs text-slate-300">
                        {personal.name}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={
                        personal.profilePicture ||
                        '/assets/aistudio/Tejas_b16d8a21.jpeg'
                      }
                      alt="Tejas Tiwari — Full-Stack Software Developer"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="w-full h-full object-cover object-[50%_54%] scale-[1.2]"
                    />
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Software Engineering Focus & Animated Code Pipeline */}
          <div className="md:col-span-7 text-left space-y-5">
            <div>
              <p className="text-[12px] font-semibold text-[#2B4C7E] tracking-wide">
                B.Tech Computer Science &amp; Engineering (AI &amp; ML)
              </p>
              <h2 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[#0F172A] leading-snug">
                Architecting full-stack systems from database schema to intuitive UI.
              </h2>
            </div>

            {/* Animated Software Engineer Execution Sequence */}
            <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-3">
              {/* 4-Stage Quiet Step Indicator */}
              <div
                className="grid grid-cols-4 gap-1.5"
                role="tablist"
                aria-label="Engineering workflow stages"
              >
                {HERO_ENGINEERING_SEQUENCES.map((step, idx) => {
                  const isActive = idx === activeStepIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStepIndex(idx)}
                      className={`px-2 py-1.5 rounded-md text-[11px] font-medium transition-colors text-center truncate cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C7E] ${
                        isActive
                          ? 'bg-[#1E293B] text-white'
                          : 'bg-white text-[#475569] hover:text-[#0F172A] border border-[#E2E8F0]'
                      }`}
                    >
                      {step.stage.split(' ')[0]}
                    </button>
                  );
                })}
              </div>

              {/* Animated Monospace Execution Snippet (no exit gap) */}
              <div className="min-h-[52px] flex flex-col justify-center">
                <motion.div
                  key={activeSequence.id}
                  initial={
                    prefersReduced ? { opacity: 1 } : { opacity: 0, y: 5 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: APPLE_EASE }}
                  className="space-y-1"
                >
                  <div className="flex items-center gap-2 text-[12px] font-mono-code text-[#0F172A]">
                    <Code2
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#2B4C7E] shrink-0"
                    />
                    <code className="break-all sm:break-normal">
                      {activeSequence.snippet}
                    </code>
                  </div>
                  <p className="text-[11px] text-[#475569] pl-5">
                    {activeSequence.stackLabel}
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Paper Fold Action Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => setManualFlapCollapsed((prev) => !prev)}
                aria-expanded={!manualFlapCollapsed}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12px] font-medium text-[#334155] bg-[#F1F5F9] hover:bg-[#E2E8F0] border border-[#CBD5E1]/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C7E]"
              >
                {manualFlapCollapsed ? (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" />
                    <span>Unfold Summary Flap</span>
                  </>
                ) : (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" />
                    <span>Fold Summary Flap</span>
                  </>
                )}
              </button>

              <a
                href="#about"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1E3A8A] hover:text-[#0F172A] transition-colors whitespace-nowrap"
              >
                <span>Continue into About</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Hinged Lower Paper Flap: Unfolds Along Horizontal Crease Toward About Section */}
      <AnimatePresence initial={false}>
        {!manualFlapCollapsed && (
          <motion.div
            key="paper-lower-flap"
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, rotateX: -52 }
            }
            animate={{ opacity: 1, rotateX: 0 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, rotateX: -48 }
            }
            transition={{ duration: 0.45, ease: APPLE_EASE }}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
            }}
          >
            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : {
                      rotateX: flapRotateX,
                      opacity: flapOpacity,
                      transformOrigin: 'top center',
                    }
              }
              className="relative bg-[#F8FAFC] rounded-b-[24px] border-x border-b border-t border-t-dashed border-[#CBD5E1] px-6 sm:px-9 py-6 sm:py-7 shadow-[0_22px_40px_-28px_rgba(15,23,42,0.2)]"
            >
              {/* Soft Paper Crease Shadow that Flattens as the Sheet Unfolds */}
              {!prefersReduced && (
                <motion.div
                  aria-hidden="true"
                  style={{ opacity: creaseShadowOpacity }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#0F172A] to-transparent"
                />
              )}

              {/* 4-Column Tabular Key Metrics Printed on Unfolded Flap */}
              <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-6 text-left">
                {achievementsSummary.map((item, idx) => {
                  const accentClass = metricColors[idx % metricColors.length];
                  return (
                    <div key={idx} className="flex flex-col">
                      <span
                        className={`text-2xl sm:text-[30px] font-bold tracking-[-0.03em] font-mono-code tabular-nums leading-none ${accentClass}`}
                      >
                        {item.value}
                      </span>
                      <span className="mt-1.5 text-[12px] font-semibold text-[#0F172A]">
                        {item.label}
                      </span>
                      <span className="mt-0.5 text-[11px] text-[#475569] leading-relaxed">
                        {item.context}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Architectural Unfold Guide Line Leading Directly into 01. About */}
      <div className="mt-3 flex flex-col items-center">
        <motion.div
          aria-hidden="true"
          style={
            prefersReduced
              ? undefined
              : { scaleY: connectorScaleY, transformOrigin: 'top center' }
          }
          className="w-px h-8 bg-gradient-to-b from-[#94A3B8] to-[#1E3A8A]/65"
        />
        <a
          href="#about"
          aria-label="Scroll to explore About section"
          className="group mt-1 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12px] font-medium text-[#334155] hover:text-[#0F172A] hover:bg-white/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C7E]"
        >
          <span>01. Read About &amp; Philosophy</span>
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </motion.span>
        </a>
        <div
          aria-hidden="true"
          className="mt-1 w-px h-9 bg-gradient-to-b from-[#1E3A8A]/45 to-transparent"
        />
      </div>
    </div>
  );
};
