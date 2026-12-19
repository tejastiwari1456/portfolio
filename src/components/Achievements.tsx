import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowUpRight, Award, BadgeCheck } from 'lucide-react';
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  SpotlightTiltCard,
} from './motion/MotionWrappers';
import {
  GhostSectionNumber,
  ScrambleEyebrow,
  SectionTopRule,
} from './motion/SectionDecorations';
import { SectionDomainMotion } from './SectionDomainMotion';
import {
  AwsAcademyLogo,
  DeepLearningAiLogo,
  HackerRankLogo,
  OracleLogo,
} from './achievements/CertBrandLogos';

const FEATURED_CERT_META: Array<{
  id: string;
  brandLabel: string;
  Logo: React.FC<{ className?: string }>;
}> = [
  {
    id: 'aws-academy-ml-foundations',
    brandLabel: 'AWS Academy',
    Logo: AwsAcademyLogo,
  },
  {
    id: 'oracle-oci-ai-foundations',
    brandLabel: 'Oracle University · OCI AI',
    Logo: OracleLogo,
  },
  {
    id: 'coursera-supervised-ml',
    brandLabel: 'DeepLearning.AI',
    Logo: DeepLearningAiLogo,
  },
];

const HACKERRANK_CERT_BADGES: Array<{
  id: string;
  shortLabel: string;
}> = [
  { id: 'hackerrank-problem-solving', shortLabel: 'Problem Solving' },
  { id: 'hackerrank-nodejs', shortLabel: 'Node.js' },
  { id: 'hackerrank-sql', shortLabel: 'SQL' },
];

