import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { resolveActiveSection } from '../utils/portfolioUtils';
import { Menu, X } from 'lucide-react';
import { APPLE_EASE } from './motion/MotionWrappers';

interface NavbarProps {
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

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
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
      setIsScrolled(window.scrollY > 16);

      const bounds = trackedIds
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          return { id, top: el.offsetTop, height: el.offsetHeight };
        })
        .filter((item): item is { id: string; top: number; height: number } => item !== null);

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
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? 'bg-[#F8FAFF]/88 backdrop-blur-xl border-b border-[#0071E3]/10 shadow-[0_4px_24px_-12px_rgba(15,23,42,0.12)]'
          : 'bg-[#F6F9FF]/75 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[52px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#hero"
          className="text-[15px] font-semibold tracking-[-0.02em] text-[#0F172A] hover:text-[#0071E3] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded"
          aria-label="Tejas Tiwari - Home"
        >
          {PORTFOLIO_DATA.personal.name}
        </a>

        {/* Zone 2: 5 Clean Single-Line Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#475569]"
        >
          {DESKTOP_NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded ${
                  isActive ? 'text-[#0071E3] font-semibold' : 'hover:text-[#0F172A]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="apple-nav-indicator"
                    transition={{ duration: 0.3, ease: APPLE_EASE }}
                    className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#1E293B] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="px-4 py-1.5 text-[12px] font-medium text-white bg-[#1E293B] hover:bg-[#0F172A] rounded-full shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E293B]"
            aria-label="View Resume"
          >
            Resume
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex md:hidden items-center shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="w-10 h-10 -mr-2 flex items-center justify-center text-[#1D1D1F] rounded-full hover:bg-black/[0.04] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] cursor-pointer"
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
            transition={{ duration: 0.28, ease: APPLE_EASE }}
            className="md:hidden bg-[#F8FAFF]/98 backdrop-blur-xl border-b border-[#0071E3]/15 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-5">
              <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
                {MOBILE_NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2.5 text-lg font-medium tracking-[-0.02em] text-[#0F172A] hover:text-[#0071E3] border-b border-[#0F172A]/[0.06] last:border-b-0 transition-colors"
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
                  className="w-full py-3 px-5 text-sm font-medium text-white bg-[#1E293B] hover:bg-[#0F172A] rounded-full shadow-xs transition-colors cursor-pointer"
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
