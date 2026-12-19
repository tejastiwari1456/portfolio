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
 * Slow, compositor-only infinite horizontal marquee directly below the Hero
 * showcasing Tejas Tiwari's engineering stack in large outlined display type.
 */
export const StackMarquee: React.FC = () => {
  return (
    <section
      aria-label="Core technology stack marquee"
      data-testid="stack-marquee"
      className="relative w-full border-y border-black/10 dark:border-white/10 bg-[#EFEFED]/75 dark:bg-[#0D0D0F] py-5 sm:py-7 select-none transition-colors duration-300"
    >
      <Marquee speedSeconds={48} pauseOnHover edgeFade>
        {STACK_MARQUEE_ITEMS.map((item) => (
          <div
            key={item}
            className="flex items-center gap-7 sm:gap-11 shrink-0"
          >
            <span className="marquee-outline-text font-display text-[30px] sm:text-[44px] lg:text-[54px] font-bold uppercase tracking-[-0.03em] leading-none whitespace-nowrap">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#3D5A00]/45 dark:bg-[#C6F432]/55 shrink-0"
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
};
