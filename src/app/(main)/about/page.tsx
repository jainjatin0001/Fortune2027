import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { Plate } from '@/components/site/Plate';
import { Section } from '@/components/site/Section';
import { ROUTES, FOUNDERS } from '@/constants';

export const metadata: Metadata = pageMetadata({
  title: 'About Us',
  path: ROUTES.about,
  description:
    'Meet the team behind Delta Tutors and learn how we help high school students in the US and Canada prepare for the SAT, ACT, AP exams and coding.',
});


export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'About', path: ROUTES.about }]} />
      <Section className="grid items-center gap-16 pb-[72px] pt-12 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <h1 className="display-lg">About Delta Tutors</h1>
          <p className="m-0 text-lg leading-[1.7]">
            Delta Tutors pairs high school students with a personal tutor and a practice platform that works like the
            real exam. We teach SAT, ACT, AP and coding to students in the United States, Canada and abroad who are
            applying to North American universities.
          </p>
          <p className="m-0 text-lg leading-[1.7]">
            We were once students navigating the same challenges: overwhelming content, high costs, and a lack of
            personal guidance. After reaching top scores through self-study and guidance from mentors, we set out to
            build the platform we wish we had.
          </p>
        </div>
        <Plate
          src="/images/hero/about_us.png"
          alt="Study desk with SAT, ACT, AP Calculus and Python books and a laptop showing the Delta Tutors platform"
          priority
          className="aspect-[1494/1052]"
        />
      </Section>

      <Section className="pb-24">
        <h2 className="section-title mb-7">Founders</h2>
        <div className="grid gap-10 md:grid-cols-2">
          {FOUNDERS.map((f) => (
            <div key={f.name} className="flex items-start gap-6 border-t border-divider pt-6">
              <Plate src={f.photo} alt={f.name} sizes="120px" label="photo" className="h-[150px] w-[120px] flex-none" />
              <div className="flex flex-col gap-1">
                <span className="font-heading text-[28px] font-semibold leading-tight">{f.name}</span>
                <span>{f.role}</span>
                <span className="text-neutral-700">{f.background}</span>
                <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="link">
                  LinkedIn
                </a>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
