import React from 'react';
import manifest from '../../data/imageManifest.json';
import { cx } from '../../lib/format';

type Entry = { widths: number[]; width: number; height: number };
const MANIFEST = manifest as Record<string, Entry>;

interface PhotoProps {
  /** key in imageManifest.json, e.g. "edu-21" */
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  bw?: boolean;
  fit?: 'cover' | 'contain';
}

/** Responsive photograph: AVIF → WebP → JPEG, intrinsic size set to avoid layout shift. */
export const Photo: React.FC<PhotoProps> = ({ name, alt, sizes = '100vw', className, imgClassName, priority, bw = true, fit = 'cover' }) => {
  const key = name.toLowerCase();
  const entry = MANIFEST[key];
  if (!entry) {
    return <img src={`/images/${name}.jpg`} alt={alt} className={cx('h-full w-full object-cover', imgClassName)} loading="lazy" />;
  }
  const set = (ext: string) => entry.widths.map((w) => `/images/opt/${key}-${w}.${ext} ${w}w`).join(', ');
  const fallback = `/images/opt/${key}-${entry.widths[entry.widths.length - 1]}.jpg`;
  return (
    <picture className={cx('block overflow-hidden', className)}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={fallback}
        srcSet={set('jpg')}
        sizes={sizes}
        alt={alt}
        width={entry.width}
        height={entry.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        {...(priority ? { fetchpriority: 'high' } : {})}
        className={cx('h-full w-full', fit === 'cover' ? 'object-cover' : 'object-contain', bw && 'photo-bw', imgClassName)}
      />
    </picture>
  );
};
