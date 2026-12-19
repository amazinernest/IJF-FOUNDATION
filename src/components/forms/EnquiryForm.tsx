import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { useSubmit, EMAIL_RE, PHONE_RE, type Errors } from './useSubmit';
import { Field, FormStatus, Honeypot, SubmitLabel } from './Fields';
import { Button } from '../ui/Button';
import { PARTNERSHIP_OPPORTUNITIES } from '../../data/foundationData';

type Kind = 'contact' | 'partner';
type Values = { kind: Kind; name: string; email: string; phone: string; organisation: string; topic: string; message: string };

const CONTACT_TOPICS = ['General enquiry', 'Programmes', 'Donations', 'Volunteering', 'Media', 'Other'];
const PARTNER_TOPICS = [...PARTNERSHIP_OPPORTUNITIES.map((p) => p.title), 'Other'];

const validate = (v: Values): Errors => {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address.';
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = 'Enter a valid phone number.';
  if (v.kind === 'partner' && v.organisation.trim().length < 2) e.organisation = 'Please enter your organisation’s name.';
  if (!v.topic) e.topic = 'Please choose a topic.';
  if (v.message.trim().length < 20) e.message = 'Please tell us a little more (at least 20 characters).';
  if (v.message.length > 4000) e.message = 'Please keep your message under 4,000 characters.';
  return e;
};

export const EnquiryForm: React.FC<{ kind?: Kind }> = ({ kind = 'contact' }) => {
  const blank: Values = { kind, name: '', email: '', phone: '', organisation: '', topic: '', message: '' };
  const [v, setV] = useState<Values>(blank);
  const [hp, setHp] = useState('');
  const { status, errors, message, submit } = useSubmit<Values>('/api/contact', validate);
  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV((s) => ({ ...s, [k]: e.target.value }));
  const topics = kind === 'partner' ? PARTNER_TOPICS : CONTACT_TOPICS;

  return (
    <form
      noValidate
      className="relative grid gap-5 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        if (await submit(v, hp)) setV(blank);
      }}
    >
      <Honeypot value={hp} onChange={setHp} />
      <Field id={`${kind}-name`} label="Full name" required error={errors.name}>
        {(p) => <input {...p} className="field" autoComplete="name" value={v.name} onChange={set('name')} />}
      </Field>
      <Field id={`${kind}-email`} label="Email address" required error={errors.email}>
        {(p) => <input {...p} type="email" inputMode="email" className="field" autoComplete="email" value={v.email} onChange={set('email')} />}
      </Field>
      <Field id={`${kind}-phone`} label="Phone number" error={errors.phone}>
        {(p) => <input {...p} type="tel" inputMode="tel" className="field" autoComplete="tel" placeholder="+234" value={v.phone} onChange={set('phone')} />}
      </Field>
      {kind === 'partner' ? (
        <Field id="partner-org" label="Organisation" required error={errors.organisation}>
          {(p) => <input {...p} className="field" autoComplete="organization" value={v.organisation} onChange={set('organisation')} />}
        </Field>
      ) : (
        <Field id="contact-topic" label="Topic" required error={errors.topic}>
          {(p) => (
            <select {...p} className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2214%22 height=%228%22><path d=%22M1 1l6 6 6-6%22 stroke=%22%2315233D%22 stroke-width=%221.6%22 fill=%22none%22/></svg>')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10" value={v.topic} onChange={set('topic')}>
              <option value="">Choose a topic</option>
              {topics.map((t) => <option key={t}>{t}</option>)}
            </select>
          )}
        </Field>
      )}
      {kind === 'partner' && (
        <Field id="partner-topic" label="Type of partnership" required error={errors.topic} className="sm:col-span-2">
          {(p) => (
            <select {...p} className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2214%22 height=%228%22><path d=%22M1 1l6 6 6-6%22 stroke=%22%2315233D%22 stroke-width=%221.6%22 fill=%22none%22/></svg>')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10" value={v.topic} onChange={set('topic')}>
              <option value="">Choose a partnership type</option>
              {topics.map((t) => <option key={t}>{t}</option>)}
            </select>
          )}
        </Field>
      )}
      <Field id={`${kind}-message`} label={kind === 'partner' ? 'Tell us about the partnership you have in mind' : 'Message'} required error={errors.message} className="sm:col-span-2">
        {(p) => <textarea {...p} rows={6} maxLength={4000} className="field resize-y" value={v.message} onChange={set('message')} />}
      </Field>
      <div className="flex flex-col gap-4 sm:col-span-2">
        <FormStatus status={status} message={message} />
        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" variant="deep" disabled={status === 'submitting'}>
            <SubmitLabel status={status}>
              {kind === 'partner' ? 'Send Partnership Enquiry' : 'Send Message'} <Send className="h-4 w-4" aria-hidden />
            </SubmitLabel>
          </Button>
          <p className="text-sm text-ink-mute">We reply within 2–3 business days.</p>
        </div>
      </div>
    </form>
  );
};
