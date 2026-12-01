import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { formatDate } from '@/lib/exams/dates';
import { LEGAL_DOCS, LEGAL_LAST_UPDATED, type LegalDocKey } from '@/constants/legal-content';
import { Breadcrumbs } from './Breadcrumbs';
import { Section } from './Section';

export function legalMetadata(doc: LegalDocKey): Metadata {
  const d = LEGAL_DOCS[doc];
  return pageMetadata({ title: d.title, description: d.metaDescription, path: d.path });
}

/** One legal document (privacy, terms, refunds, accessibility) from legal-content.ts. */
export function LegalPage({ doc }: { doc: LegalDocKey }) {
  const d = LEGAL_DOCS[doc];
  return (
    <>
      <Breadcrumbs items={[{ name: d.label, path: d.path }]} />
      <Section className="pb-24 pt-12">
        <article className="flex max-w-[760px] flex-col gap-4 text-[17px] leading-[1.7]">
          <h1 className="display-md">{d.title}</h1>
          <p className="m-0 text-sm text-neutral-700">Last updated {formatDate(LEGAL_LAST_UPDATED)}</p>
          <p className="lead">{d.intro}</p>
          {d.sections.map((s) => (
            <section key={s.heading} className="mt-6 flex flex-col gap-3 border-t border-divider pt-6">
              <h2 className="m-0 font-heading text-[28px] font-normal">{s.heading}</h2>
              {s.paragraphs?.map((p) => (
                <p key={p.slice(0, 40)} className="m-0">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="m-0 list-disc space-y-1.5 pl-5">
                  {s.bullets.map((b) => (
                    <li key={b.slice(0, 40)}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </Section>
    </>
  );
}
