import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { resolveActiveSection } from '../utils/portfolioUtils';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { APPLE_EASE } from './motion/MotionWrappers';
import { Magnetic } from './motion/Magnetic';
import type { ThemeMode } from '../App';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

const DESKTOP_NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Achievements', href: '#achievements', id: 'achievements' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

const MOBILE_NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: '3D Universe', href: '#tech-universe' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenResume,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const trackedIds = [
      'hero',
      'about',
      'skills',
      'tech-universe',
      'projects',
      'achievements',
      'education',
      'contact',
    ];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const bounds = trackedIds
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          return { id, top: el.offsetTop, height: el.offsetHeight };
        })
        .filter(
          (item): item is { id: string; top: number; height: number } =>
            item !== null
        );

      const resolved = resolveActiveSection(bounds, window.scrollY, 140);
      if (resolved === 'tech-universe') {
        setActiveSection('skills');
      } else if (resolved === 'education') {
        setActiveSection('achievements');
      } else {
        setActiveSection(resolved);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      data-scrolled={isScrolled ? 'true' : 'false'}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F7F7F5]/82 dark:bg-[#0A0A0B]/80 backdrop-blur-xl border-b border-black/[0.08] dark:border-white/[0.09] shadow-[0_8px_30px_-14px_rgba(0,0,0,0.22)]'
          : 'bg-[#F7F7F5]/55 dark:bg-[#0A0A0B]/55 backdrop-blur-md border-b border-black/[0.03] dark:border-white/[0.04]'
      }`}
    >
      <div
        className={`max-w-[1200px] mx-auto px-6 sm:px-8 flex items-center justify-between gap-6 transition-all duration-300 ${
          isScrolled ? 'h-14' : 'h-20'
        }`}
      >
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#hero"
          className={`font-display font-bold tracking-[-0.03em] text-[#0A0A0B] dark:text-[#F4F4F5] hover:text-[#3D5A00] dark:hover:text-[#C6F432] transition-all duration-300 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432] rounded ${
            isScrolled ? 'text-[16px]' : 'text-[18px]'
          }`}
          aria-label="Tejas Tiwari - Home"
        >
          {PORTFOLIO_DATA.personal.name}
          <span className="text-[#3D5A00] dark:text-[#C6F432]">.</span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8 text-[14px] font-medium text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75"
        >
          {DESKTOP_NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`group relative py-1 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432] rounded ${
                  isActive
                    ? 'text-[#3D5A00] dark:text-[#C6F432] font-semibold'
                    : 'hover:text-[#0A0A0B] dark:hover:text-[#F4F4F5]'
                }`}
              >
                <span className="relative block overflow-hidden leading-[1.3]">
                  <span
                    data-testid="nav-link-label-primary"
                    className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                  >
                    {link.label}
                  </span>
                  <span
                    aria-hidden="true"
                    data-testid="nav-link-label-swap"
                    className="pointer-events-none absolute inset-x-0 top-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 text-[#3D5A00] dark:text-[#C6F432]"
                  >
                    {link.label}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  data-testid="nav-link-underline"
                  className="pointer-events-none absolute left-0 right-0 -bottom-[2px] h-[2px] origin-left scale-x-0 bg-[#3D5A00] dark:bg-[#C6F432] rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
                {isActive && (
                  <motion.span
                    layoutId="brand-nav-indicator"
                    transition={{ duration: 0.28, ease: APPLE_EASE }}
                    className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#0A0A0B] dark:bg-[#C6F432] rounded-full transition-opacity duration-200 group-hover:opacity-0"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Switcher + Primary Resume CTA */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            data-testid="theme-toggle-button"
            className={`flex items-center justify-center rounded-full border border-black/10 dark:border-white/15 bg-white/80 dark:bg-[#121215]/80 text-[#0A0A0B] dark:text-[#F4F4F5] hover:border-black/25 dark:hover:border-[#C6F432]/60 hover:text-[#3D5A00] dark:hover:text-[#C6F432] transition-all duration-300 cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432] ${
              isScrolled ? 'w-9 h-9' : 'w-10 h-10'
            }`}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <Magnetic radius={80} strength={0.35}>
            <button
              type="button"
              onClick={onOpenResume}
              data-testid="nav-resume-btn"
              className={`font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] rounded-full transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C6F432] ${
                isScrolled
                  ? 'px-4 py-1.5 text-[12px]'
                  : 'px-5 py-2 text-[13px]'
              }`}
              aria-label="View Resume"
            >
              Resume
            </button>
          </Magnetic>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="w-10 h-10 flex items-center justify-center rounded-full border border-black/10 dark:border-white/15 bg-white/80 dark:bg-[#121215]/80 text-[#0A0A0B] dark:text-[#F4F4F5] cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="w-10 h-10 -mr-1.5 flex items-center justify-center text-[#0A0A0B] dark:text-[#F4F4F5] rounded-full hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432] cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: APPLE_EASE }}
            className="md:hidden bg-[#F7F7F5]/95 dark:bg-[#0A0A0B]/95 backdrop-blur-xl border-b border-black/10 dark:border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-5">
              <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
                {MOBILE_NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 text-lg font-medium tracking-[-0.02em] text-[#0A0A0B] dark:text-[#F4F4F5] hover:text-[#3D5A00] dark:hover:text-[#C6F432] border-b border-black/[0.06] dark:border-white/[0.08] last:border-b-0 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full py-3 px-5 text-sm font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] rounded-full transition-colors cursor-pointer"
                >
                  View Resume
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
