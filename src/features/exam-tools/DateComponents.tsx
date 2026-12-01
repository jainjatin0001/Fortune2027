import { ChevronDown, ExternalLink } from 'lucide-react';
import {
  type ExamSchedule,
  type ExamTestDate,
  type StudyPlanContent,
  RECOMMENDED_PREP_WEEKS,
  buildStudyPlan,
  daysBetween,
  formatDate,
  formatTestDate,
  getDateStatus,
  relativeDays,
  todayIn,
} from '@/lib/exams/dates';
import { DateStatusTag } from '@/components/site/DateStatusTag';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/**
 * Highlight panel for the next upcoming test date of one schedule.
 * - `wide` (default): one full-width row, for exams with a single schedule (SAT).
 * - `compact`: stacked panel for side-by-side use, e.g. ACT US + Canada.
 */
export function NextTestCard({
  examName,
  schedule,
  date,
  showRegion = false,
  layout = 'wide',
}: {
  examName: string;
  schedule: ExamSchedule;
  date: ExamTestDate;
  /** Add the region to the label, for exams with more than one schedule. */
  showRegion?: boolean;
  layout?: 'wide' | 'compact';
}) {
  const today = todayIn(schedule.timeZone);
  const status = getDateStatus(date, today);
  const deadline = status === 'open' ? date.registrationDeadline : date.lateDeadline;
  const daysToDeadline = daysBetween(today, deadline);
  const compact = layout === 'compact';

  const details = (
    <div className="space-y-1.5 text-[15px] text-neutral-700">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <DateStatusTag status={status} lateFee={schedule.lateFee} />
        <span>Test day is {relativeDays(daysBetween(today, date.testDate))}.</span>
      </div>
      {(status === 'open' || status === 'late') && (
        <p className="m-0">
          {status === 'open' ? 'Registration' : 'Late registration'} closes{' '}
          <strong className="font-semibold text-text">{daysToDeadline === 0 ? 'today' : formatDate(deadline, 'short')}</strong>
          {schedule.deadlineTime ? ` at ${schedule.deadlineTime}` : ''}.
        </p>
      )}
    </div>
  );

  const register = (
    <Button asChild variant="sitePrimary" size="site" className="shrink-0">
      <a href={schedule.registerUrl} target="_blank" rel="noopener noreferrer">
        {schedule.registerLabel} <ExternalLink className="h-4 w-4" aria-hidden />
      </a>
    </Button>
  );

  return (
    <div
      className={cn(
        'flex gap-5 border border-accent p-7',
        compact ? 'h-full flex-col' : 'flex-col sm:flex-row sm:items-center sm:justify-between sm:gap-8'
      )}
    >
      <div className={cn('min-w-0', compact && 'flex-1')}>
        <p className="kicker m-0">
          Next {examName}
          {showRegion && ` · ${schedule.shortRegion}`}
        </p>
        <h2 className="mb-2 mt-1 font-heading text-[clamp(30px,4vw,40px)] font-normal tabular-nums">{formatTestDate(date)}</h2>
        {details}
      </div>
      <div className={compact ? 'self-start' : undefined}>{register}</div>
    </div>
  );
}

