import { randomBytes } from 'node:crypto';
import { EMAIL_RE, PHONE_RE, clientIp, error, idempotent, rateLimited, readJson, siteUrl, spamCheck, str } from '../_lib/http.js';
import { MAX_NAIRA, MIN_NAIRA, PAYMENTS_NOT_CONFIGURED, PROGRAMMES, monthlyEnabled, monthlyPlanFor, paystack, paystackConfigured } from '../_lib/paystack.js';

/**
 * Server-side transaction initialisation. The amount is validated here and stored in
 * metadata as `expected_kobo`, which verify and webhook compare against Paystack's
 * record before any success is reported.
 */
export async function POST(req: Request): Promise<Response> {
  if (!paystackConfigured()) return error(PAYMENTS_NOT_CONFIGURED, 503);
  const idem = idempotent(req);
  if (idem.replay) return idem.replay;
  if (rateLimited(`pay:${clientIp(req)}`, 10, 10 * 60_000)) return error('Too many payment attempts. Please wait a few minutes and try again.', 429);

  const body = await readJson(req);
  if (!body) return error('Invalid request.', 400);
  const spam = spamCheck(body);
  if (spam) return spam;

  const amount = Number(body.amount);
  const frequency = body.frequency === 'monthly' ? 'monthly' : 'one-time';
  const programme = (PROGRAMMES as readonly string[]).includes(String(body.programme)) ? String(body.programme) : 'general';
  const anonymous = body.anonymous === true;
  const name = str(body.name, 120);
  const email = str(body.email, 254).toLowerCase();
  const phone = str(body.phone, 30);
  const note = str(body.note, 200);

  const fields: Record<string, string> = {};
  if (!Number.isInteger(amount) || amount < MIN_NAIRA) fields.amount = `The minimum donation is ₦${MIN_NAIRA.toLocaleString('en-NG')}.`;
  else if (amount > MAX_NAIRA) fields.amount = `For gifts above ₦${MAX_NAIRA.toLocaleString('en-NG')}, please contact us directly.`;
  if (!anonymous && name.length < 2) fields.name = 'Please enter your name, or choose to give anonymously.';
  if (!EMAIL_RE.test(email)) fields.email = 'Enter a valid email address for your receipt.';
  if (phone && !PHONE_RE.test(phone)) fields.phone = 'Enter a valid phone number.';
  if (Object.keys(fields).length) return error('Please correct the highlighted fields.', 422, fields);
  if (frequency === 'monthly' && !monthlyEnabled()) return error('Monthly giving is not available yet. Please choose a one-time gift.', 422);

  const amountKobo = amount * 100;
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const reference = `IJF-${date}-${randomBytes(6).toString('hex')}`;
  const site = siteUrl(req);

  const [first, ...rest] = name.split(/\s+/);
  const payload: Record<string, unknown> = {
    email,
    amount: amountKobo,
    currency: 'NGN',
    reference,
    callback_url: `${site}/donate/verify`,
    metadata: {
      expected_kobo: amountKobo,
      programme,
      frequency,
      anonymous,
      donor_name: anonymous ? '' : name,
      donor_phone: phone,
      note,
      source: 'ijf-website',
      cancel_action: `${site}/donate?cancelled=1`,
      custom_fields: [
        { display_name: 'Programme', variable_name: 'programme', value: programme },
        { display_name: 'Frequency', variable_name: 'frequency', value: frequency },
        { display_name: 'Anonymous', variable_name: 'anonymous', value: anonymous ? 'Yes' : 'No' },
      ],
    },
  };
  if (!anonymous && first) {
    (payload.metadata as Record<string, unknown>).first_name = first;
    (payload.metadata as Record<string, unknown>).last_name = rest.join(' ');
  }

  try {
    if (frequency === 'monthly') payload.plan = await monthlyPlanFor(amountKobo);
    const res = await paystack<{ authorization_url: string; access_code: string; reference: string }>('/transaction/initialize', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return idem.remember({ authorizationUrl: res.data.authorization_url, reference: res.data.reference });
  } catch (e) {
    console.error('paystack initialize failed', e);
    return error('We could not start the payment. Please try again in a moment.', 502);
  }
}
