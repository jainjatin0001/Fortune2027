import { REVIEWS, VERIFIED_RESULTS } from '@/constants';
import { Plate } from './Plate';
import { Section, SectionHead } from './Section';

/**
 * "What families say": review cards and the verified results table.
 * Each part renders only when it has real entries in constants; with both
 * empty the whole section is hidden.
 */
export function FamiliesSay() {
  if (!REVIEWS.length && !VERIFIED_RESULTS.length) return null;
  return (
    <Section className="pt-24">
      {REVIEWS.length > 0 && (
        <>
          <SectionHead title="What families say" aside="Shared with permission" />
          <div className="grid gap-10 md:grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
            {REVIEWS.map((r) => (
              <figure key={r.name + r.quote.slice(0, 20)} className="m-0 flex flex-col gap-[18px] border-t border-accent pt-[22px]">
                <div role="img" aria-label="5 out of 5" className="text-[15px] tracking-[3px] text-accent-700">
                  ★★★★★
                </div>
                <blockquote className="m-0 flex-1 font-heading text-[25px] italic leading-[1.3]">“{r.quote}”</blockquote>
                <figcaption className="m-0 flex items-center gap-3.5 text-[15px] text-text">
                  <Plate src={r.photo} sizes="60px" className="h-[60px] w-[60px] flex-none border-[3px]" />
                  <span className="flex flex-col">
                    <span className="font-heading text-xl font-semibold">{r.name}</span>
                    <span className="text-sm text-neutral-700">{r.meta}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </>
      )}

      {VERIFIED_RESULTS.length > 0 && (
        <div className={REVIEWS.length ? 'mt-[72px]' : ''}>
          <h3 className="mb-3 text-2xl">Recent results</h3>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th className="text-right">First test</th>
                  <th className="text-right">Official score</th>
                  <th className="text-right">Weeks</th>
                </tr>
              </thead>
              <tbody>
                {VERIFIED_RESULTS.map((r) => (
                  <tr key={r.student + r.officialScore}>
                    <td>{r.student}</td>
                    <td className="text-right tabular-nums">{r.firstTest}</td>
                    <td className="text-right tabular-nums">{r.officialScore}</td>
                    <td className="text-right tabular-nums">{r.weeks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2.5 text-[13px] text-neutral-700">Verified official scores, shared with family permission.</p>
        </div>
      )}
    </Section>
  );
}
