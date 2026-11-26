import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { filterSkillCategories } from '../utils/portfolioUtils';
import { Search, X } from 'lucide-react';
import {
  APPLE_EASE,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from './motion/MotionWrappers';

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
      className="py-24 md:py-36 bg-white border-t border-black/[0.06] relative"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <Reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0071E3] mb-3">
              02. Technical Arsenal
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#1D1D1F]"
              style={{ textWrap: 'balance' }}
            >
              Skills &amp; engineering toolchain.
            </h2>
            <p className="mt-4 text-base text-[#6E6E73] leading-relaxed">
              Organized by discipline with clear context on where each technology
              is applied across full-stack and AI-integrated projects.
            </p>
          </Reveal>

          {/* Clean Apple-Style Search Input */}
          <Reveal delay={0.1} className="relative w-full md:w-72 shrink-0">
            <Search
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#86868B] pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills (e.g. PostgreSQL)..."
              className="w-full pl-10 pr-9 py-2.5 text-[13px] bg-[#F5F5F7] text-[#1D1D1F] placeholder-[#86868B] border border-transparent rounded-full focus:outline-none focus:bg-white focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/15 transition-all"
              aria-label="Filter skills by keyword"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear skill search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#86868B] hover:text-[#1D1D1F] rounded-full cursor-pointer"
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
            className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => setSelectedCategory('All')}
              className={`relative px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                selectedCategory === 'All'
                  ? 'text-white'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F] bg-[#F5F5F7] hover:bg-black/[0.06]'
              }`}
            >
              {selectedCategory === 'All' && (
                <motion.span
                  layoutId="skills-active-pill"
                  transition={{ duration: 0.28, ease: APPLE_EASE }}
                  className="absolute inset-0 bg-[#1D1D1F] rounded-full -z-10"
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
                  className={`relative px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F] bg-[#F5F5F7] hover:bg-black/[0.06]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-active-pill"
                      transition={{ duration: 0.28, ease: APPLE_EASE }}
                      className="absolute inset-0 bg-[#1D1D1F] rounded-full -z-10"
                    />
                  )}
                  <span className="relative z-10">{cat.title}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Refined Apple Spec-Sheet Skill Grid */}
        {filteredCategories.length === 0 ? (
          <div className="text-center py-20 bg-[#F5F5F7] rounded-[28px]">
            <p className="text-[15px] text-[#6E6E73]">
              No skills matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 px-5 py-2 text-[13px] font-medium text-white bg-[#1D1D1F] hover:bg-[#0071E3] rounded-full transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <StaggerContainer
            staggerDelay={0.06}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredCategories.map((group) => (
              <StaggerItem key={group.title} className="h-full">
                <div className="h-full p-7 sm:p-8 rounded-[28px] bg-[#F5F5F7] hover:bg-[#EFEFF2] transition-colors duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                        {group.title}
                      </h3>
                      <span className="text-[12px] font-mono-code text-[#86868B] tabular-nums shrink-0">
                        {group.skills.length}
                      </span>
                    </div>

                    <p className="mt-2 text-[13px] text-[#6E6E73] leading-relaxed">
                      {group.description}
                    </p>

                    {/* Hairline-Separated Skill Rows (No nested boxes) */}
                    <ul className="mt-6 divide-y divide-black/[0.07]">
                      {group.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className="py-3 first:pt-2 last:pb-0 transition-transform duration-200 hover:translate-x-0.5"
                        >
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="text-[14px] font-semibold text-[#1D1D1F]">
                              {skill.name}
                            </span>
                            {skill.level && (
                              <span className="text-[12px] font-medium text-[#0071E3] text-right shrink-0">
                                {skill.level}
                              </span>
                            )}
                          </div>
                          {skill.inProjects && skill.inProjects.length > 0 && (
                            <p className="mt-0.5 text-[12px] text-[#6E6E73]">
                              Applied in {skill.inProjects.join(' · ')}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </section>
  );
};
