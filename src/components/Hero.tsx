import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { HERO_ROLE_TITLES, getNextRoleIndex } from '../utils/portfolioUtils';
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Code2,
  Terminal,
} from 'lucide-react';
import { APPLE_EASE, StaggerContainer, StaggerItem } from './motion/MotionWrappers';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [portraitFailed, setPortraitFailed] = useState(false);

  // Subtle role text transition (disabled under prefers-reduced-motion)
  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => getNextRoleIndex(prev, HERO_ROLE_TITLES.length));
    }, 3400);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Gentle Apple-like scroll-out settle (compositor-only)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.35]);
  const heroY = useTransform(scrollYProgress, [0, 1], ['0px', '-28px']);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  const { personal, achievementsSummary } = PORTFOLIO_DATA;

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[calc(100vh-1rem)] pt-22 pb-8 sm:pt-26 sm:pb-10 lg:pt-28 lg:pb-10 bg-white overflow-hidden flex flex-col justify-between"
    >
      {/* Ultra-subtle neutral studio top luminance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            'radial-gradient(65% 55% at 50% 0%, rgba(0, 113, 227, 0.045) 0%, rgba(245, 245, 247, 0.5) 45%, rgba(255, 255, 255, 0) 100%)',
        }}
      />

      <motion.div
        style={prefersReduced ? undefined : { opacity: heroOpacity, y: heroY }}
        className="max-w-6xl mx-auto w-full px-5 sm:px-8 relative z-10 my-auto"
      >
        {/* Editorial 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Oversized Apple-Style Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Unboxed Metadata Line */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: APPLE_EASE }}
              className="flex flex-col sm:flex-row sm:items-center gap-y-0.5 sm:gap-x-2.5 text-[13px] font-medium text-[#6E6E73] mb-5"
            >
              <span className="text-[#1D1D1F]">{personal.availability}</span>
              <span aria-hidden="true" className="hidden sm:inline text-black/20">
                ·
              </span>
              <span>Kanpur, India</span>
            </motion.div>

            {/* Oversized Candidate Name with Masked Entrance */}
            <div className="overflow-hidden pb-1">
              <motion.h1
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: '40%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{ duration: 0.85, delay: 0.06, ease: APPLE_EASE }}
                className="text-5xl sm:text-6xl lg:text-[72px] font-bold tracking-[-0.04em] leading-[1.03] text-[#1D1D1F]"
                style={{ textWrap: 'balance' }}
              >
                {personal.name}
              </motion.h1>
            </div>

            {/* Dynamic Role Transition */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: APPLE_EASE }}
              className="mt-2.5 h-9 sm:h-11 relative overflow-hidden flex items-center"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={HERO_ROLE_TITLES[roleIndex]}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: APPLE_EASE }}
                  className="text-xl sm:text-[26px] font-semibold tracking-[-0.025em] text-[#0071E3] leading-tight"
                >
                  {HERO_ROLE_TITLES[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            {/* Concise Editorial Pitch */}
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: APPLE_EASE }}
              className="mt-5 text-base sm:text-[18px] text-[#6E6E73] leading-[1.6] max-w-xl"
            >
              Building meaningful software through code, clarity, and intelligent
              systems. Computer Science (AI &amp; ML) undergraduate at PSIT Kanpur
              ({personal.cgpaDisplay} CGPA) crafting full-stack applications with
              React, TypeScript, Node.js, PostgreSQL, and Java.
            </motion.p>

            {/* Primary CTA + Secondary Text Links */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: APPLE_EASE }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3.5"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] rounded-full transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0071E3]"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 py-2 text-[14px] font-medium text-[#0071E3] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded"
              >
                <span>View Resume</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 py-2 text-[14px] font-medium text-[#1D1D1F] hover:text-[#0071E3] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded"
              >
                <span>Let&apos;s Connect</span>
              </a>
            </motion.div>

            {/* Clean Monochrome Profile Links */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.46, ease: APPLE_EASE }}
              className="mt-7 pt-5 border-t border-black/[0.08] flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-2.5 text-[13px] font-medium text-[#6E6E73]"
            >
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#1D1D1F] transition-colors whitespace-nowrap"
                aria-label="GitHub Profile (opens in new tab)"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#1D1D1F] transition-colors whitespace-nowrap"
                aria-label="LinkedIn Profile (opens in new tab)"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personal.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#1D1D1F] transition-colors whitespace-nowrap"
                aria-label="LeetCode Profile (600+ Problems Solved, Peak Rating 1538)"
              >
                <Code2 className="w-4 h-4" />
                <span>LeetCode</span>
              </a>
              <a
                href={personal.hackerrankUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#1D1D1F] transition-colors whitespace-nowrap"
                aria-label="HackerRank Profile (5-Star SQL, 4-Star Problem Solving, 3-Star Java)"
              >
                <Terminal className="w-4 h-4" />
                <span>HackerRank</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Minimal Apple Studio Portrait Card (Seamless Circular Mask) */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: APPLE_EASE }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="bg-[#F5F5F7] rounded-[28px] p-6 sm:p-7 border border-black/[0.05] flex flex-col items-center justify-between gap-6">
              <div className="relative w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[310px] aspect-square rounded-full overflow-hidden bg-[#5F6368] ring-1 ring-black/[0.08] shadow-[0_14px_32px_rgba(0,0,0,0.08)]">
                {portraitFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white/90 p-8 text-center">
                    <span className="text-4xl font-bold tracking-tight">TT</span>
                    <span className="mt-2 text-xs text-white/70">
                      {personal.name}
                    </span>
                  </div>
                ) : (
                  <motion.div
                    style={prefersReduced ? undefined : { scale: portraitScale }}
                    className="w-full h-full"
                  >
                    <img
                      src={personal.profilePicture || '/assets/aistudio/Tejas_b16d8a21.jpeg'}
                      alt="Tejas Tiwari — Full-Stack Software Developer"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="w-full h-full object-cover object-[50%_58%] scale-[1.16]"
                    />
                  </motion.div>
                )}
              </div>

              {/* Clean Studio Caption below Portrait (no overlays on face) */}
              <div className="w-full pt-4 border-t border-black/[0.07] flex items-center justify-between gap-4 text-[12px]">
                <div>
                  <div className="font-semibold text-[#1D1D1F]">
                    B.Tech CSE (AI &amp; ML)
                  </div>
                  <div className="text-[#6E6E73]">
                    PSIT Kanpur · {personal.duration}
                  </div>
                </div>
                <div className="text-right font-mono-code tabular-nums text-[#6E6E73] shrink-0">
                  <span className="text-[#1D1D1F] font-semibold">
                    {personal.cgpaDisplay}
                  </span>{' '}
                  CGPA
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Apple Keynote Metric Bar */}
        <StaggerContainer
          staggerDelay={0.08}
          className="mt-10 lg:mt-12 pt-8 border-t border-black/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-y-7 gap-x-8"
        >
          {achievementsSummary.map((item, idx) => (
            <StaggerItem key={idx} yOffset={14}>
              <div className="flex flex-col">
                <span className="text-3xl sm:text-[38px] font-bold tracking-[-0.035em] text-[#1D1D1F] font-mono-code tabular-nums leading-none">
                  {item.value}
                </span>
                <span className="mt-2 text-[13px] font-semibold text-[#1D1D1F]">
                  {item.label}
                </span>
                <span className="mt-0.5 text-[12px] text-[#6E6E73] leading-relaxed">
                  {item.context}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </motion.div>

      {/* Smooth Scroll Exploration Indicator */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7, ease: APPLE_EASE }}
        className="mt-6 lg:mt-8 flex justify-center relative z-10"
      >
        <a
          href="#about"
          aria-label="Scroll to explore About section"
          className="group inline-flex flex-col items-center gap-1 text-[12px] font-medium text-[#86868B] hover:text-[#1D1D1F] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded-md px-2 py-1"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
};
