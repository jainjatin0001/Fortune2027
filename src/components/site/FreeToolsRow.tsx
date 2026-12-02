import { AuthLink } from './AuthLink';

/** `signedOutHref` (optional) sends guests somewhere else, e.g. the dashboard preview for the diagnostic. */
export type FreeItem = { title: string; description: string; href: string; signedOutHref?: string };

/** Columns of free tools, each with a "Free" kicker, separated by vertical hairlines. */
export function FreeToolsRow({ items }: { items: FreeItem[] }) {
  return (
    <div className="grid border-t border-divider sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <AuthLink
          key={item.href}
          href={item.href}
          signedOutHref={item.signedOutHref}
          className="group flex flex-col gap-2 border-b border-divider py-7 text-text no-underline sm:pr-7 lg:border-b-0 lg:px-7 lg:first:pl-0 lg:last:pr-0 lg:[&:not(:first-child)]:border-l"
        >
          <span className="kicker">Free</span>
          <span className="font-heading text-[26px] font-semibold leading-tight group-hover:text-accent-700">{item.title}</span>
          <span className="text-[15px] text-neutral-700">{item.description}</span>
        </AuthLink>
      ))}
    </div>
  );
}
