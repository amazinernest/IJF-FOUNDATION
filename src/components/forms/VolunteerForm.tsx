import React, { useState } from 'react';
import { useSubmit, EMAIL_RE, PHONE_RE, type Errors } from './useSubmit';
import { Choice, Field, FormStatus, Honeypot, SubmitLabel } from './Fields';
import { Button } from '../ui/Button';

const AREAS = ['Teaching & tutoring', 'Mentoring young people', 'Digital skills training', 'Vocational skills', 'Events & outreach', 'Media & communications', 'Research & policy', 'Fundraising'];
const AVAILABILITY = ['Weekdays', 'Weekends', 'Holiday periods', 'Remote only'];

type Values = { name: string; email: string; phone: string; location: string; areas: string[]; availability: string; skills: string; motivation: string; consent: boolean };

const validate = (v: Values): Errors => {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address.';
  if (!PHONE_RE.test(v.phone.trim())) e.phone = 'Enter a phone number we can reach you on.';
  if (v.location.trim().length < 2) e.location = 'Tell us where you are based.';
  if (!v.areas.length) e.areas = 'Choose at least one area.';
  if (!v.availability) e.availability = 'Choose your availability.';
  if (v.motivation.trim().length < 30) e.motivation = 'Please write at least 30 characters.';
  if (!v.consent) e.consent = 'Please confirm so that we can contact you.';
  return e;
};

export const VolunteerForm: React.FC = () => {
  const blank: Values = { name: '', email: '', phone: '', location: '', areas: [], availability: '', skills: '', motivation: '', consent: false };
  const [v, setV] = useState<Values>(blank);
  const [hp, setHp] = useState('');
  const { status, errors, message, submit } = useSubmit<Values>('/api/volunteer', validate);
  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV((s) => ({ ...s, [k]: e.target.value }));
  const toggle = (a: string) => setV((s) => ({ ...s, areas: s.areas.includes(a) ? s.areas.filter((x) => x !== a) : [...s.areas, a] }));

  return (
    <form
      noValidate
      className="relative grid gap-6 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        if (await submit(v, hp)) setV(blank);
      }}
    >
      <Honeypot value={hp} onChange={setHp} />
      <Field id="vol-name" label="Full name" required error={errors.name}>
        {(p) => <input {...p} className="field" autoComplete="name" value={v.name} onChange={set('name')} />}
      </Field>
      <Field id="vol-email" label="Email address" required error={errors.email}>
        {(p) => <input {...p} type="email" inputMode="email" className="field" autoComplete="email" value={v.email} onChange={set('email')} />}
      </Field>
      <Field id="vol-phone" label="Phone number" required error={errors.phone}>
        {(p) => <input {...p} type="tel" inputMode="tel" className="field" autoComplete="tel" placeholder="+234" value={v.phone} onChange={set('phone')} />}
      </Field>
      <Field id="vol-location" label="City / state" required error={errors.location}>
        {(p) => <input {...p} className="field" autoComplete="address-level2" value={v.location} onChange={set('location')} />}
      </Field>

      <fieldset className="sm:col-span-2" aria-describedby={errors.areas ? 'vol-areas-error' : undefined}>
        <legend className="label">How would you like to help? <span className="text-coral-dark">*</span></legend>
        <div className="grid gap-2.5 xs:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((a) => (
            <Choice key={a} name="areas" checked={v.areas.includes(a)} onChange={() => toggle(a)}>{a}</Choice>
          ))}
        </div>
        {errors.areas && <p id="vol-areas-error" className="mt-1.5 text-sm font-medium text-coral-dark">{errors.areas}</p>}
      </fieldset>

      <fieldset className="sm:col-span-2" aria-describedby={errors.availability ? 'vol-av-error' : undefined}>
        <legend className="label">Availability <span className="text-coral-dark">*</span></legend>
        <div className="grid gap-2.5 xs:grid-cols-2 lg:grid-cols-4">
          {AVAILABILITY.map((a) => (
            <Choice key={a} type="radio" name="availability" checked={v.availability === a} onChange={() => setV((s) => ({ ...s, availability: a }))}>{a}</Choice>
          ))}
        </div>
        {errors.availability && <p id="vol-av-error" className="mt-1.5 text-sm font-medium text-coral-dark">{errors.availability}</p>}
      </fieldset>

      <Field id="vol-skills" label="Skills, qualifications or experience" error={errors.skills} className="sm:col-span-2">
        {(p) => <textarea {...p} rows={3} maxLength={1500} className="field" value={v.skills} onChange={set('skills')} />}
      </Field>
      <Field id="vol-motivation" label="Why do you want to volunteer with us?" required error={errors.motivation} className="sm:col-span-2">
        {(p) => <textarea {...p} rows={5} maxLength={3000} className="field" value={v.motivation} onChange={set('motivation')} />}
      </Field>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-[0.97rem]">
          <input type="checkbox" checked={v.consent} onChange={(e) => setV((s) => ({ ...s, consent: e.target.checked }))} aria-invalid={!!errors.consent} className="mt-1 h-4 w-4 accent-deep" />
          <span>I agree that the IJF Foundation may store these details and contact me about volunteering, as set out in the <a href="/privacy" className="underline underline-offset-2">privacy policy</a>.</span>
        </label>
        {errors.consent && <p className="mt-1.5 text-sm font-medium text-coral-dark">{errors.consent}</p>}
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2">
        <FormStatus status={status} message={message} />
        <div>
          <Button type="submit" variant="deep" disabled={status === 'submitting'}>
            <SubmitLabel status={status}>Submit Application</SubmitLabel>
          </Button>
        </div>
      </div>
    </form>
  );
};
