import React from 'react';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { cx } from '../../lib/format';
import type { Status } from './useSubmit';

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  className?: string;
  children: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string; required?: boolean }) => React.ReactNode;
}

export const Field: React.FC<FieldProps> = ({ id, label, error, required, hint, className, children }) => {
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label}
        {required ? <span className="text-coral-dark"> *</span> : <span className="font-normal text-ink-mute"> (optional)</span>}
      </label>
      {children({ id, 'aria-invalid': !!error, 'aria-describedby': describedBy, required })}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-ink-mute">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-coral-dark">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden /> {error}
        </p>
      )}
    </div>
  );
};

/** Off-screen field that people never see; bots that fill it are rejected server-side. */
export const Honeypot: React.FC<{ value: string; onChange: (v: string) => void }> = ({ value, onChange }) => (
  <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
    <label htmlFor="website-field">Leave this field empty</label>
    <input id="website-field" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
  </div>
);

export const FormStatus: React.FC<{ status: Status; message: string; className?: string }> = ({ status, message, className }) => (
  <div role="status" aria-live="polite" className={className}>
    {status === 'success' && message && (
      <p className="flex items-start gap-3 border border-[#9fd3b4] bg-mint px-4 py-3.5 text-[0.98rem] text-ink">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1f7a4a]" aria-hidden /> {message}
      </p>
    )}
    {status === 'error' && message && (
      <p className="flex items-start gap-3 border border-coral/40 bg-coral-soft px-4 py-3.5 text-[0.98rem] text-ink">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-coral-dark" aria-hidden /> {message}
      </p>
    )}
  </div>
);

export const SubmitLabel: React.FC<{ status: Status; children: React.ReactNode; busy?: string }> = ({ status, children, busy = 'Sending…' }) =>
  status === 'submitting' ? (
    <>
      <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> {busy}
    </>
  ) : (
    <>{children}</>
  );

export const Choice: React.FC<{ checked: boolean; onChange: () => void; children: React.ReactNode; name: string; type?: 'radio' | 'checkbox'; className?: string }> = ({
  checked,
  onChange,
  children,
  name,
  type = 'checkbox',
  className,
}) => (
  <label
    className={cx(
      'flex cursor-pointer items-center gap-3 border px-4 py-3 text-[0.97rem] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-sun-deep',
      checked ? 'border-deep bg-sky/60 text-ink' : 'border-line bg-white hover:border-ink-mute',
      className,
    )}
  >
    <input type={type} name={name} checked={checked} onChange={onChange} className="h-4 w-4 accent-deep" />
    {children}
  </label>
);
