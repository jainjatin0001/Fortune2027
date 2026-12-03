import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { HIGH_SCHOOL_PAGE as P, HOURLY_RATE, ROUTES } from '@/constants';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { PageHero } from '@/components/site/PageHero';
import { FactStrip } from '@/components/site/FactStrip';
import { Section, SectionHead } from '@/components/site/Section';
import { SubjectColumns } from '@/components/site/SubjectColumns';
import { InfoColumns } from '@/components/site/InfoColumns';
import { Steps } from '@/components/site/Steps';
import { TermPlanCard } from '@/components/site/TermPlanCard';
import { ReportCard } from '@/components/site/ReportCard';
import { PlanGrid } from '@/components/site/PlanGrid';
import { Faq } from '@/components/site/Faq';
import { LinkButton } from '@/components/site/LinkButton';

export const metadata: Metadata = pageMetadata({ ...P.meta, path: ROUTES.highSchool });

/** Course name pre-filled in the consultation pop-up. */
const CONSULT_COURSE = 'High school subjects';

export default function HighSchoolPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'High school', path: ROUTES.highSchool }]} />
      <PageHero
        kicker={P.hero.kicker}
        title={P.hero.title}
        lead={P.hero.lead}
        actions={
          <>
            <ContactModalButton preset="advisor" defaultCourse={CONSULT_COURSE} variant="sitePrimary" size="siteLg">
              {P.hero.primary}
            </ContactModalButton>
            <LinkButton href={P.hero.secondary.href} variant="secondary" size="lg">
              {P.hero.secondary.label}
            </LinkButton>
          </>
        }
        aside={<TermPlanCard plan={P.termPlan} />}
      />

      <FactStrip
        facts={[
          P.facts.grades,
          P.facts.format,
          P.facts.schedule,
          { label: P.facts.priceLabel, value: `from $${HOURLY_RATE} / hour`, href: '#plans' },
        ]}
      />

      <Section id="subjects" className="scroll-mt-24 py-24">
        <SectionHead title={P.subjects.title} aside={P.subjects.aside} className="mb-10" />
        <SubjectColumns columns={P.subjects.columns} />
      </Section>

      <Section className="pb-24">
        <h2 className="section-title">{P.curriculum.title}</h2>
        <p className="mb-12 mt-3 max-w-[680px] text-neutral-700">{P.curriculum.intro}</p>
        <InfoColumns columns={P.curriculum.columns} />
      </Section>

      <Section band className="py-[88px]">
        <h2 className="section-title mb-12">{P.howItWorks.title}</h2>
        <Steps steps={P.howItWorks.steps} numbered />
      </Section>

      <Section className="grid items-center gap-16 py-24 lg:grid-cols-2">
        <ReportCard report={P.parents.report} />
        <div className="flex flex-col gap-4">
          <p className="kicker m-0">{P.parents.kicker}</p>
          <h2 className="section-title">{P.parents.title}</h2>
          {P.parents.paragraphs.map((t) => (
            <p key={t} className="m-0 text-lg">
              {t}
            </p>
          ))}
        </div>
      </Section>

      <Section id="plans" className="scroll-mt-24">
        <SectionHead title={P.plans.title} aside={P.plans.aside} />
        {/* Booking only here: every plan opens the contact pop-up instead of Stripe checkout */}
        <PlanGrid bookOnly course="High school subjects" />
      </Section>

      <Faq title={P.faqTitle} items={P.faq} />
    </>
  );
}
