import React from 'react';
import { Link } from 'react-router-dom';
import { cx } from '../../lib/format';

type Variant = 'sun' | 'deep' | 'outline' | 'outline-light' | 'white';

const base =
  'group/btn relative inline-flex min-h-[52px] text-center sm:whitespace-nowrap items-center justify-center gap-2 overflow-hidden px-[30px] py-[14px] font-display text-[1.0625rem] font-semibold leading-none transition-colors duration-300 ease-out focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-[58px] sm:text-lg';

const variants: Record<Variant, string> = {
  sun: 'bg-sun text-ink hover:text-white',
  deep: 'bg-deep text-white hover:text-ink',
  outline: 'border border-line bg-white text-deep hover:border-deep hover:text-white',
  'outline-light': 'border border-white/40 text-white hover:text-ink',
  white: 'bg-white text-ink hover:text-white',
};

const fill: Record<Variant, string> = {
  sun: 'bg-deep',
  deep: 'bg-sun',
  outline: 'bg-deep',
  'outline-light': 'bg-white',
  white: 'bg-deep',
};

interface Common {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = Common &
  (
    | ({ to: string; href?: never } & Omit<React.ComponentProps<typeof Link>, 'to' | 'className'>)
    | ({ href: string; to?: never } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ to?: never; href?: never } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  );

/** Square button with a sliding colour fill on hover, after the reference's CTA style. */
export const Button: React.FC<ButtonProps> = ({ variant = 'sun', className, children, ...rest }) => {
  const classes = cx(base, variants[variant], className);
  const inner = (
    <>
      <span
        aria-hidden
        className={cx(
          'absolute inset-0 origin-bottom scale-y-0 transition-transform duration-[400ms] ease-out group-hover/btn:scale-y-100 group-focus-visible/btn:scale-y-100',
          fill[variant],
        )}
      />
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </>
  );
  if ('to' in rest && rest.to) {
    const { to, ...linkRest } = rest as { to: string };
    return (
      <Link to={to} className={classes} {...linkRest}>
        {inner}
      </Link>
    );
  }
  if ('href' in rest && rest.href) {
    return (
      <a className={classes} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {inner}
      </a>
    );
  }
  return (
    <button className={classes} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {inner}
    </button>
  );
};

/** Text link with arrow, like the reference's "Read More →". */
export const ArrowLink: React.FC<{ to: string; children: React.ReactNode; className?: string; light?: boolean }> = ({ to, children, className, light }) => (
  <Link
    to={to}
    className={cx(
      'group/al inline-flex items-center gap-2 font-display text-[0.95rem] font-semibold',
      light ? 'text-white' : 'text-deep',
      className,
    )}
  >
    <span className="link-underline">{children}</span>
    <svg aria-hidden width="18" height="12" viewBox="0 0 18 12" fill="none" className="transition-transform duration-300 group-hover/al:translate-x-1">
      <path d="M1 6h15M11 1l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </Link>
);
