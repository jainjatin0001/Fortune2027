import Image from 'next/image';
import Link from 'next/link';
import { APP_NAME, ROUTES, SITE_TAGLINE_SHORT } from '@/constants';
import { LOGO_PATH } from '@/lib/seo';
import { cn } from '@/lib/utils';

/** Shield + "Delta Tutors" wordmark. Header shows the tagline; footer is the compact, dark-background version. */
export function Logo({ variant = 'header', className }: { variant?: 'header' | 'footer'; className?: string }) {
  const header = variant === 'header';
  return (
    <Link href={ROUTES.home} className={cn('flex items-center gap-2.5 no-underline', className)}>
      <Image
        src={LOGO_PATH}
        alt=""
        width={328}
        height={481}
        priority={header}
        className={cn('w-auto', header ? 'h-10' : 'h-9')}
      />
      <span className="flex flex-col leading-none">
        <span className={cn('font-heading text-2xl', header ? 'font-semibold text-text' : 'text-neutral-100')}>
          {APP_NAME}
        </span>
        {header && (
          <span className="mt-[3px] font-heading text-[13px] italic text-accent-700">{SITE_TAGLINE_SHORT}</span>
        )}
      </span>
    </Link>
  );
}
