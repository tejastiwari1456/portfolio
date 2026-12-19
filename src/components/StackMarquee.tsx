import React from 'react';
import { Marquee } from './motion/Marquee';

const STACK_MARQUEE_ITEMS = [
  'React.js',
  'TypeScript',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'Java',
  'Gemini AI',
  'OpenAI API',
  'Supabase',
  'Tailwind CSS',
  'JWT & RBAC',
  'Cloudflare',
] as const;

/**
 * Huge outlined infinite horizontal marquee directly below the Hero
 * showcasing Tejas Tiwari's engineering stack. Reverses direction seamlessly
 * whenever scroll direction changes.
 */
export const StackMarquee: React.FC = () => {
  return (
    <section
      aria-label="Core technology stack marquee"
      data-testid="stack-marquee"
      className="relative w-full border-y border-black/10 dark:border-white/10 bg-[#EFEFED] dark:bg-[#0D0D10] py-7 sm:py-10 select-none transition-colors duration-300"
    >
      <Marquee
        speedSeconds={42}
        reverseOnScroll
        pauseOnHover
        edgeFade
        gapClassName="gap-8 sm:gap-14 pr-8 sm:pr-14"
      >
        {STACK_MARQUEE_ITEMS.map((item) => (
          <div
            key={item}
            className="flex items-center gap-8 sm:gap-14 shrink-0"
          >
            <span className="marquee-outline-text font-display text-[48px] sm:text-[72px] lg:text-[96px] xl:text-[112px] font-bold uppercase tracking-[-0.035em] leading-[0.95] whitespace-nowrap">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#3D5A00]/55 dark:bg-[#C6F432]/70 shrink-0"
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
};
