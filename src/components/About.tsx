import React from 'react';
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
  StaggerContainer,
  StaggerItem,
  SpotlightTiltCard,
  MagneticButton,
} from './motion/MotionWrappers';
import { SectionDomainMotion } from './SectionDomainMotion';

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

  return (
    <section
      id="about"
      className="py-20 md:py-[120px] bg-[#EFEFED] dark:bg-[#0D0D10] border-t border-black/[0.08] dark:border-white/[0.08] relative overflow-x-clip transition-colors duration-300"
    >
      <SectionDomainMotion variant="neural-attention" />
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Big Heading Only (Education & profile stats live in dedicated sections) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <p className="font-mono-code text-[12px] font-medium tracking-[0.04em] text-[#3D5A00] dark:text-[#C6F432] mb-4">
                01. About me
              </p>
              <h2
                className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.04] text-[#0A0A0B] dark:text-[#F4F4F5]"
                style={{ textWrap: 'balance' }}
              >
                Engineered for clarity, scale, and real-world impact.
              </h2>
            </Reveal>
          </div>

          {/* Right Column: 3 High-Contrast Sentences (18-20px) + 2x2 Focus Card Grid */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              {personal.bioParagraphs.map((sentence, idx) => (
                <Reveal key={idx} delay={0.05 + idx * 0.06}>
                  <p className="text-[18px] sm:text-[20px] font-normal tracking-[-0.01em] leading-[1.58] text-[#0A0A0B] dark:text-[#F4F4F5]">
                    {sentence}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* 2x2 Engineering Focus Grid */}
            <div className="pt-10 border-t border-black/10 dark:border-white/10">
              <Reveal>
                <h3 className="font-mono-code text-[12px] font-medium tracking-[0.04em] text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 mb-6">
                  Core Engineering Focus
                </h3>
              </Reveal>

              <StaggerContainer
                staggerDelay={0.07}
                className="grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                {ENGINEERING_DOMAINS.map((domain) => {
                  const Icon = domain.icon;
                  return (
                    <StaggerItem key={domain.index} className="h-full">
                      <SpotlightTiltCard className="group h-full p-6 rounded-2xl bg-white dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.1] hover:-translate-y-1 hover:border-[#3D5A00]/50 dark:hover:border-[#C6F432]/70 hover:shadow-[0_14px_34px_-12px_rgba(61,90,0,0.22)] dark:hover:shadow-[0_16px_38px_-12px_rgba(198,244,50,0.25)] transition-all duration-300">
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
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            </div>

            {/* Target Roles & Availability Banner */}
            <Reveal delay={0.1}>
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
        </div>
      </div>
    </section>
  );
};
