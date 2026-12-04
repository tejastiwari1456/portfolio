import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { filterSkillCategories } from '../utils/portfolioUtils';
import { Search, X } from 'lucide-react';
import {
  APPLE_EASE,
  Reveal,
} from './motion/MotionWrappers';
import { SectionDomainMotion } from './SectionDomainMotion';

const APPLE_NEUTRAL_CARD = {
  card: 'bg-[#F5F5F7] hover:bg-[#EFEFF2] border-black/[0.06]',
  count: 'text-[#6E6E73]',
  level: 'text-[#0071E3]',
};

const SKILL_THEME_MAP: Record<
  string,
  { card: string; count: string; level: string }
> = {
  Languages: APPLE_NEUTRAL_CARD,
  'Frontend Development': APPLE_NEUTRAL_CARD,
  'Backend Development': APPLE_NEUTRAL_CARD,
  Databases: APPLE_NEUTRAL_CARD,
  'AI Integration & APIs': APPLE_NEUTRAL_CARD,
  'Core CS Concepts': APPLE_NEUTRAL_CARD,
  'Tools & Platforms': APPLE_NEUTRAL_CARD,
};

export const Skills: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = PORTFOLIO_DATA.skillCategories;
  const totalSkillsCount = categories.reduce((acc, c) => acc + c.skills.length, 0);

  const filteredCategories = filterSkillCategories(
    selectedCategory === 'All'
      ? categories
      : categories.filter((c) =>
          c.title.toLowerCase().includes(selectedCategory.toLowerCase())
        ),
    searchQuery
  );

  return (
    <section
      id="skills"
      className="py-24 md:py-36 bg-white border-t border-black/[0.06] relative overflow-hidden"
    >
      <SectionDomainMotion variant="ast-complexity" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Section Header + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <Reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0071E3] mb-3">
              02. Technical Arsenal
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              Skills &amp; engineering toolchain.
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Organized by discipline with clear context on where each technology
              is applied across full-stack and AI-integrated projects.
            </p>
          </Reveal>

          {/* Clean Apple-Style Search Input */}
          <Reveal delay={0.1} className="relative w-full md:w-72 shrink-0">
            <Search
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B] pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills (e.g. PostgreSQL)..."
              className="w-full pl-10 pr-9 py-2.5 text-[13px] bg-[#F5F5F7] text-[#1D1D1F] placeholder-[#86868B] border border-black/[0.06] rounded-full focus:outline-none focus:bg-white focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/15 transition-all"
              aria-label="Filter skills by keyword"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear skill search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#0F172A] rounded-full cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </Reveal>
        </div>

        {/* Interactive Segmented Category Filter Bar */}
        <Reveal delay={0.14} className="mb-12">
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
              className={`relative isolate px-3.5 py-2 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] ${
                selectedCategory === 'All'
                  ? 'text-white'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F] bg-[#F5F5F7] hover:bg-[#EBEBF0]'
              }`}
            >
              {selectedCategory === 'All' && (
                <motion.span
                  layoutId="skills-active-pill"
                  transition={{ duration: 0.28, ease: APPLE_EASE }}
                  className="absolute inset-0 bg-[#1E293B] rounded-full z-0"
                />
              )}
              <span className="relative z-10">
                All ({totalSkillsCount})
              </span>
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
                  className={`relative isolate px-3.5 py-2 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F] bg-[#F5F5F7] hover:bg-[#EBEBF0]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-active-pill"
                      transition={{ duration: 0.28, ease: APPLE_EASE }}
                      className="absolute inset-0 bg-[#1E293B] rounded-full z-0"
                    />
                  )}
                  <span className="relative z-10">{cat.title}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Clean Apple-Neutral Spec-Sheet Grid */}
        {filteredCategories.length === 0 ? (
          <div className="text-center py-20 bg-[#F5F5F7] border border-black/[0.06] rounded-[28px]">
            <p className="text-[15px] text-[#475569]">
              No skills matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 px-5 py-2 text-[13px] font-medium text-white bg-[#1E293B] hover:bg-[#0F172A] rounded-full transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div
            key={`${selectedCategory}-${searchQuery}`}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredCategories.map((group) => {
              const theme = SKILL_THEME_MAP[group.title] || {
                card: 'bg-[#F5F5F7] hover:bg-[#EFEFF2] border-black/[0.06]',
                count: 'text-[#0071E3]',
                level: 'text-[#0071E3]',
              };
              return (
                <div key={group.title} className="h-full">
                  <div
                    className={`h-full p-7 sm:p-8 rounded-[28px] border transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between ${theme.card}`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#0F172A]">
                          {group.title}
                        </h3>
                        <span
                          className={`text-[12px] font-mono-code font-semibold tabular-nums shrink-0 ${theme.count}`}
                        >
                          {group.skills.length}
                        </span>
                      </div>

                      <p className="mt-2 text-[13px] text-[#475569] leading-relaxed">
                        {group.description}
                      </p>

                      {/* Hairline-Separated Skill Rows (No nested boxes) */}
                      <ul className="mt-6 divide-y divide-[#0F172A]/[0.07]">
                        {group.skills.map((skill) => (
                          <li
                            key={skill.name}
                            className="py-3 first:pt-2 last:pb-0 transition-transform duration-200 hover:translate-x-0.5"
                          >
                            <div className="flex items-baseline justify-between gap-3">
                              <span className="text-[14px] font-semibold text-[#0F172A]">
                                {skill.name}
                              </span>
                              {skill.level && (
                                <span
                                  className={`text-[12px] font-medium text-right shrink-0 ${theme.level}`}
                                >
                                  {skill.level}
                                </span>
                              )}
                            </div>
                            {skill.inProjects && skill.inProjects.length > 0 && (
                              <p className="mt-0.5 text-[12px] text-[#475569]">
                                Applied in {skill.inProjects.join(' · ')}
                              </p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
