import Link from 'next/link';
import { ROUTES } from '@/constants';

export type GuideCard = { slug: string; title: string; category?: string | null; readMin: number; author?: string | null };

/** Latest study guides as 3 hairline-topped cards. */
export function GuideCards({ guides }: { guides: GuideCard[] }) {
  return (
    <div className="grid gap-10 md:grid-cols-3">
      {guides.map((g) => (
        <Link
          key={g.slug}
          href={ROUTES.guide(g.slug)}
          className="group flex flex-col gap-2 border-t border-text pt-4 text-text no-underline"
        >
          <span className="text-[13px] text-neutral-700">
            {[g.category, `${g.readMin} min`].filter(Boolean).join(' · ')}
          </span>
          <span className="font-heading text-[26px] font-semibold leading-[1.15] group-hover:text-accent-700">{g.title}</span>
          {g.author && <span className="text-sm text-neutral-700">By {g.author}</span>}
        </Link>
      ))}
    </div>
  );
}
