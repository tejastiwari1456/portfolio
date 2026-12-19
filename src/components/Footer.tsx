import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Code2, Terminal } from 'lucide-react';
import { MagneticButton, useSmoothScroll } from './motion';
import {
  canUseFixedRevealFooter,
  computeFooterRevealProgress,
  formatIstClock,
} from '../utils/contactFinale';

const FOOTER_NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export interface FooterProps {
  /** Reports measured height & fixed-reveal eligibility to App shell for the bottom spacer. */
  onRevealLayoutChange?: (layout: { height: number; isFixed: boolean }) => void;
}

export const Footer: React.FC<FooterProps> = ({ onRevealLayoutChange }) => {
  const currentYear = new Date().getFullYear();
  const { personal } = PORTFOLIO_DATA;
  const prefersReduced = Boolean(useReducedMotion());
  const { scrollTo } = useSmoothScroll();

  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLAnchorElement>(null);

  const [istTime, setIstTime] = useState(() => formatIstClock(new Date()));
  const [isFixedReveal, setIsFixedReveal] = useState(false);
  const [isVisibleBehind, setIsVisibleBehind] = useState(true);

  // Live IST clock updating once per second
  useEffect(() => {
    const tick = () => setIstTime(formatIstClock(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Measure footer height to drive safe fixed reveal-footer geometry
  useEffect(() => {
    const el = footerRef.current;
    if (!el || typeof window === 'undefined') return;

    const measure = () => {
      const height = Math.ceil(el.getBoundingClientRect().height);
      const fixed = canUseFixedRevealFooter(
        height,
        window.innerHeight,
        prefersReduced
      );
      setIsFixedReveal(fixed);
      onRevealLayoutChange?.({ height, isFixed: fixed });
    };

    measure();

    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    window.addEventListener('resize', measure, { passive: true });
    document.fonts?.ready?.then(measure);

    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [prefersReduced, onRevealLayoutChange]);

  // Drive wordmark vertical rise & visibility cleanly on rAF scroll (zero React re-renders per frame)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = footerRef.current;
      const wordmark = wordmarkRef.current;
      if (!el) return;

      const footerHeight = Math.ceil(el.getBoundingClientRect().height);
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

      // Keep fixed footer hidden while near the top so it never shows behind the Hero
      if (isFixedReveal) {
        const shouldShow = scrollY >= Math.max(120, maxScroll - footerHeight - window.innerHeight);
        setIsVisibleBehind((prev) => (prev === shouldShow ? prev : shouldShow));
      } else {
        setIsVisibleBehind(true);
      }

      if (!wordmark) return;
      if (prefersReduced) {
        wordmark.style.transform = 'translate3d(0, 0px, 0)';
        wordmark.style.opacity = '1';
        wordmark.dataset.revealProgress = '1';
        return;
      }

      const progress = computeFooterRevealProgress(scrollY, maxScroll, footerHeight);
      const translateY = (1 - progress) * 56;
      const opacity = 0.3 + progress * 0.7;

      wordmark.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      wordmark.style.opacity = opacity.toFixed(3);
      wordmark.dataset.revealProgress = progress.toFixed(3);
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    ro?.observe(document.body);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [isFixedReveal, prefersReduced]);

  const handleBackToTop = () => {
    scrollTo(0);
  };

  const socials = [
    { name: 'GitHub', href: personal.githubUrl, icon: Github },
    { name: 'LinkedIn', href: personal.linkedinUrl, icon: Linkedin },
    { name: 'LeetCode', href: personal.leetcodeUrl, icon: Code2 },
    { name: 'HackerRank', href: personal.hackerrankUrl, icon: Terminal },
  ];

  return (
    <footer
      ref={footerRef}
      data-testid="reveal-footer"
      data-reveal-mode={isFixedReveal ? 'fixed' : 'static'}
      className={`${
        isFixedReveal
          ? `fixed bottom-0 inset-x-0 z-0 ${
              isVisibleBehind
                ? 'visible pointer-events-auto'
                : 'invisible pointer-events-none'
            }`
          : 'relative z-10'
      } bg-[#EAEAE6] dark:bg-[#070708] text-[#0A0A0B] dark:text-[#F4F4F5] pt-14 sm:pt-16 pb-7 sm:pb-9 overflow-x-clip`}
    >
      {/* Subtle bottom-center ambient lime glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(ellipse_65%_85%_at_50%_100%,rgba(198,244,50,0.14)_0%,transparent_72%)] dark:bg-[radial-gradient(ellipse_65%_85%_at_50%_100%,rgba(198,244,50,0.11)_0%,transparent_72%)]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Top Utility Row: IST Live Clock, Nav, Socials & Lenis Back to Top */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-10 sm:pb-12 border-b border-black/[0.1] dark:border-white/[0.1] items-start">
          {/* Local Time in IST + Direct Email */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <span
                className="relative flex h-2 w-2 shrink-0"
                aria-hidden="true"
              >
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3D5A00]/60 dark:bg-[#C6F432]/70 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3D5A00] dark:bg-[#C6F432]" />
              </span>
              <span className="font-mono-code text-[11px] uppercase tracking-[0.08em] text-[#0A0A0B]/60 dark:text-[#F4F4F5]/60">
                Kanpur, IN · Local Time
              </span>
            </div>

            <p
              data-testid="footer-ist-clock"
              aria-live="off"
              className="font-mono-code text-xl sm:text-2xl font-semibold tabular-nums tracking-[-0.02em] text-[#0A0A0B] dark:text-[#F4F4F5]"
            >
              {istTime}
            </p>

            <a
              href={`mailto:${personal.contactEmail}`}
              className="link-underline-sweep inline-flex items-center gap-1.5 font-mono-code text-[12px] font-medium text-[#3D5A00] dark:text-[#C6F432]"
            >
              <span>{personal.contactEmail}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="font-mono-code text-[11px] uppercase tracking-wider font-semibold text-[#0A0A0B]/55 dark:text-[#F4F4F5]/55 mb-3">
              Navigation
            </p>
            <nav
              aria-label="Footer Navigation"
              className="grid grid-cols-2 gap-x-6 gap-y-2 text-[13.5px] font-medium text-[#0A0A0B]/80 dark:text-[#F4F4F5]/80"
            >
              {FOOTER_NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="link-underline-sweep hover:text-[#3D5A00] dark:hover:text-[#C6F432] transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Socials */}
          <div className="md:col-span-3">
            <p className="font-mono-code text-[11px] uppercase tracking-wider font-semibold text-[#0A0A0B]/55 dark:text-[#F4F4F5]/55 mb-3">
              Socials
            </p>
            <div className="grid grid-cols-2 gap-x-5 gap-y-2">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline-sweep inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0A0A0B]/80 dark:text-[#F4F4F5]/80 hover:text-[#3D5A00] dark:hover:text-[#C6F432] transition-colors w-fit"
                  >
                    <Icon className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Lenis Smooth Back to Top */}
          <div className="md:col-span-2 flex md:justify-end">
            <MagneticButton strength={0.2}>
              <button
                type="button"
                onClick={handleBackToTop}
                data-testid="footer-back-to-top"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[#141418] hover:bg-[#C6F432] text-[#0A0A0B] dark:text-[#F4F4F5] hover:text-[#0A0A0B] border border-black/[0.12] dark:border-white/[0.14] hover:border-[#C6F432] font-mono-code text-[12px] font-semibold transition-all cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                aria-label="Scroll back to top of page"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </MagneticButton>
          </div>
        </div>

        {/* Full-Width Giant Rising Wordmark */}
        <div className="pt-7 sm:pt-9 pb-4 overflow-hidden">
          <a
            ref={wordmarkRef}
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleBackToTop();
            }}
            data-testid="footer-wordmark"
            data-reveal-progress={prefersReduced ? '1' : '0'}
            style={{
              transform: prefersReduced
                ? 'translate3d(0, 0px, 0)'
                : 'translate3d(0, 56px, 0)',
              opacity: prefersReduced ? 1 : 0.3,
            }}
            className="block w-full text-center font-display font-bold tracking-[-0.048em] leading-[0.84] whitespace-nowrap select-none text-[clamp(44px,13.6vw,216px)] text-[#0A0A0B] dark:text-[#F4F4F5] hover:text-[#3D5A00] dark:hover:text-[#F4F4F5] transition-colors will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432] rounded-lg"
          >
            {personal.name}
            <span className="text-[#3D5A00] dark:text-[#C6F432]">.</span>
          </a>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#0A0A0B]/60 dark:text-[#F4F4F5]/60">
          <p>
            &copy; {currentYear} {personal.name}. All rights reserved.
          </p>
          <p className="font-mono-code text-[11px]">
            B.Tech CSE (AI &amp; ML) · PSIT Kanpur
          </p>
        </div>
      </div>
    </footer>
  );
};
