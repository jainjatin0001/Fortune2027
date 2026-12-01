import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * Photo in the matted "plate" frame. Without `src` it renders the striped
 * stand-in; the label (what photo goes here) only shows in development.
 */
export function Plate({
  src,
  alt = '',
  label,
  className,
  sizes = '(min-width: 1024px) 600px, 100vw',
  priority,
  unoptimized,
}: {
  src?: string;
  alt?: string;
  label?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** For URLs from the database (admin uploads, pasted links) whose host may not be in next.config. */
  unoptimized?: boolean;
}) {
  if (src) {
    return (
      <div className={cn('plate relative overflow-hidden', className)}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} unoptimized={unoptimized} className="object-cover" />
      </div>
    );
  }
  return (
    <div aria-hidden className={cn('plate plate-placeholder flex items-center justify-center', className)}>
      {process.env.NODE_ENV !== 'production' && label && (
        <span className="px-2 text-center font-mono text-xs text-neutral-700">{label}</span>
      )}
    </div>
  );
}
