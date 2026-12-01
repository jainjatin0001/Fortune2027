import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { EXAMS } from '@/lib/exams';
import { DIAGNOSTIC_PAGE, ROUTES } from '@/constants';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { PageHero } from '@/components/site/PageHero';
import { Plate } from '@/components/site/Plate';
import { Section } from '@/components/site/Section';
import { Steps } from '@/components/site/Steps';
import { StartTestButton } from '@/components/site/StartTestButton';

export const metadata: Metadata = pageMetadata({ ...DIAGNOSTIC_PAGE.meta, path: ROUTES.diagnostic });

/** Landing page for the free SAT diagnostic: sign up (or sign in), then start the mock test. */
export default function FreePracticeTestPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: EXAMS.sat.prepLabel, path: ROUTES.satPrep },
          { name: 'Free practice test', path: ROUTES.diagnostic },
        ]}
      />
      <PageHero
        kicker={DIAGNOSTIC_PAGE.kicker}
        title={DIAGNOSTIC_PAGE.title}
        lead={DIAGNOSTIC_PAGE.lead}
        actions={
          <StartTestButton
            testPath={EXAMS.sat.mockTestPath}
            signedOutLabel={DIAGNOSTIC_PAGE.ctaSignedOut}
            signedInLabel={DIAGNOSTIC_PAGE.ctaSignedIn}
          />
        }
        note={DIAGNOSTIC_PAGE.note}
        aside={<Plate label="screenshot · sample score report" className="min-h-[300px] lg:min-h-[420px]" />}
      />
      <Section className="pb-24">
        <Steps steps={DIAGNOSTIC_PAGE.features} />
      </Section>
    </>
  );
}
