import type { Metadata } from 'next';
import { SignIn } from '@clerk/nextjs';
import { CLERK_SITE_APPEARANCE } from '@/components/site/clerkAppearance';

export const metadata: Metadata = {
  title: 'Sign In',
  robots: { index: false, follow: true },
};

/** Fallback page (direct links, auth redirects). On the site, sign-in/up open as pop-ups instead. */
export default function SignInPage() {
  return (
    <div className="site-tokens flex min-h-screen items-center justify-center bg-surface py-16">
      <SignIn appearance={CLERK_SITE_APPEARANCE} />
    </div>
  );
}
