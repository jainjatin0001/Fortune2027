import type { Metadata } from 'next';
import { STATUS_PAGES } from '@/constants';
import { SiteShell } from '@/components/site/SiteShell';
import { StatusPage } from '@/components/site/StatusPage';
import { LinkButton } from '@/components/site/LinkButton';

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
};

const COPY = STATUS_PAGES.notFound;

export default function NotFound() {
  return (
    <SiteShell>
      <StatusPage
        kicker={COPY.kicker}
        title={COPY.title}
        text={COPY.text}
        links={COPY.links}
        actions={<LinkButton href={COPY.primary.href}>{COPY.primary.label}</LinkButton>}
      />
    </SiteShell>
  );
}
