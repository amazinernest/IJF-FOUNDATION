import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { formatNumber } from '../../lib/format';

/** Counts up from zero when it first enters the viewport. */
export const Counter: React.FC<{ value: number; suffix?: string; duration?: number; className?: string }> = ({ value, suffix = '', duration = 1.8, className }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setN(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - p, 4);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, value, duration]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden>{formatNumber(n)}</span>
      {suffix && <sup className="ml-0.5 align-super text-[0.55em]" aria-hidden>{suffix}</sup>}
      <span className="sr-only">{`${formatNumber(value)}${suffix}`}</span>
    </span>
  );
};
