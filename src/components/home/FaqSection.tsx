import React from 'react';
import { FAQS } from '../../data/foundationData';
import { SectionHeading } from '../ui/SectionHeading';
import { AccordionItem } from '../ui/Accordion';
import { Reveal } from '../ui/Reveal';
import type { Faq } from '../../types';

export const FaqSection: React.FC<{ items?: Faq[]; title?: string }> = ({ items = FAQS, title = 'You May Have Questions' }) => {
  const half = Math.ceil(items.length / 2);
  return (
    <section className="section bg-white pt-0" aria-labelledby="faq-title">
      <div className="container-site">
        <SectionHeading id="faq-title" align="center" scribble title={title} />
        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2 lg:gap-6">
          {[items.slice(0, half), items.slice(half)].map((col, c) => (
            <Reveal key={c} delay={c * 0.08} className="grid content-start gap-4">
              {col.map((f, i) => (
                <AccordionItem key={f.q} index={c * half + i + 1} question={f.q}>
                  {f.a}
                </AccordionItem>
              ))}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
