import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  validateContactForm,
  submitContactForm,
  ContactFormData,
  ValidationErrors,
} from '../utils/portfolioUtils';
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  X,
  Download,
  FileText,
  Send,
  Github,
  Linkedin,
  Code2,
  Terminal,
  Phone,
} from 'lucide-react';
import { APPLE_EASE, Reveal, MagneticButton } from './motion/MotionWrappers';
import { MOTION_DURATION } from '../utils/motionTokens';
import {
  GhostSectionNumber,
  ScrambleEyebrow,
  SectionTopRule,
} from './motion/SectionDecorations';
import { SectionDomainMotion } from './SectionDomainMotion';
import {
  computeOrbTargetOffset,
  splitHeadingWords,
} from '../utils/contactFinale';

const CONTACT_HEADLINE = "Let's build something together.";

interface ContactProps {
  onOpenResume: () => void;
}

function copyTextSafely(text: string): Promise<void> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(() => {
      fallbackExecCopy(text);
    });
  }
  fallbackExecCopy(text);
  return Promise.resolve();
}

function fallbackExecCopy(text: string) {
  if (typeof document === 'undefined') return;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
  } catch {
    // Ignore clipboard fallback failures in restricted contexts
  }
  document.body.removeChild(textarea);
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const { personal } = PORTFOLIO_DATA;
  const prefersReduced = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);

  const headlineWords = useMemo(() => splitHeadingWords(CONTACT_HEADLINE), []);

  // Cursor-following blurred lime orb (GPU-composited spring, zero React re-renders)
  const orbTargetX = useMotionValue(0);
  const orbTargetY = useMotionValue(0);
  const smoothOrbX = useSpring(orbTargetX, { stiffness: 90, damping: 24, mass: 0.9 });
  const smoothOrbY = useSpring(orbTargetY, { stiffness: 90, damping: 24, mass: 0.9 });

  const handleSectionPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const offset = computeOrbTargetOffset(e.clientX, e.clientY, rect, 0.44);
    orbTargetX.set(offset.x);
    orbTargetY.set(offset.y);
  };

  const handleSectionPointerLeave = () => {
    orbTargetX.set(0);
    orbTargetY.set(0);
  };

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    subject: string;
  } | null>(null);

  const emailToastTimerRef = useRef<number | null>(null);
  const phoneToastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (emailToastTimerRef.current) window.clearTimeout(emailToastTimerRef.current);
      if (phoneToastTimerRef.current) window.clearTimeout(phoneToastTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    await copyTextSafely(personal.contactEmail);
    setCopiedEmail(true);
    if (emailToastTimerRef.current) {
      window.clearTimeout(emailToastTimerRef.current);
    }
    emailToastTimerRef.current = window.setTimeout(() => {
      setCopiedEmail(false);
    }, 2600);
  };

  const handleCopyPhone = async () => {
    await copyTextSafely(personal.phone);
    setCopiedPhone(true);
    if (phoneToastTimerRef.current) {
      window.clearTimeout(phoneToastTimerRef.current);
    }
    phoneToastTimerRef.current = window.setTimeout(() => {
      setCopiedPhone(false);
    }, 2400);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const formspreeEndpoint =
      (
        import.meta as unknown as {
          env?: { VITE_FORMSPREE_ENDPOINT?: string };
        }
      ).env?.VITE_FORMSPREE_ENDPOINT || '';

    const submittedSnapshot = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
    };

    const result = await submitContactForm(formData, {
      formspreeEndpoint,
    });

    setIsSubmitting(false);

    if (result.success) {
      setSubmittedSummary(submittedSnapshot);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } else {
      if (result.errors) {
        setErrors(result.errors);
      }
      setSubmitError(result.message);
    }
  };

  const handleResetForm = () => {
    setSubmittedSummary(null);
    setSubmitError(null);
    setErrors({});
  };

  const socialProfiles = [
    {
      name: 'GitHub',
      handle: '@tejastiwari1456',
      href: personal.githubUrl,
      icon: Github,
    },
    {
      name: 'LinkedIn',
      handle: 'tejastiwari1226',
      href: personal.linkedinUrl,
      icon: Linkedin,
    },
    {
      name: 'LeetCode',
      handle: 'tejas_tiwari_1456',
      href: personal.leetcodeUrl,
      icon: Code2,
    },
    {
      name: 'HackerRank',
      handle: 'Verified Badges',
      href: personal.hackerrankUrl,
      icon: Terminal,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      onPointerMove={handleSectionPointerMove}
      onPointerLeave={handleSectionPointerLeave}
      className="py-24 md:py-32 bg-[var(--scroll-bg)] border-t border-b border-black/[0.08] dark:border-white/[0.08] relative overflow-hidden"
    >
      <SectionTopRule />
      <SectionDomainMotion variant="socket-handshake" />

      {/* Cursor-following blurred lime orb behind the finale heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        <motion.div
          data-testid="contact-cursor-orb"
          style={
            prefersReduced
              ? undefined
              : {
                  x: smoothOrbX,
                  y: smoothOrbY,
                }
          }
          className="w-[420px] h-[420px] sm:w-[600px] sm:h-[600px] rounded-full bg-[radial-gradient(circle,rgba(198,244,50,0.28)_0%,rgba(198,244,50,0.16)_26%,rgba(198,244,50,0.07)_50%,rgba(198,244,50,0)_72%)] dark:bg-[radial-gradient(circle,rgba(198,244,50,0.34)_0%,rgba(198,244,50,0.18)_26%,rgba(198,244,50,0.08)_50%,rgba(198,244,50,0)_72%)] blur-2xl -translate-y-24 will-change-transform"
        />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 relative z-10">
        {/* Grand Finale Giant Heading — Masked Word-by-Word Reveal */}
        <div className="relative max-w-6xl mb-14 md:mb-16">
          <GhostSectionNumber number="06" />
          <div className="relative z-10">
            <ScrambleEyebrow
              text="06. Contact"
              className="font-mono-code text-[12px] font-medium tracking-[0.04em] text-[#3D5A00] dark:text-[#C6F432] mb-5"
            />
            <h2
              aria-label={CONTACT_HEADLINE}
              data-testid="contact-finale-heading"
              className="font-display font-bold tracking-[-0.045em] leading-[0.94] text-[#0A0A0B] dark:text-[#F4F4F5] text-[clamp(48px,8.2vw,124px)]"
            >
              <motion.span
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                  hidden: { opacity: prefersReduced ? 0 : 1 },
                  visible: {
                    opacity: 1,
                    transition: prefersReduced
                      ? { duration: MOTION_DURATION.standard, ease: APPLE_EASE }
                      : { staggerChildren: 0.09, delayChildren: 0.06 },
                  },
                }}
                aria-hidden="true"
                className="flex flex-wrap gap-x-[0.22em] gap-y-[0.04em]"
              >
                {headlineWords.map((word, idx) => {
                  const isLast = idx === headlineWords.length - 1;
                  const coreWord = isLast && word.endsWith('.') ? word.slice(0, -1) : word;
                  const hasAccentPeriod = isLast && word.endsWith('.');

                  return (
                    <span
                      key={`${word}-${idx}`}
                      className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em]"
                    >
                      <motion.span
                        data-testid="contact-finale-word"
                        variants={
                          prefersReduced
                            ? {
                                hidden: { opacity: 0 },
                                visible: {
                                  opacity: 1,
                                  transition: {
                                    duration: MOTION_DURATION.standard,
                                    ease: APPLE_EASE,
                                  },
                                },
                              }
                            : {
                                hidden: { opacity: 0, y: 40 },
                                visible: {
                                  opacity: 1,
                                  y: 0,
                                  transition: {
                                    duration: MOTION_DURATION.hero,
                                    ease: APPLE_EASE,
                                  },
                                },
                              }
                        }
                        className="inline-block will-change-transform"
                      >
                        {coreWord}
                        {hasAccentPeriod && (
                          <span className="text-[#3D5A00] dark:text-[#C6F432]">.</span>
                        )}
                      </motion.span>
                    </span>
                  );
                })}
              </motion.span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Availability Status, Click-to-Copy Email CTA, Social Icons */}
          <div className="lg:col-span-5 space-y-6">
            {/* Live Availability Indicator */}
            <Reveal delay={0.05}>
              <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.09] flex items-start gap-3.5">
                <span
                  className="relative flex h-2.5 w-2.5 mt-1.5 shrink-0"
                  aria-hidden="true"
                >
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                <div>
                  <p className="text-[15px] font-semibold tracking-[-0.01em] text-[#0A0A0B] dark:text-[#F4F4F5]">
                    Open to SDE / Full-Stack internships — 2026
                  </p>
                  <p className="mt-1 text-[13px] text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70">
                    {personal.location} · Remote or on-site roles
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Primary Click-to-Copy Email CTA Button + Toast */}
            <Reveal delay={0.1}>
              <div className="relative">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copy email address ${personal.contactEmail}`}
                  className="group w-full text-left p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.09] hover:border-[#3D5A00]/45 dark:hover:border-[#C6F432]/50 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-xl bg-[#C6F432]/25 dark:bg-[#C6F432]/15 text-[#3D5A00] dark:text-[#C6F432] flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </span>
                      <span className="font-mono-code text-[11px] uppercase tracking-wider font-medium text-[#0A0A0B]/65 dark:text-[#F4F4F5]/65">
                        Direct Email · Click to copy
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-medium bg-[#F7F7F5] dark:bg-[#18181C] text-[#0A0A0B] dark:text-[#F4F4F5] border border-black/[0.08] dark:border-white/[0.08] group-hover:border-[#3D5A00]/30 dark:group-hover:border-[#C6F432]/40 transition-colors shrink-0">
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#3D5A00] dark:text-[#C6F432]" />
                          <span className="text-[#3D5A00] dark:text-[#C6F432] font-semibold">
                            Copied!
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 opacity-65" />
                          <span>Copy</span>
                        </>
                      )}
                    </span>
                  </div>

                  <p className="font-mono-code text-[15px] sm:text-[17px] font-semibold text-[#0A0A0B] dark:text-[#F4F4F5] group-hover:text-[#3D5A00] dark:group-hover:text-[#C6F432] transition-colors truncate">
                    {personal.contactEmail}
                  </p>
                </button>

                {/* Live "Copied!" Toast Notification */}
                <AnimatePresence>
                  {copiedEmail && (
                    <motion.div
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.18, ease: APPLE_EASE }}
                      className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A0A0B] dark:bg-[#C6F432] text-[#F4F4F5] dark:text-[#0A0A0B] text-[12px] font-semibold shadow-lg"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C6F432] dark:text-[#0A0A0B] shrink-0" />
                      <span>Copied! {personal.contactEmail} is ready to paste.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>

            {/* Social Icons Grid */}
            <Reveal delay={0.14}>
              <div>
                <p className="font-mono-code text-[11px] uppercase tracking-wider font-medium text-[#0A0A0B]/60 dark:text-[#F4F4F5]/60 mb-3">
                  Connect elsewhere
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {socialProfiles.map((profile) => {
                    const Icon = profile.icon;
                    return (
                      <a
                        key={profile.name}
                        href={profile.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${profile.name} profile`}
                        className="group flex items-center justify-between gap-2.5 p-3.5 rounded-2xl bg-white dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.09] hover:border-[#3D5A00]/40 dark:hover:border-[#C6F432]/45 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-8 h-8 rounded-xl bg-[#F7F7F5] dark:bg-[#18181C] text-[#0A0A0B] dark:text-[#F4F4F5] group-hover:bg-[#C6F432] group-hover:text-[#0A0A0B] flex items-center justify-center transition-colors shrink-0">
                            <Icon className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <span className="block text-[13px] font-semibold text-[#0A0A0B] dark:text-[#F4F4F5] truncate">
                              {profile.name}
                            </span>
                            <span className="block text-[11px] font-mono-code text-[#0A0A0B]/60 dark:text-[#F4F4F5]/60 truncate">
                              {profile.handle}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#0A0A0B]/45 dark:text-[#F4F4F5]/45 group-hover:text-[#3D5A00] dark:group-hover:text-[#C6F432] shrink-0 transition-colors" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Phone + Resume Utility Strip */}
            <Reveal delay={0.18}>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-[12px] font-mono-code font-medium text-[#0A0A0B] dark:text-[#F4F4F5] bg-white dark:bg-[#121215] hover:border-[#3D5A00]/40 dark:hover:border-[#C6F432]/40 border border-black/[0.08] dark:border-white/[0.1] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  aria-label={`Copy phone number ${personal.phone}`}
                >
                  {copiedPhone ? (
                    <Check className="w-3.5 h-3.5 text-[#3D5A00] dark:text-[#C6F432]" />
                  ) : (
                    <Phone className="w-3.5 h-3.5 opacity-65" />
                  )}
                  <span>{copiedPhone ? 'Copied phone!' : personal.phone}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium text-[#0A0A0B] dark:text-[#F4F4F5] bg-white dark:bg-[#121215] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] border border-black/[0.08] dark:border-white/[0.1] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5 opacity-70" />
                  <span>View Resume</span>
                </button>

                <MagneticButton>
                  <a
                    href={personal.resumeUrl}
                    download={personal.resumeFileName}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] rounded-full transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                </MagneticButton>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Validated Direct Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <div className="p-7 sm:p-10 rounded-3xl bg-white dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.09] transition-colors">
                {submittedSummary ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: APPLE_EASE }}
                    data-testid="contact-success-state"
                    className="py-10 sm:py-12 text-center max-w-md mx-auto space-y-5"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#C6F432]/25 dark:bg-[#C6F432]/15 text-[#3D5A00] dark:text-[#C6F432] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0A0A0B] dark:text-[#F4F4F5]">
                        Message sent!
                      </h3>
                      <p className="text-[14px] sm:text-[15px] text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 leading-relaxed">
                        Thanks {submittedSummary.name}. Your note about{' '}
                        <span className="font-medium text-[#0A0A0B] dark:text-[#F4F4F5]">
                          &ldquo;{submittedSummary.subject}&rdquo;
                        </span>{' '}
                        has been delivered. I&apos;ll reply to{' '}
                        <span className="font-mono-code text-[#3D5A00] dark:text-[#C6F432]">
                          {submittedSummary.email}
                        </span>{' '}
                        shortly.
                      </p>
                    </div>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] rounded-full transition-colors cursor-pointer"
                      >
                        <span>Send another message</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <>
                    <div className="pb-6 mb-7 border-b border-black/[0.08] dark:border-white/[0.08]">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0A0A0B] dark:text-[#F4F4F5]">
                        Send a message
                      </h3>
                      <p className="text-[13px] text-[#0A0A0B]/70 dark:text-[#F4F4F5]/70 mt-1">
                        Delivered directly to {personal.contactEmail} — typical reply within 24 hours.
                      </p>
                    </div>

                    <AnimatePresence>
                      {submitError && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: APPLE_EASE }}
                          role="alert"
                          className="mb-6 p-4 rounded-2xl border bg-[#FFF5F5] dark:bg-[#2A1416] border-[#FF5C4D]/40 text-[13px] text-[#0A0A0B] dark:text-[#F4F4F5] relative"
                        >
                          <button
                            type="button"
                            onClick={() => setSubmitError(null)}
                            className="absolute top-3.5 right-3.5 text-[#0A0A0B]/60 dark:text-[#F4F4F5]/60 hover:text-[#0A0A0B] dark:hover:text-[#F4F4F5] cursor-pointer"
                            aria-label="Dismiss error"
                          >
                            <X className="w-4 h-4" />
                          </button>
                          <div className="flex items-center gap-2 font-semibold pr-6">
                            <AlertCircle className="w-4 h-4 text-[#FF5C4D] shrink-0" />
                            <span>Could not send message</span>
                          </div>
                          <p className="mt-1 text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75">
                            {submitError}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block font-mono-code text-[11px] uppercase tracking-wider font-medium text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 mb-1.5"
                          >
                            Your Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Alex Rivera"
                            className={`w-full px-4 py-3 text-[14px] bg-[#F7F7F5] dark:bg-[#0A0A0B] text-[#0A0A0B] dark:text-[#F4F4F5] placeholder-[#0A0A0B]/40 dark:placeholder-[#F4F4F5]/40 border rounded-2xl focus:outline-none transition-all ${
                              errors.name
                                ? 'border-[#FF5C4D] focus:ring-2 focus:ring-[#FF5C4D]/20'
                                : 'border-black/[0.08] dark:border-white/[0.1] focus:border-[#3D5A00] dark:focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/20'
                            }`}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? 'name-error' : undefined}
                          />
                          {errors.name && (
                            <p
                              id="name-error"
                              className="mt-1.5 text-[12px] text-[#C62828] dark:text-[#FF7A6E] flex items-center gap-1"
                            >
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>{errors.name}</span>
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block font-mono-code text-[11px] uppercase tracking-wider font-medium text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 mb-1.5"
                          >
                            Your Email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="alex@company.com"
                            className={`w-full px-4 py-3 text-[14px] bg-[#F7F7F5] dark:bg-[#0A0A0B] text-[#0A0A0B] dark:text-[#F4F4F5] placeholder-[#0A0A0B]/40 dark:placeholder-[#F4F4F5]/40 border rounded-2xl focus:outline-none transition-all ${
                              errors.email
                                ? 'border-[#FF5C4D] focus:ring-2 focus:ring-[#FF5C4D]/20'
                                : 'border-black/[0.08] dark:border-white/[0.1] focus:border-[#3D5A00] dark:focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/20'
                            }`}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={
                              errors.email ? 'email-error' : undefined
                            }
                          />
                          {errors.email && (
                            <p
                              id="email-error"
                              className="mt-1.5 text-[12px] text-[#C62828] dark:text-[#FF7A6E] flex items-center gap-1"
                            >
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>{errors.email}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block font-mono-code text-[11px] uppercase tracking-wider font-medium text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 mb-1.5"
                        >
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="Software Engineering Internship — 2026"
                          className={`w-full px-4 py-3 text-[14px] bg-[#F7F7F5] dark:bg-[#0A0A0B] text-[#0A0A0B] dark:text-[#F4F4F5] placeholder-[#0A0A0B]/40 dark:placeholder-[#F4F4F5]/40 border rounded-2xl focus:outline-none transition-all ${
                            errors.subject
                              ? 'border-[#FF5C4D] focus:ring-2 focus:ring-[#FF5C4D]/20'
                              : 'border-black/[0.08] dark:border-white/[0.1] focus:border-[#3D5A00] dark:focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/20'
                          }`}
                          aria-invalid={Boolean(errors.subject)}
                          aria-describedby={
                            errors.subject ? 'subject-error' : undefined
                          }
                        />
                        {errors.subject && (
                          <p
                            id="subject-error"
                            className="mt-1.5 text-[12px] text-[#C62828] dark:text-[#FF7A6E] flex items-center gap-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.subject}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block font-mono-code text-[11px] uppercase tracking-wider font-medium text-[#0A0A0B]/75 dark:text-[#F4F4F5]/75 mb-1.5"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell me about the role, team, or project..."
                          className={`w-full px-4 py-3 text-[14px] bg-[#F7F7F5] dark:bg-[#0A0A0B] text-[#0A0A0B] dark:text-[#F4F4F5] placeholder-[#0A0A0B]/40 dark:placeholder-[#F4F4F5]/40 border rounded-2xl focus:outline-none transition-all resize-none ${
                            errors.message
                              ? 'border-[#FF5C4D] focus:ring-2 focus:ring-[#FF5C4D]/20'
                              : 'border-black/[0.08] dark:border-white/[0.1] focus:border-[#3D5A00] dark:focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/20'
                          }`}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={
                            errors.message ? 'message-error' : undefined
                          }
                        />
                        {errors.message && (
                          <p
                            id="message-error"
                            className="mt-1.5 text-[12px] text-[#C62828] dark:text-[#FF7A6E] flex items-center gap-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.message}</span>
                          </p>
                        )}
                      </div>

                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-[12px] text-[#0A0A0B]/60 dark:text-[#F4F4F5]/60">
                          All fields validated before delivery.
                        </p>

                        <MagneticButton>
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex items-center justify-center gap-2 px-7 py-3 text-[14px] font-semibold text-[#0A0A0B] bg-[#C6F432] hover:bg-[#d5f85f] disabled:opacity-65 rounded-full transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F432]"
                          >
                            {isSubmitting ? (
                              <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                <span>Sending...</span>
                              </>
                            ) : (
                              <>
                                <span>Send message</span>
                                <Send className="w-3.5 h-3.5" />
                              </>
                            )}
                          </button>
                        </MagneticButton>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
