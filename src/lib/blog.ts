/**
 * Shared helpers for the public blog pages (/blog, /blog/articles).
 * Single source for category colours, read time and date formatting.
 */

export type BlogCategoryMeta = { badge: string; gradient: string };

const CATEGORY_META: Record<string, BlogCategoryMeta> = {
  'SAT Prep':     { badge: 'badge-sat',    gradient: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)' },
  'ACT Prep':     { badge: 'badge-act',    gradient: 'linear-gradient(135deg, #065f46 0%, #10b981 100%)' },
  'AP Exams':     { badge: 'badge-ap',     gradient: 'linear-gradient(135deg, #7c2d12 0%, #f97316 100%)' },
  'Coding':       { badge: 'badge-coding', gradient: 'linear-gradient(135deg, #4c1d95 0%, #8b5cf6 100%)' },
  'College Prep': { badge: 'badge-hs',     gradient: 'linear-gradient(135deg, #0f766e 0%, #06b6d4 100%)' },
  'Study Tips':   { badge: 'badge-act',    gradient: 'linear-gradient(135deg, #065f46 0%, #10b981 100%)' },
};
const DEFAULT_META: BlogCategoryMeta = {
  badge: 'badge-hs',
  gradient: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 60%, #0891b2 100%)',
};

export function getCategoryMeta(name: string | null | undefined): BlogCategoryMeta {
  return (name && CATEGORY_META[name]) || DEFAULT_META;
}

/** ~200 words per minute, minimum 1. */
export function readTimeMin(content: string): number {
  return Math.max(1, Math.round(content.split(/\s+/).length / 200));
}

export function formatPostDate(date: Date | null): string {
  if (!date) return '';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/** Heading for the all-articles page: "All Articles", "Featured SAT Articles", … */
export function articlesHeading(categoryName: string | null | undefined, featured: boolean): string {
  if (categoryName) return `${featured ? 'Featured ' : ''}${categoryName} Articles`;
  return featured ? 'Featured Articles' : 'All Articles';
}

/** Path of the all-articles page with the given filters (empty values dropped). */
export function articlesHref(params: { topic?: string; featured?: boolean; q?: string; sort?: string; page?: number }): string {
  const sp = new URLSearchParams();
  if (params.q) sp.set('q', params.q);
  if (params.topic) sp.set('topic', params.topic);
  if (params.featured) sp.set('featured', '1');
  if (params.sort && params.sort !== 'newest') sp.set('sort', params.sort);
  if (params.page && params.page > 1) sp.set('page', String(params.page));
  const qs = sp.toString();
  return qs ? `/blog/articles?${qs}` : '/blog/articles';
}