export const Achievements: React.FC = () => {
  const { certifications, achievements, personal } = PORTFOLIO_DATA;

  const topAchievements = achievements.filter(
    (item) => item.id !== 'hackerrank-stars'
  );

  const featuredCerts = FEATURED_CERT_META.map((meta) => {
    const cert = certifications.find((c) => c.id === meta.id);
    return cert ? { ...meta, cert } : null;
  }).filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const hackerRankCerts = HACKERRANK_CERT_BADGES.map((badge) => {
    const cert = certifications.find((c) => c.id === badge.id);
    return cert ? { ...badge, cert } : null;
  }).filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <section
      id="achievements"
      className="py-20 md:py-[120px] bg-transparent border-t border-black/[0.08] dark:border-white/[0.08] relative overflow-hidden"
    >
      <SectionTopRule />
      <SectionDomainMotion variant="gradient-descent" />
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="relative max-w-2xl">
            <GhostSectionNumber number="04" />
            <Reveal className="relative z-10">
              <ScrambleEyebrow
                text="04. Recognition & Credentials"
                className="font-mono-code text-[12px] font-medium tracking-[0.04em] text-[#3D5A00] dark:text-[#C6F432] mb-4"
              />
              <h2
                className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.04] text-[#0A0A0B] dark:text-[#F4F4F5]"
                style={{ textWrap: 'balance' }}
              >
                Achievements &amp; certifications.
              </h2>
              <p className="mt-4 text-base text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 leading-relaxed">
                Verified cloud, AI, and engineering credentials alongside
                competitive programming ratings and academic milestones.
              </p>
            </Reveal>
          </div>

          <Reveal
            delay={0.1}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#3D5A00] dark:text-[#C6F432] shrink-0"
          >
            <a
              href={personal.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4 whitespace-nowrap"
              aria-label="View LeetCode profile (opens in new tab)"
            >
              <span>LeetCode Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={personal.hackerrankUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4 whitespace-nowrap"
              aria-label="View HackerRank profile (opens in new tab)"
            >
              <span>HackerRank Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </Reveal>
        </div>

        {/* 3-Column Recognition Strip */}
        <StaggerContainer
          staggerDelay={0.07}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20"
        >
          {topAchievements.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <SpotlightTiltCard className="h-full rounded-2xl bg-[#F7F7F5] dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.09] hover:border-black/20 dark:hover:border-[#C6F432]/40 transition-colors p-7">
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-[28px] xl:text-[32px] font-bold tracking-[-0.03em] tabular-nums whitespace-nowrap text-[#0A0A0B] dark:text-[#F4F4F5]">
                        {item.metric}
                      </span>
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 -mr-1.5 -mt-1 text-[#0A0A0B]/60 dark:text-[#F4F4F5]/60 hover:text-[#3D5A00] dark:hover:text-[#C6F432] transition-colors rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                          aria-label={`Open ${item.title} profile`}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>

                    <h3 className="font-display mt-4 text-[17px] font-semibold text-[#0A0A0B] dark:text-[#F4F4F5]">
                      {item.title}
                    </h3>
                    <p className="font-mono-code mt-1 text-[11px] font-semibold text-[#3D5A00] dark:text-[#C6F432]">
                      {item.sublabel}
                    </p>
                    <p className="mt-3 text-[13.5px] text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </SpotlightTiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Horizontal Logo-Led Certifications Grid */}
        <div className="pt-14 border-t border-black/[0.08] dark:border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <Reveal>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0A0A0B] dark:text-[#F4F4F5]">
                Verified Certifications
              </h3>
            </Reveal>
            <Reveal
              delay={0.06}
              className="font-mono-code text-[12px] text-[#0A0A0B]/65 dark:text-[#F4F4F5]/65 tabular-nums"
            >
              AWS Academy · Oracle OCI · DeepLearning.AI · HackerRank
            </Reveal>
          </div>

          {/* 3 Featured Larger Cards: AWS Academy, Oracle OCI AI, DeepLearning.AI */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCerts.map(({ id, brandLabel, Logo, cert }) => (
              <SpotlightTiltCard
                key={id}
                className="h-full rounded-2xl bg-[#F7F7F5] dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.09] hover:border-[#3D5A00]/50 dark:hover:border-[#C6F432]/50 transition-colors p-7 sm:p-8"
              >
                <div className="h-full flex flex-col justify-between gap-8">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <Logo className="w-11 h-11 shrink-0" />
                      <span className="font-mono-code text-[11px] text-[#0A0A0B]/65 dark:text-[#F4F4F5]/65 tabular-nums">
                        {cert.issuedDate || cert.year}
                      </span>
                    </div>

                    <p className="font-mono-code text-[11px] font-semibold text-[#3D5A00] dark:text-[#C6F432] mb-2">
                      {brandLabel}
                    </p>

                    <h4
                      className="font-display text-lg sm:text-[19px] font-semibold tracking-[-0.02em] text-[#0A0A0B] dark:text-[#F4F4F5] leading-snug"
                      style={{ textWrap: 'balance' }}
                    >
                      {cert.title}
                    </h4>
                  </div>

                  {cert.verificationUrl && (
                    <div className="pt-5 border-t border-black/[0.07] dark:border-white/[0.07] flex items-center justify-between gap-3">
                      {cert.credentialId ? (
                        <span className="font-mono-code text-[11px] text-[#0A0A0B]/55 dark:text-[#F4F4F5]/55 truncate">
                          {cert.credentialId}
                        </span>
                      ) : (
                        <span className="font-mono-code text-[11px] text-[#0A0A0B]/55 dark:text-[#F4F4F5]/55">
                          Official Credential
                        </span>
                      )}

                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${cert.title}`}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#3D5A00] dark:text-[#C6F432] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                      >
                        <span>Verify</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </SpotlightTiltCard>
            ))}
          </div>

          {/* Single Collapsed HackerRank Card */}
          <SpotlightTiltCard className="mt-6 rounded-2xl bg-[#F7F7F5] dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.09] hover:border-[#3D5A00]/50 dark:hover:border-[#C6F432]/50 transition-colors p-7 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              {/* Brand Identity + Star Proficiency Row */}
              <div className="flex items-start sm:items-center gap-4">
                <HackerRankLogo className="w-11 h-11 shrink-0" />
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <h4 className="font-display text-lg sm:text-[19px] font-semibold tracking-[-0.02em] text-[#0A0A0B] dark:text-[#F4F4F5]">
                      HackerRank Verified Certificates &amp; Badges
                    </h4>
                  </div>
                  <p className="font-mono-code mt-1.5 text-[12px] sm:text-[13px] font-semibold text-[#3D5A00] dark:text-[#C6F432] flex items-center gap-2">
                    <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>5★ SQL · 4★ Problem Solving · 3★ Java</span>
                  </p>
                </div>
              </div>

              {/* Collapsed HackerRank Certificate Badges with Direct Verify Links */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-black/[0.07] dark:border-white/[0.07]">
                {hackerRankCerts.map(({ id, shortLabel, cert }) => (
                  <a
                    key={id}
                    href={cert.verificationUrl || personal.hackerrankUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${cert.title}`}
                    className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#0A0A0B] dark:text-[#F4F4F5] hover:text-[#3D5A00] dark:hover:text-[#C6F432] transition-colors whitespace-nowrap"
                  >
                    <BadgeCheck
                      className="w-4 h-4 text-[#3D5A00] dark:text-[#C6F432] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{shortLabel}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </SpotlightTiltCard>
        </div>
      </div>
    </section>
  );
};
