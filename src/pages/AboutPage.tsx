import React from 'react';
import { motion } from 'framer-motion';
import { useSEO } from '../lib/seo';
import { CORE_VALUES, FOUNDATION_INFO } from '../data/foundationData';
import { PageHero } from '../components/layout/PageHero';
import { Photo } from '../components/ui/Photo';
import { ImageReveal, Reveal, Stagger, rise } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Underline, Scribble } from '../components/decor/Illustrations';
import { HowWeWork } from '../components/home/HowWeWork';
import { ImpactPromise } from '../components/home/ImpactPromise';
import { DonateBanner } from '../components/home/DonateBanner';
import { Button } from '../components/ui/Button';

const VALUE_TONES = ['bg-sky', 'bg-sun-soft', 'bg-coral-soft', 'bg-mint'];

const AboutPage: React.FC = () => {
  useSEO({
    title: 'About Us',
    description: 'Learn about the Isaac Joseph-Fagbemi Foundation: our story, mission, vision and values, and how we invest in young people in Imesi-Ile and across Nigeria.',
  });
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        title="Investing in People,"
        outline="Building Futures."
        intro="We exist to help young people reach their full potential — and to strengthen the communities they will lead."
      />

      {/* story */}
      <section className="section bg-white" aria-labelledby="story-title">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative grid grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] gap-4 sm:gap-5">
            <ImageReveal className="aspect-[3/4] bg-mist">
              <Photo name="edu-5" alt="Secondary school students with the IJF Foundation team" sizes="(min-width:1024px) 26vw, 52vw" className="h-full" />
            </ImageReveal>
            <div className="flex flex-col gap-4 pt-16 sm:gap-5">
              <ImageReveal delay={0.15} className="aspect-square bg-mist">
                <Photo name="sport-13" alt="Community leaders and participants at an IJF Foundation event" sizes="(min-width:1024px) 20vw, 40vw" className="h-full" />
              </ImageReveal>
              <Reveal delay={0.3} className="bg-sun p-5 sm:p-6">
                <p className="font-display text-[2.6rem] font-bold leading-none text-ink">5+</p>
                <p className="mt-1 font-display font-semibold text-ink">Years of impact</p>
              </Reveal>
            </div>
          </div>
          <div>
            <Reveal>
              <p className="eyebrow mb-4">Our story</p>
              <h2 id="story-title" className="text-h2">
                Empowering Growth Through{' '}
                <span className="relative inline-block">
                  Opportunity.
                  <Underline className="absolute -bottom-2 left-0 h-3 w-full" />
                </span>
              </h2>
              <p className="mt-7 text-lead">{FOUNDATION_INFO.aboutFull}</p>
              <p className="mt-5 text-lead">
                Our work began in Imesi-Ile, Osun State, sponsored by our founder, {FOUNDATION_INFO.founder}. It started with practical help:
                free exam tutorials for secondary school candidates, free holiday classes for younger pupils, a six-month skills programme in seven
                trades and campaigns that encouraged young people to take part in civic life.
              </p>
              <Button to="/impact" variant="deep" className="mt-9">See What We Have Delivered</Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* mission & vision */}
      <section className="bg-white pb-[clamp(4.5rem,9vw,7.5rem)]" aria-label="Mission and vision">
        <div className="container-site grid gap-5 md:grid-cols-2">
          {[
            { label: 'Our Mission', text: FOUNDATION_INFO.mission, tone: 'bg-deep text-white', sub: 'text-sun' },
            { label: 'Our Vision', text: FOUNDATION_INFO.vision, tone: 'bg-sky text-ink', sub: 'text-coral-dark' },
          ].map((m, i) => (
            <Reveal key={m.label} delay={i * 0.1} className={`relative overflow-hidden p-9 sm:p-12 ${m.tone}`}>
              <p className={`font-display text-sm font-semibold uppercase tracking-[0.16em] ${m.sub}`}>{m.label}</p>
              <p className={`mt-5 font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-snug ${i === 0 ? 'text-white' : 'text-ink'}`}>{m.text}</p>
              <Scribble className="absolute bottom-6 right-6 w-14 opacity-90" color={i === 0 ? '#FFD166' : '#EE3924'} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* values */}
      <section className="section bg-mist" aria-labelledby="values-title">
        <div className="container-site">
          <SectionHeading id="values-title" eyebrow="Values that guide us" title="Our Core Values" align="center" />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {CORE_VALUES.map((v, i) => (
              <motion.div key={v.title} variants={rise} className={`flex min-h-[260px] flex-col p-8 ${VALUE_TONES[i]}`}>
                <span className="text-outline-ink font-display text-6xl font-bold leading-none" aria-hidden>0{i + 1}</span>
                <h3 className="mt-auto pt-8 text-[1.55rem]">{v.title}</h3>
                <p className="mt-3 text-[0.98rem]">{v.description}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* leadership */}
      <section className="section-sm bg-white" aria-labelledby="leadership-title">
        <div className="container-site grid gap-8 border border-line p-8 sm:p-12 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
          <img src="/images/ijf-mark.png" alt="" width="512" height="512" className="h-24 w-24" loading="lazy" />
          <div>
            <h2 id="leadership-title" className="text-[clamp(1.6rem,2.4vw,2rem)]">Leadership</h2>
            <p className="mt-3 max-w-3xl text-lead">
              The foundation’s programmes are sponsored by its founder, <strong className="font-semibold text-ink">{FOUNDATION_INFO.founder}</strong>.
              Profiles of our trustees and programme team will be published here as they are confirmed.
            </p>
          </div>
        </div>
      </section>

      <HowWeWork tone="white" />
      <ImpactPromise heading="Impact We Can Stand Behind." />
      <DonateBanner title="Join Us in Creating Opportunities and Transforming Lives." />
    </>
  );
};

export default AboutPage;
