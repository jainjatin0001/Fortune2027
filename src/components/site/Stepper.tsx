import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

/** "1 Choose — 2 Answer — 3 Results" progress row. Steps before `current` (0-based) show a tick. */
export function Stepper({ steps, current, aside }: { steps: readonly string[]; current: number; aside?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-divider bg-neutral-100 px-5 py-3 sm:px-8">
      <ol className="m-0 flex list-none flex-wrap items-center gap-x-3 gap-y-2 p-0">
        {steps.map((label, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={label} className="flex items-center gap-3" aria-current={active ? 'step' : undefined}>
              {i > 0 && <span aria-hidden className="hidden h-px w-8 bg-divider sm:block" />}
              <span
                className={cn(
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-heading text-sm',
                  active && 'border-accent-700 bg-accent-700 text-neutral-100',
                  done && 'border-accent text-accent-700',
                  !active && !done && 'border-neutral-400 text-neutral-700'
                )}
              >
                {done ? <Check className="h-4 w-4" aria-label="Done" /> : i + 1}
              </span>
              <span className={cn('font-heading text-[17px]', active ? 'text-text' : 'hidden text-neutral-700 sm:inline')}>{label}</span>
            </li>
          );
        })}
      </ol>
      {aside && <span className="text-sm text-neutral-700">{aside}</span>}
    </div>
  );
}
