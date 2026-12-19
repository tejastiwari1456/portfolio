import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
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
  MOTION_SPRINGS,
  Magnetic,
  FloatingSpringBadge,
} from './motion';
import { EngineeringBackdropMotion } from './EngineeringBackdropMotion';
import { InteractiveHeadline } from './hero/InteractiveHeadline';
import { computeRingCircumference } from '../utils/preloader';
import { computeTiltAngles, HERO_SCENE_LIMITS } from '../utils/heroScene';

const RING_RADIUS = 49.2;
const RING_CIRCUMFERENCE = computeRingCircumference(RING_RADIUS);

export interface HeroProps {
  /** Gates the entrance choreography so headline, portrait ring, and chips animate during the preloader split reveal. */
  revealActive?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ revealActive = true }) => {
  const prefersReduced = Boolean(useReducedMotion());
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [spotlightActive, setSpotlightActive] = useState(false);
  const [portraitHovered, setPortraitHovered] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  // 400px cursor spotlight + masked hidden grid coordinates (GPU-composited, zero React re-renders on move)
  const spotX = useMotionValue(-999);
  const spotY = useMotionValue(-999);
  const smoothSpotX = useSpring(spotX, { stiffness: 260, damping: 32, mass: 0.35 });
  const smoothSpotY = useSpring(spotY, { stiffness: 260, damping: 32, mass: 0.35 });

  const spotlightGlow = useMotionTemplate`radial-gradient(${HERO_SCENE_LIMITS.spotlightRadiusPx}px circle at ${smoothSpotX}px ${smoothSpotY}px, rgba(198, 244, 50, 0.16), rgba(198, 244, 50, 0.045) 42%, transparent 72%)`;
  const spotlightMask = useMotionTemplate`radial-gradient(${HERO_SCENE_LIMITS.spotlightRadiusPx}px circle at ${smoothSpotX}px ${smoothSpotY}px, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 44%, transparent 76%)`;

  // Portrait subtle 3D tilt toward cursor (strictly bounded to ±8 degrees)
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, MOTION_SPRINGS.magnetic);
  const smoothTiltY = useSpring(tiltY, MOTION_SPRINGS.magnetic);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
    if (!spotlightActive) setSpotlightActive(true);

    // Subtle 3D tilt toward cursor across portrait zone
    if (portraitWrapRef.current) {
      const pRect = portraitWrapRef.current.getBoundingClientRect();
      const nx = (e.clientX - (pRect.left + pRect.width / 2)) / (pRect.width * 0.85);
      const ny = (e.clientY - (pRect.top + pRect.height / 2)) / (pRect.height * 0.85);
      const { rotateX, rotateY } = computeTiltAngles(nx, ny, HERO_SCENE_LIMITS.maxTiltDeg);
      tiltX.set(rotateX);
      tiltY.set(rotateY);
    }
  };

  const handleHeroPointerLeave = () => {
    setSpotlightActive(false);
    setPortraitHovered(false);
    tiltX.set(0);
    tiltY.set(0);
  };

  const { personal } = PORTFOLIO_DATA;

  const socialLinks = [
    { label: 'GitHub', href: personal.githubUrl, icon: Github },
    { label: 'LinkedIn', href: personal.linkedinUrl, icon: Linkedin },
    { label: 'LeetCode', href: personal.leetcodeUrl, icon: Code2 },
    { label: 'HackerRank', href: personal.hackerrankUrl, icon: Terminal },
  ];

  return (
    <section
      ref={heroRef}
      id="hero"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 pb-6 sm:pt-28 sm:pb-10 bg-[#F7F7F5] dark:bg-[#0A0A0B] overflow-hidden transition-colors duration-300"
    >
      {/* Animated Lime/Near-Black Mesh Gradient & Parallax Particle Field (DPR <= 1.5) */}
      <EngineeringBackdropMotion />

      {/* Hidden Architectural Grid Pattern illuminated strictly inside the 400px cursor spotlight */}
      {!prefersReduced && (
        <>
          <motion.div
            aria-hidden="true"
            data-testid="hero-spotlight-grid"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spotlightActive ? 1 : 0,
              backgroundImage:
                'linear-gradient(to right, rgba(198,244,50,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(198,244,50,0.22) 1px, transparent 1px)',
              backgroundSize: '42px 42px',
              maskImage: spotlightMask,
              WebkitMaskImage: spotlightMask,
            }}
          />
          <motion.div
            aria-hidden="true"
            data-testid="hero-cursor-spotlight"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spotlightActive ? 1 : 0,
              background: spotlightGlow,
            }}
          />
        </>
      )}

      {/* Vertically Centered Two-Column Interactive Hero Stage */}
      <div className="flex-1 flex items-center max-w-[1360px] mx-auto w-full px-5 sm:px-8 lg:px-10 relative z-10 py-4 sm:py-6">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          {/* Left Column: Chips, Giant Word-Split Headline, Copy, CTAs, Social Pills */}
          <div className="lg:col-span-8 text-left">
            {/* Status Badges Row */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-5 sm:mb-6">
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

            {/* Giant Word-Split Headline (clamp 64px to 140px on sm+, gracefully sized on 375px-390px) */}
            <InteractiveHeadline
              trigger={revealActive}
              delay={0.08}
              text={'I build intelligent\nsoftware, end to end'}
              trailing={<span className="text-[#3D5A00] dark:text-[#C6F432]">.</span>}
              className="font-display text-[clamp(33px,8.4vw,64px)] sm:text-[clamp(64px,5.6vw,140px)] font-bold tracking-[-0.045em] leading-[0.96] text-[#0A0A0B] dark:text-[#F4F4F5]"
            />

            {/* Supporting Sentence */}
            <motion.p
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={
                revealActive
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: prefersReduced ? 0 : 18 }
              }
              transition={{
                duration: MOTION_DURATION.standard,
                delay: revealActive && !prefersReduced ? 0.24 : 0,
                ease: APPLE_EASE,
              }}
              className="mt-5 sm:mt-7 text-[15px] sm:text-[18px] text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 leading-[1.6] sm:leading-[1.65] max-w-xl"
            >
              Computer Science (AI &amp; ML) undergraduate crafting production
              React, TypeScript, Node.js, PostgreSQL, and Java applications
              powered by applied AI.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={
                revealActive
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: prefersReduced ? 0 : 18 }
              }
              transition={{
                duration: MOTION_DURATION.standard,
                delay: revealActive && !prefersReduced ? 0.32 : 0,
                ease: APPLE_EASE,
              }}
              className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <Magnetic radius={80} strength={0.35}>
                <a
                  href="#projects"
                  data-testid="hero-cta-primary"
                  className="inline-flex items-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 text-[13px] sm:text-[14px] font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] rounded-full transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C6F432]"
                >
                  <span>View my work</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Magnetic>

              <Magnetic radius={80} strength={0.35}>
                <a
                  href={personal.resumeUrl}
                  download={personal.resumeFileName}
                  data-testid="hero-cta-secondary"
                  className="inline-flex items-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 text-[13px] sm:text-[14px] font-medium text-[#0A0A0B] dark:text-[#F4F4F5] bg-transparent hover:bg-black/[0.04] dark:hover:bg-white/[0.06] border border-black/20 dark:border-white/20 hover:border-[#3D5A00] dark:hover:border-[#C6F432] rounded-full transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                >
                  <Download className="w-4 h-4" />
                  <span>Download resume</span>
                </a>
              </Magnetic>
            </motion.div>

            {/* Labeled Social Pill Badges */}
            <div
              className="mt-6 pt-5 sm:mt-8 sm:pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-2.5 max-w-2xl"
              aria-label="Social and coding profiles"
            >
              {socialLinks.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <FloatingSpringBadge
                    key={item.label}
                    active={revealActive}
                    entranceDelay={0.34 + idx * 0.06}
                    pullStrength={0}
                    tiltDegrees={8}
                    hoverLift={-3.5}
                    ambientFloat
                    floatDelay={idx * 0.45}
                  >
                    <Magnetic radius={80} strength={0.35}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.label} (opens in new tab)`}
                        data-testid={`hero-social-${item.label.toLowerCase()}`}
                        className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[12px] sm:text-[13px] font-medium text-[#0A0A0B]/85 dark:text-[#F4F4F5]/85 bg-black/[0.025] dark:bg-white/[0.03] hover:bg-[#C6F432] dark:hover:bg-[#C6F432] hover:text-[#0A0A0B] dark:hover:text-[#0A0A0B] border border-black/15 dark:border-white/15 hover:border-[#C6F432] dark:hover:border-[#C6F432] hover:shadow-[0_10px_24px_-10px_rgba(74,106,0,0.35)] dark:hover:shadow-[0_10px_28px_-10px_rgba(198,244,50,0.4)] transition-[background-color,color,border-color,box-shadow] duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                      >
                        <Icon
                          className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-115 group-hover:-rotate-6"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </a>
                    </Magnetic>
                  </FloatingSpringBadge>
                );
              })}
            </div>
          </div>

          {/* Right Column: Circular Portrait with subtle 3D Tilt (max 8°), intensifying Lime Glow, and stroke-dashoffset ring */}
          <div className="lg:col-span-4 flex items-center justify-center lg:justify-end">
            <div
              ref={portraitWrapRef}
              onPointerEnter={() => {
                if (!prefersReduced) setPortraitHovered(true);
              }}
              onPointerLeave={() => setPortraitHovered(false)}
              className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px] xl:max-w-[396px]"
              style={prefersReduced ? undefined : { perspective: 950 }}
            >
              <motion.div
                data-testid="hero-portrait-tilt"
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={
                  revealActive
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: prefersReduced ? 0 : 18 }
                }
                transition={{
                  duration: prefersReduced ? MOTION_DURATION.standard : MOTION_DURATION.hero,
                  delay: revealActive && !prefersReduced ? 0.08 : 0,
                  ease: APPLE_EASE,
                }}
                style={
                  prefersReduced
                    ? undefined
                    : {
                        rotateX: smoothTiltX,
                        rotateY: smoothTiltY,
                        transformStyle: 'preserve-3d',
                      }
                }
                className="relative w-full will-change-transform"
              >
                {/* Ambient lime glow behind portrait — intensifies smoothly on hover */}
                <div
                  aria-hidden="true"
                  data-testid="hero-portrait-glow"
                  className="pointer-events-none absolute -inset-8 sm:-inset-12 rounded-full transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[radial-gradient(circle_at_50%_50%,rgba(198,244,50,0.32)_0%,rgba(198,244,50,0.12)_38%,transparent_72%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(198,244,50,0.36)_0%,rgba(198,244,50,0.14)_40%,transparent_72%)]"
                  style={{
                    opacity: portraitHovered ? 1 : 0.42,
                    transform: portraitHovered ? 'scale(1.1)' : 'scale(0.96)',
                  }}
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
                        className="absolute left-[-3.65%] top-[-24.14%] w-[108.69%] h-[137.34%] max-w-none select-none transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                  </motion.div>
                </figure>
              </motion.div>
            </div>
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
