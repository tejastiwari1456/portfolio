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
  Github,
  Linkedin,
  Code2,
  Terminal,
} from 'lucide-react';
import { APPLE_EASE } from './motion/MotionWrappers';
import { EngineeringBackdropMotion } from './EngineeringBackdropMotion';
import { PaperPortraitFolio } from './PaperPortraitFolio';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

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

  const headerOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.55]);
  const headerY = useTransform(scrollYProgress, [0, 1], ['0px', '-20px']);

  const { personal } = PORTFOLIO_DATA;

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative pt-24 pb-2 sm:pt-28 sm:pb-4 lg:pt-30 lg:pb-6 bg-white overflow-hidden"
    >
      {/* Subtle Software Engineering Architectural Flank Motion */}
      <EngineeringBackdropMotion />

      <div className="max-w-5xl mx-auto w-full px-5 sm:px-8 relative z-10">
        {/* Centered Editorial Introduction */}
        <motion.div
          style={prefersReduced ? undefined : { opacity: headerOpacity, y: headerY }}
          className="max-w-3xl mx-auto text-center flex flex-col items-center"
        >
          {/* Unboxed Metadata Line */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: APPLE_EASE }}
            className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-[#475569] mb-4"
          >
            <span className="text-[#0F766E] font-semibold">
              {personal.availability}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>Kanpur, India</span>
          </motion.div>

          {/* Centered Candidate Headline */}
          <div className="overflow-hidden pb-1">
            <motion.h1
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: '35%' }}
              animate={{ opacity: 1, y: '0%' }}
              transition={{ duration: 0.75, delay: 0.05, ease: APPLE_EASE }}
              className="text-5xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.04em] leading-[1.03] text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              {personal.name}
            </motion.h1>
          </div>

          {/* Centered Role Transition with Subtle Caret */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: APPLE_EASE }}
            className="mt-2.5 h-9 sm:h-10 relative overflow-hidden flex items-center justify-center"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={HERO_ROLE_TITLES[roleIndex]}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: APPLE_EASE }}
                className="inline-flex items-center gap-1.5 text-xl sm:text-[24px] font-semibold tracking-[-0.02em] text-[#2B4C7E] leading-tight"
              >
                <span>{HERO_ROLE_TITLES[roleIndex]}</span>
                {!prefersReduced && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1.05, repeat: Infinity, ease: 'easeInOut' }}
                    className="inline-block w-[2px] h-5 sm:h-6 bg-[#2B4C7E]/75 rounded-full"
                  />
                )}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* Centered Concise Pitch */}
          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: APPLE_EASE }}
            className="mt-4 text-base sm:text-[17px] text-[#475569] leading-[1.65] max-w-2xl mx-auto"
          >
            Building meaningful software through code, clarity, and intelligent
            systems. Computer Science (AI &amp; ML) undergraduate at PSIT Kanpur
            ({personal.cgpaDisplay} CGPA) crafting full-stack applications with
            React, TypeScript, Node.js, PostgreSQL, and Java.
          </motion.p>

          {/* Subtle, Executive Non-Neon Action Buttons */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26, ease: APPLE_EASE }}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-2.5 text-[14px] font-medium text-white bg-[#1E293B] hover:bg-[#0F172A] rounded-full shadow-xs transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E293B]"
            >
              <span>Explore Selected Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-[14px] font-medium text-[#1E293B] bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] hover:border-[#94A3B8] rounded-full shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E293B]"
            >
              <span>View Resume</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-[14px] font-medium text-[#334155] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E293B] rounded"
            >
              <span>Let&apos;s Connect</span>
            </a>
          </motion.div>

          {/* Centered Quiet Profile Links */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.34, ease: APPLE_EASE }}
            className="mt-6 pt-5 border-t border-[#0F172A]/[0.08] grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-items-center sm:justify-center gap-x-6 gap-y-2.5 text-[13px] font-medium text-[#475569]"
          >
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#0F172A] transition-colors whitespace-nowrap"
              aria-label="GitHub Profile (opens in new tab)"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#2B4C7E] transition-colors whitespace-nowrap"
              aria-label="LinkedIn Profile (opens in new tab)"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personal.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#334155] transition-colors whitespace-nowrap"
              aria-label="LeetCode Profile (600+ Problems Solved, Peak Rating 1538)"
            >
              <Code2 className="w-4 h-4" />
              <span>LeetCode</span>
            </a>
            <a
              href={personal.hackerrankUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#0F766E] transition-colors whitespace-nowrap"
              aria-label="HackerRank Profile (5-Star SQL, 4-Star Problem Solving, 3-Star Java)"
            >
              <Terminal className="w-4 h-4" />
              <span>HackerRank</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Centered Paper-Unfold Portrait Folio Leading Toward About Section */}
        <PaperPortraitFolio />
      </div>
    </section>
  );
};
