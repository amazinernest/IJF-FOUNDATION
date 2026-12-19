import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../lib/seo';
import { PROGRAMS } from '../data/foundationData';
import { PageHero } from '../components/layout/PageHero';
import { Photo } from '../components/ui/Photo';
import { ImageReveal, Reveal } from '../components/ui/Reveal';
import { Button, ArrowLink } from '../components/ui/Button';
import { Icon } from '../components/decor/Illustrations';
import { TONE } from '../components/home/ProgrammeTile';
import { DonateBanner } from '../components/home/DonateBanner';
import { cx } from '../lib/format';

const ProgramsPage: React.FC = () => {
  useSEO({
    title: 'Our Programmes',
    description: 'Six programmes for young people: youth leadership, education access, digital skills, entrepreneurship, community development, and research and advocacy.',
  });
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Our Programmes' }]}
        title="Programmes That"
        outline="Open Doors."
        intro="Strategic programmes designed to address the critical development challenges facing young people and underserved communities across Nigeria."
      >
        <div className="flex flex-wrap justify-center gap-2">
          {PROGRAMS.map((p) => (
            <a key={p.slug} href={`#${p.slug}`} className="border border-line px-4 py-2 text-[0.95rem] text-ink transition-colors hover:border-deep hover:bg-deep hover:text-white">
              {p.shortTitle}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="section bg-white" aria-label="All programmes">
        <div className="container-site space-y-24 lg:space-y-32">
          {PROGRAMS.map((p, i) => (
            <article id={p.slug} key={p.slug} className="grid scroll-mt-32 items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <div className={cx('relative', i % 2 === 1 && 'lg:order-2')}>
                <ImageReveal className="aspect-[4/3] bg-mist">
                  <div className="group h-full">
                    <Photo name={p.image} alt={p.imageAlt} sizes="(min-width:1024px) 45vw, 92vw" className="h-full" imgClassName="group-hover:scale-105" />
                  </div>
                </ImageReveal>
                <div className={cx('absolute -bottom-8 grid h-28 w-28 place-items-center sm:h-32 sm:w-32', TONE[p.tone], i % 2 === 1 ? '-left-3 sm:-left-6' : '-right-3 sm:-right-6')}>
                  <Icon name={p.icon} className="h-20 w-20 sm:h-24 sm:w-24" />
                </div>
              </div>
              <Reveal>
                <span className="text-outline-ink font-display text-[4.5rem] font-bold leading-none sm:text-[5.5rem]" aria-hidden>{p.number}</span>
                <h2 className="mt-4 text-h2"><Link to={`/programs/${p.slug}`} className="hover:text-deep">{p.title}</Link></h2>
                <p className="mt-5 text-lead">{p.description}</p>
                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {p.fullContent.keyActivities.slice(0, 4).map((a) => (
                    <li key={a} className="flex gap-3 text-[0.98rem] text-ink">
                      <span className="mt-2 h-2 w-2 shrink-0 bg-coral" aria-hidden /> {a}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <Button to={`/programs/${p.slug}`} variant="deep">Explore Programme</Button>
                  <ArrowLink to={`/donate?programme=${p.slug}`}>Support this programme</ArrowLink>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>
      <DonateBanner
        title="Fund a Programme. Change a Path."
        text="Give to the programme closest to your heart, or partner with us to bring one to a new community."
      />
    </>
  );
};

export default ProgramsPage;
