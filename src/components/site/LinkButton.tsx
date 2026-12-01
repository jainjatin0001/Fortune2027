import Link from 'next/link';
import { Button } from '@/components/ui/button';

const VARIANT = { primary: 'sitePrimary', secondary: 'siteSecondary', ghost: 'siteGhost' } as const;
const SIZE = { sm: 'siteSm', md: 'site', lg: 'siteLg' } as const;

/** A link styled as a site button: <LinkButton href="/pricing" variant="secondary">Plans</LinkButton> */
export function LinkButton({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof VARIANT;
  size?: keyof typeof SIZE;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Button asChild variant={VARIANT[variant]} size={SIZE[size]} className={className}>
      <Link href={href}>{children}</Link>
    </Button>
  );
}
