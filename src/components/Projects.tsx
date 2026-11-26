import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { ProjectSlideshow } from './ProjectVisuals';
import { ProjectDetailModal } from './ProjectDetailModal';
import { ProjectWallet } from './wallet/ProjectWallet';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { APPLE_EASE, Reveal } from './motion/MotionWrappers';

interface FeaturedShowcaseProps {
  project: Project;
  index: number;
  onSelect: (p: Project) => void;
}

const FeaturedProductShowcase: React.FC<FeaturedShowcaseProps> = ({
  project,
  index,
  onSelect,
}) => {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.5, 0.92, 1]);

  return (
    <motion.article
      ref={cardRef}
      style={prefersReduced ? undefined : { scale, opacity }}
      transition={{ duration: 0.8, ease: APPLE_EASE }}
      className="rounded-[32px] p-6 sm:p-10 lg:p-14 bg-white/78 backdrop-blur-xl text-[#1D1D1F] border border-black/[0.07] shadow-[0_24px_64px_-24px_rgba(15,23,42,0.09),0_2px_10px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.92)] relative overflow-hidden"
    >
      {/* Top Product Editorial Header */}
      <div className="max-w-[940px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9 pb-8 border-b border-black/[0.06]">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-[#6E6E73] mb-3">
            <span className="font-mono-code tabular-nums text-[#0071E3] font-semibold">
              0{index + 1}
            </span>
            <span aria-hidden="true" className="text-black/20">
              ·
            </span>
            <span>{project.category.split('|')[0].trim()}</span>
            {project.timeline && (
              <>
                <span aria-hidden="true" className="text-black/20">
                  ·
                </span>
                <span className="tabular-nums">{project.timeline}</span>
              </>
            )}
          </div>

          <h3
            className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06] text-[#1D1D1F]"
            style={{ textWrap: 'balance' }}
          >
            {project.name}
          </h3>

          <p className="mt-4 text-base sm:text-[17px] leading-[1.6] text-[#6E6E73]">
            {project.shortDescription}
          </p>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`View full details for ${project.name}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-medium bg-[#1D1D1F] hover:bg-[#0071E3] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
          >
            <span>Explore Architecture</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 py-2 text-[13px] font-medium text-[#0071E3] hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded"
            >
              <span>GitHub Repository</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Centered Seamless Real Product Screenshot Slideshow */}
      {project.slides && project.slides.length > 0 && (
        <ProjectSlideshow
          projectName={project.name}
          slides={project.slides}
          aspectClass={
            project.id === 'ai-interview-system'
              ? 'aspect-[9/4]'
              : 'aspect-[21/10]'
          }
        />
      )}

      {/* Key Engineering Highlights (3-Column Hairline Spec Strip) */}
      {project.highlights && project.highlights.length > 0 && (
        <div className="max-w-[940px] mx-auto mt-10 pt-8 border-t border-black/[0.07] grid grid-cols-1 md:grid-cols-3 gap-6">
          {project.highlights.map((highlight, hIdx) => (
            <div key={hIdx} className="space-y-1">
              <span className="text-[11px] font-mono-code tabular-nums text-[#86868B]">
                0{hIdx + 1}
              </span>
              <p className="text-[14px] font-medium leading-snug text-[#1D1D1F]">
                {highlight}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Seamless Tech Stack Tags & Metadata Row */}
      <div className="max-w-[940px] mx-auto mt-7 pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[12px] font-semibold text-[#1D1D1F] mr-1.5">
            Tech Stack
          </span>
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg bg-[#F5F5F7]/90 border border-black/[0.06] text-[12px] font-medium text-[#1D1D1F]/80 whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.statusText && (
          <span className="font-mono-code text-[11px] text-[#86868B] shrink-0">
            {project.statusText}
          </span>
        )}
      </div>
    </motion.article>
  );
};

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { featuredProjects, miniProjects } = PORTFOLIO_DATA;

  return (
    <section
      id="projects"
      className="py-24 md:py-36 bg-gradient-to-b from-white via-[#F5F5F7]/75 to-white relative overflow-hidden"
    >
      {/* Subtle Apple studio atmospheric depth behind frosted showcase cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 h-[760px]"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 35%, rgba(0, 113, 227, 0.045) 0%, rgba(226, 232, 240, 0.35) 55%, rgba(255, 255, 255, 0) 100%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Editorial Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0071E3] mb-3">
              03. Selected Work
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#1D1D1F]"
              style={{ textWrap: 'balance' }}
            >
              Featured systems &amp; applications.
            </h2>
            <p className="mt-4 text-base text-[#6E6E73] leading-relaxed">
              Full-stack platforms engineered with live simulations, secure
              authentication, PostgreSQL persistence, and automated AI
              evaluation.
            </p>
          </Reveal>

          <Reveal
            delay={0.1}
            className="text-[13px] text-[#6E6E73] tabular-nums shrink-0"
          >
            <span className="font-semibold text-[#1D1D1F]">
              {featuredProjects.length} Flagship Systems
            </span>
            <span aria-hidden="true" className="mx-2 text-black/20">
              ·
            </span>
            <span>{miniProjects.length} Interactive Builds</span>
          </Reveal>
        </div>

        {/* Uniform Apple Frosted Glass Product Showcases */}
        <div className="space-y-12">
          {featuredProjects.map((project, index) => (
            <FeaturedProductShowcase
              key={project.id}
              project={project}
              index={index}
              onSelect={(p) => setSelectedProject(p)}
            />
          ))}
        </div>

        {/* Interactive Digital Wallet — Mini Projects & Playable Builds */}
        {miniProjects.length > 0 && (
          <div
            className="mt-24 pt-20 border-t border-black/[0.08] scroll-mt-24"
            id="mini-projects"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <Reveal className="max-w-2xl">
                <p className="text-[13px] font-semibold text-[#0071E3] mb-3">
                  Interactive Project Folio
                </p>
                <h3
                  className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.1] text-[#1D1D1F]"
                  style={{ textWrap: 'balance' }}
                >
                  Pick a card to unfold the build.
                </h3>
                <p className="mt-3 text-[15px] text-[#6E6E73] leading-relaxed">
                  Explore five frontend builds stored inside an interactive
                  digital wallet. Hover over any card to lift it for a quick
                  preview, or click to unfold architecture notes and a live
                  interactive demo.
                </p>
              </Reveal>

              <Reveal
                delay={0.1}
                className="text-[12px] text-[#6E6E73] tabular-nums shrink-0"
              >
                <span>5 Collectible Cards</span>
                <span aria-hidden="true" className="mx-2 text-black/20">
                  ·
                </span>
                <span>Arrow keys &amp; Esc supported</span>
              </Reveal>
            </div>

            <ProjectWallet projects={miniProjects} />
          </div>
        )}

        {/* Technical Detail Sheet Modal */}
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};
