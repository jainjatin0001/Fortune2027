import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Prisma } from '@prisma/client';
import { ArrowLeft, BookOpen, ChevronRight, Search, Star, X } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { articlesHeading, articlesHref } from '@/lib/blog';
import { BlogPostCard } from '@/components/blog/BlogPostCard';
import { BlogPagination } from '@/components/blog/BlogPagination';

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 12;

type RawParams = { q?: string; topic?: string; featured?: string; sort?: string; page?: string };

function parseParams(sp: RawParams) {
  const q = (sp.q ?? '').trim().slice(0, 100);
  const topic = (sp.topic ?? '').trim();
  const featured = sp.featured === '1' || sp.featured === 'true';
  const sort = sp.sort === 'oldest' ? 'oldest' : 'newest';
  const page = Math.max(1, Number.parseInt(sp.page ?? '1', 10) || 1);
  return { q, topic, featured, sort, page } as const;
}

export async function generateMetadata({ searchParams }: { searchParams: Promise<RawParams> }): Promise<Metadata> {
  const { q, topic, featured, page } = parseParams(await searchParams);
  const category = topic ? await prisma.blogCategory.findUnique({ where: { slug: topic }, select: { name: true } }) : null;
  const title = [articlesHeading(category?.name, featured), page > 1 ? `Page ${page}` : ''].filter(Boolean).join(' – ');
  return pageMetadata({
    title,
    description: category
      ? `Every ${category.name} guide and strategy article from the Delta Tutors blog.`
      : 'Browse every Delta Tutors article: Digital SAT and ACT strategies, AP study guides, coding tutorials and college admissions advice.',
    // Canonical keeps the meaningful filters; search results and sort orders are not indexed.
    path: articlesHref({ topic: category ? topic : undefined, featured, page }),
    noIndex: Boolean(q),
  });
}

