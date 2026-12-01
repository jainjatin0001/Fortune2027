import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';
import { absoluteUrl } from '@/lib/seo';
import { ALL_EXAM_TOOL_LINKS, ROUTES } from '@/constants';
import { LEGAL_DOCS } from '@/constants/legal-content';
import { allFreeCourses, writtenLessons } from '@/content/sat-free-courses';

// Rebuild hourly so newly published courses/posts appear without a redeploy.
export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

const STATIC_ROUTES: { path: string; priority: number; changeFrequency: Entry['changeFrequency'] }[] = [
  { path: ROUTES.home, priority: 1, changeFrequency: 'weekly' },
  { path: ROUTES.satPrep, priority: 0.9, changeFrequency: 'weekly' },
  { path: ROUTES.diagnostic, priority: 0.9, changeFrequency: 'monthly' },
  { path: ROUTES.satPractice, priority: 0.9, changeFrequency: 'monthly' },
  { path: ROUTES.satFreeCourses, priority: 0.9, changeFrequency: 'weekly' },
  // Free courses with written lessons, and each lesson (outline-only courses stay out until they have content)
  ...allFreeCourses()
    .filter((c) => writtenLessons(c).length > 0)
    .flatMap((c) => [
      { path: ROUTES.satFreeCourse(c.slug), priority: 0.8, changeFrequency: 'monthly' as const },
      ...writtenLessons(c).map((l) => ({ path: ROUTES.satFreeLesson(c.slug, l.slug), priority: 0.7, changeFrequency: 'monthly' as const })),
    ]),
  ...ALL_EXAM_TOOL_LINKS.map(({ href }) => ({ path: href, priority: 0.8, changeFrequency: 'monthly' as const })),
  { path: ROUTES.actPrep, priority: 0.9, changeFrequency: 'weekly' },
  { path: ROUTES.apPrep, priority: 0.9, changeFrequency: 'weekly' },
  { path: ROUTES.highSchool, priority: 0.8, changeFrequency: 'monthly' },
  { path: ROUTES.coding, priority: 0.8, changeFrequency: 'weekly' },
  { path: ROUTES.courses, priority: 0.8, changeFrequency: 'weekly' },
  { path: ROUTES.pricing, priority: 0.8, changeFrequency: 'monthly' },
  { path: ROUTES.guides, priority: 0.7, changeFrequency: 'weekly' },
  { path: ROUTES.allGuides, priority: 0.6, changeFrequency: 'weekly' },
  { path: ROUTES.about, priority: 0.5, changeFrequency: 'monthly' },
  { path: ROUTES.careers, priority: 0.4, changeFrequency: 'monthly' },
  { path: ROUTES.contact, priority: 0.5, changeFrequency: 'yearly' },
  ...Object.values(LEGAL_DOCS).map(({ path }) => ({ path, priority: 0.2, changeFrequency: 'yearly' as const })),
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [courses, posts, categories] = await Promise.all([
    prisma.course
      .findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } })
      .catch(() => []),
    prisma.blogPost
      .findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } })
      .catch(() => []),
    prisma.blogCategory
      .findMany({ where: { posts: { some: { isPublished: true } } }, select: { slug: true } })
      .catch(() => []),
  ]);

  const newest = (dates: Date[]) =>
    dates.length ? new Date(Math.max(...dates.map((d) => d.getTime()))) : undefined;
  const latestCourse = newest(courses.map((c) => c.updatedAt));
  const latestPost = newest(posts.map((p) => p.updatedAt));

  const staticEntries: Entry[] = STATIC_ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: absoluteUrl(path),
    // Only listing pages get a real lastModified; a fake "now" on every
    // request teaches Google to ignore the field.
    ...(path === ROUTES.courses && latestCourse ? { lastModified: latestCourse } : {}),
    ...(path === ROUTES.guides && latestPost ? { lastModified: latestPost } : {}),
    changeFrequency,
    priority,
  }));

  const courseEntries: Entry[] = courses.map((c) => ({
    url: absoluteUrl(ROUTES.course(c.slug)),
    lastModified: c.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const postEntries: Entry[] = posts.map((p) => ({
    url: absoluteUrl(ROUTES.guide(p.slug)),
    lastModified: p.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const categoryEntries: Entry[] = categories.map((c) => ({
    url: absoluteUrl(ROUTES.guideCategory(c.slug)),
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  return [...staticEntries, ...courseEntries, ...categoryEntries, ...postEntries];
}
