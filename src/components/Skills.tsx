import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { filterSkillCategories } from '../utils/portfolioUtils';
import type { GlobeCategoryId } from '../utils/techGlobeLogic';
import { Search, X, ChevronUp, ChevronDown, Sparkles } from 'lucide-react';
import { APPLE_EASE, Reveal } from './motion/MotionWrappers';
import {
  GhostSectionNumber,
  ScrambleEyebrow,
  SectionTopRule,
} from './motion/SectionDecorations';
import { SectionDomainMotion } from './SectionDomainMotion';
import { TechLogoIcon } from './skills/TechLogoIcon';
import { TechUniverseSection } from './TechUniverseSection';

const CATEGORY_SHORT_LABELS: Record<string, string> = {
  Languages: 'Languages',
  'Frontend Development': 'Frontend',
  'Backend Development': 'Backend',
  Databases: 'Databases',
  'AI Integration & APIs': 'AI',
  'Core CS Concepts': 'Core CS',
  'Tools & Platforms': 'Tools',
};

const getShortCategoryLabel = (title: string): string =>
  CATEGORY_SHORT_LABELS[title] ?? title;

export const Skills: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showInteractiveGalaxy, setShowInteractiveGalaxy] = useState(true);

  const categories = PORTFOLIO_DATA.skillCategories;
  const totalSkillsCount = categories.reduce(
    (acc, c) => acc + c.skills.length,
    0
  );

  const filteredCategories = filterSkillCategories(
    selectedCategory === 'All'
      ? categories
      : categories.filter((c) =>
          c.title.toLowerCase().includes(selectedCategory.toLowerCase())
        ),
    searchQuery
  );

  const syncedGlobeCategory: GlobeCategoryId =
    selectedCategory === 'All'
      ? 'All'
      : (selectedCategory as GlobeCategoryId);

  return (
    <section
      id="skills"
      className={`pt-20 md:pt-[120px] ${
        showInteractiveGalaxy ? 'pb-0' : 'pb-20 md:pb-[120px]'
      } bg-transparent border-t border-black/[0.08] dark:border-white/[0.08] relative overflow-hidden`}
    >
      <SectionTopRule />
      <SectionDomainMotion variant="ast-complexity" />

      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10 relative">
          <div className="relative max-w-2xl">
            <GhostSectionNumber number="02" />
            <Reveal className="relative z-10">
              <ScrambleEyebrow
                text="02. Technical Arsenal"
                className="font-mono-code text-[12px] font-medium tracking-[0.04em] text-[#3D5A00] dark:text-[#C6F432] mb-4"
              />
              <h2
                className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.04] text-[#0A0A0B] dark:text-[#F4F4F5]"
                style={{ textWrap: 'balance' }}
              >
                Skills &amp; engineering toolchain.
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative w-full md:w-72 shrink-0">
            <Search
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0A0A0B]/55 dark:text-[#F4F4F5]/55 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills (e.g. PostgreSQL)..."
              className="w-full pl-10 pr-9 py-2.5 text-[13px] bg-white dark:bg-[#121215] text-[#0A0A0B] dark:text-[#F4F4F5] placeholder-[#0A0A0B]/50 dark:placeholder-[#F4F4F5]/50 border border-black/10 dark:border-white/10 rounded-full focus:outline-none focus:border-[#3D5A00] dark:focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/25 transition-all"
              aria-label="Filter skills by keyword"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear skill search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#0A0A0B]/60 dark:text-[#F4F4F5]/60 hover:text-[#0A0A0B] dark:hover:text-[#F4F4F5] rounded-full cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </Reveal>
        </div>

        {/* Category Filter Bar */}
        <Reveal delay={0.14} className="mb-10">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex items-center md:flex-wrap gap-2 overflow-x-auto md:overflow-visible pb-2 no-scrollbar"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => setSelectedCategory('All')}
              className={`relative isolate px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432] ${
                selectedCategory === 'All'
                  ? 'text-[#0A0A0B] font-semibold'
                  : 'text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 hover:text-[#0A0A0B] dark:hover:text-[#F4F4F5] bg-white dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.08]'
              }`}
            >
              {selectedCategory === 'All' && (
                <motion.span
                  layoutId="skills-active-pill"
                  transition={{ duration: 0.28, ease: APPLE_EASE }}
                  className="absolute inset-0 bg-[#C6F432] rounded-full z-0"
                />
              )}
              <span className="relative z-10">All ({totalSkillsCount})</span>
            </button>

            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.title;
              return (
                <button
                  key={cat.title}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat.title)}
                  className={`relative isolate px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432] ${
                    isSelected
                      ? 'text-[#0A0A0B] font-semibold'
                      : 'text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 hover:text-[#0A0A0B] dark:hover:text-[#F4F4F5] bg-white dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.08]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-active-pill"
                      transition={{ duration: 0.28, ease: APPLE_EASE }}
                      className="absolute inset-0 bg-[#C6F432] rounded-full z-0"
                    />
                  )}
                  <span className="relative z-10">
                    {getShortCategoryLabel(cat.title)}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grouped Skill Pill Tags */}
        {filteredCategories.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.08] rounded-3xl">
            <p className="text-[15px] text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75">
              No skills matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 px-5 py-2 text-[13px] font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] rounded-full transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div
            key={`${selectedCategory}-${searchQuery}`}
            className="divide-y divide-black/[0.07] dark:divide-white/[0.07] border-y border-black/[0.07] dark:border-white/[0.07]"
          >
            {filteredCategories.map((group) => (
              <div
                key={group.title}
                className="py-5 sm:py-6 grid grid-cols-1 md:grid-cols-[170px_1fr] gap-3 md:gap-8 items-baseline"
              >
                <div className="flex items-center justify-between md:justify-start gap-2.5">
                  <h3 className="font-mono-code text-[12px] font-semibold tracking-[0.04em] uppercase text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75">
                    {getShortCategoryLabel(group.title)}
                  </h3>
                  <span className="font-mono-code text-[11px] tabular-nums text-[#3D5A00] dark:text-[#C6F432]">
                    {group.skills.length}
                  </span>
                </div>

                <ul className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <li key={skill.name}>
                      <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.09] hover:border-[#3D5A00]/45 dark:hover:border-[#C6F432]/55 hover:-translate-y-0.5 transition-all duration-200 shadow-xs">
                        <TechLogoIcon
                          name={skill.name}
                          className="w-4 h-4 shrink-0"
                        />
                        <span className="text-[13.5px] sm:text-[14px] font-medium text-[#0A0A0B] dark:text-[#F4F4F5] whitespace-nowrap">
                          {skill.name}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Optional "Explore interactively" 3D Galaxy Header Bar */}
        <div
          id="tech-universe"
          className="scroll-mt-20 mt-14 flex flex-wrap items-center justify-between gap-4 pb-4"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-mono-code text-[12px] font-medium tracking-[0.04em] text-[#3D5A00] dark:text-[#C6F432]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Explore interactively
            </span>
            <span
              aria-hidden="true"
              className="text-[#0A0A0B]/30 dark:text-[#F4F4F5]/30 hidden sm:inline"
            >
              ·
            </span>
            <span className="text-[13px] text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70">
              Drag the 3D skill sphere to orbit or click any node to inspect
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowInteractiveGalaxy((prev) => !prev)}
            aria-expanded={showInteractiveGalaxy}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium text-[#0A0A0B]/80 dark:text-[#F4F4F5]/80 hover:text-[#0A0A0B] dark:hover:text-[#F4F4F5] bg-white dark:bg-[#121215] border border-black/[0.1] dark:border-white/[0.12] hover:border-[#3D5A00]/40 dark:hover:border-[#C6F432]/45 transition-colors cursor-pointer whitespace-nowrap"
          >
            {showInteractiveGalaxy ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Hide 3D galaxy</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Explore 3D galaxy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Full-bleed Gradient-Blended Interactive 3D Skills Galaxy */}
      <AnimatePresence initial={false}>
        {showInteractiveGalaxy && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: APPLE_EASE }}
            className="relative z-10 overflow-hidden"
          >
            <TechUniverseSection syncedCategory={syncedGlobeCategory} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
