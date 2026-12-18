import React from 'react';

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
      className="marquee-pause-on-hover relative w-full overflow-hidden border-y border-black/10 dark:border-white/10 bg-[#EFEFED]/75 dark:bg-[#0D0D0F] py-5 sm:py-7 select-none transition-colors duration-300"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
      }}
    >
      <div className="animate-hero-marquee flex w-max items-center">
        {/* Primary track */}
        <ul className="flex shrink-0 items-center gap-7 sm:gap-11 pr-7 sm:pr-11">
          {STACK_MARQUEE_ITEMS.map((item) => (
            <li
              key={`primary-${item}`}
              className="flex items-center gap-7 sm:gap-11 shrink-0"
            >
              <span className="marquee-outline-text font-display text-[30px] sm:text-[44px] lg:text-[54px] font-bold uppercase tracking-[-0.03em] leading-none whitespace-nowrap">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#3D5A00]/45 dark:bg-[#C6F432]/55 shrink-0"
              />
            </li>
          ))}
        </ul>

        {/* Seamless duplicate track for zero-seam infinite scroll */}
        <ul
          aria-hidden="true"
          className="flex shrink-0 items-center gap-7 sm:gap-11 pr-7 sm:pr-11"
        >
          {STACK_MARQUEE_ITEMS.map((item) => (
            <li
              key={`clone-${item}`}
              className="flex items-center gap-7 sm:gap-11 shrink-0"
            >
              <span className="marquee-outline-text font-display text-[30px] sm:text-[44px] lg:text-[54px] font-bold uppercase tracking-[-0.03em] leading-none whitespace-nowrap">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#3D5A00]/45 dark:bg-[#C6F432]/55 shrink-0"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
