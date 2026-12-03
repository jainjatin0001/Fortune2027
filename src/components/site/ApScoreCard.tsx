import { Check } from 'lucide-react';
import type { AP_SCORE_CARD } from '@/constants';

/** AP prep hero: an AP score report (1–5 scale) with per-subject scores and the college-credit line. */
export function ApScoreCard({ card }: { card: typeof AP_SCORE_CARD }) {
  return (
    <figure className="m-0 border border-divider bg-neutral-100 p-7 shadow-md sm:p-10">
      <p className="kicker m-0">{card.kicker}</p>
      <p className="m-0 mt-1.5 font-heading text-[clamp(24px,2.6vw,30px)] leading-tight">{card.title}</p>

      <div className="mt-6 grid items-center gap-8 border-t border-text pt-6 sm:grid-cols-[auto_minmax(0,1fr)]">
        {/* Headline score */}
        <div className="flex flex-col items-center gap-2">
          <span className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-accent font-heading text-[64px] leading-none text-accent-700 lining-nums">
            {card.overall}
          </span>
          <span className="text-[13px] uppercase tracking-[0.12em] text-neutral-700">{card.overallLabel}</span>
        </div>

        {/* Per-subject scores */}
        <ul className="m-0 list-none p-0">
          {card.subjects.map((s) => (
            <li key={s.name} className="flex items-baseline justify-between gap-4 border-b border-divider py-2.5 last:border-b-0">
              <span className="text-[15px]">AP {s.name}</span>
              <span className={`font-heading text-2xl leading-none lining-nums ${s.score === 5 ? 'text-accent-700' : ''}`}>{s.score}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-divider pt-4">
        <span className="inline-flex items-center gap-2 border border-success bg-success-bg px-3 py-1.5 text-sm font-semibold text-success">
          <Check className="h-4 w-4" aria-hidden />
          {card.credit}
        </span>
        <span className="text-[13px] text-neutral-700">{card.scale}</span>
      </div>
    </figure>
  );
}
