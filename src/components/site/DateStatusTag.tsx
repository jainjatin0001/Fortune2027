import type { DateStatus } from '@/lib/exams/dates';

const TAGS: Record<DateStatus, { label: string; className: string }> = {
  open: { label: 'Open', className: 'tag-accent' },
  late: { label: 'Late registration', className: 'tag-outline' },
  closed: { label: 'Registration closed', className: 'tag-neutral' },
  past: { label: 'Past', className: 'tag-neutral' },
};

/** Registration status of a test date (upcoming-dates card, test dates tables). */
export function DateStatusTag({ status, lateFee }: { status: DateStatus; /** Shown on "Late registration" when published. */ lateFee?: number }) {
  const t = TAGS[status];
  return (
    <span className={`tag ${t.className}`}>
      {t.label}
      {status === 'late' && lateFee ? ` (+$${lateFee})` : ''}
    </span>
  );
}
