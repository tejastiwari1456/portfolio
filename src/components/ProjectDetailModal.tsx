import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { X, ArrowUpRight } from 'lucide-react';
import { APPLE_EASE } from './motion/MotionWrappers';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.28, ease: APPLE_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[88vh] bg-white border border-black/[0.08] rounded-[28px] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-6 sm:px-8 py-6 border-b border-black/[0.08] flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#6E6E73] mb-1.5">
              <span className="text-[#0071E3] font-semibold">
                {project.category.replace('|', '·')}
              </span>
              {project.timeline && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.timeline}</span>
                </>
              )}
            </div>
            <h2
              id="modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#1D1D1F]"
            >
              {project.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center text-[#6E6E73] hover:text-[#1D1D1F] bg-[#F5F5F7] hover:bg-black/[0.08] rounded-full transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
            aria-label="Close Project Details Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="px-6 sm:px-8 py-7 overflow-y-auto space-y-8 text-[14px] text-[#6E6E73]">
          {project.slides && project.slides.length > 0 && (
            <div>
              <h3 className="text-[12px] font-semibold text-[#1D1D1F] mb-3">
                Application Screenshots ({project.slides.length})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {project.slides.map((slide) => (
                  <div
                    key={slide.src}
                    className="rounded-xl overflow-hidden border border-black/[0.08] bg-white"
                  >
                    <div className="aspect-[21/10] bg-white overflow-hidden">
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="px-2 py-1.5 text-[10px] font-medium text-[#1D1D1F] truncate bg-[#FAFAFC] border-t border-black/[0.06]">
                      {slide.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="text-[12px] font-semibold text-[#1D1D1F] mb-2">
              Overview
            </h3>
            <p className="leading-[1.7] text-[#1D1D1F]/90">
              {project.fullDescription}
            </p>
          </div>

          {project.architectureNotes && (
            <div className="p-5 bg-[#F5F5F7] rounded-2xl">
              <h3 className="text-[12px] font-semibold text-[#1D1D1F] mb-1.5">
                Architecture Specification
              </h3>
              <p className="text-[13px] text-[#6E6E73] leading-relaxed">
                {project.architectureNotes}
              </p>
            </div>
          )}

          <div>
            <h3 className="text-[12px] font-semibold text-[#1D1D1F] mb-3">
              Implemented Capabilities
            </h3>
            <ul className="divide-y divide-black/[0.06]">
              {project.features.map((feature, idx) => (
                <li
                  key={idx}
                  className="py-3 first:pt-1 last:pb-0 flex items-start gap-3 text-[13px] text-[#1D1D1F]/85 leading-relaxed"
                >
                  <span className="font-mono-code text-[11px] text-[#86868B] tabular-nums mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-black/[0.08]">
            <h3 className="text-[12px] font-semibold text-[#1D1D1F] mb-2">
              Technology Stack
            </h3>
            <p className="text-[13px] text-[#6E6E73] leading-relaxed">
              {project.techStack.join(' · ')}
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 sm:px-8 py-4 bg-[#FAFAFC] border-t border-black/[0.08] flex items-center justify-between gap-4">
          <a
            href={project.githubUrl || PORTFOLIO_DATA.personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0071E3] hover:underline underline-offset-4 whitespace-nowrap"
          >
            <span>
              {project.githubUrl ? 'View Source Repository' : 'Browse GitHub Profile'}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-[13px] font-medium text-white bg-[#1D1D1F] hover:bg-[#0071E3] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
          >
            Done
          </button>
        </div>
      </motion.div>
    </div>
  );
};
