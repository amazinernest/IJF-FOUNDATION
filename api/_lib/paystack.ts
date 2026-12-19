import { env } from './http.js';

/* Paystack REST API helpers. The secret key never leaves the server. */

export const PROGRAMMES = ['general', 'youth-leadership', 'education', 'digital-skills', 'entrepreneurship', 'community-development', 'research-advocacy'] as const;
export const MIN_NAIRA = 1000;
export const MAX_NAIRA = 10_000_000;

export const paystackConfigured = () => /^sk_(test|live)_[A-Za-z0-9]+$/.test(env('PAYSTACK_SECRET_KEY'));
export const isTestMode = () => env('PAYSTACK_SECRET_KEY').startsWith('sk_test_');
export const monthlyEnabled = () => paystackConfigured() && env('PAYSTACK_ENABLE_MONTHLY') !== 'false';

export const PAYMENTS_NOT_CONFIGURED = 'Online payments are not switched on yet. Please contact us on WhatsApp (+234 811 711 4735) or email info@ijfoundation.org to give.';

export interface PaystackResponse<T> {
  status: boolean;
  message: string;
  data: T;
}

export async function paystack<T>(path: string, init: RequestInit = {}): Promise<PaystackResponse<T>> {
  const res = await fetch(`https://api.paystack.co${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${env('PAYSTACK_SECRET_KEY')}`, 'Content-Type': 'application/json', ...(init.headers || {}) },
  });
  const body = (await res.json().catch(() => ({}))) as PaystackResponse<T>;
  if (!res.ok || !body.status) {
    const err = new Error(body.message || `Paystack error ${res.status}`) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  return body;
}

/** Find or create a monthly plan for an amount (in kobo). */
const planCache = new Map<number, string>();
export async function monthlyPlanFor(amountKobo: number): Promise<string> {
  const cached = planCache.get(amountKobo);
  if (cached) return cached;
  const list = await paystack<Array<{ plan_code: string; amount: number; interval: string; is_deleted?: boolean; is_archived?: boolean }>>(
    `/plan?interval=monthly&amount=${amountKobo}&perPage=50`,
  );
  const existing = list.data.find((p) => p.amount === amountKobo && p.interval === 'monthly' && !p.is_deleted && !p.is_archived);
  if (existing) {
    planCache.set(amountKobo, existing.plan_code);
    return existing.plan_code;
  }
  const naira = (amountKobo / 100).toLocaleString('en-NG');
  const created = await paystack<{ plan_code: string }>('/plan', {
    method: 'POST',
    body: JSON.stringify({ name: `IJF Monthly Gift - NGN ${naira}`, interval: 'monthly', amount: amountKobo, currency: 'NGN', description: 'Monthly donation to the Isaac Joseph-Fagbemi Foundation' }),
  });
  planCache.set(amountKobo, created.data.plan_code);
  return created.data.plan_code;
}

export interface Transaction {
  id: number;
  status: string;
  reference: string;
  amount: number;
  currency: string;
  paid_at: string | null;
  channel: string;
  customer: { email: string };
  plan?: unknown;
  metadata: Record<string, unknown> | string | null;
}

export const meta = (t: Transaction): Record<string, unknown> => {
  if (!t.metadata) return {};
  if (typeof t.metadata === 'string') {
    try {
      return JSON.parse(t.metadata);
    } catch {
      return {};
    }
  }
  return t.metadata;
};

/** True only for a successful NGN payment whose amount equals the amount we initialised. */
export function verifiedSuccess(t: Transaction): boolean {
  const m = meta(t);
  const expected = Number(m.expected_kobo);
  return t.status === 'success' && t.currency === 'NGN' && Number.isFinite(expected) && expected > 0 && t.amount === expected;
}

export const REFERENCE_RE = /^[A-Za-z0-9_.=-]{6,100}$/;
