import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FREE_COURSES_COPY, ROUTES } from '@/constants';
import type { FreeCourseNavSection } from '@/content/sat-free-courses';
import { cn } from '@/lib/utils';

const T = FREE_COURSES_COPY.nav;

/**
 * Right side of the Courses menu: the free SAT course library, one column per section (Math, Reading &
 * Writing, Desmos). Each course shows its lesson count, or "Soon" until its first lesson is written.
 * Gets a light summary from the server (SiteShell), never the lesson text.
 */
export function FreeCoursesMenu({ sections, mobile, className }: { sections: FreeCourseNavSection[]; mobile?: boolean; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-5 whitespace-normal', !mobile && 'border-l border-divider bg-neutral-100 px-7 py-6 -my-7 -mb-8', className)}>
      <div className="flex items-baseline justify-between gap-4">
        <Link href={ROUTES.satFreeCourses} className="kicker text-[12px] hover:text-accent-700">
          {T.kicker}
        </Link>
        {!mobile && (
          <Link href={ROUTES.satFreeCourses} className="link font-body text-sm">
            {T.all} <ArrowRight className="inline h-3.5 w-3.5" aria-hidden />
          </Link>
        )}
      </div>

      {/* Reading & Writing has the longest titles, Desmos a single course: size columns to their content. */}
      <div className={cn('grid gap-x-7 gap-y-6', !mobile && 'grid-cols-[1.1fr_1.3fr_0.7fr]')}>
        {sections.map((s) => (
          <section key={s.key} className="flex min-w-0 flex-col gap-3">
            <h3 className="m-0 border-b border-divider pb-1.5 font-heading text-xl font-normal italic">{s.title}</h3>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {s.courses.map((c) => (
                <li key={c.slug}>
                  <Link href={ROUTES.satFreeCourse(c.slug)} className="group flex flex-col gap-0.5">
                    <span className="flex items-baseline gap-2">
                      <span className="font-heading text-[17px] leading-snug text-text group-hover:text-accent-700">{c.title}</span>
                      <span aria-hidden className="min-w-3 flex-1 -translate-y-[3px] border-b border-dotted border-neutral-400" />
                      <span className={cn('shrink-0 font-body text-xs tabular-nums', c.lessons ? 'text-accent-700' : 'text-neutral-500')}>
                        {c.lessons ? T.lessons(c.lessons) : T.soon}
                      </span>
                    </span>
                    <span className="font-body text-[13px] leading-snug text-neutral-700">{c.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {mobile && (
        <Link href={ROUTES.satFreeCourses} className="link font-body text-base">
          {T.all} <ArrowRight className="inline h-4 w-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}
