/**
 * Public site copy and lists: one file for everything the marketing pages say.
 * Pages and components import from here (or via '@/constants') and only render.
 * Paths come from ROUTES; prices and plans live in constants/index.ts (also used by checkout).
 */
import type { FaqItem } from '@/components/site/Faq';
import type { NumberedItem } from '@/components/site/NumberedList';
import type { Step } from '@/components/site/Steps';
import { ACT_SCHOOL_YEAR } from '@/lib/exams/act-dates';
import { EXAMS, GUEST_DASHBOARD_PATH } from '@/lib/exams';
import { ROUTES } from './routes';

/** A link; with `signedOutHref`, guests go there instead of `href` (rendered by AuthLink). */
export type SiteLink = { label: string; href: string; signedOutHref?: string };

/**
 * The free SAT diagnostic: signed-in students go straight to the mock test; guests land on the
 * dashboard preview (greyed dashboard with the sign-up card) and reach their dashboard after signing up.
 */
export const SAT_DIAGNOSTIC_LINK = { href: EXAMS.sat.mockTestPath, signedOutHref: GUEST_DASHBOARD_PATH };

/** Sample term plan card (high school hero). */
export type TermPlan = {
  kicker: string;
  badge: string;
  title: string;
  weeks: { week: number; topic: string; state: 'done' | 'current' | 'upcoming'; tag?: string }[];
  footer: string;
  pace: string;
  next: { kicker: string; title: string; text: string };
};

/** Sample parent progress report card. */
export type SampleReport = {
  kicker: string;
  title: string;
  meta: string;
  columns: [string, string, string];
  rows: [string, string, string][];
  stats: { label: string; value: string }[];
  noteLabel: string;
  note: string;
  footer: string;
};

/* ── Brand ──────────────────────────────────────────────────────────────── */

/** Public contact details: contact page, legal pages, emails. Change the address here only. */
export const CONTACT_EMAIL = 'info.deltatutors@gmail.com';
export const CONTACT_PHONE = { display: '+1 902 220 4218', tel: '+19022204218' };

export const SITE_TAGLINE_SHORT = 'Pursuit of excellence';
export const FOOTER_BLURB =
  'Premium academic preparation for students in the United States and Canada. SAT, ACT, AP, Coding & High School — all in one place.';

/** Official social profiles (no tracking params). Footer links + Organization `sameAs`. */
export const SOCIAL_LINKS: SiteLink[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/delta._tutors/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/deltatutors/' },
];

export const TRADEMARK_NOTICE =
  'SAT® and AP® are registered trademarks of College Board. ACT® is a registered trademark of ACT, Inc. Neither is affiliated with or endorses Delta Tutors.';

/* ── Navigation (navbar, mega menus, mobile sheet, footer) ─────────────── */

/** Top-level dropdown labels in the navbar (and group titles in the mobile sheet). */
export const NAV_MENU_LABELS = { prep: 'Test prep', courses: 'Courses' } as const;

/** Footer "Practice" column: free tools, no account needed. (The navbar's Practice item links straight to the practice page.) */
export const PRACTICE_LINKS: (SiteLink & { shortLabel: string })[] = [
  { label: 'SAT practice questions', shortLabel: 'SAT practice', href: ROUTES.satPractice },
  { label: 'SAT diagnostic test', shortLabel: 'SAT diagnostic', ...SAT_DIAGNOSTIC_LINK },
  { label: 'Score & superscore calculator', shortLabel: 'Score calculator', href: ROUTES.satCalculator },
  { label: 'SAT test dates', shortLabel: 'SAT test dates', href: ROUTES.satDates },
  { label: 'ACT test dates', shortLabel: 'ACT test dates', href: ROUTES.actDates },
];

/** One group of a navbar mega menu. `href` makes the title a link; `note` is a small line under it. */
export type NavGroup = { title: string; href?: string; note?: string; links: SiteLink[] };
/** One mega-menu column; `below` stacks a second group under the first. */
export type NavColumn = NavGroup & { below?: NavGroup };

/** Contact form "Interested in" options; nav links can preselect one with ROUTES.contactFor(). */
export const CONTACT_INTERESTS = [
  'SAT',
  'ACT',
  'AP',
  'International curricula (IB, IGCSE, GCSE, A Level)',
  'Coding',
  'High school subjects',
] as const;
export type ContactInterest = (typeof CONTACT_INTERESTS)[number];

/** Grades covered by high school tutoring: navbar note, page kicker and fact strip. */
export const HIGH_SCHOOL_GRADES = { from: 6, to: 12, label: '6–12' } as const;

/** International curricula have no page yet: they open the contact page with the interest preselected. */
const INTERNATIONAL_HREF = ROUTES.contactFor('International curricula (IB, IGCSE, GCSE, A Level)');

/** "Test prep" mega menu. SAT and ACT share one column because the dates and calculator pages cover both. */
export const TEST_PREP_MENU: NavColumn[] = [
  {
    title: 'Digital SAT & ACT',
    links: [
      { label: 'SAT prep', href: ROUTES.satPrep },
      { label: 'ACT prep', href: ROUTES.actPrep },
      { label: 'Free SAT diagnostic test', ...SAT_DIAGNOSTIC_LINK },
      { label: 'SAT & ACT test dates', href: ROUTES.satDates },
      { label: 'SAT & ACT score calculator', href: ROUTES.satCalculator },
    ],
  },
  {
    title: 'AP exams',
    href: ROUTES.apPrep,
    links: [
      { label: 'All AP subjects', href: ROUTES.apSubjects },
    ],
    below: {
      title: 'High school',
      href: ROUTES.highSchool,
      note: `Grades ${HIGH_SCHOOL_GRADES.label}`,
      links: [],
    },
  },
  {
    title: 'International curricula',
    links: [
      { label: 'IB Diploma (SL & HL)', href: INTERNATIONAL_HREF },
      { label: 'IGCSE', href: INTERNATIONAL_HREF },
      { label: 'GCSE', href: INTERNATIONAL_HREF },
      { label: 'A Level', href: INTERNATIONAL_HREF },
    ],
  },
];

/**
 * "Courses" mega menu copy. The courses themselves come from the database (published courses,
 * grouped by program), so a course added or unpublished in admin shows up here on its own.
 */
/** "Courses" mega menu, left column: our paid courses by program. The right side lists the free SAT courses (FREE_SAT_COURSES). */
export const COURSES_MENU: NavColumn[] = [
  {
    title: 'Our courses',
    href: ROUTES.courses,
    note: 'Live, with a tutor',
    links: [
      { label: 'SAT courses', href: ROUTES.coursesInCategory('SAT_PREP') },
      { label: 'AP courses', href: ROUTES.coursesInCategory('AP_EXAM') },
      { label: 'Coding courses', href: ROUTES.coursesInCategory('CODING') },
      { label: 'All courses', href: ROUTES.courses },
    ],
  },
];

