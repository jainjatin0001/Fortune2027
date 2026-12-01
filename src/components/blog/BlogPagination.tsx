import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/** Page numbers to show: first, last, current ±1, with null for gaps. */
function pageList(current: number, total: number): (number | null)[] {
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out: (number | null)[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push(null);
    out.push(p);
  });
  return out;
}

/** Server-rendered pagination: plain links, so every page is crawlable and works without JS. */
export function BlogPagination({ page, totalPages, hrefFor }: { page: number; totalPages: number; hrefFor: (page: number) => string }) {
  if (totalPages <= 1) return null;

  const base = 'inline-flex h-10 min-w-10 items-center justify-center rounded-[4px] border border-divider px-3 font-heading text-[17px] text-text no-underline';
  const link = `${base} hover:bg-text/7`;
  const disabled = `${base} opacity-45`;

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 flex-wrap mt-12">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} rel="prev" className={`${link} gap-1`}>
          <ChevronLeft className="w-4 h-4" aria-hidden /> Previous
        </Link>
      ) : (
        <span className={`${disabled} gap-1`} aria-disabled>
          <ChevronLeft className="w-4 h-4" aria-hidden /> Previous
        </span>
      )}

      {pageList(page, totalPages).map((p, i) =>
        p === null ? (
          <span key={`gap-${i}`} className="px-1 text-sm text-neutral-700" aria-hidden>…</span>
        ) : p === page ? (
          <span key={p} className={`${base} border-accent text-accent-700`} aria-current="page">{p}</span>
        ) : (
          <Link key={p} href={hrefFor(p)} className={link} aria-label={`Page ${p}`}>
            {p}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} rel="next" className={`${link} gap-1`}>
          Next <ChevronRight className="w-4 h-4" aria-hidden />
        </Link>
      ) : (
        <span className={`${disabled} gap-1`} aria-disabled>
          Next <ChevronRight className="w-4 h-4" aria-hidden />
        </span>
      )}
    </nav>
  );
}
