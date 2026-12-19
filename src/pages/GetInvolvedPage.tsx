import React from 'react';
import { motion } from 'framer-motion';
import { useSEO } from '../lib/seo';
import { PageHero } from '../components/layout/PageHero';
import { VolunteerForm } from '../components/forms/VolunteerForm';
import { Reveal, Stagger, rise } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GetInvolved } from '../components/home/GetInvolved';
import { Icon } from '../components/decor/Illustrations';

const ROLES = [
  { icon: 'book' as const, title: 'Tutors & teachers', text: 'Support WAEC/JAMB tutorials and holiday classes.' },
  { icon: 'leader' as const, title: 'Mentors', text: 'Guide young people through school, careers and leadership.' },
  { icon: 'laptop' as const, title: 'Skills trainers', text: 'Share digital, vocational or business skills.' },
  { icon: 'community' as const, title: 'Outreach volunteers', text: 'Help organise community events and campaigns.' },
];

const GetInvolvedPage: React.FC = () => {
  useSEO({ title: 'Become a Volunteer', description: 'Volunteer with the IJF Foundation as a tutor, mentor, skills trainer or outreach volunteer, and help young people learn, lead and succeed.' });
  return (
    <>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Get Involved' }]} title="Be Part of" outline="the Change." intro="Give your time and skills to help young people learn, lead and succeed." />
      <section className="section bg-white" aria-labelledby="roles-title">
        <div className="container-site">
          <SectionHeading id="roles-title" align="center" title="Ways to Volunteer" />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ROLES.map((r, i) => (
              <motion.div key={r.title} variants={rise} className={`p-8 ${['bg-sky', 'bg-sun-soft', 'bg-lilac', 'bg-mint'][i]}`}>
                <Icon name={r.icon} className="h-20 w-20" />
                <h3 className="mt-6 text-[1.35rem]">{r.title}</h3>
                <p className="mt-2 text-[0.97rem]">{r.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>
      <section id="volunteer" className="section scroll-mt-24 bg-mist" aria-labelledby="apply-title">
        <div className="container-site grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <SectionHeading id="apply-title" eyebrow="Volunteer application" title="Apply to Volunteer" intro="Tell us about yourself. Our team reviews every application and will contact you about suitable opportunities." />
          <Reveal className="bg-white p-6 sm:p-10"><VolunteerForm /></Reveal>
        </div>
      </section>
      <div className="h-[clamp(4.5rem,9vw,7.5rem)] bg-white" aria-hidden />
      <GetInvolved />
    </>
  );
};

export default GetInvolvedPage;
