import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, XCircle, Loader2, Clock } from 'lucide-react';
import { useSEO } from '../lib/seo';
import { getJson, ApiError } from '../lib/api';
import { formatNaira } from '../lib/format';
import { Button } from '../components/ui/Button';
import { FOUNDATION_INFO, PROGRAMS } from '../data/foundationData';

interface Verification {
  status: 'success' | 'failed' | 'abandoned' | 'pending' | 'reversed';
  reference: string;
  amount: number; // naira
  paidAt?: string;
  frequency: 'one-time' | 'monthly';
  programme: string;
  donorName?: string;
  channel?: string;
}

/**
 * Paystack returns here with ?reference=. The success message is shown only after
 * our server has confirmed the payment with Paystack and checked the amount.
 */
const DonateVerifyPage: React.FC = () => {
  useSEO({ title: 'Donation status', description: 'Confirming your donation to the IJF Foundation.', noindex: true });
  const [params] = useSearchParams();
  const reference = params.get('reference') || params.get('trxref') || '';
  const [state, setState] = useState<'loading' | 'done' | 'error'>('loading');
  const [data, setData] = useState<Verification | null>(null);
  const [error, setError] = useState('');

  const verify = useCallback(async () => {
    if (!reference) {
      setState('error');
      setError('No payment reference was provided.');
      return;
    }
    setState('loading');
    try {
      const res = await getJson<Verification>(`/api/paystack/verify?reference=${encodeURIComponent(reference)}`);
      setData(res);
      setState('done');
    } catch (e) {
      setError((e as ApiError).message);
      setState('error');
    }
  }, [reference]);

  useEffect(() => {
    verify();
  }, [verify]);

  const programme = data && (data.programme === 'general' ? 'where it is needed most' : PROGRAMS.find((p) => p.slug === data.programme)?.title);

  return (
    <section className="section bg-mist">
      <div className="container-site max-w-2xl">
        <div className="bg-white p-8 text-center sm:p-12" role="status" aria-live="polite">
          {state === 'loading' && (
            <>
              <Loader2 className="mx-auto h-12 w-12 animate-spin text-deep" aria-hidden />
              <h1 className="mt-6 text-3xl">Confirming your donation…</h1>
              <p className="mt-3">We are checking your payment with Paystack. This takes a few seconds.</p>
            </>
          )}

          {state === 'done' && data?.status === 'success' && (
            <>
              <CheckCircle2 className="mx-auto h-14 w-14 text-[#1f7a4a]" aria-hidden />
              <h1 className="mt-6 text-[clamp(2rem,4vw,2.8rem)]">Thank you{data.donorName ? `, ${data.donorName.split(' ')[0]}` : ''}!</h1>
              <p className="mt-4 text-lead">
                Your {data.frequency === 'monthly' ? 'monthly ' : ''}gift of <strong className="text-ink">{formatNaira(data.amount)}</strong> has been received and will support {programme}.
              </p>
              <dl className="mx-auto mt-8 grid max-w-sm gap-2 border-y border-line py-5 text-left text-[0.97rem]">
                <div className="flex justify-between gap-4"><dt className="text-ink-mute">Reference</dt><dd className="break-all font-mono text-sm text-ink">{data.reference}</dd></div>
                {data.paidAt && <div className="flex justify-between gap-4"><dt className="text-ink-mute">Date</dt><dd className="text-ink">{new Date(data.paidAt).toLocaleString('en-NG', { dateStyle: 'medium', timeStyle: 'short' })}</dd></div>}
                {data.channel && <div className="flex justify-between gap-4"><dt className="text-ink-mute">Method</dt><dd className="capitalize text-ink">{data.channel.replace('_', ' ')}</dd></div>}
              </dl>
              <p className="mt-6 text-[0.95rem]">Paystack has emailed your receipt. Keep the reference above for your records.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button to="/impact" variant="deep">See Our Impact</Button>
                <Button to="/" variant="outline">Back to Home</Button>
              </div>
            </>
          )}

          {state === 'done' && data && data.status === 'pending' && (
            <>
              <Clock className="mx-auto h-14 w-14 text-sun-deep" aria-hidden />
              <h1 className="mt-6 text-3xl">Your payment is still processing</h1>
              <p className="mt-3">Some bank transfers take a few minutes to confirm. You will receive an email from Paystack once it completes.</p>
              <Button variant="deep" className="mt-8" onClick={verify}>Check Again</Button>
            </>
          )}

          {((state === 'done' && data && !['success', 'pending'].includes(data.status)) || state === 'error') && (
            <>
              <XCircle className="mx-auto h-14 w-14 text-coral-dark" aria-hidden />
              <h1 className="mt-6 text-3xl">{data?.status === 'abandoned' ? 'Payment not completed' : 'We could not confirm this payment'}</h1>
              <p className="mt-3">
                {state === 'error' ? error : 'Your payment did not go through and you have not been charged.'} If money left your account, please contact us with your reference
                {reference ? <> <span className="font-mono text-sm">({reference})</span></> : null} on{' '}
                <a href={FOUNDATION_INFO.contact.phoneHref} className="font-semibold text-deep">{FOUNDATION_INFO.contact.phone}</a>.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button to="/donate" variant="sun">Try Again</Button>
                {state === 'error' && reference && <Button variant="outline" onClick={verify}>Retry Check</Button>}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default DonateVerifyPage;
