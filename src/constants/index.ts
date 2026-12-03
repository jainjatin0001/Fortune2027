import { ROUTES } from './routes';

export * from './routes';
export * from './site-content';

export const APP_NAME = 'Delta Tutors';

// Resolve the canonical site URL. Prefer an explicit env var; on Vercel fall
// back to the auto-provided production domain so localhost never leaks into
// production metadata / sitemap / robots. Only default to localhost in dev.
const PRODUCTION_URL = 'https://www.deltatutors.us';

function resolveAppUrl(): string {
  if (process.env.NEXT_PUBLIC_APP_URL) return process.env.NEXT_PUBLIC_APP_URL;
  if (process.env.VERCEL_ENV === 'production') return PRODUCTION_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.NEXT_PUBLIC_VERCEL_URL)
    return `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`;
  return 'http://localhost:3000';
}

export const APP_URL = resolveAppUrl();
export const APP_DESCRIPTION =
  'Premium SAT, ACT, AP, and Coding prep platform for students in the United States and Canada.';

// School year labels come from the exam data files, so a yearly update is one file per exam.
import { SAT_SCHOOL_YEAR } from '@/lib/exams/sat-dates';
import { ACT_SCHOOL_YEAR } from '@/lib/exams/act-dates';

export type ExamToolLink = {
  kind: 'dates' | 'calculator';
  label: string;
  href: string;
  description: string;
  ctaLabel: string;
  /** Line under the card title. Test dates cards show the live "Next SAT/ACT" countdown instead when available. */
  tagline: string;
};

/**
 * Free exam tool pages. Single source for the navbar dropdowns, footer,
 * tool cards and sitemap: add a tool here and it shows up everywhere.
 */
export const EXAM_TOOL_LINKS: Record<'sat' | 'act', ExamToolLink[]> = {
  sat: [
    {
      kind: 'dates',
      label: `SAT Test Dates ${SAT_SCHOOL_YEAR}`,
      href: ROUTES.satDates,
      description: 'Every SAT date with registration deadlines, score release dates and a study plan for each.',
      ctaLabel: 'See test dates',
      tagline: `Official College Board dates · ${SAT_SCHOOL_YEAR}`,
    },
    {
      kind: 'calculator',
      label: 'SAT Score Calculator',
      href: ROUTES.satCalculator,
      description: 'Superscore your attempts and estimate your score from your practice test results.',
      ctaLabel: 'Try the calculator',
      tagline: 'Instant results · Free, no sign-up',
    },
  ],
  act: [
    {
      kind: 'dates',
      label: `ACT Test Dates ${ACT_SCHOOL_YEAR}`,
      href: ROUTES.actDates,
      description: 'US and Canadian ACT dates with registration deadlines, score release dates and a study plan for each.',
      ctaLabel: 'See test dates',
      tagline: 'Official ACT dates · US & Canada',
    },
    {
      kind: 'calculator',
      label: 'ACT Score Calculator',
      href: ROUTES.actCalculator,
      description: 'Superscore your attempts and estimate your composite from your practice test results.',
      ctaLabel: 'Try the calculator',
      tagline: 'Instant results · Free, no sign-up',
    },
  ],
};

export const ALL_EXAM_TOOL_LINKS = [...EXAM_TOOL_LINKS.sat, ...EXAM_TOOL_LINKS.act];

export type PricingPlan = {
  id: 'foundation' | 'scholar' | 'elite';
  name: string;
  /** Live 1:1 hours a month: drives the effective hourly rate shown on the site. */
  sessionsPerMonth: number;
  price: number;
  /** Shown on the plan card and sent to Stripe as the product description. */
  description: string;
  billingPeriod: 'monthly';
  isPopular?: boolean;
  features: string[];
};

/** Monthly tutoring plans. Single source for the pricing page, home price rows and Stripe checkout. */
export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'foundation',
    name: 'Foundation',
    sessionsPerMonth: 4,
    price: Number(process.env.NEXT_PUBLIC_PRICE_FOUNDATION ?? 229),
    description: 'For students starting their prep.',
    billingPeriod: 'monthly',
    features: [
      '4 live 1:1 sessions (1 hr each)',
      'Email help, 48 hr reply',
      'Monthly progress report',
      'Study resource library',
      'Free diagnostic session to start',
    ],
  },
  {
    id: 'scholar',
    name: 'Scholar',
    sessionsPerMonth: 8,
    price: Number(process.env.NEXT_PUBLIC_PRICE_SCHOLAR ?? 429),
    description: 'The full program for steady score gains.',
    billingPeriod: 'monthly',
    isPopular: true,
    features: [
      '8 live 1:1 sessions (1 hr each)',
      'WhatsApp help, 24 hr reply',
      'Weekly parent report',
      '1 full mock test a month with review',
      'Custom practice set after each session',
      'Priority scheduling',
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    sessionsPerMonth: 12,
    price: Number(process.env.NEXT_PUBLIC_PRICE_ELITE ?? 629),
    description: 'For top-score targets and selective colleges.',
    billingPeriod: 'monthly',
    features: [
      '12 live 1:1 sessions (1 hr each)',
      'WhatsApp help, same day',
      'Weekly detailed report',
      '2 full mock tests a month with review',
      'Custom study roadmap',
      'College application test strategy call',
    ],
  },
];

/**
 * The 1:1 live tutoring hourly price: "from $X / hour" across the site and the Pay as you go plan.
 * Set NEXT_PUBLIC_PRICE_HOURLY in Vercel to change it everywhere (needs a redeploy: NEXT_PUBLIC_ values are built in).
 */
export const HOURLY_RATE = Number(process.env.NEXT_PUBLIC_PRICE_HOURLY ?? 60);

/** Plan price ÷ sessions, rounded: "$56 per hour". */
export const effectiveHourlyRate = (plan: { price: number; sessionsPerMonth: number }) =>
  Math.round(plan.price / plan.sessionsPerMonth);
export const SUBJECT_COLORS: Record<string, string> = {
  SAT_PREP: 'var(--color-sat)',
  ACT_PREP: 'var(--color-act)',
  AP_EXAM: 'var(--color-ap)',
  CODING: 'var(--color-coding)',
  HIGH_SCHOOL: 'var(--color-highschool)',
};
