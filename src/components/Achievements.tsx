import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowUpRight } from 'lucide-react';
import {
  APPLE_EASE,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from './motion/MotionWrappers';

export const Achievements: React.FC = () => {
  const { certifications, achievements, personal } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Problem Solving',
    'Backend & Full-Stack',
    'Databases & SQL',
    'Programming',
  ];

  const filteredCerts =
    selectedCategory === 'All'
      ? certifications
      : certifications.filter((c) => c.category === selectedCategory);

  return (
    <section
      id="achievements"
      className="py-24 md:py-36 bg-[#F5F5F7] border-t border-black/[0.06] relative"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <Reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0071E3] mb-3">
              04. Recognition &amp; Credentials
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#1D1D1F]"
              style={{ textWrap: 'balance' }}
            >
              Achievements &amp; certifications.
            </h2>
            <p className="mt-4 text-base text-[#6E6E73] leading-relaxed">
              Verified HackerRank &amp; Oracle credentials, competitive
              programming ratings, and national academic milestones.
            </p>
          </Reveal>

          {/* Clean Direct Links to Coding Profiles */}
          <Reveal
            delay={0.1}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#0071E3] shrink-0"
          >
            <a
              href={personal.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4 whitespace-nowrap"
              aria-label="View LeetCode profile (opens in new tab)"
            >
              <span className="tabular-nums">
                LeetCode {personal.leetcodeRating} (Peak {personal.leetcodePeakRating})
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={personal.hackerrankUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4 whitespace-nowrap"
              aria-label="View HackerRank profile (opens in new tab)"
            >
              <span>HackerRank (5★ SQL · 4★ PS · 3★ Java)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </Reveal>
        </div>

        {/* 4-Column Apple Keynote Achievement Grid */}
        <StaggerContainer
          staggerDelay={0.07}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20"
        >
          {achievements.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <div className="h-full p-7 rounded-[24px] bg-white border border-black/[0.05] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-3xl font-bold tracking-[-0.03em] font-mono-code tabular-nums text-[#1D1D1F]">
                      {item.metric}
                    </span>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 -mr-1.5 -mt-1 text-[#86868B] hover:text-[#0071E3] transition-colors rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                        aria-label={`Open ${item.title} profile`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  <h3 className="mt-4 text-[15px] font-semibold text-[#1D1D1F]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[12px] font-medium text-[#0071E3]">
                    {item.sublabel}
                  </p>
                  <p className="mt-3 text-[13px] text-[#6E6E73] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Verified Certifications Header & Interactive Category Filter */}
        <div className="pt-14 border-t border-black/[0.08]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <Reveal>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#1D1D1F]">
                Verified Certifications ({certifications.length})
              </h3>
            </Reveal>

            <Reveal delay={0.08}>
              <div
                role="tablist"
                aria-label="Filter certifications by category"
                className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar"
              >
                {categories.map((cat) => {
                  const isSelected = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedCategory(cat)}
                      className={`relative px-4 py-1.5 rounded-full text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                        isSelected
                          ? 'text-white'
                          : 'text-[#6E6E73] hover:text-[#1D1D1F] bg-white hover:bg-black/[0.04]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="cert-active-pill"
                          transition={{ duration: 0.25, ease: APPLE_EASE }}
                          className="absolute inset-0 bg-[#1D1D1F] rounded-full -z-10"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* 2-Column Editorial Credential Grid */}
          <StaggerContainer
            staggerDelay={0.07}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filteredCerts.map((cert) => (
              <StaggerItem key={cert.id} className="h-full">
                <div className="h-full p-7 sm:p-8 rounded-[24px] bg-white border border-black/[0.05] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                  <div>
                    {/* Unboxed Metadata Line */}
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#6E6E73] mb-3">
                      <span className="font-semibold text-[#1D1D1F]">
                        {cert.issuer}
                      </span>
                      <span aria-hidden="true" className="text-black/20">
                        ·
                      </span>
                      <span className="font-mono-code tabular-nums">
                        {cert.year}
                      </span>
                      <span aria-hidden="true" className="text-black/20">
                        ·
                      </span>
                      <span>{cert.category}</span>
                    </div>

                    <h4 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#1D1D1F] leading-snug">
                      {cert.title}
                    </h4>

                    {/* Verified Competencies */}
                    <p className="mt-4 pt-4 border-t border-black/[0.06] text-[13px] text-[#6E6E73] leading-relaxed">
                      {cert.skillsAcquired.join(' · ')}
                    </p>
                  </div>

                  {/* Verification Footer */}
                  <div className="mt-6 pt-4 border-t border-black/[0.06] flex items-center justify-between gap-4 text-[12px]">
                    <span className="text-[#6E6E73]">
                      Verified Credential · {cert.year}
                    </span>

                    {cert.verificationUrl ? (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#0071E3] hover:underline underline-offset-4 whitespace-nowrap"
                      >
                        <span>Verify Certificate</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-[#86868B]">Oracle Official Badge</span>
                    )}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};
