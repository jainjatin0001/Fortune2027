import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { pageMetadata, toPlainText, articleJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { prisma } from '@/lib/prisma';
import { renderBlogHtml, withHeadingIds } from '@/lib/blog-content';
import { authorName, formatPostDate, readTimeMin } from '@/lib/blog';
import { ROUTES, SAT_DIAGNOSTIC_LINK } from '@/constants';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { Plate } from '@/components/site/Plate';
import { AuthLinkButton } from '@/components/site/AuthLinkButton';
import 'katex/dist/katex.min.css';

// New edits show up within a minute
export const revalidate = 60;

// cache(): generateMetadata and the page share one DB round-trip per request.
const getPost = cache((slug: string) =>
  prisma.blogPost.findUnique({
    where: { slug, isPublished: true },
    select: {
      id: true, slug: true, title: true, excerpt: true, content: true,
      coverImage: true, isFeatured: true, publishedAt: true, createdAt: true, updatedAt: true,
      tags: true,
      author: { select: { firstName: true, lastName: true, avatarUrl: true } },
      category: { select: { name: true } },
    },
  }),
);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: 'Post Not Found', robots: { index: false } };
  return pageMetadata({
    title: post.title,
    // Excerpts are stored as editor HTML ("<p><strong>…"), so strip tags.
    description: toPlainText(post.excerpt) || toPlainText(post.content),
    hasRouteOgImage: true,
    path: ROUTES.guide(slug),
    type: 'article',
    publishedTime: (post.publishedAt ?? post.createdAt).toISOString(),
    modifiedTime: post.updatedAt.toISOString(),
    authors: [`${post.author.firstName} ${post.author.lastName}`.trim()],
    tags: post.tags,
  });
}

/** Box shown partway through the article: SAT guides point to the free diagnostic, others to a tutor call. */
function ArticleCta({ category }: { category?: string | null }) {
  const sat = /sat/i.test(category ?? '');
  return (
    <aside className="my-6 flex flex-col gap-2.5 border border-accent px-7 py-6">
      <span className="font-heading text-2xl">{sat ? 'Practise these in a real test layout' : 'Want a plan for your own prep?'}</span>
      <span>
        {sat
          ? 'The free diagnostic includes Desmos exactly as it appears on test day.'
          : 'A free 20-minute call with a tutor to set a target and map out the weeks ahead.'}
      </span>
      <div className="self-start">
        {sat ? (
          // Signed in: straight to the SAT mock test; guests: the dashboard preview with the sign-up card
          <AuthLinkButton signedInHref={SAT_DIAGNOSTIC_LINK.href} signedOutHref={SAT_DIAGNOSTIC_LINK.signedOutHref}>
            Take the free SAT diagnostic
          </AuthLinkButton>
        ) : (
          <ContactModalButton preset="advisor" defaultCourse={category ?? undefined} variant="sitePrimary" size="site">
            Book a free consultation
          </ContactModalButton>
        )}
      </div>
    </aside>
  );
}

const PROSE =
  'rich-content max-w-none text-[18px] leading-[1.7] [&_a]:text-accent-700 [&_a]:underline [&_h2]:mt-10 [&_h2]:scroll-mt-28 [&_h2]:font-heading [&_h2]:text-[32px] [&_h2]:font-normal [&_h3]:mt-8 [&_h3]:font-heading [&_h3]:text-2xl';

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const related = await prisma.blogPost.findMany({
    where: { isPublished: true, slug: { not: slug } },
    select: { slug: true, title: true, category: { select: { name: true } } },
    orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
    take: 12,
  });
  // Same topic first, then newest
  const relatedPosts = [
    ...related.filter((r) => r.category?.name && r.category.name === post.category?.name),
    ...related.filter((r) => !(r.category?.name && r.category.name === post.category?.name)),
  ].slice(0, 3);

  const author = authorName(post.author);
  const postDate = post.publishedAt ?? post.createdAt;
  const updated = post.updatedAt.getTime() - postDate.getTime() > 86_400_000;
  // The page title is the only H1: headings written as H1 inside the post become H2 sections
  const { html, toc } = withHeadingIds(renderBlogHtml(post.content).replace(/<(\/?)h1\b/gi, '<$1h2'));
  // CTA goes before the second section heading (or after the body if there are fewer than two)
  const h2s = [...html.matchAll(/<h2\b/gi)];
  const splitAt = h2s.length >= 2 ? h2s[1].index! : html.length;
  const [before, after] = [html.slice(0, splitAt), html.slice(splitAt)];

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          slug: post.slug,
          description: toPlainText(post.excerpt) || toPlainText(post.content),
          image: post.coverImage,
          authorName: author,
          datePublished: postDate,
          dateModified: post.updatedAt,
          tags: post.tags,
        })}
      />
      <Breadcrumbs
        items={[
          { name: 'Guides', path: ROUTES.guides },
          { name: post.title, path: ROUTES.guide(post.slug) },
        ]}
      />

      <div className="container-site grid justify-center gap-16 pb-24 pt-10 lg:grid-cols-[220px_minmax(0,720px)]">
        <aside className="hidden lg:block">
          {toc.length > 1 && (
            <nav aria-label="On this page" className="sticky top-[calc(var(--nav-height)+40px)] flex flex-col gap-2 text-sm">
              <span className="text-xs uppercase tracking-[0.1em] text-neutral-700">On this page</span>
              {toc.map((t) => (
                <a key={t.id} href={`#${t.id}`} className="text-text no-underline hover:text-accent-700">
                  {t.text}
                </a>
              ))}
            </nav>
          )}
        </aside>

        <article className="flex min-w-0 flex-col gap-[18px]">
          <span className="text-sm text-accent-700">
            {[post.category?.name, `${readTimeMin(post.content)} min read`].filter(Boolean).join(' · ')}
          </span>
          <h1 className="m-0 font-heading text-[clamp(38px,4.5vw,54px)] font-normal leading-[1.06]">{post.title}</h1>
          <div className="flex items-center gap-3.5 border-y border-divider py-3.5">
            <Plate
              src={post.author.avatarUrl ?? undefined}
              alt=""
              unoptimized
              sizes="48px"
              className="h-12 w-12 flex-none border-[3px]"
            />
            <div className="text-sm">
              {author}
              <br />
              <span className="text-neutral-700">
                {updated ? `Updated ${formatPostDate(post.updatedAt)}` : formatPostDate(postDate)}
              </span>
            </div>
          </div>

          {post.coverImage && (
            <Plate src={post.coverImage} alt="" unoptimized priority sizes="(min-width: 1024px) 720px, 100vw" className="aspect-[16/9]" />
          )}

          <div className={PROSE} dangerouslySetInnerHTML={{ __html: before }} />
          <ArticleCta category={post.category?.name} />
          {after && <div className={PROSE} dangerouslySetInnerHTML={{ __html: after }} />}

          {post.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="tag tag-neutral">
                  {t}
                </span>
              ))}
            </div>
          )}

          {relatedPosts.length > 0 && (
            <>
              <h2 className="mb-0 mt-10 font-heading text-[28px] font-normal">Related guides</h2>
              <div className="border-b border-divider">
                {relatedPosts.map((r) => (
                  <Link
                    key={r.slug}
                    href={ROUTES.guide(r.slug)}
                    className="block border-t border-divider py-3.5 font-heading text-[22px] text-text no-underline hover:text-accent-700"
                  >
                    {r.title}
                  </Link>
                ))}
              </div>
            </>
          )}
        </article>
      </div>
    </>
  );
}
