import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { EXAM_TOOL_LINKS } from '@/constants';
import { EXAMS, type ExamKey } from '@/lib/exams';
import { cn } from '@/lib/utils';
import { ExamToolsSection } from './ExamToolsSection';

type ExamToolPageProps = {
  exam: ExamKey;
  path: string;
  /** Short name for the breadcrumb, e.g. "Test dates". */
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  intro: React.ReactNode;
  /** Small line under the intro, e.g. "Source: College Board, last checked …". */
  note?: React.ReactNode;
  /** Extra JSON-LD for the page (breadcrumbs are added automatically). */
  jsonLd?: Record<string, unknown>[];
  /** Main tool content, shown before the "keep going" cards. */
  children: React.ReactNode;
  /** Supporting content (guides, fees, next year's dates), shown after the cards. */
  afterTools?: React.ReactNode;
};

/** SAT | ACT switch between the same tool for each exam (e.g. SAT dates ↔ ACT dates). */
function ExamSwitch({ exam, path }: { exam: ExamKey; path: string }) {
  const kind = EXAM_TOOL_LINKS[exam].find((t) => t.href === path)?.kind;
  if (!kind) return null;
  const keys = Object.keys(EXAM_TOOL_LINKS) as ExamKey[];
  return (
    <nav aria-label="Exam" className="inline-flex self-start overflow-hidden rounded-[4px] border border-divider">
      {keys.map((k, i) => {
        const href = EXAM_TOOL_LINKS[k].find((t) => t.kind === kind)!.href;
        const active = k === exam;
        return (
          <Link
            key={k}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'px-[18px] py-[9px] text-[15px] text-text no-underline',
              i > 0 && 'border-l border-divider',
              active ? 'text-accent-700 shadow-[inset_0_0_0_1px_var(--color-accent)]' : 'hover:bg-text/7'
            )}
          >
            {EXAMS[k].name}
          </Link>
        );
      })}
    </nav>
  );
}

/**
 * Shared shell for every exam tool page (SAT/ACT dates and calculators):
 * breadcrumbs, heading with SAT | ACT switch, main content, "keep going"
 * cards, then optional supporting content.
 */
export function ExamToolPage({
  exam,
  path,
  breadcrumbLabel,
  eyebrow,
  title,
  intro,
  note,
  jsonLd = [],
  children,
  afterTools,
}: ExamToolPageProps) {
  const info = EXAMS[exam];
  return (
    <>
      {jsonLd.length > 0 && <JsonLd data={jsonLd} />}
      <Breadcrumbs
        items={[
          { name: info.prepLabel, path: info.prepPath },
          { name: breadcrumbLabel, path },
        ]}
      />

      <section className="container-site flex flex-col gap-4 pb-4 pt-12">
        <p className="kicker m-0">{eyebrow}</p>
        <h1 className="display-md">{title}</h1>
        <div className="lead max-w-[720px] [&_a]:text-accent-700 [&_a]:underline [&_a]:underline-offset-[3px] [&_p]:m-0">
          {intro}
        </div>
        {note && (
          <p className="m-0 max-w-[720px] text-[13px] text-neutral-700 [&_a]:text-accent-700 [&_a]:underline">{note}</p>
        )}
        <ExamSwitch exam={exam} path={path} />
      </section>

      {children}

      <ExamToolsSection exam={exam} currentPath={path} />

      {afterTools}
    </>
  );
}

/**
 * Content block for tool pages.
 * - `prose` (default): reading column with paragraph/list/link styling.
 * - `wide`: full container for tables, cards and calculators; children keep their own styles.
 */
export function ToolContentSection({
  title,
  intro,
  children,
  variant = 'prose',
  band,
  className = 'py-14',
}: {
  title?: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
  variant?: 'prose' | 'wide';
  /** Full-width surface background, to alternate with neighbouring sections. */
  band?: boolean;
  className?: string;
}) {
  const prose = variant === 'prose';
  return (
    <section className={cn(band && 'bg-surface')}>
      <div className={cn('container-site', className)}>
        <div className={prose ? 'max-w-[760px]' : undefined}>
          {title && <h2 className="section-title mb-3 text-[clamp(30px,3.4vw,36px)]">{title}</h2>}
          {intro && <p className="mb-6 mt-0 max-w-[760px] text-neutral-700">{intro}</p>}
          {prose ? (
            <div className="mt-4 space-y-4 text-[17px] leading-[1.7] [&_a]:text-accent-700 [&_a]:underline [&_a]:underline-offset-[3px] [&_p]:m-0 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
              {children}
            </div>
          ) : (
            children
          )}
        </div>
      </div>
    </section>
  );
}
