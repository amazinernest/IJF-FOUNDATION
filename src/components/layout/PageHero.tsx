import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { EASE } from '../ui/Reveal';
import { PencilHand, RaisedHand } from '../decor/Illustrations';

interface Props {
  title: string;
  outline?: string;
  intro?: React.ReactNode;
  crumbs: { label: string; to?: string }[];
  children?: React.ReactNode;
  hands?: boolean;
}

/** Inner-page hero: breadcrumb, display title with an outlined word, optional intro. */
export const PageHero: React.FC<Props> = ({ title, outline, intro, crumbs, children, hands = true }) => {
  const reduce = useReducedMotion();
  const anim = (d: number) => (reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay: d } });
  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      <div className="container-site relative pb-20 pt-12 text-center sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
        <motion.nav {...anim(0)} aria-label="Breadcrumb" className="mb-6 flex justify-center">
          <ol className="flex flex-wrap items-center justify-center gap-1.5 text-[0.95rem] text-ink-mute">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-4 w-4" aria-hidden />}
                {c.to ? (
                  <Link to={c.to} className="link-underline hover:text-ink">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="font-medium text-ink">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </motion.nav>
        <h1 className="relative z-10 mx-auto max-w-5xl text-h1-page">
          <span className="block overflow-hidden pb-[0.05em]">
            <motion.span className="block" initial={reduce ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.1 }}>
              {title} {outline && <span className="text-outline-ink">{outline}</span>}
            </motion.span>
          </span>
        </h1>
        {intro && (
          <motion.div {...anim(0.35)} className="relative z-10 mx-auto mt-6 max-w-2xl text-lead">
            {intro}
          </motion.div>
        )}
        {children && <motion.div {...anim(0.45)} className="relative z-10 mt-8">{children}</motion.div>}
        {hands && (
          <>
            <PencilHand className="pointer-events-none absolute -bottom-24 -left-12 hidden w-[200px] opacity-80 md:block lg:left-0 lg:w-[220px]" />
            <RaisedHand className="pointer-events-none absolute -bottom-28 -right-10 hidden w-[190px] md:block lg:right-2 lg:w-[210px]" />
          </>
        )}
      </div>
    </section>
  );
};
