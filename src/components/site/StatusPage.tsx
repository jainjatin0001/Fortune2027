import Link from 'next/link';
import type { SiteLink } from '@/constants';
import { Section } from './Section';

/**
 * Short full-page message (404, error, payment result): kicker, heading, text,
 * optional link list, and up to two actions passed in as nodes.
 */
export function StatusPage({
  kicker,
  title,
  text,
  links,
  actions,
}: {
  kicker: string;
  title: string;
  text: string;
  links?: SiteLink[];
  actions?: React.ReactNode;
}) {
  return (
    <Section className="flex min-h-[60vh] flex-col items-start justify-center gap-5 py-24">
      <span className="kicker">{kicker}</span>
      <h1 className="display-md">{title}</h1>
      <p className="lead max-w-xl">{text}</p>
      {links && (
        <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 font-heading text-xl">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="link">
                {l.label} →
              </Link>
            </li>
          ))}
        </ul>
      )}
      {actions && <div className="mt-2 flex flex-wrap gap-3">{actions}</div>}
    </Section>
  );
}
