import { cn } from '@/lib/utils';

/**
 * Page opening: kicker, H1, lead, buttons, and an optional right column
 * (plate photo or a card such as upcoming dates). `size="xl"` is the home hero.
 */
export function PageHero({
  kicker,
  title,
  lead,
  actions,
  note,
  aside,
  size = 'lg',
}: {
  kicker?: string;
  title: string;
  lead?: React.ReactNode;
  actions?: React.ReactNode;
  /** Small line under the buttons. */
  note?: React.ReactNode;
  aside?: React.ReactNode;
  size?: 'xl' | 'lg';
}) {
  const xl = size === 'xl';
  return (
    <section
      className={cn(
        'container-site grid items-center',
        aside && 'lg:grid-cols-2',
        xl ? 'gap-16 pb-14 pt-12 sm:pt-[72px]' : 'gap-16 pb-[72px] pt-12'
      )}
    >
      <div className={cn('flex flex-col justify-center', xl ? 'gap-[22px]' : 'gap-5')}>
        {kicker && <p className="kicker m-0">{kicker}</p>}
        <h1 className={xl ? 'display-xl' : 'display-lg'}>{title}</h1>
        {lead && <p className="lead max-w-[540px]">{lead}</p>}
        {actions && <div className={cn('flex flex-wrap gap-3', xl && 'mt-1.5')}>{actions}</div>}
        {note && <p className="m-0 text-sm text-neutral-700">{note}</p>}
      </div>
      {aside}
    </section>
  );
}
