import Link from 'next/link';
import { cn } from '@/lib/utils';

export type NumberedItem = {
  title: string;
  description: string;
  /** Row links here when set. */
  href?: string;
  /** Accent link text on the right, e.g. "SAT prep". */
  cta?: string;
  /** Plain text in a third column instead of a CTA (e.g. what a coding track builds). */
  detail?: string;
  /** Anchor id, e.g. for /coding#data-science. */
  id?: string;
};

/** Hairline-separated rows numbered 01, 02, … ("What we teach", coding tracks). */
export function NumberedList({ items }: { items: NumberedItem[] }) {
  return (
    <div className="flex flex-col border-b border-divider">
      {items.map((item, i) => {
        const cls = cn(
          'grid grid-cols-[40px_minmax(0,1fr)] items-baseline gap-x-5 gap-y-2 border-t border-divider py-[22px] text-text no-underline sm:grid-cols-[56px_minmax(0,1fr)_auto]',
          item.detail && 'sm:grid-cols-[56px_minmax(0,1fr)_minmax(0,1fr)] sm:gap-x-6',
          item.href && 'hover:bg-neutral-100'
        );
        const body = (
          <>
            <span className="font-heading text-[22px] tabular-nums text-accent-700">{String(i + 1).padStart(2, '0')}</span>
            <span>
              <span className="block font-heading text-[28px] font-semibold leading-tight">{item.title}</span>
              <span className="mt-1 block text-neutral-700">{item.description}</span>
            </span>
            {item.cta && (
              <span className="col-start-2 font-heading text-[17px] text-accent-700 sm:col-start-auto">{item.cta} →</span>
            )}
            {item.detail && <span className="col-start-2 text-neutral-800 sm:col-start-auto">{item.detail}</span>}
          </>
        );
        return item.href ? (
          <Link key={item.title} id={item.id} href={item.href} className={cls}>
            {body}
          </Link>
        ) : (
          <div key={item.title} id={item.id} className={cn(cls, 'scroll-mt-24')}>
            {body}
          </div>
        );
      })}
    </div>
  );
}
