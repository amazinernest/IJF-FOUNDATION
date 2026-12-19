import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { IllustrationName } from '../../types';
import { EASE } from '../ui/Reveal';

/*
 * Original illustrations for the IJF Foundation, drawn for this site.
 * They echo the reference's hand-drawn, single-weight line language without
 * reusing any of its artwork.
 */

type SvgProps = React.SVGProps<SVGSVGElement> & { className?: string };

/* ------------------------------------------------------------------ */
/* Raised hand built from capsules, so that it reads as one silhouette */
/* ------------------------------------------------------------------ */
const HAND_PARTS = (
  <>
    <rect x="112" y="240" width="76" height="150" rx="10" />
    <rect x="98" y="168" width="104" height="116" rx="40" />
    <rect x="101" y="76" width="24" height="124" rx="12" />
    <rect x="127" y="54" width="24" height="140" rx="12" />
    <rect x="153" y="64" width="24" height="130" rx="12" />
    <rect x="178" y="96" width="22" height="104" rx="11" />
    <rect x="76" y="178" width="28" height="98" rx="14" transform="rotate(-34 90 268)" />
  </>
);

/** Filled raised hand — the hero's right-hand figure (navy, coral cuff). */
export const RaisedHand: React.FC<SvgProps> = (props) => (
  <svg viewBox="0 0 300 470" fill="none" aria-hidden {...props}>
    <g transform="rotate(-16 150 300)">
      <g fill="#0F3A63">{HAND_PARTS}</g>
      {/* knuckle and crease marks */}
      <g stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.85">
        <path d="M108 150h10M134 140h10M160 146h10M184 160h9" />
        <path d="M120 236c18 10 44 10 62 0" />
      </g>
      {/* sleeve and cuff */}
      <rect x="100" y="352" width="100" height="30" fill="#fff" stroke="#0F3A63" strokeWidth="4" />
      <path d="M96 382h108l16 90H80z" fill="#fff" stroke="#0F3A63" strokeWidth="4" strokeLinejoin="round" />
      <path d="M126 395l-8 70M160 395l4 70" stroke="#EE3924" strokeWidth="4" strokeLinecap="round" />
      <circle cx="186" cy="367" r="5" fill="#0F3A63" />
    </g>
    {/* motion lines */}
    <g stroke="#0F3A63" strokeWidth="4" strokeLinecap="round">
      <path d="M232 62l14-22M252 92l22-12M246 128l26 2" />
    </g>
  </svg>
);

