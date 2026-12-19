import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, CalendarDays, MapPin } from 'lucide-react';
import { useSEO } from '../lib/seo';
import { ACTIVITIES, PROGRAMS, SITE_URL, FOUNDATION_INFO } from '../data/foundationData';
import { PageHero } from '../components/layout/PageHero';
import { Photo } from '../components/ui/Photo';
import { ImageReveal, Reveal, Stagger, rise } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/decor/Illustrations';
import { Gallery } from '../components/ui/FlyerGallery';
import { ProgrammeTile, TONE } from '../components/home/ProgrammeTile';
import { DonateBanner } from '../components/home/DonateBanner';
import NotFoundPage from './NotFoundPage';

const List: React.FC<{ title: string; items: string[]; tone: string }> = ({ title, items, tone }) => (
  <Reveal className={`h-full p-8 sm:p-10 ${tone}`}>
    <h2 className="text-[1.55rem]">{title}</h2>
    <ul className="mt-6 space-y-4">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-3 text-ink">
          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center bg-white"><Check className="h-4 w-4" strokeWidth={3} aria-hidden /></span>
          {i}
        </li>
      ))}
    </ul>
  </Reveal>
);

const ProgramDetailPage: React.FC = () => {
  const { slug } = useParams();
  const program = PROGRAMS.find((p) => p.slug === slug);
  useSEO(
    program
      ? {
          title: program.title,
          description: program.tagline,
          image: `/images/opt/${program.image}-480.jpg`,
          jsonLd: {
            '@type': 'Service',
            name: program.title,
            description: program.description,
            provider: { '@type': 'NGO', name: FOUNDATION_INFO.name, url: SITE_URL },
            areaServed: 'Nigeria',
          },
        }
      : { title: 'Programme not found', description: 'This programme could not be found.', noindex: true },
  );
  if (!program) return <NotFoundPage embedded />;

  const activities = ACTIVITIES.filter((a) => program.activityIds.includes(a.id));
  const flyers = activities.filter((a) => a.flyer).map((a) => ({ image: a.flyer!, alt: a.flyerAlt!, caption: `${a.title} — ${a.dateLabel}` }));
  const related = PROGRAMS.filter((p) => p.slug !== program.slug).slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Programmes', to: '/programs' }, { label: program.shortTitle }]}
        title={program.title}
        intro={program.tagline}
        hands={false}
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button to={`/donate?programme=${program.slug}`} variant="sun">Support This Programme</Button>
          <Button to="/partners#enquiry" variant="outline">Partner on It</Button>
        </div>
      </PageHero>

      <section className="section bg-white" aria-labelledby="overview-title">
        <div className="container-site grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="relative">
            <ImageReveal className="aspect-[4/3] bg-mist">
              <Photo name={program.image} alt={program.imageAlt} sizes="(min-width:1024px) 48vw, 92vw" priority className="h-full" />
            </ImageReveal>
            <div className={`absolute -bottom-8 -right-3 grid h-32 w-32 place-items-center sm:-right-6 ${TONE[program.tone]}`}>
              <Icon name={program.icon} className="h-24 w-24" />
            </div>
          </div>
          <Reveal>
            <p className="eyebrow mb-4">Programme {program.number}</p>
            <h2 id="overview-title" className="text-h2">Programme Overview</h2>
            <p className="mt-6 text-lead">{program.description}</p>
            <p className="mt-5 text-lead">{program.fullContent.overview}</p>
            <div className="mt-8 border-l-4 border-sun bg-mist p-6">
              <h3 className="text-xl">Why it matters</h3>
              <p className="mt-2">{program.fullContent.whyItMatters}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white pb-[clamp(4.5rem,9vw,7.5rem)]" aria-label="Programme details">
        <div className="container-site grid gap-5 lg:grid-cols-3">
          <List title="Objectives" items={program.fullContent.expectedOutcomes} tone="bg-sky" />
          <List title="Who It Serves" items={program.fullContent.targetBeneficiaries} tone="bg-sun-soft" />
          <List title="Key Activities" items={program.fullContent.keyActivities} tone="bg-mint" />
        </div>
      </section>

      <section className="section bg-mist" aria-labelledby="achievements-title">
        <div className="container-site">
          <h2 id="achievements-title" className="text-h2">What We Have Delivered</h2>
          {activities.length ? (
            <>
              <Stagger className="mt-12 grid gap-5 md:grid-cols-2">
                {activities.map((a) => (
                  <motion.article key={a.id} variants={rise} className="border border-line bg-white p-7 sm:p-9">
                    <p className="flex flex-wrap gap-x-5 gap-y-1 text-[0.95rem] text-ink-mute">
                      <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" aria-hidden /> {a.dateLabel}</span>
                      <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" aria-hidden /> {a.location}</span>
                    </p>
                    <h3 className="mt-4 text-[1.45rem]">{a.title}</h3>
                    <p className="mt-3">{a.summary}</p>
                    <ul className="mt-5 space-y-2 text-[0.97rem] text-ink">
                      {a.details.map((d) => (
                        <li key={d} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-coral" aria-hidden />{d}</li>
                      ))}
                    </ul>
                  </motion.article>
                ))}
              </Stagger>
              {flyers.length > 0 && (
                <div className="mt-14">
                  <h3 className="text-2xl">From the programme archive</h3>
                  <p className="mt-2 text-ink-mute">Original flyers published by the foundation. Select an image to enlarge it.</p>
                  <Gallery items={flyers} fit="contain" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" thumbClass="aspect-[4/3] border border-line bg-white p-3" />
                </div>
              )}
            </>
          ) : (
            <p className="mt-6 max-w-2xl text-lead">
              This programme is being developed. Reports of its activities will be published here as they take place.{' '}
              <a href="/contact" className="font-semibold text-deep underline underline-offset-4">Contact us</a> to collaborate on it.
            </p>
          )}
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="related-title">
        <div className="container-site">
          <h2 id="related-title" className="text-h2">Related Programmes</h2>
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <ProgrammeTile key={p.slug} program={p} />)}
          </Stagger>
        </div>
      </section>

      <DonateBanner
        title={`Support ${program.shortTitle}.`}
        text="Your gift goes directly to this programme and the young people it serves."
        primary={{ label: 'Support This Programme', to: `/donate?programme=${program.slug}` }}
      />
    </>
  );
};

export default ProgramDetailPage;
