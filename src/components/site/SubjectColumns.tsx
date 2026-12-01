import Link from 'next/link';
import type { SiteLink } from '@/constants';

export type SubjectColumn = { title: string; items: string[]; link?: SiteLink };

/** Subject lists side by side: a dark rule, the subject name, then topics between hairlines and an optional link. */
export function SubjectColumns({ columns }: { columns: SubjectColumn[] }) {
  return (
    <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {columns.map((col) => (
        <div key={col.title} className="border-t border-text">
          <h3 className="my-0 border-b border-divider py-4 text-[30px]">{col.title}</h3>
          <ul className="m-0 list-none p-0">
            {col.items.map((item) => (
              <li key={item} className="border-b border-divider py-3 last:border-b-0">
                {item}
              </li>
            ))}
          </ul>
          {col.link && (
            <Link href={col.link.href} className="link mt-3 inline-block">
              {col.link.label} <span aria-hidden>→</span>
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}
