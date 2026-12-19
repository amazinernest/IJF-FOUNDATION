import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { cx } from '../../lib/format';

/** Continuous horizontal ticker with an accessible pause control. */
export const Marquee: React.FC<{ items: string[]; label: string; className?: string }> = ({ items, label, className }) => {
  const [paused, setPaused] = useState(false);
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item + hidden} className="flex items-center whitespace-nowrap">
          <span className="px-7 font-display text-[1.35rem] font-semibold text-ink-mute sm:px-10 sm:text-[1.7rem]">{item}</span>
          <img src="/images/ijf-mark.png" alt="" width="512" height="512" className="h-5 w-5 opacity-60 grayscale" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cx('relative flex items-center', className)}>
      <div className="group relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" role="region" aria-label={label}>
        <div className={cx('flex w-max animate-marquee motion-reduce:animate-none group-hover:[animation-play-state:paused]', paused && '[animation-play-state:paused]')}>
          {row(false)}
          {row(true)}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="ml-3 grid h-10 w-10 shrink-0 place-items-center border border-line text-ink-mute transition-colors hover:border-deep hover:text-deep motion-reduce:hidden"
        aria-label={paused ? 'Play scrolling list' : 'Pause scrolling list'}
        aria-pressed={paused}
      >
        {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
      </button>
    </div>
  );
};
