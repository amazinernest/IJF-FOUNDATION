import React, { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Photo } from './Photo';
import { cx } from '../../lib/format';

export interface GalleryItem {
  image: string;
  alt: string;
  caption?: string;
}

/** Thumbnail grid that opens an accessible lightbox (Escape, arrows, focus return). */
export const Gallery: React.FC<{ items: GalleryItem[]; fit?: 'cover' | 'contain'; className?: string; thumbClass?: string }> = ({ items, fit = 'cover', className, thumbClass }) => {
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open === null) return;
    document.documentElement.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      opener.current?.focus();
    };
  }, [open, items.length]);

  return (
    <>
      <ul className={className}>
        {items.map((it, i) => (
          <li key={it.image + i}>
            <button
              type="button"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setOpen(i);
              }}
              className={cx('group block w-full overflow-hidden bg-mist text-left', thumbClass)}
              aria-label={`Open image: ${it.alt}`}
            >
              <Photo name={it.image} alt={it.alt} sizes="(min-width:1024px) 30vw, 50vw" className="h-full" fit={fit} bw={fit === 'cover'} imgClassName="group-hover:scale-[1.04]" />
            </button>
            {it.caption && <p className="mt-3 text-[0.95rem] text-ink-soft">{it.caption}</p>}
          </li>
        ))}
      </ul>
      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label="Image viewer" className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4" onClick={() => setOpen(null)}>
          <figure className="relative max-h-full w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Photo name={items[open].image} alt={items[open].alt} sizes="90vw" bw={false} fit="contain" className="max-h-[80vh]" imgClassName="max-h-[80vh]" />
            <figcaption className="mt-4 text-center text-white/85">{items[open].caption ?? items[open].alt}</figcaption>
          </figure>
          <button ref={closeBtn} type="button" onClick={() => setOpen(null)} aria-label="Close image viewer" className="absolute right-4 top-4 grid h-12 w-12 place-items-center bg-white text-ink">
            <X className="h-6 w-6" />
          </button>
          {items.length > 1 && (
            <>
              <button type="button" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + items.length) % items.length); }} aria-label="Previous image" className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center bg-white text-ink">
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button type="button" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % items.length); }} aria-label="Next image" className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center bg-white text-ink">
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
};
