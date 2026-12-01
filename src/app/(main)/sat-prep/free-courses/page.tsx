import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { FREE_COURSES_COPY as C, ROUTES } from '@/constants';
import { FREE_SAT_COURSES } from '@/content/sat-free-courses';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { PageHero } from '@/components/site/PageHero';
import { Section } from '@/components/site/Section';
import { LinkButton } from '@/components/site/LinkButton';
import { FreeCourseCard } from '@/features/free-courses/FreeCourseCard';

export const metadata: Metadata = pageMetadata({ ...C.hub.meta, path: ROUTES.satFreeCourses });

export default function FreeCoursesPage() {
  const first = FREE_SAT_COURSES[0].courses[0];
  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'SAT prep', path: ROUTES.satPrep },
          { name: 'Free courses', path: ROUTES.satFreeCourses },
        ]}
      />
      <PageHero
        kicker={C.hub.kicker}
        title={C.hub.title}
        lead={C.hub.lead}
        actions={
          <>
            <LinkButton href={ROUTES.satFreeCourse(first.slug)} size="lg">
              {C.hub.primary}
            </LinkButton>
            <LinkButton href={ROUTES.satPractice} variant="secondary" size="lg">
              {C.hub.secondary}
            </LinkButton>
          </>
        }
      />

      {FREE_SAT_COURSES.map((section) => (
        <Section key={section.key} className="pb-20">
          <h2 className="section-title mb-8">{section.title}</h2>
          <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {section.courses.map((course) => (
              <li key={course.slug}>
                <FreeCourseCard course={course} />
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section className="pb-24">
        <p className="m-0 text-sm text-neutral-700">{C.hub.soonNote}</p>
      </Section>
    </>
  );
}
