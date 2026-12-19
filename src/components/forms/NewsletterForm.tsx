import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSubmit, EMAIL_RE } from './useSubmit';
import { FormStatus, Honeypot, SubmitLabel } from './Fields';
import { cx } from '../../lib/format';

type Values = { email: string };
const validate = (v: Values): Record<string, string> => (EMAIL_RE.test(v.email.trim()) ? {} : { email: 'Enter a valid email address.' });

export const NewsletterForm: React.FC<{ dark?: boolean }> = ({ dark }) => {
  const [email, setEmail] = useState('');
  const [hp, setHp] = useState('');
  const { status, errors, message, submit } = useSubmit<Values>('/api/newsletter', validate);

  return (
    <form
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        if (await submit({ email: email.trim() }, hp)) setEmail('');
      }}
      className="relative w-full"
      aria-label="Newsletter subscription"
    >
      <Honeypot value={hp} onChange={setHp} />
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby="newsletter-help"
          className={cx('field min-h-[58px] flex-1', dark && 'border-white/20 bg-white/[0.06] text-white placeholder:text-white/50 focus:bg-white focus:text-ink')}
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex min-h-[58px] items-center justify-center gap-2 bg-sun px-7 font-display text-lg font-semibold text-ink transition-colors hover:bg-white disabled:opacity-60"
        >
          <SubmitLabel status={status} busy="Subscribing…">
            Subscribe <ArrowRight className="h-5 w-5" aria-hidden />
          </SubmitLabel>
        </button>
      </div>
      <p id="newsletter-help" className={cx('mt-3 text-sm', dark ? 'text-white/60' : 'text-ink-mute')}>
        {errors.email ? <span className="font-medium text-sun">{errors.email}</span> : <>Occasional updates only. Unsubscribe at any time. Read our <Link to="/privacy" className="underline underline-offset-2">privacy policy</Link>.</>}
      </p>
      <FormStatus status={status === 'error' && errors.email ? 'idle' : status} message={message} className="mt-3" />
    </form>
  );
};