/** "Not sure where to start?" panel in the Test prep menu. */
export const NAV_PROMO = {
  title: 'Not sure where to start?',
  text: 'Take the free diagnostic and a tutor will review it with you.',
  cta: { label: 'Start free', ...SAT_DIAGNOSTIC_LINK } satisfies SiteLink,
};

/** Plain top-level links (between/after the two mega menus). */
export const NAV_PAGE_LINKS = {
  coding: { label: 'Coding', href: ROUTES.coding },
  practice: { label: 'Practice', href: ROUTES.satPractice },
  pricing: { label: 'Pricing', href: ROUTES.pricing },
  guides: { label: 'Guides', href: ROUTES.guides },
} satisfies Record<string, SiteLink>;

/* ── Pages ──────────────────────────────────────────────────────────────── */

/* Home */

/** "What we teach" rows. */
export const SERVICES: NumberedItem[] = [
  { title: 'Digital SAT', href: ROUTES.satPrep, cta: 'SAT prep', description: 'Reading and Writing, Math. Scored 400–1600. Full-length timed tests with Desmos built in.' },
  { title: 'ACT', href: ROUTES.actPrep, cta: 'ACT prep', description: 'English, Math and Reading, with Science optional. Scored 1–36.' },
  { title: 'AP exams', href: ROUTES.apPrep, cta: 'AP tutoring', description: 'Calculus AB and BC, Physics, Chemistry, Computer Science A and more, unit by unit.' },
  { title: 'Python & coding', href: ROUTES.coding, cta: 'Coding', description: 'Python, data science, machine learning and web development for teens, from first program to projects.' },
];

/** "Start free" row: free things a family can do before paying. */
export const START_FREE_ITEMS: { title: string; description: string; href: string; signedOutHref?: string }[] = [
  { title: 'SAT diagnostic test', ...SAT_DIAGNOSTIC_LINK, description: 'Two modules per section, full length, with a score report.' },
  { title: 'SAT practice', href: ROUTES.satPractice, description: 'Build your own quiz: choose the section, skill, difficulty and number of questions.' },
  { title: 'SAT & ACT dates & score calculators', href: ROUTES.satDates, description: `Every ${ACT_SCHOOL_YEAR} test date, plus 400–1600 SAT and 1–36 ACT score estimates.` },
  { title: 'Tutor review call', href: ROUTES.contact, description: '20 minutes with a tutor to read your report and set a target.' },
];

export type Review = { quote: string; name: string; meta: string; photo?: string };
export type VerifiedResult = { student: string; firstTest: string; officialScore: string; weeks: number };

/**
 * Real reviews and verified official scores only, shared with the family's consent.
 * The "What families say" section stays hidden while both lists are empty.
 */
export const REVIEWS: Review[] = [];
export const VERIFIED_RESULTS: VerifiedResult[] = [];

export const HOME_HOW_IT_WORKS: Step[] = [
  { title: 'Take a free diagnostic', text: 'A full-length, timed practice test in the same layout as the real exam. You get a section-by-section score report.' },
  { title: 'Review it with a tutor', text: 'A free 20-minute call to go over the results, set a target score and pick a test date. Parents are welcome to join.' },
  { title: 'Weekly sessions and reports', text: "Live 1:1 sessions on the student's schedule, practice sets after each one, and a written progress update for parents." },
];
export const HOME_FAQ: FaqItem[] = [
  { q: 'Who are the tutors?', a: 'Every tutor has a degree in the subject they teach and is trained on the current digital SAT and ACT formats. You can meet your tutor on the free consultation before paying.' },
  { q: 'How are sessions held?', a: 'Live on video, one to one, at times that fit school and activities across US and Canadian time zones.' },
  { q: 'How do parents see progress?', a: 'A written report after each week or month, depending on the plan, with practice test scores and what the tutor is working on next.' },
  { q: 'Should my child take the SAT or the ACT?', a: 'Most US colleges accept either. The free diagnostic and review call help decide which suits the student.' },
];
/** One of the eight digital SAT skill domains. */
export type SatSkill = {
  key: string;
  name: string;
  /** What it covers (skills table, practice picker). */
  covers: string;
  /** Approximate share of its section, in percent (College Board test specifications). */
  share: number;
  /** Shown beside the question in free practice. */
  tip: string;
  /** Admin subjects whose questions belong to this skill (free practice draws from these). */
  subjectSlugs: string[];
};
export type SatSectionKey = 'rw' | 'math';
export type SatSection = { key: SatSectionKey; name: string; questions: number; minutes: number; skills: SatSkill[] };

const SAT_SECTION_DATA: SatSection[] = [
  {
    key: 'rw',
    name: 'Reading and Writing',
    questions: 54,
    minutes: 64,
    skills: [
      {
        key: 'craft-and-structure',
        name: 'Craft and Structure',
        covers: 'Words in context, text structure and purpose, connections between texts',
        share: 28,
        tip: 'For words in context, cover the choices and predict your own word first, then pick the closest match.',
        subjectSlugs: ['sat-verbal-craft-and-structure'],
      },
      {
        key: 'information-and-ideas',
        name: 'Information and Ideas',
        covers: 'Central ideas, supporting evidence from text and data, inferences',
        share: 26,
        tip: 'The right answer is always supported by the text. If you cannot point to the line that proves it, keep looking.',
        subjectSlugs: ['sat-verbal-information-and-ideas'],
      },
      {
        key: 'standard-english-conventions',
        name: 'Standard English Conventions',
        covers: 'Sentence boundaries, punctuation, verb and pronoun agreement',
        share: 26,
        tip: 'Find the subject and main verb first. Most punctuation questions are really about where one sentence ends.',
        subjectSlugs: ['sat-verbal-standard-english-conventions'],
      },
      {
        key: 'expression-of-ideas',
        name: 'Expression of Ideas',
        covers: 'Transitions and rhetorical synthesis from a student’s notes',
        share: 20,
        tip: 'For notes questions, reread the goal in the question. The answer must do exactly that, and nothing more.',
        subjectSlugs: ['sat-verbal-exp-of-ideas'],
      },
    ],
  },
  {
    key: 'math',
    name: 'Math',
    questions: 44,
    minutes: 70,
    skills: [
      {
        key: 'algebra',
        name: 'Algebra',
        covers: 'Linear equations, inequalities, systems and linear functions',
        share: 35,
        tip: 'Plug your answer back into the original equation. It takes seconds and catches sign errors.',
        subjectSlugs: ['sat-maths-algebra'],
      },
      {
        key: 'advanced-math',
        name: 'Advanced Math',
        covers: 'Quadratics, exponentials, polynomials and equivalent expressions',
        share: 35,
        tip: 'Graph both sides in Desmos when the algebra gets long. Intersections are solutions.',
        subjectSlugs: ['sat-maths-advance-maths'],
      },
      {
        key: 'problem-solving-and-data-analysis',
        name: 'Problem-Solving and Data Analysis',
        covers: 'Ratios, rates, percentages, statistics and probability',
        share: 15,
        tip: 'Write the units next to every number. Most mistakes here are a rate or percent applied to the wrong quantity.',
        subjectSlugs: ['sat-maths-psda'],
      },
      {
        key: 'geometry-and-trigonometry',
        name: 'Geometry and Trigonometry',
        covers: 'Area and volume, lines and angles, triangles, circles, right-triangle trig',
        share: 15,
        tip: 'Check the reference sheet first. Many formulas you need are given at the start of the Math section.',
        subjectSlugs: ['sat-math-geometry-and-trigonometry'],
      },
    ],
  },
];

