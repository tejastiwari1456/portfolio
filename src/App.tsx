/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useCallback, useState, useEffect } from 'react';
import {
  MotionConfig,
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StackMarquee } from './components/StackMarquee';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ArrowUp } from 'lucide-react';
import {
  APPLE_EASE,
  CursorSpotlight,
  FilmGrainOverlay,
  MOTION_DURATION,
  ScrollBackgroundShift,
  SmoothScrollProvider,
  useSmoothScroll,
} from './components/motion';
import { CustomCursor } from './components/motion/CustomCursor';
import { PageLoadReveal } from './components/motion/PageLoadReveal';
import { hasSeenPreloader } from './utils/preloader';
import { HERO_SCENE_LIMITS } from './utils/heroScene';

const LazyResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({
    default: m.ResumeModal,
  }))
);

export type ThemeMode = 'dark' | 'light';

interface PortfolioShellProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const PortfolioShell: React.FC<PortfolioShellProps> = ({
  theme,
  onToggleTheme,
}) => {
  const prefersReduced = Boolean(useReducedMotion());
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [footerLayout, setFooterLayout] = useState({ height: 0, isFixed: false });
  const handleFooterLayoutChange = useCallback(
    (layout: { height: number; isFixed: boolean }) => {
      setFooterLayout((prev) =>
        prev.height === layout.height && prev.isFixed === layout.isFixed
          ? prev
          : layout
      );
    },
    []
  );
  const [heroRevealed, setHeroRevealed] = useState(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return Boolean(reduced) || hasSeenPreloader(window.sessionStorage);
  });
  const { scrollTo } = useSmoothScroll();

  // Sticky stacking scroll effect: Hero scales down to 0.92, blurs slightly, and shifts up as About slides over it
  const { scrollY } = useScroll();
  const scrollRange = typeof window !== 'undefined' ? Math.max(600, window.innerHeight) : 900;
  const heroScale = useTransform(scrollY, [0, scrollRange], [1, HERO_SCENE_LIMITS.stackMinScale]);
  const heroY = useTransform(scrollY, [0, scrollRange], [0, HERO_SCENE_LIMITS.stackMaxShiftPx]);
  const heroOpacity = useTransform(scrollY, [0, scrollRange], [1, HERO_SCENE_LIMITS.stackMinOpacity]);
  const heroBlur = useTransform(scrollY, [0, scrollRange], ['blur(0px)', `blur(${HERO_SCENE_LIMITS.stackMaxBlurPx}px)`]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const nearFooter =
        footerLayout.isFixed &&
        footerLayout.height > 0 &&
        y >= maxScroll - footerLayout.height * 0.75;
      setShowScrollTop(y > 520 && !nearFooter);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [footerLayout.height, footerLayout.isFixed]);

  const scrollToTop = () => {
    scrollTo(0);
  };

  return (
    <div className="min-h-screen bg-[var(--scroll-bg)] text-[#0A0A0B] dark:text-[#F4F4F5] relative transition-colors duration-300">
      {/* Scroll-linked smooth background interpolation across sections */}
      <ScrollBackgroundShift theme={theme} />

      {/* Once-per-session Split-Curtain Preloader (< 2.2s, click to skip) */}
      <PageLoadReveal onRevealStart={() => setHeroRevealed(true)} />

      {/* Subtle Global 4% SVG Film-Grain Noise Overlay */}
      <FilmGrainOverlay />

      {/* Subtle Global Cursor-Follow Spotlight & Accent Ring */}
      <CursorSpotlight />
      <CustomCursor />

      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[120] px-4 py-2.5 bg-[#C6F432] text-[#0A0A0B] rounded-full shadow-lg font-semibold text-xs focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C6F432] transition-all"
      >
        Skip to main content
      </a>

      {/* Minimal 2px Electric Lime Scroll Hairline */}
      <ScrollProgressBar />

      {/* Top Navigation with Dark/Light Mode Toggle */}
      <Navbar
        theme={theme}
        onToggleTheme={onToggleTheme}
        onOpenResume={() => setIsResumeModalOpen(true)}
      />

      {/* Continuous Scroll-Storytelling Main Content (slides up to reveal Footer underneath) */}
      <main
        id="main-content"
        className="relative z-10 bg-[var(--scroll-bg)] shadow-[0_28px_72px_-18px_rgba(0,0,0,0.32)] dark:shadow-[0_32px_88px_-16px_rgba(0,0,0,0.92)]"
        style={
          footerLayout.isFixed && footerLayout.height > 0
            ? { marginBottom: `${footerLayout.height}px` }
            : undefined
        }
      >
        {/* Chapter 0: Sticky Pinned Hero (scales down & blurs as About slides over) */}
        <div
          data-testid="hero-sticky-container"
          className={`${prefersReduced ? 'relative' : 'sticky top-0'} z-0`}
        >
          <motion.div
            data-testid="hero-stack-transform"
            style={
              prefersReduced
                ? undefined
                : {
                    scale: heroScale,
                    y: heroY,
                    opacity: heroOpacity,
                    filter: heroBlur,
                    transformOrigin: 'center top',
                  }
            }
          >
            <Hero revealActive={heroRevealed} />
          </motion.div>
        </div>

        {/* Elevated Foreground Sheet sliding smoothly over the Hero */}
        <div
          data-testid="scroll-bg-sheet"
          className="relative z-10 bg-[var(--scroll-bg)] shadow-[0_-24px_60px_-20px_rgba(0,0,0,0.28)] dark:shadow-[0_-28px_72px_-16px_rgba(0,0,0,0.88)]"
        >
          {/* Huge Outlined Engineering Stack Marquee (reverses on scroll direction change) */}
          <StackMarquee />

          {/* Chapter 1: About & Engineering Philosophy */}
          <About />

          {/* Chapter 2: Technical Arsenal & Interactive 3D Galaxy */}
          <Skills />

          {/* Chapter 4: Featured Product Showcases & Interactive Builds */}
          <Projects />

          {/* Chapter 5: Achievements & Verified Credentials */}
          <Achievements />

          {/* Chapter 6: Academic Chronology */}
          <Education />

          {/* Chapter 7: Closing Invitation & Contact (Grand Finale) */}
          <Contact onOpenResume={() => setIsResumeModalOpen(true)} />
        </div>
      </main>

      {/* Reveal-Footer fixed beneath <main> so Contact slides away to unveil it */}
      <Footer onRevealLayoutChange={handleFooterLayoutChange} />

      {/* Interactive Resume Modal */}
      {isResumeModalOpen && (
        <Suspense fallback={null}>
          <LazyResumeModal
            isOpen={isResumeModalOpen}
            onClose={() => setIsResumeModalOpen(false)}
          />
        </Suspense>
      )}

      {/* Subtle Floating Back-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 8 }}
            transition={{ duration: MOTION_DURATION.micro, ease: APPLE_EASE }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 w-11 h-11 flex items-center justify-center bg-[#0A0A0B] dark:bg-[#18181C] hover:bg-[#C6F432] text-[#F4F4F5] hover:text-[#0A0A0B] border border-black/15 dark:border-white/15 shadow-lg rounded-full backdrop-blur-md transition-colors hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432] cursor-pointer"
            aria-label="Scroll back to top"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      const saved = localStorage.getItem('portfolio_theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio_theme', theme);
    } catch {
      // ignore storage failure
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <PortfolioShell theme={theme} onToggleTheme={toggleTheme} />
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
