import Link from 'next/link';
import { cn } from '@/lib/utils';

export type Fact = { label: string; value: string; href?: string };

/** Row of short facts between hairlines (next test dates, price, region). 2 columns on phones, 4 from md. */
export function FactStrip({ facts }: { facts: Fact[] }) {
  return (
    <div className="container-site">
      <div className="grid grid-cols-2 border-y border-divider md:grid-cols-4">
        {facts.map((f, i) => {
          const cell = cn(
            'flex flex-col gap-0.5 py-5 pr-6 no-underline text-text border-divider',
            i % 2 === 1 ? 'border-l pl-6' : 'pl-0',
            i >= 2 && 'border-t md:border-t-0',
            i === 2 && 'md:border-l md:pl-6'
          );
          const body = (
            <>
              <span className="text-[13px] text-neutral-700">{f.label}</span>
              <span className="font-heading text-[22px] tabular-nums">{f.value}</span>
            </>
          );
          return f.href ? (
            <Link key={f.label} href={f.href} className={cn(cell, 'hover:bg-neutral-100')}>
              {body}
            </Link>
          ) : (
            <div key={f.label} className={cell}>
              {body}
            </div>
          );
        })}
      </div>
    </div>
  );
}
