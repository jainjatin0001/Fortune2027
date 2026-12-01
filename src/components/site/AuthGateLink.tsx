'use client';

import Link from 'next/link';
import { useAuth } from '@clerk/nextjs';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuthPopup } from './useAuthPopup';

const VARIANT = { primary: 'sitePrimary', secondary: 'siteSecondary' } as const;

/**
 * Link to a signed-in page (dashboard quizzes, mock tests). Guests get the
 * sign-up / sign-in pop-up and land on `href` afterwards, never the /sign-in page.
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
  const { openAuth } = useAuthPopup();

  if (variant === 'link') {
    const content = (
      <>
        {children} <ArrowRight className="inline h-4 w-4" aria-hidden />
      </>
    );
    return isSignedIn ? (
      <Link href={href} className={cn('link', className)}>
        {content}
      </Link>
    ) : (
      <button type="button" onClick={() => openAuth(href)} className={cn('link cursor-pointer text-left', className)}>
        {content}
      </button>
    );
  }

  if (isSignedIn) {
    return (
      <Button asChild variant={VARIANT[variant]} size={size} className={className}>
        <Link href={href}>{children}</Link>
      </Button>
    );
  }
  return (
    <Button type="button" variant={VARIANT[variant]} size={size} className={className} onClick={() => openAuth(href)}>
      {children}
    </Button>
  );
}
