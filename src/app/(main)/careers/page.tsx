import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { PageHero } from '@/components/site/PageHero';
import { Section } from '@/components/site/Section';
import { Steps } from '@/components/site/Steps';
import { LinkButton } from '@/components/site/LinkButton';
import { ROUTES, CAREER_PERKS, CAREER_ROLE_GROUPS, CAREER_STEPS } from '@/constants';

export const metadata: Metadata = pageMetadata({
  title: 'Careers',
  path: ROUTES.careers,
  description: 'Join Delta Tutors as a remote SAT, ACT, AP or coding tutor, subject matter expert, content creator, UGC creator, video editor or Meta ads expert.',
});




export default function CareersPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Careers', path: ROUTES.careers }]} />
      <PageHero
        kicker="Careers at Delta Tutors"
        title="Teach, create and grow with us."
        lead="We're building a global team of tutors, subject matter experts and creators who help high school students reach their best in the SAT, ACT, AP exams and coding."
        actions={
          <>
            <ContactModalButton preset="careers" variant="sitePrimary" size="siteLg">
              Apply now
            </ContactModalButton>
            <LinkButton href="#open-roles" variant="secondary" size="lg">
              View open roles
            </LinkButton>
          </>
        }
      />

      <Section band className="py-[72px]">
        <h2 className="section-title mb-10">Do your best work, your way</h2>
        <Steps steps={CAREER_PERKS} />
      </Section>

      <Section id="open-roles" className="scroll-mt-24 py-24">
        <h2 className="section-title mb-3">Open roles</h2>
        <p className="mb-12 mt-0 max-w-[620px] text-neutral-700">
          We welcome applications from professionals worldwide. Pick a role and apply in under two minutes.
        </p>
        <div className="flex flex-col gap-16">
          {CAREER_ROLE_GROUPS.map(({ id, eyebrow, title, subtitle, roles }) => (
            <section key={id} aria-labelledby={`${id}-heading`}>
              <p className="kicker m-0">{eyebrow}</p>
              <h3 id={`${id}-heading`} className="mb-1 mt-1 text-[30px]">
                {title}
              </h3>
              <p className="mb-7 mt-0 text-neutral-700">{subtitle}</p>
              <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
                {roles.map((r) => (
                  <article key={r.title} className="flex flex-col gap-3 border-t border-accent pt-4">
                    <div>
                      <h4 className="m-0 font-heading text-2xl">{r.title}</h4>
                      <p className="m-0 text-[13px] text-neutral-700">{r.type}</p>
                    </div>
                    <p className="m-0 text-[15px]">{r.desc}</p>
                    <div>
                      <p className="mb-1 mt-0 text-[13px] text-neutral-700">What we look for</p>
                      <ul className="m-0 list-none p-0 text-[15px]">
                        {r.lookFor.map((item) => (
                          <li key={item} className="border-t border-divider py-1.5">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <ContactModalButton
                      preset="careers"
                      defaultCourse={r.title}
                      variant="sitePrimary"
                      size="siteSm"
                      aria-label={`Apply for ${r.title}`}
                      className="mt-auto self-start"
                    >
                      Apply now
                    </ContactModalButton>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Section>

      <Section band className="py-[72px]">
        <h2 className="section-title mb-10">How we hire</h2>
        <Steps steps={CAREER_STEPS} numbered />
      </Section>

      <Section className="flex flex-wrap items-center justify-between gap-8 py-[72px]">
        <div className="max-w-[640px]">
          <h2 className="section-title mb-3">Don&apos;t see your role?</h2>
          <p className="m-0 text-[17px]">
            If you&apos;re an educator, expert or creator who can help students succeed, send us an open application and
            tell us how you&apos;d like to contribute.
          </p>
        </div>
        <ContactModalButton preset="careers" defaultCourse="Open Application" variant="sitePrimary" size="site">
          Send an open application
        </ContactModalButton>
      </Section>
    </>
  );
}
