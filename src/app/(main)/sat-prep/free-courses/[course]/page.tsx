import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
import { FREE_COURSES_COPY as C, ROUTES } from '@/constants';
import { allFreeCourses, getFreeCourse, isWritten, sectionOf, writtenLessons } from '@/content/sat-free-courses';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { PageHero } from '@/components/site/PageHero';
import { Section } from '@/components/site/Section';
import { LinkButton } from '@/components/site/LinkButton';
import { practiceHref } from '@/features/free-courses/links';
import { MathText } from '@/components/site/MathText';
import { cn } from '@/lib/utils';

type Props = { params: Promise<{ course: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => allFreeCourses().map((c) => ({ course: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = getFreeCourse((await params).course);
  if (!course) return {};
  const meta = pageMetadata({ title: `${course.title}: Free Course`, description: `${course.tagline}. ${course.description}`.slice(0, 160), path: ROUTES.satFreeCourse(course.slug) });
  // Outline-only courses are thin pages: keep them out of search until the first lesson is written
  return writtenLessons(course).length ? meta : { ...meta, robots: { index: false, follow: true } };
}

export default async function FreeCoursePage({ params }: Props) {
  const course = getFreeCourse((await params).course);
  if (!course) notFound();
  const section = sectionOf(course);
  const ready = writtenLessons(course);
  let n = 0;

  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'SAT prep', path: ROUTES.satPrep },
          { name: 'Free courses', path: ROUTES.satFreeCourses },
          { name: course.title, path: ROUTES.satFreeCourse(course.slug) },
        ]}
      />
      <PageHero
        kicker={`${C.course.kicker} · ${section.title}`}
        title={course.title}
        lead={course.description}
        actions={
          <>
            {ready[0] && (
              <LinkButton href={ROUTES.satFreeLesson(course.slug, ready[0].slug)} size="lg">
                {C.course.start}
              </LinkButton>
            )}
            <LinkButton href={practiceHref(course.practiceSkill)} variant={ready[0] ? 'secondary' : 'primary'} size="lg">
              {C.course.practise}
            </LinkButton>
          </>
        }
      />

      <Section className="pb-24">
        <h2 className="section-title mb-6">{C.course.lessonsTitle}</h2>
        {!ready.length && <p className="mb-6 mt-0 max-w-[680px] text-neutral-700">{C.course.noneYet}</p>}
        <ol className="m-0 list-none border-t border-divider p-0">
          {course.lessons.map((l) => {
            const written = isWritten(l);
            const num = ++n;
            const inner = (
              <>
                <span className="w-8 shrink-0 font-heading text-xl tabular-nums lining-nums text-accent-700">{String(num).padStart(2, '0')}</span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className={cn('font-heading text-[22px] leading-snug', written ? 'group-hover:text-accent-700' : 'text-neutral-700')}>{l.title}</span>
                  {written && <MathText text={l.summary} className="text-[15px] text-neutral-700" />}
                </span>
                {written ? (
                  <span className="flex shrink-0 items-center gap-3 text-sm text-neutral-700">
                    <span className="hidden sm:inline">{C.course.minutes(l.minutes)}</span>
                    <ArrowRight className="h-4 w-4 text-accent-700" aria-hidden />
                  </span>
                ) : (
                  <span className="tag tag-neutral shrink-0">{C.course.comingSoon}</span>
                )}
              </>
            );
            return (
              <li key={l.slug} className="border-b border-divider">
                {written ? (
                  <Link href={ROUTES.satFreeLesson(course.slug, l.slug)} className="group flex items-center gap-5 px-2 py-5 hover:bg-neutral-100 sm:px-4">
                    {inner}
                  </Link>
                ) : (
                  <div className="flex items-center gap-5 px-2 py-5 sm:px-4">{inner}</div>
                )}
              </li>
            );
          })}
        </ol>
      </Section>
    </>
  );
}