/** Digital SAT sections with their skills; `format` and `domains` are for the SAT prep page. */
export const SAT_SECTIONS = SAT_SECTION_DATA.map((s) => ({
  ...s,
  format: `${s.questions} questions · ${s.minutes} min`,
  domains: s.skills.map((k) => k.name),
}));
export const SAT_HOW_WE_PREPARE: Step[] = [
  { title: 'Find the gaps', text: 'The diagnostic report breaks your score down by the eight skill domains above, so sessions start where points are easiest to gain.' },
  { title: 'Teach, then drill', text: 'Each session covers one skill with worked examples, then sets timed practice for the days until the next session.' },
  { title: 'Test under real conditions', text: 'Full-length mocks with the module timer, Desmos and the break. Your tutor reviews every one with you.' },
];
export const SAT_FAQ: FaqItem[] = [
  { q: 'How long should I prepare for the SAT?', a: 'Most students do best with 8 to 12 weeks of steady work. The diagnostic shows how far you are from your target, and your tutor sets the pace from there.' },
  { q: 'Is the digital SAT adaptive?', a: 'Yes. The second module of each section is easier or harder depending on your first-module performance.' },
  { q: 'Can students in Canada take the SAT?', a: 'Yes. The SAT is offered at test centers across Canada on the same dates as in the US.' },
];
export const ACT_SECTIONS = [
  { name: 'English', questions: 50, minutes: 35, tests: 'Grammar, punctuation, sentence structure, rhetorical skills' },
  { name: 'Math', questions: 45, minutes: 50, tests: 'Algebra, functions, geometry, statistics, probability' },
  { name: 'Reading', questions: 36, minutes: 40, tests: 'Comprehension across prose, social science, humanities, natural science' },
  { name: 'Science', questions: 40, minutes: 40, tests: 'Data interpretation, experiments, conflicting viewpoints', optional: true },
];
/** AP subjects we tutor: math, sciences, economics and psychology (AP prep "Subjects we tutor"), alphabetical. Names without the "AP" prefix. */
export const AP_SUBJECTS: string[] = [
  'Biology',
  'Calculus AB',
  'Calculus BC',
  'Chemistry',
  'Environmental Science',
  'Macroeconomics',
  'Microeconomics',
  'Physics 1: Algebra-Based',
  'Physics 2: Algebra-Based',
  'Physics C: Electricity and Magnetism',
  'Physics C: Mechanics',
  'Precalculus',
  'Psychology',
  'Statistics',
];

export const AP_SUBJECTS_COPY = {
  title: 'Subjects we tutor',
  intro: (n: number) => `${n} AP subjects across math, science, economics and psychology, following your school's course through to the May exam.`,
};
/** AP prep hero: score report card (AP scores run 1–5; a 5 or 4 commonly earns college credit). */
export const AP_SCORE_CARD = {
  kicker: 'AP score report',
  title: 'May exam results',
  overall: 5,
  overallLabel: 'Highest score',
  subjects: [
    { name: 'Calculus BC', score: 5 },
    { name: 'Physics C: Mechanics', score: 5 },
    { name: 'Chemistry', score: 4 },
    { name: 'Statistics', score: 5 },
    { name: 'Macroeconomics', score: 5 },
  ],
  scale: 'Scores run from 1 to 5',
  credit: 'College credit earned',
};

export const AP_SCHOOL_YEAR: Step[] = [
  { label: 'Sep – Dec', title: 'Keep up with class', text: 'Weekly sessions that follow the units your teacher is covering, plus homework help.' },
  { label: 'Jan – Mar', title: 'Close the gaps', text: 'Unit tests in AP style show which topics need another pass before review season.' },
  { label: 'Apr – May', title: 'Exam review', text: 'Timed multiple-choice sets and free-response practice scored against the published rubrics.' },
];
/** Coding hero: a student's finished Python project (code, terminal output and the chart it saves). Illustrative data. */
export const CODING_PROJECT_SAMPLE = {
  file: 'weather_trends.py',
  code: `import pandas as pd
import matplotlib.pyplot as plt

# Daily readings from the school weather station
df = pd.read_csv("station_2025.csv", parse_dates=["date"])
df["month"] = df["date"].dt.month

monthly = df.groupby("month")["temp_c"].mean().round(1)
warmest = monthly.idxmax()

print(f"Warmest month: {warmest} ({monthly.max()} °C)")
print(f"Days above 30 °C: {(df['temp_c'] > 30).sum()}")

monthly.plot(marker="o", title="Average temperature by month")
plt.ylabel("°C")
plt.savefig("monthly_temps.png")`,
  command: 'python weather_trends.py',
  output: ['Warmest month: 7 (27.4 °C)', 'Days above 30 °C: 23'],
  chart: {
    file: 'monthly_temps.png',
    title: 'Average temperature by month',
    yLabel: '°C',
    values: [-2.1, -0.8, 4.3, 10.6, 16.2, 22.1, 27.4, 26.0, 20.3, 12.8, 5.9, 0.4],
  },
  footer: 'Sample student project · Python foundations track',
};

