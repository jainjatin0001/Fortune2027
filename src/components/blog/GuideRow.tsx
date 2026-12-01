import Link from 'next/link';
import { formatPostDate, readTimeMin } from '@/lib/blog';
import { ROUTES } from '@/constants';

export type GuideRowPost = {
  slug: string;
  title: string;
  content: string;
  publishedAt: Date | null;
  createdAt: Date;
  category: { name: string } | null;
};

/** One guide in a hairline list: category · title · date and read time. */
export function GuideRow({ post }: { post: GuideRowPost }) {
  const date = post.publishedAt ?? post.createdAt;
  return (
    <Link
      href={ROUTES.guide(post.slug)}
      className="grid grid-cols-1 items-baseline gap-x-6 gap-y-1 border-t border-divider py-5 text-text no-underline hover:bg-neutral-100 md:grid-cols-[160px_minmax(0,1fr)_150px]"
    >
      <span className="text-sm text-accent-700">{post.category?.name ?? 'Guide'}</span>
      <span className="font-heading text-[26px] font-semibold leading-[1.15]">{post.title}</span>
      <span className="text-sm text-neutral-700 md:text-right">
        <time dateTime={date.toISOString()}>{formatPostDate(date)}</time> · {readTimeMin(post.content)} min
      </span>
    </Link>
  );
}
