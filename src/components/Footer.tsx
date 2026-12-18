import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Code2, Terminal } from 'lucide-react';
import { MagneticButton } from './motion/MotionWrappers';

const FOOTER_NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { personal } = PORTFOLIO_DATA;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    { name: 'GitHub', href: personal.githubUrl, icon: Github },
    { name: 'LinkedIn', href: personal.linkedinUrl, icon: Linkedin },
    { name: 'LeetCode', href: personal.leetcodeUrl, icon: Code2 },
    { name: 'HackerRank', href: personal.hackerrankUrl, icon: Terminal },
  ];

  return (
    <footer className="bg-[#EFEFED] dark:bg-[#0A0A0B] border-t border-black/[0.08] dark:border-white/[0.08] text-[#0A0A0B] dark:text-[#F4F4F5] py-16 md:py-20 transition-colors duration-300">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        {/* Main Footer Grid: Large Wordmark, Nav Links, Socials & Back to Top */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-black/[0.08] dark:border-white/[0.08] items-start">
          {/* Brand Column: Large Wordmark & Positioning */}
          <div className="md:col-span-6 space-y-4">
            <a
              href="#hero"
              className="inline-block font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.04em] leading-none text-[#0A0A0B] dark:text-[#F4F4F5] hover:text-[#3D5A00] dark:hover:text-[#C6F432] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432] rounded"
            >
              {personal.name}
              <span className="text-[#3D5A00] dark:text-[#C6F432]">.</span>
            </a>

            <p className="text-[14px] sm:text-[15px] text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70 max-w-md leading-relaxed">
              Full-Stack Developer &amp; AI/ML Undergraduate engineering reliable
              React, TypeScript, Node.js, PostgreSQL, and AI-evaluated systems.
            </p>

            <a
              href={`mailto:${personal.contactEmail}`}
              className="inline-flex items-center gap-1.5 font-mono-code text-[12px] font-medium text-[#3D5A00] dark:text-[#C6F432] hover:underline"
            >
              <span>{personal.contactEmail}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="font-mono-code text-[11px] uppercase tracking-wider font-semibold text-[#0A0A0B]/55 dark:text-[#F4F4F5]/55 mb-4">
              Navigation
            </p>
            <nav
              aria-label="Footer Navigation"
              className="grid grid-cols-2 md:grid-cols-1 gap-x-6 gap-y-2.5 text-[14px] font-medium text-[#0A0A0B]/80 dark:text-[#F4F4F5]/80"
            >
              {FOOTER_NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-[#3D5A00] dark:hover:text-[#C6F432] transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Socials & Back to Top Column */}
          <div className="md:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-wider font-semibold text-[#0A0A0B]/55 dark:text-[#F4F4F5]/55 mb-4">
                Socials
              </p>
              <div className="grid grid-cols-2 md:grid-cols-1 gap-x-6 gap-y-2.5">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[14px] font-medium text-[#0A0A0B]/80 dark:text-[#F4F4F5]/80 hover:text-[#3D5A00] dark:hover:text-[#C6F432] transition-colors w-fit"
                    >
                      <Icon className="w-4 h-4 opacity-70" aria-hidden="true" />
                      <span>{social.name}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-50" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="pt-2">
              <MagneticButton strength={0.18}>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-[#121215] hover:bg-[#C6F432] text-[#0A0A0B] dark:text-[#F4F4F5] hover:text-[#0A0A0B] border border-black/[0.1] dark:border-white/[0.12] hover:border-[#C6F432] font-mono-code text-[12px] font-medium transition-all cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                  aria-label="Scroll back to top of page"
                >
                  <span>Back to top</span>
                  <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row with Current Year */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#0A0A0B]/65 dark:text-[#F4F4F5]/65">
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
