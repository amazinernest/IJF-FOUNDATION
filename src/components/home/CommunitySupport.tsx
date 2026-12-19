import React from 'react';
import { Check } from 'lucide-react';
import { Photo } from '../ui/Photo';
import { Button } from '../ui/Button';
import { ImageReveal, Reveal } from '../ui/Reveal';
import { JoinedHands } from '../decor/Illustrations';

const POINTS = [
  'Free WAEC/JAMB tutorials for exam candidates in 2022 and 2023',
  'A free six-month skills programme across seven trades',
  'Free summer holiday classes for nursery and primary pupils',
  'Voter-registration awareness for first-time voters',
];

const THUMBS = ['edu-5', 'youth-empo-2', 'edu-20', 'sport-13'];

/** Photograph with overlay card + statement and checklist (the reference's "results" block). */
export const CommunitySupport: React.FC = () => (
  <section className="section relative overflow-hidden bg-white" aria-labelledby="community-title">
    <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-16 xl:gap-24">
      <div className="relative pb-16 sm:pb-20 lg:pb-0">
        <ImageReveal className="aspect-[4/5] w-[88%] bg-mist sm:aspect-[1/1.08]">
          <Photo name="edu-21" alt="A volunteer teacher leading a class supported by the IJF Foundation" sizes="(min-width:1024px) 40vw, 88vw" className="h-full" imgClassName="object-[30%_50%]" />
        </ImageReveal>
        <Reveal delay={0.3} className="absolute bottom-0 right-0 w-[64%] min-w-[240px] max-w-[330px] bg-white p-6 shadow-[0_30px_60px_-25px_rgba(21,35,61,0.3)] sm:p-8 lg:bottom-[-34px]">
          <p className="font-display text-[1.6rem] font-semibold leading-tight text-ink sm:text-[1.85rem]">Imesi-Ile</p>
          <p className="mt-1 text-[0.95rem] text-ink-soft">Osun State — where our programmes began</p>
          <div className="mt-5 flex -space-x-3">
            {THUMBS.map((t) => (
              <span key={t} className="h-12 w-12 overflow-hidden rounded-full border-[3px] border-white bg-mist sm:h-14 sm:w-14">
                <Photo name={t} alt="" sizes="56px" bw={false} className="h-full" />
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="relative">
        <Reveal>
          <p className="eyebrow mb-4">Community & social impact</p>
          <h2 id="community-title" className="text-h2">Helping Young People Build a Better Future.</h2>
          <p className="mt-6 max-w-xl text-lead">
            We meet young people where they are — in their classrooms, town halls and neighbourhoods — and give them practical tools: exam
            preparation, a trade, civic confidence and someone in their corner. Every programme is free to the people it serves.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-8 space-y-4">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-4">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center bg-sun">
                  <Check className="h-4 w-4 text-ink" strokeWidth={3} aria-hidden />
                </span>
                <span className="text-ink">{p}</span>
              </li>
            ))}
          </ul>
          <Button to="/impact" variant="deep" className="mt-10">
            Learn More<span className="sr-only"> about our impact</span>
          </Button>
        </Reveal>
        <JoinedHands className="pointer-events-none absolute -bottom-28 right-[-10%] hidden w-[420px] text-line lg:block" />
      </div>
    </div>
  </section>
);
