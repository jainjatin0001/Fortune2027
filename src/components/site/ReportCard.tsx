import Image from 'next/image';
import type { SampleReport } from '@/constants';
import { LOGO_PATH } from '@/lib/seo';

/** Sample parent progress report: sessions table, two stat boxes and the tutor's note. */
export function ReportCard({ report }: { report: SampleReport }) {
  const [c1, c2, c3] = report.columns;
  return (
    <figure className="m-0 border border-divider bg-neutral-100 p-7 shadow-md sm:p-14">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="kicker m-0">{report.kicker}</p>
          <p className="mb-2 mt-2 font-heading text-[clamp(26px,3vw,34px)] leading-tight">{report.title}</p>
          <p className="m-0 text-[15px] text-neutral-700">{report.meta}</p>
        </div>
        <Image src={LOGO_PATH} alt="" width={328} height={481} className="h-10 w-auto shrink-0" />
      </div>

      <table className="mt-6 w-full border-collapse border-t border-text text-left">
        <thead>
          <tr className="text-[13px] uppercase tracking-[0.08em] text-neutral-700">
            <th scope="col" className="py-4 pr-4 font-normal">{c1}</th>
            <th scope="col" className="py-4 pr-4 font-normal">{c2}</th>
            <th scope="col" className="py-4 text-right font-normal">{c3}</th>
          </tr>
        </thead>
        <tbody>
          {report.rows.map(([a, b, c]) => (
            <tr key={a + b} className="border-t border-divider">
              <th scope="row" className="py-4 pr-4 font-normal text-neutral-700">{a}</th>
              <td className="py-4 pr-4">{b}</td>
              <td className="py-4 text-right font-heading text-lg tabular-nums">{c}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {report.stats.map((s) => (
          <div key={s.label} className="border border-divider p-5">
            <p className="m-0 text-sm text-neutral-700">{s.label}</p>
            <p className="m-0 mt-1 font-heading text-2xl leading-snug tabular-nums">{s.value}</p>
          </div>
        ))}
      </div>

      <blockquote className="m-0 mt-7 border-l-2 border-accent pl-6">
        <p className="m-0 text-[13px] uppercase tracking-[0.12em] text-neutral-700">{report.noteLabel}</p>
        <p className="m-0 mt-1 font-heading text-[22px] italic leading-snug">{report.note}</p>
      </blockquote>
      <figcaption className="mt-6 text-[13px] text-neutral-700">{report.footer}</figcaption>
    </figure>
  );
}
