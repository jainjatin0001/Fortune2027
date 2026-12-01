import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { EXAMS } from '@/lib/exams';
import { EXAM_TOOL_LINKS, ROUTES, ACT_SECTIONS } from '@/constants';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { PageHero } from '@/components/site/PageHero';
import { UpcomingDatesCard } from '@/components/site/UpcomingDatesCard';
import { Section } from '@/components/site/Section';
import { LinkButton } from '@/components/site/LinkButton';

// Upcoming dates: refresh daily
export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: 'ACT Prep & Online ACT Tutoring',
  path: ROUTES.actPrep,
  description:
    'Online ACT prep for English, Math, Reading and Science: live 1:1 tutoring, full-length practice tests and score reports for US and Canadian students.',
});


const calculatorHref = EXAM_TOOL_LINKS.act.find((t) => t.kind === 'calculator')!.href;
const datesHref = EXAM_TOOL_LINKS.act.find((t) => t.kind === 'dates')!.href;

export default function ACTPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'ACT prep', path: ROUTES.actPrep }]} />
      <PageHero
        kicker="ACT prep"
        title="ACT prep built around the shorter, new ACT."
        lead="Live 1:1 online ACT tutoring for English, Math, Reading and optional Science, with timed section practice and score tracking."
        actions={
          <>
            <ContactModalButton preset="advisor" defaultCourse={EXAMS.act.contactCourse} variant="sitePrimary" size="siteLg">
              Book a free consultation
            </ContactModalButton>
            <LinkButton href={calculatorHref} variant="secondary" size="lg">ACT score calculator</LinkButton>
          </>
        }
        aside={<UpcomingDatesCard title="Upcoming ACT dates (US)" schedule={EXAMS.act.schedules[0]} allHref={datesHref} />}
      />

      <Section className="pb-[88px]">
        <h2 className="section-title mb-2">The ACT, section by section</h2>
        <p className="mb-7 mt-0 max-w-[720px] text-neutral-700">
          Your composite (1–36) is the average of English, Math and Reading. Science is optional and scored separately.
        </p>
        <div className="overflow-x-auto">
          <table className="data-table min-w-[640px] text-base">
            <thead>
              <tr>
                <th>Section</th>
                <th className="text-right">Questions</th>
                <th className="text-right">Time</th>
                <th>What it tests</th>
              </tr>
            </thead>
            <tbody>
              {ACT_SECTIONS.map((s) => (
                <tr key={s.name}>
                  <td className="font-heading text-[22px]">
                    {s.name} {s.optional && <span className="tag tag-neutral align-middle">Optional</span>}
                  </td>
                  <td className="text-right tabular-nums">{s.questions}</td>
                  <td className="whitespace-nowrap text-right tabular-nums">{s.minutes} min</td>
                  <td>{s.tests}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section band className="grid items-center gap-14 py-[72px] lg:grid-cols-2">
        <div>
          <h2 className="section-title mb-3">SAT or ACT?</h2>
          <p className="m-0 text-[17px]">
            Most US and Canadian universities accept either. A tutor can look at your diagnostic and school grades and
            recommend one in the free consultation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ContactModalButton preset="advisor" defaultCourse={EXAMS.act.contactCourse} variant="sitePrimary" size="site">
            Book a free consultation
          </ContactModalButton>
          {/* Design says "Read: SAT vs ACT": switch label + link once that guide is published */}
          <LinkButton href={ROUTES.guides} variant="secondary">Study guides</LinkButton>
        </div>
      </Section>
    </>
  );
}
