import Link from 'next/link';
import { BookOpen, Clock, Star } from 'lucide-react';
import { htmlToText } from '@/components/admin/RichEditor/utils/htmlToText';
import { formatPostDate, getCategoryMeta, readTimeMin } from '@/lib/blog';

export type BlogCardPost = {
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  coverImage: string | null;
  isFeatured: boolean;
  publishedAt: Date | null;
  createdAt: Date;
  category: { name: string } | null;
  author: { firstName: string; lastName: string };
};

/** Vertical article card: cover, topic, title, summary, author and read time. */
export function BlogPostCard({ post, priority = false }: { post: BlogCardPost; priority?: boolean }) {
  const meta = getCategoryMeta(post.category?.name);
  const authorName = `${post.author.firstName} ${post.author.lastName}`.trim();
  const date = post.publishedAt ?? post.createdAt;
  const summary = htmlToText(post.excerpt ?? '', 150) || htmlToText(post.content, 150);

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col h-full rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{ background: 'var(--color-card)', border: '1px solid var(--color-card-border)', outlineColor: 'var(--color-accent)' }}
    >
      {/* Cover */}
      <div className="relative aspect-[16/9] overflow-hidden" style={{ background: meta.gradient }}>
        {post.coverImage ? (
          <img
            src={post.coverImage}
            alt=""
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <BookOpen className="w-10 h-10 text-white opacity-40" aria-hidden />
          </div>
        )}
        {post.isFeatured && (
          <span
            className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide text-white"
            style={{ background: 'rgba(15, 23, 42, 0.62)', backdropFilter: 'blur(6px)' }}
          >
            <Star className="w-3 h-3 fill-current" aria-hidden /> Featured
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 mb-3 text-xs">
          <span className={`px-2.5 py-0.5 rounded-full font-semibold ${meta.badge}`}>
            {post.category?.name ?? 'Article'}
          </span>
          <time dateTime={date.toISOString()} style={{ color: 'var(--color-muted-foreground)' }}>
            {formatPostDate(date)}
          </time>
        </div>

        <h2
          className="text-lg font-bold leading-snug mb-2 line-clamp-2 transition-colors group-hover:text-[var(--color-accent)]"
          style={{ color: 'var(--color-foreground)' }}
        >
          {post.title}
        </h2>

        {summary && (
          <p className="text-sm leading-relaxed line-clamp-3 mb-5" style={{ color: 'var(--color-muted-foreground)' }}>
            {summary}
          </p>
        )}

        <div
          className="mt-auto pt-4 flex items-center justify-between gap-3 text-xs"
          style={{ borderTop: '1px solid var(--color-card-border)', color: 'var(--color-muted-foreground)' }}
        >
          <span className="flex items-center gap-2 min-w-0">
            <span
              className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
              style={{ background: meta.gradient }}
              aria-hidden
            >
              {authorName.charAt(0).toUpperCase()}
            </span>
            <span className="truncate font-medium" style={{ color: 'var(--color-foreground)' }}>{authorName}</span>
          </span>
          <span className="flex items-center gap-1 shrink-0">
            <Clock className="w-3.5 h-3.5" aria-hidden /> {readTimeMin(post.content)} min read
          </span>
        </div>
      </div>
    </Link>
  );
}