// ids match the footer's /coding#… links (FOOTER_LINKS.coding)
export const CODING_TRACKS: NumberedItem[] = [
  { id: 'python-foundations', title: 'Python foundations', description: 'No experience needed · Grades 8–12', detail: 'Variables to functions and files, ending in a text game or quiz app.' },
  { id: 'ap-computer-science-a', title: 'AP Computer Science A', description: 'Follows the AP course', detail: 'Java, object-oriented programming and FRQ practice for the May exam.' },
  { id: 'data-science', title: 'Data science', description: 'After Python foundations', detail: 'pandas and charts on real datasets, ending in a published analysis.' },
  { id: 'machine-learning', title: 'Machine learning', description: 'Comfortable with Python and algebra', detail: 'scikit-learn models from regression to classification, with a project write-up.' },
  { id: 'web-development', title: 'Web development', description: 'Any level', detail: 'HTML, CSS and JavaScript to a live personal site or portfolio.' },
];
// Only questions with a confirmed answer. Rollover and refund policy go here once they're written.
export const BILLING_FAQ: FaqItem[] = [
  { q: 'Can I cancel or change plans?', a: 'Yes, at any time from your account. Changes take effect at the next billing date.' },
  { q: 'Do you charge in Canadian dollars?', a: 'All prices are in USD. Your card issuer converts the charge.' },
  { q: 'What is your refund policy?', a: 'Monthly plans can be cancelled at any time and stay active until the end of the paid month; payments already made are not refunded. Duplicate or mistaken charges are always refunded. The Refund Policy page has the details.' },
];
export const PAY_AS_YOU_GO_FEATURES = [
  'Any subject: SAT, ACT, AP, coding',
  'Book around your schedule',
  'Good for homework help or a final review',
];
/** Tutor card copy depends on which tool the visitor is using. */
export const TOOL_TUTOR_CARD: Record<'dates' | 'calculator', { title: string; text: string; cta: string }> = {
  dates: {
    title: 'Get a study plan for your date',
    text: 'Pick a test date and a tutor will map out the weeks between now and then in your free consultation.',
    cta: 'Book a free consultation',
  },
  calculator: {
    title: 'Want to raise your score?',
    text: 'A tutor can review your score report with you for free and plan your next attempt.',
    cta: 'Book a free review',
  },
};

/** "Keep going" card on the test-dates pages, in place of the score calculator. */
export const TOOL_PRACTICE_CARD = {
  title: 'Start practising',
  text: 'Build your own SAT quiz: choose the section, skill, difficulty level and number of questions. Answers are checked as you go.',
  cta: 'Build a practice quiz',
  href: ROUTES.satPractice,
};
// Stands in for a booking calendar until one is chosen (Cal.com / Calendly embed goes here).
export const CONTACT_CALL_STEPS: Step[] = [
  { title: 'Tell us about the student', text: 'Grade, target test or subject, and any recent scores. Send the form or request a call.' },
  { title: 'We set up the call', text: 'We email you within one business day with times that fit your time zone.' },
  { title: '20 minutes with a tutor', text: 'Go over a recent score or the free diagnostic, set a target and pick a plan. Parents are welcome.' },
];
export const FOUNDERS = [
  {
    name: 'Divyansh Jain',
    role: 'Founder & CEO',
    background: 'Dalhousie University, Canada · AP & SAT',
    linkedin: 'https://www.linkedin.com/in/divyanshjain10/',
    photo: undefined as string | undefined,
  },
  {
    name: 'Jatin Jain',
    role: 'Founder & CTO',
    background: 'IIT Dhanbad · AI & machine learning',
    linkedin: 'https://www.linkedin.com/in/jatin-jain-9a6907195/',
    photo: undefined as string | undefined,
  },
];
export const CAREER_PERKS: Step[] = [
  { title: 'Work From Anywhere', text: 'Our team is fully remote. All you need is a laptop, a stable connection and a passion for teaching or creating.' },
  { title: 'Flexible Schedule', text: 'Pick the hours and workload that suit you, whether part-time, freelance or project-based.' },
  { title: 'Ready-Made Platform', text: 'Teach with our question bank, full-length mock tests, quizzes and student dashboards. No setup needed.' },
  { title: 'Motivated Students', text: 'Work with ambitious high school students preparing for the SAT, ACT, AP exams and coding.' },
  { title: 'Fair, On-Time Pay', text: 'Transparent rates agreed up front and paid reliably, so you can focus on doing great work.' },
  { title: 'Real Impact', text: 'Join early, shape how we teach and grow your role as the platform grows.' },
];
export const CAREER_ROLE_GROUPS: { id: string; eyebrow: string; title: string; subtitle: string; roles: { title: string; type: string; desc: string; lookFor: string[] }[] }[] = [
  {
    id: 'teaching',
    eyebrow: 'Teaching & Academics',
    title: 'Tutors & Subject Matter Experts',
    subtitle: 'For educators who know their subject deeply and can make it click for students.',
    roles: [
      {
        title: 'SAT Tutor',
        type: 'Remote · Part-time / Freelance',
        desc: 'Coach students 1:1 and in small groups on SAT Math and Reading & Writing, with a focus on strategy and score gains.',
        lookFor: ['Strong SAT score or proven tutoring results', 'Familiar with the digital SAT format', 'Clear, patient communicator'],
      },
      {
        title: 'ACT Tutor',
        type: 'Remote · Part-time / Freelance',
        desc: 'Help students master ACT English, Math, Reading and Science with timing drills and targeted practice.',
        lookFor: ['High ACT score or proven tutoring results', 'Comfortable teaching multiple sections', 'Data-driven approach to progress'],
      },
      {
        title: 'AP Subject Expert',
        type: 'Remote · Part-time / Freelance',
        desc: 'Teach AP courses such as Calculus, Physics, Chemistry, Biology, Statistics or Computer Science through to exam day.',
        lookFor: ['Degree or deep expertise in the subject', 'Knowledge of the AP curriculum and exam style', 'Teaching or tutoring experience'],
      },
      {
        title: 'Coding Instructor',
        type: 'Remote · Part-time / Freelance',
        desc: 'Teach Python, AI & ML, Web Development and problem-solving to beginners and advanced high school learners.',
        lookFor: ['Solid programming background', 'Can explain concepts simply to teens', 'Project-based teaching mindset'],
      },
      {
        title: 'High School Tutor',
        type: 'Remote · Part-time / Freelance',
        desc: 'Support Grades 8–12 students in Math, Science and English with homework help and concept building.',
        lookFor: ['Strong command of high school curriculum', 'Experience with US or Canadian syllabi is a plus', 'Encouraging, student-first approach'],
      },
      {
        title: 'Question Writer & Content Reviewer',
        type: 'Remote · Contract / Project-based',
        desc: 'Write and review exam-style questions, explanations and study material for our SAT, ACT and AP question banks.',
        lookFor: ['Subject expertise with an eye for detail', 'Excellent written English', 'Understanding of exam question design'],
      },
    ],
  },
  {
    id: 'marketing',
    eyebrow: 'Marketing & Creative',
    title: 'Creators & Growth Specialists',
    subtitle: 'For storytellers and marketers who want to reach students and parents around the world.',
    roles: [
      {
        title: 'Content Creator',
        type: 'Remote · Freelance / Part-time',
        desc: 'Create engaging study tips, exam strategies and education content for Instagram, YouTube and TikTok.',
        lookFor: ['Portfolio of education or lifestyle content', 'Understands short-form trends', 'Comfortable on camera or with voice-over'],
      },
      {
        title: 'EdTech UGC Creator',
        type: 'Remote · Freelance / Per project',
        desc: 'Produce authentic user-generated style videos showing how students learn and improve with Delta Tutors.',
        lookFor: ['UGC portfolio, ideally in EdTech or apps', 'Natural, relatable on-camera presence', 'Quick turnaround on briefs'],
      },
      {
        title: 'Video Editor',
        type: 'Remote · Freelance / Part-time',
        desc: 'Edit lessons, reels, ads and explainer videos with clean captions, motion graphics and strong hooks.',
        lookFor: ['Premiere Pro, Final Cut, DaVinci or CapCut', 'Short-form and long-form editing experience', 'Motion graphics skills are a plus'],
      },
      {
        title: 'Meta Ads Expert',
        type: 'Remote · Freelance / Contract',
        desc: 'Plan, launch and optimize Facebook and Instagram campaigns that bring in students and parents.',
        lookFor: ['Proven Meta Ads results with case studies', 'Strong grasp of targeting, creatives and funnels', 'Comfortable with analytics and reporting'],
      },
    ],
  },
];
export const CAREER_STEPS: Step[] = [
  { title: 'Apply', text: 'Send your details and a link to your CV, LinkedIn or portfolio.' },
  { title: 'Intro Call', text: 'A short conversation about your experience and availability.' },
  { title: 'Demo or Task', text: 'A demo lesson for tutors, or a small sample task for creators.' },
  { title: 'Onboard', text: 'Get set up on the platform and start working with our team.' },
];

