import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { PLAN_COMPARISON, PRICING_PLANS, effectiveHourlyRate, ROUTES, BILLING_FAQ } from '@/constants';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { Section } from '@/components/site/Section';
import { PlanGrid } from '@/components/site/PlanGrid';
import { Faq } from '@/components/site/Faq';

export const metadata: Metadata = pageMetadata({
  title: 'Pricing & Tutoring Plans',
  path: ROUTES.pricing,
  description:
    'Compare Delta Tutors plans for live 1:1 online SAT, ACT, AP and coding tutoring. Monthly plans in USD for families in the US and Canada.',
});


const COMPARE_ROWS: { label: string; values: string[] }[] = [
  { label: 'Live 1:1 sessions', values: PRICING_PLANS.map((p) => `${p.sessionsPerMonth} hrs / month`) },
  { label: 'Effective hourly rate', values: PRICING_PLANS.map((p) => `$${effectiveHourlyRate(p)}`) },
  ...PLAN_COMPARISON,
];

export default function PricingPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Pricing', path: ROUTES.pricing }]} />
      <Section className="flex flex-col gap-3.5 pb-10 pt-12">
        <h1 className="display-lg">Plans and pricing</h1>
        <p className="lead max-w-[640px]">
          Live 1:1 tutoring for SAT, ACT, AP and coding. Monthly, in USD, cancel anytime. Every plan starts with a free
          diagnostic and consultation.
        </p>
      </Section>

      <Section>
        {/* Booking only: plans open the contact pop-up instead of Stripe checkout */}
        <PlanGrid bookOnly />
      </Section>

      <Section className="pt-20">
        <h2 className="section-title mb-5">Compare plans</h2>
        <div className="overflow-x-auto">
          <table className="data-table min-w-[640px]">
            <thead>
              <tr>
                <th>
                  <span className="sr-only">Feature</span>
                </th>
                {PRICING_PLANS.map((p) => (
                  <th key={p.id} className={p.isPopular ? 'text-accent-700' : undefined}>
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.label}>
                  <td>{row.label}</td>
                  {row.values.map((v, i) => (
                    <td key={PRICING_PLANS[i].id} className="tabular-nums">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Faq title="Billing questions" items={BILLING_FAQ} />
    </>
  );
}
