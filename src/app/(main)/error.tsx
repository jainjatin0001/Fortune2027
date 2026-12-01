'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { STATUS_PAGES } from '@/constants';
import { StatusPage } from '@/components/site/StatusPage';
import { LinkButton } from '@/components/site/LinkButton';

const COPY = STATUS_PAGES.error;

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage
      kicker={COPY.kicker}
      title={COPY.title}
      text={COPY.text}
      actions={
        <>
          <Button variant="sitePrimary" size="site" onClick={() => unstable_retry()}>
            {COPY.retry}
          </Button>
          <LinkButton href={COPY.secondary.href} variant="secondary">
            {COPY.secondary.label}
          </LinkButton>
        </>
      }
    />
  );
}
