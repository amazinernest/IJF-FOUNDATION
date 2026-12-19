import React from 'react';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { BannerArtLeft, BannerArtRight } from '../decor/Illustrations';

interface Props {
  title?: string;
  text?: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
}

/** Contained navy banner with white line art at both ends. */
export const DonateBanner: React.FC<Props> = ({
  title = 'Your Support Can Change Someone’s Future.',
  text = 'Help us expand access to education, build essential skills and create opportunities for young people and their communities.',
  primary = { label: 'Make a Donation', to: '/donate' },
  secondary = { label: 'Become a Partner', to: '/partners#enquiry' },
}) => (
  <section className="bg-white pb-[clamp(4.5rem,9vw,7.5rem)]" aria-labelledby="donate-banner-title">
    <div className="container-site">
      <Reveal className="relative overflow-hidden bg-deep px-6 pb-40 pt-14 text-center sm:px-12 sm:pb-48 lg:px-[300px] lg:py-[72px]">
        <h2 id="donate-banner-title" className="mx-auto max-w-2xl text-[clamp(1.85rem,2.8vw,2.5rem)] font-semibold leading-tight text-white">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/80">{text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 xs:flex-row">
          <Button to={primary.to} variant="sun">{primary.label}</Button>
          {secondary && <Button to={secondary.to} variant="outline-light">{secondary.label}</Button>}
        </div>
        <BannerArtLeft className="pointer-events-none absolute bottom-0 left-2 w-[46%] max-w-[300px] md:left-4 lg:w-[280px]" />
        <BannerArtRight className="pointer-events-none absolute bottom-0 right-2 w-[46%] max-w-[300px] md:right-4 lg:w-[280px]" />
      </Reveal>
    </div>
  </section>
);
