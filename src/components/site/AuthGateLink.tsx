'use client';

import Link from 'next/link';
import { useAuth } from '@clerk/nextjs';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GUEST_DASHBOARD_PATH } from '@/lib/exams';
import { cn } from '@/lib/utils';

const VARIANT = { primary: 'sitePrimary', secondary: 'siteSecondary' } as const;

/**
 * Link to a signed-in page (dashboard quizzes, mock tests). Signed-in students go to `href`;
 * guests go to the dashboard preview (greyed dashboard with the sign-up card), same as the diagnostic.
 * `variant="link"` renders a text link with an arrow; otherwise a site button.
 */
export function AuthGateLink({
  href,
  variant = 'link',
  size = 'site',
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof VARIANT | 'link';
  size?: 'siteSm' | 'site' | 'siteLg';
  className?: string;
  children: React.ReactNode;
}) {
  const { isSignedIn } = useAuth();
  const target = isSignedIn ? href : GUEST_DASHBOARD_PATH;

  if (variant === 'link') {
    const content = (
      <>
        {children} <ArrowRight className="inline h-4 w-4" aria-hidden />
      </>
    );
    return (
      <Link href={target} className={cn('link', className)}>
        {content}
      </Link>
    );
  }

  return (
    <Button asChild variant={VARIANT[variant]} size={size} className={className}>
      <Link href={target}>{children}</Link>
    </Button>
  );
}
