import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  ArrowUpRight,
  Layers,
  ShieldCheck,
  Braces,
  Sparkles,
} from 'lucide-react';
import {
  Reveal,
  SpotlightTiltCard,
  MagneticButton,
} from './motion/MotionWrappers';
import {
  GhostSectionNumber,
  ScrambleEyebrow,
  SectionTopRule,
} from './motion/SectionDecorations';
import { SectionDomainMotion } from './SectionDomainMotion';
import {
  ABOUT_HEADING_TEXT,
  ABOUT_SEQUENCE_CONFIG,
  computeCardStackOrigins,
  computeProgressLineScale,
  splitHeadingIntoWords,
  type SlotRect,
} from '../utils/aboutScrollSequence';

gsap.registerPlugin(ScrollTrigger);

const ENGINEERING_DOMAINS = [
  {
    index: '01',
    title: 'Full-Stack Web Engineering',
    description: 'React, TypeScript & Node.js apps.',
    icon: Layers,
  },
  {
    index: '02',
    title: 'Backend Security & Databases',
    description: 'JWT, RBAC, REST APIs & PostgreSQL.',
    icon: ShieldCheck,
  },
  {
    index: '03',
    title: 'Algorithms & Java Engineering',
    description: 'Java OOP, DP & graph algorithms.',
    icon: Braces,
  },
  {
    index: '04',
    title: 'AI-Integrated Applications',
    description: 'Gemini & OpenAI grading workflows.',
    icon: Sparkles,
  },
];

