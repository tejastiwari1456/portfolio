/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { TechUniverseSection } from './components/TechUniverseSection';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { ArrowUp } from 'lucide-react';
import { APPLE_EASE } from './components/motion/MotionWrappers';

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#1D1D1F] selection:bg-[#0071E3]/15 selection:text-[#1D1D1F] relative">
        {/* Accessible Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[120] px-4 py-2.5 bg-[#0071E3] text-white rounded-full shadow-lg font-medium text-xs focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0071E3] transition-all"
        >
          Skip to main content
        </a>

        {/* Minimal 2px Reading Progress Hairline */}
        <ScrollProgressBar />

        {/* Apple-Inspired Minimalist Top Navigation */}
        <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />

        {/* Continuous Scroll-Storytelling Main Content */}
        <main id="main-content">
          {/* Chapter 0: Hero Introduction */}
          <Hero onOpenResume={() => setIsResumeModalOpen(true)} />

          {/* Chapter 1: About & Engineering Philosophy */}
          <About />

          {/* Chapter 2: Technical Arsenal */}
          <Skills />

          {/* Chapter 3: Interactive 3D Technology Universe (Dark Pro Stage) */}
          <TechUniverseSection />

          {/* Chapter 4: Featured Product Showcases & Project Wallet */}
          <Projects />

          {/* Chapter 5: Achievements & Verified Credentials */}
          <Achievements />

          {/* Chapter 6: Academic Chronology */}
          <Education />

          {/* Chapter 7: Closing Invitation & Contact */}
          <Contact onOpenResume={() => setIsResumeModalOpen(true)} />
        </main>

        {/* Minimalist Footer */}
        <Footer />

        {/* Interactive Resume Modal */}
        <ResumeModal
          isOpen={isResumeModalOpen}
          onClose={() => setIsResumeModalOpen(false)}
        />

        {/* Subtle Floating Back-to-Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.9, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 8 }}
              transition={{ duration: 0.2, ease: APPLE_EASE }}
              onClick={scrollToTop}
              className="fixed bottom-6 right-6 z-40 w-11 h-11 flex items-center justify-center bg-[#1D1D1F]/90 hover:bg-[#000000] text-white border border-white/10 shadow-lg shadow-black/15 rounded-full backdrop-blur-md transition-transform hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] cursor-pointer"
              aria-label="Scroll back to top"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
