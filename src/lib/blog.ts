import { ROUTES } from '@/constants/routes';

/**
 * Shared helpers for the public Guides pages (/blog, /blog/articles, /blog/[slug]).
 * Single source for read time, dates, author names and list headings.
 */

/** "Jatin Jain" from a post author. */
export function authorName(author: { firstName: string; lastName: string }): string {
  return `${author.firstName} ${author.lastName}`.trim();
}

/** ~200 words per minute, minimum 1. */
export function readTimeMin(content: string): number {
  return Math.max(1, Math.round(content.split(/\s+/).length / 200));
}

export function formatPostDate(date: Date | null): string {
  if (!date) return '';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/** Heading for the all-guides page: "All guides", "Featured SAT Prep guides", … */
export function articlesHeading(categoryName: string | null | undefined, featured: boolean): string {
  if (categoryName) return `${featured ? 'Featured ' : ''}${categoryName} guides`;
  return featured ? 'Featured guides' : 'All guides';
}

/**
 * Path of a guide list with the given filters (empty values dropped):
 * /blog/category/<topic> for one topic, else /blog/articles.
 */
export function articlesHref(params: { topic?: string; featured?: boolean; q?: string; sort?: string; page?: number }): string {
  const base = params.topic ? ROUTES.guideCategory(params.topic) : ROUTES.allGuides;
  const sp = new URLSearchParams();
  if (params.q) sp.set('q', params.q);
  if (params.featured) sp.set('featured', '1');
  if (params.sort && params.sort !== 'newest') sp.set('sort', params.sort);
  if (params.page && params.page > 1) sp.set('page', String(params.page));
  const qs = sp.toString();
  return qs ? `${base}?${qs}` : base;
}
