import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { prisma } from '@/lib/prisma';
import { articlesHref, authorName, formatPostDate, readTimeMin } from '@/lib/blog';
import { htmlToText } from '@/components/admin/RichEditor/utils/htmlToText';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { Section } from '@/components/site/Section';
import { Plate } from '@/components/site/Plate';
import { LinkButton } from '@/components/site/LinkButton';
import { GuideTabs } from '@/components/blog/GuideTabs';
import { GuideRow } from '@/components/blog/GuideRow';
import { ROUTES } from '@/constants';

// New posts show up within a minute of publishing
export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: 'Study Guides: SAT, ACT, AP & College Admissions',
  path: ROUTES.guides,
  description:
    'Digital SAT strategies, ACT tips, AP study guides, coding tutorials and US college admissions advice for students and parents, written by Delta Tutors.',
});

const LIST_SIZE = 10;

export default async function GuidesPage() {
  const [posts, categories] = await Promise.all([
    prisma.blogPost.findMany({
      where: { isPublished: true },
      select: {
        slug: true, title: true, excerpt: true, content: true, coverImage: true,
        isFeatured: true, publishedAt: true, createdAt: true,
        category: { select: { name: true } },
        author: { select: { firstName: true, lastName: true } },
      },
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
      take: LIST_SIZE + 1,
    }),
    prisma.blogCategory.findMany({
      where: { posts: { some: { isPublished: true } } },
      orderBy: { name: 'asc' },
      select: { name: true, slug: true },
    }),
  ]);

  // Featured = newest featured post, else the newest post
  const featured = posts.find((p) => p.isFeatured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured).slice(0, LIST_SIZE);

  return (
    <>
      <Breadcrumbs items={[{ name: 'Guides', path: ROUTES.guides }]} />
      <Section className="flex flex-col gap-4 pb-6 pt-12">
        <h1 className="display-md">Study guides</h1>
        <p className="lead max-w-[700px]">SAT, ACT and AP strategy and US college admissions advice, written by Delta tutors.</p>
        {categories.length > 0 && (
          <GuideTabs categories={categories} active="" hrefFor={(slug) => (slug ? articlesHref({ topic: slug }) : ROUTES.guides)} />
        )}
      </Section>

      {!featured ? (
        <Section className="pb-24 pt-6">
          <p className="text-neutral-700">New guides are on the way. Check back soon.</p>
        </Section>
      ) : (
        <>
          <Section className="grid items-center gap-12 pt-6 lg:grid-cols-2">
            <Plate
              src={featured.coverImage ?? undefined}
              alt=""
              unoptimized
              priority
              label="cover image · featured guide"
              className="aspect-[16/10] min-h-[240px]"
            />
            <Link href={ROUTES.guide(featured.slug)} className="group flex flex-col gap-3 text-text no-underline">
              <span className="text-sm text-neutral-700">
                Featured{featured.category ? ` · ${featured.category.name}` : ''} · {readTimeMin(featured.content)} min read
              </span>
              <span className="font-heading text-[clamp(32px,3.6vw,44px)] leading-[1.08] group-hover:text-accent-700">
                {featured.title}
              </span>
              {(featured.excerpt || featured.content) && (
                <span className="text-[17px] text-neutral-800">
                  {htmlToText(featured.excerpt ?? '', 220) || htmlToText(featured.content, 220)}
                </span>
              )}
              <span className="text-sm">
                By {authorName(featured.author)} · {formatPostDate(featured.publishedAt ?? featured.createdAt)}
              </span>
            </Link>
          </Section>

          <Section className="pb-24 pt-[72px]">
            {rest.length > 0 && (
              <div className="border-b border-divider">
                {rest.map((p) => (
                  <GuideRow key={p.slug} post={p} />
                ))}
              </div>
            )}
            <LinkButton href={ROUTES.allGuides} variant="ghost" className="mt-6 text-[17px]">
              All guides →
            </LinkButton>
          </Section>
        </>
      )}
    </>
  );
}