/** "Compare plans" table rows, in PRICING_PLANS order. Sessions and hourly rate rows are computed from the plans. */
export const PLAN_COMPARISON: { label: string; values: [string, string, string] }[] = [
  { label: 'Questions between sessions', values: ['Email, 48 hr reply', 'WhatsApp, 24 hr reply', 'WhatsApp, same day'] },
  { label: 'Scheduling', values: ['Standard', 'Priority, within 48 hrs', 'Confirmed within 24 hrs'] },
  { label: 'Parent progress report', values: ['Monthly', 'Weekly', 'Weekly, detailed'] },
  { label: 'Full mock test with review', values: ['—', '1 / month', '2 / month'] },
  { label: 'Study roadmap', values: ['—', '—', 'Updated monthly'] },
];

/* Free diagnostic landing (/sat-prep/free-practice-test) */

export const DIAGNOSTIC_PAGE = {
  meta: {
    title: 'Free Digital SAT Practice Test (Full Length)',
    description:
      'Take a free full-length digital SAT practice test in a real exam interface, with Desmos, module timers and a score report by skill domain. Then review it with a tutor for free.',
  },
  kicker: 'Free · about 2 hours 14 minutes',
  title: 'Free full-length digital SAT practice test.',
  lead: 'Take a complete SAT under real timing, in an interface that matches test day. Your score report shows all eight skill domains, and a tutor will go through it with you for free.',
  ctaSignedOut: 'Create a free account and start',
  ctaSignedIn: 'Start the practice test',
  note: 'No card. You can pause between modules and resume later.',
  features: [
    { title: 'Real exam layout', text: 'Two modules per section, module timers, Desmos, the reference sheet, mark for review and the 10-minute break.' },
    { title: 'Score report', text: 'An estimated 400–1600 score with a breakdown by domain and every answer explained.' },
    { title: 'Free tutor review', text: 'Book a 20-minute call to go over the results and decide on a test date and target.' },
  ] as Step[],
};

/* Status pages (errors, payment results, 404) */

export const STATUS_PAGES = {
  notFound: {
    kicker: '404',
    title: 'We couldn’t find that page',
    text: 'The link may be broken or the page may have moved. Try one of these instead:',
    links: [
      { label: 'Digital SAT prep', href: ROUTES.satPrep },
      { label: 'ACT prep', href: ROUTES.actPrep },
      { label: 'AP exams', href: ROUTES.apPrep },
      { label: 'Coding for teens', href: ROUTES.coding },
      { label: 'All courses', href: ROUTES.courses },
      { label: 'Study guides', href: ROUTES.guides },
    ] as SiteLink[],
    primary: { label: 'Back to home', href: ROUTES.home },
  },
  error: {
    kicker: 'Error',
    title: 'Something went wrong',
    text: 'Sorry, this page didn’t load properly. Please try again.',
    retry: 'Try again',
    secondary: { label: 'Go home', href: ROUTES.home },
  },
  paymentSuccess: {
    kicker: 'Payment complete',
    title: 'You’re all set',
    text: 'Your purchase is confirmed and a receipt is on its way to your email. Head to your dashboard to get started, or contact us with any questions.',
    primary: { label: 'Go to dashboard', href: ROUTES.dashboard },
    secondary: { label: 'Contact us', href: ROUTES.contact },
  },
  paymentCancel: {
    kicker: 'Payment cancelled',
    title: 'No charge was made',
    text: 'You can go back to the plans and try again whenever you’re ready, or talk to us if something went wrong.',
    primary: { label: 'View plans', href: ROUTES.pricing },
    secondary: { label: 'Talk to us', href: ROUTES.contact },
  },
};

/* ── Footer ─────────────────────────────────────────────────────────────── */

export const FOOTER_LINKS: Record<'testPrep' | 'coding' | 'company', SiteLink[]> = {
  testPrep: [
    { label: 'SAT prep', href: ROUTES.satPrep },
    { label: 'ACT prep', href: ROUTES.actPrep },
    { label: 'AP exams', href: ROUTES.apPrep },
    { label: 'Courses', href: ROUTES.courses },
  ],
  // Links straight to the matching track on /coding
  coding: [
    { label: 'Python for teens', href: ROUTES.codingTrack('python-foundations') },
    { label: 'Data science', href: ROUTES.codingTrack('data-science') },
    { label: 'Machine learning', href: ROUTES.codingTrack('machine-learning') },
    { label: 'AP Computer Science A', href: ROUTES.codingTrack('ap-computer-science-a') },
  ],
  company: [
    { label: 'About', href: ROUTES.about },
    { label: 'Guides', href: ROUTES.guides },
    { label: 'Pricing', href: ROUTES.pricing },
    { label: 'Careers', href: ROUTES.careers },
    { label: 'Contact', href: ROUTES.contact },
  ],
};

/** Band above the footer on most pages. */
export const PRE_FOOTER_CTA = {
  title: 'Not sure where to start? Build a free practice quiz around the skills you choose, then talk it through with a tutor.',
  primary: { label: 'Start free', href: ROUTES.satPractice } as SiteLink,
  secondary: 'Book a consultation',
  /** Pages that already end in their own call to action. */
  hiddenOn: [ROUTES.contact, ROUTES.diagnostic, ROUTES.satPractice, ROUTES.satCalculator, ROUTES.actCalculator] as string[],
  /** Pages with their own wording; missing fields fall back to the defaults above. */
  byPath: {
    [ROUTES.highSchool]: {
      title: "Tell us the course and grade. We'll match a tutor and suggest a plan.",
      primary: { label: 'Book a free consultation', href: ROUTES.contactFor('High school subjects') },
      secondary: 'Send a message',
    },
    [ROUTES.coding]: {
      title: "Tell us the student's level and goals. We'll match a mentor and suggest a track.",
      primary: { label: 'Book a free consultation', href: ROUTES.contactFor('Coding') },
      secondary: 'Send a message',
    },
  } as Record<string, { title?: string; primary?: SiteLink; secondary?: string }>,
};

