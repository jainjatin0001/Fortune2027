import type { Metadata } from 'next';
import { SignUp } from '@clerk/nextjs';
import { CLERK_SITE_APPEARANCE } from '@/components/site/clerkAppearance';

export const metadata: Metadata = {
  title: 'Sign Up',
  robots: { index: false, follow: true },
};

/** Fallback page (direct links, auth redirects). On the site, sign-in/up open as pop-ups instead. */
export default function SignUpPage() {
  return (
    <div className="site-tokens flex min-h-screen items-center justify-center bg-surface py-16">
      <SignUp appearance={CLERK_SITE_APPEARANCE} />
    </div>
  );
}
