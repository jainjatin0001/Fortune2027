'use client';

import { useId, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { SITE_FIELD_CLASS } from '@/components/site/fieldClass';
import { FormError } from '@/components/site/FormError';
import { ROUTES } from '@/constants';

/** Copy + email subject for each place the contact pop-up is used. */
const PRESETS = {
  /** Home pricing section and pay-as-you-go cards. */
  advisor: {
    title: 'Talk to an Advisor',
    description: 'Free consultation, no commitment.',
    subjectPrefix: 'Advisor Enquiry',
    success: 'Our advisors will contact you within 24 hours to help you choose the right plan.',
    successTitle: "We'll be in touch!",
    courseLabel: 'Course / Subject',
    coursePlaceholder: 'e.g. SAT Prep, AP Calc BC, Coding',
    messagePlaceholder: 'Tell us about your goals and current level...',
    fallbackMessage: 'Looking for guidance on',
    submitLabel: 'Send Message',
    messageRows: 3,
  },
  /** "Book a session" on the plan cards (pricing and high-school pages). */
  pricing: {
    title: 'Book a session',
    description: "Tell us the subject and a few times that suit you. We'll match a tutor and confirm your first session.",
    subjectPrefix: 'Rate/Pricing Query',
    success: 'Thanks for reaching out. Our team will contact you within 24 hours.',
    successTitle: "We'll be in touch!",
    courseLabel: 'Course / Subject',
    coursePlaceholder: 'e.g. SAT Prep, AP Calc BC, Coding',
    messagePlaceholder: 'Tell us about your goals and current level...',
    fallbackMessage: 'Looking for guidance on',
    submitLabel: 'Send Message',
    messageRows: 3,
  },
  /** Coding page "Book a free trial lesson". */
  trial: {
    title: 'Book a free trial lesson',
    description: "A free one-to-one coding lesson with a mentor. Tell us the student's level and we'll suggest a time.",
    subjectPrefix: 'Trial Lesson Request',
    success: 'Thanks. A mentor will email you within 24 hours to fix a time for the trial lesson.',
    successTitle: "We'll be in touch!",
    courseLabel: 'Course / Subject',
    coursePlaceholder: 'e.g. Python, Web development',
    messagePlaceholder: "Student's grade, any coding they've done, and days or times that suit you...",
    fallbackMessage: 'Free trial lesson for',
    submitLabel: 'Request trial lesson',
    messageRows: 3,
  },
  /** Careers page applications. */
  careers: {
    title: 'Apply to Delta Tutors',
    description: 'Tell us about yourself. We review every application.',
    subjectPrefix: 'Career Application',
    success: 'Thanks for applying. If your profile is a fit, our team will reach out by email within 5 working days.',
    successTitle: 'Application received!',
    courseLabel: 'Role',
    coursePlaceholder: 'e.g. SAT Math Tutor, Video Editor',
    messagePlaceholder: 'Your experience, subjects or skills, time zone, and a link to your LinkedIn, CV or portfolio...',
    fallbackMessage: 'Applying for',
    submitLabel: 'Submit Application',
    messageRows: 5,
  },
} as const;

export type ContactPreset = keyof typeof PRESETS;
type Preset = ContactPreset;
type Status = 'idle' | 'loading' | 'success' | 'error';

type ContactModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Pre-fills the "Course / Subject" (or "Role") field, e.g. "SAT Prep". */
  defaultCourse?: string;
  preset?: Preset;
  /** The plan the visitor picked, e.g. "Scholar · $429 / month": shown in the pop-up and sent with the message. */
  plan?: string;
};

/**
 * Accessible contact pop-up that posts to /api/contact. Built on the shared
 * Radix Dialog: focus trap, Esc to close, labelled title/description, and
 * theme colours that work in dark mode. The form unmounts when closed, so it
 * starts fresh each time.
 */
export function ContactModal({ open, onOpenChange, defaultCourse = '', preset = 'advisor', plan }: ContactModalProps) {
  const copy = PRESETS[preset];
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* site-tokens: the dialog portals outside .site, so it needs the public-site tokens itself */}
      <DialogContent className="site-tokens max-w-md rounded-[7px] border-divider bg-bg p-6 shadow-lg sm:p-8">
        <ContactForm copy={copy} defaultCourse={defaultCourse} plan={plan} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

function ContactForm({
  copy,
  defaultCourse,
  plan,
  onDone,
}: {
  copy: (typeof PRESETS)[Preset];
  defaultCourse: string;
  plan?: string;
  onDone: () => void;
}) {
  const id = useId();
  const [form, setForm] = useState({ name: '', email: '', course: defaultCourse, message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const loading = status === 'loading';

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch(ROUTES.api.contact, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: [copy.subjectPrefix, plan, form.course || 'General'].filter(Boolean).join(' — '),
          message: [plan && `Plan: ${plan}`, form.message || `${copy.fallbackMessage}: ${form.course || 'General'}`]
            .filter(Boolean)
            .join('\n\n'),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error ?? 'Something went wrong. Please try again.');
        setStatus('error');
        return;
      }
      setStatus('success');
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="py-2" role="status">
        <DialogTitle className="mb-2 font-heading text-[28px] font-normal">{copy.successTitle}</DialogTitle>
        <DialogDescription className="mb-6 text-[15px] text-neutral-700">{copy.success}</DialogDescription>
        <Button variant="sitePrimary" size="site" className="w-full" onClick={onDone}>
          Close
        </Button>
      </div>
    );
  }

  const field = (name: string) => `${id}-${name}`;

  return (
    <>
      <div className="mb-6 pr-8">
        <DialogTitle className="font-heading text-[30px] font-normal leading-tight">{copy.title}</DialogTitle>
        <DialogDescription className="mt-1 text-sm text-neutral-700">{copy.description}</DialogDescription>
        {plan && (
          <p className="mb-0 mt-3 border-l-2 border-accent pl-3 text-sm">
            <span className="text-neutral-700">Plan:</span> {plan}
          </p>
        )}
      </div>

      {status === 'error' && (
        <FormError className="mb-4">{errorMsg}</FormError>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" aria-busy={loading}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor={field('name')} className="text-[13px] font-normal text-neutral-700">
              Name <span aria-hidden className="text-accent-700">*</span>
            </Label>
            <Input id={field('name')} required autoComplete="name" value={form.name} onChange={set('name')} disabled={loading} placeholder="Your name" className={SITE_FIELD_CLASS} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={field('email')} className="text-[13px] font-normal text-neutral-700">
              Email <span aria-hidden className="text-accent-700">*</span>
            </Label>
            <Input id={field('email')} type="email" required autoComplete="email" value={form.email} onChange={set('email')} disabled={loading} placeholder="you@example.com" className={SITE_FIELD_CLASS} />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={field('course')} className="text-[13px] font-normal text-neutral-700">
            {copy.courseLabel}
          </Label>
          <Input id={field('course')} value={form.course} onChange={set('course')} disabled={loading} placeholder={copy.coursePlaceholder} className={SITE_FIELD_CLASS} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={field('message')} className="text-[13px] font-normal text-neutral-700">
            Message
          </Label>
          <Textarea id={field('message')} rows={copy.messageRows} value={form.message} onChange={set('message')} disabled={loading} placeholder={copy.messagePlaceholder} className={`${SITE_FIELD_CLASS} resize-none`} />
        </div>

        <Button type="submit" disabled={loading} variant="sitePrimary" size="site" className="w-full">
          {loading ? 'Sending…' : copy.submitLabel}
        </Button>
      </form>
    </>
  );
}
