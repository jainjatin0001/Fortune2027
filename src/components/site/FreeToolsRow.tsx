import Link from 'next/link';

export type FreeItem = { title: string; description: string; href: string };

/** Columns of free tools, each with a "Free" kicker, separated by vertical hairlines. */
export function FreeToolsRow({ items }: { items: FreeItem[] }) {
  return (
    <div className="grid border-t border-divider sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="group flex flex-col gap-2 border-b border-divider py-7 text-text no-underline sm:pr-7 lg:border-b-0 lg:px-7 lg:first:pl-0 lg:last:pr-0 lg:[&:not(:first-child)]:border-l"
        >
          <span className="kicker">Free</span>
          <span className="font-heading text-[26px] font-semibold leading-tight group-hover:text-accent-700">{item.title}</span>
          <span className="text-[15px] text-neutral-700">{item.description}</span>
        </Link>
      ))}
    </div>
  );
}
