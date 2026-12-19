import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Stagger, rise } from '../ui/Reveal';
import { Icon } from '../decor/Illustrations';

const ACTIONS = [
  { icon: 'handHeart' as const, title: 'Become a Volunteer', text: 'Teach a class, mentor a young person or lend your professional skills to a programme.', to: '/get-involved', cta: 'Apply to volunteer', tone: 'bg-coral-soft' },
  { icon: 'handshake' as const, title: 'Partner With Us', text: 'Bring your organisation’s resources and expertise to programmes that reach young people directly.', to: '/partners#enquiry', cta: 'Start a partnership', tone: 'bg-sky' },
  { icon: 'gift' as const, title: 'Make a Donation', text: 'Fund tutorials, start-up packs and holiday classes with a one-time or monthly gift in naira.', to: '/donate', cta: 'Give securely', tone: 'bg-sun-soft' },
];

export const GetInvolved: React.FC = () => (
  <section className="section bg-white pt-0" aria-labelledby="involved-title">
    <div className="container-site">
      <SectionHeading
        id="involved-title"
        align="center"
        scribble
        title="Be Part of the Change."
        intro="There is more than one way to stand with young people. Choose the one that fits you."
      />
      <Stagger className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16 lg:gap-6">
        {ACTIONS.map((a) => (
          <motion.div key={a.title} variants={rise}>
            <Link to={a.to} className={`group flex h-full flex-col p-8 transition-transform duration-500 hover:-translate-y-1.5 sm:p-10 ${a.tone}`}>
              <Icon name={a.icon} className="h-[88px] w-[88px] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
              <h3 className="mt-8 text-[1.55rem]">{a.title}</h3>
              <p className="mt-3 flex-1">{a.text}</p>
              <span className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-deep">
                <span className="link-underline group-hover:[background-size:100%_1.5px]">{a.cta}</span>
                <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          </motion.div>
        ))}
      </Stagger>
    </div>
  </section>
);
