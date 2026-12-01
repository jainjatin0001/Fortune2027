import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { PageHero } from '@/components/site/PageHero';
import { Plate } from '@/components/site/Plate';
import { Section } from '@/components/site/Section';
import { NumberedList } from '@/components/site/NumberedList';
import { LinkButton } from '@/components/site/LinkButton';
import { ROUTES, CODING_TRACKS } from '@/constants';

export const metadata: Metadata = pageMetadata({
  title: 'Coding Classes for Teens: Python, AI & Web Development',
  path: ROUTES.coding,
  description:
    'Online coding classes for high school students: Python, machine learning, data science and web development with live 1:1 mentors. For teens in the US and Canada.',
});


export default function CodingPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Coding', path: ROUTES.coding }]} />
      <PageHero
        kicker="Coding for teens"
        title="Learn Python by building things, one to one."
        lead="Live online coding lessons for high school students, from a first program to data science, machine learning and web apps. Every track ends in a project the student can show."
        actions={
          <>
            <ContactModalButton preset="advisor" defaultCourse="Coding" variant="sitePrimary" size="siteLg">
              Book a free trial lesson
            </ContactModalButton>
            <LinkButton href={ROUTES.pricing} variant="secondary" size="lg">Plans</LinkButton>
          </>
        }
        aside={<Plate label="screenshot · a student's finished project" className="min-h-[300px] lg:min-h-[400px]" />}
      />

      <Section className="pb-24">
        <h2 className="section-title mb-5">Tracks</h2>
        <NumberedList items={CODING_TRACKS} />
      </Section>
    </>
  );
}
