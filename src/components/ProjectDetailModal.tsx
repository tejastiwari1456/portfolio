import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { APPLE_EASE } from './motion/MotionWrappers';
import { MOTION_SPRINGS } from '../utils/motionTokens';
import { TechLogoIcon } from './skills/TechLogoIcon';
import { WalletLiveDemoRenderer } from './wallet/WalletCardVisualEmblem';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const prefersReduced = Boolean(useReducedMotion());
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    if (project?.caseStudy?.heroSlideIndex !== undefined) {
      setActiveSlideIndex(project.caseStudy.heroSlideIndex);
    } else {
      setActiveSlideIndex(0);
    }
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const slides = project.slides ?? [];
  const activeSlide = slides[activeSlideIndex] ?? slides[0];
  const hasInteractiveMiniDemo = !project.featured;
  const useSharedLayout = Boolean(project.featured && !prefersReduced);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      data-testid="case-study-dialog"
      data-project-id={project.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: APPLE_EASE }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
    >
      <motion.div
        layoutId={useSharedLayout ? `project-shell-${project.id}` : undefined}
        initial={useSharedLayout ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
        animate={useSharedLayout ? undefined : { opacity: 1, scale: 1, y: 0 }}
        exit={useSharedLayout ? undefined : { opacity: 0, scale: 0.97, y: 10 }}
        transition={
          useSharedLayout
            ? MOTION_SPRINGS.standard
            : { duration: 0.28, ease: APPLE_EASE }
        }
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#121215] border border-black/10 dark:border-white/10 rounded-[28px] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-black/[0.08] dark:border-white/[0.08] flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono-code text-[12px] text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70 mb-1">
              <span className="text-[#3D5A00] dark:text-[#C6F432] font-semibold">
                {project.category.replace('|', '·')}
              </span>
              {project.timeline && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.timeline}</span>
                </>
              )}
            </div>
            <motion.h2
              id="modal-title"
              layoutId={useSharedLayout ? `project-title-${project.id}` : undefined}
              transition={MOTION_SPRINGS.standard}
              className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0A0A0B] dark:text-[#F4F4F5]"
            >
              {project.name}
            </motion.h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70 hover:text-[#0A0A0B] dark:hover:text-white bg-[#EFEFED] dark:bg-[#18181C] hover:bg-black/10 dark:hover:bg-white/10 rounded-full transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
            aria-label="Close Case Study Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="px-6 sm:px-8 py-6 overflow-y-auto space-y-6 text-[14px] text-[#0A0A0B]/80 dark:text-[#F4F4F5]/80">
          {/* Interactive Live Mini-App Sandbox (for Mini Projects) */}
          {hasInteractiveMiniDemo && (
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-[#F7F7F5] dark:bg-[#18181C] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="font-mono-code text-[11px] font-semibold text-[#3D5A00] dark:text-[#C6F432]">
                  Interactive Live Demo
                </span>
                <span className="font-mono-code text-[11px] text-[#0A0A0B]/55 dark:text-[#F4F4F5]/55">
                  Try it right here
                </span>
              </div>
              <WalletLiveDemoRenderer projectId={project.id} />
            </div>
          )}

          {/* Product Tour Preview (for Flagship Projects) */}
          {slides.length > 0 && activeSlide && (
            <motion.div
              layoutId={useSharedLayout ? `project-media-${project.id}` : undefined}
              transition={MOTION_SPRINGS.standard}
              className="rounded-2xl overflow-hidden border border-black/[0.08] dark:border-white/[0.09] bg-[#EFEFED] dark:bg-[#18181C]"
            >
              <div className="px-4 py-2.5 flex items-center justify-between gap-3 border-b border-black/[0.07] dark:border-white/[0.07]">
                <span className="font-mono-code text-[11px] font-semibold text-[#3D5A00] dark:text-[#C6F432]">
                  0{activeSlideIndex + 1} / 0{slides.length} · {activeSlide.title}
                </span>
                {slides.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlideIndex(
                          (prev) => (prev - 1 + slides.length) % slides.length
                        )
                      }
                      aria-label="Previous product screen"
                      className="p-1.5 rounded-full bg-black/[0.06] dark:bg-white/[0.08] hover:bg-[#C6F432] hover:text-[#0A0A0B] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlideIndex((prev) => (prev + 1) % slides.length)
                      }
                      aria-label="Next product screen"
                      className="p-1.5 rounded-full bg-black/[0.06] dark:bg-white/[0.08] hover:bg-[#C6F432] hover:text-[#0A0A0B] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
              <div className="aspect-video bg-white overflow-hidden">
                <img
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  width={1896}
                  height={907}
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="px-4 py-2.5 text-[12px] text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70">
                {activeSlide.caption}
              </p>
            </motion.div>
          )}

          {/* Overview */}
          <div>
            <h3 className="font-mono-code text-[12px] font-semibold text-[#0A0A0B] dark:text-[#F4F4F5] mb-2">
              Overview
            </h3>
            <p className="leading-[1.7] text-[#0A0A0B]/85 dark:text-[#F4F4F5]/85">
              {project.fullDescription}
            </p>
          </div>

          {project.architectureNotes && (
            <div className="p-5 bg-[#EFEFED] dark:bg-[#18181C] border border-black/[0.06] dark:border-white/[0.08] rounded-2xl">
              <h3 className="font-mono-code text-[12px] font-semibold text-[#3D5A00] dark:text-[#C6F432] mb-1.5">
                Architecture Specification
              </h3>
              <p className="text-[13px] text-[#0A0A0B]/80 dark:text-[#F4F4F5]/80 leading-relaxed">
                {project.architectureNotes}
              </p>
            </div>
          )}

          <div>
            <h3 className="font-mono-code text-[12px] font-semibold text-[#0A0A0B] dark:text-[#F4F4F5] mb-3">
              Implemented Capabilities
            </h3>
            <ul className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
              {project.features.map((feature, idx) => (
                <li
                  key={idx}
                  className="py-2.5 first:pt-1 last:pb-0 flex items-start gap-3 text-[13px] text-[#0A0A0B]/85 dark:text-[#F4F4F5]/85 leading-relaxed"
                >
                  <span className="font-mono-code text-[11px] text-[#3D5A00] dark:text-[#C6F432] tabular-nums mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Pills */}
          <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.08]">
            <h3 className="font-mono-code text-[12px] font-semibold text-[#0A0A0B] dark:text-[#F4F4F5] mb-2.5">
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#F7F7F5] dark:bg-[#18181C] border border-black/[0.08] dark:border-white/[0.08] text-[#0A0A0B] dark:text-[#F4F4F5]"
                >
                  <TechLogoIcon name={tech} className="w-3.5 h-3.5 shrink-0" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 sm:px-8 py-4 bg-[#F7F7F5] dark:bg-[#0D0D10] border-t border-black/[0.08] dark:border-white/[0.08] flex items-center justify-between gap-4">
          <a
            href={project.githubUrl || PORTFOLIO_DATA.personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium border border-black/15 dark:border-white/15 hover:border-[#3D5A00] dark:hover:border-[#C6F432] text-[#0A0A0B] dark:text-[#F4F4F5] transition-colors whitespace-nowrap"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-[13px] font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
          >
            Done
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};