/* High school tutoring (/high-school) */

export const HIGH_SCHOOL_PAGE = {
  meta: {
    title: 'High School Tutoring Online: Math, Science & English',
    description: `Live 1:1 online tutoring for grades ${HIGH_SCHOOL_GRADES.label} in math, science, English and computer science, following your school's course in the US, Canada or abroad.`,
  },
  hero: {
    kicker: `High school tutoring · Grades ${HIGH_SCHOOL_GRADES.label}`,
    title: "Math, science and English tutoring that follows your school's course.",
    lead: 'Weekly 1:1 online sessions for homework, upcoming tests and steady grade improvement, whether your school follows a US state curriculum, a Canadian provincial one or an international program.',
    primary: 'Book a free consultation',
    secondary: { label: 'See plans & pricing', href: `${ROUTES.highSchool}#plans` },
  },
  /** Sample term plan in the hero. */
  termPlan: {
    kicker: 'Term plan',
    badge: 'Sample',
    title: 'Grade 10 Chemistry · Fall',
    weeks: [
      { week: 6, topic: 'Moles and molar mass', state: 'done' },
      { week: 7, topic: 'Stoichiometry', state: 'done' },
      { week: 8, topic: 'Limiting reagents and percent yield', state: 'current', tag: 'This week' },
      { week: 9, topic: 'Review and practice test', state: 'upcoming', tag: 'Unit test' },
      { week: 10, topic: 'Solutions and concentration', state: 'upcoming' },
    ],
    footer: "Follows the school's unit order",
    pace: '2 sessions / week',
    next: { kicker: 'Next session', title: 'Thu, 5:00 pm ET', text: 'Limiting reagents · homework set 8' },
  } satisfies TermPlan,
  facts: {
    grades: { label: 'Grades', value: `${HIGH_SCHOOL_GRADES.from} to ${HIGH_SCHOOL_GRADES.to}` },
    format: { label: 'Format', value: 'Live 1:1 on video' },
    schedule: { label: 'Schedule', value: 'After school, your time zone' },
    priceLabel: 'Price',
  },
  subjects: {
    title: 'Subjects',
    aside: 'Regular, honors and advanced levels',
    columns: [
      { title: 'Math', items: ['Pre-algebra', 'Algebra 1 and 2', 'Geometry', 'Precalculus and functions', 'Calculus', 'Statistics'] },
      { title: 'Science', items: ['Biology', 'Chemistry', 'Physics', 'Earth and environmental science', 'Lab reports'] },
      { title: 'English', items: ['Reading comprehension', 'Essay writing', 'Literature analysis', 'Grammar and style'] },
      {
        title: 'Computer science',
        items: ['Intro to programming', 'Python', 'Java'],
        link: { label: 'Coding courses', href: ROUTES.coding },
      },
    ],
  },
  curriculum: {
    title: 'Taught to your curriculum',
    intro: 'Tutors work from your course outline and textbook, so sessions use the same methods and vocabulary as your teacher.',
    columns: [
      {
        kicker: 'United States',
        title: 'State standards',
        text: 'Common Core math and state science and English standards, including honors courses.',
      },
      {
        kicker: 'Canada',
        title: 'Provincial curricula',
        text: 'Ontario, British Columbia, Alberta and Nova Scotia courses, from Grade 9 through Grade 12 university-prep.',
      },
      {
        kicker: 'International',
        title: 'International schools',
        text: 'American and Canadian curriculum schools abroad. For IB or IGCSE, see those programs.',
        links: [
          { label: 'IB', href: INTERNATIONAL_HREF },
          { label: 'IGCSE & GCSE', href: INTERNATIONAL_HREF },
        ],
      },
    ],
  },
  howItWorks: {
    title: 'How it works',
    steps: [
      { title: 'Free consultation', text: 'A 20-minute call with the student and parent about the course, recent grades and goals for the term.' },
      { title: 'Share the syllabus', text: 'Send the course outline, textbook and any recent tests. The tutor maps out the term ahead.' },
      { title: 'Weekly sessions', text: 'Re-teach what was hard in class, work through homework, and review before every quiz and test.' },
      { title: 'Parent updates', text: 'A written note on what was covered, recent test results and the plan for the coming weeks.' },
    ] satisfies Step[],
  },
  parents: {
    kicker: 'For parents',
    title: "You'll know what was covered and how it's going.",
    paragraphs: [
      'Each report lists the topics from that period, how the student did on recent quizzes and tests, and what the tutor will focus on next. Reports come monthly on Foundation and weekly on Scholar and Elite.',
      'Between sessions, students can send homework questions by email or WhatsApp, depending on the plan.',
    ],
    report: {
      kicker: 'Weekly progress report',
      title: 'Student name · Grade 10',
      meta: 'Week of Nov 23 · Chemistry, Algebra 2',
      columns: ['Session', 'Covered', 'Practice'],
      rows: [
        ['Mon', 'Stoichiometry, mole ratios', '9 / 10'],
        ['Wed', 'Quadratic functions, vertex form', '8 / 10'],
        ['Thu', 'Limiting reagents', '7 / 10'],
      ],
      stats: [
        { label: 'School quiz · Chemistry', value: '84%' },
        { label: 'Next school test', value: 'Algebra 2 · Dec 4' },
      ],
      noteLabel: "Tutor's note",
      note: "Mole ratios are solid now. Limiting reagents need one more pass before Thursday's quiz, so we'll start there next week.",
      footer: 'Sample report',
    } satisfies SampleReport,
  },
  plans: { title: 'Plans', aside: 'Same price for every subject. Monthly, in USD, cancel anytime.' },
  faqTitle: 'Questions parents ask',
  faq: [
    { q: 'Can one plan cover more than one subject?', a: 'Yes. Scholar and Elite are built for two or more subjects, for example chemistry and algebra in the same week. Foundation suits one subject once a week.' },
    { q: "Will the tutor do my child's homework?", a: 'No. Tutors explain the ideas behind the homework and work through similar problems, so the student can finish it on their own and is ready for the test.' },
    { q: 'What if my child has a test this week?', a: 'Tell us when you book. We can add an extra session before the test, and pay-as-you-go sessions work well for one tough unit.' },
    { q: 'What do we need for the sessions?', a: 'A laptop or tablet with a camera, a stable internet connection, and the course textbook or notes. Tutors share a whiteboard on screen.' },
    { q: 'Do you also prepare students for the SAT or AP?', a: 'Yes. Students in grades 10–12 often add SAT, ACT or AP prep alongside school subjects, on the same monthly plan.' },
  ] satisfies FaqItem[],
};

