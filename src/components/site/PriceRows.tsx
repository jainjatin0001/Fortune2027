import { HOURLY_RATE, PRICING_PLANS } from '@/constants';

/** Compact price list (home "When you want a person"): one row per monthly plan, plus a single session. */
export function PriceRows() {
  const rows = [
    ...PRICING_PLANS.map((p) => ({ name: p.name, short: `${p.sessionsPerMonth} sessions`, price: `$${p.price}/mo` })),
    { name: 'Single session', short: 'no plan', price: `$${HOURLY_RATE}/hr` },
  ];
  return (
    <div className="flex flex-col">
      {rows.map((r) => (
        <div
          key={r.name}
          className="flex items-baseline justify-between gap-4 border-t border-divider py-4 font-heading text-xl sm:text-2xl"
        >
          <span>
            {r.name} · {r.short}
          </span>
          <span className="tabular-nums">{r.price}</span>
        </div>
      ))}
    </div>
  );
}
