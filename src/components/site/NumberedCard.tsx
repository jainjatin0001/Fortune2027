import type { Step } from './Steps';

/** Card with a kicker, numbered steps between hairlines and an optional closing note (e.g. "How practice works"). */
export function NumberedCard({ kicker, steps, note }: { kicker: string; steps: Step[]; note?: string }) {
  return (
    <div className="border border-divider bg-neutral-100 p-7 shadow-md sm:p-10">
      <p className="kicker m-0 border-b border-divider pb-4">{kicker}</p>
      <ol className="m-0 list-none p-0">
        {steps.map((s, i) => (
          <li key={s.title} className="grid grid-cols-[48px_1fr] gap-4 border-b border-divider py-6 sm:grid-cols-[88px_1fr]">
            <span className="font-heading text-[40px] leading-none text-accent-700">{i + 1}</span>
            <div>
              <p className="m-0 font-heading text-2xl">{s.title}</p>
              <p className="m-0 mt-1 text-neutral-700">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      {note && <p className="mb-0 mt-5 text-neutral-700">{note}</p>}
    </div>
  );
}
