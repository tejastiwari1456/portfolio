import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Reveal, StaggerContainer, StaggerItem } from './motion/MotionWrappers';

export const Education: React.FC = () => {
  const { education } = PORTFOLIO_DATA;

  return (
    <section
      id="education"
      className="py-24 md:py-36 bg-white border-t border-black/[0.06] relative"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <Reveal className="max-w-2xl mb-16">
          <p className="text-[13px] font-semibold text-[#0071E3] mb-3">
            05. Academic Background
          </p>
          <h2
            className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#1D1D1F]"
            style={{ textWrap: 'balance' }}
          >
            Education &amp; academic record.
          </h2>
          <p className="mt-4 text-base text-[#6E6E73] leading-relaxed">
            Foundations in Computer Science, Artificial Intelligence,
            Mathematics, and analytical problem solving.
          </p>
        </Reveal>

        {/* Clean Apple Editorial Horizontal Chronology */}
        <StaggerContainer
          staggerDelay={0.09}
          className="divide-y divide-black/[0.08] border-y border-black/[0.08]"
        >
          {education.map((item, index) => (
            <StaggerItem key={index}>
              <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                {/* Left: Timeline & Location */}
                <div className="lg:col-span-3 space-y-1">
                  <div className="text-[14px] font-mono-code font-semibold text-[#1D1D1F] tabular-nums">
                    {item.duration}
                  </div>
                  <div className="text-[13px] text-[#6E6E73]">
                    {item.location}
                  </div>
                </div>

                {/* Center: Degree, Institution & Highlights */}
                <div className="lg:col-span-6">
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#1D1D1F] leading-snug">
                    {item.degree}
                  </h3>
                  <p className="mt-1.5 text-[15px] font-medium text-[#6E6E73]">
                    {item.institution}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {item.details.map((detail, dIdx) => (
                      <li
                        key={dIdx}
                        className="text-[14px] text-[#6E6E73] leading-relaxed flex items-start gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="text-[#86868B] mt-0.5 select-none"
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
                  <span className="block text-3xl sm:text-4xl font-bold tracking-[-0.03em] font-mono-code tabular-nums text-[#1D1D1F]">
                    {item.score}
                  </span>
                  <span className="mt-1 block text-[12px] font-medium text-[#6E6E73]">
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
