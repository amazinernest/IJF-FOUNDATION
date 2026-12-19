/** Thin client for the serverless functions in /api. */

export interface SiteConfig {
  payments: boolean;
  paymentsTestMode: boolean;
  monthly: boolean;
  forms: boolean;
  newsletter: boolean;
}

export class ApiError extends Error {
  constructor(message: string, public status: number, public fields?: Record<string, string>) {
    super(message);
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, {
      ...init,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...(init?.headers || {}) },
    });
  } catch {
    throw new ApiError('We could not reach our server. Please check your connection and try again.', 0);
  }
  const type = res.headers.get('content-type') || '';
  const data = type.includes('application/json') ? await res.json().catch(() => ({})) : {};
  if (!res.ok) {
    throw new ApiError(
      (data as { error?: string }).error ||
        (res.status === 404 ? 'This service is not available on this server.' : 'Something went wrong. Please try again.'),
      res.status,
      (data as { fields?: Record<string, string> }).fields,
    );
  }
  return data as T;
}

let configPromise: Promise<SiteConfig> | null = null;
const OFFLINE: SiteConfig = { payments: false, paymentsTestMode: false, monthly: false, forms: false, newsletter: false };

export function getConfig(): Promise<SiteConfig> {
  if (!configPromise) configPromise = request<SiteConfig>('/api/config').catch(() => OFFLINE);
  return configPromise;
}

export const postForm = <T = { ok: true; message: string }>(path: string, body: unknown, idempotencyKey: string) =>
  request<T>(path, { method: 'POST', body: JSON.stringify(body), headers: { 'Idempotency-Key': idempotencyKey } });

export const getJson = <T>(path: string) => request<T>(path);

export const newKey = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
