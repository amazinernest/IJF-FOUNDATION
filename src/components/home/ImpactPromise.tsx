import React from 'react';
import { VERIFIED_STATS } from '../../data/foundationData';
import { Counter } from '../ui/Counter';
import { Photo } from '../ui/Photo';
import { Reveal, Stagger, rise } from '../ui/Reveal';
import { motion } from 'framer-motion';
import { BlobClip, BrushStroke, RotatingSeal } from '../decor/Illustrations';

/**
 * Statement + animated counters + masked group photograph (reference: "Our Mission is to
 * Help Earth Breath Again"). Only verified figures are counted.
 */
export const ImpactPromise: React.FC<{ heading?: React.ReactNode; withIntro?: boolean }> = ({
  heading = 'Our Promise Is Simple: Invest in People.',
  withIntro = true,
}) => (
  <section className="section overflow-hidden bg-white" aria-labelledby="promise-title">
    <div className="container-site">
      <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_auto_1fr] lg:items-center lg:gap-14">
        <Reveal>
          <h2 id="promise-title" className="max-w-xl text-h2">{heading}</h2>
        </Reveal>
        <RotatingSeal className="hidden h-[92px] w-[92px] lg:block" text="INVEST IN PEOPLE • BUILD FUTURES • " />
        {withIntro && (
          <Reveal delay={0.1}>
            <p className="max-w-md text-lead">
              When a young person gains an education, a skill or a voice, the benefit reaches their family, their friends and their whole community.
            </p>
          </Reveal>
        )}
      </div>

      <div className="mt-14 grid items-center gap-12 lg:mt-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Stagger className="grid grid-cols-2 gap-4 sm:gap-6">
          {VERIFIED_STATS.map((s) => (
            <motion.div key={s.id} variants={rise} className="flex min-h-[150px] flex-col items-center justify-center border border-line px-4 py-8 text-center sm:min-h-[180px]">
              <Counter value={s.value} suffix={s.suffix} className="font-display text-[clamp(2.4rem,4vw,3.25rem)] font-bold leading-none text-ink" />
              <span className="mt-3 text-[0.95rem] text-ink-soft sm:text-base">{s.label}</span>
            </motion.div>
          ))}
        </Stagger>
        <Reveal delay={0.1} className="relative mx-auto w-full max-w-[640px]">
          <BlobClip id="promise-blob" />
          <BrushStroke className="absolute -left-[9%] -top-[8%] w-[70%]" />
          <BrushStroke className="absolute -bottom-[10%] -right-[6%] w-[52%] rotate-180" color="#FDE2DC" />
          <div className="relative aspect-[1.25/1]" style={{ clipPath: 'url(#promise-blob)' }}>
            <Photo name="youth-empo-1" alt="Participants gathered at an IJF Foundation empowerment programme" sizes="(min-width:1024px) 46vw, 92vw" className="h-full" imgClassName="object-[50%_35%]" />
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
