import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { COURSE_GROUPS, getCatalogue } from '@/lib/courses';
import { formatPrice, cn } from '@/lib/utils';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { Section } from '@/components/site/Section';
import { ROUTES } from '@/constants';

export const metadata: Metadata = pageMetadata({
  title: 'Online Courses: SAT, ACT, AP & Coding',
  path: ROUTES.courses,
  description:
    'Browse online SAT, ACT, AP and coding courses from Delta Tutors, with live tutoring and practice tests for high school students in the US and Canada.',
});

export default async function CoursesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category = '' } = await searchParams;
  const all = await getCatalogue();
  // Only offer filters that have courses
  const groups = COURSE_GROUPS.filter((g) => all.some((c) => c.group === g.key));
  const active = groups.some((g) => g.key === category) ? category : '';
  const courses = active ? all.filter((c) => c.group === active) : all;
  const labelOf = (key: string) => COURSE_GROUPS.find((g) => g.key === key)?.label;

  const filters = [{ key: '', label: 'All' }, ...groups];

  return (
    <>
      <Breadcrumbs items={[{ name: 'Courses', path: ROUTES.courses }]} />
      <Section className="flex flex-col gap-4 pb-6 pt-12">
        <h1 className="display-md">Courses</h1>
        <p className="lead max-w-[700px]">
          Self-paced courses and test packs. For live 1:1 help, see the{' '}
          <Link href={ROUTES.pricing} className="link">
            tutoring plans
          </Link>
          .
        </p>
        {filters.length > 2 && (
          <nav aria-label="Course category" className="inline-flex self-start overflow-hidden rounded-[4px] border border-divider">
            {filters.map((f, i) => {
              const on = f.key === active;
              return (
                <Link
                  key={f.key || 'all'}
                  href={f.key ? ROUTES.coursesInCategory(f.key) : ROUTES.courses}
                  aria-current={on ? 'page' : undefined}
                  className={cn(
                    'px-3 py-[7px] text-[13px] text-text no-underline sm:px-4',
                    i > 0 && 'border-l border-divider',
                    on ? 'text-accent-700 shadow-[inset_0_0_0_1px_var(--color-accent)]' : 'hover:bg-text/7'
                  )}
                >
                  {f.label}
                </Link>
              );
            })}
          </nav>
        )}
      </Section>

      <Section className="pb-24 pt-4">
        {courses.length === 0 ? (
          <p className="text-neutral-700">No courses here yet. Check back soon, or ask us about live tutoring.</p>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => (
              <Link
                key={c.slug}
                href={ROUTES.course(c.slug)}
                className="group flex flex-col gap-3 rounded-[4px] border border-divider p-6 text-text no-underline hover:border-accent"
              >
                {labelOf(c.group) && <span className="kicker text-xs">{labelOf(c.group)}</span>}
                <span className="font-heading text-[26px] font-semibold leading-[1.15]">{c.title}</span>
                {c.shortDesc && <span className="line-clamp-4 flex-1 text-[15px] text-neutral-700">{c.shortDesc}</span>}
                <span className="mt-auto flex items-baseline justify-between border-t border-divider pt-3">
                  <span className="font-heading text-[26px] tabular-nums">
                    {c.isFree ? 'Free' : formatPrice(c.price).replace(/\.00$/, '')}
                  </span>
                  <span className="font-heading text-[17px] text-accent-700">View course →</span>
                </span>
              </Link>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
