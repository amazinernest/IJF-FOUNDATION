import { createHmac, timingSafeEqual } from 'node:crypto';
import { env, json } from '../_lib/http.js';
import { foundationInbox, mailConfigured, renderEmail, sendMail } from '../_lib/mail.js';
import { meta, paystack, paystackConfigured, verifiedSuccess, type Transaction } from '../_lib/paystack.js';

/* Recently processed references (best effort; Paystack may retry). */
const processed = new Map<string, number>();

export function validSignature(raw: string, signature: string | null, secret: string): boolean {
  if (!signature || !secret) return false;
  const expected = createHmac('sha512', secret).update(raw).digest('hex');
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(signature, 'utf8');
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Paystack webhook. Verifies the HMAC-SHA512 signature, re-verifies the transaction with
 * the API (never trusting the payload's amount), ignores duplicates and notifies the
 * foundation by email.
 */
export async function POST(req: Request): Promise<Response> {
  if (!paystackConfigured()) return json({ error: 'Payments not configured' }, 503);
  const raw = await req.text();
  if (!validSignature(raw, req.headers.get('x-paystack-signature'), env('PAYSTACK_SECRET_KEY'))) {
    return json({ error: 'Invalid signature' }, 401);
  }
  let event: { event?: string; data?: { reference?: string } };
  try {
    event = JSON.parse(raw);
  } catch {
    return json({ error: 'Invalid payload' }, 400);
  }

  if (event.event === 'charge.success' && event.data?.reference) {
    const reference = event.data.reference;
    const now = Date.now();
    for (const [k, t] of processed) if (now - t > 24 * 3600_000) processed.delete(k);
    if (processed.has(reference)) return json({ received: true, duplicate: true });
    processed.set(reference, now);

    try {
      const t = (await paystack<Transaction>(`/transaction/verify/${encodeURIComponent(reference)}`)).data;
      const m = meta(t);
      const ok = verifiedSuccess(t);
      if (mailConfigured()) {
        const mail = renderEmail(ok ? 'New donation received' : 'Donation needs review (amount mismatch)', [
          ['Amount', `₦${(t.amount / 100).toLocaleString('en-NG')}`],
          ['Expected', `₦${(Number(m.expected_kobo || 0) / 100).toLocaleString('en-NG')}`],
          ['Reference', t.reference],
          ['Frequency', String(m.frequency || 'one-time')],
          ['Programme', String(m.programme || 'general')],
          ['Donor', m.anonymous ? 'Anonymous' : String(m.donor_name || '')],
          ['Email', t.customer?.email || ''],
          ['Phone', String(m.donor_phone || '')],
          ['Note', String(m.note || '')],
          ['Channel', t.channel],
          ['Paid at', t.paid_at || ''],
          ['Mode', env('PAYSTACK_SECRET_KEY').startsWith('sk_test_') ? 'TEST' : 'LIVE'],
        ]);
        await sendMail({ to: foundationInbox(), subject: `[IJF Donations] ${ok ? 'New donation' : 'REVIEW'} ₦${(t.amount / 100).toLocaleString('en-NG')} — ${t.reference}`, ...mail });
      } else {
        console.log('donation received', t.reference, t.amount, ok);
      }
    } catch (e) {
      processed.delete(reference);
      console.error('webhook processing failed', e);
      return json({ error: 'Processing failed' }, 500); // Paystack will retry
    }
  } else {
    console.log('paystack webhook event', event.event);
  }
  return json({ received: true });
}
