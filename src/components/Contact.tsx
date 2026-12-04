import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  validateContactForm,
  generateMailtoLink,
  generateGmailWebLink,
  generateFormattedMessage,
  submitDirectMessage,
  ContactFormData,
  ValidationErrors,
} from '../utils/portfolioUtils';
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  AlertCircle,
  ExternalLink,
  Settings,
  Key,
  CheckCircle2,
  RefreshCw,
  X,
  Download,
  FileText,
  Send,
} from 'lucide-react';
import { APPLE_EASE, Reveal } from './motion/MotionWrappers';
import { SectionDomainMotion } from './SectionDomainMotion';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const { personal } = PORTFOLIO_DATA;

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionFeedback, setSubmissionFeedback] = useState<{
    type: 'success' | 'info' | 'error';
    title: string;
    description: string;
  } | null>(null);

  const [accessKey, setAccessKey] = useState<string>('');
  const [tempKeyInput, setTempKeyInput] = useState<string>('');
  const [isSetupModalOpen, setIsSetupModalOpen] = useState(false);
  const [keySavedToast, setKeySavedToast] = useState(false);

  useEffect(() => {
    const envKey =
      (
        import.meta as unknown as {
          env?: { VITE_WEB3FORMS_ACCESS_KEY?: string };
        }
      ).env?.VITE_WEB3FORMS_ACCESS_KEY || '';
    const storedKey =
      localStorage.getItem('portfolio_contact_key') || envKey || '';
    setAccessKey(storedKey);
    setTempKeyInput(storedKey);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.contactEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personal.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleCopyDraft = () => {
    const formatted = generateFormattedMessage(personal.contactEmail, formData);
    navigator.clipboard.writeText(formatted);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSaveAccessKey = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanKey = tempKeyInput.trim();
    if (cleanKey) {
      localStorage.setItem('portfolio_contact_key', cleanKey);
      setAccessKey(cleanKey);
    } else {
      localStorage.removeItem('portfolio_contact_key');
      setAccessKey('');
    }
    setKeySavedToast(true);
    setTimeout(() => {
      setKeySavedToast(false);
      setIsSetupModalOpen(false);
    }, 1200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    if (accessKey) {
      setIsSubmitting(true);
      setSubmissionFeedback(null);

      const result = await submitDirectMessage(
        personal.contactEmail,
        formData,
        accessKey
      );
      setIsSubmitting(false);

      if (result.success) {
        setSubmissionFeedback({
          type: 'success',
          title: 'Message Delivered Directly to Tejas',
          description: `Your message has been sent directly to ${personal.contactEmail}. Tejas will reply to ${formData.email}.`,
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmissionFeedback({
          type: 'error',
          title: 'Direct delivery encountered an issue',
          description: `${result.message} You can also send using the Gmail or default email options below.`,
        });
      }
      return;
    }

    handleOpenGmail();
  };

  const handleOpenGmail = () => {
    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const gmailUrl = generateGmailWebLink(personal.contactEmail, formData);
    const link = document.createElement('a');
    link.href = gmailUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setSubmissionFeedback({
      type: 'info',
      title: 'Gmail Web Compose Opened',
      description: `Your message draft to ${personal.contactEmail} is ready in Gmail. Click "Send" in your Gmail tab to deliver it.`,
    });
  };

  const handleOpenMailto = () => {
    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const mailtoUrl = generateMailtoLink(personal.contactEmail, formData);
    window.location.href = mailtoUrl;

    setSubmissionFeedback({
      type: 'info',
      title: 'Default Mail App Opened',
      description: `Your message draft to ${personal.contactEmail} has been opened in your default email client.`,
    });
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-36 bg-[#F5F5F7] border-t border-black/[0.06] relative overflow-hidden"
    >
      <SectionDomainMotion variant="socket-handshake" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Monumental Closing Headline */}
        <Reveal className="max-w-3xl mb-16">
          <p className="text-[13px] font-semibold text-[#0071E3] mb-3">
            06. Contact
          </p>
          <h2
            className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.04em] leading-[1.06] text-[#1D1D1F]"
            style={{ textWrap: 'balance' }}
          >
            Let&apos;s build something meaningful together.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#6E6E73] leading-relaxed max-w-2xl">
            Actively seeking software engineering and full-stack internship
            opportunities. Whether you have an open role, a project to discuss,
            or simply want to connect — I&apos;d love to hear from you.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Contact Details & Social Directory */}
          <div className="lg:col-span-5 space-y-10">
            <Reveal delay={0.08} className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {/* Email Row */}
              <div className="py-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-[12px] font-semibold text-[#6E6E73]">Email</span>
                  <a
                    href={`mailto:${personal.contactEmail}`}
                    className="mt-0.5 block text-[15px] font-mono-code font-medium text-[#1D1D1F] hover:text-[#0071E3] transition-colors truncate"
                  >
                    {personal.contactEmail}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] font-medium text-[#1D1D1F] bg-white hover:bg-[#EBEBF0] border border-black/[0.08] rounded-full transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-[#0071E3]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#6E6E73]" />
                  )}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Phone Row */}
              <div className="py-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-[12px] font-semibold text-[#6E6E73]">Phone</span>
                  <a
                    href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                    className="mt-0.5 block text-[15px] font-mono-code font-medium text-[#1D1D1F] hover:text-[#0071E3] transition-colors tabular-nums"
                  >
                    {personal.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] font-medium text-[#1D1D1F] bg-white hover:bg-[#EBEBF0] border border-black/[0.08] rounded-full transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
                  aria-label="Copy phone number"
                >
                  {copiedPhone ? (
                    <Check className="w-3.5 h-3.5 text-[#0071E3]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#6E6E73]" />
                  )}
                  <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Location & Availability */}
              <div className="py-5">
                <span className="block text-[12px] font-semibold text-[#6E6E73]">
                  Availability
                </span>
                <p className="mt-1 text-[14px] text-[#1D1D1F] leading-relaxed">
                  Available for immediate remote or on-site SDE, Java backend,
                  and full-stack internships · {personal.location}
                </p>
              </div>
            </Reveal>

            {/* Social Profiles & Resume Actions */}
            <Reveal delay={0.14} className="space-y-5">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[14px] font-medium text-[#1D1D1F]">
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0071E3] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#86868B]" />
                </a>
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0071E3] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#86868B]" />
                </a>
                <a
                  href={personal.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0071E3] transition-colors"
                >
                  <span>LeetCode</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#86868B]" />
                </a>
                <a
                  href={personal.hackerrankUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0071E3] transition-colors"
                >
                  <span>HackerRank</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#86868B]" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium text-[#1D1D1F] bg-white hover:bg-[#EBEBF0] border border-black/[0.1] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5 text-[#6E6E73]" />
                  <span>View Resume</span>
                </button>

                <a
                  href={personal.resumeUrl}
                  download={personal.resumeFileName}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium text-white bg-[#1D1D1F] hover:bg-black rounded-full shadow-xs transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Clean Apple Contact Form Sheet */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <div className="p-7 sm:p-10 rounded-[32px] bg-white border border-black/[0.06] shadow-[0_20px_50px_-28px_rgba(0,0,0,0.12)]">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-black/[0.06]">
                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                      Send a Direct Message
                    </h3>
                    <p className="text-[13px] text-[#6E6E73] mt-0.5">
                      Delivers directly to {personal.contactEmail}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsSetupModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] bg-[#F5F5F7] hover:bg-black/[0.07] transition-colors cursor-pointer whitespace-nowrap"
                    title="Configure email delivery settings"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>
                      {accessKey ? 'Direct Delivery Active' : 'Delivery Options'}
                    </span>
                  </button>
                </div>

                {/* Submission Feedback Notice */}
                <AnimatePresence>
                  {submissionFeedback && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: APPLE_EASE }}
                      className={`mb-6 p-4 rounded-2xl border text-[13px] space-y-1.5 relative ${
                        submissionFeedback.type === 'success'
                          ? 'bg-[#F2FBF5] border-[#30D158]/30 text-[#1D1D1F]'
                          : submissionFeedback.type === 'error'
                            ? 'bg-[#FFF5F5] border-[#FF3B30]/30 text-[#1D1D1F]'
                            : 'bg-[#F5F9FF] border-[#0071E3]/25 text-[#1D1D1F]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSubmissionFeedback(null)}
                        className="absolute top-3.5 right-3.5 text-[#86868B] hover:text-[#1D1D1F] cursor-pointer"
                        aria-label="Dismiss notice"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      <div className="flex items-center gap-2 font-semibold pr-6">
                        {submissionFeedback.type === 'success' && (
                          <CheckCircle2 className="w-4 h-4 text-[#28A745] shrink-0" />
                        )}
                        {submissionFeedback.type === 'info' && (
                          <Mail className="w-4 h-4 text-[#0071E3] shrink-0" />
                        )}
                        {submissionFeedback.type === 'error' && (
                          <AlertCircle className="w-4 h-4 text-[#FF3B30] shrink-0" />
                        )}
                        <span>{submissionFeedback.title}</span>
                      </div>
                      <p className="text-[#6E6E73] leading-relaxed">
                        {submissionFeedback.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[12px] font-medium text-[#1D1D1F] mb-1.5"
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
                        className={`w-full px-4 py-3 text-[14px] bg-[#F5F5F7] text-[#1D1D1F] placeholder-[#86868B] border rounded-2xl focus:bg-white focus:outline-none transition-all ${
                          errors.name
                            ? 'border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/15'
                            : 'border-black/[0.06] focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/15'
                        }`}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                      />
                      {errors.name && (
                        <p
                          id="name-error"
                          className="mt-1.5 text-[12px] text-[#D70015] flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[12px] font-medium text-[#1D1D1F] mb-1.5"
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
                        className={`w-full px-4 py-3 text-[14px] bg-[#F5F5F7] text-[#1D1D1F] placeholder-[#86868B] border rounded-2xl focus:bg-white focus:outline-none transition-all ${
                          errors.email
                            ? 'border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/15'
                            : 'border-black/[0.06] focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/15'
                        }`}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'email-error' : undefined
                        }
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="mt-1.5 text-[12px] text-[#D70015] flex items-center gap-1"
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
                      className="block text-[12px] font-medium text-[#1D1D1F] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Software Engineering Internship Opportunity"
                      className={`w-full px-4 py-3 text-[14px] bg-[#F5F5F7] text-[#1D1D1F] placeholder-[#86868B] border rounded-2xl focus:bg-white focus:outline-none transition-all ${
                        errors.subject
                          ? 'border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/15'
                          : 'border-black/[0.06] focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/15'
                      }`}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? 'subject-error' : undefined
                      }
                    />
                    {errors.subject && (
                      <p
                        id="subject-error"
                        className="mt-1.5 text-[12px] text-[#D70015] flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[12px] font-medium text-[#1D1D1F] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about the role, project, or collaboration..."
                      className={`w-full px-4 py-3 text-[14px] bg-[#F5F5F7] text-[#1D1D1F] placeholder-[#86868B] border rounded-2xl focus:bg-white focus:outline-none transition-all resize-none ${
                        errors.message
                          ? 'border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/15'
                          : 'border-black/[0.06] focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/15'
                      }`}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'message-error' : undefined
                      }
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        className="mt-1.5 text-[12px] text-[#D70015] flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Primary Action Row */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-[12px] text-[#6E6E73]">
                      {accessKey
                        ? `Direct delivery active to ${personal.contactEmail}.`
                        : 'Opens Gmail Web Compose with mailto and copy fallback.'}
                    </p>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[14px] font-medium text-white bg-[#1D1D1F] hover:bg-black disabled:opacity-65 rounded-full shadow-xs transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D1D1F]"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Secondary Dispatch Options */}
                  <div className="pt-5 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3 text-[12px]">
                    <span className="text-[#86868B]">Alternate channels</span>
                    <div className="flex flex-wrap items-center gap-4 font-medium text-[#1D1D1F]">
                      <button
                        type="button"
                        onClick={handleOpenGmail}
                        className="inline-flex items-center gap-1 hover:text-[#0071E3] transition-colors cursor-pointer"
                      >
                        <span>Gmail Web</span>
                        <ExternalLink className="w-3 h-3 text-[#86868B]" />
                      </button>

                      <button
                        type="button"
                        onClick={handleOpenMailto}
                        className="inline-flex items-center gap-1 hover:text-[#0071E3] transition-colors cursor-pointer"
                      >
                        <span>Mail App</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex items-center gap-1 hover:text-[#0071E3] transition-colors cursor-pointer"
                      >
                        {copiedDraft ? (
                          <Check className="w-3.5 h-3.5 text-[#0071E3]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-[#86868B]" />
                        )}
                        <span>{copiedDraft ? 'Copied Draft' : 'Copy Draft'}</span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Direct Email Delivery Configuration Modal */}
      <AnimatePresence>
        {isSetupModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Configure Direct Email Delivery"
            onClick={() => setIsSetupModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/50 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: APPLE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white rounded-[28px] p-7 sm:p-8 shadow-2xl border border-black/[0.08] relative"
            >
              <button
                type="button"
                onClick={() => setIsSetupModalOpen(false)}
                className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full text-[#6E6E73] hover:text-[#1D1D1F] bg-[#F5F5F7] hover:bg-black/[0.08] transition-colors cursor-pointer"
                aria-label="Close setup modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 mb-5 pr-8">
                <div className="w-10 h-10 rounded-full bg-[#F5F5F7] text-[#1D1D1F] flex items-center justify-center shrink-0">
                  <Key className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                    Direct Email Delivery
                  </h4>
                  <p className="text-[12px] text-[#6E6E73]">
                    Deliver messages directly to {personal.contactEmail}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-[13px] text-[#6E6E73] leading-relaxed">
                <p>
                  By default, submitting the form opens Gmail Web Compose with
                  your message prefilled. To deliver form submissions silently
                  in the background, connect a free Web3Forms access key below.
                </p>

                <ol className="list-decimal list-inside space-y-1.5 text-[12px]">
                  <li>
                    Visit{' '}
                    <a
                      href="https://web3forms.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0071E3] hover:underline font-medium"
                    >
                      web3forms.com
                    </a>{' '}
                    and enter{' '}
                    <code className="font-mono-code text-[#1D1D1F]">
                      {personal.contactEmail}
                    </code>
                    .
                  </li>
                  <li>
                    Paste the Access Key received in your inbox into the field
                    below.
                  </li>
                </ol>

                <form onSubmit={handleSaveAccessKey} className="space-y-4 pt-2">
                  <div>
                    <label
                      htmlFor="web3forms-key"
                      className="block text-[12px] font-medium text-[#1D1D1F] mb-1.5"
                    >
                      Web3Forms Access Key
                    </label>
                    <input
                      id="web3forms-key"
                      type="text"
                      value={tempKeyInput}
                      onChange={(e) => setTempKeyInput(e.target.value)}
                      placeholder="12345678-abcd-1234-efgh-1234567890ab"
                      className="w-full px-4 py-2.5 bg-[#F5F5F7] border border-transparent rounded-2xl text-[13px] font-mono-code text-[#1D1D1F] focus:bg-white focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/15 transition-all"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <span className="text-[11px] text-[#86868B]">
                      Stored locally in your browser session.
                    </span>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#1D1D1F] hover:bg-black text-white font-medium text-[12px] transition-colors cursor-pointer"
                    >
                      {keySavedToast ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <span>Save Key</span>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
