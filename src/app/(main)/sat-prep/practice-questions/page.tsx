import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { CONTACT_EMAIL, CONTACT_PHONE, HOURLY_RATE, ROUTES, SAT_DIAGNOSTIC_LINK, SAT_PRACTICE as P, SAT_SECTIONS } from '@/constants';
import { SAT_SCHEDULE } from '@/lib/exams/sat-dates';
import { formatTestDate, todayIn } from '@/lib/exams/dates';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { PageHero } from '@/components/site/PageHero';
import { NumberedCard } from '@/components/site/NumberedCard';
import { Section } from '@/components/site/Section';
import { LevelTable } from '@/components/site/LevelTable';
import { Steps } from '@/components/site/Steps';
import { Faq } from '@/components/site/Faq';
import { LinkButton } from '@/components/site/LinkButton';
import { AuthLinkButton } from '@/components/site/AuthLinkButton';
import { PracticeApp } from '@/features/sat-practice/PracticeApp';
import { freeCourseBySkill } from '@/content/sat-free-courses';
import { ContactForm } from '../../contact/ContactForm';

export const metadata: Metadata = pageMetadata({ ...P.meta, path: ROUTES.satPractice });

// Daily, so the planned-test-date list drops dates that have passed
export const revalidate = 86400;

const PRACTICE_ANCHOR = '#practice';

export default function SatPracticePage() {
  const today = todayIn(SAT_SCHEDULE.timeZone);
  const testDates = SAT_SCHEDULE.dates.filter((d) => d.testDate > today).map((d) => formatTestDate(d));
  const { page, account, tutoring } = P.levels.columns;

  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'SAT prep', path: ROUTES.satPrep },
          { name: 'Practice questions', path: ROUTES.satPractice },
        ]}
      />
      <PageHero
        kicker={P.hero.kicker}
        title={P.hero.title}
        lead={P.hero.lead}
        actions={
          <AuthLinkButton signedInHref={SAT_DIAGNOSTIC_LINK.href} signedOutHref={SAT_DIAGNOSTIC_LINK.signedOutHref} size="lg">
            {P.hero.primary}
          </AuthLinkButton>
        }
        aside={<NumberedCard kicker={P.howItWorks.kicker} steps={P.howItWorks.steps} note={P.howItWorks.note} />}
      />

      <Section id="practice" className="scroll-mt-24 pb-24">
        <PracticeApp skillCourses={freeCourseBySkill()} />
      </Section>

      <Section className="pb-24">
        <h2 className="section-title">{P.skillsTable.title}</h2>
        <p className="mb-8 mt-3 max-w-[760px] text-neutral-700">{P.skillsTable.intro}</p>
        <div className="overflow-x-auto">
          <table className="data-table min-w-[760px]">
            <thead>
              <tr>
                {P.skillsTable.columns.map((c, i) => (
                  <th key={c} scope="col" className={i === 3 ? 'text-right' : undefined}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SAT_SECTIONS.flatMap((s) =>
                s.skills.map((k) => (
                  <tr key={k.key}>
                    <td className="whitespace-nowrap text-neutral-700">{s.name}</td>
                    <th scope="row" className="text-left font-heading text-[22px] font-normal">
                      {k.name}
                    </th>
                    <td>{k.covers}</td>
                    <td className="text-right tabular-nums">≈{k.share}%</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <p className="mb-0 mt-4 text-sm text-neutral-700">{P.skillsTable.note}</p>
      </Section>

      <Section className="pb-24">
        <h2 className="section-title">{P.levels.title}</h2>
        <p className="mb-8 mt-3 max-w-[760px] text-neutral-700">{P.levels.intro}</p>
        <LevelTable
          rows={P.levels.rows}
          columns={[
            { ...page, cta: <a href={PRACTICE_ANCHOR} className="link">{P.levels.ctas.practise}</a> },
            {
              ...account,
              cta: (
                // /dashboard itself handles both: the student's dashboard, or the greyed preview with the sign-up card
                <LinkButton href={ROUTES.dashboard}>{P.levels.ctas.account}</LinkButton>
              ),
            },
            {
              title: tutoring.title,
              sub: tutoring.sub(HOURLY_RATE),
              cta: (
                <ContactModalButton preset="advisor" defaultCourse="SAT" variant="siteSecondary" size="site">
                  {P.levels.ctas.consult}
                </ContactModalButton>
              ),
            },
          ]}
        />
      </Section>

      <Section band className="py-[88px]">
        <h2 className="section-title">{P.routine.title}</h2>
        <p className="mb-10 mt-3 text-neutral-700">{P.routine.intro}</p>
        <Steps steps={P.routine.steps} />
      </Section>

      <Section className="grid items-start gap-16 py-24 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <p className="kicker m-0">{P.consult.kicker}</p>
          <h2 className="section-title">{P.consult.title}</h2>
          <p className="lead m-0">{P.consult.lead}</p>
          <ol className="m-0 mt-2 list-none border-t border-divider p-0">
            {P.consult.points.map((t, i) => (
              <li key={t} className="flex gap-6 border-b border-divider py-4 text-lg">
                <span className="w-8 shrink-0 font-heading text-xl text-accent-700">{toRoman(i + 1)}.</span>
                {t}
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-1 text-[15px]">
            <a href={`mailto:${CONTACT_EMAIL}`} className="link break-all">
              {CONTACT_EMAIL}
            </a>
            <a href={`tel:${CONTACT_PHONE.tel}`} className="link">
              {CONTACT_PHONE.display}
            </a>
          </div>
        </div>
        <div className="border border-divider bg-neutral-100 p-6 shadow-md sm:p-10">
          <ContactForm
            initialInterest="SAT"
            consult={{
              title: P.consult.formTitle,
              submit: P.consult.submit,
              messageLabel: P.consult.messageLabel,
              messagePlaceholder: P.consult.messagePlaceholder,
              testDates,
            }}
          />
        </div>
      </Section>

      <Faq title={P.faqTitle} items={P.faq} />
    </>
  );
}

function toRoman(n: number) {
  return ['i', 'ii', 'iii', 'iv', 'v', 'vi'][n - 1] ?? String(n);
}
