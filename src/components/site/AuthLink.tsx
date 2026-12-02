'use client';

import Link from 'next/link';
import { useAuth } from '@clerk/nextjs';

/**
 * Plain link whose destination can depend on sign-in state (the button version is AuthLinkButton).
 * With `signedOutHref`, guests go there and signed-in users go to `href`; without it, it is an ordinary link.
 * Uses the signed-out link until Clerk loads, so pages stay static.
 */
export function AuthLink({
  href,
  signedOutHref,
  ...props
}: Omit<React.ComponentProps<typeof Link>, 'href'> & { href: string; signedOutHref?: string }) {
  const { isSignedIn } = useAuth();
  return <Link href={signedOutHref && !isSignedIn ? signedOutHref : href} {...props} />;
}
