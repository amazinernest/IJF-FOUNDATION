import React from 'react';
import { Marquee } from '../ui/Marquee';

const ITEMS = [
  'Free WAEC/JAMB Tutorials',
  'Summer Holiday Classes',
  'Skill Acquisition',
  'Youth Leadership',
  'Civic Education',
  'Digital Skills',
  'Community Development',
];

/**
 * Where the reference shows sponsor logos, we show what the foundation actually
 * delivers. No partner logos are displayed until partnerships are confirmed.
 */
export const TrustStrip: React.FC = () => (
  <section aria-labelledby="trust-title" className="bg-white pb-20 sm:pb-24">
    <div className="container-site">
      <h2 id="trust-title" className="sr-only">What we deliver</h2>
      <div className="flex flex-col gap-4 border-y border-line py-8 md:flex-row md:items-center md:gap-8">
        <p className="shrink-0 font-display text-sm font-semibold uppercase tracking-[0.14em] text-ink-mute md:max-w-[170px]">
          Delivered free to young people in Imesi-Ile
        </p>
        <Marquee items={ITEMS} label="Programmes delivered by the IJF Foundation" className="min-w-0 flex-1" />
      </div>
    </div>
  </section>
);
