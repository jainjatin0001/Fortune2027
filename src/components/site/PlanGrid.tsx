'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactModal } from '@/components/shared/ContactModal';
import { HOURLY_RATE, PRICING_PLANS, effectiveHourlyRate, type PricingPlan, ROUTES, PAY_AS_YOU_GO_FEATURES } from '@/constants';
import { cn } from '@/lib/utils';
import { useAuthPopup } from './useAuthPopup';


function PlanCard({
  name,
  description,
  price,
  per,
  rate,
  popular,
  features,
  cta,
}: {
  name: string;
  description: string;
  price: string;
  per: string;
  rate: string;
  popular?: boolean;
  features: string[];
  cta: React.ReactNode;
}) {
  return (
    <div className={cn('flex flex-col gap-3 bg-bg p-7', popular && 'shadow-[inset_0_0_0_1px_var(--color-accent)]')}>
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="m-0 text-[30px]">{name}</h2>
        {popular && <span className="tag tag-accent">Most chosen</span>}
      </div>
      <p className="m-0 min-h-[42px] text-sm text-neutral-700">{description}</p>
      <div className="font-heading text-5xl leading-none tabular-nums">
        {price}
        <span className="text-lg">{per}</span>
      </div>
      <span className="text-[13px] text-neutral-700">{rate}</span>
      {cta}
      <ul className="m-0 mt-2 flex list-none flex-col p-0 text-sm">
        {features.map((f) => (
          <li key={f} className="border-t border-divider py-2">
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Pay-as-you-go plus the monthly plans. Pay-as-you-go opens the contact pop-up.
 * Plan buttons start Stripe checkout, or with `bookOnly` say "Book a session" and open the contact pop-up
 * too (no checkout, no sign-in), pre-filled with `course`.
 */
export function PlanGrid({ bookOnly, course }: { bookOnly?: boolean; course?: string } = {}) {
  const { requireAuth, openAuth } = useAuthPopup();
  // The plan whose "Book a session" was clicked; null = pop-up closed
  const [bookingPlan, setBookingPlan] = useState<string | null>(null);
  const [loadingPlan, setLoadingPlan] = useState<PricingPlan['id'] | null>(null);
  const [error, setError] = useState(false);

  async function checkout(planId: PricingPlan['id']) {
    if (!requireAuth()) return;
    setLoadingPlan(planId);
    setError(false);
    try {
      const res = await fetch(ROUTES.api.checkout, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId }),
      });
      if (res.status === 401) {
        // Session expired since the page loaded
        setLoadingPlan(null);
        openAuth();
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error ?? 'Checkout failed');
      window.location.assign(data.url);
    } catch {
      setLoadingPlan(null);
      setError(true);
    }
  }

  const ctaClass = 'mt-2 w-full';
  return (
    <>
      <ContactModal
        open={bookingPlan !== null}
        onOpenChange={(open) => !open && setBookingPlan(null)}
        preset="pricing"
        defaultCourse={course}
        plan={bookingPlan ?? undefined}
      />
      <div className="grid gap-px border border-divider bg-divider sm:grid-cols-2 xl:grid-cols-4">
        <PlanCard
          name="Pay as you go"
          description="Single sessions when you need them."
          price={`$${HOURLY_RATE}`}
          per=" / hour"
          rate="No commitment"
          features={PAY_AS_YOU_GO_FEATURES}
          cta={
            <Button variant="sitePrimary" size="site" className={ctaClass} onClick={() => setBookingPlan(`Pay as you go · $${HOURLY_RATE} / hour`)}>
              Book a session
            </Button>
          }
        />
        {PRICING_PLANS.map((plan) => (
          <PlanCard
            key={plan.id}
            name={plan.name}
            description={plan.description}
            price={`$${plan.price}`}
            per=" / month"
            rate={`$${effectiveHourlyRate(plan)} per hour`}
            popular={plan.isPopular}
            features={plan.features}
            cta={
              bookOnly ? (
                <Button
                  variant="sitePrimary"
                  size="site"
                  className={ctaClass}
                  onClick={() => setBookingPlan(`${plan.name} · $${plan.price} / month`)}
                >
                  Book a session
                </Button>
              ) : (
                <Button
                  variant="sitePrimary"
                  size="site"
                  className={ctaClass}
                  disabled={loadingPlan !== null}
                  onClick={() => checkout(plan.id)}
                >
                  {loadingPlan === plan.id ? <Loader2 className="h-4 w-4 animate-spin" aria-label="Loading" /> : `Choose ${plan.name}`}
                </Button>
              )
            }
          />
        ))}
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-accent-800">
          We couldn&apos;t start checkout. Please try again, or contact us and we&apos;ll set up your plan.
        </p>
      )}
    </>
  );
}
