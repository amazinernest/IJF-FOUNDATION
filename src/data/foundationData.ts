import { Program, ImpactStat, ApproachStep, PartnerCategory, BlogPost, ValuePillar, Activity, Campaign, Faq } from '../types';

/*
 * CONTENT POLICY
 * Everything on this site must be verifiable. Facts below come from the foundation's
 * live website (ijffoundation.org) and from its own published programme flyers and
 * photographs. Do not add statistics, partners or testimonials until the foundation
 * has confirmed them in writing.
 */

const env = import.meta.env;

export const SITE_URL = (env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://ijffoundation.org';

export const FOUNDATION_INFO = {
  name: 'Isaac Joseph-Fagbemi Foundation',
  shortName: 'IJF Foundation',
  founder: 'Omoba Isaac Olawole Joseph-Fagbemi',
  tagline: 'Empowering Youth. Strengthening Communities. Creating Lasting Impact.',
  mission: 'To empower youth through education, leadership development, skills training and community initiatives.',
  vision: 'A world where every young person has the opportunity to learn, lead and succeed.',
  aboutShort:
    'The Isaac Joseph-Fagbemi Foundation was established with the vision of empowering young people and communities to reach their full potential. We believe sustainable development begins with investing in people.',
  aboutFull:
    'The Isaac Joseph-Fagbemi Foundation was established with the vision of empowering young people and communities to reach their full potential. We believe that sustainable development begins with investing in people — especially young people, who represent the future of every society. Through targeted programmes, partnerships and community engagement, the foundation works to address key social challenges while creating opportunities for growth, innovation and leadership.',
  homeTown: 'Imesi-Ile, Osun State',
  contact: {
    phone: '+234 816 288 6393',
    phoneHref: 'tel:+2348162886393',
    whatsapp: '+234 811 711 4735',
    whatsappNumber: '2348117114735',
    email: 'info@ijfoundation.org',
    location: 'Nigeria',
    programmeBase: 'Imesi-Ile, Osun State, Nigeria',
    responseTime: '2–3 business days',
  },
  /*
   * Social profiles. The previous build linked to the generic instagram.com /
   * linkedin.com / facebook.com home pages. Links only render when a real profile URL
   * is supplied through these environment variables.
   */
  socials: [
    { name: 'Instagram', url: (env.VITE_SOCIAL_INSTAGRAM as string | undefined) || '' },
    { name: 'Facebook', url: (env.VITE_SOCIAL_FACEBOOK as string | undefined) || '' },
    { name: 'LinkedIn', url: (env.VITE_SOCIAL_LINKEDIN as string | undefined) || '' },
    { name: 'X', url: (env.VITE_SOCIAL_X as string | undefined) || '' },
  ].filter((s) => s.url),
};

export const whatsappLink = (text = 'Hello IJF Foundation, I would like to enquire about your programmes and donations.') =>
  `https://wa.me/${FOUNDATION_INFO.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const CORE_VALUES: ValuePillar[] = [
  { title: 'Integrity', description: 'We uphold transparency and accountability in all our programmes and in every relationship with the people we serve.' },
  { title: 'Empowerment', description: 'We equip individuals with the tools, skills and confidence to create their own opportunities.' },
  { title: 'Collaboration', description: 'We work hand in hand with partners, communities and institutions to maximise impact.' },
  { title: 'Innovation', description: 'We support creative, practical solutions to social and economic challenges.' },
];

export const PROGRAMS: Program[] = [
  {
    id: "youth-leadership",
    number: "01",
    title: "Youth Leadership & Civic Development",
    shortTitle: "Youth Leadership",
    slug: "youth-leadership",
    tagline: "Nurturing responsible, ethical leaders through mentorship, leadership training, and civic engagement.",
    description: "The Youth Leadership & Civic Development Program is designed to nurture responsible, ethical, and visionary leaders who can positively influence their communities. This program provides structured initiatives equipping participants with leadership skills and civic confidence.",
    fullContent: {
      overview: "Young people often lack access to structured leadership training, ethical mentorship, and civic education. Our Youth Leadership & Civic Development initiative bridges this gap by creating immersive learning spaces, youth forums, and community projects where young citizens learn how to lead with integrity.",
      whyItMatters: "Sustainable development requires leaders who prioritize ethical governance, social equity, and community welfare. By investing in youth today, we prepare the visionary stewards of tomorrow's institutions.",
      keyActivities: [
        "Youth leadership training workshops and bootcamps",
        "Civic education and democratic participation seminars",
        "Mentorship and executive coaching programs",
        "Youth policy dialogue forums with key stakeholders",
        "Community-led social transformation projects"
      ],
      targetBeneficiaries: [
        "Secondary school student council leaders",
        "University students and campus organizers",
        "Early-career civic professionals",
        "Grassroots youth community leaders"
      ],
      expectedOutcomes: [
        "Equipped youth leaders capable of running community projects",
        "Increased civic awareness and policy engagement",
        "Active alumni network of ethical young leaders across Nigeria"
      ]
    },
    activityIds: ["pvc-drive-2021"],
    image: "edu-5",
    imageAlt: "IJF Foundation programme participants in Imesi-Ile",
    tone: "sky",
    icon: "leader",
  },
  {
    id: "education",
    number: "02",
    title: "Education Access & Academic Support",
    shortTitle: "Education Access",
    slug: "education",
    tagline: "Supporting students with scholarships, career guidance, and academic mentorship to improve outcomes.",
    description: "Education remains one of the most powerful tools for breaking cycles of poverty. This program supports students with academic resources, bursaries, mentorship, and university guidance.",
    fullContent: {
      overview: "Many promising students face crippling barriers, including financial distress, lack of study materials, and absence of academic mentors. The IJF Foundation Education Access initiative ensures every student has the tools and support needed to complete their education successfully.",
      whyItMatters: "Access to quality education transforms not only an individual's trajectory but also lifts entire families and communities out of economic stagnation.",
      keyActivities: [
        "Scholarship and bursary programs for disadvantaged students",
        "Academic mentorship, tutoring, and exam preparation",
        "Career counseling and university entrance guidance",
        "School outreach and motivational assembly programs",
        "Educational resource distribution (books, learning tech)"
      ],
      targetBeneficiaries: [
        "Disadvantaged secondary school students",
        "Underserved rural and peri-urban communities",
        "First-generation university applicants",
        "Youth preparing for tertiary education"
      ],
      expectedOutcomes: [
        "Improved graduation rates and tertiary enrollment",
        "Reduced financial dropout rates among brilliant youth",
        "Enhanced career clarity and self-confidence"
      ]
    },
    activityIds: ["waec-jamb-2022","summer-classes-2022","waec-jamb-2023"],
    image: "edu-21",
    imageAlt: "A volunteer teacher leading a class supported by the IJF Foundation",
    tone: "sun",
    icon: "book",
  },
  {
    id: "digital-skills",
    number: "03",
    title: "Digital Skills & Technology Empowerment",
    shortTitle: "Digital Skills",
    slug: "digital-skills",
    tagline: "Equipping youth with digital literacy, coding, and entrepreneurship training for today's economy.",
    description: "Digital skills are essential for participating in the modern global economy. We equip youth from underserved backgrounds with practical digital literacy, tech tools, and coding capabilities.",
    fullContent: {
      overview: "In a rapidly evolving digital world, lack of technology access deepens economic inequality. Our technology empowerment program delivers hands-on digital literacy, web development, data analysis, and remote work readiness training.",
      whyItMatters: "Tech skills open global economic opportunities, allowing young Nigerians to build digital products, secure employment, or establish tech-enabled micro-enterprises.",
      keyActivities: [
        "Digital literacy and computer basics training",
        "Coding, web design, and software fundamentals bootcamps",
        "Digital marketing and e-commerce workshops",
        "Career readiness and remote work skills training",
        "Technology hackathons and innovation challenges"
      ],
      targetBeneficiaries: [
        "Youth aged 16–35 seeking digital skills",
        "Students transitioning into the digital economy",
        "Young entrepreneurs needing online brand presence",
        "Career changers pursuing technology pathways"
      ],
      expectedOutcomes: [
        "High percentage of certified digital skills graduates",
        "Direct placement into entry-level tech roles or freelancing",
        "Enhanced digital literacy in grassroots communities"
      ]
    },
    activityIds: ["skills-2022"],
    image: "youth-empo-2",
    imageAlt: "Young people attending an IJF Foundation training session",
    tone: "lilac",
    icon: "laptop",
  },
  {
    id: "entrepreneurship",
    number: "04",
    title: "Entrepreneurship & Economic Empowerment",
    shortTitle: "Entrepreneurship",
    slug: "entrepreneurship",
    tagline: "Supporting young entrepreneurs with skills, mentorship, and business support to build livelihoods.",
    description: "Many young people possess innovative ideas but lack access to business training and capital. We provide practical business mentorship, financial literacy, and enterprise support.",
    fullContent: {
      overview: "Unemployment among youth can be sustainably countered through vibrant micro-entrepreneurship. IJF Foundation works alongside young founders to refine business models, teach financial management, and provide incubator support.",
      whyItMatters: "Youth-led small businesses generate local jobs, foster innovation, and drive sustainable economic independence in underserved communities.",
      keyActivities: [
        "Entrepreneurship capacity bootcamps",
        "Business planning, pitching, and financial management",
        "Startup mentorship and peer incubator circles",
        "Facilitated access to micro-grants and seed funding",
        "Market linkage and business networking expos"
      ],
      targetBeneficiaries: [
        "Early-stage young entrepreneurs",
        "Youth launching micro-enterprises",
        "Vocational trade graduates expanding businesses",
        "Creative and agricultural young founders"
      ],
      expectedOutcomes: [
        "Sustainable youth-owned businesses created and expanded",
        "Increased income generation and job creation",
        "Robust enterprise support system for community founders"
      ]
    },
    activityIds: ["skills-2022","skills-orientation-2022"],
    image: "youth-empo-1",
    imageAlt: "Participants gathered at an IJF Foundation empowerment programme",
    tone: "mint",
    icon: "seedling",
  },
  {
    id: "community-development",
    number: "05",
    title: "Community Development & Social Impact",
    shortTitle: "Community Development",
    slug: "community-development",
    tagline: "Working with communities to design and implement initiatives that improve social wellbeing.",
    description: "Communities thrive when local residents are empowered to co-design solutions. We collaborate with grassroots leaders to execute health, social welfare, and environmental projects.",
    fullContent: {
      overview: "Top-down interventions often fail to address true grassroots needs. IJF Foundation uses a participatory community-first model to identify pressing social issues and co-create sustainable solutions.",
      whyItMatters: "Community ownership ensures that development programs remain active, resilient, and effective long after initial implementation.",
      keyActivities: [
        "Community needs assessment and dialogue circles",
        "Volunteer mobilization and civic action days",
        "Community health awareness and wellness drives",
        "Grassroots leadership training for community organizers",
        "Social infrastructure improvement initiatives"
      ],
      targetBeneficiaries: [
        "Underserved rural and urban communities",
        "Local community heads and traditional leaders",
        "Community-based youth organizations",
        "Vulnerable families and social groups"
      ],
      expectedOutcomes: [
        "Direct social wellbeing improvements in partner communities",
        "Active community volunteer network",
        "Strengthened local leadership capacity"
      ]
    },
    activityIds: ["afcon-viewing-2022"],
    image: "edu-20",
    imageAlt: "Community members gathered with the IJF Foundation in Imesi-Ile",
    tone: "coral",
    icon: "community",
  },
  {
    id: "research-advocacy",
    number: "06",
    title: "Research, Advocacy & Policy Engagement",
    shortTitle: "Research & Advocacy",
    slug: "research-advocacy",
    tagline: "Supporting research and policy dialogues that address critical challenges affecting youth.",
    description: "Sustainable development requires informed policies and evidence-based decision-making. We support policy research, advocacy campaigns, and youth policy dialogues.",
    fullContent: {
      overview: "Systemic change requires bridging the gap between youth experiences on the ground and policy formulators in government. IJF Foundation publishes policy briefs, convenes forums, and advocates for youth-inclusive governance.",
      whyItMatters: "Evidence-backed policy reforms create nationwide systemic improvements that amplify individual program impacts exponentially.",
      keyActivities: [
        "Youth-focused social and economic research studies",
        "Policy dialogue roundtables with policymakers",
        "Evidence-based public advocacy campaigns",
        "Development research publications and policy briefs",
        "Multi-stakeholder coalition building"
      ],
      targetBeneficiaries: [
        "State and national policymakers",
        "Academic researchers and development experts",
        "Youth advocacy networks and student unions",
        "Civil society organizations and NGOs"
      ],
      expectedOutcomes: [
        "Published policy briefs guiding youth initiatives",
        "Constructive dialogue between youth leaders and government",
        "Policy amendments favoring education and youth employment"
      ]
    },
    activityIds: [],
    image: "edu-4",
    imageAlt: "IJF Foundation participants holding programme materials",
    tone: "cream",
    icon: "research",
  }
];

export const APPROACH_STEPS: ApproachStep[] = [
  { step: '01', title: 'Identify Needs', description: 'We engage communities directly to understand the real challenges facing young people and underserved families.' },
  { step: '02', title: 'Design Programmes', description: 'We co-design practical programmes that address root causes and open sustainable pathways for change.' },
  { step: '03', title: 'Build Partnerships', description: 'We collaborate with institutions, donors and community leaders to extend our reach and impact.' },
  { step: '04', title: 'Deliver & Measure', description: 'We deliver with accountability and keep measuring outcomes so that every programme improves.' },
];

/*
 * Impact figures.
 * The previous build displayed 5,000+ youth reached, 1,200+ students supported,
 * 850+ digitally trained and 15+ partners. None of these figures appears on the
 * foundation's live website, so they are kept here as unverified and are NOT rendered.
 * Set `verified: true` only once the foundation confirms a figure.
 */
export const IMPACT_STATS: ImpactStat[] = [
  { id: 'years', value: 5, suffix: '+', label: 'Years of Impact', source: 'ijffoundation.org (About page)', verified: true },
  { id: 'programmes', value: 6, suffix: '', label: 'Core Programmes', source: 'Programme portfolio', verified: true },
  { id: 'trades', value: 7, suffix: '', label: 'Vocational Skill Tracks', source: '2022 Skill Acquisition & Youth Empowerment flyer', verified: true },
  { id: 'months', value: 6, suffix: '', label: 'Months of Skills Training', source: '2022 Skill Acquisition & Youth Empowerment flyer', verified: true },
  { id: 'youth-reached', value: 5000, suffix: '+', label: 'Youth Reached', source: 'Previous build — unconfirmed', verified: false },
  { id: 'students-supported', value: 1200, suffix: '+', label: 'Students Supported', source: 'Previous build — unconfirmed', verified: false },
  { id: 'digitally-trained', value: 850, suffix: '+', label: 'Digitally Trained', source: 'Previous build — unconfirmed', verified: false },
  { id: 'partners', value: 15, suffix: '+', label: 'Institutional Partners', source: 'Previous build — unconfirmed', verified: false },
];

export const VERIFIED_STATS = IMPACT_STATS.filter((s) => s.verified);

/** Activities documented on the foundation's own flyers (see public/images). */
export const ACTIVITIES: Activity[] = [
  {
    id: 'pvc-drive-2021',
    date: '2021-08-16',
    dateLabel: 'August 2021',
    title: 'Voter Registration (PVC) Awareness Drive',
    summary: 'A free registration drive helping eligible young people in Imesi-Ile obtain their Permanent Voter Cards.',
    details: ['Free registration for residents aged 18 and above', 'Campaign run in English and Yoruba (“#YourVoteCounts”)', 'Civic education on democratic participation'],
    location: 'Imesi-Ile, Osun State',
    programmeSlug: 'youth-leadership',
    flyer: 'civic-1',
    flyerAlt: 'Flyer for the IJF Foundation “Get your PVC ready” voter registration drive, August 2021',
  },
  {
    id: 'afcon-viewing-2022',
    date: '2022-01',
    dateLabel: 'January 2022',
    title: 'AFCON 2021 Community Viewing',
    summary: 'Free public screenings of Nigeria’s Africa Cup of Nations matches, bringing the community together around sport.',
    details: ['Free entry for all residents', 'Nigeria group matches, quarter-finals, semi-finals and final', 'Community giveaways'],
    location: 'NURTW Building, Imesi-Ile',
    programmeSlug: 'community-development',
    flyer: 'sport-1',
    flyerAlt: 'Flyer for the IJF Foundation AFCON 2021 community viewing in Imesi-Ile',
  },
  {
    id: 'waec-jamb-2022',
    date: '2022-02-01',
    dateLabel: 'February 2022',
    title: 'Free WAEC/JAMB Tutorials',
    summary: 'Free afternoon exam-preparation classes for secondary school candidates preparing for WAEC and JAMB.',
    details: ['Classes from 1 February 2022, Monday to Friday at 3pm', 'Held at Otapete Methodist Primary School', 'Free of charge to every candidate'],
    location: 'Otapete Methodist Primary School, Imesi-Ile',
    programmeSlug: 'education',
    flyer: 'edu-9',
    flyerAlt: 'Flyer for the IJF Foundation free WAEC/JAMB tutorials beginning 1 February 2022',
  },
  {
    id: 'skills-2022',
    date: '2022-07-08',
    dateLabel: 'July 2022',
    title: 'Free Skill Acquisition & Youth Empowerment Programme',
    summary: 'A free six-month vocational programme in seven trades, with certificates, start-up packs and employment opportunities.',
    details: [
      'Seven tracks: fashion designing, suit making, hair dressing, barbing, bag making (leather works), photography and computer training',
      'Six months of hands-on training',
      'Free certificates, start-up packs and employment opportunities',
    ],
    location: 'Imesi-Ile, Osun State',
    programmeSlug: 'entrepreneurship',
    flyer: 'youth-emp-4',
    flyerAlt: 'Flyer for the IJF Foundation free six-month Skill Acquisition and Youth Empowerment programme, 2022',
  },
  {
    id: 'skills-orientation-2022',
    date: '2022-08-07',
    dateLabel: 'August 2022',
    title: 'Skills Programme Orientation',
    summary: 'Orientation for the Imesi-Ile Youth Skill Acquisition & Empowerment Programme, themed “Entrepreneurship: Panacea for Sustainable Development”.',
    details: ['Sunday 7 August 2022', 'Imesi-Ile Town Hall', 'Theme: Entrepreneurship — Panacea for Sustainable Development'],
    location: 'Imesi-Ile Town Hall',
    programmeSlug: 'entrepreneurship',
    flyer: 'youth-acq-1',
    flyerAlt: 'Flyer for the IJF Foundation skill acquisition programme orientation, 7 August 2022',
  },
  {
    id: 'summer-classes-2022',
    date: '2022-08-08',
    dateLabel: 'August – September 2022',
    title: 'Imesi-Ile Summer Holiday Classes',
    summary: 'Free holiday lessons for nursery and primary school pupils, keeping young learners engaged through the long break.',
    details: ['8 August – 9 September, Monday to Friday, 9am to 12 noon', 'RCM Nursery/Primary School (Nursery 1 – Primary 2)', 'Otapete Nursery/Primary School (Primary 3 – 6)', 'Admission free'],
    location: 'Imesi-Ile, Osun State',
    programmeSlug: 'education',
    flyer: 'edu-2',
    flyerAlt: 'Flyer for the IJF Foundation free Imesi-Ile Summer Holiday Classes',
  },
  {
    id: 'waec-jamb-2023',
    date: '2023-02-01',
    dateLabel: 'February 2023',
    title: 'Free WAEC/JAMB Tutorials with INSU',
    summary: 'The tutorials returned in partnership with the Imesi-Ile National Students’ Union (INSU).',
    details: ['In conjunction with the Imesi-Ile National Students’ Union (INSU)', 'From 1 February 2023, Monday to Friday at 3pm', 'Otapete Methodist Primary School, Imesi-Ile'],
    location: 'Otapete Methodist Primary School, Imesi-Ile',
    programmeSlug: 'education',
    flyer: 'edu-1',
    flyerAlt: 'Flyer for the free WAEC/JAMB tutorials held with the Imesi-Ile National Students’ Union, February 2023',
  },
];

/** Community photographs from the foundation's own archive. */
export const GALLERY = [
  { image: 'youth-empo-1', alt: 'A large group of participants at an IJF Foundation programme' },
  { image: 'edu-21', alt: 'A class in session during an IJF Foundation education programme' },
  { image: 'sport-13', alt: 'Community leaders and participants at an IJF Foundation event' },
  { image: 'edu-5', alt: 'Secondary school students with the IJF Foundation team' },
  { image: 'youth-empo-2', alt: 'Participants seated during an IJF Foundation session' },
  { image: 'edu-20', alt: 'Community members gathered with the IJF Foundation' },
  { image: 'edu-4', alt: 'Participants holding materials at an IJF Foundation programme' },
];

/*
 * Fundraising campaigns. Leave goal/raised empty until the foundation publishes real
 * figures: cards then present the initiative without any financial data.
 */
export const CAMPAIGNS: Campaign[] = [
  {
    id: 'exam-prep',
    title: 'Free WAEC/JAMB Exam Preparation',
    description: 'Help candidates prepare for the exams that open the door to university, with free classes and study materials.',
    programmeSlug: 'education',
    image: 'edu-21',
    imageAlt: 'A teacher leading a class during an IJF Foundation tutorial',
  },
  {
    id: 'skills',
    title: 'Skills & Start-Up Packs for Young People',
    description: 'Fund training, certificates and start-up packs that turn a trade into a livelihood.',
    programmeSlug: 'entrepreneurship',
    image: 'youth-empo-1',
    imageAlt: 'Participants gathered at an IJF Foundation empowerment programme',
  },
  {
    id: 'holiday-classes',
    title: 'Summer Holiday Classes for Pupils',
    description: 'Keep nursery and primary pupils learning through the long holiday with free, structured lessons.',
    programmeSlug: 'education',
    image: 'edu-5',
    imageAlt: 'School students with the IJF Foundation team',
  },
];

export const PARTNER_CATEGORIES: PartnerCategory[] = [
  { id: 'nonprofit', name: 'Nonprofit Organisations', description: 'Joint grassroots projects, community outreach and resource sharing.' },
  { id: 'education', name: 'Educational Institutions', description: 'Schools, colleges and universities partnering on tutorials, scholarships and mentorship.' },
  { id: 'corporate', name: 'Corporate Organisations', description: 'Social-impact initiatives, skills bootcamps and career pathways for young people.' },
  { id: 'government', name: 'Government Agencies', description: 'Policy dialogue, youth development frameworks and civic engagement.' },
  { id: 'development', name: 'Development Partners', description: 'Co-funding and scaling sustainable programmes for youth and economic growth.' },
];

export const PARTNERSHIP_OPPORTUNITIES = [
  { title: 'Programme Sponsorship', description: 'Fund a tutorial season, a skills cohort or a holiday-class programme from start to finish.' },
  { title: 'Research Collaborations', description: 'Work with us on studies and policy briefs on the issues facing young Nigerians.' },
  { title: 'Youth Development Initiatives', description: 'Co-design leadership, mentorship and digital-skills initiatives for young people.' },
  { title: 'Community Development Projects', description: 'Partner on community-led projects that improve social wellbeing.' },
];

/** Collaborators named on the foundation's own published materials. */
export const NAMED_COLLABORATORS = [
  { name: 'Imesi-Ile National Students’ Union (INSU)', context: 'Co-host of the 2023 free WAEC/JAMB tutorials' },
];

export const FAQS: Faq[] = [
  { q: 'How do I make a donation?', a: 'Choose an amount on our Donate page and complete payment on Paystack’s secure checkout. You can pay by card, bank transfer or USSD. A receipt is sent to your email once your payment is confirmed.' },
  { q: 'Can I give to a specific programme?', a: 'Yes. On the Donate page, choose the programme you want to support, or press “Support this programme” on any programme page.' },
  { q: 'Can I donate anonymously?', a: 'Yes. Tick “Make my donation anonymous” and we will not display or publish your name. Paystack still needs an email address so that it can send your receipt.' },
  { q: 'Is my payment secure?', a: 'Payments are processed by Paystack, a licensed payment provider. Your card details go directly to Paystack and never touch our servers.' },
  { q: 'How can I volunteer with the foundation?', a: 'Complete the volunteer application on our Get Involved page. Tell us your skills and availability and our team will get back to you.' },
  { q: 'Where does the foundation work?', a: 'Our programmes began in Imesi-Ile, Osun State, where we have run free exam tutorials, holiday classes, skills training and civic initiatives. We are growing our work across Nigeria.' },
  { q: 'How can my organisation partner with you?', a: 'Send a partnership enquiry from our Partners page. We work with nonprofits, schools, companies, government agencies and development partners.' },
  { q: 'Can I give monthly?', a: 'Yes. Choose “Monthly” on the Donate page. Paystack will charge the same amount each month until you cancel, and you can cancel at any time.' },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "empowering-youth-through-ethical-leadership",
    title: "Empowering Youth Through Ethical Leadership and Civic Engagement",
    excerpt: "How structured mentorship and civic education are preparing Nigeria's young people to drive meaningful transformation in their communities.",
    content: `Ethical leadership is not born overnight — it is nurtured through intention, practice, and community mentorship. At the Isaac Joseph-Fagbemi Foundation, our Youth Leadership & Civic Development Program works directly with secondary and tertiary students across Nigeria to foster a deep sense of responsibility, accountability, and civic duty.

### The Leadership Challenge

Many young Nigerians possess incredible energy, creativity, and ambition. However, without access to structured leadership workshops or ethical mentors, this potential often struggles to find direction. 

Through our series of leadership bootcamps and civic participation roundtables, we create safe environments where young leaders examine real-world governance challenges, learn project management, and collaborate on community solutions.

### Real Community Impact

When young people understand that leadership is service, remarkable change occurs. Participants in our recent cohorts have launched peer academic tutoring circles, environmental cleanup drives, and digital literacy groups in their local neighborhoods.

Sustainable development begins when young citizens realize they hold the key to their community's future.`,
    category: "Youth Development",
    date: "February 18, 2026",
    isoDate: "2026-02-18",
    readTime: "4 min read",
    author: {
      name: "IJF Editorial Team",
      role: "Youth Impact Desk"
    },
    image: "sport-13",
    imageAlt: "IJF Foundation Youth Leadership Session"
  },
  {
    id: "2",
    slug: "bridging-the-digital-divide-in-underserved-communities",
    title: "Bridging the Digital Divide: Preparing Youth for the Global Economy",
    excerpt: "Practical digital literacy and technology bootcamps are unlocking sustainable livelihoods for youth in underserved regions.",
    content: `In an increasingly interconnected world, digital skills are no longer optional — they are fundamental to economic participation. Yet, thousands of young people across underserved communities lack consistent access to computers or digital training.

### Practical Tech Bootcamps

The IJF Foundation Digital Skills & Technology Empowerment program delivers intensive hands-on modules in basic digital literacy, web design, digital marketing, and remote work tools.

By focusing on practical application rather than abstract theory, participants gain immediate confidence to build online portfolios, offer freelance digital services, or apply for entry-level tech support positions.

### Looking Ahead

Our goal is to expand our mobile tech labs into rural secondary schools, ensuring that geography is never a barrier to technological empowerment.`,
    category: "Technology",
    date: "February 10, 2026",
    isoDate: "2026-02-10",
    readTime: "5 min read",
    author: {
      name: "IJF Technology Desk",
      role: "Program Lead"
    },
    image: "edu-21",
    imageAlt: "IJF Digital Skills Training Workshop"
  },
  {
    id: "3",
    slug: "investing-in-people-our-sustainable-development-philosophy",
    title: "Investing in People: Our Core Philosophy for Sustainable Development",
    excerpt: "Why true community progress starts with empowering individuals rather than top-down interventions.",
    content: `At the heart of the Isaac Joseph-Fagbemi Foundation lies a simple conviction: sustainable development begins with investing in people. When an individual receives education, leadership tools, and economic skills, the ripple effect extends across their family, peers, and broader community.

### A Grassroots Approach

Rather than imposing pre-packaged solutions, IJF Foundation engages community leaders, parents, and youth directly to identify specific needs. Whether supporting a student with university prep or mentoring an aspiring micro-entrepreneur, our interventions focus on dignity, self-reliance, and long-term sustainability.

We invite individuals, corporate organizations, and development partners to join us as we continue creating pathways of opportunity.`,
    category: "Foundation News",
    date: "January 28, 2026",
    isoDate: "2026-01-28",
    readTime: "3 min read",
    author: {
      name: "Foundation Communications",
      role: "Executive Office"
    },
    image: "youth-empo-1",
    imageAlt: "IJF Foundation Vision and Community Engagement"
  }
];
