import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Code2,
  Terminal,
  ChevronDown,
} from 'lucide-react';
import {
  APPLE_EASE,
  MOTION_DURATION,
  Magnetic,
  FloatingSpringBadge,
  SplitText,
  Parallax,
} from './motion';
import { EngineeringBackdropMotion } from './EngineeringBackdropMotion';
import { computeRingCircumference } from '../utils/preloader';

const RING_RADIUS = 49.2;
const RING_CIRCUMFERENCE = computeRingCircumference(RING_RADIUS);

export interface HeroProps {
  /** Gates the entrance choreography so headline, portrait ring, and chips animate during the preloader split reveal. */
  revealActive?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ revealActive = true }) => {
  const prefersReduced = Boolean(useReducedMotion());
  const [portraitFailed, setPortraitFailed] = useState(false);

  const { personal } = PORTFOLIO_DATA;

  const socialLinks = [
    {
      label: 'GitHub',
      href: personal.githubUrl,
      icon: Github,
    },
    {
      label: 'LinkedIn',
      href: personal.linkedinUrl,
      icon: Linkedin,
    },
    {
      label: 'LeetCode',
      href: personal.leetcodeUrl,
      icon: Code2,
    },
    {
      label: 'HackerRank',
      href: personal.hackerrankUrl,
      icon: Terminal,
    },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 pb-6 sm:pt-28 sm:pb-10 bg-[#F7F7F5] dark:bg-[#0A0A0B] overflow-hidden transition-colors duration-300"
    >
      {/* Subtle Animated Architectural Grid & Noise Backdrop */}
      <EngineeringBackdropMotion />

      {/* Vertically Centered Two-Column Hero Content */}
      <div className="flex-1 flex items-center max-w-[1200px] mx-auto w-full px-6 sm:px-8 relative z-10 py-4 sm:py-6 lg:py-8">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12 items-center">
          {/* Left Column: Eyebrow, Display Headline, Supporting Sentence, 2 CTAs, Slim Social Row */}
          <div className="md:col-span-7 text-left">
            {/* Status Badges Row: Live Availability + Discipline Eyebrow */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5">
              <FloatingSpringBadge
                active={revealActive}
                entranceDelay={0.14}
                ambientFloat
                floatDelay={0}
                pullStrength={0.14}
                tiltDegrees={6}
                hoverLift={-3}
              >
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] sm:text-[12px] font-medium text-[#1F3100] dark:text-[#E4F9A2] bg-[#C6F432]/18 dark:bg-[#C6F432]/10 border border-[#4A6A00]/20 dark:border-[#C6F432]/25 hover:bg-[#C6F432]/30 dark:hover:bg-[#C6F432]/20 hover:border-[#4A6A00]/40 dark:hover:border-[#C6F432]/50 shadow-[0_2px_10px_-4px_rgba(74,106,0,0.2)] dark:shadow-[0_2px_14px_-4px_rgba(198,244,50,0.22)] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                >
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    {!prefersReduced && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4A6A00] dark:bg-[#C6F432] opacity-65" />
                    )}
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4A6A00] dark:bg-[#C6F432]" />
                  </span>
                  <span>Open to 2026 internships</span>
                </a>
              </FloatingSpringBadge>

              <FloatingSpringBadge
                active={revealActive}
                entranceDelay={0.22}
                ambientFloat
                floatDelay={1.1}
                pullStrength={0.12}
                tiltDegrees={5}
                hoverLift={-2.5}
              >
                <span className="font-mono-code inline-flex items-center px-3 py-1 rounded-full text-[11px] sm:text-[12px] font-medium tracking-[0.04em] uppercase text-[#3D5A00] dark:text-[#C6F432] bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/12 hover:border-[#3D5A00]/35 dark:hover:border-[#C6F432]/40 transition-colors cursor-default whitespace-normal sm:whitespace-nowrap text-center">
                  AI/ML Engineer · Full-Stack Developer
                </span>
              </FloatingSpringBadge>
            </div>

            {/* Massive Space Grotesk Display Headline with masked SplitText */}
            <SplitText
              as="h1"
              mode="lines"
              variant="hero"
              immediate
              trigger={revealActive}
              delay={0.08}
              text={'I build intelligent\nsoftware, end to end'}
              trailing={<span className="text-[#3D5A00] dark:text-[#C6F432]">.</span>}
              className="font-display text-[38px] sm:text-[54px] lg:text-[60px] xl:text-[66px] font-bold tracking-[-0.04em] leading-[1.03] text-[#0A0A0B] dark:text-[#F4F4F5]"
            />

            {/* Single Sentence of Supporting Copy */}
            <motion.p
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={revealActive ? { opacity: 1, y: 0 } : { opacity: 0, y: prefersReduced ? 0 : 18 }}
              transition={{
                duration: MOTION_DURATION.standard,
                delay: revealActive && !prefersReduced ? 0.24 : 0,
                ease: APPLE_EASE,
              }}
              className="mt-4 sm:mt-6 text-[15px] sm:text-[18px] text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 leading-[1.6] sm:leading-[1.65] max-w-xl"
            >
              Computer Science (AI &amp; ML) undergraduate crafting production
              React, TypeScript, Node.js, PostgreSQL, and Java applications
              powered by applied AI.
            </motion.p>

            {/* Exactly Two CTAs: Primary Accent + Secondary Ghost */}
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={revealActive ? { opacity: 1, y: 0 } : { opacity: 0, y: prefersReduced ? 0 : 18 }}
              transition={{
                duration: MOTION_DURATION.standard,
                delay: revealActive && !prefersReduced ? 0.32 : 0,
                ease: APPLE_EASE,
              }}
              className="mt-6 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <Magnetic radius={110} strength={0.22}>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 text-[13px] sm:text-[14px] font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] rounded-full transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C6F432]"
                >
                  <span>View my work</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Magnetic>

              <Magnetic radius={110} strength={0.22}>
                <a
                  href={personal.resumeUrl}
                  download={personal.resumeFileName}
                  className="inline-flex items-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 text-[13px] sm:text-[14px] font-medium text-[#0A0A0B] dark:text-[#F4F4F5] bg-transparent hover:bg-black/[0.04] dark:hover:bg-white/[0.06] border border-black/20 dark:border-white/20 hover:border-[#3D5A00] dark:hover:border-[#C6F432] rounded-full transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                >
                  <Download className="w-4 h-4" />
                  <span>Download resume</span>
                </a>
              </Magnetic>
            </motion.div>

            {/* Labeled Social Pill Badges with Floating Hover Physics */}
            <div
              className="mt-6 pt-5 sm:mt-8 sm:pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-2.5"
              aria-label="Social and coding profiles"
            >
              {socialLinks.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <FloatingSpringBadge
                    key={item.label}
                    active={revealActive}
                    entranceDelay={0.34 + idx * 0.06}
                    pullStrength={0.18}
                    tiltDegrees={8}
                    hoverLift={-3.5}
                    ambientFloat
                    floatDelay={idx * 0.45}
                  >
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.label} (opens in new tab)`}
                      className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[12px] sm:text-[13px] font-medium text-[#0A0A0B]/85 dark:text-[#F4F4F5]/85 bg-black/[0.025] dark:bg-white/[0.03] hover:bg-[#C6F432] dark:hover:bg-[#C6F432] hover:text-[#0A0A0B] dark:hover:text-[#0A0A0B] border border-black/15 dark:border-white/15 hover:border-[#C6F432] dark:hover:border-[#C6F432] hover:shadow-[0_10px_24px_-10px_rgba(74,106,0,0.35)] dark:hover:shadow-[0_10px_28px_-10px_rgba(198,244,50,0.4)] transition-[background-color,color,border-color,box-shadow] duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                    >
                      <Icon
                        className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-115 group-hover:-rotate-6"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </a>
                  </FloatingSpringBadge>
                );
              })}
            </div>
          </div>

          {/* Right Column: Editorial Portrait Composition with subtle GSAP Parallax & SVG lime ring reveal */}
          <div className="md:col-span-5 md:self-start flex items-center md:items-start justify-center md:justify-end">
            <Parallax speed={-0.35} className="w-full max-w-[320px] sm:max-w-[360px] md:max-w-[300px] lg:max-w-[388px] xl:max-w-[416px]">
              <motion.div
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={revealActive ? { opacity: 1, y: 0 } : { opacity: 0, y: prefersReduced ? 0 : 18 }}
                transition={{
                  duration: prefersReduced ? MOTION_DURATION.standard : MOTION_DURATION.hero,
                  delay: revealActive && !prefersReduced ? 0.08 : 0,
                  ease: APPLE_EASE,
                }}
                className="relative w-full"
              >
                {/* Soft ambient lime halo behind the circular portrait */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none -inset-6 sm:-inset-10 absolute rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(198,244,50,0.09)_0%,rgba(198,244,50,0.025)_48%,transparent_72%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(198,244,50,0.11)_0%,rgba(198,244,50,0.03)_46%,transparent_72%)]"
                />

                {/* Precision Lime Ring drawing itself around the portrait via stroke-dashoffset */}
                <svg
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                  data-testid="hero-lime-ring"
                  className="pointer-events-none absolute -inset-[5px] sm:-inset-[7px] w-[calc(100%+10px)] sm:w-[calc(100%+14px)] h-[calc(100%+10px)] sm:h-[calc(100%+14px)] -rotate-90 overflow-visible"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.45"
                    className="text-black/[0.08] dark:text-white/[0.09]"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r={RING_RADIUS}
                    fill="none"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    initial={{
                      strokeDashoffset: prefersReduced ? 0 : RING_CIRCUMFERENCE,
                      opacity: prefersReduced ? 0 : 0.4,
                    }}
                    animate={{
                      strokeDashoffset: revealActive ? 0 : RING_CIRCUMFERENCE,
                      opacity: revealActive ? 1 : 0.25,
                    }}
                    transition={{
                      strokeDashoffset: {
                        duration: prefersReduced ? 0.01 : 1.05,
                        delay: revealActive && !prefersReduced ? 0.12 : 0,
                        ease: APPLE_EASE,
                      },
                      opacity: {
                        duration: 0.45,
                        ease: APPLE_EASE,
                      },
                    }}
                    className="stroke-[#5B7F00] dark:stroke-[#C6F432]"
                  />
                </svg>

                {/* Circular Portrait Frame — crops out the outer black margin of the attached image seamlessly */}
                <figure
                  data-testid="hero-portrait-frame"
                  className="group relative aspect-square w-full rounded-full overflow-hidden border border-black/10 dark:border-white/[0.12] bg-[#3E4144] shadow-[0_28px_64px_-24px_rgba(0,0,0,0.38)] dark:shadow-[0_32px_72px_-26px_rgba(0,0,0,0.88)]"
                >
                  {/* Original Attached Portrait scales from 1.15 -> 1 during the reveal */}
                  <motion.div
                    data-testid="hero-portrait-scale"
                    initial={prefersReduced ? { scale: 1 } : { scale: 1.15 }}
                    animate={revealActive || prefersReduced ? { scale: 1 } : { scale: 1.15 }}
                    transition={{
                      duration: prefersReduced ? 0.01 : 1.05,
                      delay: revealActive && !prefersReduced ? 0.06 : 0,
                      ease: APPLE_EASE,
                    }}
                    className="relative w-full h-full will-change-transform"
                  >
                    {portraitFailed ? (
                      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center bg-[#111215] text-white p-6 text-center">
                        <span className="font-display text-5xl font-bold tracking-tight text-[#C6F432]">
                          TT
                        </span>
                        <span className="mt-3 text-xs text-[#F4F4F5]/70">
                          {personal.name}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={
                          personal.profilePicture ||
                          '/assets/aistudio/Tejas_b16d8a21.jpeg'
                        }
                        alt="Portrait of Tejas Tiwari in a dark suit and tie"
                        width={1013}
                        height={1280}
                        loading="eager"
                        decoding="sync"
                        fetchPriority="high"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitFailed(true)}
                        className="absolute left-[-3.65%] top-[-24.14%] w-[108.69%] h-[137.34%] max-w-none select-none transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    )}
                  </motion.div>
                </figure>
              </motion.div>
            </Parallax>
          </div>
        </div>
      </div>

      {/* Bottom Scroll-Down Indicator */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.42, ease: APPLE_EASE }}
        className="relative z-10 flex justify-center pt-2"
      >
        <a
          href="#about"
          aria-label="Scroll down to About section"
          className="group inline-flex flex-col items-center gap-1.5 px-4 py-1 text-[#0A0A0B]/60 dark:text-[#F4F4F5]/60 hover:text-[#3D5A00] dark:hover:text-[#C6F432] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432] rounded-full"
        >
          <span className="font-mono-code text-[10px] uppercase tracking-[0.18em]">
            Scroll
          </span>
          <span
            aria-hidden="true"
            className="flex items-center justify-center transition-transform duration-300 group-hover:translate-y-1"
          >
            <ChevronDown className="w-4 h-4 text-[#3D5A00] dark:text-[#C6F432]" />
          </span>
        </a>
      </motion.div>
    </section>
  );
};
