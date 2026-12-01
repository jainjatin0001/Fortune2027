export type Step = { title: string; text: string; /** Small accent label above the title, e.g. "Sep – Dec". */ label?: string };

/**
 * Columns with an accent top rule ("How it works", "How we prepare you").
 * `numbered` adds the large 1, 2, 3 numerals.
 */
export function Steps({ steps, numbered, stacked }: { steps: Step[]; numbered?: boolean; /** One column at every width (narrow spaces). */ stacked?: boolean }) {
  return (
    <div className={stacked ? 'grid gap-10' : 'grid gap-12 md:grid-cols-[repeat(auto-fit,minmax(240px,1fr))]'}>
      {steps.map((s, i) => (
        <div key={s.title} className="border-t border-accent pt-[18px]">
          {numbered && <div className="font-heading text-[56px] leading-none text-accent-700">{i + 1}</div>}
          {s.label && <div className="font-heading text-lg text-accent-700">{s.label}</div>}
          <h3 className={`text-[26px] ${numbered ? 'mt-3.5' : s.label ? 'mt-1.5' : ''} mb-1.5`}>{s.title}</h3>
          <p className="m-0">{s.text}</p>
        </div>
      ))}
    </div>
  );
}