export default async function BlogArticlesPage({ searchParams }: { searchParams: Promise<RawParams> }) {
  const { q, topic, featured, sort, page } = parseParams(await searchParams);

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
  const heading = articlesHeading(activeCategory?.name, featured);
  const from = total === 0 ? 0 : (current - 1) * PAGE_SIZE + 1;
  const to = Math.min(current * PAGE_SIZE, total);
  const hasFilters = Boolean(q || topic || featured);
  const state = { q, topic, featured, sort };

  const chip = (active: boolean) =>
    active
      ? { background: 'var(--color-accent)', color: '#fff', border: '1px solid var(--color-accent)' }
      : { background: 'var(--color-card)', color: 'var(--color-foreground)', border: '1px solid var(--color-card-border)' };

  return (
    <div style={{ background: 'var(--color-background)' }}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: heading, path: '/blog/articles' },
        ])}
      />

      {/* Breadcrumb */}
      <div style={{ background: 'var(--color-background-alt)', borderBottom: '1px solid var(--color-card-border)' }}>
        <div className="container-app py-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-muted-foreground)' }}>
            <Link href="/blog" className="flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--color-accent)]">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden /> Blog
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-40" aria-hidden />
            <span className="font-medium" style={{ color: 'var(--color-foreground)' }}>{heading}</span>
          </nav>
        </div>
      </div>

      {/* Header */}
      <header style={{ background: 'var(--color-background-alt)', borderBottom: '1px solid var(--color-card-border)' }}>
        <div className="container-app pt-10 pb-8">
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--color-accent)' }}>
            Delta Tutors Blog
          </p>
          <h1 className="text-heading-1 mb-3" style={{ color: 'var(--color-foreground)' }}>
            {heading}
          </h1>
          <p className="text-body max-w-2xl" style={{ color: 'var(--color-muted-foreground)' }}>
            {featured
              ? 'Hand-picked guides from our tutors: the strategies and explainers students rely on most.'
              : 'Every guide, strategy and explainer from our tutors on the Digital SAT, ACT, AP exams, coding and college admissions.'}
          </p>

          {/* Toolbar */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center gap-4">
            <form action="/blog/articles" method="get" role="search" className="relative flex-1 max-w-xl">
              {topic && <input type="hidden" name="topic" value={topic} />}
              {featured && <input type="hidden" name="featured" value="1" />}
              {sort !== 'newest' && <input type="hidden" name="sort" value={sort} />}
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--color-muted-foreground)' }} aria-hidden />
              <input
                type="search"
                name="q"
                defaultValue={q}
                placeholder="Search articles, e.g. Desmos, AP Calculus, essays"
                aria-label="Search articles"
                className="w-full h-12 pl-11 pr-28 rounded-xl text-sm outline-none transition-shadow focus:ring-2 focus:ring-[var(--color-accent)]"
                style={{ background: 'var(--color-card)', border: '1px solid var(--color-card-border)', color: 'var(--color-foreground)' }}
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 px-4 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: 'var(--color-accent)' }}
              >
                Search
              </button>
            </form>

            <div className="flex items-center gap-3 flex-wrap">
              {/* All / Featured */}
              <div className="inline-flex p-1 rounded-xl" style={{ background: 'var(--color-card)', border: '1px solid var(--color-card-border)' }} role="group" aria-label="Show">
                {[
                  { label: 'All', on: !featured, href: articlesHref({ ...state, featured: false }) },
                  { label: 'Featured', on: featured, href: articlesHref({ ...state, featured: true }) },
                ].map((o) => (
                  <Link
                    key={o.label}
                    href={o.href}
                    aria-current={o.on ? 'true' : undefined}
                    className="inline-flex items-center gap-1.5 px-4 h-9 rounded-lg text-sm font-semibold transition-colors"
                    style={o.on ? { background: 'var(--color-accent)', color: '#fff' } : { color: 'var(--color-muted-foreground)' }}
                  >
                    {o.label === 'Featured' && <Star className="w-3.5 h-3.5" aria-hidden />}
                    {o.label}
                  </Link>
                ))}
              </div>

              {/* Sort */}
              <div className="inline-flex p-1 rounded-xl" style={{ background: 'var(--color-card)', border: '1px solid var(--color-card-border)' }} role="group" aria-label="Sort">
                {(['newest', 'oldest'] as const).map((s) => (
                  <Link
                    key={s}
                    href={articlesHref({ ...state, sort: s })}
                    aria-current={sort === s ? 'true' : undefined}
                    className="inline-flex items-center px-4 h-9 rounded-lg text-sm font-semibold capitalize transition-colors"
                    style={sort === s ? { background: 'var(--color-muted)', color: 'var(--color-foreground)' } : { color: 'var(--color-muted-foreground)' }}
                  >
                    {s}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Topics */}
          {categories.length > 0 && (
            <div className="mt-5 -mx-4 px-4 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible" aria-label="Topics">
              <Link href={articlesHref({ ...state, topic: undefined })} className="shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors" style={chip(!topic)}>
                All topics
              </Link>
              {categories.map((c) => (
                <Link key={c.slug} href={articlesHref({ ...state, topic: c.slug })} className="shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors" style={chip(topic === c.slug)}>
                  {c.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Results */}
      <section className="container-app py-10" aria-label="Articles">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <p className="text-sm" style={{ color: 'var(--color-muted-foreground)' }} aria-live="polite">
            {total === 0 ? 'No articles found' : (
              <>Showing <strong style={{ color: 'var(--color-foreground)' }}>{from}–{to}</strong> of <strong style={{ color: 'var(--color-foreground)' }}>{total}</strong> {total === 1 ? 'article' : 'articles'}</>
            )}
            {q && <> for &ldquo;<strong style={{ color: 'var(--color-foreground)' }}>{q}</strong>&rdquo;</>}
          </p>
          {hasFilters && (
            <Link href="/blog/articles" className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80" style={{ color: 'var(--color-accent)' }}>
              <X className="w-4 h-4" aria-hidden /> Clear filters
            </Link>
          )}
        </div>

        {posts.length > 0 ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => (
                <BlogPostCard key={post.slug} post={post} priority={i < 3} />
              ))}
            </div>
            <BlogPagination page={current} totalPages={totalPages} hrefFor={(p) => articlesHref({ ...state, page: p })} />
          </>
        ) : (
          <div className="text-center py-20 rounded-2xl" style={{ background: 'var(--color-card)', border: '1px dashed var(--color-card-border)' }}>
            <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'var(--color-primary-light)' }}>
              <BookOpen className="w-6 h-6" style={{ color: 'var(--color-primary)' }} aria-hidden />
            </div>
            <p className="text-lg font-semibold" style={{ color: 'var(--color-foreground)' }}>No matching articles</p>
            <p className="text-sm mt-1 max-w-sm mx-auto" style={{ color: 'var(--color-muted-foreground)' }}>
              {q ? 'Try a different search term or remove a filter.' : 'Nothing has been published here yet. Check back soon.'}
            </p>
            {hasFilters && (
              <Link href="/blog/articles" className="mt-5 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: 'var(--color-accent)' }}>
                Browse all articles
              </Link>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
