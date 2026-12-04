import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Pause,
  RotateCcw,
  X,
  ChevronDown,
  ChevronUp,
  ListFilter,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  GLOBE_CATEGORY_VISUALS,
  GlobeCategoryId,
  GlobeSkillNode,
  buildGlobeSkillNodes,
  buildSphericalMeshConnections,
  filterGlobeNodesByCategory,
  formatSphericalCoords,
  getConnectedSkillNeighbors,
} from '../utils/techGlobeLogic';
import {
  HoveredSkillPayload,
  TechGlobeCanvas,
} from './globe/TechGlobeCanvas';
import { TechGlobeFallback } from './globe/TechGlobeFallback';
import { APPLE_EASE, Reveal } from './motion/MotionWrappers';

const CATEGORY_TABS: { id: GlobeCategoryId; label: string }[] = [
  { id: 'All', label: 'All Skills' },
  { id: 'Languages', label: 'Languages' },
  { id: 'Frontend Development', label: 'Frontend' },
  { id: 'Backend Development', label: 'Backend' },
  { id: 'Databases', label: 'Databases' },
  { id: 'AI Integration & APIs', label: 'AI & APIs' },
  { id: 'Core CS Concepts', label: 'Core CS' },
  { id: 'Tools & Platforms', label: 'Tools' },
];

