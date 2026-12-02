import { EXAM_TOOL_LINKS, TOOL_PRACTICE_CARD, TOOL_TUTOR_CARD } from '@/constants';
import { EXAMS, GUEST_DASHBOARD_PATH, type ExamKey } from '@/lib/exams';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { ActionCard } from '@/components/site/ActionCard';
import { AuthLinkButton } from '@/components/site/AuthLinkButton';
import { LinkButton } from '@/components/site/LinkButton';

/**
 * "Keep going" cards at the end of every tool page: a free tutor call, then free practice
 * (test-dates pages) or the exam's other tool (calculator pages), and a full mock test.
 */
export function ExamToolsSection({ exam, currentPath }: { exam: ExamKey; currentPath: string }) {
  const info = EXAMS[exam];
  const tools = EXAM_TOOL_LINKS[exam];
  const kind = tools.find((t) => t.href === currentPath)?.kind ?? 'dates';
  const tutor = TOOL_TUTOR_CARD[kind];
  const others = tools.filter((t) => t.href !== currentPath);

  return (
    <section className="container-site pb-24 pt-16">
      <h2 className="section-title mb-8 text-[clamp(30px,3.4vw,36px)]">Keep going</h2>
      <div className="grid gap-10 md:grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
        <ActionCard
          title={tutor.title}
          text={tutor.text}
          action={
            <ContactModalButton preset="advisor" defaultCourse={info.contactCourse} variant="sitePrimary" size="site">
              {tutor.cta}
            </ContactModalButton>
          }
        />
        {kind === 'dates' ? (
          <ActionCard
            title={TOOL_PRACTICE_CARD.title}
            text={TOOL_PRACTICE_CARD.text}
            action={<LinkButton href={TOOL_PRACTICE_CARD.href}>{TOOL_PRACTICE_CARD.cta}</LinkButton>}
          />
        ) : (
          others.map((t) => (
            <ActionCard
              key={t.href}
              title={t.label}
              text={t.description}
              action={<LinkButton href={t.href}>{t.ctaLabel}</LinkButton>}
            />
          ))
        )}
        <ActionCard
          title={`Free ${info.name} mock test`}
          text={`Take a full-length, timed ${info.name} practice test in the real exam layout and get a score report.`}
          action={
            <AuthLinkButton signedInHref={info.mockTestPath} signedOutHref={GUEST_DASHBOARD_PATH}>
              Start a mock test
            </AuthLinkButton>
          }
        />
      </div>
    </section>
  );
}
