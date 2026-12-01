import type { Metadata } from 'next';
import { STATUS_PAGES } from '@/constants';
import { StatusPage } from '@/components/site/StatusPage';
import { LinkButton } from '@/components/site/LinkButton';

export const metadata: Metadata = {
  title: 'Payment Successful',
  robots: { index: false, follow: false },
};

const COPY = STATUS_PAGES.paymentSuccess;

export default function Page() {
  return (
    <StatusPage
      kicker={COPY.kicker}
      title={COPY.title}
      text={COPY.text}
      actions={
        <>
          <LinkButton href={COPY.primary.href}>{COPY.primary.label}</LinkButton>
          <LinkButton href={COPY.secondary.href} variant="secondary">
            {COPY.secondary.label}
          </LinkButton>
        </>
      }
    />
  );
}