export const TechUniverseSection: React.FC = () => {
  const globeNodes = useMemo(
    () => buildGlobeSkillNodes(PORTFOLIO_DATA.skillCategories, 2.42),
    []
  );
  const meshEdges = useMemo(
    () => buildSphericalMeshConnections(globeNodes, 3),
    [globeNodes]
  );

  const [activeCategory, setActiveCategory] = useState<GlobeCategoryId>('All');
  const [selectedSkill, setSelectedSkill] = useState<GlobeSkillNode | null>(
    null
  );
  const [hoveredSkill, setHoveredSkill] = useState<HoveredSkillPayload | null>(
    null
  );
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [dockExpanded, setDockExpanded] = useState(true);
  const [indexOpen, setIndexOpen] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedSkill) {
          setSelectedSkill(null);
        } else if (indexOpen) {
          setIndexOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedSkill, indexOpen]);

  const filteredNodes = useMemo(
    () => filterGlobeNodesByCategory(globeNodes, activeCategory),
    [globeNodes, activeCategory]
  );

  const connectedNeighbors = useMemo(() => {
    if (!selectedSkill) return [];
    return getConnectedSkillNeighbors(
      selectedSkill.id,
      globeNodes,
      meshEdges
    ).slice(0, 4);
  }, [selectedSkill, globeNodes, meshEdges]);

  const handleSelectSkill = useCallback((node: GlobeSkillNode | null) => {
    setSelectedSkill(node);
    if (node) {
      setHoveredSkill(null);
      setIndexOpen(false);
    }
  }, []);

  const handleResetView = useCallback(() => {
    setSelectedSkill(null);
    setActiveCategory('All');
    setAutoRotate(true);
    setResetTrigger((n) => n + 1);
  }, []);

  const handleWebGLUnavailable = useCallback(() => {
    setWebglUnavailable(true);
  }, []);

  const selectedVisual = selectedSkill
    ? GLOBE_CATEGORY_VISUALS[selectedSkill.category]
    : null;

  return (
    <section
      id="tech-universe"
      aria-labelledby="tech-universe-heading"
      className="scroll-mt-12 py-24 md:py-32 bg-[#000000] text-[#F5F5F7] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Cinematic Dark Apple Pro Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
          <Reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#2997FF] mb-3">
              Interactive 3D Constellation
            </p>
            <h2
              id="tech-universe-heading"
              className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#F5F5F7]"
              style={{ textWrap: 'balance' }}
            >
              My Technical Universe.
            </h2>
            <p className="mt-4 text-base text-[#A1A1A6] leading-relaxed">
              Every language, framework, database, and computer science
              foundation mapped into an interactive 3D spatial lattice.
            </p>
          </Reveal>

          <Reveal
            delay={0.1}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#A1A1A6]"
          >
            <span className="tabular-nums text-[#F5F5F7] font-medium">
              {filteredNodes.length} of {globeNodes.length} technologies
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>Drag to orbit</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>Click any node to inspect</span>
          </Reveal>
        </div>

        {/* Obsidian 3D Spatial Stage (solid/rgba HUD over WebGL, zero backdrop-blur) */}
        <div
          data-testid="tech-universe-stage"
          data-selected-skill={selectedSkill ? selectedSkill.id : ''}
          data-active-category={activeCategory}
          className="relative w-full h-[560px] sm:h-[640px] lg:h-[680px] rounded-[32px] overflow-hidden border border-white/[0.1]"
          style={{
            background:
              'radial-gradient(ellipse 72% 68% at 50% 46%, #0D1224 0%, #05070E 58%, #000000 100%)',
          }}
        >
          {/* Minimal Top-Left Orientation Label */}
          <div className="pointer-events-none absolute top-5 left-5 sm:top-6 sm:left-7 z-10 flex items-center gap-2.5 text-[12px] text-[#A1A1A6]">
            <span className="font-semibold text-[#F5F5F7]">
              {activeCategory === 'All' ? 'All Disciplines' : activeCategory}
            </span>
            <span aria-hidden="true" className="text-white/25 hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">
              {isDragging
                ? 'Manual orbit'
                : selectedSkill
                  ? `Focused on ${selectedSkill.name}`
                  : reducedMotion
                    ? 'Reduced motion'
                    : autoRotate
                      ? 'Auto-orbit'
                      : 'Paused'}
            </span>
          </div>

          {/* Top-Right Skill Index Button */}
          <div className="absolute top-4 right-4 sm:top-5 sm:right-6 z-20">
            <button
              type="button"
              onClick={() => setIndexOpen((prev) => !prev)}
              aria-expanded={indexOpen}
              aria-label="Browse all skills on globe"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium text-[#F5F5F7] hover:text-white border border-white/15 hover:border-white/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2997FF]"
              style={{ backgroundColor: 'rgba(20, 20, 24, 0.92)' }}
            >
              <ListFilter className="w-3.5 h-3.5 text-[#2997FF]" />
              <span>Skill Index</span>
            </button>
          </div>

          {/* 3D WebGL Sphere OR Accessible 2D Fallback */}
          {webglUnavailable ? (
            <TechGlobeFallback
              nodes={globeNodes}
              activeCategory={activeCategory}
              selectedSkillId={selectedSkill?.id ?? null}
              onSelectSkill={handleSelectSkill}
            />
          ) : (
            <TechGlobeCanvas
              nodes={globeNodes}
              edges={meshEdges}
              activeCategory={activeCategory}
              selectedSkillId={selectedSkill?.id ?? null}
              autoRotate={autoRotate}
              reducedMotion={reducedMotion}
              resetTrigger={resetTrigger}
              onHoverSkill={setHoveredSkill}
              onSelectSkill={handleSelectSkill}
              onDraggingChange={setIsDragging}
              onWebGLUnavailable={handleWebGLUnavailable}
            />
          )}

          {/* Hover Tooltip (Solid obsidian — no backdrop-filter over WebGL) */}
          <AnimatePresence>
            {hoveredSkill &&
              hoveredSkill.node.id !== selectedSkill?.id &&
              !isDragging && (
                <motion.div
                  key={hoveredSkill.node.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.14 }}
                  role="tooltip"
                  className="pointer-events-none absolute z-20 px-3.5 py-2.5 rounded-2xl border border-white/15 shadow-xl max-w-[250px]"
                  style={{
                    backgroundColor: 'rgba(17, 17, 20, 0.96)',
                    left: `clamp(16px, ${Math.round(hoveredSkill.screenX)}px, calc(100% - 262px))`,
                    top: `clamp(56px, ${Math.round(hoveredSkill.screenY - 74)}px, calc(100% - 140px))`,
                  }}
                >
                  <div className="text-[13px] font-semibold text-[#F5F5F7] truncate">
                    {hoveredSkill.node.name}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#A1A1A6]">
                    <span>{hoveredSkill.node.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#2997FF]">Inspect</span>
                  </div>
                </motion.div>
              )}
          </AnimatePresence>

          {/* Accessible Quick-Select Skill Directory */}
          <AnimatePresence>
            {indexOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: APPLE_EASE }}
                role="region"
                aria-label="Globe Skill Directory"
                className="absolute top-14 right-4 sm:right-6 z-30 w-[calc(100%-2rem)] max-w-xs max-h-[340px] overflow-y-auto rounded-2xl border border-white/15 shadow-2xl p-4"
                style={{ backgroundColor: 'rgba(17, 17, 20, 0.97)' }}
              >
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                  <span className="text-[12px] font-semibold text-[#F5F5F7] tabular-nums">
                    Locate Technology ({filteredNodes.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setIndexOpen(false)}
                    aria-label="Close skill index"
                    className="p-1 rounded-full text-[#A1A1A6] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {filteredNodes.map((node) => {
                    const active = selectedSkill?.id === node.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => handleSelectSkill(node)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors border text-left cursor-pointer ${
                          active
                            ? 'bg-[#2B4C7E] text-white border-[#2B4C7E]'
                            : 'bg-white/[0.04] text-[#F5F5F7] border-white/10 hover:border-white/30'
                        }`}
                      >
                        {node.name}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Click-to-Inspect Skill Detail Panel */}
          <AnimatePresence>
            {selectedSkill && selectedVisual && (
              <motion.aside
                key={selectedSkill.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.24, ease: APPLE_EASE }}
                aria-label={`${selectedSkill.name} details`}
                data-testid="globe-skill-detail-panel"
                className="absolute top-14 left-4 right-4 sm:left-6 sm:right-auto sm:w-[348px] z-30 rounded-2xl border border-white/15 shadow-2xl p-5 text-[#F5F5F7]"
                style={{ backgroundColor: 'rgba(17, 17, 20, 0.96)' }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div
                      className="text-[11px] font-semibold"
                      style={{ color: selectedVisual.badgeText }}
                    >
                      {selectedSkill.category}
                    </div>
                    <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-white leading-snug">
                      {selectedSkill.name}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectSkill(null)}
                    aria-label="Close skill details"
                    className="p-1.5 rounded-full text-[#A1A1A6] hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2997FF]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="mt-2.5 text-[12px] text-[#A1A1A6] leading-relaxed">
                  {selectedSkill.categoryDescription}
                </p>

                <div className="mt-4 space-y-2.5 pt-3.5 border-t border-white/10 text-[12px]">
                  {selectedSkill.level && (
                    <div>
                      <span className="text-[#86868B]">Highlight: </span>
                      <span className="font-medium text-[#F5F5F7]">
                        {selectedSkill.level}
                      </span>
                    </div>
                  )}

                  {selectedSkill.inProjects.length > 0 && (
                    <div>
                      <span className="text-[#86868B]">Applied in: </span>
                      <span className="font-medium text-[#F5F5F7]">
                        {selectedSkill.inProjects.join(' · ')}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#86868B]">Coordinates</span>
                    <span className="font-mono-code tabular-nums text-[11px] text-[#D2D2D7]">
                      {formatSphericalCoords(
                        selectedSkill.latDeg,
                        selectedSkill.lonDeg
                      )}
                    </span>
                  </div>

                  {connectedNeighbors.length > 0 && (
                    <div className="pt-2">
                      <div className="text-[11px] text-[#86868B] mb-2">
                        Connected nodes
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {connectedNeighbors.map((peer) => (
                          <button
                            key={peer.id}
                            type="button"
                            onClick={() => handleSelectSkill(peer)}
                            className="px-2.5 py-1 rounded-full text-[11px] font-medium text-[#F5F5F7] bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 transition-colors cursor-pointer"
                          >
                            {peer.shortLabel}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectSkill(null)}
                    className="px-4 py-1.5 rounded-full text-[12px] font-medium text-white bg-[#2B4C7E] hover:bg-[#1E3A8A] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Back to Globe
                  </button>
                  <span className="text-[11px] text-[#86868B]">Esc to close</span>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Unified Collapsible Bottom Control Dock (Zero central viewport occlusion) */}
          <div className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-1.5rem)] max-w-[980px] flex flex-col items-center pointer-events-none">
            <button
              type="button"
              onClick={() => setDockExpanded((prev) => !prev)}
              aria-expanded={dockExpanded}
              className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-1 rounded-t-xl border border-b-0 border-white/15 text-[11px] font-medium text-[#A1A1A6] hover:text-white transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2997FF]"
              style={{ backgroundColor: 'rgba(17, 17, 20, 0.94)' }}
            >
              {dockExpanded ? (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span>Hide Controls</span>
                </>
              ) : (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>Show Controls</span>
                </>
              )}
            </button>

            <AnimatePresence initial={false}>
              {dockExpanded && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.18, ease: APPLE_EASE }}
                  className="pointer-events-auto w-full rounded-2xl border border-white/15 shadow-2xl px-3 py-2 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2"
                  style={{ backgroundColor: 'rgba(17, 17, 20, 0.94)' }}
                >
                  {/* Category Filter Controls */}
                  <div
                    role="group"
                    aria-label="Filter globe skills by category"
                    className="flex items-center gap-1 overflow-x-auto pb-0.5 lg:pb-0 no-scrollbar"
                  >
                    {CATEGORY_TABS.map((tab) => {
                      const isActive = activeCategory === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            setActiveCategory(tab.id);
                            if (
                              selectedSkill &&
                              tab.id !== 'All' &&
                              selectedSkill.category !== tab.id
                            ) {
                              setSelectedSkill(null);
                            }
                          }}
                          aria-pressed={isActive}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2997FF] ${
                            isActive
                              ? 'bg-[#2B4C7E] text-white'
                              : 'text-[#A1A1A6] hover:text-white hover:bg-white/[0.08]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Playback & Reset Controls */}
                  <div className="flex items-center justify-end gap-1.5 shrink-0 lg:border-l lg:border-white/10 lg:pl-2.5">
                    {!reducedMotion && !webglUnavailable && (
                      <button
                        type="button"
                        onClick={() => setAutoRotate((prev) => !prev)}
                        aria-label={
                          autoRotate
                            ? 'Pause globe rotation'
                            : 'Resume globe rotation'
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium text-[#F5F5F7] hover:bg-white/[0.1] border border-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2997FF]"
                      >
                        {autoRotate ? (
                          <>
                            <Pause className="w-3 h-3" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3" />
                            <span>Rotate</span>
                          </>
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleResetView}
                      aria-label="Reset globe view"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium text-[#F5F5F7] hover:bg-white/[0.1] border border-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2997FF]"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
