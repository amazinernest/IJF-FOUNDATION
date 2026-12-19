import React from 'react';
import { motion } from 'framer-motion';
import { useSEO } from '../lib/seo';
import { NAMED_COLLABORATORS, PARTNER_CATEGORIES, PARTNERSHIP_OPPORTUNITIES, FOUNDATION_INFO } from '../data/foundationData';
import { PageHero } from '../components/layout/PageHero';
import { Reveal, Stagger, rise } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { Icon } from '../components/decor/Illustrations';
import { Photo } from '../components/ui/Photo';
import { Check, Mail, Phone } from 'lucide-react';

const BENEFITS = [
  'Direct reach into communities through programmes already running on the ground',
  'Transparent reporting on how your support is used',
  'Co-branded visibility on programmes you sponsor',
  'Meaningful staff volunteering and mentoring opportunities',
];
const TONES = ['bg-sky', 'bg-sun-soft', 'bg-mint', 'bg-coral-soft'];

const PartnersPage: React.FC = () => {
  useSEO({
    title: 'Partners',
    description: 'Partner with the Isaac Joseph-Fagbemi Foundation. We collaborate with nonprofits, schools, companies, government agencies and development partners to reach more young people.',
  });
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Partners' }]}
        title="Collaboration Creates"
        outline="Lasting Impact."
        intro="No single organisation can do this alone. Partnerships let us design and deliver programmes that reach more communities."
      />

      <section className="section bg-white" aria-labelledby="whom-title">
        <div className="container-site grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading id="whom-title" eyebrow="Who we work with" title="Our Partners" intro="We collaborate with organisations that share our belief in young people." />
            <Reveal delay={0.1} className="mt-10 border border-line p-7">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-coral-dark">Named collaborators</h3>
              <ul className="mt-4 space-y-4">
                {NAMED_COLLABORATORS.map((c) => (
                  <li key={c.name}>
                    <p className="font-display text-lg font-semibold text-ink">{c.name}</p>
                    <p className="text-[0.95rem]">{c.context}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-sm text-ink-mute">Partner logos will be displayed here with each organisation’s permission.</p>
            </Reveal>
          </div>
          <Stagger as="ul" className="grid gap-px self-start border border-line bg-line sm:grid-cols-2">
            {PARTNER_CATEGORIES.map((c, i) => (
              <motion.li key={c.id} variants={rise} className={`bg-white p-7 ${i === PARTNER_CATEGORIES.length - 1 ? 'sm:col-span-2' : ''}`}>
                <span className="font-display text-sm font-semibold text-ink-mute">0{i + 1}</span>
                <h3 className="mt-3 text-[1.3rem]">{c.name}</h3>
                <p className="mt-2 text-[0.97rem]">{c.description}</p>
              </motion.li>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section bg-mist" aria-labelledby="opps-title">
        <div className="container-site">
          <SectionHeading id="opps-title" align="center" title="Partnership Opportunities" intro="Organisations can partner with us in four main ways." />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNERSHIP_OPPORTUNITIES.map((o, i) => (
              <motion.div key={o.title} variants={rise} className={`flex min-h-[280px] flex-col p-8 ${TONES[i]}`}>
                <Icon name={(['handshake', 'research', 'leader', 'community'] as const)[i]} className="h-20 w-20" />
                <h3 className="mt-auto pt-8 text-[1.35rem]">{o.title}</h3>
                <p className="mt-2 text-[0.97rem]">{o.description}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="benefits-title">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="aspect-[4/3] overflow-hidden bg-mist">
            <Photo name="sport-13" alt="Community leaders and participants at an IJF Foundation event" sizes="(min-width:1024px) 45vw, 92vw" className="h-full" />
          </Reveal>
          <div>
            <SectionHeading id="benefits-title" title="Why Partner With Us" />
            <ul className="mt-8 space-y-4">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-4 text-ink">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center bg-sun"><Check className="h-4 w-4" strokeWidth={3} aria-hidden /></span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="enquiry" className="section scroll-mt-24 bg-mist" aria-labelledby="enquiry-title">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading id="enquiry-title" eyebrow="Become a partner" title="Let’s Build Something Together." intro="If your organisation would like to partner with the foundation, we would love to hear from you." />
            <ul className="mt-8 space-y-3 text-ink">
              <li><a href={FOUNDATION_INFO.contact.phoneHref} className="inline-flex items-center gap-3 hover:text-deep"><Phone className="h-4 w-4" aria-hidden />{FOUNDATION_INFO.contact.phone}</a></li>
              <li><a href={`mailto:${FOUNDATION_INFO.contact.email}`} className="inline-flex items-center gap-3 hover:text-deep"><Mail className="h-4 w-4" aria-hidden />{FOUNDATION_INFO.contact.email}</a></li>
            </ul>
          </div>
          <Reveal className="bg-white p-6 sm:p-10">
            <EnquiryForm kind="partner" />
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default PartnersPage;
