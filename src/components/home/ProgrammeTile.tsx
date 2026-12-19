import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Program } from '../../types';
import { Icon } from '../decor/Illustrations';
import { rise } from '../ui/Reveal';
import { cx } from '../../lib/format';

export const TONE: Record<Program['tone'], string> = {
  sky: 'bg-sky',
  sun: 'bg-sun-soft',
  coral: 'bg-coral-soft',
  mint: 'bg-mint',
  lilac: 'bg-lilac',
  cream: 'bg-cream',
};

/** Pastel programme tile with hand-drawn icon, after the reference's support tiles. */
export const ProgrammeTile: React.FC<{ program: Program; className?: string }> = ({ program, className }) => (
  <div className={className}>
  <motion.div variants={rise} className="h-full">
    <Link
      to={`/programs/${program.slug}`}
      className={cx(
        'group relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden p-7 text-ink transition-transform duration-500 ease-out hover:-translate-y-1.5 sm:min-h-[290px] sm:p-8 lg:p-6 xl:p-8',
        TONE[program.tone],
      )}
    >
      <span className="absolute right-6 top-6 font-display text-sm font-semibold text-ink-mute">{program.number}</span>
      <Icon name={program.icon} className="h-[78px] w-[78px] origin-bottom-left transition-transform duration-500 ease-out group-hover:-rotate-6 group-hover:scale-110 sm:h-[92px] sm:w-[92px]" />
      <div className="mt-8">
        <h3 className="text-[1.35rem] leading-snug [hyphens:auto] sm:text-[1.5rem] lg:text-[1.25rem] xl:text-[1.5rem]">{program.title}</h3>
        <span className="mt-3 inline-flex items-center gap-2 text-[0.95rem] text-ink-soft">
          <span className="link-underline group-hover:[background-size:100%_1.5px]">Explore programme</span>
          <svg aria-hidden width="18" height="12" viewBox="0 0 18 12" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
            <path d="M1 6h15M11 1l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  </motion.div>
  </div>
);
