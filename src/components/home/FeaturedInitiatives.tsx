import React from 'react';
import { CAMPAIGNS } from '../../data/foundationData';
import { SectionHeading } from '../ui/SectionHeading';
import { Stagger, Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { CampaignCard } from './CampaignCard';

export const FeaturedInitiatives: React.FC = () => (
  <section className="section bg-white pt-0" aria-labelledby="featured-title">
    <div className="container-site">
      <SectionHeading id="featured-title" align="center" title={<>You Can Help Young People<br className="hidden sm:block" /> Go Further.</>} />
      <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {CAMPAIGNS.map((c) => (
          <CampaignCard key={c.id} campaign={c} />
        ))}
      </Stagger>
      <Reveal className="mt-12 text-center">
        <Button to="/programs" variant="sun">More Programmes</Button>
      </Reveal>
    </div>
  </section>
);
