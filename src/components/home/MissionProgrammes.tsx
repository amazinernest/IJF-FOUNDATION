import React from 'react';
import { FOUNDATION_INFO, PROGRAMS } from '../../data/foundationData';
import { Button } from '../ui/Button';
import { Reveal, Stagger } from '../ui/Reveal';
import { Scribble } from '../decor/Illustrations';
import { ProgrammeTile } from './ProgrammeTile';
import { cx } from '../../lib/format';

/** Deep-navy band: mission and vision on the left, the six programmes as tiles on the right. */
export const MissionProgrammes: React.FC = () => (
  <section className="section relative bg-deep" aria-labelledby="mission-title">
    <div className="container-site grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 xl:gap-24">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <Reveal>
          <Scribble className="mb-6 w-[86px]" />
          <h2 id="mission-title" className="text-h2-xl text-white">
            Creating Opportunities That Change Lives.
          </h2>
          <p className="mt-6 max-w-xl text-lead text-white/80">{FOUNDATION_INFO.aboutShort}</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-9 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
          <div className="bg-deep p-6">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-sun">Our Mission</p>
            <p className="mt-3 text-white/85">{FOUNDATION_INFO.mission}</p>
          </div>
          <div className="bg-deep p-6">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-sun">Our Vision</p>
            <p className="mt-3 text-white/85">{FOUNDATION_INFO.vision}</p>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="mt-9 flex flex-wrap gap-4">
          <Button to="/about" variant="sun">Discover Our Story</Button>
          <Button to="/programs" variant="outline-light">All Programmes</Button>
        </Reveal>
      </div>

      <div>
        <h3 className="sr-only">Our programmes</h3>
        <Stagger className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          {PROGRAMS.map((p, i) => (
            <ProgrammeTile key={p.id} program={p} className={cx(i % 2 === 1 && 'sm:translate-y-12')} />
          ))}
        </Stagger>
      </div>
    </div>
  </section>
);
