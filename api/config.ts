import { json } from './_lib/http.js';
import { mailConfigured } from './_lib/mail.js';
import { isTestMode, monthlyEnabled, paystackConfigured } from './_lib/paystack.js';
import { env } from './_lib/http.js';

/** Tells the frontend which integrations are switched on, so unavailable features can be disabled honestly. */
export function GET(): Response {
  return json({
    payments: paystackConfigured(),
    paymentsTestMode: paystackConfigured() && isTestMode(),
    monthly: monthlyEnabled(),
    forms: mailConfigured(),
    newsletter: !!env('RESEND_API_KEY'),
  });
}
