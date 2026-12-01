import { cn } from '@/lib/utils';

/** Page section inside the 1240px container. `band` gives the full-width surface background. */
export function Section({
  band,
  id,
  className,
  children,
}: {
  band?: boolean;
  id?: string;
  /** Classes for the inner container (padding, grid, …). */
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn(band && 'bg-surface')}>
      <div className={cn('container-site', className)}>{children}</div>
    </section>
  );
}

/** Section H2 with an optional note or link aligned to the right. */
export function SectionHead({
  title,
  aside,
  className,
}: {
  title: string;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('mb-8 flex flex-wrap items-baseline justify-between gap-3', className)}>
      <h2 className="section-title">{title}</h2>
      {typeof aside === 'string' ? <span className="text-neutral-700">{aside}</span> : aside}
    </div>
  );
}

/** Heading (and intro) in the left third, content in the right two thirds. */
export function SideHeadingSection({
  title,
  intro,
  className,
  children,
}: {
  title: string;
  intro?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Section className={cn('grid gap-14 lg:grid-cols-3', className)}>
      <div>
        <h2 className="section-title">{title}</h2>
        {intro && <p className="mt-3 max-w-[340px] text-neutral-700">{intro}</p>}
      </div>
      <div className="min-w-0 lg:col-span-2">{children}</div>
    </Section>
  );
}
