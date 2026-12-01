'use client';

import Link from 'next/link';
import { SignUpButton, useAuth } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { CLERK_SITE_APPEARANCE } from './clerkAppearance';

/**
 * Starts a mock test: signed-in students go straight to `testPath`; guests get
 * the Clerk sign-up pop-up and land on `testPath` once their account exists.
 */
export function StartTestButton({
  testPath,
  signedOutLabel,
  signedInLabel,
}: {
  testPath: string;
  signedOutLabel: string;
  signedInLabel: string;
}) {
  const { isSignedIn } = useAuth();
  if (isSignedIn) {
    return (
      <Button asChild variant="sitePrimary" size="siteLg">
        <Link href={testPath}>{signedInLabel}</Link>
      </Button>
    );
  }
  return (
    <SignUpButton mode="modal" appearance={CLERK_SITE_APPEARANCE} forceRedirectUrl={testPath} signInForceRedirectUrl={testPath}>
      <Button variant="sitePrimary" size="siteLg">
        {signedOutLabel}
      </Button>
    </SignUpButton>
  );
}
