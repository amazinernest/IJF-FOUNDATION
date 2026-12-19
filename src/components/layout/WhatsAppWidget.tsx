import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { FOUNDATION_INFO, whatsappLink } from '../../data/foundationData';

const WA_PATH =
  'M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z';

/**
 * WhatsApp shortcut. The previous version bounced and pulsed permanently and could
 * cover form buttons on phones; this one is calm, sits above the safe area, shrinks on
 * small screens and hides itself on the donation page so it never blocks payment controls.
 */
export const WhatsAppWidget: React.FC = () => {
  const { pathname } = useLocation();
  const [hint, setHint] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    let t: number | undefined;
    try {
      if (!sessionStorage.getItem('ijf-wa-hint')) t = window.setTimeout(() => setHint(true), 9000);
    } catch {
      /* storage unavailable */
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(t);
    };
  }, []);

  const dismiss = () => {
    setHint(false);
    try {
      sessionStorage.setItem('ijf-wa-hint', '1');
    } catch {
      /* ignore */
    }
  };

  if (pathname.startsWith('/donate')) return null;

  return (
    <div className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {hint && visible && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="pointer-events-auto relative hidden max-w-[260px] border border-line bg-white p-4 pr-10 text-sm shadow-[0_20px_40px_-18px_rgba(21,35,61,0.35)] sm:block"
          >
            <p className="font-display font-semibold text-ink">Questions about giving?</p>
            <p className="mt-1 text-ink-soft">Chat with our team on WhatsApp.</p>
            <button type="button" onClick={dismiss} aria-label="Dismiss WhatsApp message" className="absolute right-2 top-2 p-1.5 text-ink-mute hover:text-ink">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {visible && (
          <motion.a
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={dismiss}
            aria-label={`Chat with IJF Foundation on WhatsApp (${FOUNDATION_INFO.contact.whatsapp})`}
            className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full bg-[#1FAF55] text-white shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 sm:h-14 sm:w-14"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current sm:h-7 sm:w-7" aria-hidden>
              <path d={WA_PATH} />
            </svg>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
};
