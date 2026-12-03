import { FREE_SAT_COURSES } from './catalogue';
import { isWritten, type FreeCourse, type Lesson } from './types';

export { FREE_SAT_COURSES } from './catalogue';
export * from './types';

export const allFreeCourses = (): FreeCourse[] => FREE_SAT_COURSES.flatMap((s) => s.courses);

export const getFreeCourse = (slug: string) => allFreeCourses().find((c) => c.slug === slug);

/** Written lessons of a course, in order. */
export const writtenLessons = (course: FreeCourse): Lesson[] => course.lessons.filter(isWritten);

/** A written lesson plus its neighbours (written ones only) for previous / next links. */
export function getFreeLesson(courseSlug: string, lessonSlug: string) {
  const course = getFreeCourse(courseSlug);
  if (!course) return null;
  const lessons = writtenLessons(course);
  const i = lessons.findIndex((l) => l.slug === lessonSlug);
  if (i < 0) return null;
  return { course, lesson: lessons[i], index: i, total: lessons.length, prev: lessons[i - 1] ?? null, next: lessons[i + 1] ?? null };
}

/** Section a course belongs to (for breadcrumbs and kickers). */
export const sectionOf = (course: FreeCourse) => FREE_SAT_COURSES.find((s) => s.courses.includes(course))!;

/** Light summary for the navbar (titles and counts only), so lesson text never ships in the client bundle. */
export type FreeCourseNavSection = {
  key: string;
  title: string;
  courses: { slug: string; title: string; tagline: string; lessons: number }[];
};

export const freeCourseNav = (): FreeCourseNavSection[] =>
  FREE_SAT_COURSES.map((s) => ({
    key: s.key,
    title: s.title,
    courses: s.courses.map((c) => ({ slug: c.slug, title: c.title, tagline: c.tagline, lessons: writtenLessons(c).length })),
  }));

/** Free course for one practice skill (practice results link "Learn it properly"). Light data only. */
export type SkillCourse = { slug: string; title: string; lessons: number };

/** practiceSkill → its free course; the first course wins (SAT Algebra before SAT Desmos, which reuses "algebra"). */
export const freeCourseBySkill = (): Record<string, SkillCourse> => {
  const map: Record<string, SkillCourse> = {};
  for (const c of FREE_SAT_COURSES.flatMap((s) => s.courses)) {
    if (c.practiceSkill && !map[c.practiceSkill]) map[c.practiceSkill] = { slug: c.slug, title: c.title, lessons: writtenLessons(c).length };
  }
  return map;
};
