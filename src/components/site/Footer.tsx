import Link from 'next/link';
import { APP_NAME, FOOTER_BLURB, FOOTER_LINKS, NAV_MENU_LABELS, NAV_PAGE_LINKS, PRACTICE_LINKS, SOCIAL_LINKS, TRADEMARK_NOTICE, type SiteLink } from '@/constants';
import { LEGAL_LINKS } from '@/constants/legal-content';
import { AuthLink } from './AuthLink';
import { Logo } from './Logo';

const COLUMNS: { title: string; links: SiteLink[] }[] = [
  { title: NAV_MENU_LABELS.prep, links: FOOTER_LINKS.testPrep },
  { title: NAV_PAGE_LINKS.practice.label, links: PRACTICE_LINKS.map((t) => ({ label: t.shortLabel, href: t.href, signedOutHref: t.signedOutHref })) },
  { title: 'Coding', links: FOOTER_LINKS.coding },
  { title: 'Company', links: FOOTER_LINKS.company },
];

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-200">
      <div className="container-site flex flex-col gap-8 pb-7 pt-14">
        <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-[repeat(auto-fit,minmax(160px,1fr))]">
          <div className="col-span-2 flex flex-col gap-2.5 sm:col-span-1">
            <Logo variant="footer" />
            <p className="m-0 text-neutral-400">{FOOTER_BLURB}</p>
            <div className="flex gap-3.5">
              {SOCIAL_LINKS.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="text-accent-300 hover:text-accent-200">
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-[7px]">
              <h2 className="m-0 font-heading text-[17px] font-normal tracking-normal text-accent-300">{col.title}</h2>
              {col.links.map((l) => (
                <AuthLink key={l.href} href={l.href} signedOutHref={l.signedOutHref} className="hover:text-accent-300">
                  {l.label}
                </AuthLink>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-between gap-6 border-t border-neutral-700 pt-[18px] text-xs text-neutral-400">
          <span className="max-w-[720px]">{TRADEMARK_NOTICE}</span>
          <span className="flex flex-wrap gap-4">
            <span>
              © {new Date().getFullYear()} {APP_NAME}
            </span>
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-neutral-200">
                {l.label}
              </Link>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
