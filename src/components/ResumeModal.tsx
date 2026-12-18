import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  X,
  Printer,
  Download,
  ExternalLink,
  CheckCircle2,
  FileText,
  Eye,
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const {
    personal,
    skillCategories,
    featuredProjects,
    education,
    certifications,
    achievements,
  } = PORTFOLIO_DATA;

  const [viewMode, setViewMode] = useState<'web' | 'pdf'>('web');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    if (viewMode !== 'web') {
      setViewMode('web');
      setTimeout(() => window.print(), 100);
    } else {
      window.print();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[92vh] bg-white dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.1] rounded-3xl shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Modal Toolbar */}
        <div className="px-5 sm:px-7 py-4 bg-[#F7F7F5] dark:bg-[#18181C] border-b border-black/[0.08] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-black/[0.06] dark:bg-white/[0.07] rounded-full">
              <button
                type="button"
                onClick={() => setViewMode('web')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer ${
                  viewMode === 'web'
                    ? 'bg-[#C6F432] text-[#0A0A0B]'
                    : 'text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70 hover:text-[#0A0A0B] dark:hover:text-[#F4F4F5]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Interactive CV</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer ${
                  viewMode === 'pdf'
                    ? 'bg-[#C6F432] text-[#0A0A0B]'
                    : 'text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70 hover:text-[#0A0A0B] dark:hover:text-[#F4F4F5]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Attached PDF</span>
              </button>
            </div>
            <span className="font-mono-code text-[11px] text-[#0A0A0B]/65 dark:text-[#F4F4F5]/65 hidden md:inline">
              {personal.name} · SDE Resume
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={personal.resumeUrl}
              download={personal.resumeFileName}
              className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] rounded-full transition-colors"
              title="Download Official PDF Resume"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={handlePrint}
              className="hidden sm:flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium text-[#0A0A0B] dark:text-[#F4F4F5] bg-white dark:bg-[#0A0A0B] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] border border-black/[0.1] dark:border-white/[0.12] rounded-full transition-colors cursor-pointer"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70 hover:text-[#0A0A0B] dark:hover:text-[#F4F4F5] bg-white dark:bg-[#0A0A0B] hover:bg-black/[0.08] dark:hover:bg-white/[0.1] border border-black/[0.08] dark:border-white/[0.1] rounded-full transition-colors cursor-pointer"
              aria-label="Close Resume Modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Content Body */}
        {viewMode === 'pdf' ? (
          <div className="flex-1 bg-[#EFEFED] dark:bg-[#0A0A0B] flex flex-col min-h-[65vh]">
            <iframe
              src={personal.resumeUrl}
              title="Tejas Tiwari SDE Resume PDF"
              className="w-full flex-1 border-0 min-h-[65vh]"
            />
            <div className="px-4 py-2.5 bg-white dark:bg-[#121215] border-t border-black/[0.08] dark:border-white/[0.08] flex items-center justify-between text-xs text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70">
              <span className="font-mono-code">File: {personal.resumeFileName}</span>
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3D5A00] dark:text-[#C6F432] font-semibold hover:underline flex items-center gap-1"
              >
                Open PDF in New Tab <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ) : (
          <div
            id="resume-printable"
            className="p-6 sm:p-10 overflow-y-auto space-y-7 text-xs text-slate-600 bg-white"
          >
            {/* Header */}
            <div className="border-b border-slate-200 pb-5 text-center sm:text-left">
              <h1 id="resume-title" className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
                {personal.name}
              </h1>
              <p className="text-sm font-semibold text-blue-600 mb-3">
                {personal.headline}
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs text-slate-500">
                <span>Kanpur, Uttar Pradesh</span>
                <span aria-hidden="true">|</span>
                <a href={`tel:${personal.phone.replace(/\s+/g, '')}`} className="text-slate-700 hover:text-blue-600 font-medium">
                  {personal.phone}
                </a>
                <span aria-hidden="true">|</span>
                <a href={`mailto:${personal.contactEmail}`} className="text-blue-600 hover:underline">
                  {personal.contactEmail}
                </a>
                <span aria-hidden="true">|</span>
                <a href={personal.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  LinkedIn
                </a>
                <span aria-hidden="true">|</span>
                <a href={personal.githubUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  GitHub
                </a>
                <span aria-hidden="true">|</span>
                <a href={personal.leetcodeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  LeetCode
                </a>
                <span aria-hidden="true">|</span>
                <a href={personal.hackerrankUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  HackerRank
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2">
                Professional Summary
              </h2>
              <p className="text-xs leading-relaxed text-slate-700">
                Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning, with hands-on experience building full-stack applications using React.js, Node.js, Express.js, and PostgreSQL. Experienced in developing REST APIs, JWT-based authentication, role-based access control, database-backed session management, and AI-integrated applications. Strong foundation in Java, Data Structures and Algorithms, Object-Oriented Programming, and database management.
              </p>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-3">
                Education
              </h2>
              <div className="space-y-3">
                {education.map((edu, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                    <div>
                      <span className="font-bold text-slate-900 block text-xs">
                        {edu.institution}
                      </span>
                      <span className="text-blue-700 font-medium">
                        {edu.degree}
                      </span>
                    </div>
                    <div className="sm:text-right font-mono-code text-[11px] text-slate-500 shrink-0">
                      <span className="block">{edu.duration}</span>
                      <span className="font-semibold text-slate-900">{edu.scoreLabel}: {edu.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-3">
                Skills
              </h2>
              <div className="space-y-1.5">
                {skillCategories.map((cat, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                    <span className="sm:col-span-4 font-semibold text-slate-900">
                      {cat.title}:
                    </span>
                    <span className="sm:col-span-8 text-slate-700">
                      {cat.skills.map((s) => s.name).join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Projects */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-3">
                Projects
              </h2>
              <div className="space-y-4">
                {featuredProjects.map((p) => (
                  <div key={p.id} className="space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <span className="font-bold text-slate-900 text-xs">
                        {p.name}{' '}
                        {p.githubUrl && (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-blue-600 hover:underline ml-1"
                          >
                            GitHub ↗
                          </a>
                        )}
                      </span>
                      <span className="text-[11px] font-mono-code text-slate-500 shrink-0">
                        {p.timeline}
                      </span>
                    </div>
                    <p className="text-[11px] italic text-slate-500">
                      {p.techStack.join(', ')}
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-700 leading-relaxed">
                      {p.features.map((f, fIdx) => (
                        <li key={fIdx}>{f}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Badges */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-3">
                Certifications &amp; Badges
              </h2>
              <div className="space-y-2 text-xs">
                {certifications.map((c) => (
                  <div key={c.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-slate-700">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span className="font-medium">
                        {c.title}, {c.year}
                      </span>
                    </div>
                    {c.verificationUrl && (
                      <a
                        href={c.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-mono-code text-blue-600 hover:underline pl-5 sm:pl-0"
                      >
                        {c.credentialLabel || 'Verify Credential'}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-3">
                Achievements
              </h2>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-700">
                {achievements.map((ach) => (
                  <li key={ach.id}>{ach.description}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-[#F7F7F5] dark:bg-[#18181C] border-t border-black/[0.08] dark:border-white/[0.08] flex items-center justify-between">
          <span className="text-[11px] text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70">
            Open to immediate SDE / Full-Stack internship opportunities
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] rounded-full transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};
