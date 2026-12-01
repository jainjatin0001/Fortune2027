import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
import { FREE_COURSES_COPY as C, ROUTES } from '@/constants';
import { allFreeCourses, getFreeLesson, sectionOf, writtenLessons } from '@/content/sat-free-courses';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { Section } from '@/components/site/Section';
import { LinkButton } from '@/components/site/LinkButton';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { LessonBody } from '@/features/free-courses/LessonBody';
import { MathText, plainText } from '@/components/site/MathText';
import { practiceHref, practiceSkillName } from '@/features/free-courses/links';
import { cn } from '@/lib/utils';

type Props = { params: Promise<{ course: string; lesson: string }> };

const T = C.lesson;

export const dynamicParams = false;
export const generateStaticParams = () =>
  allFreeCourses().flatMap((c) => writtenLessons(c).map((l) => ({ course: c.slug, lesson: l.slug })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { course, lesson } = await params;
  const found = getFreeLesson(course, lesson);
  if (!found) return {};
  return pageMetadata({
    title: `${found.lesson.title} | ${found.course.title}`,
    description: plainText(found.lesson.summary),
    path: ROUTES.satFreeLesson(course, lesson),
  });
}

export default async function FreeLessonPage({ params }: Props) {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const found = getFreeLesson(courseSlug, lessonSlug);
  if (!found) notFound();
  const { course, lesson, index, total, prev, next } = found;
  const skill = practiceSkillName(course.practiceSkill);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Free courses', path: ROUTES.satFreeCourses },
          { name: course.title, path: ROUTES.satFreeCourse(course.slug) },
          { name: lesson.title, path: ROUTES.satFreeLesson(course.slug, lesson.slug) },
        ]}
      />

      <Section className="grid gap-12 pb-24 pt-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="min-w-0">
          <header className="mb-10 flex flex-col gap-3 border-b border-divider pb-8">
            <p className="kicker m-0">
              {course.title} · {T.lessonOf(index + 1, total)}
            </p>
            <h1 className="m-0 text-[clamp(36px,5vw,56px)] leading-[1.05]">{lesson.title}</h1>
            <MathText as="p" text={lesson.summary} className="lead m-0" />
            <p className="m-0 flex items-center gap-1.5 text-sm text-neutral-700">
              <Clock className="h-4 w-4" aria-hidden /> {T.minutes(lesson.minutes)}
            </p>
          </header>

          <LessonBody lesson={lesson} />
          <p className="mb-0 mt-8 text-sm text-neutral-700">{T.practiceNote}</p>

          <section className="mt-14 flex flex-wrap items-center justify-between gap-5 border border-accent bg-accent-100 p-6 sm:p-8">
            <div className="flex max-w-[460px] flex-col gap-1">
              <h2 className="m-0 font-heading text-[28px] font-normal">{T.practiseTitle}</h2>
              <p className="m-0 text-[15px]">{T.practiseText(skill)}</p>
            </div>
            <LinkButton href={practiceHref(course.practiceSkill)} size="lg">
              {T.practise}
            </LinkButton>
          </section>

          <nav aria-label="Lessons" className="mt-10 grid gap-4 border-t border-divider pt-6 sm:grid-cols-2">
            {prev ? (
              <Link href={ROUTES.satFreeLesson(course.slug, prev.slug)} className="group flex flex-col gap-1">
                <span className="flex items-center gap-1.5 text-sm text-neutral-700">
                  <ArrowLeft className="h-4 w-4" aria-hidden /> {T.prev}
                </span>
                <span className="font-heading text-xl group-hover:text-accent-700">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={ROUTES.satFreeLesson(course.slug, next.slug)} className="group flex flex-col items-end gap-1 text-right">
                <span className="flex items-center gap-1.5 text-sm text-neutral-700">
                  {T.next} <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
                <span className="font-heading text-xl group-hover:text-accent-700">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>

        {/* Course outline, sticky beside the lesson on desktop */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          <div className="border border-divider">
            <p className="kicker m-0 border-b border-divider bg-neutral-100 px-5 py-3 text-[12px]">
              {sectionOf(course).title} · {course.title}
            </p>
            <ol className="m-0 list-none p-0">
              {writtenLessons(course).map((l, i) => (
                <li key={l.slug}>
                  <Link
                    href={ROUTES.satFreeLesson(course.slug, l.slug)}
                    aria-current={l.slug === lesson.slug ? 'page' : undefined}
                    className={cn(
                      'flex gap-3 border-l-2 px-5 py-2.5 text-[15px] leading-snug',
                      l.slug === lesson.slug ? 'border-l-accent bg-accent-100 text-text' : 'border-l-transparent text-neutral-700 hover:text-accent-700'
                    )}
                  >
                    <span className="w-5 shrink-0 tabular-nums">{i + 1}.</span>
                    {l.title}
                  </Link>
                </li>
              ))}
            </ol>
            <Link href={ROUTES.satFreeCourse(course.slug)} className="link block border-t border-divider px-5 py-3 text-sm">
              {T.backToCourse}
            </Link>
          </div>
          <div className="flex flex-col gap-3 bg-neutral-100 p-5">
            <p className="m-0 font-heading text-2xl">{T.tutorTitle}</p>
            <p className="m-0 text-[15px] text-neutral-700">{T.tutorText}</p>
            <ContactModalButton preset="advisor" defaultCourse="SAT" variant="siteSecondary" size="siteSm" className="self-start">
              {T.tutorCta}
            </ContactModalButton>
          </div>
        </aside>
      </Section>
    </>
  );
}
