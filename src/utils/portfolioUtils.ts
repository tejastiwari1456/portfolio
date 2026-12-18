import { Project, SkillCategory } from '../data/portfolioData';

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

/**
 * Validates the contact form fields.
 */
export function validateContactForm(data: ContactFormData): { isValid: boolean; errors: ValidationErrors } {
  const errors: ValidationErrors = {};

  const trimmedName = data.name.trim();
  if (!trimmedName) {
    errors.name = 'Please provide your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters long.';
  }

  const trimmedEmail = data.email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail) {
    errors.email = 'Please provide your email address.';
  } else if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Please provide a valid email address.';
  }

  const trimmedSubject = data.subject.trim();
  if (!trimmedSubject) {
    errors.subject = 'Please enter a subject.';
  } else if (trimmedSubject.length < 3) {
    errors.subject = 'Subject should be at least 3 characters.';
  }

  const trimmedMessage = data.message.trim();
  if (!trimmedMessage) {
    errors.message = 'Please write your message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters long.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

/**
 * Generates a clean mailto URL with properly URI-encoded subject and body.
 */
export function generateMailtoLink(recipientEmail: string, formData: ContactFormData): string {
  const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject.trim()}`);
  const bodyText = `Hi Tejas,\n\n${formData.message.trim()}\n\n---\nFrom: ${formData.name.trim()}\nEmail: ${formData.email.trim()}`;
  const body = encodeURIComponent(bodyText);

  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

/**
 * Generates a direct Gmail web compose link with prefilled recipient, subject, and body.
 * Opens directly in any browser without requiring an installed desktop email client.
 */
export function generateGmailWebLink(recipientEmail: string, formData: ContactFormData): string {
  const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject.trim()}`);
  const bodyText = `Hi Tejas,\n\n${formData.message.trim()}\n\n---\nFrom: ${formData.name.trim()}\nEmail: ${formData.email.trim()}`;
  const body = encodeURIComponent(bodyText);

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipientEmail)}&su=${subject}&body=${body}`;
}

/**
 * Generates a formatted plain-text draft for copying to clipboard.
 */
export function generateFormattedMessage(recipientEmail: string, formData: ContactFormData): string {
  return `To: ${recipientEmail}\nSubject: [Portfolio Inquiry] ${formData.subject.trim()}\nFrom: ${formData.name.trim()} <${formData.email.trim()}>\n\nMessage:\n${formData.message.trim()}`;
}

export interface DirectSubmitResult {
  success: boolean;
  message: string;
}

/**
 * Submits contact form data directly to Web3Forms API to send to recipient's email.
 */
export async function submitDirectMessage(
  recipientEmail: string,
  formData: ContactFormData,
  serviceKey?: string
): Promise<DirectSubmitResult> {
  const effectiveKey =
    serviceKey ||
    (typeof window !== 'undefined'
      ? (window as unknown as { __ENV_WEB3FORMS_KEY?: string }).__ENV_WEB3FORMS_KEY ||
        localStorage.getItem('portfolio_contact_key') ||
        ''
      : '');

  if (!effectiveKey) {
    return {
      success: false,
      message: 'No direct email service key configured yet.',
    };
  }

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: effectiveKey,
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: `[Portfolio Inquiry] ${formData.subject.trim()}`,
        message: formData.message.trim(),
        from_name: `${formData.name.trim()} (via Portfolio Website)`,
      }),
    });

    const data = await response.json();
    if (response.ok && data.success) {
      return {
        success: true,
        message: `Your message was delivered directly to ${recipientEmail}!`,
      };
    } else {
      return {
        success: false,
        message: data.message || 'Submission could not be completed via web API.',
      };
    }
  } catch (err: unknown) {
    return {
      success: false,
      message: err instanceof Error ? err.message : 'Network error during message delivery.',
    };
  }
}

export interface ContactSubmissionResult {
  success: boolean;
  message: string;
  delivery?: 'formspree' | 'web3forms' | 'recorded';
  errors?: ValidationErrors;
}

/**
 * Validates and submits a portfolio contact inquiry via a configured Formspree
 * endpoint or the backend /api/contact route.
 */
export async function submitContactForm(
  formData: ContactFormData,
  options?: {
    formspreeEndpoint?: string;
    apiEndpoint?: string;
  }
): Promise<ContactSubmissionResult> {
  const validation = validateContactForm(formData);
  if (!validation.isValid) {
    return {
      success: false,
      message: 'Please review the highlighted fields.',
      errors: validation.errors,
    };
  }

  const cleanedPayload = {
    name: formData.name.trim(),
    email: formData.email.trim(),
    subject: formData.subject.trim(),
    message: formData.message.trim(),
  };

  const formspreeEndpoint = options?.formspreeEndpoint?.trim();
  const targetUrl = formspreeEndpoint || options?.apiEndpoint || '/api/contact';
  const bodyPayload = formspreeEndpoint
    ? {
        ...cleanedPayload,
        _replyto: cleanedPayload.email,
        _subject: `[Portfolio] ${cleanedPayload.subject}`,
      }
    : cleanedPayload;

  try {
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(bodyPayload),
    });

    const data = (await response.json().catch(() => ({}))) as {
      ok?: boolean;
      success?: boolean;
      message?: string;
      error?: string;
      delivery?: 'formspree' | 'web3forms' | 'recorded';
      errors?: ValidationErrors;
    };

    if (!response.ok || data.success === false) {
      return {
        success: false,
        message:
          data.message ||
          data.error ||
          'Unable to deliver your message right now. Please try again.',
        errors: data.errors,
      };
    }

    return {
      success: true,
      delivery: formspreeEndpoint ? 'formspree' : data.delivery || 'recorded',
      message: data.message || 'Your message has been sent.',
    };
  } catch (err: unknown) {
    return {
      success: false,
      message:
        err instanceof Error
          ? err.message
          : 'Network error while sending your message.',
    };
  }
}

/**
 * Filters projects based on category or search query.
 */
export function filterProjects(projects: Project[], activeCategory: string, searchQuery: string = ''): Project[] {
  const query = searchQuery.trim().toLowerCase();

  return projects.filter(project => {
    const matchesCategory =
      activeCategory === 'All' ||
      (activeCategory === 'Featured' && project.featured) ||
      project.category.toLowerCase().includes(activeCategory.toLowerCase()) ||
      project.techStack.some(t => t.toLowerCase().includes(activeCategory.toLowerCase()));

    const matchesQuery =
      !query ||
      project.name.toLowerCase().includes(query) ||
      project.shortDescription.toLowerCase().includes(query) ||
      project.techStack.some(t => t.toLowerCase().includes(query));

    return matchesCategory && matchesQuery;
  });
}

/**
 * Filters skills categories based on a search term.
 */
export function filterSkillCategories(categories: SkillCategory[], search: string): SkillCategory[] {
  const query = search.trim().toLowerCase();
  if (!query) return categories;

  return categories
    .map(category => {
      const filteredSkills = category.skills.filter(
        skill =>
          skill.name.toLowerCase().includes(query) ||
          (skill.level && skill.level.toLowerCase().includes(query)) ||
          category.title.toLowerCase().includes(query)
      );

      return {
        ...category,
        skills: filteredSkills
      };
    })
    .filter(cat => cat.skills.length > 0);
}

/**
 * Normalizes a score or CGPA to a display percentage for visual bars.
 */
export function normalizeScorePercentage(scoreStr: string): number {
  if (scoreStr.endsWith('%')) {
    const val = parseFloat(scoreStr.replace('%', ''));
    return isNaN(val) ? 0 : Math.min(100, Math.max(0, val));
  }
  const normalized = scoreStr.includes('/') ? scoreStr.split('/')[0] : scoreStr;
  const num = parseFloat(normalized);
  if (!isNaN(num) && num <= 10) {
    // 10-point CGPA scale
    return Math.min(100, Math.round((num / 10) * 100));
  }
  return 0;
}

/**
 * Curated engineering role identities for the Hero typographic transition.
 */
export const HERO_ROLE_TITLES: readonly string[] = [
  'Full-Stack Software Developer',
  'Java & Algorithms Engineer',
  'AI-Integrated Systems Builder',
  'Backend & PostgreSQL Architect',
];

/**
 * Cycles cleanly to the next role index in a circular list.
 */
export function getNextRoleIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return ((currentIndex % total) + total + 1) % total;
}

export interface SectionBounds {
  id: string;
  top: number;
  height: number;
}

/**
 * Determines which section is currently active given scroll position and offsets.
 */
export function resolveActiveSection(
  sections: SectionBounds[],
  scrollY: number,
  offset: number = 140
): string {
  if (sections.length === 0) return 'hero';
  const cursor = scrollY + offset;

  for (const section of sections) {
    if (cursor >= section.top && cursor < section.top + section.height) {
      return section.id;
    }
  }

  const last = sections[sections.length - 1];
  if (cursor >= last.top) {
    return last.id;
  }
  return sections[0].id;
}

/**
 * Safely steps a slideshow index forward or backward with clean wrap-around.
 */
export function getWrappedSlideIndex(
  currentIndex: number,
  delta: number,
  total: number
): number {
  if (total <= 0) return 0;
  return (((currentIndex + delta) % total) + total) % total;
}

/**
 * Formats a zero-based slide index and count into a tabular "01 / 08" string.
 */
export function formatSlideCounter(index: number, total: number): string {
  if (total <= 0) return '00 / 00';
  const clamped = Math.min(Math.max(0, index), total - 1);
  const currentStr = String(clamped + 1).padStart(2, '0');
  const totalStr = String(total).padStart(2, '0');
  return `${currentStr} / ${totalStr}`;
}

/**
 * Resolves horizontal swipe drag offset & velocity into a slide delta (-1, 0, or 1).
 * Swiping left advances forward (+1); swiping right steps backward (-1).
 */
export function resolveSwipeDirection(
  offsetX: number,
  velocityX: number,
  distanceThreshold: number = 48,
  velocityThreshold: number = 350
): -1 | 0 | 1 {
  const swipePower = Math.abs(offsetX) * Math.abs(velocityX);
  if (
    offsetX <= -distanceThreshold ||
    velocityX <= -velocityThreshold ||
    (offsetX < -20 && swipePower > 9000)
  ) {
    return 1;
  }
  if (
    offsetX >= distanceThreshold ||
    velocityX >= velocityThreshold ||
    (offsetX > 20 && swipePower > 9000)
  ) {
    return -1;
  }
  return 0;
}

export interface EngineeringSequenceStep {
  id: string;
  stage: string;
  snippet: string;
  stackLabel: string;
}

/**
 * Curated real engineering workflow steps displayed inside the Hero dossier.
 */
export const HERO_ENGINEERING_SEQUENCES: readonly EngineeringSequenceStep[] = [
  {
    id: 'frontend',
    stage: 'Frontend Architecture',
    snippet: 'render(<SimulationCanvas mode="optics" typed />)',
    stackLabel: 'React.js · TypeScript · Tailwind CSS',
  },
  {
    id: 'backend',
    stage: 'Auth & REST Security',
    snippet: 'verifyJWT(token, { rbac: "instructor" })',
    stackLabel: 'Node.js · Express.js · bcrypt · RBAC',
  },
  {
    id: 'database',
    stage: 'Database & SQL',
    snippet: 'SELECT id, score FROM viva_sessions LIMIT 20;',
    stackLabel: 'PostgreSQL · MySQL · Supabase',
  },
  {
    id: 'ai',
    stage: 'AI Evaluation Pipeline',
    snippet: 'await evaluateTranscript(answer, rubric)',
    stackLabel: 'Gemini API · OpenAI API · Automated Grading',
  },
];

export interface PaperFoldTransform {
  rotateXDeg: number;
  creaseShadowOpacity: number;
  unfoldPercent: number;
}

/**
 * Maps a normalized scroll/interaction progress [0..1] into deterministic 3D paper-fold angles.
 */
export function computePaperFoldState(progress: number): PaperFoldTransform {
  const clamped = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
  const rotateXDeg = Number(((-22) * (1 - clamped)).toFixed(2));
  const creaseShadowOpacity = Number((0.18 * (1 - clamped)).toFixed(3));
  const unfoldPercent = Math.round(clamped * 100);

  return {
    rotateXDeg,
    creaseShadowOpacity,
    unfoldPercent,
  };
}

export type DomainBackdropVariant =
  | 'neural-attention'
  | 'ast-complexity'
  | 'microservice-mesh'
  | 'gradient-descent'
  | 'transformer-tokens'
  | 'socket-handshake';

export interface DomainBackdropMeta {
  variant: DomainBackdropVariant;
  domain: 'AI / ML' | 'Software Engineering' | 'AI & Systems';
  conceptTitle: string;
}

export const DOMAIN_BACKDROP_CONCEPTS: readonly DomainBackdropMeta[] = [
  {
    variant: 'neural-attention',
    domain: 'AI / ML',
    conceptTitle: 'Neural Network & Self-Attention Matrix',
  },
  {
    variant: 'ast-complexity',
    domain: 'Software Engineering',
    conceptTitle: 'Binary AST & Algorithmic Complexity Orbitals',
  },
  {
    variant: 'microservice-mesh',
    domain: 'AI & Systems',
    conceptTitle: 'Distributed Microservice & Inference Pipeline',
  },
  {
    variant: 'gradient-descent',
    domain: 'AI / ML',
    conceptTitle: 'Gradient Descent Loss Landscape Contours',
  },
  {
    variant: 'transformer-tokens',
    domain: 'AI / ML',
    conceptTitle: 'Transformer Token Stream & Attention Arcs',
  },
  {
    variant: 'socket-handshake',
    domain: 'Software Engineering',
    conceptTitle: 'Encrypted TLS Handshake & Packet Stream',
  },
];

export function getDomainBackdropConcept(
  variant: DomainBackdropVariant
): DomainBackdropMeta {
  return (
    DOMAIN_BACKDROP_CONCEPTS.find((c) => c.variant === variant) ??
    DOMAIN_BACKDROP_CONCEPTS[0]
  );
}


