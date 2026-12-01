'use client';

import { cn } from '@/lib/utils';

export type SegmentedOption<V extends string | number> = { value: V; label: React.ReactNode; title?: string };

/**
 * Joined row of radio buttons ("Parent | Student", "5 | 10 | 20 | 30"). Real radio inputs, so arrow
 * keys and screen readers work; `legend` labels the group (pass `legendClassName="sr-only"` to hide it).
 */
export function Segmented<V extends string | number>({
  name,
  legend,
  legendClassName,
  options,
  value,
  onChange,
  disabled,
  fill,
  size = 'md',
  className,
}: {
  name: string;
  legend: React.ReactNode;
  legendClassName?: string;
  options: readonly SegmentedOption<V>[];
  value: V;
  onChange: (v: V) => void;
  disabled?: boolean;
  /** Stretch to the container width with equal segments. */
  fill?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}) {
  return (
    <fieldset className={cn('m-0 min-w-0 border-0 p-0', className)} disabled={disabled}>
      <legend className={cn('mb-1.5 block p-0 text-[13px] text-neutral-700', legendClassName)}>{legend}</legend>
      <div className={cn('overflow-hidden rounded-[4px] border border-divider', fill ? 'flex w-full' : 'inline-flex')}>
        {options.map((o, i) => {
          const on = o.value === value;
          return (
            <label
              key={String(o.value)}
              title={o.title}
              className={cn(
                'relative flex cursor-pointer items-center justify-center text-center has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-accent',
                size === 'sm' ? 'py-[7px] text-sm' : 'py-2.5 text-[15px]',
                fill ? 'min-w-0 flex-1 px-2' : 'px-4',
                i > 0 && 'border-l border-divider',
                on ? 'bg-accent-100 text-accent-900 shadow-[inset_0_0_0_1px_var(--color-accent)]' : 'hover:bg-text/7'
              )}
            >
              <input type="radio" name={name} value={String(o.value)} checked={on} onChange={() => onChange(o.value)} className="sr-only" />
              {o.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
