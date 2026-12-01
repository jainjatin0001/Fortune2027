import { Check } from 'lucide-react';
import type { TermPlan } from '@/constants';
import { cn } from '@/lib/utils';

/** Sample week-by-week term plan with a floating "next session" card. Illustration only (aria labels describe it). */
export function TermPlanCard({ plan }: { plan: TermPlan }) {
  return (
    <div className="relative sm:pb-28">
      <figure className="m-0 border border-divider bg-neutral-100 p-7 shadow-md sm:p-10">
        <div className="flex items-baseline justify-between gap-3">
          <p className="kicker m-0">{plan.kicker}</p>
          <span className="text-sm text-neutral-700">{plan.badge}</span>
        </div>
        <p className="mb-6 mt-3 font-heading text-[clamp(26px,3vw,34px)] leading-tight">{plan.title}</p>

        <ol className="m-0 list-none border-y border-divider p-0">
          {plan.weeks.map((w) => {
            const current = w.state === 'current';
            return (
              <li
                key={w.week}
                className={cn(
                  'flex items-center gap-4 border-b border-divider py-4 last:border-b-0 sm:gap-6',
                  current && '-mx-5 bg-accent-100 px-5'
                )}
              >
                <StateDot state={w.state} />
                <span className="w-14 shrink-0 whitespace-nowrap font-heading text-lg text-neutral-700 tabular-nums">Wk {w.week}</span>
                <span className={cn('min-w-0 flex-1', w.state === 'done' && 'text-neutral-700')}>{w.topic}</span>
                {w.tag && (
                  <span className={cn('shrink-0 text-[13px]', current ? 'text-accent-900' : 'tag tag-outline')}>{w.tag}</span>
                )}
              </li>
            );
          })}
        </ol>

        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 text-[15px]">
          <span className="text-neutral-700">{plan.footer}</span>
          <span className="font-heading text-lg text-accent-700">{plan.pace}</span>
        </div>
      </figure>

      <div className="ml-auto mt-4 w-[min(300px,85%)] border border-accent bg-neutral-100 p-6 shadow-lg sm:absolute sm:-right-6 sm:bottom-0 sm:mt-0">
        <p className="m-0 text-[13px] uppercase tracking-[0.12em] text-neutral-700">{plan.next.kicker}</p>
        <p className="mb-2 mt-2 font-heading text-[28px] leading-tight">{plan.next.title}</p>
        <p className="m-0 text-[15px] text-neutral-700">{plan.next.text}</p>
      </div>
    </div>
  );
}

function StateDot({ state }: { state: TermPlan['weeks'][number]['state'] }) {
  const base = 'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border';
  if (state === 'done')
    return (
      <span className={cn(base, 'border-accent text-accent-700')}>
        <Check className="h-3.5 w-3.5" aria-label="Done" />
      </span>
    );
  if (state === 'current')
    return (
      <span className={cn(base, 'border-accent')}>
        <span className="h-2 w-2 rounded-full bg-accent-700" />
        <span className="sr-only">This week</span>
      </span>
    );
  return <span className={cn(base, 'border-neutral-400')} aria-hidden />;
}
