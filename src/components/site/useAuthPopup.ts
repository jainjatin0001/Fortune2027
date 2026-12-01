'use client';

import { useCallback } from 'react';
import { useAuth, useClerk } from '@clerk/nextjs';
import { CLERK_SITE_APPEARANCE } from './clerkAppearance';

/**
 * For actions that need an account (checkout, enrolling). We never send people to the
 * /sign-in or /sign-up pages: call `requireAuth()` first. Signed in → true. Signed out →
 * opens the Clerk sign-up pop-up (it links to sign-in for returning users), returns false,
 * and brings the user back to this page afterwards.
 */
export function useAuthPopup() {
  const { isSignedIn } = useAuth();
  const clerk = useClerk();

  const openAuth = useCallback(
    (returnTo?: string) => {
      const url = returnTo ?? window.location.href;
      clerk.openSignUp({ appearance: CLERK_SITE_APPEARANCE, forceRedirectUrl: url, signInForceRedirectUrl: url });
    },
    [clerk]
  );

  const requireAuth = useCallback(
    (returnTo?: string) => {
      if (isSignedIn) return true;
      openAuth(returnTo);
      return false;
    },
    [isSignedIn, openAuth]
  );

  return { requireAuth, openAuth };
}
