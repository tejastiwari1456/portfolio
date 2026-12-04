import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Reveal, StaggerContainer, StaggerItem } from './motion/MotionWrappers';
import { SectionDomainMotion } from './SectionDomainMotion';

export const Education: React.FC = () => {
  const { education } = PORTFOLIO_DATA;

  return (
    <section
      id="education"
      className="py-24 md:py-36 bg-[#111113] text-[#F5F5F7] border-t border-white/10 relative overflow-hidden"
    >
      <SectionDomainMotion variant="transformer-tokens" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Section Header */}
        <Reveal className="max-w-2xl mb-16">
          <p className="text-[13px] font-semibold text-[#A1A1A6] mb-3">
            05. Academic Background
          </p>
          <h2
            className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-white"
            style={{ textWrap: 'balance' }}
          >
            Education &amp; academic record.
          </h2>
          <p className="mt-4 text-base text-[#A1A1A6] leading-relaxed">
            Foundations in Computer Science, Artificial Intelligence,
            Mathematics, and analytical problem solving.
          </p>
        </Reveal>

        {/* Apple Graphite Editorial Horizontal Chronology */}
        <StaggerContainer
          staggerDelay={0.09}
          className="divide-y divide-white/10 border-y border-white/10"
        >
          {education.map((item, index) => (
            <StaggerItem key={index}>
              <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                {/* Left: Timeline & Location */}
                <div className="lg:col-span-3 space-y-1">
                  <div className="text-[14px] font-mono-code font-semibold text-[#F5F5F7] tabular-nums">
                    {item.duration}
                  </div>
                  <div className="text-[13px] text-[#86868B]">
                    {item.location}
                  </div>
                </div>

                {/* Center: Degree, Institution & Highlights */}
                <div className="lg:col-span-6">
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white leading-snug">
                    {item.degree}
                  </h3>
                  <p className="mt-1.5 text-[15px] font-medium text-[#D2D2D7]">
                    {item.institution}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {item.details.map((detail, dIdx) => (
                      <li
                        key={dIdx}
                        className="text-[14px] text-[#A1A1A6] leading-relaxed flex items-start gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="text-white/40 mt-0.5 select-none"
                        >
                          —
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: Oversized Tabular Academic Metric */}
                <div className="lg:col-span-3 lg:text-right">
                  <span className="block text-3xl sm:text-4xl font-bold tracking-[-0.03em] font-mono-code tabular-nums text-white">
                    {item.score}
                  </span>
                  <span className="mt-1 block text-[12px] font-medium text-[#86868B]">
                    {item.scoreLabel}
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
