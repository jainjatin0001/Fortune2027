import { JsonLd } from '@/components/seo/JsonLd';
import { faqJsonLd } from '@/lib/seo';
import { SideHeadingSection } from './Section';

export type FaqItem = { q: string; a: string };

/**
 * Questions as native <details>, with the heading on the left. The same array
 * feeds FAQPage JSON-LD (set `schema={false}` if another FAQ on the page owns it).
 */
export function Faq({ title, items, schema = true }: { title: string; items: FaqItem[]; schema?: boolean }) {
  return (
    <SideHeadingSection title={title} className="py-24">
      {schema && <JsonLd data={faqJsonLd(items)} />}
      <div className="border-b border-divider">
        {items.map((f) => (
          <details key={f.q} className="group border-t border-divider py-[18px]">
            <summary className="flex items-baseline justify-between gap-4 font-heading text-[22px]">
              {f.q}
              <span aria-hidden className="text-base text-accent-700 transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mb-0 mt-2.5">{f.a}</p>
          </details>
        ))}
      </div>
    </SideHeadingSection>
  );
}