/** Full date table for one schedule. The score release column appears only when the source publishes it. Past rows fade. */
export function DatesTable({ examName, schedule }: { examName: string; schedule: ExamSchedule }) {
  const today = todayIn(schedule.timeZone);
  const hasScores = schedule.dates.some((d) => d.scoreRelease);

  return (
    <div className="overflow-x-auto">
      <table className="data-table min-w-[760px] text-base">
        <caption className="sr-only">
          {examName} test dates and registration deadlines: {schedule.region}
        </caption>
        <thead>
          <tr>
            <th scope="col">Test date</th>
            <th scope="col">Registration deadline</th>
            <th scope="col">Late deadline</th>
            {hasScores && <th scope="col">Scores released</th>}
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {schedule.dates.map((d) => {
            const status = getDateStatus(d, today);
            return (
              <tr key={d.testDate} className={status === 'past' ? 'opacity-50' : undefined}>
                <th scope="row" className="whitespace-nowrap text-left font-heading text-[22px] font-normal tabular-nums">
                  {formatTestDate(d, 'short')}
                </th>
                <td className="whitespace-nowrap tabular-nums">{formatDate(d.registrationDeadline, 'short')}</td>
                <td className="whitespace-nowrap tabular-nums">{formatDate(d.lateDeadline, 'short')}</td>
                {hasScores && (
                  <td className="whitespace-nowrap tabular-nums">{d.scoreRelease ? formatDate(d.scoreRelease, 'short') : '—'}</td>
                )}
                <td>
                  <DateStatusTag status={status} lateFee={schedule.lateFee} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Expandable week-by-week plan for one test date. */
export function StudyPlan({
  examName,
  date,
  today,
  content,
  defaultOpen,
}: {
  examName: string;
  date: ExamTestDate;
  today: string;
  content: StudyPlanContent;
  defaultOpen?: boolean;
}) {
  const phases = buildStudyPlan(date.testDate, content);
  const startBy = phases[0].start;
  const weeksLeft = Math.floor(daysBetween(today, date.testDate) / 7);
  const isLate = today > startBy;

  return (
    <details className="group border-t border-divider" open={defaultOpen}>
      {/* The section heading already says "study plan", so each row only names its date. */}
      <summary className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-4 hover:bg-neutral-100">
        <span className="min-w-40 flex-1 font-heading text-[22px] tabular-nums">
          {formatTestDate(date)}
          <span className="sr-only"> {examName} study plan</span>
        </span>
        <span className="text-sm text-neutral-700">
          {isLate ? `${weeksLeft} ${weeksLeft === 1 ? 'week' : 'weeks'} left` : `Start by ${formatDate(startBy, 'short')}`}
        </span>
        <span className="inline-flex items-center gap-1 font-heading text-[17px] text-accent-700">
          <span className="group-open:hidden">Show plan</span>
          <span className="hidden group-open:inline">Hide plan</span>
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden />
        </span>
      </summary>

      <div className="pb-6 pt-1">
        {date.bestFor && (
          <p className="mb-5 mt-0 text-[15px] text-neutral-700">
            <strong className="font-semibold text-text">Best for:</strong> {date.bestFor}
          </p>
        )}

        {isLate && (
          <p className="mb-5 mt-0 border-l-2 border-accent bg-accent-100 px-4 py-3 text-[15px] text-accent-900">
            Fewer than {RECOMMENDED_PREP_WEEKS} weeks left? Take a diagnostic test this week, focus on your 2–3 weakest
            skills, and fit in at least two full timed practice tests before test day.
          </p>
        )}

        <ol className="m-0 grid list-none gap-8 p-0 sm:grid-cols-2">
          {phases.map((phase) => (
            <li key={phase.title} className="border-t border-accent pt-3">
              <p className="m-0 font-heading text-xl font-semibold">{phase.title}</p>
              <p className="mb-2 mt-0 text-[13px] text-accent-700 tabular-nums">
                {formatDate(phase.start, 'short')} – {formatDate(phase.end, 'short')}
              </p>
              <ul className="m-0 list-disc space-y-1.5 pl-4 text-[15px]">
                {phase.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </details>
  );
}

/** Study plans for every upcoming date of a schedule. The first plan opens by default. */
export function StudyPlanList({
  examName,
  schedule,
  content,
  openFirst = true,
  showRegionLabel = false,
}: {
  examName: string;
  schedule: ExamSchedule;
  content: StudyPlanContent;
  openFirst?: boolean;
  /** Small group label (e.g. "US test dates") for exams with more than one schedule. */
  showRegionLabel?: boolean;
}) {
  const today = todayIn(schedule.timeZone);
  const upcoming = schedule.dates.filter((d) => d.testDate > today);
  if (!upcoming.length) return null;
  return (
    <div>
      {showRegionLabel && <h3 className="kicker mb-3 text-[13px] font-normal">{schedule.shortRegion} test dates</h3>}
      <div className="border-b border-divider">
        {upcoming.map((d, i) => (
          <StudyPlan
            key={d.testDate}
            examName={examName}
            date={d}
            today={today}
            content={content}
            defaultOpen={openFirst && i === 0}
          />
        ))}
      </div>
    </div>
  );
}
