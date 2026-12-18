import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateContactForm,
  submitContactForm,
  generateMailtoLink,
  generateGmailWebLink,
  generateFormattedMessage,
  filterProjects,
  normalizeScorePercentage,
  HERO_ROLE_TITLES,
  getNextRoleIndex,
  resolveActiveSection,
  getWrappedSlideIndex,
  formatSlideCounter,
  resolveSwipeDirection,
  HERO_ENGINEERING_SEQUENCES,
  computePaperFoldState,
  DOMAIN_BACKDROP_CONCEPTS,
  getDomainBackdropConcept,
} from './portfolioUtils';
import { PORTFOLIO_DATA } from '../data/portfolioData';

test('validateContactForm rejects empty submissions', () => {
  const result = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactForm validates email format correctly', () => {
  const badEmail = validateContactForm({
    name: 'Sarah Connor',
    email: 'not-an-email',
    subject: 'Internship Role',
    message: 'Hello Tejas, we would like to interview you for an SDE position.'
  });
  assert.equal(badEmail.isValid, false);
  assert.equal(badEmail.errors.email, 'Please provide a valid email address.');

  const goodData = validateContactForm({
    name: 'Sarah Connor',
    email: 'sarah.connor@cyberdyne.io',
    subject: 'Software Engineering Internship Opportunity',
    message: 'Hello Tejas, we reviewed your SimLab project and want to schedule a call.'
  });
  assert.equal(goodData.isValid, true);
  assert.equal(Object.keys(goodData.errors).length, 0);
});

test('generateMailtoLink creates correctly formatted URL with encoded parameters', () => {
  const link = generateMailtoLink('tejastiwari724@gmail.com', {
    name: 'Alex Rivera',
    email: 'alex@tech.co',
    subject: 'Full Stack Interview',
    message: 'Looking forward to discussing your background!'
  });

  assert.ok(link.startsWith('mailto:tejastiwari724@gmail.com?'));
  assert.ok(link.includes('subject=%5BPortfolio%20Inquiry%5D%20Full%20Stack%20Interview'));
  assert.ok(link.includes('Alex%20Rivera'));
  assert.ok(link.includes('alex%40tech.co'));
});

test('generateGmailWebLink creates valid web compose URL for in-browser emailing', () => {
  const gmailLink = generateGmailWebLink('tejastiwari724@gmail.com', {
    name: 'Sarah Connor',
    email: 'sarah@robotics.ai',
    subject: 'SDE Role',
    message: 'We loved your SimLab project.'
  });

  assert.ok(gmailLink.startsWith('https://mail.google.com/mail/?view=cm&fs=1'));
  assert.ok(gmailLink.includes('to=tejastiwari724%40gmail.com'));
  assert.ok(gmailLink.includes('su=%5BPortfolio%20Inquiry%5D%20SDE%20Role'));
  assert.ok(gmailLink.includes('Sarah%20Connor'));
});

test('generateFormattedMessage produces structured plain-text draft', () => {
  const text = generateFormattedMessage('tejastiwari724@gmail.com', {
    name: 'Alex Rivera',
    email: 'alex@tech.co',
    subject: 'Internship Offer',
    message: 'We are pleased to offer you an internship.'
  });

  assert.ok(text.includes('To: tejastiwari724@gmail.com'));
  assert.ok(text.includes('Subject: [Portfolio Inquiry] Internship Offer'));
  assert.ok(text.includes('From: Alex Rivera <alex@tech.co>'));
  assert.ok(text.includes('We are pleased to offer you an internship.'));
});

test('filterProjects correctly filters by category and search keyword', () => {
  const allProjects = [...PORTFOLIO_DATA.featuredProjects, ...PORTFOLIO_DATA.miniProjects];

  const featuredOnly = filterProjects(allProjects, 'Featured');
  assert.equal(featuredOnly.length, 2);
  assert.ok(featuredOnly.every(p => p.featured));

  const supabaseProjects = filterProjects(allProjects, 'All', 'Supabase');
  assert.equal(supabaseProjects.length, 1);
  assert.equal(supabaseProjects[0].name, 'AI Interview System');

  const geminiProjects = filterProjects(allProjects, 'All', 'Gemini');
  assert.equal(geminiProjects.length, 1);
  assert.equal(geminiProjects[0].name, 'SimLab Competency Hub');

  const emptyMatch = filterProjects(allProjects, 'All', 'NonExistentTechKeyword999');
  assert.equal(emptyMatch.length, 0);
});

