import React, { Suspense, lazy, useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { ProjectBrowserHero } from './ProjectVisuals';
import { ArrowUpRight, Play } from 'lucide-react';

const LazyProjectDetailModal = lazy(() =>
  import('./ProjectDetailModal').then((m) => ({
    default: m.ProjectDetailModal,
  }))
);
import {
  APPLE_EASE,
  Reveal,
  MagneticButton,
} from './motion/MotionWrappers';
import { SectionDomainMotion } from './SectionDomainMotion';
import { TechLogoIcon } from './skills/TechLogoIcon';
import { WalletLiveDemoRenderer } from './wallet/WalletCardVisualEmblem';

const MINI_IMPACT_ORDER = [
  'amazon-clone',
  'chatbot-application',
  'youtube-clone',
  'todo-list-app',
  'rock-paper-scissors',
];

const MINI_IMPACT_STATS: Record<
  string,
  { problem: string; built: string; result: string; url: string }
> = {
  'amazon-clone': {
    problem:
      'E-commerce catalogs require responsive product cards paired with instant client-side cart math.',
    built:
      'React + Vite storefront featuring reusable rating/price cards and live item/subtotal synchronization.',
    result:
      'Handles multi-SKU catalog states and zero-reload cart totals cleanly across desktop and mobile.',
    url: 'amazon-storefront.local/catalog',
  },
  'chatbot-application': {
    problem:
      'Conversational web apps need responsive streaming message threads and quick-reply controls.',
    built:
      'React + Vite chat interface with controlled prompt inputs, quick-prompt chips, and contextual handlers.',
    result:
      'Maintains ordered dialog state with immediate reply generation and bounded scroll containment.',
    url: 'chat-ui.local/assistant',
  },
  'youtube-clone': {
    problem:
      'Media-heavy browsing feeds demand clear grid hierarchy and topic-based content filtering.',
    built:
      'Modular HTML5, CSS3, and JavaScript video feed with category tabs and responsive player layout.',
    result:
      'Adapts smoothly across viewports with filterable channel streams and structured card density.',
    url: 'streamview.local/feed',
  },
  'todo-list-app': {
    problem:
      'Daily task trackers fail without strict input validation and instant DOM state feedback.',
    built:
      'JavaScript DOM task manager supporting creation, one-click completion toggles, and deletion.',
    result:
      'Prevents blank task submissions while tracking active vs. completed counts with instant updates.',
    url: 'tasks.local/board',
  },
  'rock-paper-scissors': {
    problem:
      'Turn-based browser games require deterministic match resolution and clear score state.',
    built:
      'Real-time JavaScript player-vs-CPU round evaluator with animated feedback and reset controls.',
    result:
      'Evaluates all 9 move combinations instantly with persistent win, loss, and draw scoreboards.',
    url: 'arena.local/rps',
  },
};

interface FeaturedCaseStudyCardProps {
  project: Project;
  index: number;
  onOpenDemo: (p: Project) => void;
}

const FeaturedCaseStudyCard: React.FC<FeaturedCaseStudyCardProps> = ({
  project,
  index,
  onOpenDemo,
}) => {
  const caseStudy = project.caseStudy ?? {
    problem: project.shortDescription,
    built: project.features[0] ?? project.fullDescription,
    result: project.highlights?.join(' · ') ?? project.statusText ?? '',
    browserUrl: `${project.id}.app/dashboard`,
    heroSlideIndex: 0,
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: APPLE_EASE }}
      className="group/case rounded-3xl p-5 sm:p-8 lg:p-10 bg-white dark:bg-[#121215] text-[#0A0A0B] dark:text-[#F4F4F5] border border-black/[0.08] dark:border-white/[0.09] hover:border-[#3D5A00]/60 dark:hover:border-[#C6F432]/70 transition-colors duration-300"
    >
      {/* Top Case-Study Header + Always-Visible Action Buttons */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-code text-[12px] text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70 mb-2.5">
            <span className="tabular-nums font-semibold text-[#3D5A00] dark:text-[#C6F432]">
              0{index + 1}
            </span>
            <span aria-hidden="true" className="opacity-30">
              ·
            </span>
            <span>{project.category.split('|')[0].trim()}</span>
            {project.timeline && (
              <>
                <span aria-hidden="true" className="opacity-30">
                  ·
                </span>
                <span className="tabular-nums">{project.timeline}</span>
              </>
            )}
          </div>

          <h3
            className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.035em] leading-[1.06] text-[#0A0A0B] dark:text-[#F4F4F5]"
            style={{ textWrap: 'balance' }}
          >
            {project.name}
          </h3>
        </div>

        {/* Always Visible Buttons: Live demo (accent) + GitHub (ghost) */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <MagneticButton>
            <button
              type="button"
              onClick={() => onOpenDemo(project)}
              aria-label={`Live demo for ${project.name}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
            >
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>Live demo</span>
            </button>
          </MagneticButton>

          <a
            href={project.githubUrl || PORTFOLIO_DATA.personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-medium text-[#0A0A0B] dark:text-[#F4F4F5] bg-transparent border border-black/15 dark:border-white/15 hover:border-[#3D5A00] dark:hover:border-[#C6F432] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Full-Width 16:9 Real Dashboard / Product Browser Mockup (>= 900px on desktop) */}
      {project.slides && project.slides.length > 0 && (
        <ProjectBrowserHero
          projectName={project.name}
          slides={project.slides}
          heroSlideIndex={caseStudy.heroSlideIndex}
          browserUrl={caseStudy.browserUrl}
        />
      )}

      {/* Three Lines Only: Problem, What I built, Result */}
      <dl className="mt-7 pt-6 border-t border-black/[0.08] dark:border-white/[0.08] space-y-2.5 text-[14px] sm:text-[15px] leading-relaxed">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
          <dt className="font-mono-code text-[12px] font-semibold text-[#3D5A00] dark:text-[#C6F432] sm:w-28 shrink-0">
            Problem
          </dt>
          <dd className="text-[#0A0A0B]/85 dark:text-[#F4F4F5]/85">
            {caseStudy.problem}
          </dd>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
          <dt className="font-mono-code text-[12px] font-semibold text-[#3D5A00] dark:text-[#C6F432] sm:w-28 shrink-0">
            What I built
          </dt>
          <dd className="text-[#0A0A0B]/85 dark:text-[#F4F4F5]/85">
            {caseStudy.built}
          </dd>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
          <dt className="font-mono-code text-[12px] font-semibold text-[#3D5A00] dark:text-[#C6F432] sm:w-28 shrink-0">
            Result
          </dt>
          <dd className="text-[#0A0A0B] dark:text-[#F4F4F5] font-medium">
            {caseStudy.result}
          </dd>
        </div>
      </dl>

      {/* Small Tech Stack Icon Pills */}
      <ul
        aria-label={`${project.name} technology stack`}
        className="mt-6 pt-5 border-t border-black/[0.07] dark:border-white/[0.07] flex flex-wrap gap-2"
      >
        {project.techStack.map((tech) => (
          <li key={tech}>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#F7F7F5] dark:bg-[#18181C] border border-black/[0.08] dark:border-white/[0.08] text-[#0A0A0B]/85 dark:text-[#F4F4F5]/85 whitespace-nowrap">
              <TechLogoIcon name={tech} className="w-3.5 h-3.5 shrink-0" />
              <span>{tech}</span>
            </span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
};

interface NormalProjectCardProps {
  project: Project;
  onOpenDemo: (p: Project) => void;
}

const NormalProjectCard: React.FC<NormalProjectCardProps> = ({
  project,
  onOpenDemo,
}) => {
  const stats = MINI_IMPACT_STATS[project.id];

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: APPLE_EASE }}
      className="group/mini rounded-3xl overflow-hidden bg-white dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.09] hover:border-[#3D5A00]/60 dark:hover:border-[#C6F432]/70 transition-colors duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Clickable 16:9 Live Preview Frame with Hover Zoom */}
        <div className="relative bg-[#EFEFED] dark:bg-[#18181C] border-b border-black/[0.08] dark:border-white/[0.08] overflow-hidden">
          <button
            type="button"
            onClick={() => onOpenDemo(project)}
            aria-label={`Open live demo for ${project.name}`}
            className="absolute inset-0 z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6F432]"
          />

          {/* Compact Browser Chrome Header */}
          <div className="px-3.5 py-2 bg-[#E6E6E2] dark:bg-[#1C1C22] border-b border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-[#FF5F56]/80" />
              <span className="w-2 h-2 rounded-full bg-[#FFBD2E]/80" />
              <span className="w-2 h-2 rounded-full bg-[#27C93F]/80" />
            </div>
            <span className="font-mono-code text-[10px] text-[#0A0A0B]/60 dark:text-[#F4F4F5]/60 truncate">
              {stats?.url ?? `${project.id}.local`}
            </span>
          </div>

          <div className="relative aspect-video w-full overflow-hidden p-2 bg-[#F4F4F2] dark:bg-[#141418]">
            <div
              aria-hidden="true"
              inert={true}
              className="w-full h-full overflow-hidden rounded-xl pointer-events-none select-none transition-transform duration-500 ease-out group-hover/mini:scale-[1.025]"
            >
              <div className="w-full sm:w-[140%] sm:origin-top-left sm:scale-[0.714]">
                <WalletLiveDemoRenderer projectId={project.id} />
              </div>
            </div>
          </div>
        </div>

        {/* Card Copy */}
        <div className="p-6 pb-4">
          <div className="font-mono-code text-[11px] font-medium text-[#3D5A00] dark:text-[#C6F432] mb-1.5">
            {project.category.replace('|', '·')}
          </div>

          <h4 className="font-display text-xl font-bold tracking-[-0.025em] text-[#0A0A0B] dark:text-[#F4F4F5]">
            {project.name}
          </h4>

          <p className="mt-2 text-[13.5px] leading-relaxed text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75">
            {stats?.result ?? project.shortDescription}
          </p>

          {/* Small Tech Stack Icon Pills */}
          <ul
            aria-label={`${project.name} stack`}
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {project.techStack.slice(0, 4).map((tech) => (
              <li key={tech}>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#F7F7F5] dark:bg-[#18181C] border border-black/[0.08] dark:border-white/[0.08] text-[#0A0A0B]/80 dark:text-[#F4F4F5]/80 whitespace-nowrap">
                  <TechLogoIcon name={tech} className="w-3 h-3 shrink-0" />
                  <span>{tech}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Always Visible Two Buttons: Live demo (accent) + GitHub (ghost) */}
      <div className="px-6 py-4 pt-3 border-t border-black/[0.07] dark:border-white/[0.07] flex items-center gap-3">
        <button
          type="button"
          onClick={() => onOpenDemo(project)}
          aria-label={`Live demo for ${project.name}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
        >
          <Play className="w-3 h-3 fill-current" aria-hidden="true" />
          <span>Live demo</span>
        </button>

        <a
          href={project.githubUrl || PORTFOLIO_DATA.personal.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-medium text-[#0A0A0B] dark:text-[#F4F4F5] border border-black/15 dark:border-white/15 hover:border-[#3D5A00] dark:hover:border-[#C6F432] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
        >
          <span>GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
};

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { featuredProjects, miniProjects } = PORTFOLIO_DATA;

  const orderedMiniProjects = [...miniProjects].sort((a, b) => {
    const idxA = MINI_IMPACT_ORDER.indexOf(a.id);
    const idxB = MINI_IMPACT_ORDER.indexOf(b.id);
    return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
  });

  return (
    <section
      id="projects"
      className="py-20 md:py-[120px] bg-[#F7F7F5] dark:bg-[#0D0D10] relative overflow-hidden transition-colors duration-300"
    >
      <SectionDomainMotion variant="microservice-mesh" />

      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 relative z-10">
        {/* Editorial Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal className="max-w-2xl">
            <p className="font-mono-code text-[12px] font-medium tracking-[0.04em] text-[#3D5A00] dark:text-[#C6F432] mb-4">
              03. Selected Work
            </p>
            <h2
              className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.04] text-[#0A0A0B] dark:text-[#F4F4F5]"
              style={{ textWrap: 'balance' }}
            >
              Featured systems &amp; case studies.
            </h2>
            <p className="mt-4 text-base text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 leading-relaxed">
              Full-stack platforms ordered by engineering impact—featuring
              real-time physics simulations, RBAC security, PostgreSQL
              persistence, and AI-automated grading.
            </p>
          </Reveal>

          <Reveal
            delay={0.1}
            className="font-mono-code text-[12px] text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70 tabular-nums shrink-0"
          >
            <span className="font-semibold text-[#0A0A0B] dark:text-[#C6F432]">
              {featuredProjects.length} Flagship Systems
            </span>
            <span aria-hidden="true" className="mx-2 opacity-30">
              ·
            </span>
            <span>{orderedMiniProjects.length} Frontend Builds</span>
          </Reveal>
        </div>

        {/* Flagship Case-Study Cards */}
        <div className="space-y-12">
          {featuredProjects.map((project, index) => (
            <FeaturedCaseStudyCard
              key={project.id}
              project={project}
              index={index}
              onOpenDemo={(p) => setSelectedProject(p)}
            />
          ))}
        </div>

        {/* Normal Mini-Project Cards (replacing Unfold Wallet) */}
        {orderedMiniProjects.length > 0 && (
          <div
            className="mt-24 pt-20 border-t border-black/10 dark:border-white/10 scroll-mt-24"
            id="mini-projects"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <Reveal className="max-w-2xl">
                <p className="font-mono-code text-[12px] font-medium tracking-[0.04em] text-[#3D5A00] dark:text-[#C6F432] mb-4">
                  Frontend Builds
                </p>
                <h3
                  className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.1] text-[#0A0A0B] dark:text-[#F4F4F5]"
                  style={{ textWrap: 'balance' }}
                >
                  Interactive UI &amp; React engineering builds.
                </h3>
              </Reveal>

              <Reveal
                delay={0.1}
                className="font-mono-code text-[12px] text-[#0A0A0B]/65 dark:text-[#F4F4F5]/65 tabular-nums shrink-0"
              >
                <span>{orderedMiniProjects.length} Interactive Apps</span>
                <span aria-hidden="true" className="mx-2 opacity-30">
                  ·
                </span>
                <span>Ordered by scope</span>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {orderedMiniProjects.map((project) => (
                <NormalProjectCard
                  key={project.id}
                  project={project}
                  onOpenDemo={(p) => setSelectedProject(p)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Interactive Demo & Case Study Modal */}
        {selectedProject && (
          <Suspense fallback={null}>
            <LazyProjectDetailModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          </Suspense>
        )}
      </div>
    </section>
  );
};
