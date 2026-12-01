import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { pageMetadata } from '@/lib/seo';
import { articlesHeading, articlesHref } from '@/lib/blog';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { Section } from '@/components/site/Section';
import { LinkButton } from '@/components/site/LinkButton';
import { SITE_FIELD_CLASS } from '@/components/site/fieldClass';
import { ROUTES } from '@/constants';
import { GuideRow } from './GuideRow';
import { GuideTabs } from './GuideTabs';
import { BlogPagination } from './BlogPagination';

const PAGE_SIZE = 12;

export type GuideParams = { q?: string; topic?: string; featured?: string; sort?: string; page?: string };

/** `topicFromPath` comes from /blog/category/[slug]; it wins over a ?topic= query. */
function parseParams(sp: GuideParams, topicFromPath?: string) {
  const q = (sp.q ?? '').trim().slice(0, 100);
  const topic = (topicFromPath ?? sp.topic ?? '').trim();
  const featured = sp.featured === '1' || sp.featured === 'true';
  const sort = sp.sort === 'oldest' ? 'oldest' : 'newest';
  const page = Math.max(1, Number.parseInt(sp.page ?? '1', 10) || 1);
  return { q, topic, featured, sort, page } as const;
}

/** Metadata for /blog/articles and /blog/category/[slug]. Unknown category → not-found metadata. */
export async function guideIndexMetadata(searchParams: GuideParams, topicFromPath?: string): Promise<Metadata> {
  const { q, topic, featured, page } = parseParams(searchParams, topicFromPath);
  const category = topic ? await prisma.blogCategory.findUnique({ where: { slug: topic }, select: { name: true } }) : null;
  if (topic && !category) return { title: 'Guides not found', robots: { index: false } };
  const title = [articlesHeading(category?.name, featured), page > 1 ? `Page ${page}` : ''].filter(Boolean).join(' – ');
  return pageMetadata({
    title,
    description: category
      ? `Every ${category.name} guide and strategy article from Delta Tutors.`
      : 'Browse every Delta Tutors study guide: digital SAT and ACT strategies, AP study guides, coding tutorials and college admissions advice.',
    // Canonical keeps the meaningful filters; search results and sort orders are not indexed.
    path: articlesHref({ topic: category ? topic : undefined, featured, page }),
    noIndex: Boolean(q),
  });
}

/**
 * Searchable, paginated list of guides: /blog/articles (all topics) and
 * /blog/category/[slug] (one topic). Links keep the current filters via articlesHref.
 */
