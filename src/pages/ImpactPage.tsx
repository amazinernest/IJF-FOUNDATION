import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, MapPin } from 'lucide-react';
import { useSEO } from '../lib/seo';
import { ACTIVITIES, GALLERY, PROGRAMS } from '../data/foundationData';
import { PageHero } from '../components/layout/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Gallery } from '../components/ui/FlyerGallery';
import { ImpactPromise } from '../components/home/ImpactPromise';
import { DonateBanner } from '../components/home/DonateBanner';
import { Button } from '../components/ui/Button';

const ImpactPage: React.FC = () => {
  useSEO({
    title: 'Our Impact',
    description: 'What the IJF Foundation has delivered: free WAEC/JAMB tutorials, summer holiday classes, a six-month skills programme in seven trades and civic education in Imesi-Ile.',
  });
  const timeline = [...ACTIVITIES].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Our Impact' }]}
        title="Measuring"
        outline="What Matters."
        intro="We are committed to creating measurable and sustainable impact through our programmes and partnerships. This page records what we have delivered, dated and documented."
      />

      <ImpactPromise heading="Our Growing Impact Across Communities." />

      {/* timeline */}
      <section className="section bg-mist" aria-labelledby="timeline-title">
        <div className="container-site">
          <SectionHeading
            id="timeline-title"
            eyebrow="Programme record"
            title="What We Have Delivered"
            intro="Every entry below is documented by the foundation’s own published programme materials."
          />
          <ol className="relative mt-14 border-l-2 border-line pl-8 sm:pl-12 lg:ml-[180px]">
            {timeline.map((a) => {
              const programme = PROGRAMS.find((p) => p.slug === a.programmeSlug);
              return (
                <li key={a.id} className="relative pb-14 last:pb-0">
                  <span className="absolute -left-[41px] top-1.5 h-4 w-4 border-[3px] border-mist bg-coral sm:-left-[57px]" aria-hidden />
                  <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-coral-dark lg:absolute lg:-left-[240px] lg:top-1 lg:w-[160px] lg:text-right">
                    {a.dateLabel}
                  </p>
                  <Reveal className="mt-2 grid gap-6 bg-white p-6 sm:p-8 md:grid-cols-[1fr_200px] lg:mt-0">
                    <div>
                      <h3 className="text-[1.45rem]">{a.title}</h3>
                      <p className="mt-2 flex flex-wrap gap-x-5 text-[0.93rem] text-ink-mute">
                        <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" aria-hidden />{a.location}</span>
                        {programme && <Link to={`/programs/${programme.slug}`} className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"><CalendarDays className="h-4 w-4" aria-hidden />{programme.shortTitle}</Link>}
                      </p>
                      <p className="mt-4">{a.summary}</p>
                      <ul className="mt-4 space-y-2 text-[0.97rem] text-ink">
                        {a.details.map((d) => <li key={d} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-sun-deep" aria-hidden />{d}</li>)}
                      </ul>
                    </div>
                    {a.flyer && (
                      <div className="self-start">
                        <Gallery items={[{ image: a.flyer, alt: a.flyerAlt!, caption: `${a.title} — ${a.dateLabel}` }]} fit="contain" thumbClass="aspect-[4/3] border border-line p-2" />
                      </div>
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* gallery */}
      <section className="section bg-white" aria-labelledby="gallery-title">
        <div className="container-site">
          <SectionHeading id="gallery-title" eyebrow="Community outreach" title="Moments From Our Programmes" align="center" />
          <Gallery
            items={GALLERY}
            className="mt-14 grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[240px] sm:gap-4 lg:grid-cols-4 [&>li:first-child]:col-span-2 [&>li:first-child]:row-span-2 [&>li:nth-child(6)]:col-span-2 [&>li:nth-child(7)]:col-span-2 [&>li]:h-full"
            thumbClass="h-full"
          />
        </div>
      </section>

      {/* reports */}
      <section className="bg-white pb-[clamp(4.5rem,9vw,7.5rem)]" aria-labelledby="reports-title">
        <div className="container-site grid items-center gap-8 bg-cream p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 id="reports-title" className="text-[clamp(1.6rem,2.4vw,2.1rem)]">Reports & Accountability</h2>
            <p className="mt-3 max-w-2xl">
              We are compiling participant numbers and outcome data for each programme. Annual reports will be published on this page. Partners and
              donors can request programme information at any time.
            </p>
          </div>
          <Button to="/contact" variant="deep">Request Information</Button>
        </div>
      </section>

      <DonateBanner />
    </>
  );
};

export default ImpactPage;
