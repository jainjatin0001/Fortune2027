import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export type LevelColumn = { title: string; sub: string; highlight?: boolean; cta?: React.ReactNode };
export type LevelRow = { label: string; values: boolean[] };

/** Feature-by-level comparison: ticks and dashes per column, with an optional call to action under each column. */
export function LevelTable({ columns, rows }: { columns: LevelColumn[]; rows: LevelRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b border-divider">
            <th scope="col" className="w-[38%] py-4">
              <span className="sr-only">Feature</span>
            </th>
            {columns.map((c) => (
              <th key={c.title} scope="col" className="px-3 py-4 text-center text-[13px] font-normal uppercase tracking-[0.1em]">
                <span className={cn('block font-semibold', c.highlight ? 'text-accent-700' : 'text-neutral-700')}>{c.title}</span>
                <span className="block text-neutral-700">{c.sub}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-divider">
              <th scope="row" className="py-5 pr-4 text-lg font-normal">
                {r.label}
              </th>
              {r.values.map((v, i) => (
                <td key={columns[i].title} className="px-3 py-5 text-center text-accent-700">
                  {v ? <Check className="mx-auto h-6 w-6" aria-label="Included" /> : <span aria-label="Not included">—</span>}
                </td>
              ))}
            </tr>
          ))}
          {columns.some((c) => c.cta) && (
            <tr className="border-b border-divider">
              <td />
              {columns.map((c) => (
                <td key={c.title} className="px-3 py-5 text-center">
                  {c.cta}
                </td>
              ))}
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
