import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FREE_COURSES_COPY as C, ROUTES } from '@/constants';
import { writtenLessons, type FreeCourse } from '@/content/sat-free-courses';
import { cn } from '@/lib/utils';

/** Course card on the free-courses hub: title, tagline, lesson count, or "Coming soon" when nothing is written yet. */
export function FreeCourseCard({ course }: { course: FreeCourse }) {
  const written = writtenLessons(course).length;
  const ready = written > 0;
  return (
    <Link
      href={ROUTES.satFreeCourse(course.slug)}
      className={cn('group flex h-full flex-col gap-3 border p-6 transition-colors', ready ? 'border-divider bg-bg hover:border-accent' : 'border-dashed border-divider bg-neutral-100')}
    >
      <span className="flex items-start justify-between gap-3">
        <span className="font-heading text-[26px] leading-tight group-hover:text-accent-700">{course.title}</span>
        {!ready && <span className="tag tag-neutral shrink-0">{C.hub.comingSoon}</span>}
      </span>
      <span className="text-[15px] text-neutral-700">{course.tagline}</span>
      <span className="mt-auto flex items-center justify-between gap-3 border-t border-divider pt-3 text-sm">
        <span className="tabular-nums text-neutral-700">{ready ? C.hub.lessons(written, course.lessons.length) : C.nav.lessons(course.lessons.length)}</span>
        <ArrowRight className="h-4 w-4 text-accent-700 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}