test('normalizeScorePercentage calculates valid percentages', () => {
  assert.equal(normalizeScorePercentage('95%'), 95);
  assert.equal(normalizeScorePercentage('93%'), 93);
  assert.equal(normalizeScorePercentage('8.43/10'), 84);
  assert.equal(normalizeScorePercentage('8.43'), 84);
  assert.equal(normalizeScorePercentage('10.0'), 100);
});

test('getNextRoleIndex wraps circularly across hero roles', () => {
  assert.equal(HERO_ROLE_TITLES.length, 4);
  assert.equal(getNextRoleIndex(0, 4), 1);
  assert.equal(getNextRoleIndex(3, 4), 0);
  assert.equal(getNextRoleIndex(0, 0), 0);
});

test('resolveActiveSection identifies the current section accurately', () => {
  const bounds = [
    { id: 'hero', top: 0, height: 800 },
    { id: 'about', top: 800, height: 700 },
    { id: 'skills', top: 1500, height: 900 },
    { id: 'contact', top: 2400, height: 600 },
  ];
  assert.equal(resolveActiveSection(bounds, 0, 120), 'hero');
  assert.equal(resolveActiveSection(bounds, 750, 120), 'about');
  assert.equal(resolveActiveSection(bounds, 1500, 120), 'skills');
  assert.equal(resolveActiveSection(bounds, 3100, 120), 'contact');
});

test('getWrappedSlideIndex and formatSlideCounter handle flagship slideshows accurately', () => {
  assert.equal(getWrappedSlideIndex(0, 1, 8), 1);
  assert.equal(getWrappedSlideIndex(7, 1, 8), 0);
  assert.equal(getWrappedSlideIndex(0, -1, 8), 7);
  assert.equal(getWrappedSlideIndex(0, -1, 4), 3);
  assert.equal(getWrappedSlideIndex(2, 1, 0), 0);

  assert.equal(formatSlideCounter(0, 8), '01 / 08');
  assert.equal(formatSlideCounter(3, 4), '04 / 04');
  assert.equal(formatSlideCounter(0, 0), '00 / 00');

  const simlab = PORTFOLIO_DATA.featuredProjects.find(p => p.id === 'simlab-competency-hub');
  const interview = PORTFOLIO_DATA.featuredProjects.find(p => p.id === 'ai-interview-system');
  assert.equal(simlab?.slides?.length, 8);
  assert.equal(interview?.slides?.length, 4);
  assert.ok(simlab?.slides?.every(s => s.src.startsWith('/assets/aistudio/')));
  assert.ok(interview?.slides?.every(s => s.src.startsWith('/assets/aistudio/')));
});

test('resolveSwipeDirection maps swipe offsets and velocities accurately', () => {
  assert.equal(resolveSwipeDirection(-60, 0), 1);
  assert.equal(resolveSwipeDirection(60, 0), -1);
  assert.equal(resolveSwipeDirection(-15, -420), 1);
  assert.equal(resolveSwipeDirection(15, 420), -1);
  assert.equal(resolveSwipeDirection(12, 40), 0);
  assert.equal(resolveSwipeDirection(-10, -20), 0);
});

test('portfolioData includes updated resume PDF and newly added AI/ML certificates', () => {
  assert.equal(PORTFOLIO_DATA.personal.resumeUrl, '/assets/aistudio/tejas_resume_15ab8ba6.pdf');
  assert.equal(PORTFOLIO_DATA.certifications.length, 7);

  const awsCert = PORTFOLIO_DATA.certifications.find(c => c.id === 'aws-academy-ml-foundations');
  const courseraCert = PORTFOLIO_DATA.certifications.find(c => c.id === 'coursera-supervised-ml');
  const oracleAiCert = PORTFOLIO_DATA.certifications.find(c => c.id === 'oracle-oci-ai-foundations');

  assert.ok(awsCert);
  assert.equal(awsCert.verificationUrl, 'https://www.credly.com/go/ai267r7b');
  assert.equal(
    awsCert.assetUrl,
    '/assets/aistudio/AWS_Academy_Graduate___Machine_Learning_Foundations___Training_Badge_Badge20261126-21-wftepu_308c6811.pdf'
  );

  assert.ok(courseraCert);
  assert.equal(courseraCert.verificationUrl, 'https://coursera.org/verify/JN0W1X76Q2H2');
  assert.equal(courseraCert.assetUrl, '/assets/aistudio/Supervised_Machine_Learning_3e30f01e.pdf');

  assert.ok(oracleAiCert);
  assert.equal(oracleAiCert.credentialId, '102724677OCI26AICFA');
  assert.equal(
    oracleAiCert.verificationUrl,
    'https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=BCAD53626DBF0B1050E0B97AB957B7E2E77BEDE21D84F204A635B5632FF99C09'
  );
  assert.equal(oracleAiCert.assetUrl, '/assets/aistudio/ociai_certificate_02cb0f84.webp');
  assert.equal(oracleAiCert.assetType, 'image');
});