export const About: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;
  const prefersReduced = Boolean(useReducedMotion());

  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const headingWords = useMemo(() => splitHeadingIntoWords(ABOUT_HEADING_TEXT), []);

  useEffect(() => {
    const section = sectionRef.current;
    const pinStage = pinStageRef.current;
    const progressBar = progressBarRef.current;
    const grid = gridRef.current;
    if (!section || !pinStage || !progressBar || !grid) return;

    const words = wordRefs.current.filter((el): el is HTMLSpanElement => Boolean(el));
    const cards = cardRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
    if (words.length === 0 || cards.length === 0) return;

    const measureOffsets = () => {
      const rects: SlotRect[] = cards.map((el) => ({
        left: el.offsetLeft,
        top: el.offsetTop,
        width: el.offsetWidth,
        height: el.offsetHeight,
      }));
      return computeCardStackOrigins(rects, 6);
    };

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Reduced motion: show everything crisp and static with zero scroll movement
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(words, { opacity: 1 });
        gsap.set(cards, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });
        gsap.set(progressBar, { scaleX: 1 });
        pinStage.dataset.pinned = 'false';
        pinStage.dataset.progress = '1';
      });

      // Desktop: full pinned scroll sequence
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const {
          wordDimOpacity,
          wordFullOpacity,
          cardStartRotateDeg,
          cardEndRotateDeg,
          cardStartScale,
          cardStartOpacity,
          wordsPhaseStart,
          wordsPhaseEnd,
          cardsPhaseStart,
          cardsPhaseEnd,
          desktopPinDistancePx,
          cardStaggerRatio,
        } = ABOUT_SEQUENCE_CONFIG;

        const updateProgressAttrs = (progress: number) => {
          const clamped = computeProgressLineScale(progress);
          pinStage.dataset.progress = clamped.toFixed(3);
          progressBar.dataset.progress = clamped.toFixed(3);
        };

        // Initial resting pre-scroll states
        gsap.set(words, { opacity: wordDimOpacity });
        gsap.set(progressBar, { scaleX: 0, transformOrigin: 'left center' });
        gsap.set(cards, {
          x: (i: number) => measureOffsets()[i]?.x ?? 0,
          y: (i: number) => measureOffsets()[i]?.y ?? 0,
          rotation: cardStartRotateDeg,
          scale: cardStartScale,
          opacity: cardStartOpacity,
          zIndex: (i: number) => cards.length - i,
          transformOrigin: 'center center',
        });

        pinStage.dataset.pinned = 'true';
        updateProgressAttrs(0);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinStage,
            start: 'top 64px',
            end: `+=${desktopPinDistancePx}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              updateProgressAttrs(self.progress);
            },
          },
        });

        // Subtle left-side horizontal progress line fills 0 -> 100% across the entire sequence
        tl.fromTo(
          progressBar,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', duration: 1 },
          0
        );

        // Phase 1: heading words light up one by one from 15% opacity to 100%
        const wordSpan = wordsPhaseEnd - wordsPhaseStart;
        const perWordStep = wordSpan / words.length;
        const perWordDuration = perWordStep * 1.15;

        words.forEach((word, i) => {
          tl.fromTo(
            word,
            { opacity: wordDimOpacity },
            {
              opacity: wordFullOpacity,
              ease: 'none',
              duration: perWordDuration,
            },
            wordsPhaseStart + i * perWordStep
          );
        });

        // Phase 2: four focus cards unstack and fan out from the center with a stagger, rotating -3deg -> 0deg
        const cardPhaseSpan = cardsPhaseEnd - cardsPhaseStart;
        const totalStagger = Math.max(0, cards.length - 1) * cardStaggerRatio;
        const cardDuration = Math.max(0.2, 1 - totalStagger) * cardPhaseSpan;
        const staggerStep = cardStaggerRatio * cardPhaseSpan;

        tl.fromTo(
          cards,
          {
            x: (i: number) => measureOffsets()[i]?.x ?? 0,
            y: (i: number) => measureOffsets()[i]?.y ?? 0,
            rotation: cardStartRotateDeg,
            scale: cardStartScale,
            opacity: cardStartOpacity,
          },
          {
            x: 0,
            y: 0,
            rotation: cardEndRotateDeg,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            duration: cardDuration,
            stagger: staggerStep,
          },
          cardsPhaseStart
        );

        return () => {
          pinStage.dataset.pinned = 'false';
          gsap.set(cards, { clearProps: 'x,y,rotation,scale,opacity,zIndex' });
          gsap.set(words, { clearProps: 'opacity' });
          gsap.set(progressBar, { clearProps: 'transform' });
        };
      });

      // Tablet & Mobile: natural unpinned scrub so touch scroll is never trapped
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        const {
          wordDimOpacity,
          wordFullOpacity,
          cardStartRotateDeg,
          cardEndRotateDeg,
          cardStartScale,
          cardStartOpacity,
        } = ABOUT_SEQUENCE_CONFIG;

        pinStage.dataset.pinned = 'false';
        gsap.set(words, { opacity: wordDimOpacity });
        gsap.set(progressBar, { scaleX: 0, transformOrigin: 'left center' });
        gsap.set(cards, {
          y: 26,
          rotation: cardStartRotateDeg,
          scale: cardStartScale,
          opacity: cardStartOpacity,
        });

        const mobileTl = gsap.timeline({
          scrollTrigger: {
            trigger: pinStage,
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 0.45,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const clamped = computeProgressLineScale(self.progress);
              pinStage.dataset.progress = clamped.toFixed(3);
              progressBar.dataset.progress = clamped.toFixed(3);
            },
          },
        });

        mobileTl.to(progressBar, { scaleX: 1, ease: 'none', duration: 1 }, 0);
        mobileTl.to(
          words,
          {
            opacity: wordFullOpacity,
            ease: 'none',
            duration: 0.25,
            stagger: 0.055,
          },
          0
        );
        mobileTl.to(
          cards,
          {
            y: 0,
            rotation: cardEndRotateDeg,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            duration: 0.36,
            stagger: 0.08,
          },
          0.35
        );

        return () => {
          gsap.set(cards, { clearProps: 'y,rotation,scale,opacity' });
          gsap.set(words, { clearProps: 'opacity' });
          gsap.set(progressBar, { clearProps: 'transform' });
        };
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-transparent border-t border-black/[0.08] dark:border-white/[0.08] relative overflow-x-clip"
    >
      <SectionTopRule />
      <SectionDomainMotion variant="neural-attention" />

      {/* Pinned Scroll Sequence Stage */}
      <div
        ref={pinStageRef}
        data-testid="about-pin-stage"
        data-pinned="false"
        data-progress="0"
        className="relative z-10 flex items-center lg:min-h-[calc(100svh-64px)] py-20 lg:py-14"
      >
        <div className="max-w-[1200px] w-full mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Pinned Word-by-Word Heading + Horizontal Lime Progress Line */}
            <div className="lg:col-span-5 relative">
              <GhostSectionNumber number="01" />

              <div className="relative z-10">
                <ScrambleEyebrow
                  text="01. About me"
                  className="font-mono-code text-[12px] font-medium tracking-[0.04em] text-[#3D5A00] dark:text-[#C6F432] mb-4"
                />

                <h2
                  aria-label={ABOUT_HEADING_TEXT}
                  data-testid="about-heading"
                  className="font-display text-4xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-bold tracking-[-0.035em] leading-[1.06] text-[#0A0A0B] dark:text-[#F4F4F5]"
                  style={{ textWrap: 'balance' }}
                >
                <span aria-hidden="true">
                  {headingWords.map((word, idx) => (
                    <span
                      key={`${word}-${idx}`}
                      ref={(el) => {
                        wordRefs.current[idx] = el;
                      }}
                      data-testid="about-heading-word"
                      className="inline-block mr-[0.25em] last:mr-0"
                      style={{
                        opacity: prefersReduced
                          ? 1
                          : ABOUT_SEQUENCE_CONFIG.wordDimOpacity,
                      }}
                    >
                      {word}
                    </span>
                  ))}
                </span>
              </h2>

              {/* Subtle Horizontal Lime Progress Line along the left side */}
              <div
                aria-hidden="true"
                className="mt-8 w-full max-w-[260px] h-[2px] rounded-full bg-black/12 dark:bg-white/12 overflow-hidden"
              >
                <div
                  ref={progressBarRef}
                  data-testid="about-progress-line"
                  data-progress="0"
                  className="h-full w-full rounded-full bg-[#3D5A00] dark:bg-[#C6F432] origin-left"
                  style={{
                    transform: prefersReduced ? 'scaleX(1)' : 'scaleX(0)',
                  }}
                />
              </div>

                <div className="mt-8 space-y-3 text-[15px] sm:text-[16px] leading-[1.58] text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 max-w-[44ch]">
                  {personal.bioParagraphs.map((sentence, idx) => (
                    <p key={idx}>{sentence}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Four Focus Cards — stack at center and fan out (-3deg -> 0deg) */}
            <div className="lg:col-span-7">
              <h3 className="font-mono-code text-[12px] font-medium tracking-[0.04em] text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70 mb-5">
                Core Engineering Focus
              </h3>

              <div
                ref={gridRef}
                data-testid="about-focus-grid"
                className="relative grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                {ENGINEERING_DOMAINS.map((domain, idx) => {
                  const Icon = domain.icon;
                  return (
                    <div
                      key={domain.index}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      data-testid="about-focus-card"
                      data-card-index={domain.index}
                      className="relative h-full will-change-transform"
                    >
                      <SpotlightTiltCard className="group h-full p-6 rounded-2xl bg-white dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.1] hover:-translate-y-1 hover:border-[#3D5A00]/50 dark:hover:border-[#C6F432]/70 shadow-[0_14px_34px_-22px_rgba(0,0,0,0.22)] dark:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.72)] hover:shadow-[0_14px_34px_-12px_rgba(61,90,0,0.22)] dark:hover:shadow-[0_16px_38px_-12px_rgba(198,244,50,0.25)] transition-all duration-300">
                        <div className="flex items-center justify-between gap-3">
                          <div className="w-11 h-11 rounded-xl bg-[#C6F432]/25 dark:bg-[#C6F432]/12 border border-[#3D5A00]/20 dark:border-[#C6F432]/30 flex items-center justify-center text-[#3D5A00] dark:text-[#C6F432] transition-colors group-hover:bg-[#C6F432] group-hover:text-[#0A0A0B]">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <span className="font-mono-code text-[11px] font-semibold tabular-nums text-[#0A0A0B]/50 dark:text-[#F4F4F5]/50 group-hover:text-[#3D5A00] dark:group-hover:text-[#C6F432] transition-colors">
                            {domain.index}
                          </span>
                        </div>
                        <h4 className="font-display mt-5 text-[18px] font-semibold tracking-[-0.02em] text-[#0A0A0B] dark:text-[#F4F4F5]">
                          {domain.title}
                        </h4>
                        <p className="mt-1.5 text-[13.5px] text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 leading-snug">
                          {domain.description}
                        </p>
                      </SpotlightTiltCard>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Target Roles & Availability Banner (unpinned continuation inside About) */}
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 pb-20 md:pb-[120px] relative z-10">
        <Reveal delay={0.08}>
          <div className="p-8 rounded-3xl bg-[#0A0A0B] dark:bg-[#16161A] text-[#F4F4F5] border border-black/15 dark:border-white/10 space-y-6">
            <div>
              <h3 className="font-mono-code text-[12px] font-medium text-[#C6F432] mb-2">
                Target Internship Roles
              </h3>
              <p className="text-[15px] text-[#F4F4F5]/90 leading-relaxed">
                {personal.careerInterests.join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/15">
              <div className="text-[14px] text-[#F4F4F5]/75">
                <span className="font-semibold text-white">
                  Immediate Availability
                </span>
                <span aria-hidden="true" className="mx-2 text-white/30">
                  ·
                </span>
                <span>
                  Ready for remote or on-site SDE &amp; full-stack
                  internships
                </span>
              </div>
              <MagneticButton>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] transition-colors whitespace-nowrap"
                >
                  <span>Start a conversation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