/* Free SAT practice (/sat-prep/practice-questions) */

export const SAT_PRACTICE = {
  /** Set sizes the student can pick (the API only accepts these). */
  setSizes: [5, 10, 20, 30] as const,
  defaultSetSize: 10,
  difficulties: [
    { key: 'mixed', label: 'Mixed', hint: 'Easy, medium and hard, dealt evenly' },
    { key: 'easy', label: 'Easy', hint: 'Build confidence with the basics' },
    { key: 'medium', label: 'Medium', hint: 'Typical test-day difficulty' },
    { key: 'hard', label: 'Hard', hint: 'The questions that separate 700+ scores' },
  ] as const,
  /** Rough untimed pace, for the "about N minutes" estimate. */
  minutesPerQuestion: 1.5,
  meta: {
    title: 'Free SAT Practice Questions by Skill',
    description:
      'Free digital SAT practice questions by skill, with a full explanation after each one. No sign-up needed. Reading and Writing and Math, all eight skills.',
  },
  hero: {
    kicker: 'Free digital SAT practice · No sign-up needed',
    title: 'Practise the SAT one skill at a time.',
    lead: "Choose a section and a skill, answer a short set of questions in the digital SAT format, and read a full explanation after each one. At the end you'll see how you did and what to practise next.",
    /** Free SAT diagnostic (SAT_DIAGNOSTIC_LINK): mock test when signed in, dashboard preview otherwise. */
    primary: 'Take the free diagnostic',
  },
  howItWorks: {
    kicker: 'How practice works',
    steps: [
      { title: 'Choose a skill', text: 'Pick Reading and Writing or Math, then one of its four skills, or all of them.' },
      { title: 'Answer the set', text: "Untimed. Check each answer and read why it's right or wrong." },
      { title: 'See your results', text: 'Your score by skill and a recommended next step.' },
    ],
    note: 'Want to keep your history? A free account saves every answer.',
  },
  stepper: ['Choose a skill', 'Answer questions', 'See results'],
  stepOf: (i: number, n: number) => `Step ${i} of ${n}`,
  picker: {
    sectionTitle: 'Section',
    sectionMeta: (s: SatSection) => `${s.questions} questions · ${s.minutes} min on the test`,
    skillTitle: 'Skill',
    skillAside: 'Not sure? Pick the mixed set.',
    allSkills: (s: SatSection) => `All ${s.name} skills`,
    allSkillsText: 'A mixed set across all four skills, like the real section',
    difficultyTitle: 'Difficulty',
    sizeTitle: 'Number of questions',
    setKicker: 'Your set',
    setMeta: (n: number, difficulty: string, minutes: number) => `${n} questions · ${difficulty} · untimed · about ${minutes} min`,
    start: 'Start practice set',
  },
  /** Slim row of next steps under the practice tool while choosing or answering. */
  ctaStrip: {
    text: 'Want a score estimate or a plan?',
    mock: 'Take a full mock test',
    quizzes: 'Timed quizzes',
    consult: 'Talk to a tutor',
  },
  player: {
    questionOf: (i: number, n: number) => `Question ${i} of ${n}`,
    mark: 'Mark for review',
    unmark: 'Marked for review',
    choosePrompt: 'Select an answer, then press Check answer.',
    typePrompt: 'Type your answer, then press Check answer. Fractions like 3/4 and decimals like .75 both work.',
    answerLabel: 'Your answer',
    check: 'Check answer',
    checking: 'Checking…',
    next: 'Next question',
    previous: 'Previous',
    lastNext: 'See results',
    correct: 'Correct.',
    incorrect: 'Not quite.',
    correctAnswer: 'Correct answer:',
    explanation: 'Explanation',
    setLabel: 'Your set',
    legend: { answered: 'Answered', correct: 'Correct', incorrect: 'Incorrect', current: 'Current', marked: 'Marked' },
    scoreLabel: 'Score so far',
    calculator: 'Open Desmos calculator',
    finish: 'Finish and see results',
    changeSkill: 'Change skill',
    loading: 'Picking your questions…',
    shortSet: (got: number, asked: number, difficulty: string) =>
      `We have ${got} ${difficulty.toLowerCase()} questions for this skill right now, so this set has ${got} instead of ${asked}.`,
    tipShow: 'Show a tip for this skill',
    loadError: "We couldn't load questions right now. Please try again in a moment.",
    checkError: "We couldn't check that answer. Please try again.",
    finishing: 'Checking your answers…',
    finishError: "We couldn't check your answers just now. Your answers are kept, so press the button again.",
    retry: 'Try again',
    disclaimer: 'Questions are written by Delta tutors in the digital SAT format. They are not official College Board questions.',
  },
  results: {
    kicker: 'Set complete',
    answered: (a: number, n: number) =>
      a === n ? `You answered all ${n} questions.` : `You answered ${a} of ${n} questions. Unanswered questions count as incorrect.`,
    /** Right side of the results header: each skill in the set with its score and its free course. */
    learn: {
      kicker: 'Learn it properly',
      title: (one: boolean) => (one ? 'Free course for this skill' : 'Free courses for these skills'),
      score: (c: number, t: number) => `${c}/${t} correct`,
      lessons: (n: number) => `${n} lessons`,
      cta: 'Open course',
      all: 'All free SAT courses',
    },
    nextTitle: 'What to do next',
    again: {
      kicker: 'Recommended',
      title: (skill: string) => `Practise ${skill} again`,
      text: 'This was your lowest-scoring skill in the set. Another set will fix the gaps while the explanations are fresh.',
      cta: 'Start set',
    },
    quiz: { kicker: 'Free account', title: 'Take a timed quiz', text: 'Practise the same skill at test pace, 10–15 minutes.', cta: 'Open quizzes' },
    mock: {
      kicker: 'Free account',
      title: 'Take a full mock test',
      text: 'Get a 400–1600 score estimate and a report on all eight skills.',
      cta: 'Start mock test',
    },
    reviewTitle: 'Review your answers',
    reviewAside: 'Click a question to see it again',
    status: { correct: 'Correct', incorrect: 'Incorrect', skipped: 'Not answered' },
    save: {
      title: "These results aren't saved yet",
      text: 'Create a free account to keep them and track your accuracy over time.',
      cta: 'Save results free',
      signedInCta: 'Save to my account',
      saving: 'Saving…',
      savedTitle: 'Results saved',
      savedText: 'They are in your account, with every answer you gave.',
      openDashboard: 'Open dashboard',
      error: "We couldn't save these results. Please try again.",
    },
    another: 'Practise another skill',
  },
  skillsTable: {
    title: 'What the digital SAT tests',
    intro: 'Every question on the test belongs to one of these eight skills. Knowing the share of each helps you decide where practice pays off most.',
    columns: ['Section', 'Skill', 'What it covers', 'Share of section'],
    note: 'Approximate shares from the College Board test specifications.',
  },
  levels: {
    title: 'What you get at each level',
    intro: 'Start here with no account. Sign up free when you want your progress saved, and add a tutor when you want a plan.',
    columns: {
      page: { title: 'This page', sub: 'No account' },
      account: { title: 'Free account', sub: 'Dashboard', highlight: true },
      tutoring: { title: 'Tutoring', sub: (rate: number) => `From $${rate}/hr` },
    },
    rows: [
      { label: 'Practice questions by skill', values: [true, true, true] },
      { label: 'Explanation after every question', values: [true, true, true] },
      { label: 'Results by skill for each set', values: [true, true, true] },
      { label: 'Progress and mistakes saved', values: [false, true, true] },
      { label: 'Timed skill quizzes', values: [false, true, true] },
      { label: 'Full-length mock tests', values: [false, true, true] },
      { label: 'Live 1:1 sessions and a study plan', values: [false, false, true] },
    ],
    ctas: { practise: 'Practise now', account: 'Dashboard', consult: 'Book a consultation' },
  },
  routine: {
    title: 'A weekly routine that raises scores',
    intro: 'What we recommend for students with 8–12 weeks before test day.',
    steps: [
      { label: 'Week 1', title: 'Take a mock test', text: 'Get a starting score and find the skills that cost the most points.' },
      { label: '3–4 days a week', title: 'Practise weak skills', text: 'One or two sets a day here, reading every explanation, even for questions you got right.' },
      { label: 'Weekends', title: 'Timed quizzes', text: 'Once accuracy is above 80%, add time pressure in the dashboard.' },
      { label: 'Every 2–3 weeks', title: 'Retest', text: 'A new mock shows what moved. If the score stalls, talk to a tutor.' },
    ] satisfies Step[],
  },
  consult: {
    kicker: 'Free consultation',
    title: 'Want a plan to reach your target score?',
    lead: 'Book a free 20-minute call with an SAT tutor. Bring a recent score or your mock test report. Parents are welcome to join.',
    points: ['A read of your results, skill by skill', 'A realistic target score and test date', 'A week-by-week study plan, with or without tutoring'],
    formTitle: 'Request a consultation',
    messageLabel: 'Anything we should know?',
    messagePlaceholder: 'Target score, colleges, weak areas',
    submit: 'Request consultation',
  },
  faqTitle: 'Common questions',
  faq: [
    {
      q: 'Do I need an account to practise?',
      a: 'No. You can choose a skill, answer a set, read every explanation and see your results without signing up. A free account saves your answers and unlocks timed quizzes and full mock tests.',
    },
    {
      q: 'Which skill should I start with?',
      a: 'If you are not sure, start with "All skills" for one section. Your results show the lowest-scoring skill, and that is the one to practise next.',
    },
    {
      q: 'How is practice different from a quiz or a mock test?',
      a: 'Practice here is untimed, with the explanation right after each question. Quizzes are timed sets on one skill. Mock tests are full length, timed like test day and scored 400–1600.',
    },
    {
      q: 'Can I use a calculator?',
      a: 'Yes. On the real digital SAT, the Desmos graphing calculator is available for the whole Math section, and Math sets here have the same calculator in the side panel.',
    },
    {
      q: 'Is there ACT practice too?',
      a: 'Not on this page yet. You can estimate an ACT score with the ACT score calculator, and our tutors cover the ACT in live sessions.',
    },
  ] satisfies FaqItem[],
};

