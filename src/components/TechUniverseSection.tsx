import React, { useMemo, useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, X, ListFilter } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  GlobeCategoryId,
  GlobeSkillNode,
  buildGlobeSkillNodes,
  buildSphericalMeshConnections,
  filterGlobeNodesByCategory,
  formatSphericalCoords,
  getConnectedSkillNeighbors,
} from '../utils/techGlobeLogic';
import {
  TechGlobeCanvas,
  type HoveredSkillPayload,
} from './globe/TechGlobeCanvas';
import { TechGlobeFallback } from './globe/TechGlobeFallback';
import { APPLE_EASE } from './motion/MotionWrappers';

interface GlobeErrorBoundaryProps {
  onError: () => void;
  fallback: React.ReactNode;
  children: React.ReactNode;
}

class GlobeErrorBoundary extends React.Component<
  GlobeErrorBoundaryProps,
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function readDocumentTheme(): 'dark' | 'light' {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

interface TechUniverseSectionProps {
  syncedCategory?: GlobeCategoryId;
}

export const TechUniverseSection: React.FC<TechUniverseSectionProps> = ({
  syncedCategory,
}) => {
  const globeNodes = useMemo(
    () => buildGlobeSkillNodes(PORTFOLIO_DATA.skillCategories, 2.42),
    []
  );
  const meshEdges = useMemo(
    () => buildSphericalMeshConnections(globeNodes, 3),
    [globeNodes]
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(readDocumentTheme);
  const [globeInView, setGlobeInView] = useState(false);
  const [activeCategory, setActiveCategory] = useState<GlobeCategoryId>(
    syncedCategory ?? 'All'
  );
  const [selectedSkill, setSelectedSkill] = useState<GlobeSkillNode | null>(
    null
  );
  const [hoveredSkill, setHoveredSkill] = useState<HoveredSkillPayload | null>(
    null
  );
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Live theme observer on <html> class so canvas recolors without remounting
  useEffect(() => {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') {
      return;
    }
    const root = document.documentElement;
    const syncTheme = () => setTheme(readDocumentTheme());
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (globeInView) return;
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setGlobeInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setGlobeInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '280px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [globeInView]);

  useEffect(() => {
    if (syncedCategory) {
      setActiveCategory(syncedCategory);
      setSelectedSkill((prev) =>
        prev && syncedCategory !== 'All' && prev.category !== syncedCategory
          ? null
          : prev
      );
    }
  }, [syncedCategory]);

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

  return (
    <div
      ref={stageRef}
      data-testid="tech-universe-stage"
      data-selected-skill={selectedSkill ? selectedSkill.id : ''}
      data-active-category={activeCategory}
      data-theme={theme}
      className="relative w-full py-[80px] transition-colors duration-300 bg-transparent dark:bg-[#0A0A0B] dark:bg-[radial-gradient(ellipse_66%_52%_at_50%_50%,rgba(198,244,50,0.06)_0%,rgba(198,244,50,0.015)_48%,transparent_76%)]"
    >
      <div className="relative w-full h-[580px] sm:h-[660px] lg:h-[720px] overflow-hidden text-[#111111] dark:text-[#F4F4F5]">
        {/* Theme-aware Top Linear-Gradient Fade using page CSS variable --bg */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 sm:h-36 z-10 bg-[linear-gradient(to_bottom,var(--bg),transparent)]"
        />

        {/* Theme-aware Bottom Linear-Gradient Fade using page CSS variable --bg (matching #projects in dark mode) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36 z-10 bg-[linear-gradient(to_top,var(--bg),transparent)] dark:bg-[linear-gradient(to_top,#0D0D10,transparent)]"
        />

        {/* 3D WebGL Sphere OR Accessible 2D Fallback */}
        {webglUnavailable ? (
          <TechGlobeFallback
            nodes={globeNodes}
            activeCategory={activeCategory}
            selectedSkillId={selectedSkill?.id ?? null}
            onSelectSkill={handleSelectSkill}
          />
        ) : globeInView ? (
          <GlobeErrorBoundary
            onError={handleWebGLUnavailable}
            fallback={
              <TechGlobeFallback
                nodes={globeNodes}
                activeCategory={activeCategory}
                selectedSkillId={selectedSkill?.id ?? null}
                onSelectSkill={handleSelectSkill}
              />
            }
          >
            <TechGlobeCanvas
              nodes={globeNodes}
              edges={meshEdges}
              activeCategory={activeCategory}
              selectedSkillId={selectedSkill?.id ?? null}
              autoRotate={autoRotate}
              reducedMotion={reducedMotion}
              resetTrigger={resetTrigger}
              theme={theme}
              onHoverSkill={setHoveredSkill}
              onSelectSkill={handleSelectSkill}
              onDraggingChange={setIsDragging}
              onWebGLUnavailable={handleWebGLUnavailable}
            />
          </GlobeErrorBoundary>
        ) : (
          <div
            aria-hidden="true"
            className="w-full h-full flex items-center justify-center font-mono-code text-xs text-[#111111]/50 dark:text-[#F4F4F5]/50"
          >
            Interactive 3D Skill Sphere
          </div>
        )}

        {/* Container-Aligned HUD Layer */}
        <div className="pointer-events-none absolute inset-0 z-20 max-w-[1200px] mx-auto px-6 sm:px-8">
          {/* Top-Left Orientation Pill */}
          <div className="absolute top-5 sm:top-6 left-6 sm:left-8 flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-black/10 dark:border-white/12 bg-white/80 dark:bg-[#0A0A0B]/85 text-[12px] text-[#111111]/85 dark:text-[#F4F4F5]/85 backdrop-blur-md transition-colors duration-300 shadow-[0_4px_14px_rgba(0,0,0,0.05)] dark:shadow-none">
            <span className="font-semibold text-[#111111] dark:text-[#F4F4F5]">
              {activeCategory === 'All' ? 'All Disciplines' : activeCategory}
            </span>
            <span aria-hidden="true" className="text-black/25 dark:text-white/25 hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline font-mono-code text-[11px] font-medium text-[#4A6A00] dark:text-[#C6F432]">
              {isDragging
                ? 'Manual orbit'
                : selectedSkill
                  ? `Focused on ${selectedSkill.name}`
                  : reducedMotion
                    ? 'Reduced motion'
                    : autoRotate
                      ? `${filteredNodes.length}/${globeNodes.length} active`
                      : 'Paused'}
            </span>
          </div>

          {/* Top-Right Always-Visible Pause/Reset Icon Pair + Skill Index */}
          <div className="pointer-events-auto absolute top-5 sm:top-6 right-6 sm:right-8 flex items-center gap-2">
            {!reducedMotion && !webglUnavailable && (
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                aria-label={
                  autoRotate ? 'Pause globe rotation' : 'Resume globe rotation'
                }
                title={autoRotate ? 'Pause rotation' : 'Resume rotation'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 dark:border-white/15 bg-white/85 dark:bg-[#121215]/90 text-[#111111] dark:text-[#F4F4F5] hover:border-[#4A6A00]/60 dark:hover:border-[#C6F432]/60 hover:bg-[#C6F432] dark:hover:bg-[#C6F432] hover:text-[#0A0A0B] dark:hover:text-[#0A0A0B] backdrop-blur-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
              >
                {autoRotate ? (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset globe view"
              title="Reset view"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 dark:border-white/15 bg-white/85 dark:bg-[#121215]/90 text-[#111111] dark:text-[#F4F4F5] hover:border-[#4A6A00]/60 dark:hover:border-[#C6F432]/60 hover:bg-[#C6F432] dark:hover:bg-[#C6F432] hover:text-[#0A0A0B] dark:hover:text-[#0A0A0B] backdrop-blur-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIndexOpen((prev) => !prev)}
              aria-expanded={indexOpen}
              aria-label="Skill Index — Browse all skills on globe"
              className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full text-[12px] font-medium border border-black/10 dark:border-white/15 bg-white/85 dark:bg-[#121215]/90 text-[#111111] dark:text-[#F4F4F5] hover:border-[#4A6A00]/60 dark:hover:border-[#C6F432]/60 backdrop-blur-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
            >
              <ListFilter className="w-3.5 h-3.5 text-[#4A6A00] dark:text-[#C6F432]" />
              <span className="hidden sm:inline">Index</span>
            </button>
          </div>

          {/* Skill Directory Drawer */}
          <AnimatePresence>
            {indexOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: APPLE_EASE }}
                role="region"
                aria-label="Globe Skill Directory"
                className="pointer-events-auto absolute top-20 right-6 sm:right-8 z-30 w-[calc(100%-3rem)] max-w-xs max-h-[340px] overflow-y-auto rounded-2xl border border-black/10 dark:border-white/15 bg-white/95 dark:bg-[#121215]/95 backdrop-blur-md shadow-2xl p-4"
              >
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-black/10 dark:border-white/10">
                  <span className="font-mono-code text-[12px] font-semibold text-[#111111] dark:text-[#F4F4F5] tabular-nums">
                    Locate Technology ({filteredNodes.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setIndexOpen(false)}
                    aria-label="Close skill index"
                    className="p-1 rounded-full text-[#111111]/65 dark:text-[#F4F4F5]/70 hover:text-[#111111] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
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
                            ? 'bg-[#C6F432] text-[#0A0A0B] font-semibold border-[#4A6A00]/40 dark:border-[#C6F432]'
                            : 'bg-black/[0.03] dark:bg-white/[0.04] text-[#111111] dark:text-[#F4F4F5] border-black/10 dark:border-white/10 hover:border-[#4A6A00]/60 dark:hover:border-[#C6F432]/50'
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

          {/* Skill Detail Panel */}
          <AnimatePresence>
            {selectedSkill && (
              <motion.aside
                key={selectedSkill.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.24, ease: APPLE_EASE }}
                aria-label={`${selectedSkill.name} details`}
                data-testid="globe-skill-detail-panel"
                className="pointer-events-auto absolute top-20 left-6 right-6 sm:right-auto sm:left-8 sm:w-[348px] z-30 rounded-2xl border border-black/10 dark:border-white/15 bg-white/95 dark:bg-[#121215]/95 backdrop-blur-md shadow-2xl p-5 text-[#111111] dark:text-[#F4F4F5]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-mono-code text-[11px] font-semibold text-[#4A6A00] dark:text-[#C6F432] uppercase">
                      {selectedSkill.category}
                    </div>
                    <h3 className="font-display mt-1 text-xl font-bold tracking-[-0.02em] text-[#111111] dark:text-white leading-snug">
                      {selectedSkill.name}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectSkill(null)}
                    aria-label="Close skill details"
                    className="p-1.5 rounded-full text-[#111111]/65 dark:text-[#F4F4F5]/70 hover:text-[#111111] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="mt-2.5 text-[12px] text-[#111111]/75 dark:text-[#F4F4F5]/75 leading-relaxed">
                  {selectedSkill.categoryDescription}
                </p>

                <div className="mt-4 space-y-2.5 pt-3.5 border-t border-black/10 dark:border-white/10 text-[12px]">
                  {selectedSkill.level && (
                    <div>
                      <span className="text-[#111111]/60 dark:text-[#F4F4F5]/60">Focus: </span>
                      <span className="font-medium text-[#111111] dark:text-[#F4F4F5]">
                        {selectedSkill.level}
                      </span>
                    </div>
                  )}

                  {selectedSkill.inProjects.length > 0 && (
                    <div>
                      <span className="text-[#111111]/60 dark:text-[#F4F4F5]/60">Applied in: </span>
                      <span className="font-medium text-[#111111] dark:text-[#F4F4F5]">
                        {selectedSkill.inProjects.join(' · ')}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#111111]/60 dark:text-[#F4F4F5]/60">Coordinates</span>
                    <span className="font-mono-code tabular-nums text-[11px] text-[#111111]/85 dark:text-[#F4F4F5]/85">
                      {formatSphericalCoords(
                        selectedSkill.latDeg,
                        selectedSkill.lonDeg
                      )}
                    </span>
                  </div>

                  {connectedNeighbors.length > 0 && (
                    <div className="pt-2">
                      <div className="text-[11px] text-[#111111]/60 dark:text-[#F4F4F5]/60 mb-2">
                        Connected nodes
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {connectedNeighbors.map((peer) => (
                          <button
                            key={peer.id}
                            type="button"
                            onClick={() => handleSelectSkill(peer)}
                            className="px-2.5 py-1 rounded-full text-[11px] font-medium text-[#111111] dark:text-[#F4F4F5] bg-black/[0.04] dark:bg-white/[0.06] hover:bg-[#C6F432] dark:hover:bg-[#C6F432] hover:text-[#0A0A0B] dark:hover:text-[#0A0A0B] border border-black/10 dark:border-white/10 transition-colors cursor-pointer"
                          >
                            {peer.shortLabel}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3.5 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectSkill(null)}
                    className="px-4 py-1.5 rounded-full text-[12px] font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Back to Globe
                  </button>
                  <span className="font-mono-code text-[11px] text-[#111111]/55 dark:text-[#F4F4F5]/55">
                    Esc to close
                  </span>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>

        {/* Hover Tooltip */}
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
                className="pointer-events-none absolute z-30 px-3.5 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white/95 dark:bg-[#121215]/95 backdrop-blur-md shadow-xl max-w-[250px]"
                style={{
                  left: `clamp(16px, ${Math.round(hoveredSkill.screenX - 88)}px, calc(100% - 262px))`,
                  top: `clamp(72px, ${Math.round(hoveredSkill.screenY - 102)}px, calc(100% - 140px))`,
                }}
              >
                <div className="text-[13px] font-semibold text-[#111111] dark:text-[#F4F4F5] truncate">
                  {hoveredSkill.node.name}
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#111111]/70 dark:text-[#F4F4F5]/75">
                  <span>{hoveredSkill.node.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#4A6A00] dark:text-[#C6F432] font-medium">
                    Inspect
                  </span>
                </div>
              </motion.div>
            )}
        </AnimatePresence>
      </div>
    </div>
  );
};
