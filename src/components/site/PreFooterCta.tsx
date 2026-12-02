'use client';

import { usePathname } from 'next/navigation';
import { AuthLink } from './AuthLink';
import { Button } from '@/components/ui/button';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { PRE_FOOTER_CTA } from '@/constants';

/** Band above the footer on every public page except PRE_FOOTER_CTA.hiddenOn; PRE_FOOTER_CTA.byPath changes the wording per page. */
export function PreFooterCta() {
  const pathname = usePathname();
  if (PRE_FOOTER_CTA.hiddenOn.includes(pathname)) return null;
  const { title, primary, secondary } = { ...PRE_FOOTER_CTA, ...PRE_FOOTER_CTA.byPath[pathname] };
  return (
    <section className="border-t border-divider">
      <div className="container-site flex flex-wrap items-center justify-between gap-8 py-[72px]">
        <h2 className="section-title max-w-[640px] text-[clamp(30px,3.6vw,40px)]">{title}</h2>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="sitePrimary" size="site">
            <AuthLink href={primary.href} signedOutHref={primary.signedOutHref}>
              {primary.label}
            </AuthLink>
          </Button>
          <ContactModalButton preset="advisor" variant="siteSecondary" size="site">
            {secondary}
          </ContactModalButton>
        </div>
      </div>
    </section>
  );
}
