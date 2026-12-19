import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Campaign } from '../../types';
import { PROGRAMS } from '../../data/foundationData';
import { Photo } from '../ui/Photo';
import { rise, EASE } from '../ui/Reveal';
import { formatNaira, percent } from '../../lib/format';

/**
 * Fundraising card after the reference's cause cards. A progress bar and figures only
 * appear when the campaign has real goal and raised amounts.
 */
export const CampaignCard: React.FC<{ campaign: Campaign }> = ({ campaign }) => {
  const programme = PROGRAMS.find((p) => p.slug === campaign.programmeSlug);
  const hasMoney = typeof campaign.goalNaira === 'number' && typeof campaign.raisedNaira === 'number' && campaign.goalNaira > 0;
  const pct = hasMoney ? percent(campaign.raisedNaira!, campaign.goalNaira!) : 0;
  return (
    <motion.article variants={rise} className="group flex h-full flex-col border border-line bg-white p-3 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(21,35,61,0.35)] sm:p-4">
      <div className="aspect-[1.45/1] overflow-hidden bg-mist">
        <Photo name={campaign.image} alt={campaign.imageAlt} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" className="h-full" imgClassName="group-hover:scale-[1.05]" />
      </div>
      <div className="flex flex-1 flex-col px-2 pb-3 pt-6 sm:px-3">
        <h3 className="text-[1.3rem] leading-snug">
          <Link to={`/programs/${campaign.programmeSlug}`} className="hover:text-deep">
            {campaign.title}
          </Link>
        </h3>
        <p className="mt-3 text-[0.98rem]">{campaign.description}</p>

        {hasMoney ? (
          <div className="mt-6">
            <div className="flex justify-end font-display text-sm font-semibold text-deep">{pct}%</div>
            <div className="mt-2 h-[5px] bg-line" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${pct}% of goal raised`}>
              <motion.div className="h-full bg-deep" initial={{ width: 0 }} whileInView={{ width: `${pct}%` }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }} />
            </div>
            <dl className="mt-5 flex justify-between">
              <div><dt className="text-sm">Goal</dt><dd className="font-display text-xl font-bold text-ink">{formatNaira(campaign.goalNaira!)}</dd></div>
              <div className="text-right"><dt className="text-sm">Raised</dt><dd className="font-display text-xl font-bold text-ink">{formatNaira(campaign.raisedNaira!)}</dd></div>
            </dl>
          </div>
        ) : (
          <dl className="mt-6 flex justify-between border-t border-line pt-5">
            <div><dt className="text-sm">Programme</dt><dd className="font-display text-[1.05rem] font-semibold text-ink">{programme?.shortTitle}</dd></div>
            <div className="text-right"><dt className="text-sm">Delivered in</dt><dd className="font-display text-[1.05rem] font-semibold text-ink">Imesi-Ile</dd></div>
          </dl>
        )}

        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          <Link to={`/donate?programme=${campaign.programmeSlug}`} className="inline-flex min-h-[48px] items-center border border-line px-6 font-display font-semibold text-deep transition-colors hover:border-deep hover:bg-deep hover:text-white">
            Donate
          </Link>
          <Link to={`/programs/${campaign.programmeSlug}`} className="inline-flex min-h-[48px] items-center px-2 font-display font-semibold text-ink-soft hover:text-deep">
            View Details →
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
