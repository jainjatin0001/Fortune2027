import Link from 'next/link';
import type { SiteLink } from '@/constants';

export type InfoColumn = { kicker?: string; title: string; text: string; links?: SiteLink[] };

/** Short blocks under a hairline: kicker, title, text and optional links (e.g. US / Canada / International). */
export function InfoColumns({ columns }: { columns: InfoColumn[] }) {
  return (
    <div className="grid gap-12 md:grid-cols-[repeat(auto-fit,minmax(240px,1fr))]">
      {columns.map((col) => (
        <div key={col.title} className="border-t border-divider pt-6">
          {col.kicker && <p className="kicker m-0">{col.kicker}</p>}
          <h3 className="mb-2 mt-2 text-[30px]">{col.title}</h3>
          <p className="m-0 text-neutral-700">{col.text}</p>
          {col.links && (
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {col.links.map((l) => (
                <Link key={l.label} href={l.href} className="link">
                  {l.label} <span aria-hidden>→</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
