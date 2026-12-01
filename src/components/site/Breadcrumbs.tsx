import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';
import { ROUTES } from '@/constants';

export type Crumb = { name: string; path: string };

/**
 * "Home / Section / Page" row for inner pages. Emits the matching BreadcrumbList
 * JSON-LD from the same array, so the visible trail and the schema never drift.
 * Pass the trail without Home; the last item is the current page.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail: Crumb[] = [{ name: 'Home', path: ROUTES.home }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <nav aria-label="Breadcrumb" className="container-site pt-4 text-[13px] text-neutral-700">
        <ol className="m-0 flex list-none flex-wrap gap-2 p-0">
          {trail.map((c, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={c.path} className="flex gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {last ? (
                  <span aria-current="page">{c.name}</span>
                ) : (
                  <Link href={c.path} className="link">
                    {c.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