/** Outline raised hand — the hero's left-hand figure. */
export const PencilHand: React.FC<SvgProps> = (props) => (
  <svg viewBox="0 0 300 470" fill="none" aria-hidden {...props}>
    <g transform="translate(300 0) scale(-1 1) rotate(-20 150 300)">
      {/* union outline trick: thick grey strokes under white fills */}
      <g fill="#C9CDD4" stroke="#C9CDD4" strokeWidth="8" strokeLinejoin="round">{HAND_PARTS}</g>
      <g fill="#fff">{HAND_PARTS}</g>
      <g stroke="#C9CDD4" strokeWidth="3.5" strokeLinecap="round">
        <path d="M108 150h10M134 140h10M160 146h10M184 160h9" />
        <path d="M120 236c18 10 44 10 62 0" />
        <path d="M100 382h100M108 400l-6 66M196 400l6 66" />
      </g>
    </g>
    <g stroke="#C9CDD4" strokeWidth="3.5" strokeLinecap="round">
      <path d="M40 120l-18-14M36 160l-26 2M48 84l-10-22" />
    </g>
    <path d="M196 54c-12-9-20-15-20-25 0-7 5-12 11-12 4 0 7 2 9 6 2-4 5-6 9-6 6 0 11 5 11 12 0 10-8 16-20 25z" transform="translate(-150 6)" stroke="#EE3924" strokeWidth="3.5" strokeLinejoin="round" fill="none" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Scribbles, underlines and strokes                                    */
/* ------------------------------------------------------------------ */
const Draw: React.FC<{ d: string; stroke: string; width?: number; delay?: number; duration?: number }> = ({ d, stroke, width = 4, delay = 0, duration = 1.4 }) => {
  const reduce = useReducedMotion();
  return (
    <motion.path
      d={d}
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      initial={reduce ? false : { pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration, ease: EASE, delay }}
    />
  );
};

/** Looping scribble used beside section headings. */
export const Scribble: React.FC<SvgProps & { color?: string }> = ({ color = '#FFD166', ...props }) => (
  <svg viewBox="0 0 90 70" aria-hidden {...props}>
    <Draw d="M14 52c-6-18 6-38 26-40 18-2 30 12 24 26-6 13-26 16-34 6-8-11 4-26 20-27 17-1 30 10 32 24" stroke={color} width={5} />
    <Draw d="M22 60c12 4 30 4 44-4" stroke={color} width={4} delay={0.5} duration={0.8} />
  </svg>
);

/** Brush underline drawn beneath a word. */
export const Underline: React.FC<SvgProps & { color?: string }> = ({ color = '#EE3924', ...props }) => (
  <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden {...props}>
    <Draw d="M4 16C70 6 170 4 296 10" stroke={color} width={5} />
    <Draw d="M40 21c60-5 140-7 210-4" stroke={color} width={3} delay={0.4} duration={0.9} />
  </svg>
);

/** Curved hand-drawn arrow connector. */
export const CurvedArrow: React.FC<SvgProps & { color?: string }> = ({ color = '#15233D', ...props }) => (
  <svg viewBox="0 0 120 40" fill="none" aria-hidden {...props}>
    <Draw d="M4 30C34 4 78 4 110 22" stroke={color} width={2.5} duration={1.1} />
    <Draw d="M100 12l11 10-14 4" stroke={color} width={2.5} delay={0.8} duration={0.5} />
  </svg>
);

/** Dry-brush stroke placed behind cut-out imagery. */
export const BrushStroke: React.FC<SvgProps & { color?: string }> = ({ color = '#FFD166', ...props }) => (
  <svg viewBox="0 0 400 260" aria-hidden {...props}>
    <path
      d="M30 170c40-70 110-120 190-130 60-8 120 6 160 34-50-8-96-2-140 14 44 0 92 10 120 30-70-10-140 0-200 30 40 2 80 12 110 30-80-6-170 0-240-8z"
      fill={color}
    />
  </svg>
);

/** Small heart doodle. */
export const HeartDoodle: React.FC<SvgProps & { color?: string }> = ({ color = '#EE3924', ...props }) => (
  <svg viewBox="0 0 48 44" fill="none" aria-hidden {...props}>
    <Draw d="M24 40C10 30 4 22 4 14 4 7 10 3 15 3c4 0 7 2 9 6 2-4 5-6 9-6 6 0 11 4 11 11 0 8-6 16-20 26z" stroke={color} width={3} />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Rotating seal (the reference uses a spinning circular-text badge)    */
/* ------------------------------------------------------------------ */
export const RotatingSeal: React.FC<{ className?: string; text?: string; dark?: boolean }> = ({
  className,
  text = 'LEARN • LEAD • SUCCEED • IJF FOUNDATION • ',
  dark,
}) => (
  <div className={className} aria-hidden>
    <div className="relative h-full w-full">
      <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow">
        <defs>
          <path id="seal-circle" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
        </defs>
        <text fontSize="8.4" fontFamily="Outfit Variable, Outfit, sans-serif" fontWeight="600" fill={dark ? '#fff' : '#15233D'}>
          <textPath href="#seal-circle" textLength="228" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <img src="/images/ijf-mark.png" alt="" width="512" height="512" className="absolute left-1/2 top-1/2 w-[38%] -translate-x-1/2 -translate-y-1/2" />
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Programme and action icons — hand-drawn style, 96×96                 */
/* ------------------------------------------------------------------ */
const S = { stroke: '#15233D', strokeWidth: 2.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };

const icons: Record<IllustrationName | 'handHeart' | 'handshake' | 'gift', React.ReactNode> = {
  leader: (
    <>
      <path d="M20 84h56l-6-24H26z" {...S} fill="#FFD166" />
      <circle cx="48" cy="22" r="9" {...S} />
      <path d="M36 58c0-12 5-22 12-22s12 10 12 22" {...S} />
      <path d="M60 40l14-8v24l-14-8z" {...S} fill="#fff" />
      <path d="M74 36c5 2 7 6 7 8s-2 6-7 8M30 70h36" {...S} />
    </>
  ),
  book: (
    <>
      <path d="M48 28c-10-6-22-8-36-6v52c14-2 26 0 36 6 10-6 22-8 36-6V22c-14-2-26 0-36 6z" {...S} fill="#fff" />
      <path d="M48 28v52" {...S} />
      <path d="M20 34c8-1 15 0 21 3M20 44c8-1 15 0 21 3M56 37c6-3 13-4 20-3M56 47c6-3 13-4 20-3" {...S} />
      <path d="M62 54l6 22 5-6 7 4-6-22" {...S} fill="#FFD166" />
    </>
  ),
  laptop: (
    <>
      <rect x="20" y="24" width="56" height="38" rx="3" {...S} fill="#fff" />
      <path d="M10 72h76l-6 8H16z" {...S} fill="#FFD166" />
      <path d="M38 36l-7 7 7 7M58 36l7 7-7 7M51 33l-6 20" {...S} />
    </>
  ),
  seedling: (
    <>
      <path d="M30 62h36l-5 22H35z" {...S} fill="#FFD166" />
      <path d="M48 62V36" {...S} />
      <path d="M48 44c-2-12-12-18-24-16 0 12 10 20 24 16zM48 38c2-14 14-22 28-20 0 14-12 24-28 20z" {...S} fill="#fff" />
      <path d="M26 62h44" {...S} />
    </>
  ),
  community: (
    <>
      <path d="M14 46l34-26 34 26" {...S} />
      <path d="M22 40v40h52V40" {...S} fill="#fff" />
      <circle cx="38" cy="56" r="5" {...S} fill="#FFD166" />
      <circle cx="58" cy="56" r="5" {...S} fill="#FFD166" />
      <path d="M28 80c0-8 4-14 10-14s10 6 10 14M48 80c0-8 4-14 10-14s10 6 10 14" {...S} />
    </>
  ),
  research: (
    <>
      <path d="M22 14h36l14 14v54H22z" {...S} fill="#fff" />
      <path d="M58 14v14h14M30 36h22M30 46h30M30 56h14" {...S} />
      <circle cx="58" cy="62" r="11" {...S} fill="#FFD166" />
      <path d="M66 70l12 12" {...S} strokeWidth={4} />
    </>
  ),
  handHeart: (
    <>
      <path d="M48 44c-8-6-14-10-14-17 0-5 4-9 8-9 3 0 5 2 6 4 1-2 3-4 6-4 4 0 8 4 8 9 0 7-6 11-14 17z" {...S} fill="#EE3924" />
      <path d="M12 66l14-10c4-3 8-3 12 0l12 6c3 2 2 6-2 6H36M26 82l10-6h24l22-16c3-2 6 2 4 5L66 86H26" {...S} fill="#fff" />
    </>
  ),
  handshake: (
    <>
      <path d="M8 40l14-8 14 8M88 40l-14-8-14 8" {...S} />
      <path d="M22 32l-12 30M74 32l12 30" {...S} />
      <path d="M32 46l14-8c4-2 8-1 10 2l16 22c2 3-2 7-5 5L54 58M38 62l12 10c3 2 6-2 4-5M32 66l10 8c3 2 6-2 4-5M28 58l20 16" {...S} fill="#FFD166" />
    </>
  ),
  gift: (
    <>
      <rect x="18" y="38" width="60" height="14" {...S} fill="#FFD166" />
      <path d="M24 52v32h48V52M48 38v46" {...S} fill="#fff" />
      <path d="M48 38c-6-12-20-16-22-8s14 8 22 8zM48 38c6-12 20-16 22-8s-14 8-22 8z" {...S} />
    </>
  ),
};

export const Icon: React.FC<{ name: keyof typeof icons; className?: string }> = ({ name, className }) => (
  <svg viewBox="0 0 96 96" className={className} aria-hidden>
    {icons[name]}
  </svg>
);

/* ------------------------------------------------------------------ */
/* White line art for the donation banner                              */
/* ------------------------------------------------------------------ */
const W = { stroke: '#fff', strokeWidth: 2.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };

export const BannerArtLeft: React.FC<SvgProps> = (props) => (
  <svg viewBox="0 0 300 150" aria-hidden {...props}>
    {/* stack of books */}
    <path d="M14 148v-22h88v22M18 126v-18h80v18M24 108V92h70v16" {...W} />
    <path d="M30 100h40M24 136h60M30 118h50" {...W} />
    {/* graduation cap on the stack */}
    <path d="M30 82l29-14 29 14-29 14z" {...W} />
    <path d="M44 88v10c8 6 22 6 30 0V88M88 82v14" {...W} />
    {/* raised arm holding a heart */}
    <path d="M150 150l8-62c1-6 6-9 11-8l4 1M196 150l-6-56" {...W} />
    <path d="M160 92c-4-10-2-22 4-30M170 82c0-12 2-22 6-30M180 84c2-12 6-20 10-26M188 92c4-10 8-14 12-16" {...W} />
    <path d="M178 42c-8-6-14-10-14-17 0-5 4-9 8-9 3 0 5 2 6 4 1-2 3-4 6-4 4 0 8 4 8 9 0 7-6 11-14 17z" stroke="#FFD166" strokeWidth={2.6} fill="none" strokeLinejoin="round" />
    {/* sparkles */}
    <path d="M232 52v14M225 59h14M262 92v10M257 97h10" {...W} />
  </svg>
);

export const BannerArtRight: React.FC<SvgProps> = (props) => (
  <svg viewBox="0 0 300 150" aria-hidden {...props}>
    {/* laptop */}
    <rect x="160" y="70" width="92" height="58" rx="3" {...W} />
    <path d="M146 140h120l-8 8H154z" {...W} />
    <path d="M190 90l-10 9 10 9M222 90l10 9-10 9M212 86l-10 28" {...W} />
    {/* seedling in a pot */}
    <path d="M50 116h48l-6 32H56z" {...W} />
    <path d="M74 116V84" {...W} />
    <path d="M74 94c-3-14-14-22-28-20 0 14 12 24 28 20zM74 88c2-16 16-26 32-24 0 16-14 28-32 24z" stroke="#FFD166" strokeWidth={2.6} fill="none" strokeLinejoin="round" />
    {/* lightbulb */}
    <path d="M128 40c0-12-10-20-20-20s-20 8-20 20c0 8 5 12 8 17 2 3 2 6 2 8h20c0-2 0-5 2-8 3-5 8-9 8-17z" {...W} />
    <path d="M100 72h16M102 78h12M108 6v6M132 14l-4 4M84 14l4 4" {...W} />
  </svg>
);

/** Faint line drawing of joined hands, used as a section corner decoration. */
export const JoinedHands: React.FC<SvgProps> = (props) => (
  <svg viewBox="0 0 400 180" fill="none" aria-hidden {...props}>
    <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 178l40-70c6-10 16-14 26-10l40 16" />
      <path d="M76 98l20-40c3-6 10-6 12 0l-6 34M108 60l12-30c3-6 10-5 11 1l-6 34M131 34l12-20c3-5 10-3 10 3l-10 36M153 20c4-4 10-1 9 5l-12 46" />
      <path d="M390 178l-40-70c-6-10-16-14-26-10l-40 16" />
      <path d="M324 98l-20-40c-3-6-10-6-12 0l6 34M292 60l-12-30c-3-6-10-5-11 1l6 34M269 34l-12-20c-3-5-10-3-10 3l10 36M247 20c-4-4-10-1-9 5l12 46" />
      <path d="M150 72c16 12 34 18 50 18s34-6 50-18" />
      <path d="M200 60c-6-5-10-8-10-13 0-4 3-7 6-7 2 0 3 1 4 3 1-2 2-3 4-3 3 0 6 3 6 7 0 5-4 8-10 13z" />
    </g>
  </svg>
);

/** Organic blob used to mask photographs. */
export const BLOB_PATH =
  'M0.47,0.02 C0.67,-0.02,0.9,0.08,0.97,0.29 C1.04,0.5,0.97,0.74,0.82,0.88 C0.66,1.02,0.39,1.03,0.21,0.91 C0.03,0.79,-0.04,0.54,0.02,0.34 C0.08,0.14,0.27,0.06,0.47,0.02 Z';

export const BlobClip: React.FC<{ id: string }> = ({ id }) => (
  <svg width="0" height="0" className="absolute" aria-hidden>
    <defs>
      <clipPath id={id} clipPathUnits="objectBoundingBox">
        <path d={BLOB_PATH} />
      </clipPath>
    </defs>
  </svg>
);
