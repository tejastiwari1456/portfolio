import React from 'react';
import {
  GlobeCategoryId,
  GlobeSkillNode,
  filterGlobeNodesByCategory,
} from '../../utils/techGlobeLogic';
import { Globe } from 'lucide-react';

interface TechGlobeFallbackProps {
  nodes: GlobeSkillNode[];
  activeCategory: GlobeCategoryId;
  selectedSkillId: string | null;
  onSelectSkill: (node: GlobeSkillNode) => void;
}

/**
 * Graceful interactive orbital-constellation fallback displayed when WebGL
 * is unavailable or a graphics context cannot be created.
 */
export const TechGlobeFallback: React.FC<TechGlobeFallbackProps> = ({
  nodes,
  activeCategory,
  selectedSkillId,
  onSelectSkill,
}) => {
  const visibleNodes = filterGlobeNodesByCategory(nodes, activeCategory);

  return (
    <div
      data-testid="tech-globe-fallback"
      className="w-full h-full flex flex-col items-center justify-center p-6 sm:p-10 text-center relative overflow-y-auto"
    >
      {/* Subtle 2D celestial orbital rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25"
      >
        <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-[#1A1A1A]/20 dark:border-[#C6F432]/45" />
        <div className="absolute w-52 h-52 sm:w-68 sm:h-68 rounded-full border border-dashed border-[#4A6A00]/35 dark:border-[#C6F432]/35" />
      </div>

      <div className="relative z-10 max-w-3xl w-full">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#4A6A00] dark:text-[#C6F432] mb-3">
          <Globe className="w-4 h-4" />
          <span>2D Interactive Orbital Map (WebGL Fallback)</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-2">
          {visibleNodes.map((node) => {
            const isSelected = node.id === selectedSkillId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => onSelectSkill(node)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A6A00] dark:focus-visible:ring-[#C6F432] ${
                  isSelected
                    ? 'bg-[#C6F432] text-[#111111] border-[#4A6A00] shadow-[0_0_0_4px_rgba(198,244,50,0.35)] dark:bg-[#C6F432]/20 dark:text-white dark:border-[#C6F432] dark:shadow-sm'
                    : 'bg-white/90 text-[#1A1A1A] border-black/12 shadow-[0_6px_18px_rgba(0,0,0,0.08)] hover:border-[#4A6A00]/55 hover:text-[#111111] dark:bg-[#121215]/90 dark:text-[#F4F4F5] dark:border-white/12 dark:shadow-none dark:hover:border-[#C6F432]/65 dark:hover:text-white'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block w-2 h-2 rounded-full mr-2 align-middle ${
                    isSelected
                      ? 'bg-[#111111] dark:bg-[#C6F432]'
                      : 'bg-[#C6F432] ring-1 ring-[#4A6A00] dark:ring-0'
                  }`}
                />
                {node.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