test('HERO_ENGINEERING_SEQUENCES and computePaperFoldState behave deterministically', () => {
  assert.equal(HERO_ENGINEERING_SEQUENCES.length, 4);
  assert.ok(HERO_ENGINEERING_SEQUENCES.every((step) => step.stage && step.snippet && step.stackLabel));

  const folded = computePaperFoldState(0);
  assert.equal(folded.rotateXDeg, -22);
  assert.equal(folded.creaseShadowOpacity, 0.18);
  assert.equal(folded.unfoldPercent, 0);

  const half = computePaperFoldState(0.5);
  assert.equal(half.rotateXDeg, -11);
  assert.equal(half.unfoldPercent, 50);

  const unfolded = computePaperFoldState(1);
  assert.equal(unfolded.rotateXDeg, 0);
  assert.equal(unfolded.creaseShadowOpacity, 0);
  assert.equal(unfolded.unfoldPercent, 100);

  const clampedHigh = computePaperFoldState(2.4);
  assert.equal(clampedHigh.unfoldPercent, 100);
  const clampedNaN = computePaperFoldState(Number.NaN);
  assert.equal(clampedNaN.unfoldPercent, 0);
});

test('DOMAIN_BACKDROP_CONCEPTS defines distinct SWE, ML, and AI backdrop concepts per section', () => {
  assert.equal(DOMAIN_BACKDROP_CONCEPTS.length, 6);
  const variants = new Set(DOMAIN_BACKDROP_CONCEPTS.map((c) => c.variant));
  assert.equal(variants.size, 6);

  const neural = getDomainBackdropConcept('neural-attention');
  assert.equal(neural.domain, 'AI / ML');
  const handshake = getDomainBackdropConcept('socket-handshake');
  assert.equal(handshake.domain, 'Software Engineering');
});

test('submitContactForm blocks invalid payloads before making network calls', async () => {
  let called = false;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    called = true;
    return new Response('{}', { status: 200 });
  }) as typeof fetch;

  try {
    const res = await submitContactForm({
      name: 'A',
      email: 'invalid',
      subject: 'Hi',
      message: 'short',
    });
    assert.equal(res.success, false);
    assert.equal(called, false);
    assert.ok(res.errors?.name);
    assert.ok(res.errors?.email);
    assert.ok(res.errors?.subject);
    assert.ok(res.errors?.message);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('submitContactForm sends valid data to /api/contact and returns server confirmation', async () => {
  let capturedUrl = '';
  let capturedMethod = '';
  let capturedBody = '';
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    capturedUrl = String(input);
    capturedMethod = init?.method || 'GET';
    capturedBody = String(init?.body || '');
    return new Response(
      JSON.stringify({
        success: true,
        delivery: 'recorded',
        message: 'Message delivered.',
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }) as typeof fetch;

  try {
    const res = await submitContactForm({
      name: 'Alex Rivera',
      email: 'alex@company.com',
      subject: 'SDE 2026 Internship',
      message: 'We would love to invite you for an interview next week.',
    });
    assert.equal(res.success, true);
    assert.equal(res.delivery, 'recorded');
    assert.equal(capturedUrl, '/api/contact');
    assert.equal(capturedMethod, 'POST');
    const parsed = JSON.parse(capturedBody) as Record<string, string>;
    assert.equal(parsed.name, 'Alex Rivera');
    assert.equal(parsed.email, 'alex@company.com');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

