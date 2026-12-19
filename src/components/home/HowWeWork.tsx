import React from 'react';
import { motion } from 'framer-motion';
import { APPROACH_STEPS } from '../../data/foundationData';
import { SectionHeading } from '../ui/SectionHeading';
import { Stagger, rise } from '../ui/Reveal';
import { CurvedArrow } from '../decor/Illustrations';

/** Four-step process with outlined numerals and hand-drawn connectors. */
export const HowWeWork: React.FC<{ tone?: 'mist' | 'white' }> = ({ tone = 'mist' }) => (
  <section className={`section ${tone === 'mist' ? 'bg-mist' : 'bg-white'}`} aria-labelledby="approach-title">
    <div className="container-site">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
        <SectionHeading id="approach-title" eyebrow="How we work" title="Our Approach to Lasting Impact." />
        <p className="max-w-lg text-lead lg:justify-self-end">
          Every programme follows the same discipline: listen first, design with the community, deliver with partners and measure what changes.
        </p>
      </div>
      <Stagger as="ol" className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {APPROACH_STEPS.map((s, i) => (
          <motion.li key={s.step} variants={rise} className="relative">
            <div className="flex items-center gap-4">
              <span className="text-outline-ink font-display text-[5rem] font-bold leading-none sm:text-[5.75rem]" aria-hidden>
                {s.step}
              </span>
              {i < APPROACH_STEPS.length - 1 && <CurvedArrow className="hidden w-24 lg:block xl:w-28" />}
            </div>
            <h3 className="mt-6 text-[1.45rem]">
              <span className="sr-only">Step {i + 1}: </span>
              {s.title}
            </h3>
            <p className="mt-3 max-w-[290px] text-[0.98rem]">{s.description}</p>
          </motion.li>
        ))}
      </Stagger>
    </div>
  </section>
);
