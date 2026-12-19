/* Shared helpers for the Vercel serverless functions (Web Request/Response signature). */

export const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers },
  });

export const error = (message: string, status = 400, fields?: Record<string, string>) => json({ error: message, ...(fields ? { fields } : {}) }, status);

export const env = (name: string) => (process.env[name] ?? '').trim();

/** Read a JSON body with a size limit. */
export async function readJson<T = Record<string, unknown>>(req: Request, maxBytes = 20_000): Promise<T | null> {
  const type = req.headers.get('content-type') || '';
  if (!type.includes('application/json')) return null;
  const text = await req.text();
  if (text.length > maxBytes) return null;
  try {
    const parsed = JSON.parse(text);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as T) : null;
  } catch {
    return null;
  }
}

export const clientIp = (req: Request) =>
  (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown';

/* Best-effort in-memory rate limiting and idempotency. Function instances are reused
   under Vercel Fluid compute, so this stops casual abuse and double submissions; it is
   not a substitute for a shared store under heavy attack. */
const buckets = new Map<string, number[]>();
export function rateLimited(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const hits = (buckets.get(key) || []).filter((t) => now - t < windowMs);
  hits.push(now);
  buckets.set(key, hits);
  if (buckets.size > 5000) buckets.clear();
  return hits.length > limit;
}

const seen = new Map<string, { at: number; body: unknown; status: number }>();
export function idempotent(req: Request) {
  const key = (req.headers.get('idempotency-key') || '').slice(0, 100);
  const now = Date.now();
  for (const [k, v] of seen) if (now - v.at > 10 * 60_000) seen.delete(k);
  return {
    replay: key && seen.has(key) ? json(seen.get(key)!.body, seen.get(key)!.status) : null,
    remember: (body: unknown, status = 200) => {
      if (key) seen.set(key, { at: now, body, status });
      return json(body, status);
    },
  };
}

/* ---------- validation ---------- */
export const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
export const PHONE_RE = /^\+?[0-9\s()-]{7,20}$/;

export const str = (v: unknown, max = 500) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max) : '');

/** Honeypot and minimum-time checks. Returns an error Response when the submission looks automated. */
export function spamCheck(body: Record<string, unknown>): Response | null {
  if (str(body.website)) return error('Your submission could not be accepted.', 400);
  const elapsed = Number(body.elapsedMs);
  if (Number.isFinite(elapsed) && elapsed < 2500) return error('That was very quick — please check your details and submit again.', 400);
  const text = Object.values(body).filter((v) => typeof v === 'string').join(' ');
  if ((text.match(/https?:\/\//gi) || []).length > 3) return error('Please remove links from your message and try again.', 400);
  return null;
}

export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const siteUrl = (req: Request) => (env('SITE_URL') || new URL(req.url).origin).replace(/\/$/, '');