export async function GuideIndex({ searchParams, topicFromPath }: { searchParams: GuideParams; topicFromPath?: string }) {
  const { q, topic, featured, sort, page } = parseParams(searchParams, topicFromPath);

  const where: Prisma.BlogPostWhereInput = {
    isPublished: true,
    ...(featured && { isFeatured: true }),
    ...(topic && { category: { slug: topic } }),
    ...(q && {
      OR: [
        { title: { contains: q, mode: 'insensitive' } },
        { excerpt: { contains: q, mode: 'insensitive' } },
        { content: { contains: q, mode: 'insensitive' } },
        { tags: { has: q.toLowerCase() } },
      ],
    }),
  };
  const dir = sort === 'oldest' ? 'asc' : 'desc';

  const [total, categories] = await Promise.all([
    prisma.blogPost.count({ where }),
    prisma.blogCategory.findMany({
      where: { posts: { some: { isPublished: true } } },
      orderBy: { name: 'asc' },
      select: { name: true, slug: true },
    }),
  ]);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  // Out-of-range page (old link, typo): 404 rather than a duplicate of the last page
  if (page > totalPages) notFound();
  const current = page;

  const posts = await prisma.blogPost.findMany({
    where,
    select: {
      slug: true, title: true, excerpt: true, content: true, coverImage: true,
      isFeatured: true, publishedAt: true, createdAt: true,
      category: { select: { name: true } },
      author: { select: { firstName: true, lastName: true } },
    },
    orderBy: [{ publishedAt: dir }, { createdAt: dir }],
    skip: (current - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });

  const activeCategory = categories.find((c) => c.slug === topic) ?? null;
  // Category route with a slug that doesn't exist (or has no published guides)
  if (topic && !activeCategory) notFound();
  const heading = articlesHeading(activeCategory?.name, featured);
  const from = total === 0 ? 0 : (current - 1) * PAGE_SIZE + 1;
  const to = Math.min(current * PAGE_SIZE, total);
  const hasFilters = Boolean(q || topic || featured);
  const state = { q, topic, featured, sort };

  const seg = (on: boolean) =>
    cn(
      'inline-flex items-center px-4 py-2 text-sm text-text no-underline [&+&]:border-l [&+&]:border-divider',
      on ? 'text-accent-700 shadow-[inset_0_0_0_1px_var(--color-accent)]' : 'hover:bg-text/7'
    );

  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Guides', path: ROUTES.guides },
          { name: heading, path: articlesHref({ topic: activeCategory ? topic : undefined, featured }) },
        ]}
      />

      <Section className="flex flex-col gap-4 pb-6 pt-12">
        <h1 className="display-md">{heading}</h1>
        <p className="lead max-w-[700px]">
          {featured
            ? 'Hand-picked guides from our tutors: the strategies and explainers students rely on most.'
            : 'Every guide, strategy and explainer from our tutors on the digital SAT, ACT, AP exams, coding and college admissions.'}
        </p>

        <div className="mt-2 flex flex-col gap-4 lg:flex-row lg:items-center">
          <form action={articlesHref({ topic })} method="get" role="search" className="flex max-w-xl flex-1 gap-2">
            {featured && <input type="hidden" name="featured" value="1" />}
            {sort !== 'newest' && <input type="hidden" name="sort" value={sort} />}
            <Input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Search guides, e.g. Desmos, AP Calculus"
              aria-label="Search guides"
              className={SITE_FIELD_CLASS}
            />
            <Button type="submit" variant="sitePrimary" size="siteSm">
              Search
            </Button>
          </form>
          <div className="flex flex-wrap gap-3">
            <div role="group" aria-label="Show" className="inline-flex overflow-hidden rounded-[4px] border border-divider">
              <Link href={articlesHref({ ...state, featured: false })} aria-current={!featured ? 'true' : undefined} className={seg(!featured)}>
                All
              </Link>
              <Link href={articlesHref({ ...state, featured: true })} aria-current={featured ? 'true' : undefined} className={seg(featured)}>
                Featured
              </Link>
            </div>
            <div role="group" aria-label="Sort" className="inline-flex overflow-hidden rounded-[4px] border border-divider">
              {(['newest', 'oldest'] as const).map((o) => (
                <Link key={o} href={articlesHref({ ...state, sort: o })} aria-current={sort === o ? 'true' : undefined} className={cn(seg(sort === o), 'capitalize')}>
                  {o}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {categories.length > 0 && (
          <GuideTabs categories={categories} active={topic} hrefFor={(slug) => articlesHref({ ...state, topic: slug || undefined })} />
        )}
      </Section>

      <Section className="pb-24 pt-4">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm text-neutral-700">
          <p className="m-0" aria-live="polite">
            {total === 0 ? 'No guides found' : `Showing ${from}–${to} of ${total} ${total === 1 ? 'guide' : 'guides'}`}
            {q && <> for &ldquo;{q}&rdquo;</>}
          </p>
          {hasFilters && (
            <Link href={ROUTES.allGuides} className="link">
              Clear filters
            </Link>
          )}
        </div>

        {posts.length > 0 ? (
          <>
            <div className="border-b border-divider">
              {posts.map((post) => (
                <GuideRow key={post.slug} post={post} />
              ))}
            </div>
            <BlogPagination page={current} totalPages={totalPages} hrefFor={(p) => articlesHref({ ...state, page: p })} />
          </>
        ) : (
          <div className="border-t border-divider py-16">
            <p className="m-0 font-heading text-2xl">No matching guides</p>
            <p className="mt-1 text-neutral-700">
              {q ? 'Try a different search term or remove a filter.' : 'Nothing has been published here yet. Check back soon.'}
            </p>
            {hasFilters && (
              <LinkButton href={ROUTES.allGuides} variant="secondary" className="mt-3">
                Browse all guides
              </LinkButton>
            )}
          </div>
        )}
      </Section>
    </>
  );
}
