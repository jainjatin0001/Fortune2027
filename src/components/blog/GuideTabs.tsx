import Link from 'next/link';
import { cn } from '@/lib/utils';

/** Category tabs under the Guides heading. `active` is the current category slug ('' = All). */
export function GuideTabs({
  categories,
  active,
  hrefFor,
}: {
  categories: { name: string; slug: string }[];
  active: string;
  hrefFor: (slug: string) => string;
}) {
  const tabs = [{ name: 'All', slug: '' }, ...categories];
  return (
    <nav aria-label="Guide topics" className="flex flex-wrap gap-x-6 gap-y-2 border-b border-divider pb-3 font-heading text-lg">
      {tabs.map((t) => {
        const on = t.slug === active;
        return (
          <Link
            key={t.slug || 'all'}
            href={hrefFor(t.slug)}
            aria-current={on ? 'page' : undefined}
            className={cn(
              'text-text no-underline hover:text-accent-700',
              on && '-mb-[13px] border-b border-accent pb-[11px] text-accent-700'
            )}
          >
            {t.name}
          </Link>
        );
      })}
    </nav>
  );
}
