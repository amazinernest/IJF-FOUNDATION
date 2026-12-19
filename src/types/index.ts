export interface Program {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  slug: string;
  tagline: string;
  description: string;
  fullContent: {
    overview: string;
    whyItMatters: string;
    keyActivities: string[];
    targetBeneficiaries: string[];
    expectedOutcomes: string[];
  };
  /** ids of verified activities (see ACTIVITIES) that belong to this programme */
  activityIds: string[];
  image: string;
  imageAlt: string;
  tone: 'sky' | 'sun' | 'coral' | 'mint' | 'lilac' | 'cream';
  icon: IllustrationName;
}

export type IllustrationName =
  | 'leader'
  | 'book'
  | 'laptop'
  | 'seedling'
  | 'community'
  | 'research';

export interface ImpactStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  source: string;
  /** Only verified figures are shown on the site. */
  verified: boolean;
}

/** A dated foundation activity confirmed by the foundation's own published flyers and photographs. */
export interface Activity {
  id: string;
  date: string; // ISO yyyy-mm or yyyy-mm-dd
  dateLabel: string;
  title: string;
  summary: string;
  details: string[];
  location: string;
  programmeSlug: string;
  flyer?: string;
  flyerAlt?: string;
}

/** Fundraising campaign. Progress is only shown when real figures exist. */
export interface Campaign {
  id: string;
  title: string;
  description: string;
  programmeSlug: string;
  image: string;
  imageAlt: string;
  goalNaira?: number;
  raisedNaira?: number;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface PartnerCategory {
  id: string;
  name: string;
  description: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  isoDate: string;
  readTime: string;
  author: { name: string; role: string };
  image: string;
  imageAlt: string;
}

export interface ValuePillar {
  title: string;
  description: string;
}

export interface Faq {
  q: string;
  a: string;
}
