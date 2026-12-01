import { cn } from '@/lib/utils';

/** Error banner for public-site forms (contact page, contact pop-up). */
export function FormError({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div role="alert" className={cn('border-l-2 border-error bg-error-bg px-4 py-3 text-sm text-error-text', className)}>
      {children}
    </div>
  );
}
