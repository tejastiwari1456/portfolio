import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Reveal, StaggerContainer, StaggerItem } from './motion/MotionWrappers';
import {
  GhostSectionNumber,
  ScrambleEyebrow,
  SectionTopRule,
} from './motion/SectionDecorations';
import { SectionDomainMotion } from './SectionDomainMotion';

export const Education: React.FC = () => {
  const { education } = PORTFOLIO_DATA;

  return (
    <section
      id="education"
      className="py-20 md:py-[120px] bg-transparent text-[#0A0A0B] dark:text-[#F4F4F5] border-t border-black/[0.08] dark:border-white/[0.08] relative overflow-hidden"
    >
      <SectionTopRule />
      <SectionDomainMotion variant="transformer-tokens" />

      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 relative z-10">
        <div className="relative max-w-2xl mb-16">
          <GhostSectionNumber number="05" />
          <Reveal className="relative z-10">
            <ScrambleEyebrow
              text="05. Academic Background"
              className="font-mono-code text-[12px] font-medium tracking-[0.04em] text-[#3D5A00] dark:text-[#C6F432] mb-4"
            />
            <h2
              className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.04] text-[#0A0A0B] dark:text-[#F4F4F5]"
              style={{ textWrap: 'balance' }}
            >
              Education &amp; academic record.
            </h2>
            <p className="mt-4 text-base text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 leading-relaxed">
              Foundations in Computer Science, Artificial Intelligence,
              Mathematics, and analytical problem solving.
            </p>
          </Reveal>
        </div>

        {/* Clean Editorial Timeline with Subtle Connecting Accent Line */}
        <StaggerContainer
          staggerDelay={0.09}
          className="divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10"
        >
          {education.map((item, index) => {
            const isFirst = index === 0;
            const isLast = index === education.length - 1;
            return (
              <StaggerItem key={index} className="relative">
                {/* Connecting Vertical Accent Track (stops cleanly at first & last milestone) */}
                {!isFirst && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-2.5 sm:left-3.5 top-0 h-[50px] sm:h-[58px] w-px -translate-x-1/2 bg-[#3D5A00]/35 dark:bg-[#C6F432]/35"
                  />
                )}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-2.5 sm:left-3.5 top-[50px] sm:top-[58px] bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-[#3D5A00]/55 to-[#3D5A00]/30 dark:from-[#C6F432]/65 dark:to-[#C6F432]/25"
                  />
                )}

                {/* Crisp Geometric Milestone Node */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-2.5 sm:left-3.5 top-[45px] sm:top-[53px] w-2.5 h-2.5 -translate-x-1/2 rotate-45 border transition-colors ${
                    isFirst
                      ? 'bg-[#3D5A00] dark:bg-[#C6F432] border-[#3D5A00] dark:border-[#C6F432]'
                      : 'bg-[var(--scroll-bg)] border-[#3D5A00]/65 dark:border-[#C6F432]/65'
                  }`}
                />

                <div className="py-10 sm:py-12 pl-8 sm:pl-11 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                  {/* Left: Timeline & Location */}
                  <div className="lg:col-span-3 space-y-1">
                    <div className="font-mono-code text-[14px] font-semibold text-[#0A0A0B] dark:text-[#F4F4F5] tabular-nums">
                      {item.duration}
                    </div>
                    <div className="text-[13px] text-[#0A0A0B]/65 dark:text-[#F4F4F5]/65">
                      {item.location}
                    </div>
                  </div>

                  {/* Center: Degree, Institution & Highlights */}
                  <div className="lg:col-span-6">
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0A0A0B] dark:text-[#F4F4F5] leading-snug">
                      {item.degree}
                    </h3>
                    <p className="mt-1.5 text-[15px] font-medium text-[#0A0A0B]/80 dark:text-[#F4F4F5]/80">
                      {item.institution}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {item.details.map((detail, dIdx) => (
                        <li
                          key={dIdx}
                          className="text-[14px] text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 leading-relaxed flex items-start gap-2.5"
                        >
                          <span
                            aria-hidden="true"
                            className="text-[#3D5A00] dark:text-[#C6F432] mt-0.5 select-none"
                          >
                            —
                          </span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: Canonical Tabular Academic Metric */}
                  <div className="lg:col-span-3 lg:text-right">
                    <span
                      className={`font-display block text-3xl sm:text-4xl font-bold tracking-[-0.03em] tabular-nums ${
                        index === 0
                          ? 'text-[#3D5A00] dark:text-[#C6F432]'
                          : 'text-[#0A0A0B] dark:text-[#F4F4F5]'
                      }`}
                    >
                      {item.score}
                    </span>
                    <span className="font-mono-code mt-1 block text-[12px] font-medium text-[#0A0A0B]/65 dark:text-[#F4F4F5]/65">
                      {item.scoreLabel}
                    </span>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
};
