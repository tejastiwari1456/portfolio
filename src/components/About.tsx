import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, StaggerContainer, StaggerItem } from './motion/MotionWrappers';
import { SectionDomainMotion } from './SectionDomainMotion';

const ENGINEERING_DOMAINS = [
  {
    index: '01',
    title: 'Full-Stack Web Engineering',
    description:
      'Building responsive, type-safe applications with React.js, TypeScript, Tailwind CSS, Node.js, and Express.js.',
    accentText: 'text-[#1D1D1F]',
    cardBg: 'bg-white border-black/[0.06] hover:border-black/[0.14]',
  },
  {
    index: '02',
    title: 'Backend Security & Databases',
    description:
      'Developing REST APIs with JWT, bcrypt, RBAC, audit logging, session revocation, PostgreSQL, MySQL, and Supabase.',
    accentText: 'text-[#1D1D1F]',
    cardBg: 'bg-white border-black/[0.06] hover:border-black/[0.14]',
  },
  {
    index: '03',
    title: 'Algorithms & Java Problem Solving',
    description:
      '600+ problems solved across LeetCode, HackerRank & GeeksforGeeks with a 1538 peak LeetCode rating and 5★ SQL / 4★ PS badges.',
    accentText: 'text-[#1D1D1F]',
    cardBg: 'bg-white border-black/[0.06] hover:border-black/[0.14]',
  },
  {
    index: '04',
    title: 'AI-Integrated Applications',
    description:
      'Integrating Gemini and OpenAI APIs for automated Viva Voce assessments, technical interviews, and transcript evaluation.',
    accentText: 'text-[#1D1D1F]',
    cardBg: 'bg-white border-black/[0.06] hover:border-black/[0.14]',
  },
];

export const About: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="pt-16 pb-24 md:pt-20 md:pb-32 bg-[#F5F5F7] border-t border-black/[0.06] relative overflow-x-clip"
    >
      <SectionDomainMotion variant="neural-attention" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Sticky Editorial Thesis & Academic Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <Reveal>
              <p className="text-[13px] font-semibold text-[#0071E3] mb-3">
                01. About
              </p>
              <h2
                className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#0F172A]"
                style={{ textWrap: 'balance' }}
              >
                Engineered for clarity, scale, and real-world impact.
              </h2>
            </Reveal>

            {/* Quiet Academic & Coding Summary */}
            <Reveal delay={0.12} className="mt-10 pt-8 border-t border-[#0F172A]/10 space-y-6">
              <div>
                <div className="text-[12px] font-semibold text-[#4F46E5]">
                  Education
                </div>
                <div className="mt-1 text-[15px] font-semibold text-[#0F172A]">
                  B.Tech in Computer Science (AI &amp; ML)
                </div>
                <div className="mt-0.5 text-[13px] text-[#475569]">
                  {personal.university} · {personal.duration}
                </div>
                <div className="mt-1 text-[13px] text-[#475569] tabular-nums">
                  CGPA {personal.cgpaDisplay} · JEE Main 2024: {personal.jeePercentile} · Class XII: 93% · Class X: 95%
                </div>
              </div>

              <div className="pt-6 border-t border-[#0F172A]/10">
                <div className="text-[12px] font-semibold text-[#0D9488]">
                  Competitive Programming
                </div>
                <div className="mt-1 text-[15px] font-semibold text-[#0F172A] tabular-nums">
                  600+ Solved · LeetCode {personal.leetcodeRating} (Peak {personal.leetcodePeakRating})
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] font-medium text-[#0071E3]">
                  <a
                    href={personal.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    <span>LeetCode Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={personal.hackerrankUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    <span>HackerRank (5★ SQL · 4★ PS · 3★ Java)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Narrative Prose & Engineering Domains */}
          <div className="lg:col-span-7 space-y-12">
            {/* Bio Narrative */}
            <div className="space-y-6">
              <Reveal delay={0.05}>
                <p className="text-xl sm:text-[22px] font-medium tracking-[-0.015em] leading-[1.55] text-[#0F172A]">
                  {personal.bioParagraphs[0]}
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="text-[15px] sm:text-base text-[#475569] leading-[1.7]">
                  {personal.bioParagraphs[1]}
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="text-[15px] sm:text-base text-[#475569] leading-[1.7]">
                  {personal.bioParagraphs[2]}
                </p>
              </Reveal>
            </div>

            {/* 4 Primary Engineering Domains (Color-Accented Cards) */}
            <div className="pt-10 border-t border-[#0F172A]/10">
              <Reveal>
                <h3 className="text-[13px] font-semibold text-[#0F172A] mb-6">
                  Primary Engineering Domains
                </h3>
              </Reveal>

              <StaggerContainer
                staggerDelay={0.07}
                className="grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                {ENGINEERING_DOMAINS.map((domain) => (
                  <StaggerItem key={domain.index} className="h-full">
                    <div
                      className={`h-full p-6 rounded-[22px] border transition-all duration-300 hover:-translate-y-0.5 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.12)] ${domain.cardBg}`}
                    >
                      <span
                        className={`text-[12px] font-mono-code font-semibold tabular-nums ${domain.accentText}`}
                      >
                        {domain.index}
                      </span>
                      <h4 className="mt-2 text-[16px] font-semibold tracking-[-0.015em] text-[#0F172A]">
                        {domain.title}
                      </h4>
                      <p className="mt-2 text-[14px] text-[#475569] leading-[1.6]">
                        {domain.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            {/* Target Roles & Immediate Availability */}
            <Reveal
              delay={0.1}
              className="p-7 rounded-[24px] bg-[#111113] text-[#F5F5F7] border border-white/10 shadow-[0_18px_42px_-20px_rgba(0,0,0,0.35)] space-y-5"
            >
              <div>
                <h3 className="text-[13px] font-semibold text-[#A1A1A6] mb-2">
                  Target Internship Roles
                </h3>
                <p className="text-[14px] text-[#F5F5F7] leading-relaxed">
                  {personal.careerInterests.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/15">
                <div className="text-[13px] text-[#A1A1A6]">
                  <span className="font-semibold text-white">
                    Immediate Availability
                  </span>
                  <span aria-hidden="true" className="mx-2 text-white/30">
                    ·
                  </span>
                  <span>Ready for remote or on-site SDE &amp; full-stack internships</span>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-white hover:text-[#2997FF] transition-colors whitespace-nowrap"
                >
                  <span>Start a conversation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
