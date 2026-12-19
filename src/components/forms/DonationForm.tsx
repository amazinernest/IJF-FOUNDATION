import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Lock, ShieldCheck, Info, MessageCircle } from 'lucide-react';
import { PROGRAMS, FOUNDATION_INFO, whatsappLink } from '../../data/foundationData';
import { getConfig, postForm, newKey, ApiError, type SiteConfig } from '../../lib/api';
import { formatNaira, cx } from '../../lib/format';
import { EMAIL_RE, PHONE_RE, type Errors } from './useSubmit';
import { Field, FormStatus, Honeypot, SubmitLabel } from './Fields';
import { Button } from '../ui/Button';

export const PRESET_AMOUNTS = [5000, 10000, 25000, 50000, 100000];
export const MIN_AMOUNT = 1000;
export const MAX_AMOUNT = 10000000;

type Frequency = 'one-time' | 'monthly';

const digits = (s: string) => s.replace(/[^0-9]/g, '').slice(0, 9);

export const DonationForm: React.FC = () => {
  const [params] = useSearchParams();
  const initialProgramme = PROGRAMS.some((p) => p.slug === params.get('programme')) ? params.get('programme')! : 'general';

  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [frequency, setFrequency] = useState<Frequency>('one-time');
  const [preset, setPreset] = useState<number | null>(25000);
  const [custom, setCustom] = useState('');
  const [programme, setProgramme] = useState(initialProgramme);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [note, setNote] = useState('');
  const [hp, setHp] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [startedAt] = useState(Date.now());

  useEffect(() => {
    getConfig().then(setConfig);
  }, []);

  const amount = preset ?? (custom ? Number(custom) : 0);
  const paymentsReady = !!config?.payments;
  const monthlyReady = !!config?.monthly;

  useEffect(() => {
    if (frequency === 'monthly' && config && !monthlyReady) setFrequency('one-time');
  }, [config, monthlyReady, frequency]);

  const programmeLabel = useMemo(
    () => (programme === 'general' ? 'Where it is needed most' : PROGRAMS.find((p) => p.slug === programme)?.title ?? ''),
    [programme],
  );

  const validate = (): Errors => {
    const e: Errors = {};
    if (!amount || amount < MIN_AMOUNT) e.amount = `The minimum donation is ${formatNaira(MIN_AMOUNT)}.`;
    else if (amount > MAX_AMOUNT) e.amount = `For gifts above ${formatNaira(MAX_AMOUNT)}, please contact us directly.`;
    if (!anonymous && name.trim().length < 2) e.name = 'Please enter your name, or choose to give anonymously.';
    if (!EMAIL_RE.test(email.trim())) e.email = 'Enter a valid email address for your receipt.';
    if (phone.trim() && !PHONE_RE.test(phone.trim())) e.phone = 'Enter a valid phone number.';
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (status === 'submitting' || !paymentsReady) return;
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      setStatus('error');
      setMessage('Please correct the highlighted fields.');
      window.setTimeout(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 0);
      return;
    }
    setStatus('submitting');
    setMessage('');
    try {
      const res = await postForm<{ authorizationUrl: string; reference: string }>(
        '/api/paystack/initialize',
        { amount, frequency, programme, name: name.trim(), email: email.trim(), phone: phone.trim(), anonymous, note: note.trim(), website: hp, elapsedMs: Date.now() - startedAt },
        newKey(),
      );
      try {
        sessionStorage.setItem('ijf-last-donation', res.reference);
      } catch {
        /* ignore */
      }
      // Paystack's hosted checkout; it returns to /donate/verify where the payment is verified server-side.
      window.location.assign(res.authorizationUrl);
    } catch (err) {
      const a = err as ApiError;
      if (a.fields) setErrors(a.fields);
      setStatus('error');
      setMessage(a.message);
    }
  };

  return (
    <form noValidate onSubmit={onSubmit} className="relative" aria-describedby={!paymentsReady && config ? 'donate-unavailable' : undefined}>
      <Honeypot value={hp} onChange={setHp} />

      {config && !paymentsReady && (
        <div id="donate-unavailable" className="mb-8 flex gap-3 border border-sun-deep bg-cream p-5 text-[0.98rem] text-ink">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-deep" aria-hidden />
          <div>
            <p className="font-display font-semibold">Online payments are being set up.</p>
            <p className="mt-1">
              Our secure card checkout is not yet switched on, so this form cannot take payments today. To give now, please contact us on{' '}
              <a href={whatsappLink('Hello IJF Foundation, I would like to make a donation.')} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">WhatsApp</a>{' '}
              or email <a href={`mailto:${FOUNDATION_INFO.contact.email}?subject=Donation`} className="font-semibold underline underline-offset-2">{FOUNDATION_INFO.contact.email}</a>.
            </p>
          </div>
        </div>
      )}
      {config?.paymentsTestMode && (
        <p className="mb-6 inline-flex items-center gap-2 bg-lilac px-3 py-1.5 text-sm font-semibold text-ink">Test mode — no real money will be charged</p>
      )}

      {/* frequency */}
      <fieldset>
        <legend className="label">Donation type</legend>
        <div className="grid grid-cols-2 border border-line p-1" role="radiogroup">
          {(['one-time', 'monthly'] as Frequency[]).map((f) => {
            const disabled = f === 'monthly' && !!config && !monthlyReady;
            return (
              <label
                key={f}
                className={cx(
                  'relative flex min-h-[52px] cursor-pointer items-center justify-center font-display font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-sun-deep',
                  frequency === f ? 'bg-deep text-white' : 'text-ink hover:bg-mist',
                  disabled && 'cursor-not-allowed opacity-50 hover:bg-transparent',
                )}
              >
                <input type="radio" name="frequency" value={f} checked={frequency === f} disabled={disabled} onChange={() => setFrequency(f)} className="sr-only" />
                {f === 'one-time' ? 'One-time' : 'Monthly'}
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* amounts */}
      <fieldset className="mt-7" aria-describedby={errors.amount ? 'amount-error' : 'amount-help'}>
        <legend className="label">Choose an amount (₦)</legend>
        <div className="grid grid-cols-2 gap-2.5 xs:grid-cols-3">
          {PRESET_AMOUNTS.map((a) => (
            <label
              key={a}
              className={cx(
                'flex min-h-[56px] cursor-pointer items-center justify-center border font-display text-lg font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-sun-deep',
                preset === a ? 'border-deep bg-sun text-ink' : 'border-line bg-white text-ink hover:border-ink-mute',
              )}
            >
              <input type="radio" name="amount" className="sr-only" checked={preset === a} onChange={() => { setPreset(a); setCustom(''); }} />
              {formatNaira(a)}
            </label>
          ))}
          <div className={cx('relative flex min-h-[56px] items-center border bg-white transition-colors focus-within:border-deep focus-within:ring-[3px] focus-within:ring-sun/70', preset === null ? 'border-deep' : 'border-line')}>
            <span className="pl-3.5 font-display text-lg font-semibold text-ink-mute" aria-hidden>₦</span>
            <label htmlFor="custom-amount" className="sr-only">Custom amount in naira</label>
            <input
              id="custom-amount"
              inputMode="numeric"
              placeholder="Other"
              value={custom ? Number(custom).toLocaleString('en-NG') : ''}
              onFocus={() => setPreset(null)}
              onChange={(e) => { setPreset(null); setCustom(digits(e.target.value)); }}
              aria-invalid={!!errors.amount}
              className="w-full min-w-0 bg-transparent px-2 py-3 font-display text-lg font-semibold text-ink outline-none placeholder:font-normal placeholder:text-ink-mute"
            />
          </div>
        </div>
        {errors.amount ? (
          <p id="amount-error" className="mt-2 text-sm font-medium text-coral-dark">{errors.amount}</p>
        ) : (
          <p id="amount-help" className="mt-2 text-sm text-ink-mute">Minimum {formatNaira(MIN_AMOUNT)}. All amounts are in Nigerian naira.</p>
        )}
      </fieldset>

      <Field id="donate-programme" label="Direct my gift to" required className="mt-7">
        {(p) => (
          <select {...p} value={programme} onChange={(e) => setProgramme(e.target.value)} className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2214%22 height=%228%22><path d=%22M1 1l6 6 6-6%22 stroke=%22%2315233D%22 stroke-width=%221.6%22 fill=%22none%22/></svg>')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10">
            <option value="general">Where it is needed most</option>
            {PROGRAMS.map((pr) => <option key={pr.slug} value={pr.slug}>{pr.title}</option>)}
          </select>
        )}
      </Field>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field id="donor-name" label="Full name" required={!anonymous} error={errors.name}>
          {(p) => <input {...p} className="field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />}
        </Field>
        <Field id="donor-email" label="Email for your receipt" required error={errors.email}>
          {(p) => <input {...p} type="email" inputMode="email" autoComplete="email" className="field" value={email} onChange={(e) => setEmail(e.target.value)} />}
        </Field>
        <Field id="donor-phone" label="Phone number" error={errors.phone}>
          {(p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" className="field" placeholder="+234" value={phone} onChange={(e) => setPhone(e.target.value)} />}
        </Field>
        <Field id="donor-note" label="Dedication or note">
          {(p) => <input {...p} className="field" maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} />}
        </Field>
      </div>

      <label className="mt-5 flex items-start gap-3 text-[0.97rem]">
        <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} className="mt-1 h-4 w-4 accent-deep" />
        <span>Make my donation anonymous. <span className="text-ink-mute">We will not publish your name. Paystack still emails your receipt.</span></span>
      </label>

      {/* summary */}
      <div className="mt-8 border-t border-line pt-6">
        <dl className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <dt className="text-sm text-ink-mute">Your gift</dt>
            <dd className="font-display text-[2rem] font-bold leading-tight text-ink">
              {amount >= MIN_AMOUNT ? formatNaira(amount) : '₦—'}
              {frequency === 'monthly' && <span className="text-lg font-semibold text-ink-soft"> / month</span>}
            </dd>
          </div>
          <div className="text-right">
            <dt className="text-sm text-ink-mute">Supporting</dt>
            <dd className="max-w-[260px] font-display font-semibold text-ink">{programmeLabel}</dd>
          </div>
        </dl>
        <FormStatus status={status === 'error' ? 'error' : 'idle'} message={message} className="mt-5" />
        <Button type="submit" variant="sun" disabled={!paymentsReady || status === 'submitting'} className="mt-5 w-full">
          <SubmitLabel status={status === 'submitting' ? 'submitting' : 'idle'} busy="Connecting to Paystack…">
            <Lock className="h-4 w-4" aria-hidden />
            {paymentsReady
              ? `${frequency === 'monthly' ? 'Give' : 'Donate'} ${amount >= MIN_AMOUNT ? formatNaira(amount) : ''}${frequency === 'monthly' ? ' monthly' : ''}`
              : config
                ? 'Online payments coming soon'
                : 'Checking payment service…'}
          </SubmitLabel>
        </Button>
        <p className="mt-4 flex items-center justify-center gap-2 text-center text-sm text-ink-mute">
          <ShieldCheck className="h-4 w-4 text-[#1f7a4a]" aria-hidden /> Secure checkout by Paystack · Card, bank transfer and USSD
        </p>
        {!paymentsReady && config && (
          <a href={whatsappLink('Hello IJF Foundation, I would like to make a donation.')} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center gap-2 font-display font-semibold text-deep">
            <MessageCircle className="h-4 w-4" aria-hidden /> Give through WhatsApp instead
          </a>
        )}
      </div>
    </form>
  );
};
