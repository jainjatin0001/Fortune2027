import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { pageMetadata } from '@/lib/seo';
import { authorName, readTimeMin } from '@/lib/blog';
import { EXAMS } from '@/lib/exams';
import { formatTestDate, getNextDate } from '@/lib/exams/dates';
import { ROUTES, HOURLY_RATE, SAT_DIAGNOSTIC_LINK, SERVICES, START_FREE_ITEMS, HOME_HOW_IT_WORKS, HOME_FAQ } from '@/constants';
import { AuthLink } from '@/components/site/AuthLink';
import { AuthLinkButton } from '@/components/site/AuthLinkButton';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { PageHero } from '@/components/site/PageHero';
import { Plate } from '@/components/site/Plate';
import { FactStrip } from '@/components/site/FactStrip';
import { Section, SectionHead, SideHeadingSection } from '@/components/site/Section';
import { FreeToolsRow } from '@/components/site/FreeToolsRow';
import { NumberedList } from '@/components/site/NumberedList';
import { Steps } from '@/components/site/Steps';
import { FamiliesSay } from '@/components/site/FamiliesSay';
import { PriceRows } from '@/components/site/PriceRows';
import { GuideCards } from '@/components/site/GuideCards';
import { Faq } from '@/components/site/Faq';
import { LinkButton } from '@/components/site/LinkButton';

// Fact strip shows the next SAT/ACT date: refresh daily (and pick up new guides).
export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: 'Online SAT, ACT & AP Tutoring for High School Students | Delta Tutors',
  absoluteTitle: true,
  path: ROUTES.home,
  description:
    'Live 1:1 tutoring for the digital SAT, ACT, AP exams and Python, with full-length timed practice tests and weekly parent reports. Free diagnostic and tutor call.',
});



async function latestGuides() {
  const posts = await prisma.blogPost.findMany({
    where: { isPublished: true },
    orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
    take: 3,
    select: {
      slug: true,
      title: true,
      content: true,
      category: { select: { name: true } },
      author: { select: { firstName: true, lastName: true } },
    },
  });
  return posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category?.name,
    readMin: readTimeMin(p.content),
    author: authorName(p.author) || null,
  }));
}

export default async function HomePage() {
  const guides = await latestGuides();
  const nextSat = getNextDate(EXAMS.sat.schedules[0]);
  const nextAct = getNextDate(EXAMS.act.schedules[0]);

  return (
    <>
      <PageHero
        size="xl"
        kicker="Online tutoring · Grades 8–12"
        title="Your own tutor, and practice that feels like test day."
        lead="Live 1:1 sessions for the digital SAT, ACT, AP exams and Python, paired with full-length timed tests in a real exam interface. Parents get a progress report every week."
        actions={
          <AuthLinkButton signedInHref={SAT_DIAGNOSTIC_LINK.href} signedOutHref={SAT_DIAGNOSTIC_LINK.signedOutHref} size="lg">
            Take a free SAT diagnostic
          </AuthLinkButton>
        }
        aside={
          // The real student dashboard (clicking it starts the free diagnostic)
          <AuthLink {...SAT_DIAGNOSTIC_LINK} aria-label="Take a free SAT diagnostic" className="block">
            <Plate
              src="/images/site/student-dashboard-active.png"
              alt="The Delta Tutors student dashboard: a 12-day study streak, daily goal met, SAT questions of the day, up-next practice and mock test cards, and stats for questions answered, accuracy, quiz average and latest mock test"
              priority
              sizes="(min-width: 1024px) 600px, 100vw"
              // A real screenshot: keep its true colours (no photo tint)
              className="aspect-[3/2] filter-none"
            />
          </AuthLink>
        }
      />

      <FactStrip
        facts={[
          { label: 'Next SAT', value: nextSat ? formatTestDate(nextSat, 'short') : '—', href: ROUTES.satDates },
          { label: 'Next ACT', value: nextAct ? formatTestDate(nextAct, 'short') : '—', href: ROUTES.actDates },
          { label: '1:1 tutoring', value: `from $${HOURLY_RATE} / hour` },
          { label: 'Families in', value: 'US · Canada · abroad' },
        ]}
      />

      <Section className="pt-[88px]">
        <SectionHead title="Start free" aside="No card needed. Most tools work without an account." className="mb-2" />
        <FreeToolsRow items={START_FREE_ITEMS} />
      </Section>

      <SideHeadingSection
        title="What we teach"
        intro="One tutor can cover a student's test prep and coursework, so families don't juggle three services."
        className="pb-10 pt-24"
      >
        <NumberedList items={SERVICES} />
      </SideHeadingSection>

      <div className="mt-14">
        <Section band className="py-[72px]">
          <h2 className="section-title mb-10">How it works</h2>
          <Steps steps={HOME_HOW_IT_WORKS} numbered />
        </Section>
      </div>

      <Section className="grid items-center gap-14 pt-24 lg:grid-cols-2">
        <div className="flex flex-col gap-3.5">
          <h2 className="section-title">Practice in an interface that matches test day.</h2>
          <p className="m-0 text-[17px]">
            Mark for review, cross out answer choices, open the reference sheet, use the built-in Desmos calculator and
            take the scheduled break. Nothing on test day will be new.
          </p>
          <AuthLinkButton
            signedInHref={SAT_DIAGNOSTIC_LINK.href}
            signedOutHref={SAT_DIAGNOSTIC_LINK.signedOutHref}
            variant="ghost"
            className="self-start text-[17px]"
          >
            Try it with the free diagnostic →
          </AuthLinkButton>
        </div>
        <Plate
          src="/images/site/sat-exam-math-module-2.png"
          alt="The Delta Tutors digital SAT exam interface: Math Module 2, question 6 of 22, with a graph, four answer choices, the timer, Mark for Review, Reference and the question navigator"
          sizes="(min-width: 1024px) 600px, 100vw"
          // A real screenshot: keep its true colours (no photo tint)
          className="aspect-[3/2] filter-none"
        />
      </Section>

      <FamiliesSay />

      <div className="mt-24">
        <Section band className="grid gap-16 py-20 lg:grid-cols-2">
          <div className="flex flex-col gap-3.5">
            <p className="kicker m-0">When you want a person</p>
            <h2 className="section-title">Live 1:1 tutoring from ${HOURLY_RATE} an hour.</h2>
            <p className="m-0 text-[17px]">
              Monthly plans for SAT, ACT, AP and Python. Your tutor sees every practice test you take and plans each
              session around it.
            </p>
            <div className="mt-1.5 flex flex-wrap gap-3">
              <LinkButton href={ROUTES.pricing}>Compare plans</LinkButton>
              <ContactModalButton preset="advisor" variant="siteSecondary" size="site">
                Talk to an advisor
              </ContactModalButton>
            </div>
          </div>
          <PriceRows />
        </Section>
      </div>

      {guides.length > 0 && (
        <Section className="pt-[88px]">
          <SectionHead
            title="Study guides"
            aside={<LinkButton href={ROUTES.guides} variant="ghost" className="text-[17px]">All guides →</LinkButton>}
            className="mb-7"
          />
          <GuideCards guides={guides} />
        </Section>
      )}

      <Faq title="Questions parents ask" items={HOME_FAQ} />
    </>
  );
}
