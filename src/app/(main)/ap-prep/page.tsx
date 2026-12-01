import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { PageHero } from '@/components/site/PageHero';
import { Plate } from '@/components/site/Plate';
import { Section } from '@/components/site/Section';
import { Steps } from '@/components/site/Steps';
import { LinkButton } from '@/components/site/LinkButton';
import { ROUTES, AP_SUBJECTS, AP_SCHOOL_YEAR } from '@/constants';

export const metadata: Metadata = pageMetadata({
  title: 'AP Exam Prep & Online AP Tutoring',
  path: ROUTES.apPrep,
  description:
    'Online AP exam preparation with live 1:1 tutors for AP Calculus, Physics, Chemistry, Computer Science and more. Built for students in the US and Canada.',
});



export default function APPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'AP exams', path: ROUTES.apPrep }]} />
      <PageHero
        kicker="AP exam tutoring"
        title="AP tutoring, unit by unit, all the way to May."
        lead="Live 1:1 online tutoring that follows your school's AP course through the year, with exam-style multiple-choice and free-response practice."
        actions={
          <>
            <ContactModalButton preset="advisor" defaultCourse="AP Exams" variant="sitePrimary" size="siteLg">
              Book a free consultation
            </ContactModalButton>
            <LinkButton href={ROUTES.pricing} variant="secondary" size="lg">Tutoring plans</LinkButton>
          </>
        }
        aside={<Plate label="photo · tutor working through an FRQ" className="min-h-[300px] lg:min-h-[400px]" />}
      />

      <Section id="subjects" className="scroll-mt-24 pb-[88px]">
        <h2 className="section-title mb-7">Subjects we tutor</h2>
        <ul className="m-0 grid list-none border-t border-divider p-0 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(260px,1fr))]">
          {AP_SUBJECTS.map((s) => (
            <li key={s.name} className="flex items-baseline justify-between gap-3 border-b border-divider py-[18px] pr-5">
              <span className="font-heading text-[22px]">AP {s.name}</span>
              <span className="text-[13px] text-neutral-700">{s.group}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section band className="py-[72px]">
        <h2 className="section-title mb-10">Through the school year</h2>
        <Steps steps={AP_SCHOOL_YEAR} />
      </Section>
    </>
  );
}
