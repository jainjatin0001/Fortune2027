'use client';

import { useId, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SITE_FIELD_CLASS } from '@/components/site/fieldClass';
import { FormError } from '@/components/site/FormError';
import { Segmented } from '@/components/site/Segmented';
import { CONSULT_FORM_FIELDS, CONTACT_INTERESTS, ROUTES, type ContactInterest } from '@/constants';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'loading' | 'success' | 'error';

const WHO = ['Parent', 'Student'] as const;
const WHO_OPTIONS = WHO.map((w) => ({ value: w, label: w }));
const C = CONSULT_FORM_FIELDS;

const blank = (interest: ContactInterest) => ({
  who: 'Parent' as (typeof WHO)[number],
  name: '',
  email: '',
  interest: interest as string,
  message: '',
  phone: '',
  grade: '',
  score: '',
  testDate: C.testDate.notDecided,
});

/** Labels and planned test dates for the consultation version of the form. */
export type ConsultFormCopy = { title: string; submit: string; messageLabel: string; messagePlaceholder: string; testDates: string[] };

/**
 * Shared site contact form. Posts to /api/contact (ContactMessage); who + interest go in the subject
 * for the admin inbox. `consult` adds the optional consultation fields (phone, grade, score, test date)
 * and fixes the interest to `initialInterest`; those details are written at the top of the message.
 */
export function ContactForm({ initialInterest = 'SAT', consult }: { initialInterest?: ContactInterest; consult?: ConsultFormCopy }) {
  const id = useId();
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState(() => blank(initialInterest));
  const loading = status === 'loading';

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  function messageText() {
    if (!consult) return form.message;
    const details = [
      [C.phone.label.replace(/ \(optional\)$/, ''), form.phone],
      [C.grade.label, form.grade],
      [C.score.label, form.score],
      [C.testDate.label, form.testDate],
    ]
      .filter(([, v]) => v.trim())
      .map(([k, v]) => `${k}: ${v.trim()}`);
    return [...details, form.message.trim()].filter(Boolean).join('\n');
  }

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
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
          subject: `${consult ? 'Consultation request' : 'Contact page'} — ${form.interest} (${form.who})`,
          message: messageText(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error ?? 'Something went wrong. Please try again.');
        setStatus('error');
        return;
      }
      setStatus('success');
      setForm(blank(initialInterest));
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="flex flex-col gap-3 py-6">
        <h2 className="m-0 font-heading text-[30px] font-normal">Message sent</h2>
        <p className="m-0 text-neutral-700">We&apos;ll reply within one business day.</p>
        <Button variant="siteSecondary" size="siteSm" className="self-start" onClick={() => setStatus('idle')}>
          Send another message
        </Button>
      </div>
    );
  }

  const f = (name: string) => `${id}-${name}`;
  const label = 'mb-1.5 block text-[13px] text-neutral-700';
  const selectClass = cn('h-10 w-full border px-3', SITE_FIELD_CLASS);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-[18px]" aria-busy={loading}>
      <h2 className="m-0 text-[30px]">{consult?.title ?? 'Or send us a message'}</h2>

      {status === 'error' && <FormError>{errorMsg}</FormError>}

      <Segmented
        name={`${id}-who`}
        legend="I am a"
        size="sm"
        options={WHO_OPTIONS}
        value={form.who}
        onChange={(who) => setForm((f) => ({ ...f, who }))}
        disabled={loading}
      />

      <div className={cn('grid gap-[18px]', consult && 'sm:grid-cols-2')}>
        <div>
          <label htmlFor={f('name')} className={label}>
            {consult ? 'Full name' : 'Name'}
          </label>
          <Input id={f('name')} required autoComplete="name" value={form.name} onChange={set('name')} disabled={loading} className={SITE_FIELD_CLASS} />
        </div>
        <div>
          <label htmlFor={f('email')} className={label}>
            Email
          </label>
          <Input id={f('email')} type="email" required autoComplete="email" value={form.email} onChange={set('email')} disabled={loading} className={SITE_FIELD_CLASS} />
        </div>

        {consult && (
          <>
            <div>
              <label htmlFor={f('phone')} className={label}>
                {C.phone.label}
              </label>
              <Input id={f('phone')} type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} disabled={loading} className={SITE_FIELD_CLASS} />
            </div>
            <div>
              <label htmlFor={f('grade')} className={label}>
                {C.grade.label}
              </label>
              <select id={f('grade')} value={form.grade} onChange={set('grade')} disabled={loading} className={selectClass}>
                <option value="">{C.grade.placeholder}</option>
                {C.grade.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={f('score')} className={label}>
                {C.score.label}
              </label>
              <Input id={f('score')} placeholder={C.score.placeholder} value={form.score} onChange={set('score')} disabled={loading} className={SITE_FIELD_CLASS} />
            </div>
            <div>
              <label htmlFor={f('testDate')} className={label}>
                {C.testDate.label}
              </label>
              <select id={f('testDate')} value={form.testDate} onChange={set('testDate')} disabled={loading} className={selectClass}>
                {[C.testDate.notDecided, ...consult.testDates].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
          </>
        )}
      </div>

      {!consult && (
        <div>
          <label htmlFor={f('interest')} className={label}>
            Interested in
          </label>
          <select id={f('interest')} value={form.interest} onChange={set('interest')} disabled={loading} className={selectClass}>
            {CONTACT_INTERESTS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label htmlFor={f('message')} className={label}>
          {consult?.messageLabel ?? 'Message'}
        </label>
        <Textarea
          id={f('message')}
          required={!consult}
          rows={4}
          placeholder={consult?.messagePlaceholder}
          value={form.message}
          onChange={set('message')}
          disabled={loading}
          className={SITE_FIELD_CLASS}
        />
      </div>

      <Button type="submit" disabled={loading} variant="sitePrimary" size="site" className="self-start">
        {loading ? 'Sending…' : (consult?.submit ?? 'Send message')}
      </Button>
    </form>
  );
}
