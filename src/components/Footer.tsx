import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { personal } = PORTFOLIO_DATA;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-black/[0.08] text-[12px] text-[#6E6E73] py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-black/[0.08]">
          {/* Wordmark & Quiet Statement */}
          <div>
            <a
              href="#hero"
              className="text-[15px] font-semibold tracking-[-0.02em] text-[#1D1D1F] hover:opacity-75 transition-opacity"
            >
              {personal.name}
            </a>
            <p className="mt-1 text-[12px] text-[#86868B]">
              Designed with clarity. Engineered with care.
            </p>
          </div>

          {/* Section Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] font-medium text-[#6E6E73]"
          >
            <a href="#about" className="hover:text-[#1D1D1F] transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-[#1D1D1F] transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-[#1D1D1F] transition-colors">
              Projects
            </a>
            <a href="#achievements" className="hover:text-[#1D1D1F] transition-colors">
              Achievements
            </a>
            <a href="#education" className="hover:text-[#1D1D1F] transition-colors">
              Education
            </a>
            <a href="#contact" className="hover:text-[#1D1D1F] transition-colors">
              Contact
            </a>
          </nav>

          {/* Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#1D1D1F] hover:text-[#0071E3] transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap"
            aria-label="Scroll back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom Legal & Profiles Row */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#86868B]">
          <div>
            &copy; {currentYear} {personal.name}. Computer Science &amp;
            Engineering (AI &amp; ML) · PSIT Kanpur.
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[#6E6E73]">
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1D1D1F] transition-colors"
            >
              GitHub
            </a>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1D1D1F] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={personal.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1D1D1F] transition-colors"
            >
              LeetCode
            </a>
            <a
              href={personal.hackerrankUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1D1D1F] transition-colors"
            >
              HackerRank
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
