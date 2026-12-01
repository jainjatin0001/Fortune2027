/**
 * Every app path in one place. Pages, nav, footer, content and the sitemap link
 * through these instead of typing path strings.
 */
export const ROUTES = {
  home: '/',

  // Test prep
  satPrep: '/sat-prep',
  actPrep: '/act-prep',
  apPrep: '/ap-prep',
  apSubjects: '/ap-prep#subjects',
  highSchool: '/high-school',
  coding: '/coding',
  /** Track anchors on /coding (ids are set from the track data). */
  codingTrack: (id: string) => `/coding#${id}`,

  // Practice (free tools)
  diagnostic: '/sat-prep/free-practice-test',
  satPractice: '/sat-prep/practice-questions',
  /** Free practice with a section and skill preselected (from a lesson's "Practise this skill"). */
  satPracticeSkill: (section: string, skill: string) => `/sat-prep/practice-questions?section=${section}&skill=${skill}#practice`,
  satFreeCourses: '/sat-prep/free-courses',
  satFreeCourse: (course: string) => `/sat-prep/free-courses/${course}`,
  satFreeLesson: (course: string, lesson: string) => `/sat-prep/free-courses/${course}/${lesson}`,
  satDates: '/sat-prep/test-dates',
  satCalculator: '/sat-prep/score-calculator',
  actDates: '/act-prep/test-dates',
  actCalculator: '/act-prep/score-calculator',

  // Catalogue and guides
  courses: '/courses',
  coursesInCategory: (key: string) => `/courses?category=${key}`,
  course: (slug: string) => `/courses/${slug}`,
  guides: '/blog',
  allGuides: '/blog/articles',
  guide: (slug: string) => `/blog/${slug}`,
  guideCategory: (slug: string) => `/blog/category/${slug}`,

  // Company
  pricing: '/pricing',
  about: '/about',
  careers: '/careers',
  contact: '/contact',
  /** Contact page with the form's "Interested in" option preselected. */
  contactFor: (interest: string) => `/contact?interest=${encodeURIComponent(interest)}`,

  // Legal
  privacy: '/privacy',
  terms: '/terms',
  refunds: '/refunds',
  accessibility: '/accessibility',

  // App
  signIn: '/sign-in',
  signUp: '/sign-up',
  dashboard: '/dashboard',
  dashboardCourses: '/dashboard/courses',
  dashboardQuizzes: '/dashboard/quizzes',
  admin: '/admin',

  // API endpoints called from public pages
  api: {
    contact: '/api/contact',
    enrollment: '/api/enrollment',
    checkout: '/api/checkout/session',
    /** Free SAT practice: draw a set (GET), check one answer (POST), save a finished set (POST, signed in). */
    practiceSet: '/api/practice/sat',
    practiceCheck: '/api/practice/sat/check',
    practiceSave: '/api/practice/sat/save',
  },
} as const;