/** Extra optional fields on the contact form (consultation requests). They are added to the message text. */
export const CONSULT_FORM_FIELDS = {
  phone: { label: 'Phone or WhatsApp (optional)' },
  grade: { label: 'Grade', placeholder: 'Choose a grade', options: ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'Gap year / other'] },
  score: { label: 'Current or latest score', placeholder: 'e.g. 1210, or none yet' },
  testDate: { label: 'Planned test date', notDecided: 'Not decided' },
};

/* Free SAT course library (/sat-prep/free-courses). Lessons themselves live in src/content/sat-free-courses. */

export const FREE_COURSES_COPY = {
  nav: {
    kicker: 'Free SAT courses',
    lessons: (n: number) => `${n} lesson${n === 1 ? '' : 's'}`,
    soon: 'Soon',
    all: 'All free SAT courses',
  },
  hub: {
    meta: {
      title: 'Free SAT Courses: Math, Reading & Writing and Desmos',
      description:
        'Free digital SAT courses by Delta Tutors: short lessons with worked examples, quick checks and practice questions for every Math and Reading & Writing skill.',
    },
    kicker: 'Free · No sign-up needed',
    title: 'Free SAT courses, one skill at a time.',
    lead: 'Short lessons written by our SAT tutors, each with worked examples, the traps to avoid, a quick check and real practice questions. Start anywhere; every course follows the official digital SAT content.',
    primary: 'Start with SAT Algebra',
    secondary: 'Practise questions instead',
    comingSoon: 'Coming soon',
    lessons: (written: number, planned: number) => (written === planned ? `${written} lessons` : `${written} of ${planned} lessons ready`),
    soonNote: 'More lessons are added every few weeks.',
  },
  course: {
    kicker: 'Free SAT course',
    start: 'Start the course',
    practise: 'Practise this skill',
    lessonsTitle: 'Lessons',
    minutes: (n: number) => `${n} min`,
    comingSoon: 'Coming soon',
    noneYet: 'The first lessons of this course are being written. In the meantime, practise the skill with real questions.',
  },
  lesson: {
    lessonOf: (i: number, n: number) => `Lesson ${i} of ${n}`,
    minutes: (n: number) => `${n} min read`,
    goals: 'In this lesson',
    examples: 'Worked examples',
    example: (n: number) => `Example ${n}`,
    showSolution: 'Show solution',
    answer: 'Answer',
    traps: 'Common traps',
    quickCheck: 'Quick check',
    question: (n: number) => `Question ${n}`,
    showAnswer: 'Show answer',
    practiseTitle: 'Now try real questions',
    practiseText: (skill: string) => `Answer a free set of ${skill} questions with an explanation after each one. No sign-up needed.`,
    practise: 'Practise this skill',
    prev: 'Previous lesson',
    next: 'Next lesson',
    backToCourse: 'All lessons in this course',
    tutorTitle: 'Stuck on this topic?',
    tutorText: 'A Delta tutor can explain it one-to-one and set a plan around your test date.',
    tutorCta: 'Talk to a tutor',
    practiceNote: 'Examples, passages and data in this lesson are written by Delta Tutors for practice. Names, places, studies and figures in them are illustrative, not real reports.',
  },
};
