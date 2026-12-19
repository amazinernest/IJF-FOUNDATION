import { useCallback, useRef, useState } from 'react';
import { ApiError, newKey, postForm } from '../../lib/api';

export type Status = 'idle' | 'submitting' | 'success' | 'error';
export type Errors = Record<string, string>;
export type Validator<T> = (values: T) => Errors;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^\+?[0-9\s()-]{7,20}$/;

/**
 * Shared submit logic: client validation, spam honeypot and timing token, an
 * idempotency key per attempt (so a double click cannot send twice) and genuine
 * server results — never a simulated success.
 */
export function useSubmit<T extends Record<string, unknown>>(endpoint: string, validate: Validator<T>) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState('');
  const startedAt = useRef(Date.now());
  const key = useRef(newKey());

  const submit = useCallback(
    async (values: T, honeypot: string) => {
      if (status === 'submitting') return false;
      const v = validate(values);
      setErrors(v);
      if (Object.keys(v).length) {
        setStatus('error');
        setMessage('Please correct the highlighted fields.');
        window.setTimeout(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 0);
        return false;
      }
      setStatus('submitting');
      setMessage('');
      try {
        const res = await postForm<{ ok: boolean; message: string }>(
          endpoint,
          { ...values, website: honeypot, elapsedMs: Date.now() - startedAt.current },
          key.current,
        );
        setStatus('success');
        setMessage(res.message);
        key.current = newKey();
        return true;
      } catch (e) {
        const err = e as ApiError;
        if (err.fields) setErrors(err.fields);
        setStatus('error');
        setMessage(err.message);
        return false;
      }
    },
    [endpoint, status, validate],
  );

  const reset = () => {
    setStatus('idle');
    setMessage('');
    setErrors({});
    startedAt.current = Date.now();
  };

  return { status, errors, message, submit, reset, setErrors };
}
