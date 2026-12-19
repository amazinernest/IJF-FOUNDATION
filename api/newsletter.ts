import { EMAIL_RE, clientIp, env, error, idempotent, json, rateLimited, readJson, spamCheck, str } from './_lib/http.js';

/** Newsletter sign-up: adds the address to Resend Contacts (optionally a segment). */
export async function POST(req: Request): Promise<Response> {
  const idem = idempotent(req);
  if (idem.replay) return idem.replay;
  if (rateLimited(`newsletter:${clientIp(req)}`, 5, 10 * 60_000)) return error('Too many attempts. Please try again in a few minutes.', 429);

  const body = await readJson(req);
  if (!body) return error('Invalid request.', 400);
  const spam = spamCheck({ ...body, elapsedMs: Math.max(Number(body.elapsedMs) || 0, 3000) }); // short forms are quick to fill
  if (spam) return spam;

  const email = str(body.email, 254).toLowerCase();
  if (!EMAIL_RE.test(email)) return error('Enter a valid email address.', 422, { email: 'Enter a valid email address.' });

  const key = env('RESEND_API_KEY');
  if (!key) return error('Newsletter sign-ups are not open yet. Please check back soon.', 503);

  const segment = env('RESEND_SEGMENT_ID');
  const res = await fetch('https://api.resend.com/contacts', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, unsubscribed: false, ...(segment ? { segments: [{ id: segment }] } : {}) }),
  }).catch(() => null);

  if (!res) return error('We could not reach our mailing service. Please try again.', 502);
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    if (res.status === 409 || /already exists/i.test(detail)) {
      return idem.remember({ ok: true, message: 'You are already subscribed — thank you for staying connected.' });
    }
    console.error('newsletter: resend error', res.status, detail.slice(0, 300));
    return error('We could not complete your subscription. Please try again later.', 502);
  }
  return idem.remember({ ok: true, message: 'You are subscribed. Thank you for staying connected to our impact.' });
}

export function GET(): Response {
  return json({ error: 'Method not allowed' }, 405);
}
