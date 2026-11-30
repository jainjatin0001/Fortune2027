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

  const base = 'inline-flex items-center justify-center min-w-10 h-10 px-3 rounded-xl text-sm font-semibold transition-colors';
  const idle = { background: 'var(--color-card)', border: '1px solid var(--color-card-border)', color: 'var(--color-foreground)' };
  const disabled = { ...idle, opacity: 0.45 };

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 flex-wrap mt-12">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} rel="prev" className={`${base} gap-1 hover:border-[var(--color-accent)]`} style={idle}>
          <ChevronLeft className="w-4 h-4" aria-hidden /> Previous
        </Link>
      ) : (
        <span className={`${base} gap-1`} style={disabled} aria-disabled>
          <ChevronLeft className="w-4 h-4" aria-hidden /> Previous
        </span>
      )}

      {pageList(page, totalPages).map((p, i) =>
        p === null ? (
          <span key={`gap-${i}`} className="px-1 text-sm" style={{ color: 'var(--color-muted-foreground)' }} aria-hidden>…</span>
        ) : p === page ? (
          <span key={p} className={base} aria-current="page" style={{ background: 'var(--color-accent)', color: '#fff' }}>{p}</span>
        ) : (
          <Link key={p} href={hrefFor(p)} className={`${base} hover:border-[var(--color-accent)]`} style={idle} aria-label={`Page ${p}`}>
            {p}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} rel="next" className={`${base} gap-1 hover:border-[var(--color-accent)]`} style={idle}>
          Next <ChevronRight className="w-4 h-4" aria-hidden />
        </Link>
      ) : (
        <span className={`${base} gap-1`} style={disabled} aria-disabled>
          Next <ChevronRight className="w-4 h-4" aria-hidden />
        </span>
      )}
    </nav>
  );
}
