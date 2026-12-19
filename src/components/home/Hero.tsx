import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Button } from '../ui/Button';
import { EASE } from '../ui/Reveal';
import { PencilHand, RaisedHand, RotatingSeal } from '../decor/Illustrations';

const LINES: { text: string; outline?: boolean }[] = [
  { text: 'Every Young Person' },
  { text: 'Deserves a Chance' },
  { text: 'to Thrive.', outline: true },
];

/**
 * Typographic hero after the reference: centred three-line display heading with an
 * outlined last line, a rotating seal above, hand illustrations at the lower corners.
 */
export const Hero: React.FC = () => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const leftY = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -50]);
  const rightY = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -90]);

  const show = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease: EASE, delay } };

  return (
    <section className="relative overflow-hidden bg-white" aria-labelledby="hero-title">
      <div className="container-site relative pb-44 pt-12 text-center sm:pb-40 sm:pt-20 lg:pb-[150px] lg:pt-[88px]">
        <motion.div {...show(0)} className="mx-auto mb-6 h-20 w-20 sm:h-[100px] sm:w-[100px]">
          <RotatingSeal className="h-full w-full" />
        </motion.div>

        <h1 id="hero-title" className="relative z-10 mx-auto max-w-[1225px] text-display">
          {LINES.map((line, i) => (
            <span key={line.text} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${line.outline ? 'text-outline-ink' : ''}`}
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.05, ease: EASE, delay: 0.15 + i * 0.12 }}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p {...(reduce ? {} : { initial: { y: 14 }, animate: { y: 0 }, transition: { duration: 0.9, ease: EASE, delay: 0.3 } })} className="relative z-10 mx-auto mt-7 max-w-[500px] text-lead text-ink-soft">
          We create opportunities for young people to learn, lead and succeed through education, skills development, leadership and
          community-driven initiatives.
        </motion.p>

        <motion.div {...show(0.75)} className="relative z-10 mt-9 flex flex-col items-center justify-center gap-3 xs:flex-row sm:gap-4">
          <Button to="/donate" variant="sun" className="w-full xs:w-auto">
            Donate Now
          </Button>
          <Button to="/programs" variant="outline" className="w-full xs:w-auto">
            Explore Our Programmes
          </Button>
        </motion.div>

        {/* hand illustrations */}
        <motion.div
          style={{ y: leftY }}
          initial={reduce ? false : { opacity: 0, x: -60, rotate: -8 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 1.3, ease: EASE, delay: 0.5 }}
          className="pointer-events-none absolute -bottom-12 -left-6 w-[30vw] max-w-[300px] sm:-left-4 sm:w-[24vw] lg:bottom-[70px] lg:left-[1%] lg:max-w-[320px] xl:left-[3%]"
        >
          <PencilHand className="h-auto w-full" />
        </motion.div>
        <motion.div
          style={{ y: rightY }}
          initial={reduce ? false : { opacity: 0, x: 60, rotate: 8 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 1.3, ease: EASE, delay: 0.62 }}
          className="pointer-events-none absolute -bottom-14 -right-6 w-[30vw] max-w-[290px] sm:-right-4 sm:w-[23vw] lg:bottom-[40px] lg:right-[2%] lg:max-w-[300px] xl:right-[5%]"
        >
          <RaisedHand className="h-auto w-full" />
        </motion.div>
      </div>
    </section>
  );
};
