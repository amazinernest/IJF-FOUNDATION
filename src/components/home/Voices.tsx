import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FOUNDATION_INFO } from '../../data/foundationData';
import { Reveal, EASE } from '../ui/Reveal';
import { Scribble } from '../decor/Illustrations';

/*
 * The reference has a testimonial slider. The foundation has not yet supplied
 * consented testimonials, so this slider carries the foundation's own published
 * words and is labelled as such. Replace QUOTES with approved testimonials
 * (name, role, photo) once consent has been given.
 */
const QUOTES = [
  { quote: 'We believe that sustainable development begins with investing in people — especially young people, who represent the future of every society.', source: 'Our founding conviction' },
  { quote: FOUNDATION_INFO.vision, source: 'Our vision' },
  { quote: 'When young people understand that leadership is service, remarkable change occurs.', source: 'From our journal' },
  { quote: 'Our interventions focus on dignity, self-reliance and long-term sustainability.', source: 'Our approach' },
];

export const Voices: React.FC = () => {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const touch = useRef<number | null>(null);
  const go = useCallback((d: number) => {
    setDir(d);
    setI((n) => (n + d + QUOTES.length) % QUOTES.length);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(document.activeElement as HTMLElement)?.closest?.('#voices')) return;
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const q = QUOTES[i];
  return (
    <section className="bg-white pb-[clamp(4.5rem,9vw,7.5rem)]" aria-labelledby="voices-title" id="voices">
      <div className="container-site">
        <Reveal className="relative overflow-hidden bg-deep px-6 py-16 text-center sm:px-14 lg:py-[90px]">
          <h2 id="voices-title" className="relative inline text-h2 text-white">
            In Our Own Words
            <Scribble className="absolute -right-14 -top-6 w-14" />
          </h2>
          <div
            className="relative mx-auto mt-10 max-w-3xl"
            aria-roledescription="carousel"
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touch.current === null) return;
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
              touch.current = null;
            }}
          >
            <img src="/images/ijf-mark.png" alt="" width="512" height="512" className="mx-auto h-[72px] w-[72px] rounded-full border-2 border-sun bg-white p-2.5" />
            <div className="relative mt-8 min-h-[200px] sm:min-h-[160px]" aria-live="polite">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={i}
                  custom={dir}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -40 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${QUOTES.length}`}
                >
                  <blockquote className="text-[clamp(1.15rem,1.7vw,1.4rem)] italic leading-relaxed text-white">“{q.quote}”</blockquote>
                  <p className="mt-6 text-[0.95rem] text-white/75">— {FOUNDATION_INFO.shortName}, {q.source}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-8 flex items-center justify-center gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous quote" className="grid h-12 w-12 place-items-center border border-white/30 text-white transition-colors hover:bg-sun hover:text-ink">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next quote" className="grid h-12 w-12 place-items-center border border-white/30 text-white transition-colors hover:bg-sun hover:text-ink">
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
