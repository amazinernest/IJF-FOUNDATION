import React from 'react';
import { Reveal } from './Reveal';
import { Scribble } from '../decor/Illustrations';
import { cx } from '../../lib/format';

interface Props {
  title: React.ReactNode;
  eyebrow?: string;
  intro?: React.ReactNode;
  align?: 'left' | 'center';
  light?: boolean;
  scribble?: boolean;
  size?: 'xl' | 'lg' | 'md';
  className?: string;
  as?: 'h1' | 'h2';
  id?: string;
}

export const SectionHeading: React.FC<Props> = ({ title, eyebrow, intro, align = 'left', light, scribble, size = 'lg', className, as = 'h2', id }) => {
  const H = as;
  return (
    <Reveal className={cx(align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className={cx('eyebrow mb-4', light && 'text-sun')}>{eyebrow}</p>}
      <H id={id} className={cx('relative inline', size === 'xl' ? 'text-h2-xl' : size === 'lg' ? 'text-h2' : 'text-[clamp(1.8rem,2.6vw,2.25rem)] leading-tight', light && 'text-white')}>
        {title}
        {scribble && <Scribble className="pointer-events-none absolute -right-14 -top-6 hidden w-16 sm:block" color={light ? '#FFD166' : '#EE3924'} />}
      </H>
      {intro && <div className={cx('mt-6 max-w-2xl text-lead', align === 'center' && 'mx-auto', light ? 'text-white/80' : 'text-ink-soft')}>{intro}</div>}
    </Reveal>
  );
};
