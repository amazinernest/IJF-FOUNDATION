import { clientIp, error, json, rateLimited } from '../_lib/http.js';
import { PAYMENTS_NOT_CONFIGURED, REFERENCE_RE, meta, paystack, paystackConfigured, verifiedSuccess, type Transaction } from '../_lib/paystack.js';

const PENDING = new Set(['ongoing', 'pending', 'processing', 'queued']);

/** Confirms a payment with Paystack. Success is reported only when status, currency and amount all match. */
export async function GET(req: Request): Promise<Response> {
  if (!paystackConfigured()) return error(PAYMENTS_NOT_CONFIGURED, 503);
  if (rateLimited(`verify:${clientIp(req)}`, 30, 10 * 60_000)) return error('Too many requests. Please wait a moment.', 429);

  const reference = new URL(req.url).searchParams.get('reference') || '';
  if (!REFERENCE_RE.test(reference)) return error('Invalid payment reference.', 400);

  let t: Transaction;
  try {
    t = (await paystack<Transaction>(`/transaction/verify/${encodeURIComponent(reference)}`)).data;
  } catch (e) {
    const status = (e as { status?: number }).status;
    if (status === 400 || status === 404) return error('We could not find a payment with this reference.', 404);
    console.error('paystack verify failed', e);
    return error('We could not reach the payment service to confirm your donation. Please try again.', 502);
  }

  const m = meta(t);
  let status: 'success' | 'failed' | 'abandoned' | 'pending' | 'reversed';
  if (t.status === 'success') status = verifiedSuccess(t) ? 'success' : 'failed';
  else if (PENDING.has(t.status)) status = 'pending';
  else if (t.status === 'abandoned') status = 'abandoned';
  else if (t.status === 'reversed') status = 'reversed';
  else status = 'failed';

  if (t.status === 'success' && status !== 'success') console.warn('verify: amount/currency mismatch', reference, t.amount, m.expected_kobo, t.currency);

  return json({
    status,
    reference: t.reference,
    amount: Math.round(t.amount / 100),
    paidAt: t.paid_at || undefined,
    channel: t.channel,
    frequency: m.frequency === 'monthly' ? 'monthly' : 'one-time',
    programme: typeof m.programme === 'string' ? m.programme : 'general',
    donorName: m.anonymous ? undefined : (m.donor_name as string) || undefined,
  });
}
