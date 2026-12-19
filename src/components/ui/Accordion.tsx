import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { EASE } from './Reveal';

export const AccordionItem: React.FC<{ index: number; question: string; children: React.ReactNode }> = ({ index, question, children }) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`border bg-white transition-colors ${open ? 'border-deep' : 'border-line'}`}>
      <h3 className="text-base font-semibold sm:text-[1.05rem]">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center gap-3 px-5 py-5 text-left font-display text-ink sm:px-6"
        >
          <span className="shrink-0 text-ink-mute">{index}.</span>
          <span className="flex-1">{question}</span>
          <Plus className={`h-5 w-5 shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} aria-hidden />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-btn`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-6 text-[0.98rem] leading-relaxed sm:px-6 sm:pl-[3.1rem]">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
