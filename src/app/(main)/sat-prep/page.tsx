import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { EXAMS } from '@/lib/exams';
import { getProgramCourses } from '@/lib/courses';
import { ROUTES, SAT_DIAGNOSTIC_LINK, SAT_SECTIONS, SAT_HOW_WE_PREPARE, SAT_FAQ } from '@/constants';
import { AuthLinkButton } from '@/components/site/AuthLinkButton';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { PageHero } from '@/components/site/PageHero';
import { UpcomingDatesCard } from '@/components/site/UpcomingDatesCard';
import { Section, SectionHead } from '@/components/site/Section';
import { Steps } from '@/components/site/Steps';
import { CourseRows } from '@/components/site/CourseRows';
import { Faq } from '@/components/site/Faq';
import { LinkButton } from '@/components/site/LinkButton';

// Upcoming dates and courses: refresh daily
export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: 'Digital SAT Prep & Online SAT Tutoring',
  path: ROUTES.satPrep,
  description:
    'Prepare for the digital SAT with live 1:1 online tutors, full-length timed practice tests and detailed score reports. For students in the US, Canada and abroad applying to US colleges.',
});




export default async function SATPage() {
  const courses = await getProgramCourses('sat');
  return (
    <>
      <Breadcrumbs items={[{ name: 'SAT prep', path: ROUTES.satPrep }]} />
      <PageHero
        kicker="Digital SAT prep"
        title="Digital SAT prep with a tutor who reads every practice test."
        lead="Live 1:1 online SAT tutoring, full-length timed tests in a real exam layout, and a study plan built around your test date."
        actions={
          <AuthLinkButton signedInHref={SAT_DIAGNOSTIC_LINK.href} signedOutHref={SAT_DIAGNOSTIC_LINK.signedOutHref} size="lg">
            Take the free diagnostic
          </AuthLinkButton>
        }
        aside={<UpcomingDatesCard title="Upcoming SAT dates" schedule={EXAMS.sat.schedules[0]} allHref={ROUTES.satDates} />}
      />

      <Section className="pb-[88px]">
        <h2 className="section-title mb-2">How the digital SAT works</h2>
        <p className="mb-8 mt-0 max-w-[720px] text-neutral-700">
          Two sections, each split into two modules. The second module adapts to how you did on the first. Each section
          is scored 200–800, for a total of 400–1600.
        </p>
        <div className="grid gap-12 md:grid-cols-2">
          {SAT_SECTIONS.map((s) => (
            <div key={s.name} className="border-t border-text pt-[18px]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="m-0 text-[30px]">{s.name}</h3>
                <span className="font-heading text-lg tabular-nums">{s.format}</span>
              </div>
              <ul className="m-0 mt-4 list-none p-0">
                {s.domains.map((d) => (
                  <li key={d} className="border-t border-divider py-2.5">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section band className="py-[72px]">
        <h2 className="section-title mb-10">How we prepare you</h2>
        <Steps steps={SAT_HOW_WE_PREPARE} />
      </Section>

      {courses.length > 0 && (
        <Section className="pt-[88px]">
          <SectionHead
            title="SAT courses"
            aside={<LinkButton href={ROUTES.courses} variant="ghost" className="text-[17px]">All courses →</LinkButton>}
            className="mb-5"
          />
          <CourseRows courses={courses.slice(0, 3)} />
        </Section>
      )}

      <Faq title="SAT questions" items={SAT_FAQ} />
    </>
  );
}
