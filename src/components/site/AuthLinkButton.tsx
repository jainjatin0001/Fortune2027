'use client';

import { useAuth } from '@clerk/nextjs';
import { LinkButton } from './LinkButton';

/**
 * LinkButton whose destination depends on sign-in state, so pages stay static
 * (no server-side auth check). Uses the signed-out link until Clerk loads.
 */
export function AuthLinkButton({
  signedInHref,
  signedOutHref,
  ...props
}: Omit<React.ComponentProps<typeof LinkButton>, 'href'> & { signedInHref: string; signedOutHref: string }) {
  const { isSignedIn } = useAuth();
  return <LinkButton href={isSignedIn ? signedInHref : signedOutHref} {...props} />;
}
