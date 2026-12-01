import type { ExamSchedule } from '@/lib/exams/dates';
import { daysBetween, formatDate, formatTestDate, getDateStatus, getUpcomingDates, todayIn } from '@/lib/exams/dates';
import { DateStatusTag } from './DateStatusTag';
import { LinkButton } from './LinkButton';

/** "3 weeks away" / "In 5 days" */
function away(days: number): string {
  if (days < 21) return days === 1 ? 'Tomorrow' : `In ${days} days`;
  return `${Math.round(days / 7)} weeks away`;
}

/** Next few test dates of one schedule, with status and registration deadline (SAT/ACT hero). */
export function UpcomingDatesCard({
  title,
  schedule,
  allHref,
  count = 4,
}: {
  title: string;
  schedule: ExamSchedule;
  allHref: string;
  count?: number;
}) {
  const today = todayIn(schedule.timeZone);
  const dates = getUpcomingDates(schedule, today).slice(0, count);
  return (
    <div className="border border-divider bg-neutral-100 px-6 py-7 sm:px-8">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h2 className="m-0 text-[26px]">{title}</h2>
        <LinkButton href={allHref} variant="ghost" size="sm">
          All dates →
        </LinkButton>
      </div>
      {dates.length === 0 && <p className="m-0 border-t border-divider pt-3.5 text-neutral-700">New dates are coming soon.</p>}
      {dates.map((d) => {
        const status = getDateStatus(d, today);
        const deadline =
          status === 'open'
            ? `register by ${formatDate(d.registrationDeadline, 'short')}`
            : status === 'late'
              ? `late deadline ${formatDate(d.lateDeadline, 'short')}`
              : 'registration closed';
        return (
          <div key={d.testDate} className="grid grid-cols-[1fr_auto] gap-1 border-t border-divider py-3.5">
            <span className="font-heading text-2xl tabular-nums">{formatTestDate(d, 'short')}</span>
            <span className="self-center">
              <DateStatusTag status={status} />
            </span>
            <span className="col-span-2 text-sm text-neutral-700">
              {away(daysBetween(today, d.testDate))} · {deadline}
            </span>
          </div>
        );
      })}
    </div>
  );
}
