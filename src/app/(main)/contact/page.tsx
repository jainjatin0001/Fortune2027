import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { CONTACT_EMAIL, CONTACT_INTERESTS, CONTACT_PHONE, ROUTES, CONTACT_CALL_STEPS, type ContactInterest } from '@/constants';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { Steps } from '@/components/site/Steps';
import { ContactForm } from './ContactForm';

export const metadata: Metadata = pageMetadata({
  title: 'Contact Us & Book a Free Consultation',
  path: ROUTES.contact,
  description:
    'Book a free 20-minute consultation with a Delta Tutors tutor, or send us a message about SAT, ACT, AP or coding tutoring for students in the US and Canada.',
});

const isInterest = (v: unknown): v is ContactInterest => CONTACT_INTERESTS.includes(v as ContactInterest);

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ interest?: string }> }) {
  const { interest } = await searchParams;
  return (
    <>
      <Breadcrumbs items={[{ name: 'Contact', path: ROUTES.contact }]} />
      <div className="container-site grid items-start gap-16 pb-24 pt-12 lg:grid-cols-2">
        <div className="flex flex-col gap-[18px]">
          <h1 className="display-lg">Book a free consultation</h1>
          <p className="lead">
            A 20-minute video call with a tutor. Bring a recent score or take the free diagnostic first. Parents are welcome.
          </p>
          <ContactModalButton preset="advisor" variant="sitePrimary" size="siteLg" className="self-start">
            Request a call
          </ContactModalButton>
          <div className="mt-6">
            <Steps steps={CONTACT_CALL_STEPS} numbered stacked />
          </div>
        </div>

        <div className="flex flex-col gap-[18px] border border-divider p-6 sm:p-8">
          <ContactForm initialInterest={isInterest(interest) ? interest : undefined} />
          <div className="flex flex-col gap-1 border-t border-divider pt-4 text-[15px]">
            <a href={`mailto:${CONTACT_EMAIL}`} className="link break-all">
              {CONTACT_EMAIL}
            </a>
            <a href={`tel:${CONTACT_PHONE.tel}`} className="link">
              {CONTACT_PHONE.display}
            </a>
            <span className="text-neutral-700">We reply within one business day.</span>
          </div>
        </div>
      </div>
    </>
  );
}
