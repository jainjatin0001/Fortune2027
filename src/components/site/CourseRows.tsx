import Link from 'next/link';
import type { CourseSummary } from '@/lib/courses';
import { formatPrice } from '@/lib/utils';
import { ROUTES } from '@/constants';

/** Hairline rows: course title + short description, price on the right. */
export function CourseRows({ courses }: { courses: CourseSummary[] }) {
  return (
    <div className="flex flex-col border-b border-divider">
      {courses.map((c) => (
        <Link
          key={c.slug}
          href={ROUTES.course(c.slug)}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 border-t border-divider py-[22px] text-text no-underline hover:bg-neutral-100"
        >
          <span>
            <span className="block font-heading text-[26px] font-semibold leading-tight">{c.title}</span>
            {c.shortDesc && <span className="mt-1 block text-neutral-700">{c.shortDesc}</span>}
          </span>
          <span className="font-heading text-[26px] tabular-nums">{c.isFree ? 'Free' : formatPrice(c.price).replace(/\.00$/, '')}</span>
        </Link>
      ))}
    </div>
  );
}
