/**
 * Legal pages (/privacy, /terms, /refunds, /accessibility). General terms for an
 * online tutoring platform: have them reviewed by counsel and update LEGAL_LAST_UPDATED
 * whenever the wording changes. Rendered by components/site/LegalPage.tsx.
 */
import { ROUTES } from './routes';
import { CONTACT_EMAIL, type SiteLink } from './site-content';

export type LegalSection = { heading: string; paragraphs?: string[]; bullets?: string[] };
export type LegalDoc = {
  title: string;
  /** Breadcrumb / footer label. */
  label: string;
  path: string;
  metaDescription: string;
  intro: string;
  sections: LegalSection[];
};
export type LegalDocKey = 'privacy' | 'terms' | 'refunds' | 'accessibility';

/** ISO date shown as "Last updated" on every legal page. */
export const LEGAL_LAST_UPDATED = '2026-11-30';

const CONTACT_LINE = `Email ${CONTACT_EMAIL} and we will reply within one business day.`;

export const LEGAL_DOCS: Record<LegalDocKey, LegalDoc> = {
  privacy: {
    title: 'Privacy Policy',
    label: 'Privacy',
    path: ROUTES.privacy,
    metaDescription:
      'How Delta Tutors collects, uses and protects personal information from students, parents and visitors to our online tutoring platform.',
    intro:
      'This policy explains what personal information Delta Tutors ("we", "us") collects when you use our website, online tutoring sessions, practice tests and courses (the "Services"), how we use it, and the choices you have.',
    sections: [
      {
        heading: 'Information we collect',
        bullets: [
          'Account details: name, email address and sign-in information when you create an account.',
          'Learning data: practice test answers, scores, quiz results, course progress and notes from tutoring sessions.',
          'Messages: what you send us through contact forms, email or chat, such as the student’s grade, subjects and goals.',
          'Payment details: handled by our payment processor. We receive a confirmation and the last digits of the card, never the full card number.',
          'Usage data: pages visited, device and browser type, approximate location from IP address, and how the site is used, collected with cookies and similar tools.',
        ],
      },
      {
        heading: 'How we use it',
        bullets: [
          'To provide the Services: run practice tests and score reports, match students with tutors and schedule sessions.',
          'To send progress reports and updates to the student and, where applicable, their parent or guardian.',
          'To answer questions, process payments and manage subscriptions.',
          'To improve the platform, fix problems and keep the Services secure.',
          'To send occasional news about our Services. You can unsubscribe at any time.',
        ],
      },
      {
        heading: 'Who we share it with',
        paragraphs: [
          'We do not sell personal information. We share it only with service providers that help us run the Services, under contracts that limit how they use it: account sign-in (Clerk), payments (Stripe), hosting, database and file storage, email delivery, and analytics (Google Analytics, Microsoft Clarity). Tutors see the information they need to teach their students.',
          'We may also disclose information when required by law, to protect the safety of our users, or as part of a merger or sale of the business, in which case this policy continues to apply.',
        ],
      },
      {
        heading: 'Students under 18',
        paragraphs: [
          'Our Services are designed for high school students. Students under 18 should use them with the permission of a parent or guardian, and we do not knowingly collect personal information from children under 13. If you believe a child under 13 has given us information, contact us and we will delete it.',
        ],
      },
      {
        heading: 'Cookies and analytics',
        paragraphs: [
          'We use cookies to keep you signed in and to understand how the site is used. You can block or delete cookies in your browser settings; some features, such as signing in, may not work without them.',
        ],
      },
      {
        heading: 'How long we keep it',
        paragraphs: [
          'We keep account and learning data while your account is active and for a reasonable period afterwards so you can return to your progress. Payment records are kept as long as tax and accounting law requires. You can ask us to delete your account at any time.',
        ],
      },
      {
        heading: 'Your choices and rights',
        paragraphs: [
          'Depending on where you live (for example in Canada or in US states such as California), you may have the right to access, correct, download or delete your personal information, and to object to certain uses. Parents may make these requests on behalf of their child. To make a request, contact us using the details below; we may need to confirm your identity first.',
        ],
      },
      {
        heading: 'Security and international transfers',
        paragraphs: [
          'We use encryption in transit, access controls and reputable providers to protect your information. No system is completely secure, so please use a strong password and tell us about any suspected misuse. Our providers may store and process data in the United States, Canada and other countries.',
        ],
      },
      {
        heading: 'Changes and contact',
        paragraphs: [
          'We may update this policy and will change the date above when we do. For significant changes we will notify account holders by email.',
          `Questions or requests: ${CONTACT_LINE}`,
        ],
      },
    ],
  },

  terms: {
    title: 'Terms of Service',
    label: 'Terms',
    path: ROUTES.terms,
    metaDescription:
      'The terms that apply when you use Delta Tutors online tutoring, practice tests and courses, including accounts, payments, sessions and acceptable use.',
    intro:
      'These terms apply to your use of the Delta Tutors website, live tutoring sessions, practice tests and courses (the "Services"). By creating an account or using the Services, you agree to them. If you are under 18, a parent or guardian must agree on your behalf.',
    sections: [
      {
        heading: 'Accounts',
        bullets: [
          'You must give accurate information and keep your sign-in details private. You are responsible for activity on your account.',
          'Accounts are for one student. Do not share access or resell the Services.',
          'Students under 13 may not create an account.',
        ],
      },
      {
        heading: 'The Services',
        paragraphs: [
          'We provide live 1:1 online tutoring, full-length practice tests, quizzes, courses and related study material. We may update, add or remove features over time. Practice test scores are estimates and are not official scores.',
          'We do not guarantee any particular score, grade or admission result. Results depend on the student’s effort, starting point and many factors outside our control.',
        ],
      },
      {
        heading: 'Plans, payments and renewals',
        bullets: [
          'Prices are shown in US dollars and charged through our payment processor. Taxes may apply.',
          'Monthly plans renew automatically each month until cancelled. You can cancel at any time and the plan stays active until the end of the paid period.',
          'One-time purchases such as courses give access for the period shown on the course page.',
          'Refunds are covered by our Refund Policy.',
        ],
      },
      {
        heading: 'Tutoring sessions',
        bullets: [
          'Sessions are booked at agreed times. Please give at least 24 hours’ notice to reschedule; sessions missed without notice may count as used.',
          'If a tutor has to cancel, we will reschedule the session at no cost.',
          'Sessions may be recorded only with the consent of the student and, for minors, a parent or guardian.',
        ],
      },
      {
        heading: 'Acceptable use',
        bullets: [
          'Do not copy, share or sell our questions, tests, videos or course material outside your own studies.',
          'Do not use the Services to cheat on any official exam or school assessment.',
          'Do not harass tutors or other users, upload harmful content, or try to disrupt or break into the platform.',
        ],
      },
      {
        heading: 'Content and trademarks',
        paragraphs: [
          'The Services and their content, including questions, explanations, videos and design, belong to Delta Tutors or its licensors and are licensed to you for personal, non-commercial study only.',
          'SAT® and AP® are registered trademarks of College Board. ACT® is a registered trademark of ACT, Inc. Neither is affiliated with or endorses Delta Tutors.',
        ],
      },
      {
        heading: 'Disclaimers and liability',
        paragraphs: [
          'The Services are provided "as is". To the extent the law allows, we are not liable for indirect or consequential losses, and our total liability for any claim is limited to the amount you paid us in the three months before the claim. Nothing in these terms limits rights you have under consumer protection law.',
        ],
      },
      {
        heading: 'Suspension and termination',
        paragraphs: [
          'You may close your account at any time. We may suspend or close accounts that break these terms, after notice where reasonable.',
        ],
      },
      {
        heading: 'Changes and contact',
        paragraphs: [
          'We may update these terms and will change the date above when we do. Continuing to use the Services after a change means you accept the updated terms.',
          `Questions about these terms: ${CONTACT_LINE}`,
        ],
      },
    ],
  },

  refunds: {
    title: 'Refund Policy',
    label: 'Refunds',
    path: ROUTES.refunds,
    metaDescription: 'How cancellations and refunds work for Delta Tutors monthly tutoring plans, single sessions and courses.',
    intro:
      'We want every family to know exactly what they are paying for. Every plan starts with a free diagnostic and consultation, so you can meet a tutor before you pay.',
    sections: [
      {
        heading: 'Monthly tutoring plans',
        bullets: [
          'You can cancel at any time from your account or by contacting us. Cancellation stops the next renewal.',
          'Payments already made are not refunded, and your plan stays active until the end of the paid month.',
        ],
      },
      {
        heading: 'Single sessions',
        paragraphs: [
          'Sessions cancelled with at least 24 hours’ notice can be rescheduled. Sessions missed without notice are not refunded.',
        ],
      },
      {
        heading: 'Courses and test packs',
        paragraphs: [
          'Course and test pack purchases give immediate access to digital content and are non-refundable once access has been given.',
        ],
      },
      {
        heading: 'When we will refund',
        bullets: [
          'You were charged twice or charged in error.',
          'We could not deliver a paid session and could not reschedule it.',
          'A refund is required by the consumer protection law that applies to you.',
        ],
      },
      {
        heading: 'How to ask',
        paragraphs: [
          `${CONTACT_LINE} Include the account email and the date of the charge. Approved refunds go back to the original payment method within 5–10 business days.`,
        ],
      },
    ],
  },

  accessibility: {
    title: 'Accessibility Statement',
    label: 'Accessibility',
    path: ROUTES.accessibility,
    metaDescription: 'Delta Tutors’ commitment to an accessible website and learning platform, and how to report an accessibility problem.',
    intro:
      'We want every student to be able to use Delta Tutors, including students who use assistive technology. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA.',
    sections: [
      {
        heading: 'What we do',
        bullets: [
          'Pages can be used with a keyboard, with a visible focus outline on links, buttons and form fields.',
          'Text and buttons are designed to meet AA colour contrast.',
          'Images have text alternatives, and pages use headings and landmarks for screen readers.',
          'The site works when zoomed to 200% and on small screens.',
        ],
      },
      {
        heading: 'Known limitations',
        paragraphs: [
          'Some parts of the platform rely on third-party tools, such as the embedded graphing calculator and video players, which we do not fully control. Some older guides and course material may not yet meet every guideline; we fix these as we find them.',
        ],
      },
      {
        heading: 'Exam accommodations',
        paragraphs: [
          'If a student has approved testing accommodations such as extended time, tell your tutor and we will set up practice to match.',
        ],
      },
      {
        heading: 'Report a problem',
        paragraphs: [
          `If something on the site is hard to use, ${CONTACT_LINE.charAt(0).toLowerCase()}${CONTACT_LINE.slice(1)} Tell us the page and what happened, and we will help you get what you need in another way while we fix it.`,
        ],
      },
    ],
  },
};

/** Footer bottom row, in this order. */
export const LEGAL_LINKS: SiteLink[] = (['privacy', 'terms', 'refunds', 'accessibility'] as const).map((k) => ({
  label: LEGAL_DOCS[k].label,
  href: LEGAL_DOCS[k].path,
}));
