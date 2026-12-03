import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { PageHero } from '@/components/site/PageHero';
import { Plate } from '@/components/site/Plate';
import { Section } from '@/components/site/Section';
import { Steps } from '@/components/site/Steps';
import { LinkButton } from '@/components/site/LinkButton';
import { ROUTES, AP_SUBJECTS, AP_SUBJECTS_COPY, AP_SCHOOL_YEAR } from '@/constants';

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
        <h2 className="section-title">{AP_SUBJECTS_COPY.title}</h2>
        <p className="mb-8 mt-3 max-w-[640px] text-neutral-700">{AP_SUBJECTS_COPY.intro(AP_SUBJECTS.length)}</p>
        {/* Columns read top to bottom, A–Z, and balance their lengths */}
        <ul className="m-0 list-none gap-x-10 p-0 sm:columns-2 lg:columns-3">
          {AP_SUBJECTS.map((name) => (
            <li key={name} className="flex break-inside-avoid items-baseline gap-3 border-b border-divider py-3.5">
              <span className="kicker shrink-0 text-[11px]">AP</span>
              <span className="font-heading text-[19px] leading-snug">{name}</span>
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
