import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA, Certification } from '../data/portfolioData';
import { ArrowUpRight, Eye, X, ExternalLink, Download } from 'lucide-react';
import {
  APPLE_EASE,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from './motion/MotionWrappers';
import { SectionDomainMotion } from './SectionDomainMotion';

export const Achievements: React.FC = () => {
  const { certifications, achievements, personal } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [previewCert, setPreviewCert] = useState<Certification | null>(null);

  const categories = [
    'All',
    'AI & Machine Learning',
    'Problem Solving',
    'Backend & Full-Stack',
    'Databases & SQL',
    'Programming',
  ];

  const achievementAccentStyles: Record<
    'blue' | 'amber' | 'emerald' | 'indigo',
    { card: string; metric: string; sublabel: string }
  > = {
    blue: {
      card: 'bg-[#F5F5F7] hover:bg-[#EFEFF2] border-black/[0.06]',
      metric: 'text-[#1D1D1F]',
      sublabel: 'text-[#0071E3]',
    },
    amber: {
      card: 'bg-[#F5F5F7] hover:bg-[#EFEFF2] border-black/[0.06]',
      metric: 'text-[#1D1D1F]',
      sublabel: 'text-[#6E6E73]',
    },
    emerald: {
      card: 'bg-[#F5F5F7] hover:bg-[#EFEFF2] border-black/[0.06]',
      metric: 'text-[#1D1D1F]',
      sublabel: 'text-[#0071E3]',
    },
    indigo: {
      card: 'bg-[#F5F5F7] hover:bg-[#EFEFF2] border-black/[0.06]',
      metric: 'text-[#1D1D1F]',
      sublabel: 'text-[#6E6E73]',
    },
  };

  const certCategoryStyles: Record<
    string,
    { card: string; issuer: string }
  > = {
    'AI & Machine Learning': {
      card: 'bg-[#F5F5F7] hover:bg-[#EFEFF2] border-black/[0.06] hover:border-black/[0.14]',
      issuer: 'text-[#0071E3]',
    },
    'Problem Solving': {
      card: 'bg-[#F5F5F7] hover:bg-[#EFEFF2] border-black/[0.06] hover:border-black/[0.14]',
      issuer: 'text-[#0071E3]',
    },
    'Backend & Full-Stack': {
      card: 'bg-[#F5F5F7] hover:bg-[#EFEFF2] border-black/[0.06] hover:border-black/[0.14]',
      issuer: 'text-[#0071E3]',
    },
    'Databases & SQL': {
      card: 'bg-[#F5F5F7] hover:bg-[#EFEFF2] border-black/[0.06] hover:border-black/[0.14]',
      issuer: 'text-[#0071E3]',
    },
    Programming: {
      card: 'bg-[#F5F5F7] hover:bg-[#EFEFF2] border-black/[0.06] hover:border-black/[0.14]',
      issuer: 'text-[#0071E3]',
    },
  };

  const filteredCerts =
    selectedCategory === 'All'
      ? certifications
      : certifications.filter((c) => c.category === selectedCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    if (previewCert) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewCert]);

  return (
    <section
      id="achievements"
      className="py-24 md:py-36 bg-white border-t border-black/[0.06] relative overflow-hidden"
    >
      <SectionDomainMotion variant="gradient-descent" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <Reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0071E3] mb-3">
              04. Recognition &amp; Credentials
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              Achievements &amp; certifications.
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Verified AWS Academy, DeepLearning.AI, Oracle &amp; HackerRank
              credentials, competitive programming ratings, and national academic
              milestones.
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
          {achievements.map((item) => {
            const accent = achievementAccentStyles[item.accent];
            return (
              <StaggerItem key={item.id} className="h-full">
                <div
                  className={`h-full p-7 rounded-[24px] border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[0_10px_28px_-18px_rgba(15,23,42,0.14)] ${accent.card}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`text-[24px] xl:text-[26px] font-bold tracking-[-0.03em] font-mono-code tabular-nums whitespace-nowrap ${accent.metric}`}
                      >
                        {item.metric}
                      </span>
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 -mr-1.5 -mt-1 text-[#64748B] hover:text-[#0071E3] transition-colors rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                          aria-label={`Open ${item.title} profile`}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>

                    <h3 className="mt-4 text-[15px] font-semibold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className={`mt-0.5 text-[12px] font-semibold ${accent.sublabel}`}>
                      {item.sublabel}
                    </p>
                    <p className="mt-3 text-[13px] text-[#475569] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Verified Certifications Header & Interactive Category Filter */}
        <div className="pt-14 border-t border-black/[0.08]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10">
            <Reveal>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#1D1D1F] whitespace-nowrap">
                Verified Certifications ({certifications.length})
              </h3>
            </Reveal>

            <Reveal delay={0.08}>
              <div
                role="tablist"
                aria-label="Filter certifications by category"
                className="flex flex-wrap items-center gap-1.5"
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
                      className={`relative isolate px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                        isSelected
                          ? 'text-white'
                          : 'text-[#6E6E73] hover:text-[#1D1D1F] bg-[#F5F5F7] hover:bg-[#EBEBF0]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="cert-active-pill"
                          transition={{ duration: 0.25, ease: APPLE_EASE }}
                          className="absolute inset-0 bg-[#1D1D1F] rounded-full z-0"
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
          <div
            key={selectedCategory}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filteredCerts.map((cert) => {
              const catStyle = certCategoryStyles[cert.category] || {
                card: 'bg-[#F5F5F7] border-black/[0.06]',
                issuer: 'text-[#0071E3]',
              };
              return (
                <div
                  key={cert.id}
                  className={`h-full p-7 sm:p-8 rounded-[24px] border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[0_10px_28px_-20px_rgba(15,23,42,0.14)] ${catStyle.card}`}
                >
                  <div>
                    {/* Unboxed Metadata Line */}
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#475569] mb-3">
                      <span className={`font-semibold ${catStyle.issuer}`}>
                        {cert.issuer}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="font-mono-code tabular-nums">
                        {cert.issuedDate || cert.year}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span>{cert.category}</span>
                    </div>

                    <h4 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#0F172A] leading-snug">
                      {cert.title}
                    </h4>

                    {/* Verified Competencies */}
                    <p className="mt-4 pt-4 border-t border-[#0F172A]/[0.07] text-[13px] text-[#475569] leading-relaxed">
                      {cert.skillsAcquired.join(' · ')}
                    </p>
                  </div>

                  {/* Verification Footer */}
                  <div className="mt-6 pt-4 border-t border-[#0F172A]/[0.07] flex flex-wrap items-center justify-between gap-3 text-[12px]">
                    <span className="text-[#475569] font-mono-code">
                      {cert.credentialId
                        ? `ID: ${cert.credentialId}`
                        : `Verified Credential · ${cert.year}`}
                    </span>

                    <div className="flex items-center gap-4">
                      {cert.assetUrl && (
                        <button
                          type="button"
                          onClick={() => setPreviewCert(cert)}
                          className="inline-flex items-center gap-1.5 font-medium text-[#0F172A] hover:text-[#4F46E5] transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded"
                          aria-label={`View ${cert.title}`}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                        </button>
                      )}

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
                      ) : !cert.assetUrl ? (
                        <span className="text-[#64748B]">Oracle Official Badge</span>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Certificate Document / Image Preview Modal */}
      <AnimatePresence>
        {previewCert && previewCert.assetUrl && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-preview-title"
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: APPLE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[92vh] bg-white border border-black/[0.08] rounded-[28px] shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Toolbar */}
              <div className="px-5 sm:px-7 py-4 bg-[#FAFAFC] border-b border-black/[0.08] flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0071E3]">
                    {previewCert.issuer} · {previewCert.issuedDate || previewCert.year}
                  </p>
                  <h3
                    id="certificate-preview-title"
                    className="text-sm sm:text-base font-semibold text-[#1D1D1F] truncate"
                  >
                    {previewCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {previewCert.verificationUrl && (
                    <a
                      href={previewCert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[#1D1D1F] bg-white hover:bg-black/[0.05] border border-black/[0.1] rounded-full transition-colors"
                    >
                      <span>Verify Online</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <a
                    href={previewCert.assetUrl}
                    download
                    className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#1E293B] hover:bg-[#0F172A] rounded-full transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    className="w-8 h-8 flex items-center justify-center text-[#6E6E73] hover:text-[#1D1D1F] bg-[#F5F5F7] hover:bg-black/[0.08] rounded-full transition-colors cursor-pointer"
                    aria-label="Close Certificate Preview"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Preview Body */}
              <div className="flex-1 bg-[#F5F5F7] flex flex-col items-center justify-center overflow-auto min-h-[60vh] p-3 sm:p-5">
                {previewCert.assetType === 'image' ? (
                  <img
                    src={previewCert.assetUrl}
                    alt={`${previewCert.title} certificate`}
                    className="max-w-full max-h-[72vh] w-auto h-auto rounded-2xl shadow-lg border border-black/[0.06] bg-white object-contain"
                  />
                ) : (
                  <iframe
                    src={previewCert.assetUrl}
                    title={`${previewCert.title} certificate PDF`}
                    className="w-full flex-1 min-h-[65vh] rounded-2xl border border-black/[0.08] bg-white"
                  />
                )}
              </div>

              {/* Footer */}
              <div className="px-6 py-3 bg-white border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6E73]">
                <span>
                  {previewCert.credentialId
                    ? `Credential ID: ${previewCert.credentialId}`
                    : previewCert.credentialLabel || 'Verified Official Credential'}
                </span>
                <a
                  href={previewCert.assetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0071E3] font-medium hover:underline inline-flex items-center gap-1"
                >
                  Open in New Tab <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

